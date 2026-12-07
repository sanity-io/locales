import {execFile as execFileCb} from 'node:child_process'
import {writeFile} from 'node:fs/promises'
import {join as joinPath} from 'node:path'
import {promisify} from 'node:util'

import Anthropic from '@anthropic-ai/sdk'
import pMap from 'p-map'
import prettyMs from 'pretty-ms'
import {z} from 'zod'
import {fromZodError} from 'zod-validation-error'

import {buildResourceBundle} from '../api/builders/buildResourceBundle'
import {findMissingResources} from '../api/resources'
import type {Locale, Resource} from '../types'
import {getOrderedResources} from '../util/getOrderedResources'
import {getRootPath} from '../util/getRootPath'
import {writeFormattedFile} from '../util/writeFormattedFile'
import {PR_LABEL_APPROVED, PR_LABEL_CHANGES_REQUESTED} from './ghLabels'
import {getLocaleRegistry} from './registry'

const execFile = promisify(execFileCb)

const ANTHROPIC_MODEL = 'claude-sonnet-5-5'

/**
 * Controls how many tokens the model spends (thinking depth, verbosity), not sampling
 * randomness. Adaptive thinking is on by default on this model, and `low` lets it skip
 * thinking entirely on simple requests - closest to how this workload behaved on
 * Sonnet 4.6, which ran without thinking. The model default is `high`, so keep this
 * explicit. Step up to `medium` if translations regress.
 */
const ANTHROPIC_EFFORT = 'low'

/**
 * Ceiling for thinking plus response tokens. Generous on purpose: unused budget is not
 * billed, and a truncated response arrives without the tool call we require.
 */
const ANTHROPIC_MAX_TOKENS = 16000

/**
 * How many times to request a batch when the model submits an empty `translations` array.
 */
const MAX_BATCH_ATTEMPTS = 3

/**
 * Prefix that preceeds the name of the auto-translated locale branch
 * (or `translate` for the complete set)
 *
 * @internal
 */
export const AUTO_TRANSLATE_BRANCH_PREFIX = 'fix/auto'

/**
 * Memoized getter for the Anthropic API client
 *
 * @internal
 */
const getAnthropicApi = (() => {
  let anthropic: Anthropic | null = null
  return () => {
    if (!anthropic) {
      anthropic = new Anthropic()
    }
    return anthropic
  }
})()

/**
 * Options for the auto translate operation
 *
 * @internal
 */
export interface AutoTranslateOptions {
  /**
   * Array of locale IDs to translate.
   * By default will translate all locales.
   */
  targetLocales?: string[]

  /**
   * Array of namespaces to translate.
   * By default will translate all namespaces.
   */
  namespaces?: string[]

  /**
   * Optional logging function that will be called with progress messages
   *
   * @param message - The message to log
   */
  logger?: (message: string) => void
}

/**
 * Automatically translate missing resources using AI.
 * Writes back the translations to namespace files on success.
 *
 * @param options - Options for the auto translate operation
 * @returns A promise that resolves with the total number of autotranslated resources
 * @internal
 */
