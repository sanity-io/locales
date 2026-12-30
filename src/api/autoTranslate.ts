import {execFile as execFileCb} from 'node:child_process'
import {readFile} from 'node:fs/promises'
import {join as joinPath} from 'node:path'
import {promisify} from 'node:util'

import Anthropic from '@anthropic-ai/sdk'
import pMap from 'p-map'
import prettyMs from 'pretty-ms'
import {z} from 'zod'
import {fromZodError} from 'zod-validation-error'

import {buildResourceBundle} from '../api/builders/buildResourceBundle'
import type {Locale, LocaleWithResources, Resource} from '../types'
import {getOrderedResources} from '../util/getOrderedResources'
import {getRootPath} from '../util/getRootPath'
import {describePluralForm} from '../util/pluralization'
import {writeFormattedFile} from '../util/writeFormattedFile'
import {
  collectInlineSuggestions,
  extractMentionedKeys,
  filterTrustedReviewFeedback,
  type GeneralFeedbackItem,
  type InlineFeedbackItem,
  mergeTranslationValue,
  normalizeGraphQLAuthorLogin,
  parseResourceBundleSource,
  type PRReviewFeedback,
  type RawPRReviewData,
  WRITE_PERMISSIONS,
} from './autoTranslateReviews'
import {getLocaleMaintainers, PR_LABEL_APPROVED} from './ghLabels'
import {getLocaleRegistry} from './registry'

const execFile = promisify(execFileCb)

const ANTHROPIC_MODEL = 'claude-sonnet-5-6'

/**
 * Controls how many tokens the model spends (thinking depth, verbosity), not sampling
 * randomness. Adaptive thinking is always on for this model, and `low` lets it skip
 * thinking on simple requests. The model default is `medium`, so keep this explicit.
 * Step up to `medium` if translations regress.
 */
const ANTHROPIC_EFFORT = 'low'

/**
 * Review feedback asks for small, exact edits (often punctuation only, like half-width to
 * full-width), which `low` effort tends to judge as already satisfied and skip.
 */
const ANTHROPIC_REVIEW_EFFORT = 'medium'

/**
 * Keys per review feedback request; one large request lets the model skip corrections.
 */
const REVIEW_BATCH_SIZE = 25

/**
 * Ceiling for thinking plus response tokens. Generous on purpose: unused budget is not
 * billed, and a truncated response arrives without the tool call we require.
 */
const ANTHROPIC_MAX_TOKENS = 16000

/**
 * How many times to request a batch when the model submits no usable translations: an empty
 * `translations` array, or output that fails the strict tool schema.
 */
const MAX_BATCH_ATTEMPTS = 3

/**
 * How many times to send a review feedback request when the model's output fails the strict
 * tool schema.
 */
const MAX_REVIEW_SCHEMA_ATTEMPTS = 3

/**
 * Prefix that preceeds the name of the auto-translated locale branch
 * (or `translate` for the complete set)
 *
 * @internal
 */
export const AUTO_TRANSLATE_BRANCH_PREFIX = 'fix/auto'

const GITHUB_REPO = 'sanity-io/locales'
const GITHUB_OWNER = 'sanity-io'
const TRANSLATION_GUIDELINES_FILENAME = 'TRANSLATION_GUIDELINES.md'

/**
 * Loads optional per-locale translation guidelines from `TRANSLATION_GUIDELINES.md`
 * in the locale's root directory. Returns `undefined` if the file does not exist or is empty.
 *
 * @internal
 */
export async function loadLocaleGuidelines(localePath: string): Promise<string | undefined> {
  try {
    const content = await readFile(joinPath(localePath, TRANSLATION_GUIDELINES_FILENAME), 'utf8')
    const trimmed = content.trim()
    return trimmed.length > 0 ? trimmed : undefined
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'code' in err && err.code === 'ENOENT') {
      return undefined
    }
    throw err
  }
}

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
 * State loaded for an already-open `fix/auto/<locale>` PR so a re-run continues
 * from the PR's existing translations and applies trusted review feedback.
 *
 * @internal
 */
export interface OpenLocalePRContext {
  localeId: string
  prNumber: number
  headSha: string
  labels: string[]
  behindBy: number
  mergeable: boolean | null
  prTranslationsByNamespace: Map<string, Record<string, string>>
  baseTranslationsByNamespace: Map<string, Record<string, string>>
  prRawFiles: Map<string, string>
  prChangedKeysByNamespace: Map<string, string[]>
  hasChangesetFile: boolean
  rawReviewData: RawPRReviewData
  maintainers: string[]
  hasWriteAccess: (login: string) => Promise<boolean>
}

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
   * Optional map of open PR contexts keyed by locale ID, used in git mode to continue
   * existing PRs instead of re-translating from `main`.
   */
  openPRContexts?: Map<string, OpenLocalePRContext>

  /**
   * Optional logging function that will be called with progress messages
   *
   * @param message - The message to log
   */
  logger?: (message: string) => void
}

/**
 * Merge an open PR's existing translations onto the reconciled `main` locale resources
 * in memory, returning namespaces whose values changed relative to `main`.
 */
