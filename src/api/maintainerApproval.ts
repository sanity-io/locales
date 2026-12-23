import {z} from 'zod'

import {PR_LABEL_CHANGES_REQUESTED} from './ghLabels'
import {getLocaleRegistry} from './registry'

const MAINTAINER_APPROVAL_CHECK_NAME = 'Maintainer approval'

// Its approving review is the signal the Claude Approvals policy counts, since Approvals does not
// see approvals from read-only accounts.
const GITHUB_ACTIONS_LOGIN = 'github-actions[bot]'

const AUTO_TRANSLATE_LOGIN = 'squiggler-app[bot]'

// Tells a stale auto-merge approval apart from a verified maintainer approval, as both come from
// github-actions[bot].
const STALE_APPROVAL_PREFIX = 'Stale auto-merge approval:'

const RERUN_COMMAND = '@claude approvals rerun'

const userSchema = z.object({login: z.string(), type: z.string()})

const pullSchema = z.object({
  number: z.number(),
  user: userSchema,
  labels: z.array(z.object({name: z.string()})),
  base: z.object({ref: z.string()}),
  head: z.object({sha: z.string(), repo: z.object({full_name: z.string()}).nullable()}),
})

const fileSchema = z.object({
  filename: z.string(),
  status: z.string(),
  previous_filename: z.string().optional(),
})

const commitSchema = z.object({
  author: z.object({login: z.string()}).nullable(),
  committer: z.object({login: z.string()}).nullable(),
})

const reviewSchema = z.object({
  id: z.number(),
  user: userSchema.nullable(),
  state: z.string(),
  body: z.string().nullable(),
  commit_id: z.string().nullable(),
  submitted_at: z.string(),
})

const commentSchema = z.object({
  user: userSchema.nullable(),
  body: z.string().nullable(),
  created_at: z.string(),
})

const threadsSchema = z.object({
  data: z.object({
    repository: z.object({
      pullRequest: z.object({
        reviewThreads: z.object({
          totalCount: z.number(),
          nodes: z.array(z.object({isResolved: z.boolean()})),
        }),
      }),
    }),
  }),
})

/**
 * Everything the verdict is computed from. All of it comes from the GitHub API and
 * `locales/registry.ts` on the default branch, never from the pull request's own code.
 *
 * @internal
 */
export interface MaintainerApprovalInput {
  headSha: string
  baseRef: string
  defaultBranch: string
  isFork: boolean
  openedBy: string
  labels: string[]
  files: {path: string; previousPath?: string}[]
  changesets: {path: string; content: string}[]
  commits: {author: string | null; committer: string | null}[]
  reviews: {
    login: string
    state: string
    body: string
    commitId: string | null
  }[]
  inlineComments: {login: string; body: string}[]
  issueComments: {login: string; body: string}[]
  unresolvedThreads: number
  maintainersByLocale: Map<string, string[]>
}

/**
 * @internal
 */
export type MaintainerApprovalVerdict =
  | {kind: 'out-of-scope'; reason: string}
  | {
      kind: 'hold'
      locale: string
      reason: string
      /** Set when a maintainer's approval is the only thing missing */
      awaitingMaintainer?: true
    }
  | {kind: 'approved'; locale: string; maintainer: string}

const LOCALE_FILE = /^locales\/([^/]+)\/src\//
const CHANGESET_FILE = /^\.changeset\/[^/]+\.md$/

const POSITIVE_ONLY =
  /^(?:(?:lgtm|looks good(?: to me)?|looks great|approved?|thanks|thank you|great( work| job)?|nice( work| job)?|ship it)\s*)*$/

/**
 * Whether a maintainer's text is purely positive: empty, or only phrases such as "LGTM" or
 * "Thanks!" with emoji and punctuation. Anything else, including any text in another language,
 * counts as a possible ask and holds the pull request.
 *
 * @internal
 */