export async function autoTranslate(options: AutoTranslateOptions): Promise<number> {
  const {targetLocales, namespaces, logger = noop} = options
  const {locales} = await getOrderedResources()

  // Filter out locales that are not requested
  const targetLocaleIds = targetLocales?.map((id) => id.toLowerCase())
  const filteredLocales = locales.filter((locale) => {
    return !targetLocaleIds || targetLocaleIds.includes(locale.id.toLowerCase())
  })

  if (targetLocales && targetLocales.length !== filteredLocales.length) {
    throw new Error(
      `Could not find one or more of the requested locales: ${targetLocales
        .filter((locale) => !filteredLocales.find((l) => l.id === locale))
        .join(', ')}`,
    )
  }

  let numTotalTranslated = 0
  for (const locale of filteredLocales) {
    const missingResources = await findMissingResources(locale)
    const localeName = locale.englishName || locale.name

    for (const entry of missingResources) {
      if (namespaces && !namespaces.includes(entry.namespace)) {
        continue
      }
      logger(
        `[${locale.id}] Found ${entry.missingKeys.length} missing resources for ${localeName} in ${entry.namespace}`,
      )
      const ns = locale.namespaces.find((namespace) => namespace.namespace === entry.namespace)
      if (!ns) {
        logger(`[${locale.id}] Could not find namespace ${entry.namespace} in locale ${localeName}`)
        continue
      }

      // Group entry.missingKeys into max 25 keys per request
      const BATCH_SIZE = 25
      const batches = []
      let batch = []
      for (const key of entry.missingKeys) {
        if (batch.length === BATCH_SIZE) {
          batches.push(batch)
          batch = []
        }
        batch.push(key)
      }

      if (batch.length > 0) {
        batches.push(batch)
      }

      logger(
        `[${locale.id}] Translating ${batches.length} key batches for namespace ${ns.namespace}`,
      )

      // For each of the batches, translate the keys (do X batches in parallel)
      const numTranslatedInBatches = await pMap(
        batches,
        async function translateBatch(currentBatch, index) {
          const tpl = templateMissingResources(ns.indexedResources, currentBatch)
          const batchLabel = `batch ${index + 1} of namespace ${ns.namespace}`
          const startTime = Date.now()
          let translation: Record<string, string> = {}
          for (let attempt = 1; attempt <= MAX_BATCH_ATTEMPTS; attempt++) {
            translation = await translateText(tpl, localeName)
            if (Object.keys(translation).length > 0) {
              break
            }
            logger(
              `[${locale.id}] [WARN] Model returned no translations for ${batchLabel} (attempt ${attempt}/${MAX_BATCH_ATTEMPTS})`,
            )
          }
          const duration = prettyMs(Date.now() - startTime)

          // The keys stay missing, so the next run picks them up again. Failing here
          // would throw away every other locale's translations from this run.
          if (Object.keys(translation).length === 0) {
            logger(
              `[${locale.id}] [WARN] Skipping ${batchLabel} after ${MAX_BATCH_ATTEMPTS} empty responses, ` +
                `leaving ${currentBatch.length} keys untranslated: ${currentBatch.map(({key}) => key).join(', ')}`,
            )
            return 0
          }

          logger(`[${locale.id}] Translated batch ${index + 1} in ${duration}`)

          // Set the values from translation into the namespace
          let batchTranslated = 0
          let batchExpected = 0
          for (const key of currentBatch) {
            const val = ns.indexedResources[key.key]
            if (!val) {
              continue
            }

            batchExpected++
            const translated = translation[key.key]
            if (!translated) {
              logger(`[${locale.id}] [WARN] No translation returned for ${key.key}`)
              continue
            }

            val.value = translated
            batchTranslated++
          }

          // Translations came back, but under none of the requested keys: the model
          // returned a differently keyed payload, not that individual translations are
          // missing. Fail loudly (with what was actually returned) instead of letting the
          // run "succeed" without translating anything.
          if (batchExpected > 0 && batchTranslated === 0) {
            throw new Error(
              `[${locale.id}] Model returned no matching translations for ${batchLabel}. ` +
                `Returned keys: ${JSON.stringify(Object.keys(translation))}`,
            )
          }

          return batchTranslated
        },
        {concurrency: 3},
      )

      const numTranslatedInNamespace = numTranslatedInBatches.reduce((acc, val) => acc + val, 0)
      numTotalTranslated += numTranslatedInNamespace

      // Only write back changes if there are actual changes
      if (numTranslatedInNamespace > 0) {
        const moduleCode = buildResourceBundle(ns.resources)
        await writeFormattedFile(ns.filePath, moduleCode)
      }
    }
  }

  return numTotalTranslated
}

/**
 * Takes existing resources, missing key names and generates a template for the AI to translate.
 * Expects the missing keys to already have values in indexedResources.
 *
 * @param indexedResources - Base resources, eg english variants
 * @param missingKeys - The keys that are missing from the target locale
 * @returns A template string that can be translated
 * @internal
 */
