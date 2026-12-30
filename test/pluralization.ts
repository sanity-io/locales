import {describe, test} from 'node:test'

import {expect} from 'expect'

import type {BaseResource} from '../src/types'
import {
  addLocalePluralForms,
  describePluralForm,
  dropUnusedPluralForms,
  getCardinalPluralCategories,
  getRequiredPluralForms,
  getUnusedPluralForms,
  hasUnsupportedPluralSuffix,
} from '../src/util/pluralization'

void describe('hasUnsupportedPluralSuffix', () => {
  void test('skips plural forms the locale does not use', () => {
    expect(hasUnsupportedPluralSuffix('items_one', ['other'])).toBe(true)
  })

  void test('keeps plural forms the locale uses', () => {
    expect(hasUnsupportedPluralSuffix('items_other', ['other'])).toBe(false)
  })

  void test('keeps `_zero`, which i18next looks up for a count of 0 in every locale', () => {
    expect(hasUnsupportedPluralSuffix('items_zero', ['other'])).toBe(false)
  })

  void test('keeps keys without a plural suffix, which every locale has to translate', () => {
    expect(hasUnsupportedPluralSuffix('relative-time.compact.hours-ago', ['one', 'other'])).toBe(
      false,
    )
    // `.other` is part of the key here, not a plural suffix
    expect(hasUnsupportedPluralSuffix('presence.tooltip.other', ['one', 'other'])).toBe(false)
  })
})

void describe('getCardinalPluralCategories', () => {
  void test('includes categories only used for fractions or millions', () => {
    expect(getCardinalPluralCategories('pl-PL')).toEqual(['one', 'few', 'many', 'other'])
    expect(getCardinalPluralCategories('fr-FR')).toEqual(['one', 'many', 'other'])
    expect(getCardinalPluralCategories('ja-JP')).toEqual(['other'])
  })
})

void describe('getRequiredPluralForms', () => {
  void test('requires every plural category of the locale, keeping context suffixes', () => {
    const required = getRequiredPluralForms(
      ['items_named_one', 'items_named_other', 'items_named_zero', 'title'],
      ['one', 'few', 'many', 'other'],
    )
    expect(Object.fromEntries(required)).toEqual({
      items_named: [
        'items_named_one',
        'items_named_few',
        'items_named_many',
        'items_named_other',
        'items_named_zero',
      ],
    })
  })

  void test('keeps the `_zero` form English defines, which every locale uses for a count of 0', () => {
    const required = getRequiredPluralForms(['items_zero', 'items_one', 'items_other'], ['other'])
    expect(required.get('items')).toEqual(['items_other', 'items_zero'])
  })

  void test('lets the key without a suffix stand in for the English forms it stands in for', () => {
    const required = getRequiredPluralForms(['limit', 'limit_other'], ['one', 'few', 'other'])
    expect(required.get('limit')).toEqual(['limit_few', 'limit_other'])
  })
})

void describe('getUnusedPluralForms', () => {
  const required = getRequiredPluralForms(
    ['items_zero', 'items_one', 'items_other', 'title'],
    ['other'],
  )

  void test('reports plural forms the locale does not use', () => {
    expect(getUnusedPluralForms(['items_one', 'items_other', 'items_few'], required)).toEqual([
      'items_one',
      'items_few',
    ])
  })

  void test('keeps the forms the locale uses, `_zero` included', () => {
    expect(getUnusedPluralForms(['items_zero', 'items_other', 'title'], required)).toEqual([])
  })

  void test('ignores plural keys English no longer has', () => {
    expect(getUnusedPluralForms(['removed_one'], required)).toEqual([])
  })
})

