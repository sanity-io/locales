import {describe, test} from 'node:test'

import {expect} from 'expect'

import {
  approveStalePullRequest,
  getStaleApprovalBlocker,
  isStaleApprovalValid,
  type MaintainerApprovalInput,
  verifyMaintainerApproval,
} from '../src/api/maintainerApproval'
import {isAwaitingMaintainer} from '../src/util/getPendingAutoTranslatedPRs'

const HEAD = 'fc46a39cc8099298cd6070a2e3dbe32d8e1283dc'
const BOT = 'squiggler-app[bot]'
const STALE_BODY = 'Stale auto-merge approval: no maintainer of ro-RO has responded in 14 days'

function input(overrides: Partial<MaintainerApprovalInput> = {}): MaintainerApprovalInput {
  return {
    headSha: HEAD,
    baseRef: 'main',
    defaultBranch: 'main',
    isFork: false,
    openedBy: BOT,
    labels: ['autotranslate', 'nudged'],
    files: [{path: 'locales/ro-RO/src/studio.ts'}],
    changesets: [],
    commits: [{author: BOT, committer: 'web-flow'}],
    reviews: [{login: 'cursor[bot]', state: 'COMMENTED', body: 'Found 1 issue', commitId: HEAD}],
    inlineComments: [{login: 'cursor[bot]', body: 'Release translated as version'}],
    issueComments: [{login: BOT, body: 'It has been 14 days since this PR was created'}],
    unresolvedThreads: 0,
    maintainersByLocale: new Map([['ro-RO', ['rusbers']]]),
    ...overrides,
  }
}

void describe('isAwaitingMaintainer', () => {
  void test('includes pull requests an earlier stale run already took the label from', () => {
    expect(isAwaitingMaintainer(['autotranslate', 'awaiting-review'])).toBe(true)
    expect(isAwaitingMaintainer(['autotranslate', 'nudged'])).toBe(true)
  })

  void test('excludes pull requests a maintainer responded to, or that have no maintainer', () => {
    expect(isAwaitingMaintainer(['autotranslate', 'nudged', 'approved'])).toBe(false)
    expect(isAwaitingMaintainer(['autotranslate', 'nudged', 'changes-requested'])).toBe(false)
    expect(isAwaitingMaintainer(['autotranslate', 'maintainerless'])).toBe(false)
  })
})

void describe('getStaleApprovalBlocker', () => {
  void test('allows a pull request that only lacks its maintainer', () => {
    expect(getStaleApprovalBlocker(input(), 'ro-RO')).toBeNull()
  })

  void test('only counts unresolved threads once changes are requested', () => {
    expect(getStaleApprovalBlocker(input({unresolvedThreads: 1}), 'ro-RO')).toBeNull()
    const labels = ['autotranslate', 'nudged', 'changes-requested']
    expect(getStaleApprovalBlocker(input({labels, unresolvedThreads: 1}), 'ro-RO')).not.toBeNull()
  })

  void test('blocks when anyone but squiggler-app opened it or wrote a commit', () => {
    expect(getStaleApprovalBlocker(input({openedBy: 'someone'}), 'ro-RO')).not.toBeNull()
    const commits = [...input().commits, {author: 'someone', committer: 'web-flow'}]
    expect(getStaleApprovalBlocker(input({commits}), 'ro-RO')).not.toBeNull()
  })

  void test('blocks on open feedback, other files and another locale', () => {
    const blocked = [
      input({inlineComments: [{login: 'rusbers', body: 'Typo'}]}),
      input({issueComments: [{login: 'rusbers', body: 'Please wait'}]}),
      input({
        reviews: [{login: 'someone', state: 'CHANGES_REQUESTED', body: '', commitId: HEAD}],
      }),
      input({files: [...input().files, {path: '.github/workflows/x.yml'}]}),
    ]
    for (const pr of blocked) {
      expect(getStaleApprovalBlocker(pr, 'ro-RO')).not.toBeNull()
    }
    expect(getStaleApprovalBlocker(input(), 'pt-PT')).not.toBeNull()
  })
})

