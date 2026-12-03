import {definePlugin} from 'sanity'
import {defineLocale, type LocaleDefinition} from 'sanity/i18n'

const locale = defineLocale({
  id: 'pt-BR',
  title: 'Português (Brasil)',
  bundles: [
    {
      namespace: 'canvas',
      resources: () => import('./canvas'),
    },

    {
      namespace: 'comments',
      resources: () => import('./comments'),
    },

    {
      namespace: 'copy-paste',
      resources: () => import('./copy-paste'),
    },

    {
      namespace: 'feedback',
      resources: () => import('./feedback'),
    },

    {
      namespace: 'media-library',
      resources: () => import('./media-library'),
    },

    {
      namespace: 'presentation',
      resources: () => import('./presentation'),
    },

    {
      namespace: 'releases',
      resources: () => import('./releases'),
    },

    {
      namespace: 'singleDocRelease',
      resources: () => import('./singleDocRelease'),
    },

    {
      namespace: 'structure',
      resources: () => import('./structure'),
    },

    {
      namespace: 'studio',
      resources: () => import('./studio'),
    },

    {
      namespace: 'tasks',
      resources: () => import('./tasks'),
    },

    {
      namespace: 'validation',
      resources: () => import('./validation'),
    },

    {
      namespace: 'vision',
      resources: () => import('./vision'),
    },
  ],
  weekInfo: {
    firstDay: 7,
    minimalDays: 1,
    weekend: [6, 7],
  },
})

/**
 * Português (Brasil) / Portuguese (Brazil) locale/translation plugin for Sanity Studio
 *
 * @public
 */
export const ptBRLocale = definePlugin<{
  title?: string
  weekInfo?: LocaleDefinition['weekInfo']
} | void>((config) => ({
  name: '@sanity/locale-pt-br',
  i18n: {
    locales: [config ? {...locale, ...config} : locale],
  },
}))
