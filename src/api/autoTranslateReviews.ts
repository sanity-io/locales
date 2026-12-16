import {parse, parseExpression} from '@babel/parser'
import type {Expression, ObjectExpression} from '@babel/types'

import {isLocaleMaintainer} from './ghLabels'
import {isPositiveOnly} from './maintainerApproval'

const CURSOR_BOT_LOGIN = 'cursor[bot]'

/**
 * GitHub collaborator permission levels that grant write access or higher.
 *
 * @internal
 */
export const WRITE_PERMISSIONS = new Set(['admin', 'maintain', 'write'])

interface RawReviewThreadComment {
  authorLogin: string | null
  body: string
  diffHunk: string
  createdAt: string
}

interface RawReviewThread {
  isResolved: boolean
  isOutdated: boolean
  path: string
  comments: RawReviewThreadComment[]
}

interface RawReview {
  authorLogin: string | null
  state: string
  body: string
  submittedAt: string
}

interface RawIssueComment {
  authorLogin: string | null
  body: string
  createdAt: string
}

/**
 * @internal
 */
export interface RawPRReviewData {
  headCommittedAt: string | null
  threads: RawReviewThread[]
  reviews: RawReview[]
  issueComments: RawIssueComment[]
}

/**
 * @internal
 */
export interface InlineFeedbackItem {
  namespace: string
  path: string
  targetKeys: string[]
  comments: Array<{author: string; body: string}>
}

/**
 * @internal
 */
export interface GeneralFeedbackItem {
  author: string
  body: string
}

/**
 * @internal
 */
export interface PRReviewFeedback {
  inline: InlineFeedbackItem[]
  general: GeneralFeedbackItem[]
}

/**
 * @internal
 */
export interface FilterReviewFeedbackOptions {
  localeId: string
  maintainers: string[]
  hasWriteAccess: (login: string) => Promise<boolean>
  currentTranslationsByNamespace?: Map<string, Record<string, string>>
  namespaceKeysByNamespace?: Map<string, Set<string>>
}

/**
 * Normalize a GraphQL actor (`{__typename, login}`) into the REST-style login string,
 * appending `[bot]` only when GitHub identifies the actor as a `Bot` so a human user
 * named `cursor` cannot impersonate `cursor[bot]`.
 *
 * @internal
 */
export function normalizeGraphQLAuthorLogin(
  author: {__typename?: string; login: string} | null | undefined,
): string | null {
  if (!author?.login) {
    return null
  }
  if (author.__typename === 'Bot') {
    return author.login.endsWith('[bot]') ? author.login : `${author.login}[bot]`
  }
  return author.login
}

/**
 * Decide whether a review/comment author is trusted to influence AI translations.
 * Only trusts:
 * 1. Cursor Bugbot (`cursor[bot]`)
 * 2. Locale maintainers from `locales/registry.ts` (same allow list as `changes-requested`)
 * 3. Users with write access or higher on the repository
 *
 * @internal
 */
export async function isTrustedReviewAuthor(params: {
  login: string | null
  maintainers: string[]
  hasWriteAccess: (login: string) => Promise<boolean>
}): Promise<boolean> {
  const {login, maintainers, hasWriteAccess} = params
  if (!login) {
    return false
  }
  const normalized = login.toLowerCase()
  if (normalized === CURSOR_BOT_LOGIN) {
    return true
  }
  if (isLocaleMaintainer(login, maintainers)) {
    return true
  }
  if (normalized.endsWith('[bot]')) {
    return false
  }
  return hasWriteAccess(login)
}

/**
 * Strip HTML comments and Cursor Bugbot UI chrome (fix buttons, footer) from a comment body,
 * preserving markdown text and GitHub `suggestion` blocks.
 *
 * @internal
 */
export function cleanReviewCommentBody(body: string, login: string): string {
  let cleaned = body.replace(/<!--[\s\S]*?-->/g, '')
  if (login.toLowerCase() === CURSOR_BOT_LOGIN) {
    cleaned = cleaned
      .replace(/<div>[\s\S]*?<\/div>/gi, '')
      .replace(/<sup>\s*Reviewed by \[Cursor Bugbot\][\s\S]*?<\/sup>/gi, '')
      .replace(/<sup>\s*Bugbot Autofix[\s\S]*?<\/sup>/gi, '')
  }
  return cleaned.replace(/\n{3,}/g, '\n\n').trim()
}

function isAutomationNoise(rawBody: string, cleanedBody: string, login: string): boolean {
  if (!cleanedBody) {
    return true
  }
  if (login.toLowerCase() === CURSOR_BOT_LOGIN) {
    if (
      rawBody.includes('<!-- CURSOR_AUTOMATION_ID:') ||
      rawBody.includes('Sent by Cursor Approval Agent')
    ) {
      return true
    }
    if (
      /^Cursor Bugbot has reviewed your changes and found (?:\d+ potential issues?|no issues)\.?$/i.test(
        cleanedBody,
      )
    ) {
      return true
    }
  }
  return isPositiveOnly(cleanedBody)
}

