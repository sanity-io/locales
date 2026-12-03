import {glob, readFile} from 'node:fs/promises'
import {join as joinPath} from 'node:path'

import {parse} from '@babel/parser'
import traverse from '@babel/traverse'
import type {CallExpression, File, Node} from '@babel/types'

import type {BaseResource, ResourceBundle} from '../types'
import {getRootPath} from './getRootPath'
import {memoizeAsyncFunction} from './memoizeAsyncFunction'

/**
 * Locale packages support more than one Studio major, so the strings of every supported major are
 * extracted: `sanity-v7` and `sanity-vision-v7` are npm aliases of the v7 releases. When majors
 * define the same key, the first package listed here provides its English value.
 */
const DEPENDENCIES = ['sanity', '@sanity/vision', 'sanity-v7', 'sanity-vision-v7']
const LOCALE_DEF_FN_NAME = 'defineLocalesResources'

/**
 * Get officially defined bundles from the Sanity source code.
 * Packages extracted from are defined in `DEPENDENCIES` and must be installed.
 *
 * @note This function is memoized, and does not invalidate
 * @returns An array of bundles
 * @internal
 */

export const getBaseBundles = memoizeAsyncFunction(async function getBaseBundles() {
  const rootPath = await getRootPath()

  const bundles: ResourceBundle[] = []
  for (const dependency of DEPENDENCIES) {
    let fileCount = 0
    for await (const file of glob(`node_modules/${dependency}/lib/**/*.js`, {cwd: rootPath})) {
      fileCount++

      const ast = parse(await readFile(joinPath(rootPath, file), 'utf-8'), {
        sourceFilename: file,
        sourceType: 'module',
      })

      const resourceDefName = getLocaleResourceImportName(ast) || getLocaleResourceDefinerFn(ast)
      if (!resourceDefName) {
        continue
      }

      bundles.push(...extractResources(ast, resourceDefName, file))
    }

    if (fileCount === 0) {
      throw new Error(`No files found for ${dependency} - did you install dependencies?`)
    }
  }

  if (bundles.length === 0) {
    throw new Error('No bundles found - did you install dependencies?')
  }

  return mergeBundlesByNamespace(bundles)
})

function getLocaleResourceImportName(file: File) {
  let importName: string | undefined
  traverse(file, {
    ImportSpecifier(path) {
      const localNameMatches = path.node.local.name === LOCALE_DEF_FN_NAME
      const importedNameMatches =
        path.node.imported.type === 'Identifier' && path.node.imported.name === LOCALE_DEF_FN_NAME

      if (!(localNameMatches || importedNameMatches)) {
        return
      }

      // Guard against string-literal export names that happen to be aliased locally.
      if (localNameMatches && path.node.imported.type !== 'Identifier') {
        return
      }

      importName = path.node.local.name
      path.stop()
    },
  })
  return importName
}

function getLocaleResourceDefinerFn(ast: File) {
  let fnName: string | undefined
  traverse(ast, {
    FunctionDeclaration(path) {
      const [namespaceParam, resourcesParam] = path.node.params
      if (
        path.node.id?.name !== LOCALE_DEF_FN_NAME ||
        path.node.params.length !== 2 ||
        namespaceParam?.type !== 'Identifier' ||
        namespaceParam.name !== 'namespace' ||
        path.node.body.type !== 'BlockStatement'
      ) {
        path.skip()
        return
      }

      if (resourcesParam?.type !== 'Identifier') {
        path.skip()
        return
      }

      const resourcesName = resourcesParam.name
      const retCall = path.node.body.body[0]
      if (
        !retCall ||
        path.node.body.body.length !== 1 ||
        retCall.type !== 'ReturnStatement' ||
        !retCall.argument ||
        retCall.argument.type !== 'Identifier' ||
        retCall.argument.name !== resourcesName
      ) {
        path.skip()
        return
      }

      fnName = path.node.id.name
      path.stop()
    },
  })

  return fnName
}