function mergeOpenPRIntoLocale(
  locale: LocaleWithResources,
  openPR: OpenLocalePRContext,
): Set<string> {
  const modifiedNamespaces = new Set<string>()

  for (const ns of locale.namespaces) {
    const prTranslations = openPR.prTranslationsByNamespace.get(ns.namespace)
    if (!prTranslations) {
      continue
    }
    const baseTranslations = openPR.baseTranslationsByNamespace.get(ns.namespace) ?? {}
    let changed = false

    for (const resource of ns.resources) {
      const merged = mergeTranslationValue(
        baseTranslations[resource.key] ?? null,
        resource.value,
        prTranslations[resource.key] ?? null,
      )
      if (merged !== resource.value) {
        resource.value = merged
        changed = true
      }
    }

    if (changed) {
      ns.missingResources = ns.resources.filter((resource) => resource.value === null)
      modifiedNamespaces.add(ns.namespace)
    }
  }

  return modifiedNamespaces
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
  const {targetLocales, namespaces, openPRContexts, logger = noop} = options
  const {locales} = await getOrderedResources()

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
    const localeName = locale.englishName || locale.name
    const localeGuidelines = await loadLocaleGuidelines(locale.path)
    const openPR = openPRContexts?.get(locale.id)
    let reviewFeedback: PRReviewFeedback | null = null

    if (openPR) {
      logger(
        `[${locale.id}] Continuing open PR #${openPR.prNumber} (merging existing translations)`,
      )
      const mergedNamespaces = mergeOpenPRIntoLocale(locale, openPR)
      for (const ns of locale.namespaces) {
        if (mergedNamespaces.has(ns.namespace)) {
          const moduleCode = buildResourceBundle(ns.resources)
          await writeFormattedFile(ns.filePath, moduleCode)
        }
      }

      const currentTranslationsByNamespace = new Map<string, Record<string, string>>()
      const namespaceKeysByNamespace = new Map<string, Set<string>>()
      for (const ns of locale.namespaces) {
        const translations: Record<string, string> = {}
        const keys = new Set<string>()
        for (const resource of ns.resources) {
          keys.add(resource.key)
          if (resource.value !== null) {
            translations[resource.key] = resource.value
          }
        }
        currentTranslationsByNamespace.set(ns.namespace, translations)
        namespaceKeysByNamespace.set(ns.namespace, keys)
      }

      reviewFeedback = await filterTrustedReviewFeedback(openPR.rawReviewData, {
        localeId: locale.id,
        maintainers: openPR.maintainers,
        hasWriteAccess: openPR.hasWriteAccess,
        currentTranslationsByNamespace,
        namespaceKeysByNamespace,
        logger,
      })

      if (reviewFeedback.inline.length > 0 || reviewFeedback.general.length > 0) {
        logger(
          `[${locale.id}] Found ${reviewFeedback.inline.length} inline thread(s) and ` +
            `${reviewFeedback.general.length} general review item(s) from trusted authors`,
        )
      }
    }

    for (const ns of locale.namespaces) {
      if (namespaces && !namespaces.includes(ns.namespace)) {
        continue
      }
      if (ns.missingResources.length === 0) {
        continue
      }

      const missingKeys = ns.missingResources.map((resource) => ({
        key: resource.key,
        pluralizable: resource.isPluralizable,
      }))

      logger(
        `[${locale.id}] Found ${missingKeys.length} missing resources for ${localeName} in ${ns.namespace}`,
      )

      const BATCH_SIZE = 25
      const batches: Array<typeof missingKeys> = []
      let batch: typeof missingKeys = []
      for (const key of missingKeys) {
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

      const generalGuidance = reviewFeedback?.general ?? []
      const numTranslatedInBatches = await pMap(
        batches,
        async function translateBatch(currentBatch, index) {
          const tpl = templateMissingResources(ns.indexedResources, currentBatch, locale.id)
          const batchLabel = `batch ${index + 1} of namespace ${ns.namespace}`
          const startTime = Date.now()
          let translation: Record<string, string> = {}
          for (let attempt = 1; attempt <= MAX_BATCH_ATTEMPTS; attempt++) {
            translation = await translateText(tpl, localeName, generalGuidance, localeGuidelines)
            if (Object.keys(translation).length > 0) {
              break
            }
            logger(
              `[${locale.id}] [WARN] Model returned no translations for ${batchLabel} (attempt ${attempt}/${MAX_BATCH_ATTEMPTS})`,
            )
          }
          const duration = prettyMs(Date.now() - startTime)

          if (Object.keys(translation).length === 0) {
            logger(
              `[${locale.id}] [WARN] Skipping ${batchLabel} after ${MAX_BATCH_ATTEMPTS} attempts, ` +
                `leaving ${currentBatch.length} keys untranslated: ${currentBatch.map(({key}) => key).join(', ')}`,
            )
            return 0
          }

          logger(`[${locale.id}] Translated batch ${index + 1} in ${duration}`)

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

      if (numTranslatedInNamespace > 0) {
        const moduleCode = buildResourceBundle(ns.resources)
        await writeFormattedFile(ns.filePath, moduleCode)
      }
    }

    if (
      openPR &&
      reviewFeedback &&
      (reviewFeedback.inline.length > 0 || reviewFeedback.general.length > 0)
    ) {
      numTotalTranslated += await applyReviewFeedbackToLocale({
        locale,
        localeName,
        localeGuidelines,
        openPR,
        feedback: reviewFeedback,
        namespaces,
        logger,
      })
    }
  }

  return numTotalTranslated
}

async function applyReviewFeedbackToLocale(params: {
  locale: LocaleWithResources
  localeName: string
  localeGuidelines?: string
  openPR: OpenLocalePRContext
  feedback: PRReviewFeedback
  namespaces?: string[]
  logger: (message: string) => void
}): Promise<number> {
  const {locale, localeName, localeGuidelines, openPR, feedback, namespaces, logger} = params

  const inlineByNamespace = new Map<string, InlineFeedbackItem[]>()
  for (const item of feedback.inline) {
    const list = inlineByNamespace.get(item.namespace) ?? []
    list.push(item)
    inlineByNamespace.set(item.namespace, list)
  }

  let totalUpdated = 0

  for (const ns of locale.namespaces) {
    if (namespaces && !namespaces.includes(ns.namespace)) {
      continue
    }

    const plan = planNamespaceReview({
      indexedResources: ns.indexedResources,
      inlineFeedback: inlineByNamespace.get(ns.namespace) ?? [],
      generalFeedback: feedback.general,
      prChangedKeys: openPR.prChangedKeysByNamespace.get(ns.namespace) ?? [],
    })

    let nsUpdated = 0

    if (plan.suggestedValues.size > 0) {
      let applied = 0
      for (const [key, value] of plan.suggestedValues) {
        const resource = ns.indexedResources[key]
        if (!resource || resource.value === value) {
          continue
        }
        resource.value = value
        applied++
      }
      logger(
        `[${locale.id}] Applied ${applied} exact review suggestion(s) in ${ns.namespace}` +
          ` (${plan.suggestedValues.size - applied} already up to date)`,
      )
      nsUpdated += applied
    }

    for (const item of plan.unaddressedInline) {
      logger(
        `[${locale.id}] [WARN] No reviewable keys for inline feedback in ${item.path} ` +
          `from ${item.comments.map((comment) => `@${comment.author}`).join(', ')}`,
      )
    }

    if (plan.batches.length > 0) {
      const numKeys = plan.batches.reduce((acc, batch) => acc + batch.keys.length, 0)
      logger(
        `[${locale.id}] Applying review feedback to ${numKeys} key(s) in ${ns.namespace} ` +
          `(${plan.batches.length} batch(es))`,
      )
      const startTime = Date.now()
      // A failed batch must not discard the exact suggestions or the other batches; its
      // threads stay unresolved, so the next run retries them
      const results = await pMap(
        plan.batches,
        async (batch, index) => {
          try {
            return await applyReviewFeedbackText(
              templateReviewFeedback({
                indexedResources: ns.indexedResources,
                keys: batch.keys,
                inlineFeedback: batch.inline,
                generalFeedback: feedback.general,
              }),
              localeName,
              localeGuidelines,
            )
          } catch (err: unknown) {
            logger(
              `[${locale.id}] [WARN] Review feedback batch ${index + 1} of ${ns.namespace} failed, ` +
                `leaving ${batch.keys.length} key(s) for the next run: ${err instanceof Error ? err.message : String(err)}`,
            )
            return null
          }
        },
        {concurrency: 3},
      )
      const duration = prettyMs(Date.now() - startTime)

      let modelUpdated = 0
      const unchangedTargetKeys: string[] = []
      for (const [index, batch] of plan.batches.entries()) {
        const updates = results[index]
        if (!updates) {
          continue
        }
        const allowedKeys = new Set(batch.keys)
        for (const [key, value] of Object.entries(updates)) {
          const resource = ns.indexedResources[key]
          if (!allowedKeys.has(key) || !resource || resource.value === value) {
            continue
          }
          resource.value = value
          modelUpdated++
        }
        const targetKeys = new Set(batch.inline.flatMap((item) => item.targetKeys))
        unchangedTargetKeys.push(
          ...batch.keys.filter((key) => targetKeys.has(key) && !(key in updates)),
        )
      }

      logger(
        `[${locale.id}] Applied ${modelUpdated} review update(s) in ${ns.namespace} (${duration})`,
      )
      if (unchangedTargetKeys.length > 0) {
        logger(
          `[${locale.id}] Model left ${unchangedTargetKeys.length} key(s) targeted by inline feedback ` +
            `unchanged in ${ns.namespace}: ${unchangedTargetKeys.join(', ')}`,
        )
      }
      nsUpdated += modelUpdated
    }

    totalUpdated += nsUpdated

    if (nsUpdated > 0) {
      const moduleCode = buildResourceBundle(ns.resources)
      await writeFormattedFile(ns.filePath, moduleCode)
    }
  }

  return totalUpdated
}

/**
 * @internal
 */
export interface NamespaceReviewPlan {
  /**
   * Exact values from trusted `suggestion` blocks, applied without the model
   */
  suggestedValues: Map<string, string>
  /**
   * Model requests for the remaining feedback, each with the keys it may change
   */
  batches: Array<{keys: string[]; inline: InlineFeedbackItem[]}>
  /**
   * Inline feedback that needs the model but has no key it could change
   */
  unaddressedInline: InlineFeedbackItem[]
}

/**
 * Split a namespace's trusted review feedback into exact suggestions and batched model
 * requests. Keys set by a suggestion are never handed to the model, so the reviewer's
 * exact value cannot be rewritten.
 *
 * @internal
 */
export function planNamespaceReview(params: {
  indexedResources: Record<string, Resource | undefined>
  inlineFeedback: InlineFeedbackItem[]
  generalFeedback: GeneralFeedbackItem[]
  prChangedKeys: string[]
}): NamespaceReviewPlan {
  const {indexedResources, inlineFeedback, generalFeedback, prChangedKeys} = params

  const suggestedValues = new Map(
    Array.from(collectInlineSuggestions(inlineFeedback)).filter(
      ([key]) => indexedResources[key] !== undefined,
    ),
  )

  const isReviewable = (key: string) => {
    const resource = indexedResources[key]
    return !suggestedValues.has(key) && resource !== undefined && resource.value !== null
  }
  const fallbackKeys = prChangedKeys.filter(isReviewable)

  const keysByInlineItem = new Map<InlineFeedbackItem, string[]>()
  const unaddressedInline: InlineFeedbackItem[] = []
  for (const item of inlineFeedback) {
    if (item.resolvedBySuggestions) {
      continue
    }
    // Only feedback without a specific key, or whose keys are all set by suggestions, may
    // touch the PR's other changed keys
    const targetKeys = item.targetKeys.filter(isReviewable)
    const canFallBack = item.targetKeys.every((key) => suggestedValues.has(key))
    const keys = targetKeys.length > 0 ? targetKeys : canFallBack ? fallbackKeys : []
    if (keys.length === 0) {
      unaddressedInline.push(item)
      continue
    }
    keysByInlineItem.set(item, keys)
  }

  const candidateKeys = new Set<string>()
  for (const keys of keysByInlineItem.values()) {
    for (const key of keys) {
      candidateKeys.add(key)
    }
  }
  if (generalFeedback.length > 0) {
    for (const key of fallbackKeys) {
      candidateKeys.add(key)
    }
    const nsKeys = Object.keys(indexedResources)
    for (const item of generalFeedback) {
      for (const key of extractMentionedKeys(item.body, nsKeys)) {
        if (isReviewable(key)) {
          candidateKeys.add(key)
        }
      }
    }
  }

  const keysToReview = Array.from(candidateKeys)
  const batches: NamespaceReviewPlan['batches'] = []
  for (let i = 0; i < keysToReview.length; i += REVIEW_BATCH_SIZE) {
    const keys = keysToReview.slice(i, i + REVIEW_BATCH_SIZE)
    const batchKeys = new Set(keys)
    const inline = Array.from(keysByInlineItem)
      .filter(([, itemKeys]) => itemKeys.some((key) => batchKeys.has(key)))
      .map(([item]) => item)
    batches.push({keys, inline})
  }

  return {suggestedValues, batches, unaddressedInline}
}

/**
 * Takes existing resources, missing key names and generates a template for the AI to translate.
 * Expects the missing keys to already have values in indexedResources.
 *
 * @param indexedResources - Base resources, eg english variants
 * @param missingKeys - The keys that are missing from the target locale
 * @param localeId - The target locale, used to describe which counts select each plural form
 * @returns A template string that can be translated
 * @internal
 */
export function templateMissingResources(
  indexedResources: Record<string, Resource | undefined>,
  missingKeys: {key: string; pluralizable: boolean}[],
  localeId?: string,
): string {
  let tpl = `// English base translation\n`
  tpl += `const i18nextKeys = {\n`
  missingKeys.forEach((entry) => {
    const val = indexedResources[entry.key]
    if (val) {
      tpl += `  // ${(val.comments ?? []).map(flattenBlockComment).join(' ')}\n`
      const pluralForm = localeId ? describePluralForm(entry.key, localeId) : ''
      if (pluralForm) {
        tpl += `  // ${pluralForm}\n`
      }
      tpl += `  ${JSON.stringify(entry.key)}: ${JSON.stringify(val.baseValue)},\n`
    }
  })
  tpl += `};\n`
  return tpl
}

/**
 * Formats existing translations alongside trusted PR review feedback for the model.
 *
 * @internal
 */
export function templateReviewFeedback(params: {
  indexedResources: Record<string, Resource | undefined>
  keys: string[]
  inlineFeedback: InlineFeedbackItem[]
  generalFeedback: GeneralFeedbackItem[]
}): string {
  const {indexedResources, keys, inlineFeedback, generalFeedback} = params
  const lines: string[] = ['// Existing translations on this PR (English base -> current value)']

  for (const key of keys) {
    const val = indexedResources[key]
    if (!val || val.value === null) {
      continue
    }
    const comment = (val.comments ?? []).map(flattenBlockComment).join(' ')
    if (comment) {
      lines.push(`// ${comment}`)
    }
    lines.push(
      `${JSON.stringify(key)}: { english: ${JSON.stringify(val.baseValue)}, current: ${JSON.stringify(val.value)} }`,
    )
  }

  lines.push('', 'Review feedback from trusted reviewers:')

  for (const item of inlineFeedback) {
    const keyInfo = item.targetKeys.length > 0 ? ` (${item.targetKeys.join(', ')})` : ''
    lines.push(`- File ${item.path}${keyInfo}:`)
    for (const comment of item.comments) {
      lines.push(`  @${comment.author}: ${comment.body}`)
    }
  }

  for (const item of generalFeedback) {
    lines.push(`- General review by @${item.author}: ${item.body}`)
  }

  return `${lines.join('\n')}\n`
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

function buildSubmitTranslationsTool(minItems: 0 | 1) {
  return {
    name: 'submit_translations',
    description:
      'Submit the translated resources. Each entry holds the original resource key (copied exactly, character for character) and the translated string as its value.',
    strict: true,
    input_schema: {
      type: 'object' as const,
      properties: {
        translations: {
          type: 'array',
          minItems,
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
  }
}

/**
 * The model's output did not match the strict tool schema, so there is nothing to use.
 */
class SchemaEnforcementError extends Error {}

async function callTranslationModel(params: {
  system: string
  userContent: string
  minItems: 0 | 1
  effort: typeof ANTHROPIC_EFFORT | typeof ANTHROPIC_REVIEW_EFFORT
}): Promise<Record<string, string>> {
  const anthropic = getAnthropicApi()
  // Use `strict: true` to constrain the response shape. Sonnet 5.6 rejects forced tool
  // choice (`tool` and `any`) with a 400, so we use `auto` and instruct the model to
  // call the tool in the system prompt.
  const message = await anthropic.messages.create({
    model: ANTHROPIC_MODEL,
    max_tokens: ANTHROPIC_MAX_TOKENS,
    system: params.system,
    messages: [{role: 'user', content: params.userContent}],
    output_config: {effort: params.effort},
    tools: [buildSubmitTranslationsTool(params.minItems)],
    tool_choice: {type: 'auto' as const},
  })

  if (isSchemaEnforcementFailure(message.stop_reason)) {
    throw new SchemaEnforcementError(
      `Model output did not match the tool schema (stop_reason: ${message.stop_reason})`,
    )
  }

  // Any other stop reason can come with an unfinished tool call that still parses, which
  // would silently drop translations.
  const toolBlock = message.content.find((block) => block.type === 'tool_use')
  if (message.stop_reason !== 'tool_use' || !toolBlock) {
    throw new Error(`No complete tool call in response (stop_reason: ${message.stop_reason})`)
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
 * Sonnet 5.6 can end a response with this stop reason when its output does not match a
 * strict tool schema. Takes a string because older SDK versions do not type it.
 */
function isSchemaEnforcementFailure(stopReason: string | null): boolean {
  return stopReason === 'schema_enforcement_failed'
}

/**
 * Requests translations for a template of missing resources. Resolves to an empty object when
 * the model submits nothing usable, so the caller can retry or skip the batch.
 *
 * @internal
 */
export async function translateText(
  text: string,
  targetLanguage: string,
  generalGuidance: GeneralFeedbackItem[] = [],
  localeGuidelines?: string,
): Promise<Record<string, string>> {
  if (text.trim() === '') {
    return {}
  }

  let userContent = `I would like this translated to ${targetLanguage}:\n\n${text}`
  if (generalGuidance.length > 0) {
    const guidanceLines = generalGuidance.map((item) => `- @${item.author}: ${item.body}`)
    userContent += `\nReviewer terminology/style guidance to follow:\n${guidanceLines.join('\n')}\n`
  }

  try {
    return await callTranslationModel({
      system: getSystemPrompt(localeGuidelines),
      userContent,
      minItems: 1,
      effort: ANTHROPIC_EFFORT,
    })
  } catch (err: unknown) {
    if (err instanceof SchemaEnforcementError) {
      return {}
    }
    throw err
  }
}

/**
 * Requests updates for a review feedback prompt. An empty result means no key needs to change,
 * so repeated schema failures throw instead.
 *
 * @internal
 */
export async function applyReviewFeedbackText(
  prompt: string,
  targetLanguage: string,
  localeGuidelines?: string,
): Promise<Record<string, string>> {
  if (prompt.trim() === '') {
    return {}
  }

  for (let attempt = 1; ; attempt++) {
    try {
      return await callTranslationModel({
        system: getReviewSystemPrompt(localeGuidelines),
        userContent: `Apply the trusted review feedback for ${targetLanguage}:\n\n${prompt}`,
        minItems: 0,
        effort: ANTHROPIC_REVIEW_EFFORT,
      })
    } catch (err: unknown) {
      if (!(err instanceof SchemaEnforcementError) || attempt >= MAX_REVIEW_SCHEMA_ATTEMPTS) {
        throw err
      }
    }
  }
}

function appendLocaleGuidelines(basePrompt: string, localeGuidelines?: string): string {
  const trimmed = localeGuidelines?.trim()
  if (!trimmed) {
    return basePrompt
  }
  return `${basePrompt}\n\nLocale-specific translation guidelines (apply these on top of the global rules above; global rules about preserving branded Sanity.io terms still take precedence):\n\n${trimmed}`
}

function getSystemPrompt(localeGuidelines?: string): string {
  return appendLocaleGuidelines(
    `You are a translation assistant. You receive i18next resource bundle keys and their English values. Translate the values into the requested target language and submit them using the submit_translations tool, as an array of {key, value} entries. Always respond by calling the submit_translations tool exactly once; never reply with plain text.

Rules:
- Submit one entry per resource, copying each key exactly as given - including any dots, underscores and plural suffixes (like "_one" or "_other").
- Translate only the values.
- Translate every resource, including ones whose comment marks them as deprecated.
- Keys ending in "_zero", "_one", "_two", "_few", "_many" or "_other" are plural forms, chosen by the value of {{count}}. A comment says which counts use the form in the target language. Write the grammatically correct target language text for those counts, even when the English value is the generic English plural.
- If there is nothing to translate, submit the input values as-is.
- The values may contain branded feature names of the Sanity.io platform, such as "dataset", "webhook", "GROQ", "perspective", "Content Lake" etc. Do not translate these branded terms.`,
    localeGuidelines,
  )
}

function getReviewSystemPrompt(localeGuidelines?: string): string {
  return appendLocaleGuidelines(
    `You are a translation assistant applying trusted pull request review feedback to existing i18next resource bundle translations. Always respond by calling the submit_translations tool exactly once; never reply with plain text.

Rules:
- Apply every actionable correction, terminology change, or suggestion in the review feedback to the affected keys.
- Punctuation-only corrections are real changes: apply them exactly, for example half-width "," or "?" to full-width "，" or "？".
- When feedback contains a GitHub suggestion block for a key, use the suggested value exactly.
- Copy each key exactly as given - including any dots, underscores, and plural suffixes.
- Only include keys whose translation actually needs to change. If a key's current translation already satisfies the review feedback, omit it. If all feedback is already addressed, submit an empty translations array.
- Preserve placeholders like {{mimeType}} or {{count}} and branded Sanity.io terms ("dataset", "webhook", "GROQ", "perspective", "Content Lake", etc.).`,
    localeGuidelines,
  )
}

const gitCompareSchema = z.object({
  behind_by: z.number().default(0),
  merge_base_commit: z.object({
    sha: z.string(),
    commit: z.object({
      tree: z.object({sha: z.string()}),
    }),
  }),
  files: z
    .array(
      z.object({
        filename: z.string(),
        status: z.string(),
      }),
    )
    .default([]),
})

const gitTreeSchema = z.object({
  sha: z.string(),
})

const gitCommitSchema = z.object({
  sha: z.string(),
  tree: z.object({sha: z.string()}),
})

const openPullSummarySchema = z.object({
  number: z.number(),
  head: z.object({sha: z.string(), ref: z.string()}),
  base: z.object({ref: z.string()}),
  labels: z.array(z.object({name: z.string()})),
})

const pullDetailsSchema = z.object({
  mergeable: z.boolean().nullable(),
})

const fileContentsSchema = z.object({
  content: z.string(),
  encoding: z.string().optional(),
})

const collaboratorPermissionSchema = z.object({
  permission: z.string(),
})

const graphqlActorSchema = z
  .object({
    __typename: z.string().optional(),
    login: z.string(),
  })
  .nullable()

const graphqlPageInfoSchema = z.object({
  hasNextPage: z.boolean(),
  endCursor: z.string().nullable(),
})

const graphqlThreadCommentSchema = z.object({
  author: graphqlActorSchema,
  body: z.string(),
  diffHunk: z.string(),
  createdAt: z.string(),
})

const prReviewsGraphQLSchema = z.object({
  data: z.object({
    repository: z.object({
      pullRequest: z
        .object({
          commits: z.object({
            nodes: z.array(
              z.object({
                commit: z.object({
                  committedDate: z.string(),
                }),
              }),
            ),
          }),
          reviewThreads: z.object({
            pageInfo: graphqlPageInfoSchema,
            nodes: z.array(
              z.object({
                id: z.string(),
                isResolved: z.boolean(),
                isOutdated: z.boolean(),
                path: z.string(),
                line: z.number().nullish(),
                startLine: z.number().nullish(),
                originalLine: z.number().nullish(),
                originalStartLine: z.number().nullish(),
                comments: z.object({
                  pageInfo: graphqlPageInfoSchema,
                  nodes: z.array(graphqlThreadCommentSchema),
                }),
              }),
            ),
          }),
          reviews: z.object({
            pageInfo: graphqlPageInfoSchema,
            nodes: z.array(
              z.object({
                author: graphqlActorSchema,
                state: z.string(),
                body: z.string(),
                submittedAt: z.string().nullable(),
              }),
            ),
          }),
          comments: z.object({
            pageInfo: graphqlPageInfoSchema,
            nodes: z.array(
              z.object({
                author: graphqlActorSchema,
                body: z.string(),
                createdAt: z.string(),
              }),
            ),
          }),
        })
        .nullable(),
    }),
  }),
})

const threadCommentsGraphQLSchema = z.object({
  data: z.object({
    node: z
      .object({
        comments: z.object({
          pageInfo: graphqlPageInfoSchema,
          nodes: z.array(graphqlThreadCommentSchema),
        }),
      })
      .nullable(),
  }),
})

interface OpenPullRequest {
  number: number
  headSha: string
  headRef: string
  baseRef: string
  labels: string[]
  mergeable: boolean | null
}

interface CommitComparison {
  mergeBaseSha: string
  mergeBaseTreeSha: string
  behindBy: number
  files: Array<{filename: string; status: string}>
}

/**
 * @internal
 */
export interface PorcelainFileChange {
  path: string
  deleted: boolean
}

type GitTreeEntry =
  | {path: string; mode: '100644'; type: 'blob'; content: string}
  | {path: string; mode: '100644'; type: 'blob'; sha: null}

/**
 * @internal
 */
export interface GitHubGitClient {
  getMergeBase(base: string, head: string): Promise<{commitSha: string; treeSha: string}>
  compareCommits(base: string, head: string): Promise<CommitComparison>
  getCommitTree(commitSha: string): Promise<{commitSha: string; treeSha: string}>
  getFileContent(path: string, ref: string): Promise<string | null>
  getOpenPR(branch: string): Promise<OpenPullRequest | null>
  getPRReviewData(prNumber: number): Promise<RawPRReviewData>
  hasWriteAccess(username: string): Promise<boolean>
  createCommit(params: {
    parentCommitSha: string
    parentTreeSha?: string
    additionalParentShas?: string[]
    baseTreeSha: string
    message: string
    entries: GitTreeEntry[]
  }): Promise<{commitSha: string; treeSha: string} | null>
  fastForwardBranchRef(branch: string, commitSha: string): Promise<'updated' | 'conflict'>
  recreateBranchRef(branch: string, commitSha: string): Promise<void>
}

/**
 * Parse NUL-separated output from `git status --porcelain -z -uall`.
 *
 * @internal
 */
export function parsePorcelainStatus(stdout: string): PorcelainFileChange[] {
  const tokens = stdout.split('\0')
  const changes: PorcelainFileChange[] = []

  for (let i = 0; i < tokens.length; i++) {
    const entry = tokens[i]
    if (!entry) {
      continue
    }

    const indexStatus = entry[0]
    const worktreeStatus = entry[1]
    const filePath = entry.slice(3)

    if (indexStatus === 'R' || indexStatus === 'C') {
      const origPath = tokens[++i]
      if (indexStatus === 'R' && origPath) {
        changes.push({path: origPath, deleted: true})
      }
    }

    changes.push({
      path: filePath,
      deleted: indexStatus === 'D' || worktreeStatus === 'D',
    })
  }

  return changes
}

/**
 * Create a minimal GitHub Git Data & PR API client. Commits created without explicit
 * `author` or `committer` fields are automatically signed by GitHub (`web-flow`,
 * `verified: true`) under the authenticated token's identity.
 *
 * @internal
 */
export function createGitHubGitClient(options: {
  repository: string
  token: string
  fetchImpl?: typeof fetch
  mergeableRetryDelayMs?: number
}): GitHubGitClient {
  const {repository, token, fetchImpl = fetch, mergeableRetryDelayMs = 1000} = options
  const [owner = '', repoName = ''] = repository.split('/')
  const baseHeaders = {
    'Accept': 'application/vnd.github+json',
    'Authorization': `Bearer ${token}`,
    'X-GitHub-Api-Version': '2022-11-28',
  }
  const writeAccessCache = new Map<string, boolean>()

  async function request(method: string, path: string, body?: unknown): Promise<Response> {
    const url = path.startsWith('https://')
      ? path
      : `https://api.github.com/repos/${repository}${path}`
    return fetchImpl(url, {
      method,
      headers:
        body === undefined ? baseHeaders : {...baseHeaders, 'Content-Type': 'application/json'},
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  }

  async function requestJson<T>(
    method: string,
    path: string,
    schema: z.ZodType<T>,
    body?: unknown,
  ): Promise<T> {
    const res = await request(method, path, body)
    if (!res.ok) {
      throw new Error(
        `GitHub API ${method} ${path.startsWith('https://') ? path : `/repos/${repository}${path}`} failed with ${res.status}: ${await res.text()}`,
      )
    }
    return schema.parse(await res.json())
  }

  return {
    async getMergeBase(base, head) {
      const comparison = await requestJson('GET', `/compare/${base}...${head}`, gitCompareSchema)
      return {
        commitSha: comparison.merge_base_commit.sha,
        treeSha: comparison.merge_base_commit.commit.tree.sha,
      }
    },

    async compareCommits(base, head) {
      const comparison = await requestJson('GET', `/compare/${base}...${head}`, gitCompareSchema)
      return {
        mergeBaseSha: comparison.merge_base_commit.sha,
        mergeBaseTreeSha: comparison.merge_base_commit.commit.tree.sha,
        behindBy: comparison.behind_by,
        files: comparison.files,
      }
    },

    async getCommitTree(commitSha) {
      const commit = await requestJson('GET', `/git/commits/${commitSha}`, gitCommitSchema)
      return {commitSha: commit.sha, treeSha: commit.tree.sha}
    },

    async getFileContent(path, ref) {
      const encodedPath = path.split('/').map(encodeURIComponent).join('/')
      const res = await request('GET', `/contents/${encodedPath}?ref=${encodeURIComponent(ref)}`)
      if (res.status === 404) {
        return null
      }
      if (!res.ok) {
        throw new Error(
          `GitHub API GET /repos/${repository}/contents/${path} failed with ${res.status}: ${await res.text()}`,
        )
      }
      const parsed = fileContentsSchema.parse(await res.json())
      return Buffer.from(parsed.content, 'base64').toString('utf8')
    },

    async getOpenPR(branch) {
      const headParam = encodeURIComponent(`${owner || GITHUB_OWNER}:${branch}`)
      const pulls = await requestJson(
        'GET',
        `/pulls?state=open&head=${headParam}&base=main&per_page=1`,
        z.array(openPullSummarySchema),
      )
      const pr = pulls[0]
      if (!pr) {
        return null
      }
      let details = await requestJson('GET', `/pulls/${pr.number}`, pullDetailsSchema)
      for (let attempt = 0; attempt < 2 && details.mergeable === null; attempt++) {
        if (mergeableRetryDelayMs > 0) {
          await new Promise((resolve) => setTimeout(resolve, mergeableRetryDelayMs))
        }
        details = await requestJson('GET', `/pulls/${pr.number}`, pullDetailsSchema)
      }
      return {
        number: pr.number,
        headSha: pr.head.sha,
        headRef: pr.head.ref,
        baseRef: pr.base.ref,
        labels: pr.labels.map((label) => label.name),
        mergeable: details.mergeable,
      }
    },

    async getPRReviewData(prNumber) {
      const threads: RawPRReviewData['threads'] = []
      const reviews: RawPRReviewData['reviews'] = []
      const issueComments: RawPRReviewData['issueComments'] = []
      let headCommittedAt: string | null = null

      let threadsCursor: string | null = null
      let reviewsCursor: string | null = null
      let commentsCursor: string | null = null
      let hasMoreThreads = true
      let hasMoreReviews = true
      let hasMoreComments = true

      while (hasMoreThreads || hasMoreReviews || hasMoreComments) {
        const result: z.infer<typeof prReviewsGraphQLSchema> = await requestJson(
          'POST',
          'https://api.github.com/graphql',
          prReviewsGraphQLSchema,
          {
            query: `query(
              $owner: String!
              $name: String!
              $number: Int!
              $threadsCursor: String
              $reviewsCursor: String
              $commentsCursor: String
            ) {
              repository(owner: $owner, name: $name) {
                pullRequest(number: $number) {
                  commits(last: 1) { nodes { commit { committedDate } } }
                  reviewThreads(first: 100, after: $threadsCursor) {
                    pageInfo { hasNextPage endCursor }
                    nodes {
                      id
                      isResolved
                      isOutdated
                      path
                      line
                      startLine
                      originalLine
                      originalStartLine
                      comments(first: 50) {
                        pageInfo { hasNextPage endCursor }
                        nodes {
                          author { __typename login }
                          body
                          diffHunk
                          createdAt
                        }
                      }
                    }
                  }
                  reviews(first: 100, after: $reviewsCursor) {
                    pageInfo { hasNextPage endCursor }
                    nodes {
                      author { __typename login }
                      state
                      body
                      submittedAt
                    }
                  }
                  comments(first: 100, after: $commentsCursor) {
                    pageInfo { hasNextPage endCursor }
                    nodes {
                      author { __typename login }
                      body
                      createdAt
                    }
                  }
                }
              }
            }`,
            variables: {
              owner,
              name: repoName,
              number: prNumber,
              threadsCursor,
              reviewsCursor,
              commentsCursor,
            },
          },
        )

        const pr = result.data.repository.pullRequest
        if (!pr) {
          break
        }

        if (headCommittedAt === null) {
          headCommittedAt = pr.commits.nodes[0]?.commit.committedDate ?? null
        }

        if (hasMoreThreads) {
          for (const thread of pr.reviewThreads.nodes) {
            const threadComments = thread.comments.nodes.map((comment) => ({
              authorLogin: normalizeGraphQLAuthorLogin(comment.author),
              body: comment.body,
              diffHunk: comment.diffHunk,
              createdAt: comment.createdAt,
            }))

            let nextCommentCursor = thread.comments.pageInfo.hasNextPage
              ? thread.comments.pageInfo.endCursor
              : null
            while (nextCommentCursor !== null) {
              const moreComments: z.infer<typeof threadCommentsGraphQLSchema> = await requestJson(
                'POST',
                'https://api.github.com/graphql',
                threadCommentsGraphQLSchema,
                {
                  query: `query($threadId: ID!, $cursor: String) {
                    node(id: $threadId) {
                      ... on PullRequestReviewThread {
                        comments(first: 100, after: $cursor) {
                          pageInfo { hasNextPage endCursor }
                          nodes {
                            author { __typename login }
                            body
                            diffHunk
                            createdAt
                          }
                        }
                      }
                    }
                  }`,
                  variables: {threadId: thread.id, cursor: nextCommentCursor},
                },
              )
              const page = moreComments.data.node?.comments
              if (!page) {
                break
              }
              for (const comment of page.nodes) {
                threadComments.push({
                  authorLogin: normalizeGraphQLAuthorLogin(comment.author),
                  body: comment.body,
                  diffHunk: comment.diffHunk,
                  createdAt: comment.createdAt,
                })
              }
              nextCommentCursor = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null
            }

            threads.push({
              isResolved: thread.isResolved,
              isOutdated: thread.isOutdated,
              path: thread.path,
              line: thread.line ?? null,
              startLine: thread.startLine ?? null,
              originalLine: thread.originalLine ?? null,
              originalStartLine: thread.originalStartLine ?? null,
              comments: threadComments,
            })
          }
          hasMoreThreads = pr.reviewThreads.pageInfo.hasNextPage
          threadsCursor = pr.reviewThreads.pageInfo.endCursor
        }

        if (hasMoreReviews) {
          for (const review of pr.reviews.nodes) {
            reviews.push({
              authorLogin: normalizeGraphQLAuthorLogin(review.author),
              state: review.state,
              body: review.body,
              submittedAt: review.submittedAt ?? '',
            })
          }
          hasMoreReviews = pr.reviews.pageInfo.hasNextPage
          reviewsCursor = pr.reviews.pageInfo.endCursor
        }

        if (hasMoreComments) {
          for (const comment of pr.comments.nodes) {
            issueComments.push({
              authorLogin: normalizeGraphQLAuthorLogin(comment.author),
              body: comment.body,
              createdAt: comment.createdAt,
            })
          }
          hasMoreComments = pr.comments.pageInfo.hasNextPage
          commentsCursor = pr.comments.pageInfo.endCursor
        }
      }

      return {headCommittedAt, threads, reviews, issueComments}
    },

    async hasWriteAccess(username) {
      const key = username.toLowerCase()
      const cached = writeAccessCache.get(key)
      if (cached !== undefined) {
        return cached
      }

      const res = await request('GET', `/collaborators/${encodeURIComponent(username)}/permission`)
      if (res.status === 404) {
        writeAccessCache.set(key, false)
        return false
      }
      if (!res.ok) {
        return false
      }
      const parsed = collaboratorPermissionSchema.safeParse(await res.json())
      const allowed = parsed.success && WRITE_PERMISSIONS.has(parsed.data.permission)
      writeAccessCache.set(key, allowed)
      return allowed
    },

    async createCommit({
      parentCommitSha,
      parentTreeSha,
      additionalParentShas,
      baseTreeSha,
      message,
      entries,
    }) {
      const effectiveParentTreeSha = parentTreeSha ?? baseTreeSha
      const treeSha =
        entries.length === 0
          ? baseTreeSha
          : (
              await requestJson('POST', '/git/trees', gitTreeSchema, {
                base_tree: baseTreeSha,
                tree: entries,
              })
            ).sha
      if (treeSha === effectiveParentTreeSha) {
        return null
      }
      const parents = [parentCommitSha, ...(additionalParentShas ?? [])]
      const commit = await requestJson('POST', '/git/commits', gitCommitSchema, {
        message,
        tree: treeSha,
        parents,
      })
      return {commitSha: commit.sha, treeSha: commit.tree.sha}
    },

    async fastForwardBranchRef(branch, commitSha) {
      const updateRes = await request('PATCH', `/git/refs/heads/${branch}`, {
        sha: commitSha,
        force: false,
      })
      if (updateRes.ok) {
        return 'updated'
      }
      if (updateRes.status === 422) {
        return 'conflict'
      }
      throw new Error(
        `GitHub API PATCH /repos/${repository}/git/refs/heads/${branch} failed with ${updateRes.status}: ${await updateRes.text()}`,
      )
    },

    async recreateBranchRef(branch, commitSha) {
      const deleteRes = await request('DELETE', `/git/refs/heads/${branch}`)
      if (!deleteRes.ok && deleteRes.status !== 404 && deleteRes.status !== 422) {
        throw new Error(
          `GitHub API DELETE /repos/${repository}/git/refs/heads/${branch} failed with ${deleteRes.status}: ${await deleteRes.text()}`,
        )
      }
      const createRes = await request('POST', '/git/refs', {
        ref: `refs/heads/${branch}`,
        sha: commitSha,
      })
      if (!createRes.ok) {
        throw new Error(
          `GitHub API POST /repos/${repository}/git/refs failed with ${createRes.status}: ${await createRes.text()}`,
        )
      }
    },
  }
}

async function getGitHubToken(cwd: string): Promise<string> {
  const envToken = process.env['GITHUB_TOKEN'] || process.env['GH_TOKEN']
  if (envToken) {
    return envToken
  }
  const {stdout} = await execFile('gh', ['auth', 'token'], {cwd})
  const token = stdout.trim()
  if (!token) {
    throw new Error('Missing GitHub token: set GITHUB_TOKEN or authenticate with gh')
  }
  return token
}

/**
 * Inspect open `fix/auto/<locale>` PRs for the requested locales so git mode can:
 * - skip human-approved PRs (`approved` label)
 * - continue unapproved open PRs from their existing translations + trusted review feedback
 *
 * @internal
 */
export async function loadOpenPRContexts(options?: {
  targetLocales?: string[]
  logger?: (message: string) => void
  gitClient?: GitHubGitClient
}): Promise<{
  approvedLocales: string[]
  openPRContexts: Map<string, OpenLocalePRContext>
  baseHead: {commitSha: string; treeSha: string}
  gitClient: GitHubGitClient
}> {
  const {targetLocales, logger = noop} = options ?? {}
  const rootPath = await getRootPath()
  const locales = await getLocaleRegistry()
  const targetLocaleIds = targetLocales?.map((id) => id.toLowerCase())
  const filteredLocales = locales.filter(
    (locale) => !targetLocaleIds || targetLocaleIds.includes(locale.id.toLowerCase()),
  )

  const gitClient =
    options?.gitClient ??
    createGitHubGitClient({repository: GITHUB_REPO, token: await getGitHubToken(rootPath)})
  const {stdout: headSha} = await execFile('git', ['rev-parse', 'HEAD'], {cwd: rootPath})
  const baseHead = await gitClient.getMergeBase('main', headSha.trim())

  const approvedLocales: string[] = []
  const openPRContexts = new Map<string, OpenLocalePRContext>()

  for (const locale of filteredLocales) {
    const branchName = `${AUTO_TRANSLATE_BRANCH_PREFIX}/${locale.id}`
    const openPR = await gitClient.getOpenPR(branchName)
    if (!openPR) {
      continue
    }

    if (openPR.labels.includes(PR_LABEL_APPROVED)) {
      logger(`Skipping ${locale.id}: existing PR #${openPR.number} has been approved`)
      approvedLocales.push(locale.id)
      continue
    }

    const comparison = await gitClient.compareCommits(baseHead.commitSha, openPR.headSha)
    const localeSrcPrefix = `locales/${locale.id}/src/`
    const changesetPath = `.changeset/auto-translate-${locale.id.toLowerCase()}.md`
    const hasChangesetFile =
      comparison.files.some(
        (file) => file.filename === changesetPath && file.status !== 'removed',
      ) || (await gitClient.getFileContent(changesetPath, openPR.headSha)) !== null

    const prTranslationsByNamespace = new Map<string, Record<string, string>>()
    const baseTranslationsByNamespace = new Map<string, Record<string, string>>()
    const prRawFiles = new Map<string, string>()
    const prChangedKeysByNamespace = new Map<string, string[]>()

    for (const file of comparison.files) {
      if (
        file.status === 'removed' ||
        !file.filename.startsWith(localeSrcPrefix) ||
        !file.filename.endsWith('.ts')
      ) {
        continue
      }
      const namespace = file.filename.slice(localeSrcPrefix.length, -'.ts'.length)
      if (!namespace || namespace === 'index' || namespace.includes('/')) {
        continue
      }

      const [prContent, baseContent] = await Promise.all([
        gitClient.getFileContent(file.filename, openPR.headSha),
        gitClient.getFileContent(file.filename, comparison.mergeBaseSha),
      ])
      if (prContent === null) {
        continue
      }

      prRawFiles.set(file.filename, prContent)
      const prTranslations = parseResourceBundleSource(prContent)
      const baseTranslations = baseContent ? parseResourceBundleSource(baseContent) : {}
      prTranslationsByNamespace.set(namespace, prTranslations)
      baseTranslationsByNamespace.set(namespace, baseTranslations)

      const changedKeys = Object.keys(prTranslations).filter(
        (key) => prTranslations[key] !== baseTranslations[key],
      )
      if (changedKeys.length > 0) {
        prChangedKeysByNamespace.set(namespace, changedKeys)
      }
    }

    const [rawReviewData, maintainers] = await Promise.all([
      gitClient.getPRReviewData(openPR.number),
      getLocaleMaintainers(locale.id),
    ])

    openPRContexts.set(locale.id, {
      localeId: locale.id,
      prNumber: openPR.number,
      headSha: openPR.headSha,
      labels: openPR.labels,
      behindBy: comparison.behindBy,
      mergeable: openPR.mergeable,
      prTranslationsByNamespace,
      baseTranslationsByNamespace,
      prRawFiles,
      prChangedKeysByNamespace,
      hasChangesetFile,
      rawReviewData,
      maintainers,
      hasWriteAccess: (login) => gitClient.hasWriteAccess(login),
    })
  }

  return {approvedLocales, openPRContexts, baseHead, gitClient}
}

function changesetEntryFor(locale: Locale): GitTreeEntry {
  const changesetFileName = `auto-translate-${locale.id.toLowerCase()}.md`
  return {
    path: `.changeset/${changesetFileName}`,
    mode: '100644',
    type: 'blob',
    content: `---\n'${locale.packageName}': patch\n---\n\nAutomated translation updates\n`,
  }
}

/**
 * Push the automated changes back to origin repository
 *
 * @internal
 */
export async function pushChanges(options: {
  allLocales: boolean
  targetLocales?: string[]
  openPRContexts?: Map<string, OpenLocalePRContext>
  baseHead?: {commitSha: string; treeSha: string}
  gitClient?: GitHubGitClient
  logger?: (message: string) => void
}): Promise<void> {
  const {logger = noop, openPRContexts, targetLocales} = options
  const rootPath = await getRootPath()
  const allRegistryLocales = await getLocaleRegistry()
  const targetLocaleIds = targetLocales?.map((id) => id.toLowerCase())
  const locales = allRegistryLocales.filter(
    (locale) => !targetLocaleIds || targetLocaleIds.includes(locale.id.toLowerCase()),
  )
  const execGitCommand = (args: string[]) => execFile('git', args, {cwd: rootPath})

  const changedLocales: Array<{locale: Locale; changes: PorcelainFileChange[]}> = []
  const changesByLocaleId = new Map<string, PorcelainFileChange[]>()
  for (const locale of locales) {
    const {stdout} = await execGitCommand([
      'status',
      '--porcelain',
      '-z',
      '-uall',
      '--',
      locale.path,
    ])
    const changes = parsePorcelainStatus(stdout)
    if (changes.length > 0) {
      changedLocales.push({locale, changes})
      changesByLocaleId.set(locale.id, changes)
    }
  }

  const localesToProcess = new Map<string, Locale>()
  for (const {locale} of changedLocales) {
    localesToProcess.set(locale.id, locale)
  }
  if (openPRContexts) {
    for (const localeId of openPRContexts.keys()) {
      const locale = locales.find((candidate) => candidate.id === localeId)
      if (locale) {
        localesToProcess.set(locale.id, locale)
      }
    }
  }

  if (localesToProcess.size === 0) {
    return
  }

  const gitClient =
    options.gitClient ??
    createGitHubGitClient({repository: GITHUB_REPO, token: await getGitHubToken(rootPath)})
  const baseHead =
    options.baseHead ??
    (await gitClient.getMergeBase(
      'main',
      (await execGitCommand(['rev-parse', 'HEAD'])).stdout.trim(),
    ))

  async function readFileOrNull(relPath: string): Promise<string | null> {
    try {
      return await readFile(joinPath(rootPath, relPath), 'utf8')
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'code' in err && err.code === 'ENOENT') {
        return null
      }
      throw err
    }
  }

  async function buildTreeEntries(
    locale: Locale,
    changes: PorcelainFileChange[],
    includeChangeset = true,
  ): Promise<GitTreeEntry[]> {
    const entries: GitTreeEntry[] = []
    for (const change of changes) {
      if (change.deleted) {
        entries.push({path: change.path, mode: '100644', type: 'blob', sha: null})
      } else {
        const content = await readFile(joinPath(rootPath, change.path), 'utf8')
        entries.push({path: change.path, mode: '100644', type: 'blob', content})
      }
    }

    if (includeChangeset) {
      entries.push(changesetEntryFor(locale))
    }

    return entries
  }

  if (options.allLocales && changedLocales.length > 0) {
    let head = baseHead
    for (const {locale, changes} of changedLocales) {
      const entries = await buildTreeEntries(locale, changes)
      const commitMessage = `fix(${locale.id}): automated translation updates`
      const commit = await gitClient.createCommit({
        parentCommitSha: head.commitSha,
        parentTreeSha: head.treeSha,
        baseTreeSha: head.treeSha,
        message: commitMessage,
        entries,
      })
      if (commit) {
        head = commit
      }
    }
    if (head.commitSha !== baseHead.commitSha) {
      await gitClient.recreateBranchRef(`${AUTO_TRANSLATE_BRANCH_PREFIX}/translate`, head.commitSha)
    }
  }

  for (const locale of localesToProcess.values()) {
    const changes = changesByLocaleId.get(locale.id) ?? []
    const hasMaintainers = locale.maintainers.length > 0
    const branchName = `${AUTO_TRANSLATE_BRANCH_PREFIX}/${locale.id}`
    const commitMessage = `fix(${locale.id}): automated translation updates`
    const openPR = openPRContexts?.get(locale.id)

    if (openPR) {
      if (openPR.labels.includes(PR_LABEL_APPROVED)) {
        logger(`Skipping ${locale.id}: existing PR #${openPR.prNumber} has been approved`)
        continue
      }

      const candidatePaths = new Set<string>(openPR.prRawFiles.keys())
      for (const change of changes) {
        candidatePaths.add(change.path)
      }

      const entriesRelativeToPR: GitTreeEntry[] = []
      for (const relPath of candidatePaths) {
        const diskContent = await readFileOrNull(relPath)
        const prContent = openPR.prRawFiles.has(relPath)
          ? (openPR.prRawFiles.get(relPath) ?? null)
          : await gitClient.getFileContent(relPath, openPR.headSha)
        if (diskContent === null) {
          if (prContent !== null) {
            entriesRelativeToPR.push({path: relPath, mode: '100644', type: 'blob', sha: null})
          }
        } else if (diskContent !== prContent) {
          entriesRelativeToPR.push({
            path: relPath,
            mode: '100644',
            type: 'blob',
            content: diskContent,
          })
        }
      }

      const hasChangesRelativeToPR =
        entriesRelativeToPR.length > 0 || (!openPR.hasChangesetFile && changes.length > 0)
      const needsConflictResolutionMerge = openPR.behindBy > 0 && openPR.mergeable === false

      if (!hasChangesRelativeToPR && !needsConflictResolutionMerge) {
        logger(
          `[${locale.id}] Existing PR #${openPR.prNumber} is already up to date, skipping push`,
        )
        continue
      }

      const prHead = await gitClient.getCommitTree(openPR.headSha)

      if (openPR.behindBy > 0) {
        const entries = changes.length > 0 ? await buildTreeEntries(locale, changes) : []
        const commit = await gitClient.createCommit({
          parentCommitSha: openPR.headSha,
          parentTreeSha: prHead.treeSha,
          additionalParentShas: [baseHead.commitSha],
          baseTreeSha: baseHead.treeSha,
          message: commitMessage,
          entries,
        })
        if (!commit) {
          logger(
            `[${locale.id}] Existing PR #${openPR.prNumber} tree unchanged after merge, skipping push`,
          )
          continue
        }
        const outcome = await gitClient.fastForwardBranchRef(branchName, commit.commitSha)
        if (outcome === 'conflict') {
          logger(
            `[${locale.id}] Fast-forward rejected for PR #${openPR.prNumber} due to concurrent update, skipping`,
          )
        } else {
          logger(
            `[${locale.id}] Updated PR #${openPR.prNumber} with merge from main (${commit.commitSha})`,
          )
        }
        continue
      }

      if (!openPR.hasChangesetFile && changes.length > 0) {
        entriesRelativeToPR.push(changesetEntryFor(locale))
      }

      const commit = await gitClient.createCommit({
        parentCommitSha: openPR.headSha,
        parentTreeSha: prHead.treeSha,
        baseTreeSha: prHead.treeSha,
        message: commitMessage,
        entries: entriesRelativeToPR,
      })
      if (!commit) {
        logger(`[${locale.id}] Existing PR #${openPR.prNumber} tree unchanged, skipping push`)
        continue
      }
      const outcome = await gitClient.fastForwardBranchRef(branchName, commit.commitSha)
      if (outcome === 'conflict') {
        logger(
          `[${locale.id}] Fast-forward rejected for PR #${openPR.prNumber} due to concurrent update, skipping`,
        )
      } else {
        logger(
          `[${locale.id}] Pushed follow-up commit to PR #${openPR.prNumber} (${commit.commitSha})`,
        )
      }
      continue
    }

    if (changes.length === 0) {
      continue
    }

    const entries = await buildTreeEntries(locale, changes)
    const commit = await gitClient.createCommit({
      parentCommitSha: baseHead.commitSha,
      parentTreeSha: baseHead.treeSha,
      baseTreeSha: baseHead.treeSha,
      message: commitMessage,
      entries,
    })
    if (!commit) {
      logger(`[${locale.id}] No tree changes relative to main, skipping PR creation`)
      continue
    }

    const existingPR = await gitClient.getOpenPR(branchName)
    if (existingPR) {
      logger(
        `Skipping ${locale.id}: open PR #${existingPR.number} was not preloaded; refusing to overwrite`,
      )
      continue
    }

    await gitClient.recreateBranchRef(branchName, commit.commitSha)

    let body = `This PR includes AI-generated, automated translation updates for the ${locale.englishName} locale.`

    if (hasMaintainers) {
      const maintainers = locale.maintainers.map((maintainer) => `@${maintainer}`)
      body += `\n\nCC: ${maintainers.join(', ')}`
    }

    const labels = ['autotranslate', hasMaintainers ? 'awaiting-review' : 'maintainerless']
    const labelFlags = labels.flatMap((label) => ['--label', label])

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
        GITHUB_REPO,
        ...labelFlags,
      ],
      {cwd: rootPath},
    )

    await execFile(
      'gh',
      ['pr', 'merge', branchName, '--repo', GITHUB_REPO, '--squash', '--delete-branch', '--auto'],
      {cwd: rootPath},
    )
  }
}

function noop() {
  /* intentional noop */
}
