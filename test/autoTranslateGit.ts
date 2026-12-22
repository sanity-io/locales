import {readFile} from 'node:fs/promises'
import {join as joinPath} from 'node:path'
import {describe, test} from 'node:test'

import {expect} from 'expect'

import {
  createGitHubGitClient,
  type GitHubGitClient,
  type OpenLocalePRContext,
  parsePorcelainStatus,
  pushChanges,
} from '../src/api/autoTranslate'

void describe('parsePorcelainStatus', () => {
  void test('parses modified, untracked, deleted, and renamed entries', () => {
    const stdout = [
      ' M locales/fi-FI/src/studio.ts',
      '?? locales/fi-FI/src/new.ts',
      ' D locales/fi-FI/src/removed.ts',
      'R  locales/fi-FI/src/renamed.ts',
      'locales/fi-FI/src/old.ts',
      '',
    ].join('\0')

    expect(parsePorcelainStatus(stdout)).toEqual([
      {path: 'locales/fi-FI/src/studio.ts', deleted: false},
      {path: 'locales/fi-FI/src/new.ts', deleted: false},
      {path: 'locales/fi-FI/src/removed.ts', deleted: true},
      {path: 'locales/fi-FI/src/old.ts', deleted: true},
      {path: 'locales/fi-FI/src/renamed.ts', deleted: false},
    ])
  })

  void test('returns an empty list for clean output', () => {
    expect(parsePorcelainStatus('')).toEqual([])
  })
})

