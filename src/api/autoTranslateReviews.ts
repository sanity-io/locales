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
  line?: number | null
  startLine?: number | null
  originalLine?: number | null
  originalStartLine?: number | null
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
  /**
   * Exact values from trusted GitHub `suggestion` blocks, in comment order
   */
  suggestions: InlineSuggestion[]
  /**
   * Every trusted comment in the thread is an applicable `suggestion`, so the thread
   * needs no model pass
   */
  resolvedBySuggestions: boolean
}

/**
 * @internal
 */
export interface InlineSuggestion {
  key: string
  value: string
  author: string
  createdAt: string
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
  logger?: (message: string) => void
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
    // Bugbot review bodies only summarize (or mark stale) findings that live in inline threads
    if (
      rawBody.includes('<!-- BUGBOT_REVIEW') ||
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

const KEY_PATTERN = String.raw`(?:'([^']+)'|"([^"]+)")`
const STRING_LITERAL_PATTERN = String.raw`('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")`
const ENTRY_LINE_PATTERN = new RegExp(
  String.raw`^\s*${KEY_PATTERN}\s*:\s*${STRING_LITERAL_PATTERN}\s*,?\s*$`,
)
const KEY_ONLY_LINE_PATTERN = new RegExp(String.raw`^\s*${KEY_PATTERN}\s*:\s*$`)
const VALUE_ONLY_LINE_PATTERN = new RegExp(String.raw`^\s*${STRING_LITERAL_PATTERN}\s*,?\s*$`)

interface LineSpanEntry {
  key: string
  value: string
  startLine: number
  endLine: number
}

/**
 * Lines of the new (right-hand) side of a unified diff hunk, without diff markers.
 */
function getRightSideLines(diffHunk: string): string[] {
  return diffHunk
    .split('\n')
    .filter((line) => !line.startsWith('-') && !line.startsWith('@@') && !line.startsWith('\\'))
    .map((line) => (line.startsWith('+') || line.startsWith(' ') ? line.slice(1) : line))
}

function parseStringLiteral(raw: string): string | null {
  try {
    const parsed = parseExpression(raw)
    return parsed.type === 'StringLiteral' ? parsed.value : null
  } catch {
    return null
  }
}

/**
 * Parse `'key': 'value',` entries (on one line, or wrapped onto a value line) and the
 * line span each one occupies.
 */
function parseEntryLines(lines: string[]): LineSpanEntry[] {
  const entries: LineSpanEntry[] = []
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? ''
    const entryMatch = ENTRY_LINE_PATTERN.exec(line)
    if (entryMatch) {
      const key = entryMatch[1] ?? entryMatch[2]
      const value = parseStringLiteral(entryMatch[3] ?? '')
      if (key && value !== null) {
        entries.push({key, value, startLine: i, endLine: i})
      }
      continue
    }

    const keyMatch = KEY_ONLY_LINE_PATTERN.exec(line)
    const valueMatch = keyMatch ? VALUE_ONLY_LINE_PATTERN.exec(lines[i + 1] ?? '') : null
    if (keyMatch && valueMatch) {
      const key = keyMatch[1] ?? keyMatch[2]
      const value = parseStringLiteral(valueMatch[1] ?? '')
      if (key && value !== null) {
        entries.push({key, value, startLine: i, endLine: i + 1})
      }
      i++
    }
  }
  return entries
}

/**
 * Extract resource key/value entries from the added/context lines of a unified diff hunk.
 *
 * @internal
 */
export function extractDiffHunkEntries(diffHunk: string): Array<{key: string; value: string}> {
  return parseEntryLines(getRightSideLines(diffHunk)).map(({key, value}) => ({key, value}))
}

const SUGGESTION_BLOCK_PATTERN =
  /^[ \t]*(`{3,}|~{3,})[ \t]*suggestion[ \t]*\n([\s\S]*?)^[ \t]*\1[ \t]*$/gm

/**
 * Extract the contents of GitHub ```` ```suggestion ```` blocks from a review comment body.
 *
 * @internal
 */
export function extractSuggestionBlocks(body: string): string[] {
  const normalized = body.replace(/\r\n?/g, '\n')
  return Array.from(normalized.matchAll(SUGGESTION_BLOCK_PATTERN), (match) =>
    (match[2] ?? '').replace(/\n$/, ''),
  )
}

/**
 * Number of file lines a review thread is anchored to; GitHub replaces exactly these
 * lines with the contents of a `suggestion` block.
 */
function getThreadLineCount(thread: RawReviewThread): number {
  if (typeof thread.line === 'number' && typeof thread.startLine === 'number') {
    return Math.max(1, thread.line - thread.startLine + 1)
  }
  if (typeof thread.originalLine === 'number' && typeof thread.originalStartLine === 'number') {
    return Math.max(1, thread.originalLine - thread.originalStartLine + 1)
  }
  return 1
}

function isCommentLine(line: string): boolean {
  const trimmed = line.trim()
  return (
    trimmed.startsWith('/*') ||
    trimmed.startsWith('*') ||
    trimmed.startsWith('//') ||
    trimmed.endsWith('*/')
  )
}

/**
 * Resolve a GitHub `suggestion` block to the resource entries it produces, by replacing
 * the commented lines (the last `lineCount` lines of the thread's `diffHunk`) with the
 * suggestion, the way GitHub's "Commit suggestion" would. Returns `null` when the result
 * cannot be applied deterministically: a deletion, a suggestion on removed lines, any
 * suggested line that is not part of a parseable `'key': 'value'` entry, or a result whose
 * keys differ from the entries on the replaced lines.
 *
 * @internal
 */
export function resolveSuggestionEntries(params: {
  diffHunk: string
  suggestion: string
  lineCount?: number
}): Array<{key: string; value: string}> | null {
  const {diffHunk, suggestion, lineCount = 1} = params
  const hunkLines = diffHunk.split('\n')
  while (hunkLines.length > 0 && hunkLines.at(-1) === '') {
    hunkLines.pop()
  }
  if (hunkLines.length === 0 || hunkLines.at(-1)?.startsWith('-')) {
    return null
  }

  const rightLines = getRightSideLines(hunkLines.join('\n'))
  if (suggestion.trim() === '' || lineCount > rightLines.length) {
    return null
  }

  const before = rightLines.slice(0, rightLines.length - lineCount)
  const suggestedLines = suggestion.split('\n')
  const suggestedStart = before.length
  const suggestedEnd = suggestedStart + suggestedLines.length - 1
  const entries = parseEntryLines([...before, ...suggestedLines])
  const isCovered = (i: number) =>
    entries.some((entry) => entry.startLine <= i && i <= entry.endLine)

  // A wrapped key line left without its value would make the bundle unparseable
  const precedingLine = before.at(-1)
  if (
    precedingLine !== undefined &&
    KEY_ONLY_LINE_PATTERN.test(precedingLine) &&
    !isCovered(suggestedStart - 1)
  ) {
    return null
  }

  for (let i = suggestedStart; i <= suggestedEnd; i++) {
    const line = suggestedLines[i - suggestedStart] ?? ''
    if (line.trim() === '' || isCommentLine(line)) {
      continue
    }
    if (!isCovered(i)) {
      return null
    }
  }

  const touched = entries.filter(
    (entry) => entry.endLine >= suggestedStart && entry.startLine <= suggestedEnd,
  )

  // Only value edits are deterministic: renaming, adding or dropping keys is left to the model
  const replacedKeys = parseEntryLines(rightLines)
    .filter((entry) => entry.endLine >= suggestedStart)
    .map((entry) => entry.key)
  const touchedKeys = touched.map((entry) => entry.key)
  if (
    touched.length === 0 ||
    new Set(touchedKeys).size !== touchedKeys.length ||
    touchedKeys.length !== replacedKeys.length ||
    touchedKeys.some((key) => !replacedKeys.includes(key))
  ) {
    return null
  }
  return touched.map(({key, value}) => ({key, value}))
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

/**
 * Determine the key (and optional value) targeted by the final line of a GitHub `diffHunk`,
 * avoiding misattributing comments placed on JSDoc lines or wrapped key lines to the previous entry.
 */
function extractCommentedDiffTarget(diffHunk: string): {key: string; value?: string} | null {
  const lastLine = getRightSideLines(diffHunk).findLast((line) => line.trim() !== '')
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
 * Collapse exact suggestions from several threads into one value per key, letting the
 * most recently posted suggestion win.
 *
 * @internal
 */
export function collectInlineSuggestions(items: InlineFeedbackItem[]): Map<string, string> {
  const ordered = items
    .flatMap((item) => item.suggestions)
    .map((suggestion, index) => ({suggestion, index, time: Date.parse(suggestion.createdAt)}))
    .toSorted(
      (a, b) =>
        (Number.isFinite(a.time) ? a.time : 0) - (Number.isFinite(b.time) ? b.time : 0) ||
        a.index - b.index,
    )
  return new Map(ordered.map(({suggestion}) => [suggestion.key, suggestion.value]))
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
    logger = () => {},
  } = options

  async function checkTrusted(login: string | null): Promise<boolean> {
    return isTrustedReviewAuthor({login, maintainers, hasWriteAccess})
  }

  const localePrefix = `locales/${localeId}/src/`
  const inline: InlineFeedbackItem[] = []
  const inexactComments: Array<{lockKey: string; createdMs: number}> = []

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

    let changedSinceComment = false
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
      changedSinceComment =
        valueChangedSinceComment &&
        Number.isFinite(headCommittedMs) &&
        Number.isFinite(latestCommentMs) &&
        latestCommentMs <= headCommittedMs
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

    // The prose around a suggestion is its rationale; a comment without an applicable
    // suggestion keeps the whole thread on the model path.
    const lineCount = getThreadLineCount(thread)
    const suggestions: InlineSuggestion[] = []
    let resolvedBySuggestions = true
    let latestInexactCommentMs = -Infinity
    const markInexact = (createdAt: string) => {
      resolvedBySuggestions = false
      const createdMs = Date.parse(createdAt)
      if (Number.isFinite(createdMs)) {
        latestInexactCommentMs = Math.max(latestInexactCommentMs, createdMs)
      }
    }
    for (const comment of trustedComments) {
      const blocks = extractSuggestionBlocks(comment.body)
      if (blocks.length === 0) {
        markInexact(comment.createdAt)
        continue
      }
      for (const block of blocks) {
        const entries = resolveSuggestionEntries({diffHunk, suggestion: block, lineCount})
        const unknownKeys = entries?.filter((entry) => nsKeys && !nsKeys.has(entry.key)) ?? []
        if (!entries || unknownKeys.length > 0) {
          markInexact(comment.createdAt)
          logger(
            `[${localeId}] [WARN] Could not apply a suggestion from @${comment.author} in ${thread.path} exactly` +
              (unknownKeys.length > 0
                ? ` (unknown key(s): ${unknownKeys.map((entry) => entry.key).join(', ')})`
                : '') +
              ', sending it to the model instead',
          )
          continue
        }
        for (const entry of entries) {
          targetKeys.add(entry.key)
          suggestions.push({...entry, author: comment.author, createdAt: comment.createdAt})
        }
      }
    }

    // A later commit is assumed to address prose feedback, but an unresolved thread's exact
    // suggestion stays authoritative: an earlier run may have only partially applied it.
    if (changedSinceComment) {
      if (suggestions.length === 0) {
        continue
      }
      resolvedBySuggestions = true
    }

    const item: InlineFeedbackItem = {
      namespace,
      path: thread.path,
      targetKeys: Array.from(targetKeys),
      comments: trustedComments.map(({author, body}) => ({author, body})),
      suggestions,
      resolvedBySuggestions,
    }
    inline.push(item)
    if (commentedTarget && !changedSinceComment && Number.isFinite(latestInexactCommentMs)) {
      inexactComments.push({
        lockKey: `${namespace}\0${commentedTarget.key}`,
        createdMs: latestInexactCommentMs,
      })
    }
  }

  // The latest trusted word on a line wins: a newer comment that could not be applied
  // exactly (prose, or a suggestion that failed to resolve) unlocks older exact suggestions
  // for that key, so the model sees both instead of the stale value being forced.
  const latestInexactByKey = new Map<string, number>()
  for (const {lockKey, createdMs} of inexactComments) {
    latestInexactByKey.set(
      lockKey,
      Math.max(latestInexactByKey.get(lockKey) ?? -Infinity, createdMs),
    )
  }
  for (const item of inline) {
    const kept = item.suggestions.filter((suggestion) => {
      const latestInexactMs = latestInexactByKey.get(`${item.namespace}\0${suggestion.key}`)
      return latestInexactMs === undefined || !(latestInexactMs > Date.parse(suggestion.createdAt))
    })
    if (kept.length !== item.suggestions.length) {
      item.suggestions = kept
      item.resolvedBySuggestions = false
    }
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