function extractResources(ast: Node, local: string, fileName: string): Array<ResourceBundle> {
  const nodes: Array<CallExpression> = []
  traverse(ast, {
    CallExpression(path) {
      if (path.node.callee.type !== 'Identifier' || path.node.callee.name !== local) {
        return
      }

      nodes.push(path.node)
    },
  })

  // A file may reference `defineLocalesResources` (e.g. a barrel that re-exports
  // it) without actually calling it. Such files contribute no bundles, so skip
  // them rather than treating it as an error. The caller verifies that at least
  // one bundle was found across all files.
  if (nodes.length === 0) {
    return []
  }

  const bundles: Array<ResourceBundle> = []
  for (const node of nodes) {
    if (node.arguments.length !== 2) {
      throw new Error(`Expected two arguments to ${LOCALE_DEF_FN_NAME} in ${fileName}`)
    }

    const namespaceArg = node.arguments[0]
    if (namespaceArg?.type !== 'StringLiteral') {
      throw new Error(
        `Expected first argument to ${LOCALE_DEF_FN_NAME} to be a string literal in ${fileName}`,
      )
    }

    let resourcesArg = node.arguments[1]

    // Handle `{key: value} as const`
    if (resourcesArg?.type === 'TSAsExpression') {
      resourcesArg = resourcesArg.expression
    }

    if (resourcesArg?.type !== 'ObjectExpression') {
      throw new Error(
        `Expected second argument to ${LOCALE_DEF_FN_NAME} to be an object expression in ${fileName}`,
      )
    }

    const resources: BaseResource[] = resourcesArg.properties.map((prop) => {
      if (prop.type !== 'ObjectProperty') {
        throw new Error(`Found non-object property in ${LOCALE_DEF_FN_NAME} in ${fileName}`)
      }

      if (prop.computed || prop.shorthand) {
        throw new Error(
          `Found computed or shorthand property in ${LOCALE_DEF_FN_NAME} in ${fileName}`,
        )
      }

      let key: string | undefined
      if (prop.key.type === 'StringLiteral') {
        key = prop.key.value
      } else if (prop.key.type === 'Identifier') {
        key = prop.key.name
      }
      if (!key) {
        throw new Error(`Found non-string key in ${LOCALE_DEF_FN_NAME} in ${fileName}`)
      }

      if (prop.value.type !== 'StringLiteral' && prop.value.type !== 'TemplateLiteral') {
        throw new Error(`Found non-string value in ${LOCALE_DEF_FN_NAME} in ${fileName}`)
      }

      if (prop.value.type === 'TemplateLiteral') {
        if (prop.value.expressions.length > 0) {
          throw new Error(
            `Found template literal with expressions in ${LOCALE_DEF_FN_NAME} in ${fileName}`,
          )
        }

        if (prop.value.quasis.length > 1) {
          throw new Error(
            `Found template literal with multiple quasis in ${LOCALE_DEF_FN_NAME} in ${fileName}`,
          )
        }
      }

      const comments = (prop.leadingComments || [])
        .filter((comment) => comment.type === 'CommentBlock')
        .map((comment) => comment.value)
      const value =
        prop.value.type === 'StringLiteral'
          ? prop.value.value
          : prop.value.quasis.map((tplEl) => tplEl.value.cooked).join('')

      return {
        key,
        value,
        comments,
      }
    })

    bundles.push({
      namespace: namespaceArg.value,
      resources: sortResources(resources),
    })
  }

  return bundles
}

function sortResources(resources: BaseResource[]) {
  return resources.toSorted((a, b) => a.key.localeCompare(b.key))
}

/**
 * The same namespace is defined by every supported Studio major, and may (due to
 * code-splitting/chunking) be defined across multiple files of one dependency,
 * eg because a resource file gets duplicated in the build output. Merge such
 * bundles into a single one per namespace, so namespaces aren't reported more
 * than once, and their resources are the union of what's defined across all
 * occurrences.
 */
function mergeBundlesByNamespace(bundles: ResourceBundle[]): ResourceBundle[] {
  const byNamespace = new Map<string, Map<string, BaseResource>>()

  for (const bundle of bundles) {
    const resources = byNamespace.get(bundle.namespace) ?? new Map<string, BaseResource>()
    for (const resource of bundle.resources) {
      if (!resources.has(resource.key)) {
        resources.set(resource.key, resource)
      }
    }
    byNamespace.set(bundle.namespace, resources)
  }

  return Array.from(byNamespace.entries()).map(([namespace, resources]) => ({
    namespace,
    resources: sortResources(Array.from(resources.values())),
  }))
}
