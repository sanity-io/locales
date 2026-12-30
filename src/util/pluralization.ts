import type {BaseResource, Resource} from '../types'

const pluralSuffixes = ['zero', 'one', 'two', 'few', 'many', 'other'] as const
const pluralSuffixRegex = new RegExp(`_(${pluralSuffixes.join('|')})$`)

/**
 * Checks whether or not the given resource is pluralizable.
 * Determined by the key ending with a plural suffix, eg `_zero`, `_one` or `_other` - OR - that
 * the value contains `{{count}}`.
 *
 * While not a fool-proof solution, this should be good enough to cover most cases.
 *
 * @param resource - The resource to check
 * @returns `true` if the resource is pluralizable, `false` otherwise
 * @internal
 */
export function isPluralizableEnglishResource(resource: BaseResource): boolean {
  return pluralSuffixRegex.test(resource.key) || resource.value.includes('{{count}}')
}

/**
 * Get the plural suffix of a resource key, eg `zero`, `one`, `other`, etc.
 *
 * @param resource - The resource to get the plural suffix of
 * @returns Suffix, or blank string if no pluralization suffix is found
 */
function getPluralSuffix(resource: BaseResource | Resource | string): string {
  const key = typeof resource === 'string' ? resource : resource.key
  const [, suffix] = key.match(pluralSuffixRegex) || []
  return suffix || ''
}

/**
 * Get the CLDR plural categories a locale uses for cardinal numbers, eg `one`, `few`, `many` and
 * `other` for Polish. i18next picks the plural suffix of a key with `Intl.PluralRules`, so every
 * plural key needs one form per category.
 *
 * Some categories are only used for fractions (eg `other` in Polish) or for millions (eg `many` in
 * French), so they can not be found by sampling small integers.
 *
 * @param localeId - The locale to get the plural categories for
 * @returns The plural categories, in CLDR order (`zero`, `one`, `two`, `few`, `many`, `other`)
 * @internal
 */
export function getCardinalPluralCategories(localeId: string): string[] {
  const {pluralCategories} = new Intl.PluralRules(localeId).resolvedOptions()
  return pluralSuffixes.filter((suffix) => pluralCategories.includes(suffix))
}

const englishCardinalSuffixes = getCardinalPluralCategories('en-US')

/**
 * Checks whether the resource key ends with a plural suffix that the locale does not use,
 * eg `_one` for Japanese.
 *
 * Keys without a suffix are never unsupported, even when their value contains `{{count}}`:
 * i18next falls back to them for any count, so every locale needs a translation.
 *
 * `_zero` is never unsupported either: i18next looks it up for a count of 0 in every locale.
 *
 * @param key - The resource key to check
 * @param cardinalSuffixes - The plural suffixes the locale uses
 * @returns `true` if the key has a suffix the locale does not use, `false` otherwise
 * @internal
 */