void describe('createGitHubGitClient', () => {
  void test('creates verified commits without explicit author or committer', async () => {
    const calls: Array<{method: string; url: string; body: unknown}> = []

    const fetchMock: typeof fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
      const method = init?.method ?? 'GET'
      const body = typeof init?.body === 'string' ? JSON.parse(init.body) : undefined
      calls.push({method, url, body})

      if (method === 'GET' && url.endsWith('/compare/main...checked-out-sha')) {
        return new Response(
          JSON.stringify({
            merge_base_commit: {
              sha: 'base-commit-sha',
              commit: {tree: {sha: 'base-tree-sha'}},
            },
          }),
          {status: 200},
        )
      }
      if (method === 'POST' && url.endsWith('/git/trees')) {
        return new Response(JSON.stringify({sha: 'new-tree-sha'}), {status: 201})
      }
      if (method === 'POST' && url.endsWith('/git/commits')) {
        return new Response(JSON.stringify({sha: 'new-commit-sha', tree: {sha: 'new-tree-sha'}}), {
          status: 201,
        })
      }
      return new Response('unexpected', {status: 500})
    }

    const client = createGitHubGitClient({
      repository: 'sanity-io/locales',
      token: 'test-token',
      fetchImpl: fetchMock,
    })

    const baseHead = await client.getMergeBase('main', 'checked-out-sha')
    expect(baseHead).toEqual({commitSha: 'base-commit-sha', treeSha: 'base-tree-sha'})

    const commit = await client.createCommit({
      parentCommitSha: baseHead.commitSha,
      baseTreeSha: baseHead.treeSha,
      message: 'fix(fi-FI): automated translation updates',
      entries: [
        {
          path: 'locales/fi-FI/src/studio.ts',
          mode: '100644',
          type: 'blob',
          content: 'export default {}',
        },
        {
          path: '.changeset/auto-translate-fi-fi.md',
          mode: '100644',
          type: 'blob',
          content: "---\n'@sanity/locale-fi-fi': patch\n---\n\nAutomated translation updates\n",
        },
      ],
    })

    expect(commit).toEqual({commitSha: 'new-commit-sha', treeSha: 'new-tree-sha'})

    const commitCall = calls.find((c) => c.method === 'POST' && c.url.endsWith('/git/commits'))
    expect(commitCall?.body).toEqual({
      message: 'fix(fi-FI): automated translation updates',
      tree: 'new-tree-sha',
      parents: ['base-commit-sha'],
    })
    expect(commitCall?.body).not.toHaveProperty('author')
    expect(commitCall?.body).not.toHaveProperty('committer')
  })

  void test('recreates a branch ref by deleting any leftover ref and creating fresh with POST, never sending force: true', async () => {
    const calls: Array<{method: string; url: string; body: unknown}> = []

    const fetchMock: typeof fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
      const method = init?.method ?? 'GET'
      const body = typeof init?.body === 'string' ? JSON.parse(init.body) : undefined
      calls.push({method, url, body})

      if (method === 'DELETE') {
        return new Response(null, {status: 404})
      }
      return new Response(JSON.stringify({ref: 'refs/heads/fix/auto/fi-FI'}), {status: 201})
    }

    const client = createGitHubGitClient({
      repository: 'sanity-io/locales',
      token: 'test-token',
      fetchImpl: fetchMock,
    })

    await client.recreateBranchRef('fix/auto/fi-FI', 'new-commit-sha')

    expect(calls).toEqual([
      {
        method: 'DELETE',
        url: 'https://api.github.com/repos/sanity-io/locales/git/refs/heads/fix/auto/fi-FI',
        body: undefined,
      },
      {
        method: 'POST',
        url: 'https://api.github.com/repos/sanity-io/locales/git/refs',
        body: {ref: 'refs/heads/fix/auto/fi-FI', sha: 'new-commit-sha'},
      },
    ])
    for (const call of calls) {
      if (call.body && typeof call.body === 'object') {
        expect(call.body).not.toMatchObject({force: true})
      }
    }
  })

  void test('fastForwardBranchRef returns conflict on 422 and never falls back to force: true', async () => {
    const calls: Array<{method: string; url: string; body: unknown}> = []

    const fetchMock: typeof fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
      const method = init?.method ?? 'GET'
      const body = typeof init?.body === 'string' ? JSON.parse(init.body) : undefined
      calls.push({method, url, body})
      return new Response(JSON.stringify({message: 'Update is not a fast forward'}), {status: 422})
    }

    const client = createGitHubGitClient({
      repository: 'sanity-io/locales',
      token: 'test-token',
      fetchImpl: fetchMock,
    })

    const outcome = await client.fastForwardBranchRef('fix/auto/fi-FI', 'new-commit-sha')
    expect(outcome).toBe('conflict')
    expect(calls).toEqual([
      {
        method: 'PATCH',
        url: 'https://api.github.com/repos/sanity-io/locales/git/refs/heads/fix/auto/fi-FI',
        body: {sha: 'new-commit-sha', force: false},
      },
    ])
  })

  void test('creates verified merge commits with additionalParentShas and fast-forwards without force', async () => {
    const calls: Array<{method: string; url: string; body: unknown}> = []

    const fetchMock: typeof fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
      const method = init?.method ?? 'GET'
      const body = typeof init?.body === 'string' ? JSON.parse(init.body) : undefined
      calls.push({method, url, body})

      if (method === 'POST' && url.endsWith('/git/trees')) {
        return new Response(JSON.stringify({sha: 'merged-tree-sha'}), {status: 201})
      }
      if (method === 'POST' && url.endsWith('/git/commits')) {
        return new Response(
          JSON.stringify({sha: 'merge-commit-sha', tree: {sha: 'merged-tree-sha'}}),
          {status: 201},
        )
      }
      if (method === 'PATCH' && url.endsWith('/git/refs/heads/fix/auto/sv-SE')) {
        return new Response(JSON.stringify({ref: 'refs/heads/fix/auto/sv-SE'}), {status: 200})
      }
      return new Response('unexpected', {status: 500})
    }

    const client = createGitHubGitClient({
      repository: 'sanity-io/locales',
      token: 'test-token',
      fetchImpl: fetchMock,
    })

    const commit = await client.createCommit({
      parentCommitSha: 'pr-head-sha',
      parentTreeSha: 'pr-tree-sha',
      additionalParentShas: ['main-head-sha'],
      baseTreeSha: 'main-tree-sha',
      message: 'fix(sv-SE): automated translation updates',
      entries: [
        {
          path: 'locales/sv-SE/src/studio.ts',
          mode: '100644',
          type: 'blob',
          content: 'export default {}',
        },
      ],
    })
    expect(commit).not.toBeNull()
    const outcome = await client.fastForwardBranchRef('fix/auto/sv-SE', commit!.commitSha)
    expect(outcome).toBe('updated')

    const commitCall = calls.find((c) => c.method === 'POST' && c.url.endsWith('/git/commits'))
    expect(commitCall?.body).toEqual({
      message: 'fix(sv-SE): automated translation updates',
      tree: 'merged-tree-sha',
      parents: ['pr-head-sha', 'main-head-sha'],
    })
    expect(commitCall?.body).not.toHaveProperty('author')
    expect(commitCall?.body).not.toHaveProperty('committer')

    const refCall = calls.find((c) => c.method === 'PATCH')
    expect(refCall?.body).toEqual({sha: 'merge-commit-sha', force: false})
  })

  void test('skips creating a commit when the resulting tree matches the parent tree', async () => {
    const calls: Array<{method: string; url: string}> = []

    const fetchMock: typeof fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
      const method = init?.method ?? 'GET'
      calls.push({method, url})

      if (method === 'POST' && url.endsWith('/git/trees')) {
        return new Response(JSON.stringify({sha: 'parent-tree-sha'}), {status: 201})
      }
      return new Response('unexpected commit creation', {status: 500})
    }

    const client = createGitHubGitClient({
      repository: 'sanity-io/locales',
      token: 'test-token',
      fetchImpl: fetchMock,
    })

    const singleParent = await client.createCommit({
      parentCommitSha: 'parent-sha',
      baseTreeSha: 'parent-tree-sha',
      message: 'fix(be-BY): automated translation updates',
      entries: [
        {
          path: 'locales/be-BY/src/studio.ts',
          mode: '100644',
          type: 'blob',
          content: 'export default {}',
        },
      ],
    })
    expect(singleParent).toBeNull()

    const emptyEntries = await client.createCommit({
      parentCommitSha: 'parent-sha',
      parentTreeSha: 'parent-tree-sha',
      baseTreeSha: 'parent-tree-sha',
      message: 'fix(be-BY): automated translation updates',
      entries: [],
    })
    expect(emptyEntries).toBeNull()

    const mergeUnchanged = await client.createCommit({
      parentCommitSha: 'pr-head-sha',
      parentTreeSha: 'parent-tree-sha',
      additionalParentShas: ['main-head-sha'],
      baseTreeSha: 'main-tree-sha',
      message: 'fix(be-BY): automated translation updates',
      entries: [
        {
          path: 'locales/be-BY/src/studio.ts',
          mode: '100644',
          type: 'blob',
          content: 'export default {}',
        },
      ],
    })
    expect(mergeUnchanged).toBeNull()

    expect(calls.some((c) => c.url.endsWith('/git/commits'))).toBe(false)
  })

  void test('checks collaborator write access via permission API and caches results', async () => {
    const requestedUrls: string[] = []
    const permissions: Record<string, {status: number; permission?: string}> = {
      alice: {status: 200, permission: 'admin'},
      bob: {status: 200, permission: 'write'},
      carol: {status: 200, permission: 'maintain'},
      dave: {status: 200, permission: 'read'},
      eve: {status: 200, permission: 'triage'},
      stranger: {status: 404},
    }

    const fetchMock: typeof fetch = async (input) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
      requestedUrls.push(url)
      const match = /\/collaborators\/([^/]+)\/permission$/.exec(url)
      const user = match?.[1] ?? ''
      const entry = permissions[user] ?? {status: 404}
      if (entry.status !== 200) {
        return new Response('Not Found', {status: entry.status})
      }
      return new Response(JSON.stringify({permission: entry.permission}), {status: 200})
    }

    const client = createGitHubGitClient({
      repository: 'sanity-io/locales',
      token: 'test-token',
      fetchImpl: fetchMock,
    })

    expect(await client.hasWriteAccess('alice')).toBe(true)
    expect(await client.hasWriteAccess('bob')).toBe(true)
    expect(await client.hasWriteAccess('carol')).toBe(true)
    expect(await client.hasWriteAccess('dave')).toBe(false)
    expect(await client.hasWriteAccess('eve')).toBe(false)
    expect(await client.hasWriteAccess('stranger')).toBe(false)
    // Cached lookup should not issue another HTTP call
    expect(await client.hasWriteAccess('alice')).toBe(true)
    expect(requestedUrls).toHaveLength(6)
  })

  void test('skips POST /git/trees when createCommit receives no entries', async () => {
    const calls: Array<{method: string; url: string; body: unknown}> = []

    const fetchMock: typeof fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
      const method = init?.method ?? 'GET'
      const body = typeof init?.body === 'string' ? JSON.parse(init.body) : undefined
      calls.push({method, url, body})
      if (method === 'POST' && url.endsWith('/git/commits')) {
        return new Response(
          JSON.stringify({sha: 'empty-merge-sha', tree: {sha: 'main-tree-sha'}}),
          {status: 201},
        )
      }
      return new Response('unexpected', {status: 500})
    }

    const client = createGitHubGitClient({
      repository: 'sanity-io/locales',
      token: 'test-token',
      fetchImpl: fetchMock,
    })

    const commit = await client.createCommit({
      parentCommitSha: 'pr-head-sha',
      parentTreeSha: 'pr-tree-sha',
      additionalParentShas: ['main-head-sha'],
      baseTreeSha: 'main-tree-sha',
      message: 'fix(sv-SE): automated translation updates',
      entries: [],
    })

    expect(commit).toEqual({commitSha: 'empty-merge-sha', treeSha: 'main-tree-sha'})
    expect(calls).toHaveLength(1)
    expect(calls[0]?.url).toContain('/git/commits')
  })

  void test('paginates review threads, thread comments, reviews, and issue comments', async () => {
    const client = createGitHubGitClient({
      repository: 'sanity-io/locales',
      token: 'test-token',
      fetchImpl: paginatedReviewFetchMock,
    })

    const data = await client.getPRReviewData(2244)
    expect(data.threads[0]).toMatchObject({
      line: 48,
      startLine: 47,
      originalLine: 46,
      originalStartLine: 45,
    })
    expect(data.threads[0]?.comments.map((c) => c.body)).toEqual([
      'Page 1 thread comment',
      'Page 2 thread comment',
    ])
    expect(data.reviews.map((r) => r.body)).toEqual(['Review page 1', 'Review page 2'])
    expect(data.issueComments.map((c) => c.body)).toEqual([
      'Issue comment page 1',
      'Issue comment page 2',
    ])
  })

  void test('retries getOpenPR details when mergeable is null', async () => {
    let detailCalls = 0
    const fetchMock: typeof fetch = async (input) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
      if (url.includes('/pulls?state=open')) {
        return new Response(
          JSON.stringify([
            {
              number: 2224,
              head: {sha: 'pr-head-sha', ref: 'fix/auto/be-BY'},
              base: {ref: 'main'},
              labels: [{name: 'autotranslate'}],
            },
          ]),
          {status: 200},
        )
      }
      if (url.endsWith('/pulls/2224')) {
        detailCalls++
        return new Response(JSON.stringify({mergeable: detailCalls < 2 ? null : false}), {
          status: 200,
        })
      }
      return new Response('unexpected', {status: 500})
    }

    const client = createGitHubGitClient({
      repository: 'sanity-io/locales',
      token: 'test-token',
      fetchImpl: fetchMock,
      mergeableRetryDelayMs: 0,
    })

    const pr = await client.getOpenPR('fix/auto/be-BY')
    expect(pr?.mergeable).toBe(false)
    expect(detailCalls).toBe(2)
  })
})