export function isPositiveOnly(text: string): boolean {
  if (/```\s*suggestion/i.test(text)) {
    return false
  }
  const normalized = text
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return POSITIVE_ONLY.test(normalized)
}

/**
 * Decide whether a maintainer of the single locale that a pull request translates has approved
 * its head commit without asking for changes, with nothing else left open.
 *
 * @internal
 */
export function evaluateMaintainerApproval(
  input: MaintainerApprovalInput,
): MaintainerApprovalVerdict {
  if (input.isFork) {
    return {kind: 'out-of-scope', reason: 'Pull requests from forks are not evaluated'}
  }
  if (input.baseRef !== input.defaultBranch) {
    return {kind: 'out-of-scope', reason: `The base branch is not ${input.defaultBranch}`}
  }

  const locales = new Set<string>()
  let changesetCount = 0
  for (const file of input.files) {
    for (const path of [file.path, file.previousPath].filter((p) => p !== undefined)) {
      const locale = LOCALE_FILE.exec(path)?.[1]
      if (locale) {
        locales.add(locale)
      } else if (CHANGESET_FILE.test(path)) {
        changesetCount++
      } else {
        return {kind: 'out-of-scope', reason: `\`${path}\` is not a locale translation file`}
      }
    }
  }

  const [locale] = locales
  if (locales.size !== 1 || !locale) {
    return {kind: 'out-of-scope', reason: 'The pull request does not change exactly one locale'}
  }

  if (changesetCount > 1) {
    return {kind: 'hold', locale, reason: 'More than one changeset changes'}
  }
  const packageName = `@sanity/locale-${locale.toLowerCase()}`
  for (const changeset of input.changesets) {
    const frontMatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(changeset.content)?.[1]
    const entries = (frontMatter ?? '').split(/\r?\n/).filter((line) => line.trim() !== '')
    const expected = new RegExp(
      `^\\s*['"]?${packageName.replace(/[/.-]/g, '\\$&')}['"]?\\s*:\\s*patch\\s*$`,
    )
    if (entries.length !== 1 || !expected.test(entries[0] ?? '')) {
      return {
        kind: 'hold',
        locale,
        reason: `\`${changeset.path}\` must only give \`${packageName}\` a patch bump`,
      }
    }
  }

  const maintainers = (input.maintainersByLocale.get(locale) ?? []).map((m) => m.toLowerCase())
  if (maintainers.length === 0) {
    return {kind: 'hold', locale, reason: `${locale} has no maintainers in locales/registry.ts`}
  }
  const isMaintainer = (login: string) => maintainers.includes(login.toLowerCase())

  if (input.commits.some((commit) => !commit.author || !commit.committer)) {
    return {kind: 'hold', locale, reason: 'A commit is not linked to a GitHub account'}
  }
  const authors = new Set(
    [input.openedBy, ...input.commits.flatMap((c) => [c.author ?? '', c.committer ?? ''])].map(
      (login) => login.toLowerCase(),
    ),
  )

  const latestState = new Map<string, {state: string; commitId: string | null}>()
  for (const review of input.reviews) {
    if (review.login === GITHUB_ACTIONS_LOGIN) {
      continue
    }
    if (['APPROVED', 'CHANGES_REQUESTED', 'DISMISSED'].includes(review.state)) {
      latestState.set(review.login.toLowerCase(), {state: review.state, commitId: review.commitId})
    }
  }

  for (const [login, {state}] of latestState) {
    if (state === 'CHANGES_REQUESTED') {
      return {kind: 'hold', locale, reason: `\`${login}\` has requested changes`}
    }
  }

  if (input.unresolvedThreads > 0) {
    return {
      kind: 'hold',
      locale,
      reason: `${input.unresolvedThreads} review thread(s) are unresolved`,
    }
  }

  for (const review of input.reviews) {
    if (isMaintainer(review.login) && !isPositiveOnly(review.body)) {
      return {
        kind: 'hold',
        locale,
        reason: `A review from \`${review.login}\` may ask for a change`,
      }
    }
  }
  const inline = input.inlineComments.find((comment) => isMaintainer(comment.login))
  if (inline) {
    return {kind: 'hold', locale, reason: `\`${inline.login}\` left an inline review comment`}
  }
  const asking = input.issueComments.find(
    (comment) => isMaintainer(comment.login) && !isPositiveOnly(comment.body),
  )
  if (asking) {
    return {kind: 'hold', locale, reason: `A comment from \`${asking.login}\` may ask for a change`}
  }

  const approver = [...latestState].find(
    ([login, {state, commitId}]) =>
      isMaintainer(login) &&
      state === 'APPROVED' &&
      commitId === input.headSha &&
      !authors.has(login),
  )
  if (!approver) {
    return {
      kind: 'hold',
      locale,
      reason: `No maintainer of ${locale} who isn't an author has approved the head commit`,
      awaitingMaintainer: true,
    }
  }

  return {kind: 'approved', locale, maintainer: approver[0]}
}

/**
 * Evaluate a stale pull request, where unresolved threads only matter once changes are requested:
 * nobody is around to resolve the ones that bots leave behind.
 */
