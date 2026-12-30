import {describe, test} from 'node:test'

import {expect} from 'expect'

import {templateMissingResources} from '../src/api/autoTranslate'
import type {Resource} from '../src/types'

function resource(key: string, baseValue: string, comments: string[]): Resource {
  return {key, value: null, baseValue, canonicalKey: key, isPluralizable: false, comments}
}

void describe('templateMissingResources', () => {
  void test('keeps multi-line JSDoc comments on a single comment line', () => {
    const resources = {
      'section.other': resource('section.other', 'Other releases', [
        '*\n\t* Section header listing the releases the document has no version in\n\t* @deprecated no longer in use\n\t',
      ]),
      'location.title': resource('location.title', 'Error location', [
        '* Title for the section naming the workspace ',
      ]),
    }

    const tpl = templateMissingResources(resources, [
      {key: 'section.other', pluralizable: false},
      {key: 'location.title', pluralizable: false},
    ])

    expect(tpl).toBe(
      [
        '// English base translation',
        'const i18nextKeys = {',
        '  // Section header listing the releases the document has no version in @deprecated no longer in use',
        '  "section.other": "Other releases",',
        '  // Title for the section naming the workspace',
        '  "location.title": "Error location",',
        '};',
        '',
      ].join('\n'),
    )
  })

  void test('says which counts use each plural form in the target locale', () => {
    const resources = {
      items_few: resource('items_few', '{{count}} items', ['* Number of items ']),
      items_one: resource('items_one', '{{count}} item', []),
    }

    const tpl = templateMissingResources(
      resources,
      [
        {key: 'items_few', pluralizable: true},
        {key: 'items_one', pluralizable: true},
      ],
      'pl-PL',
    )

    expect(tpl).toBe(
      [
        '// English base translation',
        'const i18nextKeys = {',
        '  // Number of items',
        '  // Plural form "few", used when count is 2, 3, 4, 22',
        '  "items_few": "{{count}} items",',
        '  // ',
        '  // Plural form "one", used when count is 1',
        '  "items_one": "{{count}} item",',
        '};',
        '',
      ].join('\n'),
    )
  })
})