function createMockGitClient(overrides: Partial<GitHubGitClient> = {}): GitHubGitClient {
  return {
    getMergeBase: async () => ({commitSha: 'main-sha', treeSha: 'main-tree-sha'}),
    compareCommits: async () => ({
      behindBy: 0,
      mergeBaseSha: 'main-sha',
      mergeBaseTreeSha: 'main-tree-sha',
      files: [],
    }),
    getCommitTree: async (commitSha) => ({commitSha, treeSha: `${commitSha}-tree`}),
    getFileContent: async () => null,
    getOpenPR: async () => null,
    getPRReviewData: async () => ({
      headCommittedAt: null,
      threads: [],
      reviews: [],
      issueComments: [],
    }),
    hasWriteAccess: async () => false,
    createCommit: async () => ({commitSha: 'new-commit-sha', treeSha: 'new-tree-sha'}),
    fastForwardBranchRef: async () => 'updated',
    recreateBranchRef: async () => undefined,
    ...overrides,
  }
}

void describe('pushChanges', () => {
  void test('leaves an open PR branch alone when behind main with no new locale changes or conflicts', async () => {
    const studioPath = 'locales/be-BY/src/studio.ts'
    const diskContent = await readFile(joinPath(process.cwd(), studioPath), 'utf8')

    let createCommitCalls = 0
    let fastForwardCalls = 0
    let recreateCalls = 0

    const gitClient = createMockGitClient({
      createCommit: async () => {
        createCommitCalls++
        return {commitSha: 'unexpected', treeSha: 'unexpected'}
      },
      fastForwardBranchRef: async () => {
        fastForwardCalls++
        return 'updated'
      },
      recreateBranchRef: async () => {
        recreateCalls++
      },
    })

    const openPRContexts = new Map<string, OpenLocalePRContext>([
      [
        'be-BY',
        {
          localeId: 'be-BY',
          prNumber: 2224,
          headSha: 'pr-head-sha',
          labels: ['autotranslate', 'awaiting-review'],
          behindBy: 2,
          mergeable: true,
          prTranslationsByNamespace: new Map(),
          baseTranslationsByNamespace: new Map(),
          prRawFiles: new Map([[studioPath, diskContent]]),
          prChangedKeysByNamespace: new Map(),
          hasChangesetFile: true,
          rawReviewData: {headCommittedAt: null, threads: [], reviews: [], issueComments: []},
          maintainers: [],
          hasWriteAccess: async () => false,
        },
      ],
    ])

    await pushChanges({
      allLocales: false,
      targetLocales: ['be-BY'],
      openPRContexts,
      baseHead: {commitSha: 'main-sha', treeSha: 'main-tree-sha'},
      gitClient,
    })

    expect(createCommitCalls).toBe(0)
    expect(fastForwardCalls).toBe(0)
    expect(recreateCalls).toBe(0)
  })

  void test('creates a merge commit when an open PR has conflicts with main, and skips push if tree is unchanged', async () => {
    const studioPath = 'locales/be-BY/src/studio.ts'
    const diskContent = await readFile(joinPath(process.cwd(), studioPath), 'utf8')

    const createCommitCalls: Array<Parameters<GitHubGitClient['createCommit']>[0]> = []
    let fastForwardCalls = 0

    const openPRContext: OpenLocalePRContext = {
      localeId: 'be-BY',
      prNumber: 2224,
      headSha: 'pr-head-sha',
      labels: ['autotranslate'],
      behindBy: 2,
      mergeable: false,
      prTranslationsByNamespace: new Map(),
      baseTranslationsByNamespace: new Map(),
      prRawFiles: new Map([[studioPath, diskContent]]),
      prChangedKeysByNamespace: new Map(),
      hasChangesetFile: true,
      rawReviewData: {headCommittedAt: null, threads: [], reviews: [], issueComments: []},
      maintainers: [],
      hasWriteAccess: async () => false,
    }

    await pushChanges({
      allLocales: false,
      targetLocales: ['be-BY'],
      openPRContexts: new Map([['be-BY', openPRContext]]),
      baseHead: {commitSha: 'main-sha', treeSha: 'main-tree-sha'},
      gitClient: createMockGitClient({
        getCommitTree: async () => ({commitSha: 'pr-head-sha', treeSha: 'pr-tree-sha'}),
        createCommit: async (params) => {
          createCommitCalls.push(params)
          return null
        },
        fastForwardBranchRef: async () => {
          fastForwardCalls++
          return 'updated'
        },
      }),
    })

    expect(createCommitCalls).toHaveLength(1)
    expect(createCommitCalls[0]).toMatchObject({
      parentCommitSha: 'pr-head-sha',
      parentTreeSha: 'pr-tree-sha',
      additionalParentShas: ['main-sha'],
      baseTreeSha: 'main-tree-sha',
    })
    expect(fastForwardCalls).toBe(0)
  })
})

