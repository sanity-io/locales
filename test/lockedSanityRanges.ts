import {execFileSync} from 'node:child_process'
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {describe, test} from 'node:test'

import {expect} from 'expect'
import {loadAll} from 'js-yaml'

import {getRootPath} from '../src/util/getRootPath'

/**
 * Only the lockfile may pin the timestamped `7.0.0-next-major` build. Bots and Renovate must not
 * change these ranges in a pull request whose only delta is `pnpm-workspace.yaml` and the lockfile,
 * because that is where accidents slip through.
 */
const LOCKED_RANGE = '^7.0.0-0'
const LOCKED_PACKAGES = ['sanity', '@sanity/vision'] as const

// Workspace manifests reference the catalogs, which the overrides above replace when pnpm resolves
const MANIFEST_SPECIFIERS = {
  dependencies: 'catalog:',
  devDependencies: 'catalog:',
  optionalDependencies: 'catalog:',
  peerDependencies: 'catalog:peer',
} as const

const LOCKED_MESSAGE =
  'The `sanity` and `@sanity/vision` ranges are locked at `^7.0.0-0`, and only Cody can change them. ' +
  'Only pnpm-lock.yaml may pin the timestamped `7.0.0-next-major` build: the overrides in pnpm-workspace.yaml ' +
  'and the specifier pnpm records for every importer stay `^7.0.0-0`, and workspace package.json files only ' +
  'reference the catalog.'

const OVERRIDE_ANCHOR = '\n  sanity: ^7.0.0-0\n'
const lockedOverrides = Object.fromEntries(LOCKED_PACKAGES.map((name) => [name, LOCKED_RANGE]))

void describe('locked sanity ranges', async () => {
  const rootPath = await getRootPath()

  await test('pnpm-workspace.yaml overrides are locked', () => {
    expectLocked(pickLocked(readOverrides(rootPath)), lockedOverrides)
  })

  await test('workspace package.json files only reference the catalog', () => {
    for (const {path} of listWorkspacePackages(rootPath)) {
      const manifest: unknown = JSON.parse(readFileSync(join(path, 'package.json'), 'utf8'))
      for (const [depType, expected] of Object.entries(MANIFEST_SPECIFIERS)) {
        const deps = getRecord(manifest, depType)
        for (const name of LOCKED_PACKAGES) {
          if (name in deps) {
            expectLocked(
              {path, depType, name, specifier: deps[name]},
              {
                path,
                depType,
                name,
                specifier: expected,
              },
            )
          }
        }
      }
    }
  })

  await test('pnpm-lock.yaml overrides and importer specifiers are locked', () => {
    const lockfile = readLockfile(rootPath)
    expectLocked(pickLocked(getRecord(lockfile, 'overrides')), lockedOverrides)

    const importers = getRecord(lockfile, 'importers')
    let checked = 0
    for (const [importer, entry] of Object.entries(importers)) {
      for (const depType of Object.keys(MANIFEST_SPECIFIERS)) {
        const deps = getRecord(entry, depType)
        for (const name of LOCKED_PACKAGES) {
          if (name in deps) {
            checked++
            const specifier = getRecord(deps, name)['specifier']
            expectLocked(
              {importer, depType, name, specifier},
              {
                importer,
                depType,
                name,
                specifier: LOCKED_RANGE,
              },
            )
          }
        }
      }
    }
    expect(checked).toBeGreaterThan(0)
  })

  await test('a changed override fails the lock, whatever its quoting', () => {
    expect(readFileSync(join(rootPath, 'pnpm-workspace.yaml'), 'utf8')).toContain(OVERRIDE_ANCHOR)

    for (const changed of [
      '  sanity: ^7.0.0-next-major.20261203175628',
      "  sanity: '^7.0.0-next-major.20261203175628'",
      '  "sanity": "^7.0.0-next-major.20261203175628"',
      '  sanity: 7.0.0-next-major.20261203175628',
    ]) {
      const overrides = readWorkspaceCopy(rootPath, (source) =>
        source.replace(OVERRIDE_ANCHOR, `\n${changed}\n`),
      )
      expect(() => expectLocked(pickLocked(overrides), lockedOverrides)).toThrow(LOCKED_MESSAGE)
    }
  })

  await test('CRLF line endings read the same overrides', () => {
    expect(readWorkspaceCopy(rootPath, (source) => source.replace(/\n/g, '\r\n'))).toEqual(
      readOverrides(rootPath),
    )
  })
})

/**
 * Reads the overrides with pnpm's own workspace parser, so every entry pnpm would apply is seen,
 * whatever its quoting, indentation or line endings. A file pnpm cannot parse makes this throw,
 * which fails the lock.
 */
function readOverrides(dir: string): Record<string, unknown> {
  return getRecord(JSON.parse(pnpm(dir, ['config', 'get', 'overrides', '--json'])), '')
}

function readWorkspaceCopy(
  rootPath: string,
  mutate: (source: string) => string,
): Record<string, unknown> {
  const dir = mkdtempSync(join(tmpdir(), 'locked-sanity-ranges-'))
  try {
    const source = readFileSync(join(rootPath, 'pnpm-workspace.yaml'), 'utf8')
    writeFileSync(join(dir, 'pnpm-workspace.yaml'), mutate(source))
    return readOverrides(dir)
  } finally {
    rmSync(dir, {recursive: true, force: true})
  }
}

/**
 * Lists the workspace packages the way pnpm discovers them, so a new package is checked too
 */
function listWorkspacePackages(rootPath: string): {path: string}[] {
  const packages: unknown = JSON.parse(pnpm(rootPath, ['ls', '-r', '--depth', '-1', '--json']))
  if (!Array.isArray(packages) || packages.length === 0) {
    throw new Error('pnpm did not list any workspace packages')
  }
  return packages.map((pkg) => ({path: String(getRecord(pkg, '')['path'])}))
}

/**
 * The lockfile may hold more than one YAML document, the dependency graph is the one with importers
 */
function readLockfile(rootPath: string): Record<string, unknown> {
  const documents = loadAll(readFileSync(join(rootPath, 'pnpm-lock.yaml'), 'utf8'))
  const lockfile = documents.find((doc) => 'importers' in getRecord(doc, ''))
  if (!lockfile) {
    throw new Error('pnpm-lock.yaml has no importers')
  }
  return getRecord(lockfile, '')
}

/**
 * Fails with the locked message ahead of `expect`'s diff, so the failure says who may change the ranges
 */
function expectLocked(actual: unknown, expected: unknown): void {
  try {
    expect(actual).toEqual(expected)
  } catch (err) {
    throw new Error(`${LOCKED_MESSAGE}\n\n${err instanceof Error ? err.message : String(err)}`, {
      cause: err,
    })
  }
}

function pnpm(dir: string, args: string[]): string {
  return execFileSync('pnpm', ['-C', dir, '--config.verify-deps-before-run=false', ...args], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  })
}

function pickLocked(record: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(LOCKED_PACKAGES.map((name) => [name, record[name]]))
}

/**
 * Returns `value[key]` (or `value` itself when `key` is empty) if it is a plain object, otherwise
 * an empty object
 */
function getRecord(value: unknown, key: string): Record<string, unknown> {
  const target = key === '' ? value : isPlainObject(value) ? value[key] : undefined
  return isPlainObject(target) ? target : {}
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