export function templateMissingResources(
  indexedResources: Record<string, Resource | undefined>,
  missingKeys: {key: string; pluralizable: boolean}[],
): string {
  let tpl = `// English base translation\n`
  tpl += `const i18nextKeys = {\n`
  missingKeys.forEach((entry) => {
    const val = indexedResources[entry.key]
    if (val) {
      tpl += `  // ${(val.comments ?? []).map(flattenBlockComment).join(' ')}\n`
      tpl += `  ${JSON.stringify(entry.key)}: ${JSON.stringify(val.baseValue)},\n`
    }
  })
  tpl += `};\n`
  return tpl
}

/**
 * Block comment values keep their newlines and JSDoc `*` gutters. Collapse them to a
 * single line, so they cannot spill out of the `//` comment in the template.
 */
function flattenBlockComment(comment: string): string {
  return comment
    .split('\n')
    .map((line) => line.trim().replace(/^\*+\s*/, ''))
    .filter(Boolean)
    .join(' ')
}

/**
 * Shape of the `submit_translations` tool input. An array of `{key, value}` pairs
 * rather than a free-form map: strict tool use requires `additionalProperties: false`
 * on every object, which rules out schemas with dynamic keys.
 */
const translationPairsSchema = z.object({
  translations: z.array(z.object({key: z.string(), value: z.string()})),
})

/**
 * Translate the given text to the given target language, returning a map of
 * resource keys to translated values
 *
 * @param text
 * @param targetLanguage
 * @returns
 */
async function translateText(
  text: string,
  targetLanguage: string,
): Promise<Record<string, string>> {
  // Note: will throw on missing environment variable
  const anthropic = getAnthropicApi()

  if (text.trim() === '') {
    return {}
  }

  // Use `strict: true` to guarantee the response shape. Strict mode grammar-constrains
  // sampling to the schema, so the model cannot invent its own payload shape - which
  // Sonnet 5.x otherwise does for custom, non-strict tool schemas (it drifts towards
  // tool shapes from its training data, silently dropping or renaming our keys).
  // Sonnet 5.5 rejects forced tool choice (`tool` and `any`) with a 400, so we use
  // `auto` and the system prompt tells the model to call the tool.
  const message = await anthropic.messages.create({
    model: ANTHROPIC_MODEL,
    max_tokens: ANTHROPIC_MAX_TOKENS,
    system: getSystemPrompt(),
    messages: [
      {
        role: 'user',
        content: `I would like this translated to ${targetLanguage}:\n\n${text}`,
      },
    ],
    output_config: {effort: ANTHROPIC_EFFORT},
    tools: [
      {
        name: 'submit_translations',
        description:
          'Submit the translated resources. Each entry holds the original resource key (copied exactly, character for character) and the translated string as its value.',
        strict: true,
        input_schema: {
          type: 'object' as const,
          properties: {
            translations: {
              type: 'array',
              // Strict mode enforces this (only 0 or 1 is supported), which stops the
              // model from submitting an empty array.
              minItems: 1,
              items: {
                type: 'object',
                properties: {
                  key: {
                    type: 'string',
                    description: 'The resource key, copied exactly from the input',
                  },
                  value: {
                    type: 'string',
                    description: 'The translated string',
                  },
                },
                required: ['key', 'value'],
                additionalProperties: false,
              },
            },
          },
          required: ['translations'],
          additionalProperties: false,
        },
      },
    ],
    tool_choice: {type: 'auto' as const},
  })

  const toolBlock = message.content.find((block) => block.type === 'tool_use')
  if (!toolBlock || toolBlock.type !== 'tool_use') {
    // With `auto` tool choice the model may answer in text instead of calling the tool,
    // and a `max_tokens` stop reason means thinking plus response outgrew the budget.
    // The stop reason helps tell those apart.
    throw new Error(`No tool_use block in response (stop_reason: ${message.stop_reason})`)
  }

  const parsed = translationPairsSchema.safeParse(toolBlock.input)
  if (!parsed.success) {
    throw new Error(
      `Unexpected tool input from model: ${fromZodError(parsed.error).message}. ` +
        `Received: ${JSON.stringify(toolBlock.input)}`,
    )
  }

  return Object.fromEntries(parsed.data.translations.map(({key, value}) => [key, value]))
}

