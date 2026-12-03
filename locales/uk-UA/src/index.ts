import {definePlugin} from 'sanity'
import {defineLocale, type LocaleDefinition} from 'sanity/i18n'

const locale = defineLocale({
  id: 'uk-UA',
  title: 'Українська',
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
    firstDay: 1,
    minimalDays: 1,
    weekend: [6, 7],
  },
})

/**
 * Українська / Ukrainian locale/translation plugin for Sanity Studio
 *
 * @public
 */
export const ukUALocale = definePlugin<{
  title?: string
  weekInfo?: LocaleDefinition['weekInfo']
} | void>((config) => ({
  name: '@sanity/locale-uk-ua',
  i18n: {
    locales: [config ? {...locale, ...config} : locale],
  },
}))
