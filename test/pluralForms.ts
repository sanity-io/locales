import {readFile} from 'node:fs/promises'
import {describe, test} from 'node:test'

import {parse} from '@babel/parser'
import {expect} from 'expect'

import {getLocaleRegistry} from '../src/api/registry'
import {getBaseBundles} from '../src/util/getBaseBundles'
import {getNamespacePath} from '../src/util/getLocalesPath'
import {getPluralBaseKeys, getRequiredPluralForms} from '../src/util/pluralization'

/**
 * Reads the keys of a namespace file, including untranslated ones (`undefined` values), which
 * `removeUndefinedLocaleResources` drops when the file is imported.
 */
async function readResourceKeys(filePath: string): Promise<Set<string>> {
  const source = await readFile(filePath, 'utf8').catch((err: NodeJS.ErrnoException) => {
    if (err.code === 'ENOENT') {
      return null
    }
    throw err
  })
  if (source === null) {
    return new Set()
  }

  const ast = parse(source, {sourceType: 'module', plugins: ['typescript']})
  const exported = ast.program.body.find((node) => node.type === 'ExportDefaultDeclaration')
  const call = exported?.declaration
  const resources = call?.type === 'CallExpression' ? call.arguments[0] : undefined
  if (resources?.type !== 'ObjectExpression') {
    throw new Error(`Expected ${filePath} to export removeUndefinedLocaleResources({...})`)
  }

  const keys = new Set<string>()
  for (const prop of resources.properties) {
    if (prop.type !== 'ObjectProperty') {
      continue
    }
    if (prop.key.type === 'StringLiteral') {
      keys.add(prop.key.value)
    } else if (prop.key.type === 'Identifier') {
      keys.add(prop.key.name)
    }
  }
  return keys
}

void describe('plural forms', async () => {
  const [locales, base] = await Promise.all([getLocaleRegistry(), getBaseBundles()])

  for (const locale of locales) {
    await test(`${locale.id} has every plural form the language uses`, async () => {
      const categories = new Intl.PluralRules(locale.id).resolvedOptions().pluralCategories
      expect(locale.cardinalSuffixes.toSorted()).toEqual(categories.toSorted())

      const missing: string[] = []
      for (const {namespace, resources} of base) {
        const keys = await readResourceKeys(await getNamespacePath(locale, namespace))
        // A plural key the file has no key of yet, with or without a suffix, is new in English,
        // and `pnpm reconcile` adds all of its forms at once
        const localeBases = new Set(getPluralBaseKeys(keys))
        const required = getRequiredPluralForms(
          resources.map(({key}) => key),
          locale.cardinalSuffixes,
        )
        for (const [baseKey, forms] of required) {
          if (!localeBases.has(baseKey) && !keys.has(baseKey)) {
            continue
          }
          for (const key of forms) {
            if (!keys.has(key)) {
              missing.push(`${namespace}: ${key}`)
            }
          }
        }
      }

      if (missing.length > 0) {
        throw new Error(
          `${locale.id} is missing ${missing.length} plural form(s) that ${locale.englishName} ` +
            `uses (${categories.join(', ')}). Run \`pnpm reconcile\` to add them:\n` +
            missing.map((key) => `  ${key}`).join('\n'),
        )
      }
    })
  }
})