/**
 * Get the system prompt for the AI to translate our source code and return JSON.
 *
 * @returns The system prompt
 * @internal
 */
function getSystemPrompt(): string {
  return `You are a translation assistant. You receive i18next resource bundle keys and their English values. Translate the values into the requested target language and submit them using the submit_translations tool, as an array of {key, value} entries. Always respond by calling the submit_translations tool exactly once; never reply with plain text.

Rules:
- Submit one entry per resource, copying each key exactly as given - including any dots, underscores and plural suffixes (like "_one" or "_other").
- Translate only the values.
- Translate every resource, including ones whose comment marks them as deprecated.
- If there is nothing to translate, submit the input values as-is.
- The values may contain branded feature names of the Sanity.io platform, such as "dataset", "webhook", "GROQ", "perspective", "Content Lake" etc. Do not translate these branded terms.`
}

/**
 * Returns locale IDs that have an open, reviewed PR (approved or changes requested).
 * These should be excluded from translation to avoid wasting API calls on translations
 * that won't be pushed.
 *
 * @internal
 */
export async function getLocalesWithReviewedPRs(options?: {
  logger?: (message: string) => void
}): Promise<string[]> {
  const {logger = noop} = options ?? {}
  const locales = await getLocaleRegistry()
  const skipped: string[] = []

  for (const locale of locales) {
    const branchName = `${AUTO_TRANSLATE_BRANCH_PREFIX}/${locale.id}`
    const prLabels = await getPRLabels(branchName)
    if (prLabels?.includes(PR_LABEL_APPROVED) || prLabels?.includes(PR_LABEL_CHANGES_REQUESTED)) {
      logger(`Skipping ${locale.id}: existing PR has been reviewed`)
      skipped.push(locale.id)
    }
  }

  return skipped
}

/**
 * Push the automated changes back to origin repository
 *
 * @internal
 */
