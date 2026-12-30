import {mkdtemp, rm, writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {after, before, describe, mock, test} from 'node:test'

import {expect} from 'expect'

import {
  applyReviewFeedbackText,
  loadLocaleGuidelines,
  translateText,
} from '../src/api/autoTranslate'

const schemaFailure = {stopReason: 'schema_enforcement_failed', input: {translations: []}}
const completeInput = {translations: [{key: 'greeting', value: 'Hei'}]}

// The API client is memoized and keeps the first `fetch` it sees, so every test shares one mock
let requests: unknown[] = []
let queue: MockResponse[] = []

void describe('translation requests', () => {
  const originalApiKey = process.env['ANTHROPIC_API_KEY']

  before(() => {
    process.env['ANTHROPIC_API_KEY'] = 'test-key'
    mock.method(globalThis, 'fetch', respondFromQueue)
  })

  after(() => {
    mock.restoreAll()
    if (originalApiKey === undefined) {
      delete process.env['ANTHROPIC_API_KEY']
    } else {
      process.env['ANTHROPIC_API_KEY'] = originalApiKey
    }
  })

  void test('sends a request Sonnet 5.6 accepts and reads past thinking blocks', async () => {
    mockResponses([{stopReason: 'tool_use', input: completeInput}])

    expect(await translateText('template', 'Norwegian')).toEqual({greeting: 'Hei'})
    expect(requests).toHaveLength(1)
    expect(requests[0]).toMatchObject({
      model: 'claude-sonnet-5-6',
      output_config: {effort: 'low'},
      tool_choice: {type: 'auto'},
      tools: [{name: 'submit_translations', strict: true}],
    })
    for (const rejected of ['thinking', 'temperature', 'top_p', 'top_k']) {
      expect(requests[0]).not.toHaveProperty(rejected)
    }
  })

  void test('treats a schema failure as an empty batch the caller can retry or skip', async () => {
    mockResponses([schemaFailure])

    expect(await translateText('template', 'Norwegian')).toEqual({})
    expect(requests).toHaveLength(1)
  })

  void test('retries review feedback that failed the schema', async () => {
    mockResponses([schemaFailure, {stopReason: 'tool_use', input: completeInput}])

    expect(await applyReviewFeedbackText('feedback', 'Norwegian')).toEqual({greeting: 'Hei'})
    expect(requests).toHaveLength(2)
  })

  void test('fails review feedback after repeated schema failures', async () => {
    mockResponses([schemaFailure, schemaFailure, schemaFailure, schemaFailure])

    await expect(applyReviewFeedbackText('feedback', 'Norwegian')).rejects.toThrow(
      'schema_enforcement_failed',
    )
    expect(requests).toHaveLength(3)
  })

  void test('rejects a truncated tool call without retrying', async () => {
    mockResponses([{stopReason: 'max_tokens', input: completeInput}])

    await expect(translateText('template', 'Norwegian')).rejects.toThrow('max_tokens')
    expect(requests).toHaveLength(1)
  })

  void test('includes per-locale guidelines in new translation prompts when present and omits when absent', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'locale-guidelines-'))
    try {
      const missingGuidelines = await loadLocaleGuidelines(dir)
      expect(missingGuidelines).toBeUndefined()

      mockResponses([{stopReason: 'tool_use', input: completeInput}])
      await translateText('template', 'Chinese (Simplified)', [], missingGuidelines)
      expect((requests[0] as {system: string}).system).not.toContain(
        'Locale-specific translation guidelines',
      )

      const guidelinesText = '## Glossary\n\n- Variant → 变体\n'
      await writeFile(join(dir, 'TRANSLATION_GUIDELINES.md'), guidelinesText, 'utf8')
      const loaded = await loadLocaleGuidelines(dir)
      expect(loaded).toBe(guidelinesText.trim())

      mockResponses([{stopReason: 'tool_use', input: completeInput}])
      await translateText('template', 'Chinese (Simplified)', [], loaded)
      const system = (requests[0] as {system: string}).system
      expect(system).toContain('Locale-specific translation guidelines')
      expect(system).toContain('Variant → 变体')
    } finally {
      await rm(dir, {recursive: true, force: true})
    }
  })

  void test('includes per-locale guidelines in review feedback prompts when present and omits when absent', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'locale-guidelines-review-'))
    try {
      const missingGuidelines = await loadLocaleGuidelines(dir)
      expect(missingGuidelines).toBeUndefined()

      mockResponses([{stopReason: 'tool_use', input: completeInput}])
      await applyReviewFeedbackText('feedback', 'Chinese (Simplified)', missingGuidelines)
      expect((requests[0] as {system: string}).system).not.toContain(
        'Locale-specific translation guidelines',
      )

      const guidelinesText = '## Style\n\n- Use full-width Chinese punctuation.\n'
      await writeFile(join(dir, 'TRANSLATION_GUIDELINES.md'), guidelinesText, 'utf8')
      const loaded = await loadLocaleGuidelines(dir)

      mockResponses([{stopReason: 'tool_use', input: completeInput}])
      await applyReviewFeedbackText('feedback', 'Chinese (Simplified)', loaded)
      const system = (requests[0] as {system: string}).system
      expect(system).toContain('Locale-specific translation guidelines')
      expect(system).toContain('Use full-width Chinese punctuation.')
    } finally {
      await rm(dir, {recursive: true, force: true})
    }
  })
})

interface MockResponse {
  stopReason: string
  input: unknown
}

function mockResponses(responses: MockResponse[]): void {
  requests = []
  queue = [...responses]
}

async function respondFromQueue(_url: unknown, init?: RequestInit): Promise<Response> {
  if (typeof init?.body !== 'string') {
    throw new TypeError('Expected a JSON request body')
  }
  requests.push(JSON.parse(init.body))
  const response = queue.shift()
  if (!response) {
    throw new Error('Unexpected request')
  }
  return Response.json({
    id: 'msg_test',
    type: 'message',
    role: 'assistant',
    model: 'claude-sonnet-5-6',
    content: [
      {type: 'thinking', thinking: '', signature: 'signature'},
      {type: 'tool_use', id: 'toolu_test', name: 'submit_translations', input: response.input},
    ],
    stop_reason: response.stopReason,
    stop_sequence: null,
    usage: {input_tokens: 1, output_tokens: 1},
  })
}
