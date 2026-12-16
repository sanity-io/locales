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

  void test('force-updates an existing branch ref with PATCH', async () => {
    const calls: Array<{method: string; url: string; body: unknown}> = []

    const fetchMock: typeof fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
      const method = init?.method ?? 'GET'
      const body = typeof init?.body === 'string' ? JSON.parse(init.body) : undefined
      calls.push({method, url, body})
      return new Response(JSON.stringify({ref: 'refs/heads/fix/auto/fi-FI'}), {status: 200})
    }

    const client = createGitHubGitClient({
      repository: 'sanity-io/locales',
      token: 'test-token',
      fetchImpl: fetchMock,
    })

    await client.upsertBranchRef('fix/auto/fi-FI', 'new-commit-sha')

    expect(calls).toEqual([
      {
        method: 'PATCH',
        url: 'https://api.github.com/repos/sanity-io/locales/git/refs/heads/fix/auto/fi-FI',
        body: {sha: 'new-commit-sha', force: true},
      },
    ])
  })

  void test('creates a new branch ref with POST when PATCH returns 422', async () => {
    const calls: Array<{method: string; url: string; body: unknown}> = []

    const fetchMock: typeof fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
      const method = init?.method ?? 'GET'
      const body = typeof init?.body === 'string' ? JSON.parse(init.body) : undefined
      calls.push({method, url, body})

      if (method === 'PATCH') {
        return new Response(JSON.stringify({message: 'Reference does not exist'}), {status: 422})
      }
      return new Response(JSON.stringify({ref: 'refs/heads/fix/auto/fi-FI'}), {status: 201})
    }

    const client = createGitHubGitClient({
      repository: 'sanity-io/locales',
      token: 'test-token',
      fetchImpl: fetchMock,
    })

    await client.upsertBranchRef('fix/auto/fi-FI', 'new-commit-sha')

    expect(calls).toEqual([
      {
        method: 'PATCH',
        url: 'https://api.github.com/repos/sanity-io/locales/git/refs/heads/fix/auto/fi-FI',
        body: {sha: 'new-commit-sha', force: true},
      },
      {
        method: 'POST',
        url: 'https://api.github.com/repos/sanity-io/locales/git/refs',
        body: {ref: 'refs/heads/fix/auto/fi-FI', sha: 'new-commit-sha'},
      },
    ])
  })
})