const paginatedReviewFetchMock: typeof fetch = async (_input, init) => {
  const rawBody = typeof init?.body === 'string' ? init.body : '{}'
  const body = JSON.parse(rawBody) as {
    query: string
    variables: Record<string, unknown>
  }

  if (body.query.includes('PullRequestReviewThread')) {
    return new Response(
      JSON.stringify({
        data: {
          node: {
            comments: {
              pageInfo: {hasNextPage: false, endCursor: null},
              nodes: [
                {
                  author: {__typename: 'User', login: 'Henkisch'},
                  body: 'Page 2 thread comment',
                  diffHunk: '',
                  createdAt: '2026-12-16T12:20:00Z',
                },
              ],
            },
          },
        },
      }),
      {status: 200},
    )
  }

  const isFirstPage = body.variables['reviewsCursor'] === null
  if (isFirstPage) {
    return new Response(
      JSON.stringify({
        data: {
          repository: {
            pullRequest: {
              commits: {nodes: [{commit: {committedDate: '2026-12-16T12:00:00Z'}}]},
              reviewThreads: {
                pageInfo: {hasNextPage: false, endCursor: null},
                nodes: [
                  {
                    id: 'thread-1',
                    isResolved: false,
                    isOutdated: false,
                    path: 'locales/sv-SE/src/validation.ts',
                    line: 48,
                    startLine: 47,
                    originalLine: 46,
                    originalStartLine: 45,
                    comments: {
                      pageInfo: {hasNextPage: true, endCursor: 'tc-1'},
                      nodes: [
                        {
                          author: {__typename: 'User', login: 'Henkisch'},
                          body: 'Page 1 thread comment',
                          diffHunk: '',
                          createdAt: '2026-12-16T12:15:00Z',
                        },
                      ],
                    },
                  },
                ],
              },
              reviews: {
                pageInfo: {hasNextPage: true, endCursor: 'rev-1'},
                nodes: [
                  {
                    author: {__typename: 'User', login: 'Henkisch'},
                    state: 'COMMENTED',
                    body: 'Review page 1',
                    submittedAt: '2026-12-16T12:15:00Z',
                  },
                ],
              },
              comments: {
                pageInfo: {hasNextPage: true, endCursor: 'ic-1'},
                nodes: [
                  {
                    author: {__typename: 'User', login: 'Henkisch'},
                    body: 'Issue comment page 1',
                    createdAt: '2026-12-16T12:15:00Z',
                  },
                ],
              },
            },
          },
        },
      }),
      {status: 200},
    )
  }

  return new Response(
    JSON.stringify({
      data: {
        repository: {
          pullRequest: {
            commits: {nodes: [{commit: {committedDate: '2026-12-16T12:00:00Z'}}]},
            reviewThreads: {pageInfo: {hasNextPage: false, endCursor: null}, nodes: []},
            reviews: {
              pageInfo: {hasNextPage: false, endCursor: null},
              nodes: [
                {
                  author: {__typename: 'User', login: 'Henkisch'},
                  state: 'COMMENTED',
                  body: 'Review page 2',
                  submittedAt: '2026-12-16T12:25:00Z',
                },
              ],
            },
            comments: {
              pageInfo: {hasNextPage: false, endCursor: null},
              nodes: [
                {
                  author: {__typename: 'User', login: 'Henkisch'},
                  body: 'Issue comment page 2',
                  createdAt: '2026-12-16T12:25:00Z',
                },
              ],
            },
          },
        },
      },
    }),
    {status: 200},
  )
}
