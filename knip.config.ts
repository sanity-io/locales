import type {KnipConfig} from 'knip'

const config: KnipConfig = {
  workspaces: {
    '.': {
      entry: ['src/cli/*.ts'],
      project: ['src/**/*.ts', 'test/**/*.ts', 'locales/registry.ts'],
      // `sanity`, `@sanity/vision` and their v7 aliases are read from `node_modules` with a
      // filesystem glob (see `src/util/getBaseBundles.ts`), which knip cannot detect as usage
      ignoreDependencies: ['@sanity/vision', 'sanity-v7', 'sanity-vision-v7'],
    },
    'apps/studio': {
      entry: ['locales.ts'],
      project: ['**/*.{ts,tsx}'],
    },
    'locales/*': {
      entry: ['package.config.ts'],
      project: ['src/**/*.ts'],
    },
  },
}

export default config
