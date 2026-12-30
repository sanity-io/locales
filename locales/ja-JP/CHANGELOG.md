# Changelog

## 1.1.44

### Patch Changes

- [#2352](https://github.com/sanity-io/locales/pull/2352) [`3322bc8`](https://github.com/sanity-io/locales/commit/3322bc8e481bc9c68cccf0a985657d19066ba1d7) Thanks [@stipsan](https://github.com/stipsan)! - Remove singular (`_one`) strings that the language never uses, which reduces the bundle size

- [#2385](https://github.com/sanity-io/locales/pull/2385) [`ab9e67d`](https://github.com/sanity-io/locales/commit/ab9e67d77488f7b284c8fbd6a4821798b9df5c8e) Thanks [@stipsan](https://github.com/stipsan)! - Remove duplicate comments from plural forms that already have their own

## 1.1.43

### Patch Changes

- [#2235](https://github.com/sanity-io/locales/pull/2235) [`05aa5b6`](https://github.com/sanity-io/locales/commit/05aa5b6594f3bb4c16b5f8954b3b54a445caec8a) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - Automated translation updates

## 1.1.42

### Patch Changes

- [#2255](https://github.com/sanity-io/locales/pull/2255) [`9d6f42c`](https://github.com/sanity-io/locales/commit/9d6f42c831fee41355d58210faeba2a8e0fab419) Thanks [@stipsan](https://github.com/stipsan)! - Support stable `sanity@^6.0.0` and `sanity@^7.0.0` as a peer, no longer accepting their prereleases

## 1.1.41

### Patch Changes

- [#1953](https://github.com/sanity-io/locales/pull/1953) [`2b1db3d`](https://github.com/sanity-io/locales/commit/2b1db3df95891b65eb2018800302f44fbffcf1e7) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - Automated translation updates

- [#2069](https://github.com/sanity-io/locales/pull/2069) [`f064a8e`](https://github.com/sanity-io/locales/commit/f064a8eff81312017785811179d22e625bc0ed22) Thanks [@stipsan](https://github.com/stipsan)! - Re-translate machine translations that never had a human review

## 1.1.40

### Patch Changes

- [#1835](https://github.com/sanity-io/locales/pull/1835) [`ad804db`](https://github.com/sanity-io/locales/commit/ad804db4862cdfa44d995d1ffb9b6a0eed109ebb) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - Automated translation updates

## 1.1.39

### Patch Changes

- [#1859](https://github.com/sanity-io/locales/pull/1859) [`c727342`](https://github.com/sanity-io/locales/commit/c7273420d51e28e8f2835c6af00af36306a09efa) Thanks [@stipsan](https://github.com/stipsan)! - Modernize the build and release toolchain: build with `@sanity/pkg-utils` v12, publish only `dist` to npm (no more `src` or `CHANGELOG.md` in the tarball), declare `engines.node` matching the oldest supported `sanity` release, add `publishConfig.exports`, and ship content-hashed chunks instead of `_chunks-es`/`_chunks-cjs` folders.

## [1.1.38](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.37...locale-ja-jp-v1.1.38) (2026-08-07)

### Bug Fixes

- reconcile + prettify ([#1822](https://github.com/sanity-io/locales/issues/1822)) ([a793c48](https://github.com/sanity-io/locales/commit/a793c48ff1048067022d66fa6a291d4e1305d78f))

## [1.1.37](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.36...locale-ja-jp-v1.1.37) (2026-08-06)

### Bug Fixes

- **ja-JP:** automated translation updates ([#1768](https://github.com/sanity-io/locales/issues/1768)) ([e167877](https://github.com/sanity-io/locales/commit/e167877d45fd71e1be1492eaaf052fd4f0284ea6))

## [1.1.36](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.35...locale-ja-jp-v1.1.36) (2026-06-22)

### Bug Fixes

- **ja-JP:** automated translation updates ([#1686](https://github.com/sanity-io/locales/issues/1686)) ([73e36b5](https://github.com/sanity-io/locales/commit/73e36b5d745d81e5af88da328847e3eb41495d82))

## [1.1.35](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.34...locale-ja-jp-v1.1.35) (2026-05-22)

### Bug Fixes

- allow sanity v6 as peer dependency ([#1704](https://github.com/sanity-io/locales/issues/1704)) ([f23e0c7](https://github.com/sanity-io/locales/commit/f23e0c7009696528e8cbd32565f2fadaae50d505))

## [1.1.34](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.33...locale-ja-jp-v1.1.34) (2026-04-08)

### Bug Fixes

- reconcile + prettify ([#1640](https://github.com/sanity-io/locales/issues/1640)) ([649cbba](https://github.com/sanity-io/locales/commit/649cbba0616924d53ecaafa20c463a7124f1fb48))

## [1.1.33](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.32...locale-ja-jp-v1.1.33) (2026-04-02)

### Bug Fixes

- **ja-JP:** automated translation updates ([#1613](https://github.com/sanity-io/locales/issues/1613)) ([6b0860a](https://github.com/sanity-io/locales/commit/6b0860af0be84fef50e5a72c8e03136a6b769a1f))

## [1.1.32](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.31...locale-ja-jp-v1.1.32) (2026-03-11)

### Bug Fixes

- run reconcile after upgrading sanity ([#1633](https://github.com/sanity-io/locales/issues/1633)) ([a9805cc](https://github.com/sanity-io/locales/commit/a9805cc4f7532d9292991a714e2322ea7ea1119b))

## [1.1.31](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.30...locale-ja-jp-v1.1.31) (2026-02-16)

### Bug Fixes

- **ja-JP:** translation updates ([#1563](https://github.com/sanity-io/locales/issues/1563)) ([694ef61](https://github.com/sanity-io/locales/commit/694ef61232f176ee15ad6b767c48d86f3fa79fa3))

## [1.1.30](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.29...locale-ja-jp-v1.1.30) (2026-02-10)

### Bug Fixes

- **ja-JP:** automated translation updates ([#1461](https://github.com/sanity-io/locales/issues/1461)) ([4222fb6](https://github.com/sanity-io/locales/commit/4222fb6b3ca588fae1a8714d9933ed5383acd8e3))
- **ja-JP:** automated translation updates ([#1522](https://github.com/sanity-io/locales/issues/1522)) ([816c081](https://github.com/sanity-io/locales/commit/816c08199a59b187e339c8bbf4b5c7828729787b))

## [1.1.29](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.28...locale-ja-jp-v1.1.29) (2025-12-04)

### Bug Fixes

- **deps:** allow sanity v5 as peer dependency ([#1450](https://github.com/sanity-io/locales/issues/1450)) ([812a54a](https://github.com/sanity-io/locales/commit/812a54aefd3dca7440b6dd76406e8f73e3dd416f))
- **ja-JP:** automated translation updates ([#1409](https://github.com/sanity-io/locales/issues/1409)) ([6160b93](https://github.com/sanity-io/locales/commit/6160b93013251737f12e1bd52340d605efe82ebe))

## [1.1.28](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.27...locale-ja-jp-v1.1.28) (2025-11-19)

### Bug Fixes

- **ja-JP:** automated translation updates ([#1352](https://github.com/sanity-io/locales/issues/1352)) ([fec0563](https://github.com/sanity-io/locales/commit/fec05638b9acf59dc9b153e8071493bfefe3d9b6))

## [1.1.27](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.26...locale-ja-jp-v1.1.27) (2025-11-13)

### Bug Fixes

- reconcile + prettify ([#1316](https://github.com/sanity-io/locales/issues/1316)) ([026edba](https://github.com/sanity-io/locales/commit/026edba00c46bdd01b68d6fb3edb3cbdffb05957))
- reconcile + prettify ([#1374](https://github.com/sanity-io/locales/issues/1374)) ([b91ef95](https://github.com/sanity-io/locales/commit/b91ef952e1eb21d7c4651025969380fdf94a5b56))
- reconcile + prettify ([#1383](https://github.com/sanity-io/locales/issues/1383)) ([289d911](https://github.com/sanity-io/locales/commit/289d9117e84b3a9d35b8cd3eec8bfd15d9c4853a))

## [1.1.26](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.25...locale-ja-jp-v1.1.26) (2025-09-04)

### Bug Fixes

- reconcile + prettify ([#1286](https://github.com/sanity-io/locales/issues/1286)) ([99819d7](https://github.com/sanity-io/locales/commit/99819d7d47be1ecee0b4b2529b0f4f2981cb948a))

## [1.1.25](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.24...locale-ja-jp-v1.1.25) (2025-08-14)

### Bug Fixes

- **ja-JP:** automated translation updates ([#1270](https://github.com/sanity-io/locales/issues/1270)) ([a57c554](https://github.com/sanity-io/locales/commit/a57c5542b53e7050d6f710c64aaf0408ae0a29d2))

## [1.1.24](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.23...locale-ja-jp-v1.1.24) (2025-07-22)

### Bug Fixes

- reconcile + prettify ([#1258](https://github.com/sanity-io/locales/issues/1258)) ([edb2ba1](https://github.com/sanity-io/locales/commit/edb2ba1fd5c7f161930c606425384a0c29ed1897))

## [1.1.23](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.22...locale-ja-jp-v1.1.23) (2025-07-10)

### Bug Fixes

- **deps:** allow studio v4 in peer dep ranges ([#1252](https://github.com/sanity-io/locales/issues/1252)) ([dd2aa32](https://github.com/sanity-io/locales/commit/dd2aa32b4186f0749f744d74b2e81a2c8b172fe8))
- **ja-JP:** automated translation updates ([#1178](https://github.com/sanity-io/locales/issues/1178)) ([1a8b26a](https://github.com/sanity-io/locales/commit/1a8b26af9145f0b15520dbc94c6f388a6f5735ed))
- **ja-JP:** automated translation updates ([#1232](https://github.com/sanity-io/locales/issues/1232)) ([a14aebc](https://github.com/sanity-io/locales/commit/a14aebc3f5d27ae8295050eec1ad677c0a58d70e))

## [1.1.22](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.21...locale-ja-jp-v1.1.22) (2025-05-30)

### Bug Fixes

- reconcile + prettify ([#1172](https://github.com/sanity-io/locales/issues/1172)) ([6344acc](https://github.com/sanity-io/locales/commit/6344acc28b4d4cc8f95c06c1095037f9be5d6fac))

## [1.1.21](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.20...locale-ja-jp-v1.1.21) (2025-05-16)

### Bug Fixes

- add maintainers and contributors to readmes ([fe1ba53](https://github.com/sanity-io/locales/commit/fe1ba5364624d8e0cd850403e63215e345d27060))

## [1.1.20](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.19...locale-ja-jp-v1.1.20) (2025-05-13)

### Bug Fixes

- **ja-JP:** translation updates ([#1140](https://github.com/sanity-io/locales/issues/1140)) ([c6d712f](https://github.com/sanity-io/locales/commit/c6d712f354433b6d27878ba3e50944a5e766ff90))

## [1.1.19](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.18...locale-ja-jp-v1.1.19) (2025-05-12)

### Bug Fixes

- rename `create` namespace to `canvas` ([656500f](https://github.com/sanity-io/locales/commit/656500fc23153e0039c6ca1b57abc547a6450c87))
- renconcile with latest sanity version ([5d27f40](https://github.com/sanity-io/locales/commit/5d27f40fc012ffed3f70297332a16bbdf688534f))
- revert rename of `create` namespace to `canvas` ([88f63e9](https://github.com/sanity-io/locales/commit/88f63e9cac077059e6aac88f99ef00e6a09de669))

## [1.1.18](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.17...locale-ja-jp-v1.1.18) (2025-05-12)

### Bug Fixes

- **ja-JP:** automated translation updates ([#1045](https://github.com/sanity-io/locales/issues/1045)) ([569c52d](https://github.com/sanity-io/locales/commit/569c52dce87c07ae7cea624b14d7fc5da1c639e0))

## [1.1.17](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.16...locale-ja-jp-v1.1.17) (2025-02-10)

### Bug Fixes

- **ja-JP:** automated translation updates ([#1017](https://github.com/sanity-io/locales/issues/1017)) ([84fa5ef](https://github.com/sanity-io/locales/commit/84fa5efb72acd7a91af35fc806b309788f15577f))

## [1.1.16](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.15...locale-ja-jp-v1.1.16) (2025-02-06)

### Bug Fixes

- **ja-JP:** automated translation updates ([#974](https://github.com/sanity-io/locales/issues/974)) ([8aedff4](https://github.com/sanity-io/locales/commit/8aedff4b763af3e4884dcc5141b109ff4a7843d6))

## [1.1.15](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.14...locale-ja-jp-v1.1.15) (2025-01-06)

### Bug Fixes

- **ja-JP:** translation updates ([#872](https://github.com/sanity-io/locales/issues/872)) ([bb5ff07](https://github.com/sanity-io/locales/commit/bb5ff07d6e9749fced42be618db15120589f93f2))
- reconcile + prettify ([#861](https://github.com/sanity-io/locales/issues/861)) ([e9f7448](https://github.com/sanity-io/locales/commit/e9f7448460b48fc803bd6604aada91630348ab95))

## [1.1.14](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.13...locale-ja-jp-v1.1.14) (2024-12-07)

### Bug Fixes

- **ja-JP:** automated translation updates ([#846](https://github.com/sanity-io/locales/issues/846)) ([8d9bffd](https://github.com/sanity-io/locales/commit/8d9bffd4b47233b09a7e07ac2651fdfa143a43a1))

## [1.1.13](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.12...locale-ja-jp-v1.1.13) (2024-12-05)

### Bug Fixes

- **ja-JP:** automated translation updates ([#787](https://github.com/sanity-io/locales/issues/787)) ([a4d9e90](https://github.com/sanity-io/locales/commit/a4d9e90982132e49e31b17c6b1f1421be533f993))

## [1.1.12](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.11...locale-ja-jp-v1.1.12) (2024-11-26)

### Bug Fixes

- reconcile + prettify ([#773](https://github.com/sanity-io/locales/issues/773)) ([037b874](https://github.com/sanity-io/locales/commit/037b8747ab096387a988bef3e632812f7217f53f))
- reconcile + prettify ([#811](https://github.com/sanity-io/locales/issues/811)) ([4c61ca0](https://github.com/sanity-io/locales/commit/4c61ca096c2fd158aefd895681bb0b7c2a634234))

## [1.1.11](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.10...locale-ja-jp-v1.1.11) (2024-10-15)

### Bug Fixes

- **ja-JP:** translation updates ([#700](https://github.com/sanity-io/locales/issues/700)) ([4d504e7](https://github.com/sanity-io/locales/commit/4d504e7db2c7dde20aa9c79cb587bfe6ec44f3f1))
- reconcile + prettify ([#688](https://github.com/sanity-io/locales/issues/688)) ([3404058](https://github.com/sanity-io/locales/commit/3404058c7a55c2163d680d84953f7ac5defb2066))

## [1.1.10](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.9...locale-ja-jp-v1.1.10) (2024-09-10)

### Bug Fixes

- **ja-JP:** automated translation updates ([#637](https://github.com/sanity-io/locales/issues/637)) ([c94f1c0](https://github.com/sanity-io/locales/commit/c94f1c09a996b189e8d33159105c98bcd45cac33))

## [1.1.9](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.8...locale-ja-jp-v1.1.9) (2024-07-31)

### Bug Fixes

- **ja-JP:** automated translation updates ([#593](https://github.com/sanity-io/locales/issues/593)) ([0013d3e](https://github.com/sanity-io/locales/commit/0013d3e360e8fcd5fd27318a6fdebcaf9d5bb3a1))
- reconcile + prettify ([#611](https://github.com/sanity-io/locales/issues/611)) ([5346940](https://github.com/sanity-io/locales/commit/534694059e674d5150f7f484fd79411b0f5b74a2))

## [1.1.8](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.7...locale-ja-jp-v1.1.8) (2024-07-15)

### Bug Fixes

- **ja-JP:** translation updates ([#520](https://github.com/sanity-io/locales/issues/520)) ([d74b53e](https://github.com/sanity-io/locales/commit/d74b53e51440d4beb102d298dc454688a7ffeba6))

## [1.1.7](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.6...locale-ja-jp-v1.1.7) (2024-07-12)

### Bug Fixes

- **deps:** upgrade sanity to 3.50.0, reconcile new copy+paste resources ([5ad5440](https://github.com/sanity-io/locales/commit/5ad5440692ba75d76b5de468a5ed5cdfd01de995))

## [1.1.6](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.5...locale-ja-jp-v1.1.6) (2024-07-11)

### Bug Fixes

- **ja-JP:** translation updates ([#493](https://github.com/sanity-io/locales/issues/493)) ([85cff5e](https://github.com/sanity-io/locales/commit/85cff5eeeeb9e928e30a6ff4b0d8ec49d3ba93b5))

## [1.1.5](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.4...locale-ja-jp-v1.1.5) (2024-07-09)

### Bug Fixes

- **ja-JP:** add [@rikusen0335](https://github.com/rikusen0335) as maintainer ([5abe392](https://github.com/sanity-io/locales/commit/5abe3929d50dc7cfb7ac3f6af87ca0a3c43d25a4)), closes [#481](https://github.com/sanity-io/locales/issues/481)
- upgrade @sanity/pkg-utils to ^6, reconcile packages ([fa2c42a](https://github.com/sanity-io/locales/commit/fa2c42a0e8550ead90dcc61fe1abcecdacf8fd20))

## [1.1.4](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.3...locale-ja-jp-v1.1.4) (2024-04-03)

### Bug Fixes

- **deps:** update sanity monorepo to ^3.36.4 ([#442](https://github.com/sanity-io/locales/issues/442)) ([2a4142e](https://github.com/sanity-io/locales/commit/2a4142e6e50eb5992b3432169cd71676c353276f))
- **ja-JP:** automated translation updates ([#451](https://github.com/sanity-io/locales/issues/451)) ([8362c69](https://github.com/sanity-io/locales/commit/8362c695e43141b6e16b29aef5679120cbadf653))

## [1.1.3](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.2...locale-ja-jp-v1.1.3) (2024-03-02)

### Bug Fixes

- mark all packages as free of side effects ([7ffcb69](https://github.com/sanity-io/locales/commit/7ffcb6939ba729c3c6c528d81e14a833b9096f50))

## [1.1.2](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.1...locale-ja-jp-v1.1.2) (2024-03-02)

### Bug Fixes

- **ja-JP:** automated translation updates ([#418](https://github.com/sanity-io/locales/issues/418)) ([17dd832](https://github.com/sanity-io/locales/commit/17dd8320daac82d3b00735f20b5f7076c0645a85))

## [1.1.1](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.1.0...locale-ja-jp-v1.1.1) (2024-02-22)

### Bug Fixes

- **ja-JP:** automated translation updates ([#374](https://github.com/sanity-io/locales/issues/374)) ([2156fee](https://github.com/sanity-io/locales/commit/2156fee4e1dca28c8387c562b05da95031c812e8))
- **ja-JP:** automated translation updates ([#396](https://github.com/sanity-io/locales/issues/396)) ([1602c5f](https://github.com/sanity-io/locales/commit/1602c5f1b7b4a0cd99cc86e22b186d40194735f7))

## [1.1.0](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.0.3...locale-ja-jp-v1.1.0) (2024-02-07)

### Features

- add new comments namespace ([0729dc5](https://github.com/sanity-io/locales/commit/0729dc52cd29ac2611250663a32a7f1a5a039500))

### Bug Fixes

- **ja-JP:** automated translation updates ([#316](https://github.com/sanity-io/locales/issues/316)) ([ccfe952](https://github.com/sanity-io/locales/commit/ccfe952797985399ddead24cd285ec02a8b307c1))
- **ja-JP:** automated translation updates ([#344](https://github.com/sanity-io/locales/issues/344)) ([eb96820](https://github.com/sanity-io/locales/commit/eb968206f6589fe7680b177a4c48806356377b8f))

## [1.0.3](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.0.2...locale-ja-jp-v1.0.3) (2024-01-18)

### Bug Fixes

- **ja-JP:** automated translation updates ([#287](https://github.com/sanity-io/locales/issues/287)) ([592d225](https://github.com/sanity-io/locales/commit/592d2259dcc0201742e332203e4b46484a1fe309))

## [1.0.2](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.0.1...locale-ja-jp-v1.0.2) (2024-01-17)

### Bug Fixes

- **ja-JP:** align resource keys ([100336f](https://github.com/sanity-io/locales/commit/100336f8c068a21d0ae921edca14c0200d8568da))
- **ja-JP:** automated translation updates ([#253](https://github.com/sanity-io/locales/issues/253)) ([7b3fed3](https://github.com/sanity-io/locales/commit/7b3fed33da1b29b293cb94fcee8c372bda4cf9e2))
- reconcile + prettify ([dbeb153](https://github.com/sanity-io/locales/commit/dbeb153fc3f80207e357a888431d2fd739617821))
- reconcile + prettify ([#275](https://github.com/sanity-io/locales/issues/275)) ([57d0a21](https://github.com/sanity-io/locales/commit/57d0a21e05f631d47d74a2c029c9dcc3993bc7b0))

## [1.0.1](https://github.com/sanity-io/locales/compare/locale-ja-jp-v1.0.0...locale-ja-jp-v1.0.1) (2023-12-19)

### Bug Fixes

- **ja-JP:** automated translation updates ([fcaf291](https://github.com/sanity-io/locales/commit/fcaf29103f9b20ce30210e9e59b5fbecfc3dbf95))

## [1.0.0](https://github.com/sanity-io/locales/compare/locale-ja-jp-v0.1.1...locale-ja-jp-v1.0.0) (2023-12-19)

### ⚠ BREAKING CHANGES

- require sanity v3.22.0 or higher

### Features

- require sanity v3.22.0 or higher ([aba6c8c](https://github.com/sanity-io/locales/commit/aba6c8c3fd4f6e11b193b96a3821420f72ccc47d))

### Bug Fixes

- **ja-JP:** automated translation updates ([88741c8](https://github.com/sanity-io/locales/commit/88741c865391a615fe5f2383c158960b5ecf4fb5))

## [0.1.1](https://github.com/sanity-io/locales/compare/locale-ja-jp-v0.1.0...locale-ja-jp-v0.1.1) (2023-12-12)

### Bug Fixes

- add prepublish build script ([561dcfb](https://github.com/sanity-io/locales/commit/561dcfb24ab12f98fcc590b0dbc2cf297ea60485))

## [0.1.0](https://github.com/sanity-io/locales/compare/locale-ja-jp-v0.0.1...locale-ja-jp-v0.1.0) (2023-12-12)

### Features

- allow specifying title and week info during plugin init ([c1d1116](https://github.com/sanity-io/locales/commit/c1d1116bab0c99c6506a9744e33d6cf282bf1c1b))
- include week info in locale definition ([73cec7f](https://github.com/sanity-io/locales/commit/73cec7fb69ac92a565282aac0d08f13b634372fb))
- reconcile, sort readme locale list by english name ([1c6ada6](https://github.com/sanity-io/locales/commit/1c6ada624e83307f820d6c4ce1e7560eaf94b151))
- update resources from latest version ([e4d4f9d](https://github.com/sanity-io/locales/commit/e4d4f9daf8c2566f3ee7c9b002ac6d0051a2734c))

### Bug Fixes

- **ja-JP:** automated translation updates ([aac987a](https://github.com/sanity-io/locales/commit/aac987abfe7f009ff45f800c323ea0bc9eed2def))
- **ja-JP:** automated translation updates ([#37](https://github.com/sanity-io/locales/issues/37)) ([ab2cd90](https://github.com/sanity-io/locales/commit/ab2cd902cec13f3dae2fdd18fd0bb1549756f1dc))
- use exported week info type ([7be1ab2](https://github.com/sanity-io/locales/commit/7be1ab27939e1836e000155c576362fb5f54bd3e))
- use public publishConfig ([780ed3e](https://github.com/sanity-io/locales/commit/780ed3e6d35198fedebd769e71bf1dcc09fc6528))