/**
 * Safely parse a locale resource bundle `.ts` file without executing it and return its
 * defined string translations.
 *
 * @internal
 */
export function parseResourceBundleSource(source: string): Record<string, string> {
  const ast = parse(source, {
    sourceType: 'module',
    plugins: ['typescript'],
  })

  let objectExpr: ObjectExpression | null = null
  for (const stmt of ast.program.body) {
    if (stmt.type !== 'ExportDefaultDeclaration') {
      continue
    }
    objectExpr = unwrapBundleObject(stmt.declaration)
    if (objectExpr) {
      break
    }
  }

  if (!objectExpr) {
    return {}
  }

  const translations: Record<string, string> = {}
  for (const prop of objectExpr.properties) {
    if (prop.type !== 'ObjectProperty' || prop.computed) {
      continue
    }

    const key =
      prop.key.type === 'StringLiteral'
        ? prop.key.value
        : prop.key.type === 'Identifier'
          ? prop.key.name
          : null
    if (!key) {
      continue
    }

    const value = extractStringValue(prop.value)
    if (value !== null) {
      translations[key] = value
    }
  }

  return translations
}

function unwrapBundleObject(node: unknown): ObjectExpression | null {
  if (!node || typeof node !== 'object' || !('type' in node)) {
    return null
  }
  const expr = node as Expression
  if (expr.type === 'ObjectExpression') {
    return expr
  }
  if (expr.type === 'CallExpression' && expr.arguments[0]?.type === 'ObjectExpression') {
    return expr.arguments[0]
  }
  if (expr.type === 'TSAsExpression' || expr.type === 'TSSatisfiesExpression') {
    return unwrapBundleObject(expr.expression)
  }
  return null
}

function extractStringValue(node: unknown): string | null {
  if (!node || typeof node !== 'object' || !('type' in node)) {
    return null
  }
  const expr = node as Expression
  if (expr.type === 'StringLiteral') {
    return expr.value
  }
  if (expr.type === 'TemplateLiteral' && expr.expressions.length === 0) {
    return expr.quasis.map((q) => q.value.cooked ?? '').join('')
  }
  return null
}

/**
 * 3-way merge for a single translation key between merge-base (`baseVal`), reconciled `main`
 * (`mainVal`), and an open PR branch (`prVal`).
 *
 * @internal
 */
export function mergeTranslationValue(
  baseVal: string | null,
  mainVal: string | null,
  prVal: string | null,
): string | null {
  if (prVal !== baseVal) {
    if (mainVal !== baseVal && mainVal !== null) {
      return mainVal
    }
    return prVal
  }
  return mainVal
}

const DIFF_HUNK_ENTRY_PATTERN =
  /^\s*(?:'([^']+)'|"([^"]+)")\s*:\s*\n?\s*('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")\s*,?\s*$/gm

/**
 * Extract resource key/value entries from the added/context lines of a unified diff hunk.
 *
 * @internal
 */
export function extractDiffHunkEntries(diffHunk: string): Array<{key: string; value: string}> {
  const normalized = diffHunk
    .split('\n')
    .filter((line) => !line.startsWith('-') && !line.startsWith('@@'))
    .map((line) => (line.startsWith('+') || line.startsWith(' ') ? line.slice(1) : line))
    .join('\n')

  const entries: Array<{key: string; value: string}> = []
  for (const match of normalized.matchAll(DIFF_HUNK_ENTRY_PATTERN)) {
    const key = match[1] ?? match[2]
    const rawValue = match[3]
    if (!key || !rawValue) {
      continue
    }
    try {
      const parsed = parseExpression(rawValue)
      if (parsed.type === 'StringLiteral') {
        entries.push({key, value: parsed.value})
      }
    } catch {
      // Ignore malformed literal fragments in truncated hunks
    }
  }
  return entries
}

/**
 * Find resource keys mentioned as standalone tokens in review text so a shorter key
 * (e.g. `foo.bar`) does not match when only a longer key (`foo.bar.baz`) is named.
 *
 * @internal
 */
export function extractMentionedKeys(text: string, keys: Iterable<string>): string[] {
  const found: string[] = []
  for (const key of keys) {
    const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const pattern = new RegExp(`(?<![A-Za-z0-9._-])${escaped}(?![A-Za-z0-9._-])`)
    if (pattern.test(text)) {
      found.push(key)
    }
  }
  return found
}

const KEY_ONLY_LINE_PATTERN = /^\s*(?:'([^']+)'|"([^"]+)")\s*:\s*$/

/**
 * Determine the key (and optional value) targeted by the final line of a GitHub `diffHunk`,
 * avoiding misattributing comments placed on JSDoc lines or wrapped key lines to the previous entry.
 */
