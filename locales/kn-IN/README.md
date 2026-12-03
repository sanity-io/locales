# @sanity/locale-kn-in

Kannada (India) / ಕನ್ನಡ language support for [Sanity Studio](https://www.sanity.io/).

## Description

This is a community maintained language plugin. Initial translations were done by AI and may have errors. Contributions are [more than welcome](#contributing)!

## Installation

```sh
npm install @sanity/locale-kn-in
```

Requires Sanity Studio v6.27 or later, including v7. For older versions of Sanity Studio, install version 1 of this package (`npm install @sanity/locale-kn-in@1`).

## Usage

```ts
// sanity.config.ts / sanity.config.js:
import {defineConfig} from 'sanity'
import {knINLocale} from '@sanity/locale-kn-in'

export default defineConfig({
  // ...
  plugins: [
    // ... other plugins here ...
    knINLocale(),
  ],
})
```

The language should now show up in the Studio's user menu.

If you want to customize the title of the locale, pass it as an option to the plugin:

```ts
// sanity.config.ts / sanity.config.js:
import {defineConfig} from 'sanity'
import {knINLocale} from '@sanity/locale-kn-in'

export default defineConfig({
  // ...
  plugins: [
    // ... other plugins here ...
    knINLocale({
      title: 'Kannada (India)',
    }),
  ],
})
```

## Contributors

- [@achanda101](https://github.com/achanda101)

## Contributing

Feel free to contribute improvements/changes! The strings are located in the `src` folder, where the file name represents the "namespace". Send a pull request, and feel free to add yourself to the `contributors` array in `locales/registry.ts`. If you want to help review new translations, add yourself to the `maintainers` array instead. After doing your changes, run `pnpm run reconcile` and add the changes to version control.

## License

MIT-licensed. See LICENSE.