function evaluateStalePullRequest(input: MaintainerApprovalInput): MaintainerApprovalVerdict {
  return evaluateMaintainerApproval(
    input.labels.includes(PR_LABEL_CHANGES_REQUESTED) ? input : {...input, unresolvedThreads: 0},
  )
}

/**
 * Decide why a stale auto-translation pull request can't be approved without its maintainers, or
 * return `null` when it can: squiggler-app wrote all of it, it only translates the given locale,
 * and nothing but the maintainer's approval is missing.
 *
 * @internal
 */
export function getStaleApprovalBlocker(
  input: MaintainerApprovalInput,
  localeId: string,
): string | null {
  const authors = [input.openedBy, ...input.commits.map((commit) => commit.author)]
  if (authors.some((author) => author !== AUTO_TRANSLATE_LOGIN)) {
    return `Not everything in it was written by ${AUTO_TRANSLATE_LOGIN}`
  }
  const verdict = evaluateStalePullRequest(input)
  if (verdict.kind === 'out-of-scope') {
    return verdict.reason
  }
  if (verdict.locale !== localeId) {
    return `It changes ${verdict.locale}, not ${localeId}`
  }
  return verdict.kind === 'approved' || verdict.awaitingMaintainer ? null : verdict.reason
}

/**
 * Whether a github-actions[bot] approval is a stale auto-merge approval that still holds. It never
 * had a maintainer behind it, so it only stops holding when the head commit moves or something other
 * than the maintainer's approval stands in the way.
 *
 * @internal
 */
export function isStaleApprovalValid(
  review: {body: string | null; commit_id: string | null},
  input: MaintainerApprovalInput,
): boolean {
  if (
    review.commit_id !== input.headSha ||
    !(review.body ?? '').startsWith(STALE_APPROVAL_PREFIX)
  ) {
    return false
  }
  const verdict = evaluateStalePullRequest(input)
  return (
    verdict.kind === 'approved' || (verdict.kind === 'hold' && verdict.awaitingMaintainer === true)
  )
}

interface GitHubClientOptions {
  repository: string
  token: string
}

