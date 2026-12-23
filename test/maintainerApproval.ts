import {describe, test} from 'node:test'

import {expect} from 'expect'

import {
  evaluateMaintainerApproval,
  isPositiveOnly,
  type MaintainerApprovalInput,
} from '../src/api/maintainerApproval'

const HEAD = 'd5927a7fcc4b566e42e0c9125b9833dc34fc7b57'

function input(overrides: Partial<MaintainerApprovalInput> = {}): MaintainerApprovalInput {
  return {
    headSha: HEAD,
    baseRef: 'main',
    defaultBranch: 'main',
    isFork: false,
    openedBy: 'squiggler-app[bot]',
    labels: ['autotranslate', 'awaiting-review'],
    files: [{path: 'locales/kn-IN/src/studio.ts'}, {path: '.changeset/auto-translate-kn-in.md'}],
    changesets: [
      {
        path: '.changeset/auto-translate-kn-in.md',
        content: "---\n'@sanity/locale-kn-in': patch\n---\n\nAutomated translation updates\n",
      },
    ],
    commits: [{author: 'squiggler-app[bot]', committer: 'squiggler-app[bot]'}],
    reviews: [
      {login: 'achanda101', state: 'APPROVED', body: '', commitId: HEAD},
      {
        login: 'cursor[bot]',
        state: 'COMMENTED',
        body: 'Cursor Bugbot found 1 potential issue',
        commitId: HEAD,
      },
    ],
    inlineComments: [{login: 'cursor[bot]', body: '### Deprecated version called unused'}],
    issueComments: [],
    unresolvedThreads: 0,
    maintainersByLocale: new Map([
      ['kn-IN', ['achanda101']],
      ['de-DE', ['wrknd']],
    ]),
    ...overrides,
  }
}

void describe('isPositiveOnly', () => {
  void test('accepts empty and purely positive text', () => {
    for (const text of ['', 'LGTM', 'LGTM, thanks!', 'Looks good to me 👍', '✅', 'Approved.']) {
      expect([text, isPositiveOnly(text)]).toEqual([text, true])
    }
  })

  void test('rejects asks, reservations, suggestions and text it cannot judge', () => {
    for (const text of [
      'LGTM but could we use «utkast» instead?',
      'Approve, but please change the plural',
      '```suggestion\nUtkast\n```',
      'Looks good. Is «publiser» right here?',
      'Ser bra ut',
    ]) {
      expect([text, isPositiveOnly(text)]).toEqual([text, false])
    }
  })
})

void describe('evaluateMaintainerApproval', () => {
  void test('approves a clean maintainer approval on the head commit, ignoring bot reviews', () => {
    expect(evaluateMaintainerApproval(input())).toEqual({
      kind: 'approved',
      locale: 'kn-IN',
      maintainer: 'achanda101',
    })
  })

  void test('holds when a commit is not linked to a GitHub account', () => {
    const verdict = evaluateMaintainerApproval(input({commits: [{author: null, committer: null}]}))
    expect(verdict).toMatchObject({
      kind: 'hold',
      reason: 'A commit is not linked to a GitHub account',
    })
  })

  void test('holds when the approval is on an earlier commit', () => {
    const verdict = evaluateMaintainerApproval(
      input({reviews: [{login: 'achanda101', state: 'APPROVED', body: '', commitId: 'abc123'}]}),
    )
    expect(verdict.kind).toBe('hold')
  })

  void test('holds when the approver is not a maintainer of that locale', () => {
    const verdict = evaluateMaintainerApproval(
      input({reviews: [{login: 'wrknd', state: 'APPROVED', body: '', commitId: HEAD}]}),
    )
    expect(verdict.kind).toBe('hold')
  })

  void test('holds when the approving maintainer is an author', () => {
    const verdict = evaluateMaintainerApproval(
      input({commits: [{author: 'achanda101', committer: 'achanda101'}]}),
    )
    expect(verdict.kind).toBe('hold')
  })

  void test('holds on an approval that still asks for a change', () => {
    const verdict = evaluateMaintainerApproval(
      input({
        reviews: [
          {login: 'achanda101', state: 'APPROVED', body: 'LGTM but fix the plural', commitId: HEAD},
        ],
      }),
    )
    expect(verdict).toMatchObject({kind: 'hold'})
  })

  void test('holds on an inline comment or an asking comment from a maintainer', () => {
    expect(
      evaluateMaintainerApproval(input({inlineComments: [{login: 'achanda101', body: 'Nice'}]}))
        .kind,
    ).toBe('hold')
    expect(
      evaluateMaintainerApproval(
        input({issueComments: [{login: 'achanda101', body: 'Please recheck'}]}),
      ).kind,
    ).toBe('hold')
    expect(
      evaluateMaintainerApproval(input({issueComments: [{login: 'achanda101', body: 'Thanks!'}]}))
        .kind,
    ).toBe('approved')
  })

  void test('holds on changes requested by anyone, and on unresolved threads', () => {
    const changesRequested = input({
      reviews: [
        ...input().reviews,
        {login: 'stipsan', state: 'CHANGES_REQUESTED', body: '', commitId: HEAD},
      ],
    })
    expect(evaluateMaintainerApproval(changesRequested).kind).toBe('hold')
    expect(evaluateMaintainerApproval(input({unresolvedThreads: 1})).kind).toBe('hold')
  })

  void test('is out of scope for other files, several locales, forks and other bases', () => {
    const outOfScope = [
      input({files: [{path: 'locales/kn-IN/src/studio.ts'}, {path: 'locales/registry.ts'}]}),
      input({
        files: [{path: 'locales/kn-IN/src/studio.ts'}, {path: 'locales/de-DE/src/studio.ts'}],
      }),
      input({files: [{path: 'locales/kn-IN/README.md'}]}),
      input({files: [{path: 'locales/kn-IN/src/studio.ts'}, {path: '.github/workflows/x.yml'}]}),
      input({isFork: true}),
      input({baseRef: 'next'}),
    ]
    for (const pr of outOfScope) {
      expect(evaluateMaintainerApproval(pr).kind).toBe('out-of-scope')
    }
  })

  void test('holds on a changeset for another package or with a bigger bump', () => {
    for (const content of [
      "---\n'@sanity/locale-de-de': patch\n---\n",
      "---\n'@sanity/locale-kn-in': minor\n---\n",
      "---\n'@sanity/locale-kn-in': patch\n'sanity': patch\n---\n",
    ]) {
      const verdict = evaluateMaintainerApproval(
        input({changesets: [{path: '.changeset/auto-translate-kn-in.md', content}]}),
      )
      expect(verdict.kind).toBe('hold')
    }
  })
})
