import {registerHooks} from 'node:module'

// Resolve `sanity` and its subpaths to the Studio v7 release installed as the `sanity-v7` alias
const rootUrl = new URL('../package.json', import.meta.url).href

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === 'sanity' || specifier.startsWith('sanity/')) {
      return nextResolve(`sanity-v7${specifier.slice('sanity'.length)}`, {
        ...context,
        parentURL: rootUrl,
      })
    }
    return nextResolve(specifier, context)
  },
})