void describe('isStaleApprovalValid', () => {
  const stale = {body: STALE_BODY, commit_id: HEAD}

  void test('keeps a stale approval while only the maintainer is missing', () => {
    expect(isStaleApprovalValid(stale, input())).toBe(true)
    expect(isStaleApprovalValid(stale, input({unresolvedThreads: 1}))).toBe(true)
  })

  void test('drops it on a new push or an objection', () => {
    expect(isStaleApprovalValid(stale, input({headSha: 'newer'}))).toBe(false)
    const inlineComments = [{login: 'rusbers', body: 'Typo'}]
    expect(isStaleApprovalValid(stale, input({inlineComments}))).toBe(false)
    const labels = ['autotranslate', 'nudged', 'changes-requested']
    expect(isStaleApprovalValid(stale, input({labels, unresolvedThreads: 1}))).toBe(false)
  })

  void test('does not cover verified maintainer approvals', () => {
    const verified = {body: 'Verified maintainer approval: `rusbers`', commit_id: HEAD}
    expect(isStaleApprovalValid(verified, input())).toBe(false)
  })
})

void describe('approveStalePullRequest', () => {
  void test('approves once, and asks for one rerun when no thread is left open', async (t) => {
    const reviews: object[] = []
    const comments: object[] = []
    let isResolved = false
    const writes: {method: string; path: string; token: string}[] = []
    const responses: Record<string, unknown> = {
      '/pulls/1': {
        number: 1,
        user: {login: BOT, type: 'Bot'},
        labels: [{name: 'autotranslate'}, {name: 'nudged'}],
        base: {ref: 'main'},
        head: {sha: HEAD, repo: {full_name: 'sanity-io/locales'}},
      },
      '/pulls/1/files': [{filename: 'locales/ro-RO/src/studio.ts', status: 'modified'}],
      '/pulls/1/commits': [{author: {login: BOT}, committer: {login: 'web-flow'}}],
      '/pulls/1/reviews': reviews,
      '/pulls/1/comments': [],
      '/issues/1/comments': comments,
    }
    t.mock.method(globalThis, 'fetch', async (url: string, init: RequestInit & {body?: string}) => {
      const {pathname} = new URL(url)
      if (pathname === '/graphql') {
        const reviewThreads = {totalCount: 1, nodes: [{isResolved}]}
        return Response.json({data: {repository: {pullRequest: {reviewThreads}}}})
      }
      const path = pathname.replace('/repos/sanity-io/locales', '')
      if (init.method === 'GET') {
        return Response.json(responses[path])
      }
      const token = new Headers(init.headers).get('authorization') ?? ''
      writes.push({method: init.method ?? '', path, token})
      if (path === '/pulls/1/reviews') {
        const {body, commit_id} = JSON.parse(init.body ?? '')
        const user = {login: 'github-actions[bot]', type: 'Bot'}
        reviews.push({
          id: 7,
          user,
          state: 'APPROVED',
          body,
          commit_id,
          submitted_at: '2026-12-23T12:00:00Z',
        })
      }
      if (path === '/issues/1/comments') {
        const {body} = JSON.parse(init.body ?? '')
        comments.push({user: {login: BOT, type: 'Bot'}, body, created_at: '2026-12-23T12:00:01Z'})
      }
      return Response.json({})
    })

    const options = {
      repository: 'sanity-io/locales',
      defaultBranch: 'main',
      prNumber: 1,
      githubToken: 'actions',
      appToken: 'app',
    }
    const stale = {...options, localeId: 'ro-RO', staleDays: 14}
    const approve = {method: 'POST', path: '/pulls/1/reviews', token: 'Bearer actions'}
    const checkRun = {method: 'POST', path: '/check-runs', token: 'Bearer app'}
    const rerun = {method: 'POST', path: '/issues/1/comments', token: 'Bearer app'}

    expect(await approveStalePullRequest({...stale, dryRun: true})).toBe(true)
    expect(writes).toEqual([])

    expect(await approveStalePullRequest(stale)).toBe(true)
    expect(await approveStalePullRequest(stale)).toBe(true)
    expect(writes).toEqual([approve])

    // The maintainer check doesn't dismiss it
    await verifyMaintainerApproval(options)
    expect(writes).toEqual([approve, checkRun])

    isResolved = true
    expect(await approveStalePullRequest(stale)).toBe(true)
    expect(await approveStalePullRequest(stale)).toBe(true)
    expect(writes).toEqual([approve, checkRun, rerun])
  })
})