function createGitHubClient({repository, token}: GitHubClientOptions) {
  const headers = {
    'Accept': 'application/vnd.github+json',
    'Authorization': `Bearer ${token}`,
    'X-GitHub-Api-Version': '2022-11-28',
  }

  async function request(method: string, path: string, body?: unknown): Promise<Response> {
    const url = path.startsWith('https://') ? path : `https://api.github.com${path}`
    const res = await fetch(url, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
    if (!res.ok) {
      throw new Error(`${method} ${url} failed with ${res.status}: ${await res.text()}`)
    }
    return res
  }

  async function getAll<T>(path: string, schema: z.ZodType<T>): Promise<T[]> {
    const items: T[] = []
    let next: string | undefined = `/repos/${repository}${path}?per_page=100`
    while (next) {
      const res = await request('GET', next)
      items.push(...z.array(schema).parse(await res.json()))
      next = /<([^>]+)>;\s*rel="next"/.exec(res.headers.get('link') ?? '')?.[1]
    }
    return items
  }

  return {
    get: async <T>(path: string, schema: z.ZodType<T>): Promise<T> =>
      schema.parse(await (await request('GET', `/repos/${repository}${path}`)).json()),
    getAll,
    post: (path: string, body: unknown) => request('POST', `/repos/${repository}${path}`, body),
    put: (path: string, body: unknown) => request('PUT', `/repos/${repository}${path}`, body),
    graphql: async <T>(query: string, variables: object, schema: z.ZodType<T>): Promise<T> =>
      schema.parse(await (await request('POST', '/graphql', {query, variables})).json()),
  }
}

type GitHubClient = ReturnType<typeof createGitHubClient>

/**
 * @internal
 */
export interface MaintainerApprovalOptions {
  repository: string
  defaultBranch: string
  prNumber: number
  /** Acts as github-actions[bot]: submits and dismisses the approving review */
  githubToken: string
  /** Acts as squiggler-app: publishes the check run and asks Claude Approvals to rerun */
  appToken?: string
  dryRun?: boolean
  logger?: (message: string) => void
}

/**
 * Evaluate a pull request, publish the `Maintainer approval` check run on its head commit, and
 * approve it as github-actions[bot] when a maintainer's approval is verified, or dismiss that
 * approval when it no longer holds.
 *
 * @internal
 */
export async function verifyMaintainerApproval(
  options: MaintainerApprovalOptions,
): Promise<MaintainerApprovalVerdict> {
  const {repository, defaultBranch, prNumber, dryRun = false} = options
  const logger = options.logger ?? (() => {})
  const gh = createGitHubClient({repository, token: options.githubToken})
  const app = options.appToken ? createGitHubClient({repository, token: options.appToken}) : null

  const {input, ownApprovals} = await loadPullRequest(gh, {repository, defaultBranch, prNumber})
  const {headSha} = input
  const verdict = evaluateMaintainerApproval(input)

  logger(`PR #${prNumber} at ${headSha}: ${JSON.stringify(verdict)}`)
  if (dryRun) {
    return verdict
  }

  if (verdict.kind !== 'approved') {
    for (const review of ownApprovals) {
      if (isStaleApprovalValid(review, input)) {
        logger(`Keeping stale auto-merge approval ${review.id}`)
        continue
      }
      logger(`Dismissing approval ${review.id}`)
      await gh.put(`/pulls/${prNumber}/reviews/${review.id}/dismissals`, {
        message: `Maintainer approval no longer holds: ${verdict.reason}`,
        event: 'DISMISS',
      })
    }
  }

  if (verdict.kind !== 'out-of-scope') {
    await publishCheckRun(app, headSha, verdict, logger)
  }

  if (verdict.kind === 'approved') {
    const alreadyApproved = ownApprovals.some((review) => review.commit_id === headSha)
    if (!alreadyApproved) {
      await approveHead({
        gh,
        prNumber,
        headSha,
        body: `Verified maintainer approval: \`${verdict.maintainer}\` maintains ${verdict.locale} in locales/registry.ts on ${defaultBranch} and approved ${headSha} with no change asked for.`,
        logger,
      })
      await requestRerun(app, prNumber, logger)
    }
  }

  return verdict
}

/**
 * Approve a stale auto-translation pull request as github-actions[bot], in place of the maintainer
 * who never responded, so that Claude Approvals can pass.
 *
 * @returns Whether the head commit is, or in a dry run would be, approved
 * @internal
 */
export async function approveStalePullRequest(
  options: MaintainerApprovalOptions & {localeId: string; staleDays: number},
): Promise<boolean> {
  const {repository, defaultBranch, prNumber, localeId, staleDays, dryRun = false} = options
  const logger = options.logger ?? (() => {})
  const gh = createGitHubClient({repository, token: options.githubToken})
  const app = options.appToken ? createGitHubClient({repository, token: options.appToken}) : null

  const {input, ownApprovals, rerunRequestedAt} = await loadPullRequest(gh, {
    repository,
    defaultBranch,
    prNumber,
  })
  const {headSha} = input
  const blocker = getStaleApprovalBlocker(input, localeId)
  if (blocker) {
    logger(`Not approving PR #${prNumber}: ${blocker}`)
    return false
  }
  const approval = ownApprovals.findLast((review) => review.commit_id === headSha)
  if (dryRun) {
    logger(`${approval ? 'Already' : 'Would have'} approved PR #${prNumber} at ${headSha}`)
    return true
  }
  if (approval) {
    logger(`PR #${prNumber} is already approved at ${headSha}`)
  } else {
    await approveHead({
      gh,
      prNumber,
      headSha,
      body: `${STALE_APPROVAL_PREFIX} no maintainer of ${localeId} has responded in ${staleDays} days, and no change was asked for on ${headSha}.`,
      logger,
    })
  }

  // Claude Approvals can't pass while a thread is open, and resolving one doesn't trigger it. So wait
  // for a run that finds them all resolved, then ask once per approval.
  const alreadyRequested =
    approval && rerunRequestedAt.some((requestedAt) => requestedAt >= approval.submitted_at)
  if (input.unresolvedThreads === 0 && !alreadyRequested) {
    await requestRerun(app, prNumber, logger)
  }
  return true
}

async function approveHead(options: {
  gh: GitHubClient
  prNumber: number
  headSha: string
  body: string
  logger: (message: string) => void
}) {
  const {gh, prNumber, headSha, body, logger} = options
  logger(`Approving ${headSha} as ${GITHUB_ACTIONS_LOGIN}`)
  await gh.post(`/pulls/${prNumber}/reviews`, {commit_id: headSha, event: 'APPROVE', body})
}

async function requestRerun(
  app: GitHubClient | null,
  prNumber: number,
  logger: (message: string) => void,
) {
  if (app) {
    logger('Asking Claude Approvals to rerun')
    await app.post(`/issues/${prNumber}/comments`, {body: RERUN_COMMAND})
  }
}

async function loadPullRequest(
  gh: GitHubClient,
  options: {repository: string; defaultBranch: string; prNumber: number},
) {
  const {repository, defaultBranch, prNumber} = options
  const [owner = '', name = ''] = repository.split('/')

  const pull = await gh.get(`/pulls/${prNumber}`, pullSchema)
  const headSha = pull.head.sha
  const [files, commits, reviews, inlineComments, issueComments, threads, registry] =
    await Promise.all([
      gh.getAll(`/pulls/${prNumber}/files`, fileSchema),
      gh.getAll(`/pulls/${prNumber}/commits`, commitSchema),
      gh.getAll(`/pulls/${prNumber}/reviews`, reviewSchema),
      gh.getAll(`/pulls/${prNumber}/comments`, commentSchema),
      gh.getAll(`/issues/${prNumber}/comments`, commentSchema),
      gh.graphql(
        `query($owner: String!, $name: String!, $number: Int!) {
          repository(owner: $owner, name: $name) {
            pullRequest(number: $number) {
              reviewThreads(first: 100) { totalCount nodes { isResolved } }
            }
          }
        }`,
        {owner, name, number: prNumber},
        threadsSchema,
      ),
      getLocaleRegistry(),
    ])

  const changesets = await Promise.all(
    files
      .filter((file) => CHANGESET_FILE.test(file.filename) && file.status !== 'removed')
      .map(async (file) => {
        const {content} = await gh.get(
          `/contents/${file.filename}?ref=${headSha}`,
          z.object({content: z.string()}),
        )
        return {path: file.filename, content: Buffer.from(content, 'base64').toString('utf8')}
      }),
  )

  const {nodes, totalCount} = threads.data.repository.pullRequest.reviewThreads
  const input: MaintainerApprovalInput = {
    headSha,
    baseRef: pull.base.ref,
    defaultBranch,
    isFork: pull.head.repo?.full_name !== repository,
    openedBy: pull.user.login,
    labels: pull.labels.map((label) => label.name),
    files: files.map((file) => ({path: file.filename, previousPath: file.previous_filename})),
    changesets,
    commits: commits.map((commit) => ({
      author: commit.author?.login ?? null,
      committer: commit.committer?.login ?? null,
    })),
    reviews: reviews.map((review) => ({
      login: review.user?.login ?? '',
      state: review.state,
      body: review.body ?? '',
      commitId: review.commit_id,
    })),
    inlineComments: inlineComments.map((c) => ({login: c.user?.login ?? '', body: c.body ?? ''})),
    issueComments: issueComments.map((c) => ({login: c.user?.login ?? '', body: c.body ?? ''})),
    unresolvedThreads: totalCount - nodes.filter((thread) => thread.isResolved).length,
    maintainersByLocale: new Map(registry.map((locale) => [locale.id, locale.maintainers])),
  }
  const ownApprovals = reviews.filter(
    (review) => review.user?.login === GITHUB_ACTIONS_LOGIN && review.state === 'APPROVED',
  )
  const rerunRequestedAt = issueComments
    .filter((c) => c.user?.login === AUTO_TRANSLATE_LOGIN && c.body?.trim() === RERUN_COMMAND)
    .map((c) => c.created_at)
  return {input, ownApprovals, rerunRequestedAt}
}

async function publishCheckRun(
  app: GitHubClient | null,
  headSha: string,
  verdict: Exclude<MaintainerApprovalVerdict, {kind: 'out-of-scope'}>,
  logger: (message: string) => void,
) {
  if (!app) {
    logger('No app token, skipping the check run')
    return
  }
  const approved = verdict.kind === 'approved'
  const output = approved
    ? {
        title: `Approved by ${verdict.maintainer} for ${verdict.locale}`,
        summary: `\`${verdict.maintainer}\` is a maintainer of ${verdict.locale} in locales/registry.ts and approved ${headSha} with no change asked for.`,
      }
    : {title: `Held for ${verdict.locale}`, summary: verdict.reason}
  try {
    await app.post('/check-runs', {
      name: MAINTAINER_APPROVAL_CHECK_NAME,
      head_sha: headSha,
      status: 'completed',
      conclusion: approved ? 'success' : 'neutral',
      output,
    })
  } catch (err: unknown) {
    console.log(
      `::warning::Could not publish the ${MAINTAINER_APPROVAL_CHECK_NAME} check run: ${String(err)}`,
    )
  }
}