void describe('addLocalePluralForms', () => {
  const english: BaseResource[] = [
    {key: 'items_one', value: '{{count}} item', comments: ['singular']},
    {key: 'items_other', value: '{{count}} items', comments: ['plural']},
    {key: 'limit', value: 'Limited to {{count}} release', comments: []},
    {key: 'limit_other', value: 'Limited to {{count}} releases', comments: []},
    {key: 'title', value: 'Title', comments: []},
  ]

  void test('adds the forms English does not define, using the English text i18next would show', () => {
    expect(addLocalePluralForms(english, ['one', 'few', 'many', 'other'])).toEqual([
      {key: 'items_few', value: '{{count}} items', comments: ['plural']},
      {key: 'items_many', value: '{{count}} items', comments: ['plural']},
      english[0],
      english[1],
      english[2],
      {key: 'limit_few', value: 'Limited to {{count}} releases', comments: []},
      {key: 'limit_many', value: 'Limited to {{count}} releases', comments: []},
      english[3],
      english[4],
    ])
  })

  void test('adds nothing when the locale uses the same forms as English', () => {
    expect(addLocalePluralForms(english, ['one', 'other'])).toBe(english)
    expect(addLocalePluralForms(english, ['other'])).toBe(english)
  })
})

void describe('describePluralForm', () => {
  void test('gives example counts for the plural form in the locale', () => {
    expect(describePluralForm('items_few', 'pl-PL')).toBe(
      'Plural form "few", used when count is 2, 3, 4, 22',
    )
    expect(describePluralForm('items_other', 'pl-PL')).toBe(
      'Plural form "other", used when count is 0.5, 1.5, 2.5',
    )
    expect(describePluralForm('items_many', 'fr-FR')).toBe(
      'Plural form "many", used when count is 1000000',
    )
    expect(describePluralForm('items_zero', 'de-DE')).toBe(
      'Plural form "zero", used when count is 0',
    )
  })

  void test('describes nothing for keys without a plural suffix', () => {
    expect(describePluralForm('presence.tooltip.other', 'pl-PL')).toBe('')
  })
})

void describe('dropUnusedPluralForms', () => {
  const english: BaseResource[] = [
    {key: 'items_one', value: '{{count}} item', comments: ['* Group comment ']},
    {key: 'items_other', value: '{{count}} items', comments: []},
    {key: 'items_zero', value: 'No items', comments: ['* Zero comment ']},
    {key: 'title', value: 'Title', comments: ['* Title comment ']},
  ]

  void test('moves the comments of a left out form to the first form the locale keeps', () => {
    expect(dropUnusedPluralForms(english, ['other'])).toEqual([
      {key: 'items_other', value: '{{count}} items', comments: ['* Group comment ']},
      english[2],
      english[3],
    ])
  })

  void test('keeps only the comments of a kept form that has some, they would contradict', () => {
    const resources: BaseResource[] = [
      {key: 'where_one', value: 'single', comments: ['* Used in a single location ']},
      {key: 'where_other', value: 'multiple', comments: ['* Used in multiple locations ']},
    ]
    expect(dropUnusedPluralForms(resources, ['other'])).toEqual([resources[1]])
  })

  void test('merges the comments of several left out forms without duplicates', () => {
    const resources: BaseResource[] = [
      {key: 'items_one', value: 'one', comments: ['*  Group   comment', '* One comment']},
      {key: 'items_other', value: 'other', comments: []},
      {key: 'items_two', value: 'two', comments: ['* Group comment ', '* Two comment']},
    ]
    expect(dropUnusedPluralForms(resources, ['other'])).toEqual([
      {
        key: 'items_other',
        value: 'other',
        comments: ['*  Group   comment', '* One comment', '* Two comment'],
      },
    ])
  })

  void test('falls back to the key without a suffix when the locale keeps no plural form', () => {
    const resources: BaseResource[] = [
      {key: 'revert', value: 'Revert?', comments: []},
      {key: 'revert_one', value: 'Revert?', comments: ['* Group change ']},
      {key: 'field', value: 'Revert?', comments: ['* Field change ']},
      {key: 'field_one', value: 'Revert?', comments: ['* Group change ']},
    ]
    expect(dropUnusedPluralForms(resources, ['other'])).toEqual([
      {key: 'revert', value: 'Revert?', comments: ['* Group change ']},
      resources[2],
    ])
  })

  void test('does not touch the English resources', () => {
    const before = structuredClone(english)
    dropUnusedPluralForms(english, ['other'])
    expect(english).toEqual(before)
    expect(dropUnusedPluralForms(english, ['one', 'other', 'zero'])).toBe(english)
  })
})