function extractCommentedDiffTarget(diffHunk: string): {key: string; value?: string} | null {
  const lines = diffHunk
    .split('\n')
    .filter((line) => !line.startsWith('-') && !line.startsWith('@@'))
    .map((line) => (line.startsWith('+') || line.startsWith(' ') ? line.slice(1) : line))

  const lastLine = lines.findLast((line) => line.trim() !== '')
  if (!lastLine) {
    return null
  }

  const trimmed = lastLine.trim()
  if (trimmed.startsWith('/*') || trimmed.startsWith('*') || trimmed.startsWith('//')) {
    return null
  }

  const keyOnlyMatch = KEY_ONLY_LINE_PATTERN.exec(lastLine)
  if (keyOnlyMatch) {
    const key = keyOnlyMatch[1] ?? keyOnlyMatch[2]
    return key ? {key} : null
  }

  const entries = extractDiffHunkEntries(diffHunk)
  return entries.at(-1) ?? null
}

/**
 * Filter raw PR review data down to actionable, unresolved, unaddressed feedback from
 * trusted authors only. Untrusted authors' reviews and comments are excluded completely.
 *
 * @internal
 */
export async function filterTrustedReviewFeedback(
  input: RawPRReviewData,
  options: FilterReviewFeedbackOptions,
): Promise<PRReviewFeedback> {
  const {
    localeId,
    maintainers,
    hasWriteAccess,
    currentTranslationsByNamespace,
    namespaceKeysByNamespace,
  } = options

  async function checkTrusted(login: string | null): Promise<boolean> {
    return isTrustedReviewAuthor({login, maintainers, hasWriteAccess})
  }

  const localePrefix = `locales/${localeId}/src/`
  const inline: InlineFeedbackItem[] = []

  for (const thread of input.threads) {
    if (thread.isResolved) {
      continue
    }
    if (!thread.path.startsWith(localePrefix) || !thread.path.endsWith('.ts')) {
      continue
    }
    const namespace = thread.path.slice(localePrefix.length, -'.ts'.length)
    if (!namespace || namespace === 'index' || namespace.includes('/')) {
      continue
    }

    const trustedComments: Array<{author: string; body: string; createdAt: string}> = []
    for (const comment of thread.comments) {
      if (!(await checkTrusted(comment.authorLogin)) || !comment.authorLogin) {
        continue
      }
      const cleaned = cleanReviewCommentBody(comment.body, comment.authorLogin)
      if (isAutomationNoise(comment.body, cleaned, comment.authorLogin)) {
        continue
      }
      trustedComments.push({
        author: comment.authorLogin,
        body: cleaned,
        createdAt: comment.createdAt,
      })
    }

    if (trustedComments.length === 0) {
      continue
    }

    const diffHunk = thread.comments[0]?.diffHunk ?? ''
    const commentedTarget = extractCommentedDiffTarget(diffHunk)
    const currentTranslations = currentTranslationsByNamespace?.get(namespace)

    if (
      thread.isOutdated &&
      commentedTarget?.value !== undefined &&
      currentTranslations &&
      input.headCommittedAt
    ) {
      const headCommittedMs = Date.parse(input.headCommittedAt)
      const latestCommentMs = trustedComments.reduce(
        (latest, c) => Math.max(latest, Date.parse(c.createdAt)),
        -Infinity,
      )
      const currentValue = currentTranslations[commentedTarget.key]
      const valueChangedSinceComment =
        currentValue !== undefined && currentValue !== commentedTarget.value
      if (
        valueChangedSinceComment &&
        Number.isFinite(headCommittedMs) &&
        Number.isFinite(latestCommentMs) &&
        latestCommentMs <= headCommittedMs
      ) {
        continue
      }
    }

    const targetKeys = new Set<string>()
    if (commentedTarget) {
      targetKeys.add(commentedTarget.key)
    }
    const nsKeys = namespaceKeysByNamespace?.get(namespace)
    if (nsKeys) {
      for (const comment of trustedComments) {
        for (const key of extractMentionedKeys(comment.body, nsKeys)) {
          targetKeys.add(key)
        }
      }
    }

    inline.push({
      namespace,
      path: thread.path,
      targetKeys: Array.from(targetKeys),
      comments: trustedComments.map(({author, body}) => ({author, body})),
    })
  }

  const general: GeneralFeedbackItem[] = []

  for (const review of input.reviews) {
    if (review.state === 'DISMISSED') {
      continue
    }
    if (!(await checkTrusted(review.authorLogin)) || !review.authorLogin) {
      continue
    }
    const cleaned = cleanReviewCommentBody(review.body, review.authorLogin)
    if (isAutomationNoise(review.body, cleaned, review.authorLogin)) {
      continue
    }
    general.push({author: review.authorLogin, body: cleaned})
  }

  for (const comment of input.issueComments) {
    if (!(await checkTrusted(comment.authorLogin)) || !comment.authorLogin) {
      continue
    }
    const cleaned = cleanReviewCommentBody(comment.body, comment.authorLogin)
    if (isAutomationNoise(comment.body, cleaned, comment.authorLogin)) {
      continue
    }
    general.push({author: comment.authorLogin, body: cleaned})
  }

  return {inline, general}
}