export async function pushChanges(options: {
  allLocales: boolean
  logger?: (message: string) => void
}): Promise<void> {
  const {logger = noop} = options
  const rootPath = await getRootPath()
  const locales = await getLocaleRegistry()
  const execGitCommand = (args: string[]) => execFile('git', args, {cwd: rootPath})

  // Start from main branch
  await execGitCommand(['fetch', 'origin', 'main'])
  await execGitCommand(['checkout', 'main'])

  // Check if there are _any_ changes (eg across locales)
  const {stdout: allChanges} = await execGitCommand(['status', '--porcelain'])
  if (allChanges.trim() === '') {
    return
  }

  // Store the current git sha so we can revert to it later
  const {stdout: sha} = await execGitCommand(['rev-parse', '--short', 'HEAD'])
  const headSha = sha.trim()

  // Create a branch with _all_ changes and push it, but do not create a PR for it.
  // This allows us to mass-merge all changes in one go should we _want_ to,
  // while the _default_ approach would be to wait for approvals on individual PRs.
  for (const locale of locales) {
    // Check if the locale has changes
    const {stdout: changes} = await execGitCommand(['status', '--porcelain', locale.path])
    if (changes.trim() !== '') {
      await addAndCommit(locale)
    }
  }

  if (options.allLocales) {
    // Push the "all changes" branch
    await execGitCommand([
      'push',
      'origin',
      `main:${AUTO_TRANSLATE_BRANCH_PREFIX}/translate`,
      '--force',
    ])
  }

  // Now revert to the original HEAD
  await execGitCommand(['reset', '--mixed', headSha])

  // Now do individual branches and send PRs
  for (const locale of locales) {
    // Check if the locale has changes
    const {stdout: changes} = await execGitCommand(['status', '--porcelain', locale.path])
    if (changes.trim() === '') {
      continue
    }

    const hasMaintainers = locale.maintainers.length > 0
    const branchName = `${AUTO_TRANSLATE_BRANCH_PREFIX}/${locale.id}`

    // Check if an existing PR has been reviewed (approved or changes requested).
    // If so, skip this locale to avoid overwriting reviewed translations with
    // new non-deterministic AI translations. Labels are managed by the
    // translate-labels workflow which handles nuanced review states.
    const prLabels = await getPRLabels(branchName)
    if (prLabels?.includes(PR_LABEL_APPROVED) || prLabels?.includes(PR_LABEL_CHANGES_REQUESTED)) {
      logger(`Skipping ${locale.id}: existing PR has been reviewed`)
      continue
    }

    // Switch to a branch for the given locale
    await execGitCommand(['checkout', '-B', branchName])

    // The locale has changes, add the changes to index and commit them
    const commitMessage = await addAndCommit(locale)

    // Push the branch
    await execGitCommand(['push', 'origin', branchName, '--force'])

    if (prLabels === null) {
      let body = `This PR includes AI-generated, automated translation updates for the ${locale.englishName} locale.`

      if (hasMaintainers) {
        const maintainers = locale.maintainers.map((maintainer) => `@${maintainer}`)
        body += `\n\nCC: ${maintainers.join(', ')}`
      }

      const labels = ['autotranslate', hasMaintainers ? 'awaiting-review' : 'maintainerless']
      const labelFlags = labels.flatMap((label) => ['--label', label])

      // Now create the PR 🎉
      await execFile(
        'gh',
        [
          'pr',
          'create',
          '--title',
          commitMessage,
          '--body',
          body,
          '--head',
          branchName,
          '--base',
          'main',
          '--repo',
          'sanity-io/locales',
          '--fill',

          // @todo (external?) reviewers have started failing with: `could not request reviewer: '<username>' not found`
          // '--reviewer',
          // locale.maintainers.join(','),
          ...labelFlags,
        ],
        {cwd: rootPath},
      )

      if (!hasMaintainers) {
        // Automatically merge PRs that are missing maintainers - there's no one to review
        await execFile('gh', ['pr', 'merge', branchName, '--squash', '--delete-branch', '--auto'], {
          cwd: rootPath,
        })
      }
    }

    // Switch back to main branch for next locale
    await execGitCommand(['checkout', 'main'])
  }

  async function addAndCommit(locale: Locale) {
    // The locale has changes, add the changes to index
    await execGitCommand(['add', locale.path])

    // Include a changeset so the translation update is released once the PR is merged.
    // Releases are managed by changesets, which only publishes packages that have a pending
    // changeset - a conventional commit message alone does not trigger a release.
    const changesetPath = await writeChangeset(locale)
    await execGitCommand(['add', changesetPath])

    // Commit the changes
    const commitMessage = `fix(${locale.id}): automated translation updates`
    await execGitCommand(['commit', '-m', commitMessage])

    return commitMessage
  }

  /**
   * Write a changeset declaring a patch release for the given locale package.
   * Uses a deterministic filename so repeated runs for the same locale overwrite
   * the previous changeset instead of accumulating new ones.
   */
  async function writeChangeset(locale: Locale) {
    const fileName = `auto-translate-${locale.id.toLowerCase()}.md`
    const changesetPath = joinPath(rootPath, '.changeset', fileName)
    const content = `---\n'${locale.packageName}': patch\n---\n\nAutomated translation updates\n`
    await writeFile(changesetPath, content)
    return changesetPath
  }
}

/**
 * Get the labels for an existing PR on the given branch.
 *
 * @returns Array of label names if a PR exists, or `null` if no PR exists.
 */
async function getPRLabels(branchName: string): Promise<string[] | null> {
  const {stdout} = await execFile('gh', [
    'pr',
    'list',
    '--head',
    branchName,
    '--repo',
    'sanity-io/locales',
    '--limit',
    '1',
    '--json',
    'labels',
  ])

  const prs = JSON.parse(stdout.trim() || '[]')
  if (prs.length === 0) {
    return null
  }

  return prs[0].labels.map((label: {name: string}) => label.name)
}

function noop() {
  /* intentional noop */
}