export function hasUnsupportedPluralSuffix(key: string, cardinalSuffixes: string[]): boolean {
  const suffix = getPluralSuffix(key)
  return suffix !== '' && suffix !== 'zero' && !cardinalSuffixes.includes(suffix)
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

/**
 * Get the keys that have plural forms, eg `items` when `items_one` and `items_other` exist.
 * Context suffixes stay part of the key, eg `items_named` for `items_named_one`.
 *
 * @param keys - The resource keys to look through
 * @returns The keys without their plural suffix, in the order they first appear
 * @internal
 */
export function getPluralBaseKeys(keys: Iterable<string>): string[] {
  const bases = new Set<string>()
  for (const key of keys) {
    if (getPluralSuffix(key) !== '') {
      bases.add(getCanonicalResourceKey(key))
    }
  }
  return Array.from(bases)
}

/**
 * Get the plural form keys a locale needs, for every plural key in English: one per plural
 * category the locale uses, eg `items_one`, `items_few`, `items_many` and `items_other` for Polish.
 *
 * English sometimes leaves out one of its own forms and lets i18next fall back to the key without
 * a suffix, eg `items` and `items_one` without `items_other`. The locale falls back to its
 * translation of that key the same way, so it does not need that form either.
 *
 * `_zero` is used for a count of 0 in every locale, so it is part of the result when English
 * defines it. These are the only plural forms a locale uses: any other is dead weight in the bundle.
 *
 * @param englishKeys - The English resource keys of a namespace
 * @param cardinalSuffixes - The plural suffixes the locale uses
 * @returns The plural form keys the locale uses, by key without plural suffix
 * @internal
 */
export function getRequiredPluralForms(
  englishKeys: Iterable<string>,
  cardinalSuffixes: string[],
): Map<string, string[]> {
  const keys = new Set(englishKeys)
  const required = new Map<string, string[]>()
  for (const base of getPluralBaseKeys(keys)) {
    const suffixes = cardinalSuffixes.filter(
      (suffix) =>
        keys.has(`${base}_${suffix}`) ||
        !keys.has(base) ||
        !englishCardinalSuffixes.includes(suffix),
    )
    if (keys.has(`${base}_zero`) && !suffixes.includes('zero')) {
      suffixes.push('zero')
    }
    required.set(
      base,
      suffixes.map((suffix) => `${base}_${suffix}`),
    )
  }
  return required
}

/**
 * Get the plural form keys that a locale has, but does not use. They are never looked up by
 * i18next, so they only add to the bundle size.
 *
 * Keys of plural keys that English no longer has are not reported, reconcile removes those.
 *
 * @param localeKeys - The resource keys of the locale's namespace file
 * @param required - The plural forms the locale uses, from `getRequiredPluralForms`
 * @returns The keys that should not be there
 * @internal
 */
export function getUnusedPluralForms(
  localeKeys: Iterable<string>,
  required: Map<string, string[]>,
): string[] {
  const unused: string[] = []
  for (const key of localeKeys) {
    const forms =
      getPluralSuffix(key) === '' ? undefined : required.get(getCanonicalResourceKey(key))
    if (forms && !forms.includes(key)) {
      unused.push(key)
    }
  }
  return unused
}

/**
 * Adds the plural forms a locale needs that English does not define, eg `_few` and `_many` for
 * Polish, to the given English resources. Without them, i18next would show the locale's `_other`
 * form (or English) for those counts.
 *
 * An added form gets the English text i18next would show for it: the English form with the same
 * suffix, or the English plural for categories English does not have.
 *
 * @param resources - The English resources of a namespace, sorted by key
 * @param cardinalSuffixes - The plural suffixes the locale uses
 * @returns The English resources plus the added plural forms, sorted by key
 * @internal
 */
export function addLocalePluralForms(
  resources: BaseResource[],
  cardinalSuffixes: string[],
): BaseResource[] {
  const byKey = new Map(resources.map((resource) => [resource.key, resource]))
  const added: BaseResource[] = []

  for (const [base, forms] of getRequiredPluralForms(byKey.keys(), cardinalSuffixes)) {
    for (const key of forms) {
      if (byKey.has(key)) {
        continue
      }

      const english = getEnglishPluralForm(byKey, base, getPluralSuffix(key))
      added.push({key, value: english.value, comments: english.comments})
    }
  }

  if (added.length === 0) {
    return resources
  }

  return [...resources, ...added].toSorted((a, b) => a.key.localeCompare(b.key))
}

/**
 * Leaves out the plural forms a locale does not use, eg `_one` for Korean. English puts the
 * comment of a plural group on whichever form comes first, usually `_one`, so the form the locale
 * keeps would end up without one. The comments of the left out forms move to the first form of
 * the same key that the locale keeps, merged without duplicates. That is a plural form if the
 * locale keeps any, otherwise the key without a suffix.
 *
 * A kept form that has comments of its own keeps just those: the comment of a left out form is
 * usually written for that form (eg "a single location"), and would contradict the kept one.
 *
 * @param resources - The resources of a namespace, sorted by key
 * @param cardinalSuffixes - The plural suffixes the locale uses
 * @returns The resources the locale uses, sorted by key
 * @internal
 */
export function dropUnusedPluralForms<T extends BaseResource>(
  resources: T[],
  cardinalSuffixes: string[],
): T[] {
  const kept = resources.filter(
    (resource) => !hasUnsupportedPluralSuffix(resource.key, cardinalSuffixes),
  )
  if (kept.length === resources.length) {
    return resources
  }

  const carried = new Map<string, string[]>()
  for (const resource of resources) {
    if (!hasUnsupportedPluralSuffix(resource.key, cardinalSuffixes) || !resource.comments?.length) {
      continue
    }
    const base = getCanonicalResourceKey(resource.key)
    carried.set(base, [...(carried.get(base) ?? []), ...resource.comments])
  }

  const heirs = new Map<string, T>()
  for (const resource of kept) {
    const base = getCanonicalResourceKey(resource.key)
    const heir = heirs.get(base)
    if (
      carried.has(base) &&
      (!heir || (getPluralSuffix(heir) === '' && getPluralSuffix(resource) !== ''))
    ) {
      heirs.set(base, resource)
    }
  }

  return kept.map((resource) => {
    const base = getCanonicalResourceKey(resource.key)
    if (heirs.get(base) !== resource) {
      return resource
    }

    if (resource.comments?.length) {
      return resource
    }

    const comments: string[] = []
    const seen = new Set<string>()
    for (const comment of carried.get(base) ?? []) {
      if (!seen.has(normalizeComment(comment))) {
        seen.add(normalizeComment(comment))
        comments.push(comment)
      }
    }
    return Object.assign({}, resource, {comments})
  })
}

function normalizeComment(comment: string): string {
  return comment.replace(/\s+/g, ' ').trim()
}

/**
 * Get the English resource i18next would use for the given plural suffix: `_one` tries the key
 * without a suffix before `_other`, every other count tries `_other` first.
 */
function getEnglishPluralForm(
  byKey: Map<string, BaseResource>,
  base: string,
  suffix: string,
): BaseResource {
  const candidates =
    suffix === 'one'
      ? [`${base}_one`, base, `${base}_other`, `${base}_zero`]
      : [`${base}_${suffix}`, `${base}_other`, base, `${base}_one`, `${base}_zero`]

  for (const candidate of candidates) {
    const resource = byKey.get(candidate)
    if (resource) {
      return resource
    }
  }

  throw new Error(`No English plural form found for ${base}`)
}

/**
 * Describes which counts select the plural form of a key in the given locale, eg
 * `Plural form "few", used when count is 2, 3, 4, 22` for `items_few` in Polish.
 *
 * @param key - The resource key
 * @param localeId - The locale the key is translated to
 * @returns The description, or blank string if the key has no plural suffix
 * @internal
 */
export function describePluralForm(key: string, localeId: string): string {
  const suffix = getPluralSuffix(key)
  if (suffix === '') {
    return ''
  }

  const rules = new Intl.PluralRules(localeId)
  // i18next looks up `_zero` for a count of 0 in every locale, on top of the CLDR rules
  const examples = suffix === 'zero' ? [0] : []
  const candidates = [...Array.from({length: 1001}, (_, i) => i), 1_000_000, 0.5, 1.5, 2.5]
  for (const count of candidates) {
    if (examples.length >= 4) {
      break
    }
    if (!examples.includes(count) && rules.select(count) === suffix) {
      examples.push(count)
    }
  }

  if (examples.length === 0) {
    return ''
  }

  return `Plural form "${suffix}", used when count is ${examples.join(', ')}`
}
