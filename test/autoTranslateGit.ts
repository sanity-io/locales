import {describe, test} from 'node:test'

import {expect} from 'expect'

import {createGitHubGitClient, parsePorcelainStatus} from '../src/api/autoTranslate'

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
    const outcome = await client.fastForwardBranchRef('fix/auto/sv-SE', commit.commitSha)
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
