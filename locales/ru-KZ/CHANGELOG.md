# Changelog

## 1.1.38

### Patch Changes

- [#2255](https://github.com/sanity-io/locales/pull/2255) [`9d6f42c`](https://github.com/sanity-io/locales/commit/9d6f42c831fee41355d58210faeba2a8e0fab419) Thanks [@stipsan](https://github.com/stipsan)! - Support stable `sanity@^6.0.0` and `sanity@^7.0.0` as a peer, no longer accepting their prereleases

## 1.1.37

### Patch Changes

- [#1962](https://github.com/sanity-io/locales/pull/1962) [`46ec15d`](https://github.com/sanity-io/locales/commit/46ec15d06fa9b6af3e4fa3effdd9fe6e291350a5) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - Automated translation updates

- [#2014](https://github.com/sanity-io/locales/pull/2014) [`3d4cb97`](https://github.com/sanity-io/locales/commit/3d4cb9785480e52b4f1c7370d09eb1efae2c9fab) Thanks [@yenbekbay](https://github.com/yenbekbay)! - Fix ru-KZ translations: replace Kazakh-language strings with Russian, fix broken placeholders and markup, add missing translations, and normalize terminology

- [#2069](https://github.com/sanity-io/locales/pull/2069) [`f064a8e`](https://github.com/sanity-io/locales/commit/f064a8eff81312017785811179d22e625bc0ed22) Thanks [@stipsan](https://github.com/stipsan)! - Re-translate machine translations that never had a human review

## 1.1.36

### Patch Changes

- [#1846](https://github.com/sanity-io/locales/pull/1846) [`71e5ca9`](https://github.com/sanity-io/locales/commit/71e5ca9fb115c8eaef3c445372863bcd24e8905e) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - Automated translation updates

## 1.1.35

### Patch Changes

- [#1859](https://github.com/sanity-io/locales/pull/1859) [`c727342`](https://github.com/sanity-io/locales/commit/c7273420d51e28e8f2835c6af00af36306a09efa) Thanks [@stipsan](https://github.com/stipsan)! - Modernize the build and release toolchain: build with `@sanity/pkg-utils` v12, publish only `dist` to npm (no more `src` or `CHANGELOG.md` in the tarball), declare `engines.node` matching the oldest supported `sanity` release, add `publishConfig.exports`, and ship content-hashed chunks instead of `_chunks-es`/`_chunks-cjs` folders.

## [1.1.34](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.33...locale-ru-kz-v1.1.34) (2026-08-07)

### Bug Fixes

- reconcile + prettify ([#1822](https://github.com/sanity-io/locales/issues/1822)) ([a793c48](https://github.com/sanity-io/locales/commit/a793c48ff1048067022d66fa6a291d4e1305d78f))

## [1.1.33](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.32...locale-ru-kz-v1.1.33) (2026-08-06)

### Bug Fixes

- **ru-KZ:** automated translation updates ([#1779](https://github.com/sanity-io/locales/issues/1779)) ([9c3ca3b](https://github.com/sanity-io/locales/commit/9c3ca3b1a1ec28f83d078f88934cd2aa98fe9bc8))

## [1.1.32](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.31...locale-ru-kz-v1.1.32) (2026-06-22)

### Bug Fixes

- **ru-KZ:** automated translation updates ([#1674](https://github.com/sanity-io/locales/issues/1674)) ([214f1c5](https://github.com/sanity-io/locales/commit/214f1c57f100153a78df95adc2a25b42723abc99))

## [1.1.31](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.30...locale-ru-kz-v1.1.31) (2026-05-22)

### Bug Fixes

- allow sanity v6 as peer dependency ([#1704](https://github.com/sanity-io/locales/issues/1704)) ([f23e0c7](https://github.com/sanity-io/locales/commit/f23e0c7009696528e8cbd32565f2fadaae50d505))

## [1.1.30](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.29...locale-ru-kz-v1.1.30) (2026-04-08)

### Bug Fixes

- reconcile + prettify ([#1640](https://github.com/sanity-io/locales/issues/1640)) ([649cbba](https://github.com/sanity-io/locales/commit/649cbba0616924d53ecaafa20c463a7124f1fb48))

## [1.1.29](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.28...locale-ru-kz-v1.1.29) (2026-04-02)

### Bug Fixes

- **ru-KZ:** automated translation updates ([#1625](https://github.com/sanity-io/locales/issues/1625)) ([338a53e](https://github.com/sanity-io/locales/commit/338a53ec6384dc29b538d1c4f2c22b9cc02e4fb0))

## [1.1.28](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.27...locale-ru-kz-v1.1.28) (2026-03-11)

### Bug Fixes

- **ru-KZ:** automated translation updates ([#1575](https://github.com/sanity-io/locales/issues/1575)) ([659d3d5](https://github.com/sanity-io/locales/commit/659d3d56c4214a690739dd5f90c4d2eee8e01cda))
- run reconcile after upgrading sanity ([#1633](https://github.com/sanity-io/locales/issues/1633)) ([a9805cc](https://github.com/sanity-io/locales/commit/a9805cc4f7532d9292991a714e2322ea7ea1119b))

## [1.1.27](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.26...locale-ru-kz-v1.1.27) (2026-02-10)

### Bug Fixes

- **ru-KZ:** automated translation updates ([#1470](https://github.com/sanity-io/locales/issues/1470)) ([91833d7](https://github.com/sanity-io/locales/commit/91833d79e7139f641fd0e224d551a41622415763))
- **ru-KZ:** automated translation updates ([#1534](https://github.com/sanity-io/locales/issues/1534)) ([2dcdeab](https://github.com/sanity-io/locales/commit/2dcdeabb7cc620eeba92404148ea67047f368c64))

## [1.1.26](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.25...locale-ru-kz-v1.1.26) (2025-12-04)

### Bug Fixes

- **deps:** allow sanity v5 as peer dependency ([#1450](https://github.com/sanity-io/locales/issues/1450)) ([812a54a](https://github.com/sanity-io/locales/commit/812a54aefd3dca7440b6dd76406e8f73e3dd416f))
- **ru-KZ:** automated translation updates ([#1420](https://github.com/sanity-io/locales/issues/1420)) ([2aed660](https://github.com/sanity-io/locales/commit/2aed6604694782dfb128f13692e731eabce12b0d))

## [1.1.25](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.24...locale-ru-kz-v1.1.25) (2025-11-19)

### Bug Fixes

- **ru-KZ:** automated translation updates ([#1363](https://github.com/sanity-io/locales/issues/1363)) ([2a1fb5b](https://github.com/sanity-io/locales/commit/2a1fb5b1a82b453857ff6737760bff6f83a77f32))

## [1.1.24](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.23...locale-ru-kz-v1.1.24) (2025-11-13)

### Bug Fixes

- reconcile + prettify ([#1316](https://github.com/sanity-io/locales/issues/1316)) ([026edba](https://github.com/sanity-io/locales/commit/026edba00c46bdd01b68d6fb3edb3cbdffb05957))
- reconcile + prettify ([#1374](https://github.com/sanity-io/locales/issues/1374)) ([b91ef95](https://github.com/sanity-io/locales/commit/b91ef952e1eb21d7c4651025969380fdf94a5b56))
- reconcile + prettify ([#1383](https://github.com/sanity-io/locales/issues/1383)) ([289d911](https://github.com/sanity-io/locales/commit/289d9117e84b3a9d35b8cd3eec8bfd15d9c4853a))

## [1.1.23](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.22...locale-ru-kz-v1.1.23) (2025-09-04)

### Bug Fixes

- reconcile + prettify ([#1286](https://github.com/sanity-io/locales/issues/1286)) ([99819d7](https://github.com/sanity-io/locales/commit/99819d7d47be1ecee0b4b2529b0f4f2981cb948a))

## [1.1.22](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.21...locale-ru-kz-v1.1.22) (2025-08-14)

### Bug Fixes

- **ru-KZ:** automated translation updates ([#1278](https://github.com/sanity-io/locales/issues/1278)) ([5d14395](https://github.com/sanity-io/locales/commit/5d1439532c660abcb89cd2b1e7d639779d5ae9e8))

## [1.1.21](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.20...locale-ru-kz-v1.1.21) (2025-07-22)

### Bug Fixes

- reconcile + prettify ([#1258](https://github.com/sanity-io/locales/issues/1258)) ([edb2ba1](https://github.com/sanity-io/locales/commit/edb2ba1fd5c7f161930c606425384a0c29ed1897))

## [1.1.20](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.19...locale-ru-kz-v1.1.20) (2025-07-10)

### Bug Fixes

- **deps:** allow studio v4 in peer dep ranges ([#1252](https://github.com/sanity-io/locales/issues/1252)) ([dd2aa32](https://github.com/sanity-io/locales/commit/dd2aa32b4186f0749f744d74b2e81a2c8b172fe8))
- **ru-KZ:** automated translation updates ([#1236](https://github.com/sanity-io/locales/issues/1236)) ([2e5c825](https://github.com/sanity-io/locales/commit/2e5c825b18192670cff176f6add5c7eb2fc6c016))

## [1.1.19](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.18...locale-ru-kz-v1.1.19) (2025-05-30)

### Bug Fixes

- **ru-KZ:** automated translation updates ([#1150](https://github.com/sanity-io/locales/issues/1150)) ([ea6cbdd](https://github.com/sanity-io/locales/commit/ea6cbdda8b5eec2679a91b0ec9d22f8474269fd1))

## [1.1.18](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.17...locale-ru-kz-v1.1.18) (2025-05-16)

### Bug Fixes

- add maintainers and contributors to readmes ([fe1ba53](https://github.com/sanity-io/locales/commit/fe1ba5364624d8e0cd850403e63215e345d27060))

## [1.1.17](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.16...locale-ru-kz-v1.1.17) (2025-05-12)

### Bug Fixes

- rename `create` namespace to `canvas` ([656500f](https://github.com/sanity-io/locales/commit/656500fc23153e0039c6ca1b57abc547a6450c87))
- renconcile with latest sanity version ([5d27f40](https://github.com/sanity-io/locales/commit/5d27f40fc012ffed3f70297332a16bbdf688534f))
- revert rename of `create` namespace to `canvas` ([88f63e9](https://github.com/sanity-io/locales/commit/88f63e9cac077059e6aac88f99ef00e6a09de669))

## [1.1.16](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.15...locale-ru-kz-v1.1.16) (2025-05-12)

### Bug Fixes

- **ru-KZ:** automated translation updates ([#1027](https://github.com/sanity-io/locales/issues/1027)) ([75227d1](https://github.com/sanity-io/locales/commit/75227d12df92c2966cfc6ec270da8947c318c2ed))
- **ru-KZ:** automated translation updates ([#1089](https://github.com/sanity-io/locales/issues/1089)) ([56e3d56](https://github.com/sanity-io/locales/commit/56e3d5604e7e68590e723da523d22f48fef49d1d))

## [1.1.15](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.14...locale-ru-kz-v1.1.15) (2025-02-06)

### Bug Fixes

- **ru-KZ:** automated translation updates ([#984](https://github.com/sanity-io/locales/issues/984)) ([e29fd55](https://github.com/sanity-io/locales/commit/e29fd55b0a8424f190b128e7b62d7b20fa75c21e))

## [1.1.14](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.13...locale-ru-kz-v1.1.14) (2025-01-06)

### Bug Fixes

- reconcile + prettify ([#861](https://github.com/sanity-io/locales/issues/861)) ([e9f7448](https://github.com/sanity-io/locales/commit/e9f7448460b48fc803bd6604aada91630348ab95))
- **ru-KZ:** automated translation updates ([#797](https://github.com/sanity-io/locales/issues/797)) ([ac75895](https://github.com/sanity-io/locales/commit/ac75895d70c52a28d528279185657f7578f9b9fe))
- **ru-KZ:** automated translation updates ([#880](https://github.com/sanity-io/locales/issues/880)) ([5c04a6f](https://github.com/sanity-io/locales/commit/5c04a6f1a67acd2e0bda8a05328a5d4e786c54ee))

## [1.1.13](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.12...locale-ru-kz-v1.1.13) (2024-12-07)

### Bug Fixes

- reconcile + prettify ([#832](https://github.com/sanity-io/locales/issues/832)) ([e962010](https://github.com/sanity-io/locales/commit/e9620109a7ee1a0ad4eadeaebf8f3d05ee703747))

## [1.1.12](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.11...locale-ru-kz-v1.1.12) (2024-11-26)

### Bug Fixes

- reconcile + prettify ([#773](https://github.com/sanity-io/locales/issues/773)) ([037b874](https://github.com/sanity-io/locales/commit/037b8747ab096387a988bef3e632812f7217f53f))
- reconcile + prettify ([#811](https://github.com/sanity-io/locales/issues/811)) ([4c61ca0](https://github.com/sanity-io/locales/commit/4c61ca096c2fd158aefd895681bb0b7c2a634234))

## [1.1.11](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.10...locale-ru-kz-v1.1.11) (2024-10-15)

### Bug Fixes

- reconcile + prettify ([#688](https://github.com/sanity-io/locales/issues/688)) ([3404058](https://github.com/sanity-io/locales/commit/3404058c7a55c2163d680d84953f7ac5defb2066))
- **ru-KZ:** automated translation updates ([#710](https://github.com/sanity-io/locales/issues/710)) ([1c8d417](https://github.com/sanity-io/locales/commit/1c8d41770f0cd1474fc8d3e0eae3f3c4fb91919b))

## [1.1.10](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.9...locale-ru-kz-v1.1.10) (2024-09-10)

### Bug Fixes

- **ru-KZ:** automated translation updates ([#647](https://github.com/sanity-io/locales/issues/647)) ([658da16](https://github.com/sanity-io/locales/commit/658da160024db8a3fde5e61d980a40e1e705d259))

## [1.1.9](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.8...locale-ru-kz-v1.1.9) (2024-08-08)

### Bug Fixes

- **ru-KZ:** automated translation updates ([#603](https://github.com/sanity-io/locales/issues/603)) ([4f40ea9](https://github.com/sanity-io/locales/commit/4f40ea9ba49beb97b21a4d197169eafcbad0ccd3))

## [1.1.8](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.7...locale-ru-kz-v1.1.8) (2024-07-31)

### Bug Fixes

- reconcile + prettify ([#611](https://github.com/sanity-io/locales/issues/611)) ([5346940](https://github.com/sanity-io/locales/commit/534694059e674d5150f7f484fd79411b0f5b74a2))

## [1.1.7](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.6...locale-ru-kz-v1.1.7) (2024-07-18)

### Bug Fixes

- reconcile + prettify ([#555](https://github.com/sanity-io/locales/issues/555)) ([74f560a](https://github.com/sanity-io/locales/commit/74f560a20e73acd05903664beb9c045ea9352d19))
- **ru-KZ:** translation updates ([#498](https://github.com/sanity-io/locales/issues/498)) ([0fadfc1](https://github.com/sanity-io/locales/commit/0fadfc1dc7bebc8b37bb2396b866f9b78df7d289))

## [1.1.6](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.5...locale-ru-kz-v1.1.6) (2024-07-12)

### Bug Fixes

- **deps:** upgrade sanity to 3.50.0, reconcile new copy+paste resources ([5ad5440](https://github.com/sanity-io/locales/commit/5ad5440692ba75d76b5de468a5ed5cdfd01de995))

## [1.1.5](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.4...locale-ru-kz-v1.1.5) (2024-07-09)

### Bug Fixes

- upgrade @sanity/pkg-utils to ^6, reconcile packages ([fa2c42a](https://github.com/sanity-io/locales/commit/fa2c42a0e8550ead90dcc61fe1abcecdacf8fd20))

## [1.1.4](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.3...locale-ru-kz-v1.1.4) (2024-04-05)

### Bug Fixes

- **ru-KZ:** automated translation updates ([#461](https://github.com/sanity-io/locales/issues/461)) ([c62ef33](https://github.com/sanity-io/locales/commit/c62ef33acf1795cd7159dd3a401021e373f8427c))

## [1.1.3](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.2...locale-ru-kz-v1.1.3) (2024-04-03)

### Bug Fixes

- **deps:** update sanity monorepo to ^3.36.4 ([#442](https://github.com/sanity-io/locales/issues/442)) ([2a4142e](https://github.com/sanity-io/locales/commit/2a4142e6e50eb5992b3432169cd71676c353276f))

## [1.1.2](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.1...locale-ru-kz-v1.1.2) (2024-03-02)

### Bug Fixes

- mark all packages as free of side effects ([7ffcb69](https://github.com/sanity-io/locales/commit/7ffcb6939ba729c3c6c528d81e14a833b9096f50))

## [1.1.1](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.1.0...locale-ru-kz-v1.1.1) (2024-03-02)

### Bug Fixes

- **ru-KZ:** automated translation updates ([#349](https://github.com/sanity-io/locales/issues/349)) ([cd547c6](https://github.com/sanity-io/locales/commit/cd547c6c5099543c7c5c07a0f854b1cdaeb18333))

## [1.1.0](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.0.1...locale-ru-kz-v1.1.0) (2024-02-07)

### Features

- add new comments namespace ([0729dc5](https://github.com/sanity-io/locales/commit/0729dc52cd29ac2611250663a32a7f1a5a039500))

### Bug Fixes

- **ru-KZ:** automated translation updates ([#261](https://github.com/sanity-io/locales/issues/261)) ([1091fb6](https://github.com/sanity-io/locales/commit/1091fb664d9a899aa731fe43b69b08ea5fa50401))

## [1.0.1](https://github.com/sanity-io/locales/compare/locale-ru-kz-v1.0.0...locale-ru-kz-v1.0.1) (2024-01-17)

### Bug Fixes

- reconcile + prettify ([dbeb153](https://github.com/sanity-io/locales/commit/dbeb153fc3f80207e357a888431d2fd739617821))
- reconcile + prettify ([#275](https://github.com/sanity-io/locales/issues/275)) ([57d0a21](https://github.com/sanity-io/locales/commit/57d0a21e05f631d47d74a2c029c9dcc3993bc7b0))
- **ru-KZ:** align resource keys ([6f5247d](https://github.com/sanity-io/locales/commit/6f5247d4b9aeab1e3319b827de40d58927e4b690))

## 1.0.0 (2023-12-22)

### Features

- **ru-KZ:** autogenerated locale ru-KZ. Closes [#108](https://github.com/sanity-io/locales/issues/108) ([#110](https://github.com/sanity-io/locales/issues/110)) ([98b36cd](https://github.com/sanity-io/locales/commit/98b36cd85f7e50215728cdb2424c11fc552808d1))

### Bug Fixes

- **ru-KZ:** automated translation updates ([#173](https://github.com/sanity-io/locales/issues/173)) ([533f3d5](https://github.com/sanity-io/locales/commit/533f3d5af7fc665feeb72890dba58d274832a037))
