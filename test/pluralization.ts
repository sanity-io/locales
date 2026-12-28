import {describe, test} from 'node:test'

import {expect} from 'expect'

import {hasUnsupportedPluralSuffix} from '../src/util/pluralization'

void describe('hasUnsupportedPluralSuffix', () => {
  void test('skips plural forms the locale does not use', () => {
    expect(hasUnsupportedPluralSuffix('items_one', ['other'])).toBe(true)
  })

  void test('keeps plural forms the locale uses', () => {
    expect(hasUnsupportedPluralSuffix('items_other', ['other'])).toBe(false)
  })

  void test('keeps keys without a plural suffix, which every locale has to translate', () => {
    expect(hasUnsupportedPluralSuffix('relative-time.compact.hours-ago', ['one', 'other'])).toBe(
      false,
    )
    // `.other` is part of the key here, not a plural suffix
    expect(hasUnsupportedPluralSuffix('presence.tooltip.other', ['one', 'other'])).toBe(false)
  })
})
