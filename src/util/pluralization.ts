import type {BaseResource, Resource} from '../types'

const pluralSuffixes = ['zero', 'one', 'two', 'few', 'many', 'other']
const pluralSuffixRegex = new RegExp(`_(${pluralSuffixes.join('|')})$`)

const enPluralSuffixes = ['zero', 'one', 'other']
const enPluralSuffixRegex = new RegExp(`_(${enPluralSuffixes.join('|')})$`)

/**
 * Checks whether or not the given resource is a pluralizable English resource.
 * Determined by the key ending with suffixes recognized in English pluralization rules,
 * in other words `_zero`, `_one` or `_other` - OR - that the value contains `{{count}}`.
 *
 * While not a fool-proof solution, this should be good enough to cover most cases.
 *
 * @param resource - The resource to check
 * @returns `true` if the resource is pluralizable, `false` otherwise
 * @internal
 */
export function isPluralizableEnglishResource(resource: BaseResource): boolean {
  return enPluralSuffixRegex.test(resource.key) || resource.value.includes('{{count}}')
}

/**
 * Get the plural suffix of a resource key, eg `zero`, `one`, `other`, etc.
 *
 * @param resource - The resource to get the plural suffix of
 * @returns Suffix, or blank string if no pluralization suffix is found
 */
export function getPluralSuffix(resource: BaseResource | Resource | string): string {
  const key = typeof resource === 'string' ? resource : resource.key
  const [, suffix] = key.match(pluralSuffixRegex) || []
  return suffix || ''
}

/**
 * Checks whether the resource key ends with a plural suffix that the locale does not use,
 * eg `_one` for Japanese.
 *
 * Keys without a suffix are never unsupported, even when their value contains `{{count}}`:
 * i18next falls back to them for any count, so every locale needs a translation.
 *
 * @param key - The resource key to check
 * @param cardinalSuffixes - The plural suffixes the locale uses
 * @returns `true` if the key has a suffix the locale does not use, `false` otherwise
 * @internal
 */
export function hasUnsupportedPluralSuffix(key: string, cardinalSuffixes: string[]): boolean {
  const suffix = getPluralSuffix(key)
  return suffix !== '' && !cardinalSuffixes.includes(suffix)
}

/**
 * Gets a "canonical" resource key, which is the key without a plural suffix.
 *
 * This is useful for finding missing keys between languages, where one language
 * may have a plural suffix and the other may not.
 *
 * @param key - The key to get the canonical version of
 * @returns The canonical version of the key
 * @internal
 */
export function getCanonicalResourceKey(key: string): string {
  return key.replace(pluralSuffixRegex, '')
}
