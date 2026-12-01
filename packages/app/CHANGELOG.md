# Changelog

## [1.23.0](https://github.com/khsura/sui/compare/sui-v1.22.0...sui-v1.23.0) (2026-12-01)


### Features

* **app:** icon aliases ($close, $expand, …) configurable with createSUI({ icons: { aliases } }) ([3dfc7e6](https://github.com/khsura/sui/commit/3dfc7e6728ee970c81967433fca3a01681a4997b))


### Bug Fixes

* **app:** expansion panels open from their v-model value and fit their content ([f7d7a4d](https://github.com/khsura/sui/commit/f7d7a4d44e097a9fe359aa912853c34aaffa9a4e))

## [1.22.0](https://github.com/khsura/sui/compare/sui-v1.21.0...sui-v1.22.0) (2026-11-22)


### Features

* global config — typed component defaults, SDefaultsProvider, density (M4) ([cffa0ac](https://github.com/khsura/sui/commit/cffa0ac0928ffcf6a22046c617986c874241b954))

## [1.21.0](https://github.com/khsura/sui/compare/sui-v1.20.0...sui-v1.21.0) (2026-11-22)


### Features

* M3 new components — avatar, pagination, skeleton, empty state, number and file inputs ([6124dad](https://github.com/khsura/sui/commit/6124dad2d94687a7c4b2a22a0e29578acda0ced4))

## [1.20.0](https://github.com/khsura/sui/compare/sui-v1.19.0...sui-v1.20.0) (2026-11-22)


### Features

* M2 hardening — visual regression harness, component fixes, a11y contrast ([3f21587](https://github.com/khsura/sui/commit/3f215875caa70dcfdd2620468a65894c19b609d5))

## [1.19.0](https://github.com/khsura/sui/compare/sui-v1.18.3...sui-v1.19.0) (2026-11-21)


### Features

* SUI MCP server, component API metadata and AI-eval (M1) ([b5e9d83](https://github.com/khsura/sui/commit/b5e9d832fbeeb1622039291b88f69af2e29baf4d))

## [1.18.3](https://github.com/khsura/sui/compare/sui-v1.18.2...sui-v1.18.3) (2026-11-21)


### Bug Fixes

* **autocomplete:** the browser's own suggestion list stays shut, so only the menu opens ([#153](https://github.com/khsura/sui/issues/153)) ([0f7843b](https://github.com/khsura/sui/commit/0f7843bf56ed468ab64d08aacde68708b4766b2d))

## [1.18.2](https://github.com/khsura/sui/compare/sui-v1.18.1...sui-v1.18.2) (2026-11-20)


### Bug Fixes

* **autocomplete:** a menu opened above the field stays on it while typing filters the list ([#151](https://github.com/khsura/sui/issues/151)) ([a018fce](https://github.com/khsura/sui/commit/a018fce7e3188f7b96691853eb988badbada6425))

## [1.18.1](https://github.com/khsura/sui/compare/sui-v1.18.0...sui-v1.18.1) (2026-11-15)


### Bug Fixes

* **navigation-drawer:** an open mobile drawer dims the page behind it ([30e1ca7](https://github.com/khsura/sui/commit/30e1ca7d2d1558421f3286bb6ddfb7c53793116c))

## [1.18.0](https://github.com/khsura/sui/compare/sui-v1.17.1...sui-v1.18.0) (2026-11-12)


### Features

* **window:** export SWindow and SWindowItem; respect initial v-model ([#143](https://github.com/khsura/sui/issues/143)) ([eaef586](https://github.com/khsura/sui/commit/eaef586957d3dd7e55647ffcd950381a39f2cb26))


### Bug Fixes

* **date-picker:** default to today ±5 years when min/max are unset ([#141](https://github.com/khsura/sui/issues/141)) ([caaf82e](https://github.com/khsura/sui/commit/caaf82e9fbb8eb7f558f5367ab3c5fb6f3b7b35f))
* **window:** bind color styles with :style, not :styles ([#145](https://github.com/khsura/sui/issues/145)) ([e202171](https://github.com/khsura/sui/commit/e2021715a62022d67aa8f7b5fe358cbc1fe80725))

## [1.17.1](https://github.com/khsura/sui/compare/sui-v1.17.0...sui-v1.17.1) (2026-11-08)


### Bug Fixes

* **navigation-drawer:** a swipe in from the edge opens a closed mobile drawer ([02ff4fe](https://github.com/khsura/sui/commit/02ff4fef7e025203e3db5523b6851b343827a88c))
* **navigation-drawer:** a swipe in from the edge opens a closed mobile drawer ([19265ba](https://github.com/khsura/sui/commit/19265bac62e3de1a8d12a3d26e34fc7e678811d8))

## [1.17.0](https://github.com/khsura/sui/compare/sui-v1.16.2...sui-v1.17.0) (2026-11-08)


### Features

* **autocomplete:** label prop, and the field as tall as SSelect ([46cbeae](https://github.com/khsura/sui/commit/46cbeaeec6721c6978c97ed071fdf86a82816af0))
* **autocomplete:** label prop, and the field as tall as SSelect ([3b245f3](https://github.com/khsura/sui/commit/3b245f393bdcf50ec853a6d69a5d9611cb90a20c))

## [1.16.2](https://github.com/khsura/sui/compare/sui-v1.16.1...sui-v1.16.2) (2026-11-08)


### Bug Fixes

* checkbox, radio and switch inputs reachable by keyboard and screen readers ([a5bf60a](https://github.com/khsura/sui/commit/a5bf60aac8b9a778f1c2f70f40abc653903976e2))
* checkbox, radio and switch inputs reachable by keyboard and screen readers ([f0ac0fc](https://github.com/khsura/sui/commit/f0ac0fccd7a4823d2444a76ab93f1901b8b37513))

## [1.16.1](https://github.com/khsura/sui/compare/sui-v1.16.0...sui-v1.16.1) (2026-11-07)


### Bug Fixes

* switch and checkbox keep their shape when the label wraps ([9cc548d](https://github.com/khsura/sui/commit/9cc548d74986f4ededa0b3b9a212c0bf23b93b04))
* switch and checkbox keep their shape when the label wraps ([6f9b4d0](https://github.com/khsura/sui/commit/6f9b4d043f8ec99763c26fb013c7f8b99e7fb320))

## [1.16.0](https://github.com/khsura/sui/compare/sui-v1.15.3...sui-v1.16.0) (2026-10-27)


### Features

* **app:** resizable and persistent navigation drawers, and left and right drawers share a layout ([cd6667a](https://github.com/khsura/sui/commit/cd6667add6d7f2d47c68cc958566bec4ceafa192))
* **app:** resizable and persistent navigation drawers, and left and right drawers share a layout ([4fcddc4](https://github.com/khsura/sui/commit/4fcddc43a994e52d73fa97a2f0ba443205b44ba4))

## [1.15.3](https://github.com/khsura/sui/compare/sui-v1.15.2...sui-v1.15.3) (2026-10-24)


### Bug Fixes

* **app:** the datepicker year list follows yearFormat instead of always saying 年 ([9f30f9f](https://github.com/khsura/sui/commit/9f30f9fea7f4bf888cefd01ece2225c0e58b1f7a))
* **app:** the datepicker year list follows yearFormat instead of always saying 年 ([131cbd3](https://github.com/khsura/sui/commit/131cbd3f1262c2fd4033c2a1df659a3951744873)), closes [#124](https://github.com/khsura/sui/issues/124)

## [1.15.2](https://github.com/khsura/sui/compare/sui-v1.15.1...sui-v1.15.2) (2026-10-22)


### Bug Fixes

* **app:** the datepicker input keeps its height and its value's width in iOS Safari ([87be1fd](https://github.com/khsura/sui/commit/87be1fd85e27486f80c2bdf0b9053eafe6f6f951))
* **app:** the datepicker input keeps its height and its value's width in iOS Safari ([1e3e8a4](https://github.com/khsura/sui/commit/1e3e8a43539bbc3c3ec52ce94ce86b5621d3f517))

## [1.15.1](https://github.com/khsura/sui/compare/sui-v1.15.0...sui-v1.15.1) (2026-10-22)


### Bug Fixes

* **app:** the datepicker input hugs its value unless block is set, and takes a width ([76a2493](https://github.com/khsura/sui/commit/76a249370f02a3c4497a11b34aaba0347c1e34ea))
* **app:** the datepicker input hugs its value unless block is set, and takes a width ([cea6990](https://github.com/khsura/sui/commit/cea69901723b005894c153dc942bb188dcb12356))

## [1.15.0](https://github.com/khsura/sui/compare/sui-v1.14.0...sui-v1.15.0) (2026-10-21)


### Features

* **app:** block prop for the datepicker input ([3d9f15f](https://github.com/khsura/sui/commit/3d9f15facb0bf595eeb3b5fbd40afdec39fb6ce2))
* **app:** sdatepicker year type and carousel buttons ([86c06db](https://github.com/khsura/sui/commit/86c06dbe6936f4ec51505eed3f08d37143b69789))
* **app:** sdatepicker year type and carousel buttons ([e84218d](https://github.com/khsura/sui/commit/e84218df51998af48654c46a779a01af75d8533c))


### Bug Fixes

* **app:** datepicker input font size and value width ([c0a071f](https://github.com/khsura/sui/commit/c0a071f688486e4a89836117b020ccdfb9ecc97e))
* **app:** keep the datepicker input value in the format of its type ([1e52f5d](https://github.com/khsura/sui/commit/1e52f5dda4abd7887bc81774b6ed119097f8c15c))

## [1.14.0](https://github.com/khsura/sui/compare/sui-v1.13.1...sui-v1.14.0) (2026-10-12)


### Features

* **app:** foldable STable groups with v-model:folded ([4a75954](https://github.com/khsura/sui/commit/4a75954abff257e6441434a19a0ef8441512acfd))
* **app:** foldable STable groups with v-model:folded ([c9b6d2d](https://github.com/khsura/sui/commit/c9b6d2d1074d0c426522937de9660a4bbdcfff18))

## [1.13.1](https://github.com/khsura/sui/compare/sui-v1.13.0...sui-v1.13.1) (2026-10-02)


### Bug Fixes

* **app:** `to` rendered an anchor with no href ([c517a82](https://github.com/khsura/sui/commit/c517a82a43ae2c207c2325e979fdb29fce426504))
* **app:** `to` rendered an anchor with no href ([cba8529](https://github.com/khsura/sui/commit/cba8529cb1907abfb57af316796185a5146fd81b))

## [1.13.0](https://github.com/khsura/sui/compare/sui-v1.12.0...sui-v1.13.0) (2026-09-24)


### Features

* **form:** add allowDecimal prop to SInput ([9eafe3e](https://github.com/khsura/sui/commit/9eafe3ece232a0797ad784c748745d4182adb17d))
* **form:** SInput allowDecimal + fix value equal to min hidden ([5fac0c1](https://github.com/khsura/sui/commit/5fac0c12bbd8666b532ac45491aaf06e4cf31a54))


### Bug Fixes

* **form:** show SInput number value equal to min ([7b256be](https://github.com/khsura/sui/commit/7b256be62de48ee114d1efbedd9e50b2e5c54467))

## [1.12.0](https://github.com/khsura/sui/compare/sui-v1.11.2...sui-v1.12.0) (2026-09-24)


### Features

* show error frame on form inputs even when error text is hidden ([6c4d04e](https://github.com/khsura/sui/commit/6c4d04ea01f4732d08320c38f37a4947aa822e89))
* show error frame on SInput even when error text is hidden ([c80b765](https://github.com/khsura/sui/commit/c80b765b6381ce859e6b622465c1d30d79043878))
* show error frame on STextarea, SSelect, SCheckbox and SRadioGroup ([d18d423](https://github.com/khsura/sui/commit/d18d4233f9ad06ce8af4ed940abf0a69fb842024))

## [1.11.2](https://github.com/khsura/sui/compare/sui-v1.11.1...sui-v1.11.2) (2026-08-21)


### Bug Fixes

* sTableBodyCell class ([89a6ede](https://github.com/khsura/sui/commit/89a6ede3aa8bbdb4bbe8dee0fddba94558a5d7e2))

## [1.11.1](https://github.com/khsura/sui/compare/sui-v1.11.0...sui-v1.11.1) (2026-08-21)


### Bug Fixes

* table sorter color ([40feb55](https://github.com/khsura/sui/commit/40feb5507c57e6c331df5017aae822e57d3d26e3))
* table sorter color ([fb1946c](https://github.com/khsura/sui/commit/fb1946cd6d831c8d4408599b7c2b9c37c579340a))

## [1.11.0](https://github.com/khsura/sui/compare/sui-v1.10.1...sui-v1.11.0) (2026-07-10)


### Features

* **table:** add no-data placeholder to STable ([#101](https://github.com/khsura/sui/issues/101)) ([5252f67](https://github.com/khsura/sui/commit/5252f6773b058b766cd19a0cc19a954f3eddbd2e))

## [1.10.1](https://github.com/khsura/sui/compare/sui-v1.10.0...sui-v1.10.1) (2026-06-29)


### Bug Fixes

* tabs ([2f2fba5](https://github.com/khsura/sui/commit/2f2fba5814e34326e0f1769f53384b3c03799e98))

## [1.10.0](https://github.com/khsura/sui/compare/sui-v1.9.1...sui-v1.10.0) (2026-06-29)


### Features

* apply component defaults to safe components ([#98](https://github.com/khsura/sui/issues/98)) ([5b7f3a9](https://github.com/khsura/sui/commit/5b7f3a93069702fd067ab1fe9867e1d1266fe25c))

## [1.9.1](https://github.com/khsura/sui/compare/sui-v1.9.0...sui-v1.9.1) (2026-06-13)


### Bug Fixes

* **form:** SInput accepts 0, STextarea emits keydown, form-rule number formatting ([#96](https://github.com/khsura/sui/issues/96)) ([865f10e](https://github.com/khsura/sui/commit/865f10e7e5cb4640fe41ac63477c2d5dee570b76))

## [1.9.0](https://github.com/khsura/sui/compare/sui-v1.8.1...sui-v1.9.0) (2026-05-07)


### Features

* useComponentDefaultsService rollout ([0200c17](https://github.com/khsura/sui/commit/0200c17817484f54ba8d5bd250b15696180042a9))

## [1.8.1](https://github.com/khsura/sui/compare/sui-v1.8.0...sui-v1.8.1) (2026-05-04)


### Bug Fixes

* autocomplete, anchor color ([d475eee](https://github.com/khsura/sui/commit/d475eeeca4ab3b6106a58a3d3e0d3a05ead4678f))
* bug ([f02a7b7](https://github.com/khsura/sui/commit/f02a7b783512aeef495c4f99e3fedd37747ac169))
* bug ([38aa611](https://github.com/khsura/sui/commit/38aa611707334031ef61bddc525bc974637635d9))
* bugs ([068814c](https://github.com/khsura/sui/commit/068814cb2e26fe3a6b1fa278bc7ae77255dd3750))
* color ([4c7a490](https://github.com/khsura/sui/commit/4c7a490a47949f791d9d85c66d7bbcb0eefd0d36))
* css issue ([de4bc99](https://github.com/khsura/sui/commit/de4bc99343d7f49e67c84d0bf3ddce070656796c))

## [1.8.0](https://github.com/khsura/sui/compare/sui-v1.7.15...sui-v1.8.0) (2026-04-18)


### Features

* **plugin:** relocate sui-plugin and marketplace to repo root ([7bb635c](https://github.com/khsura/sui/commit/7bb635c3bcfc821331c8b7e550def0720e9dc22d))


### Bug Fixes

* **autocomplete:** prevent dropdown from covering input on mobile ([a48194c](https://github.com/khsura/sui/commit/a48194c1bc8a6105b19acf8a9cb51694b1df5efb))

## [1.7.15](https://github.com/khsura/sui/compare/sui-v1.7.14...sui-v1.7.15) (2026-03-31)


### Bug Fixes

* sListGroup bug ([f068f52](https://github.com/khsura/sui/commit/f068f52aac08fa6021cdb82159bd302493e8598f))

## [1.7.14](https://github.com/khsura/sui/compare/sui-v1.7.13...sui-v1.7.14) (2026-03-30)


### Bug Fixes

* bug ([63c5e8f](https://github.com/khsura/sui/commit/63c5e8f5ed641d4a0c51b792077db393a6583e91))
* bug ([b981f90](https://github.com/khsura/sui/commit/b981f9016b28954bc36a8e7f08ddeec3917ade06))
* calendar ([3a0514b](https://github.com/khsura/sui/commit/3a0514b1d3d01b3ceb45d9e326e020a107f92330))

## [1.7.13](https://github.com/khsura/sui/compare/sui-v1.7.12...sui-v1.7.13) (2026-03-24)


### Bug Fixes

* bug ([3108d8c](https://github.com/khsura/sui/commit/3108d8c003e4b623cea80f84e8393a9c79d8e4c2))

## [1.7.12](https://github.com/khsura/sui/compare/sui-v1.7.11...sui-v1.7.12) (2026-03-23)


### Bug Fixes

* version ([84b2b3a](https://github.com/khsura/sui/commit/84b2b3ae24ddc622018cc55858b1bc28bbb7fe5b))

## [1.7.11](https://github.com/khsura/sui/compare/sui-v1.7.10...sui-v1.7.11) (2026-02-28)


### Bug Fixes

* add event slot to calendar ([f161084](https://github.com/khsura/sui/commit/f161084a034fcd29cac82b3496cc3abeb7f80f09))

## [1.7.10](https://github.com/khsura/sui/compare/sui-v1.7.9...sui-v1.7.10) (2026-02-23)


### Bug Fixes

* radio button without label ([155fa6f](https://github.com/khsura/sui/commit/155fa6f075bbcdf601a5b5741d4a60925cd25d75))

## [1.7.9](https://github.com/khsura/sui/compare/sui-v1.7.8...sui-v1.7.9) (2026-02-23)


### Bug Fixes

* button style ([966f725](https://github.com/khsura/sui/commit/966f7254905bea51db07570e30ee9d57884c36a2))
* radio button type ([2cb2173](https://github.com/khsura/sui/commit/2cb2173ecbbc7b0fe53aabc9761daeef1e6e9a4d))

## [1.7.8](https://github.com/khsura/sui/compare/sui-v1.7.7...sui-v1.7.8) (2026-02-23)


### Bug Fixes

* radio & button ([a100d6c](https://github.com/khsura/sui/commit/a100d6cff34652ff2ec37ff4df7b48de4f3987eb))

## [1.7.7](https://github.com/khsura/sui/compare/sui-v1.7.6...sui-v1.7.7) (2026-01-08)


### Bug Fixes

* package upgrade ([#82](https://github.com/khsura/sui/issues/82)) ([b43de9d](https://github.com/khsura/sui/commit/b43de9d6d04b9f01e7f5eb942e67a4755023fb3d))
* table items per page label ([a5e2374](https://github.com/khsura/sui/commit/a5e23744ebfaefdcf15bce687f95cf285c2ba1a0))

## [1.7.6](https://github.com/khsura/sui/compare/sui-v1.7.5...sui-v1.7.6) (2025-09-30)


### Bug Fixes

* make checkbox without id ([5e5a2dc](https://github.com/khsura/sui/commit/5e5a2dcd2a2acc3728654daf3245c005b2554104))

## [1.7.5](https://github.com/khsura/sui/compare/sui-v1.7.4...sui-v1.7.5) (2025-09-27)


### Bug Fixes

* css bug ([058c67c](https://github.com/khsura/sui/commit/058c67c71924f21fc5fd7904454c1b296b71da96))

## [1.7.4](https://github.com/khsura/sui/compare/sui-v1.7.3...sui-v1.7.4) (2025-09-27)


### Bug Fixes

* bug ([38c071e](https://github.com/khsura/sui/commit/38c071e0010daddbd94ff370c3f5aedea4023edf))

## [1.7.3](https://github.com/khsura/sui/compare/sui-v1.7.2...sui-v1.7.3) (2025-09-26)


### Bug Fixes

* table behavior ([f177039](https://github.com/khsura/sui/commit/f17703993b36a440a9ca96a6aad2a907b7f89d4b))

## [1.7.2](https://github.com/khsura/sui/compare/sui-v1.7.1...sui-v1.7.2) (2025-09-25)


### Bug Fixes

* autocomplete bug ([0d56296](https://github.com/khsura/sui/commit/0d56296232a4257a7c5ed6e63a7c73fa1c460993))

## [1.7.1](https://github.com/khsura/sui/compare/sui-v1.7.0...sui-v1.7.1) (2025-09-25)


### Bug Fixes

* bug ([2ce50a7](https://github.com/khsura/sui/commit/2ce50a7e93d8664364da4387a712a8305dd3acf0))
* bug ([48c1090](https://github.com/khsura/sui/commit/48c1090f57c31eef7921ca9392d3390f107f1e30))

## [1.7.0](https://github.com/khsura/sui/compare/sui-v1.6.0...sui-v1.7.0) (2025-09-22)


### Features

* change style import way ([a93ee76](https://github.com/khsura/sui/commit/a93ee76f37cc462c359fe87fb96750a7dddb5245))


### Bug Fixes

* bug ([950affb](https://github.com/khsura/sui/commit/950affb7a6580cccd70d42e5967d256369ca9dc5))
* checkbox issue ([46a2892](https://github.com/khsura/sui/commit/46a2892916af5c343a5fc5d17c786d04ccb82044))
* import issue ([f117308](https://github.com/khsura/sui/commit/f117308ce0d7e5ff437e110182a05e149ea035e8))
* lodash import issue ([9405b9e](https://github.com/khsura/sui/commit/9405b9e71ddb372fc299e1f0c6e66732e8d1422c))
* table ([14adec0](https://github.com/khsura/sui/commit/14adec04e2f14dc34c5314c1706bee2e93095a7e))

## [1.6.0](https://github.com/khsura/sui/compare/sui-v1.5.1...sui-v1.6.0) (2025-09-15)


### Features

* add autocomplete component ([#70](https://github.com/khsura/sui/issues/70)) ([e98120a](https://github.com/khsura/sui/commit/e98120a1d3983a8c126924c0ddf2767392f4c84e))

## [1.5.1](https://github.com/khsura/sui/compare/sui-v1.5.0...sui-v1.5.1) (2025-06-25)


### Bug Fixes

* add server data table ([a90244b](https://github.com/khsura/sui/commit/a90244bb7686b34219a709b44e1a0390e12dd1c5))

## [1.5.0](https://github.com/khsura/sui/compare/sui-v1.4.2...sui-v1.5.0) (2025-06-24)


### Features

* upgrade issue ([#67](https://github.com/khsura/sui/issues/67)) ([17034d5](https://github.com/khsura/sui/commit/17034d563e3aa4792adacd96c18fb1b2e6acc4ba))

## [1.4.2](https://github.com/khsura/sui/compare/sui-v1.4.1...sui-v1.4.2) (2025-05-30)


### Bug Fixes

* checkbox bug ([742f82a](https://github.com/khsura/sui/commit/742f82a76bbac291fcf9dbafdcb55a601ccce6bb))

## [1.4.1](https://github.com/khsura/sui/compare/sui-v1.4.0...sui-v1.4.1) (2025-05-22)


### Bug Fixes

* bug ([c70993a](https://github.com/khsura/sui/commit/c70993a0e14824bc936c4ea26ff788f1a835b4c5))

## [1.4.0](https://github.com/khsura/sui/compare/sui-v1.3.0...sui-v1.4.0) (2025-05-12)


### Features

* add fixed extension option ([#27](https://github.com/khsura/sui/issues/27)) ([c135d2d](https://github.com/khsura/sui/commit/c135d2d4010d697ec3589b3e7e627cba2ecffe05))
* replace all props by types ([#62](https://github.com/khsura/sui/issues/62)) ([55a6ee1](https://github.com/khsura/sui/commit/55a6ee15bfe0669cc24c42c8e428ebf8b9b01414))
* upgrade sass and other packages ([#45](https://github.com/khsura/sui/issues/45)) ([714fcf6](https://github.com/khsura/sui/commit/714fcf620cb53428f8d3cb17fbe9d60c4439d4fc))


### Bug Fixes

* add change event ([bcab6f8](https://github.com/khsura/sui/commit/bcab6f8d15758bbd6b5fd5d0850f9f5d67aa3a91))
* add some readme file ([93887be](https://github.com/khsura/sui/commit/93887be1dac70cb7ed1c33f219df1522cc216d03))
* appBar related bugs ([ecca84d](https://github.com/khsura/sui/commit/ecca84da28295774c3f9dc1a38cdaa21673e5f3a))
* appBar related issues ([984dca0](https://github.com/khsura/sui/commit/984dca0425eb85ed0381c7442dffe3bdc35df5ad))
* bad codes ([b852b13](https://github.com/khsura/sui/commit/b852b13b87c81b14cfe23cd564a02017d699d7b1))
* bug ([1c3f14f](https://github.com/khsura/sui/commit/1c3f14f196f3611cea81c08e190ac45ee540d8a4))
* bug ([c3196df](https://github.com/khsura/sui/commit/c3196df736143e04203718da2cc25e4fa24bcb9f))
* bug ([0f05423](https://github.com/khsura/sui/commit/0f05423784ee23a59410e8702004a4c14ca52e6c))
* bug ([48660b0](https://github.com/khsura/sui/commit/48660b0b6c77072838d6340163adea9ed7d6803a))
* bug ([ab1765f](https://github.com/khsura/sui/commit/ab1765feb9e1ed4806f5159f95e23ae8f06e704b))
* bug ([3169731](https://github.com/khsura/sui/commit/3169731f9b6ed2c6aa450217d042545ea6b8df04))
* bug ([be831d7](https://github.com/khsura/sui/commit/be831d7c1643b829729a4d4a6f92dc672b0ee850))
* bug ([a4a3b3e](https://github.com/khsura/sui/commit/a4a3b3e31de201edfe89e7c5509bfb37dcf9b6eb))
* bug ([462a9fc](https://github.com/khsura/sui/commit/462a9fc2851aab26df59dc3bc6e2292d7eb894ad))
* bug ([513c69e](https://github.com/khsura/sui/commit/513c69e856c139f10861793b1a6c93cf0b7048d0))
* bug ([181dc62](https://github.com/khsura/sui/commit/181dc6231cbc279a35c9a08b900e0445d3c886c9))
* bug ([1663663](https://github.com/khsura/sui/commit/16636634bfaa370d35e9d9e5186ab50f7167e5c5))
* bug ([5644219](https://github.com/khsura/sui/commit/564421954caa6ac370e035f8910115d3ff7a371d))
* bug ([d82a380](https://github.com/khsura/sui/commit/d82a380b200c82f696b45283ddbc3c9a841c3245))
* bug ([6e9d97d](https://github.com/khsura/sui/commit/6e9d97dd99707a8e8837ea97da8019712175b3bc))
* bug ([e734e02](https://github.com/khsura/sui/commit/e734e0220ee83a65d6d26662f889e50a6634d3f2))
* bug ([11d5593](https://github.com/khsura/sui/commit/11d55939446f8bf5f604a8f8c263172c1e4b06a5))
* bug ([3be0c23](https://github.com/khsura/sui/commit/3be0c23002acacc4ea6c1c24b6c4b197678db097))
* bug ([7e3a51e](https://github.com/khsura/sui/commit/7e3a51eeb2c0a4bb96749996b220b2e999b92dec))
* bug ([276b22f](https://github.com/khsura/sui/commit/276b22ff32178b3f364820b28a6a424257299237))
* bug ([942fc20](https://github.com/khsura/sui/commit/942fc20835b83ef9cdde43ca769a1089430be91a))
* bug ([43b38fa](https://github.com/khsura/sui/commit/43b38fab2525b934ac9ac6ba0fea0c3f4d7f3450))
* bug ([48f2981](https://github.com/khsura/sui/commit/48f29814b5919ec2d7bc9075f79077fcd8ecbbbe))
* bug ([4681c8e](https://github.com/khsura/sui/commit/4681c8e3a97a27cb6137c718b46fc83c612f8865))
* build errors ([b84be9b](https://github.com/khsura/sui/commit/b84be9b061b3e098790e50d6cf3bac416439712f))
* dayjs import bug ([9be23b6](https://github.com/khsura/sui/commit/9be23b63192ffcbdf1811479c4d32b4d6e783d0d))
* dialog etc many bugs ([12b5413](https://github.com/khsura/sui/commit/12b5413a9444683c776b10c4aa0f8a1b69f709f7))
* elevation ([0831788](https://github.com/khsura/sui/commit/0831788bb71ed78d28cc2c3138ce4c7c9c821cba))
* eslint issues ([d3a8aac](https://github.com/khsura/sui/commit/d3a8aace524228efe25c74114a7173ab4b933555))
* font-family of header ([3333bc5](https://github.com/khsura/sui/commit/3333bc5e3e3f4f5195a36f5b74cfa2979f2545af))
* form event ([648d486](https://github.com/khsura/sui/commit/648d48632f6b1c5f2079f04aaa29563e96d7fb2d))
* layout bug ([fb6c1dc](https://github.com/khsura/sui/commit/fb6c1dc1c6043f188561fd9cf75078fdbaeaaa8a))
* menu ([53d21df](https://github.com/khsura/sui/commit/53d21df9eeab1f862c3b852d2f30d1c0b2a3b0ec))
* navigationDrawer issue ([eb401c2](https://github.com/khsura/sui/commit/eb401c24748a13164aaa88c7e7e8a51a23314b8c))
* refactor sCardText, sCardSubtitle ([#12](https://github.com/khsura/sui/issues/12)) ([eb6dfec](https://github.com/khsura/sui/commit/eb6dfeceb34a558c1c97b2653fed03be7862deb2))
* remove third party dependency types ([#23](https://github.com/khsura/sui/issues/23)) ([8fee903](https://github.com/khsura/sui/commit/8fee903c1adb4dc08e227f8452fb732a540e4202))
* remove vue-i18n dependency ([b23145b](https://github.com/khsura/sui/commit/b23145b285915b50595352188984ec04f95cac3d))
* rename package names ([72ac744](https://github.com/khsura/sui/commit/72ac744315485ca662961cc9bd3c073c78bd6030))
* sCardText.vue ([2497574](https://github.com/khsura/sui/commit/249757411eebf7829bc33452fa6f9f61008e4411))
* sCardTitle ([7a7e01e](https://github.com/khsura/sui/commit/7a7e01e4656d8e56120a454737f52ca3aa77d732))
* slide group hydration issue ([989ad69](https://github.com/khsura/sui/commit/989ad69e95a018e2aa8e5a7ee0c2792e44afeaed))
* sSelect style error ([3ee88a2](https://github.com/khsura/sui/commit/3ee88a214dd9612618abfa6079dce7047a921724))
* ssr issue ([6524d32](https://github.com/khsura/sui/commit/6524d327e897a2ab049827f591070b6c405e6203))
* ssr issue ([e543875](https://github.com/khsura/sui/commit/e5438756f53b321caee2b2aedf7deef85548ee37))
* switch issue ([afb7f02](https://github.com/khsura/sui/commit/afb7f024ce0cad244379bdae3a0d413ae8777ae0))
* test ([35d105a](https://github.com/khsura/sui/commit/35d105a77088e2d6f8d4d97e8b36265c47e8023e))
* test code ([429a4b2](https://github.com/khsura/sui/commit/429a4b2c72706fd577af9b24ce3278ff552f17ca))
* textarea model type ([9199d71](https://github.com/khsura/sui/commit/9199d71a62010de8d3bc65b3da2f658981701250))
* tooltip bug ([80a6435](https://github.com/khsura/sui/commit/80a64354648a9d83b978400589e66f1b56dd4248))
* upgrade eslint and others, fix related bugs ([bd9f088](https://github.com/khsura/sui/commit/bd9f088f993a602e32cd5e8acce8f1825925d6c9))
* upgrade packages ([11e3452](https://github.com/khsura/sui/commit/11e3452be6518df62d52d3f00b68ba43ab2d9fbc))
* version ([8963dfb](https://github.com/khsura/sui/commit/8963dfb408ac1622949af1e578b1cd303b1588d7))

## [1.3.0-beta-2](https://github.com/khsura/sui/compare/sui-v1.2.12-beta-2...sui-v1.3.0-beta-2) (2025-05-12)


### Features

* add fixed extension option ([#27](https://github.com/khsura/sui/issues/27)) ([c135d2d](https://github.com/khsura/sui/commit/c135d2d4010d697ec3589b3e7e627cba2ecffe05))
* replace all props by types ([#62](https://github.com/khsura/sui/issues/62)) ([55a6ee1](https://github.com/khsura/sui/commit/55a6ee15bfe0669cc24c42c8e428ebf8b9b01414))
* upgrade sass and other packages ([#45](https://github.com/khsura/sui/issues/45)) ([714fcf6](https://github.com/khsura/sui/commit/714fcf620cb53428f8d3cb17fbe9d60c4439d4fc))


### Bug Fixes

* add change event ([bcab6f8](https://github.com/khsura/sui/commit/bcab6f8d15758bbd6b5fd5d0850f9f5d67aa3a91))
* add some readme file ([93887be](https://github.com/khsura/sui/commit/93887be1dac70cb7ed1c33f219df1522cc216d03))
* appBar related bugs ([ecca84d](https://github.com/khsura/sui/commit/ecca84da28295774c3f9dc1a38cdaa21673e5f3a))
* appBar related issues ([984dca0](https://github.com/khsura/sui/commit/984dca0425eb85ed0381c7442dffe3bdc35df5ad))
* bad codes ([b852b13](https://github.com/khsura/sui/commit/b852b13b87c81b14cfe23cd564a02017d699d7b1))
* bug ([1c3f14f](https://github.com/khsura/sui/commit/1c3f14f196f3611cea81c08e190ac45ee540d8a4))
* bug ([c3196df](https://github.com/khsura/sui/commit/c3196df736143e04203718da2cc25e4fa24bcb9f))
* bug ([0f05423](https://github.com/khsura/sui/commit/0f05423784ee23a59410e8702004a4c14ca52e6c))
* bug ([48660b0](https://github.com/khsura/sui/commit/48660b0b6c77072838d6340163adea9ed7d6803a))
* bug ([ab1765f](https://github.com/khsura/sui/commit/ab1765feb9e1ed4806f5159f95e23ae8f06e704b))
* bug ([3169731](https://github.com/khsura/sui/commit/3169731f9b6ed2c6aa450217d042545ea6b8df04))
* bug ([be831d7](https://github.com/khsura/sui/commit/be831d7c1643b829729a4d4a6f92dc672b0ee850))
* bug ([a4a3b3e](https://github.com/khsura/sui/commit/a4a3b3e31de201edfe89e7c5509bfb37dcf9b6eb))
* bug ([462a9fc](https://github.com/khsura/sui/commit/462a9fc2851aab26df59dc3bc6e2292d7eb894ad))
* bug ([513c69e](https://github.com/khsura/sui/commit/513c69e856c139f10861793b1a6c93cf0b7048d0))
* bug ([181dc62](https://github.com/khsura/sui/commit/181dc6231cbc279a35c9a08b900e0445d3c886c9))
* bug ([1663663](https://github.com/khsura/sui/commit/16636634bfaa370d35e9d9e5186ab50f7167e5c5))
* bug ([5644219](https://github.com/khsura/sui/commit/564421954caa6ac370e035f8910115d3ff7a371d))
* bug ([d82a380](https://github.com/khsura/sui/commit/d82a380b200c82f696b45283ddbc3c9a841c3245))
* bug ([6e9d97d](https://github.com/khsura/sui/commit/6e9d97dd99707a8e8837ea97da8019712175b3bc))
* bug ([e734e02](https://github.com/khsura/sui/commit/e734e0220ee83a65d6d26662f889e50a6634d3f2))
* bug ([11d5593](https://github.com/khsura/sui/commit/11d55939446f8bf5f604a8f8c263172c1e4b06a5))
* bug ([3be0c23](https://github.com/khsura/sui/commit/3be0c23002acacc4ea6c1c24b6c4b197678db097))
* bug ([7e3a51e](https://github.com/khsura/sui/commit/7e3a51eeb2c0a4bb96749996b220b2e999b92dec))
* bug ([276b22f](https://github.com/khsura/sui/commit/276b22ff32178b3f364820b28a6a424257299237))
* bug ([942fc20](https://github.com/khsura/sui/commit/942fc20835b83ef9cdde43ca769a1089430be91a))
* bug ([43b38fa](https://github.com/khsura/sui/commit/43b38fab2525b934ac9ac6ba0fea0c3f4d7f3450))
* bug ([48f2981](https://github.com/khsura/sui/commit/48f29814b5919ec2d7bc9075f79077fcd8ecbbbe))
* bug ([4681c8e](https://github.com/khsura/sui/commit/4681c8e3a97a27cb6137c718b46fc83c612f8865))
* build errors ([b84be9b](https://github.com/khsura/sui/commit/b84be9b061b3e098790e50d6cf3bac416439712f))
* dayjs import bug ([9be23b6](https://github.com/khsura/sui/commit/9be23b63192ffcbdf1811479c4d32b4d6e783d0d))
* dialog etc many bugs ([12b5413](https://github.com/khsura/sui/commit/12b5413a9444683c776b10c4aa0f8a1b69f709f7))
* elevation ([0831788](https://github.com/khsura/sui/commit/0831788bb71ed78d28cc2c3138ce4c7c9c821cba))
* eslint issues ([d3a8aac](https://github.com/khsura/sui/commit/d3a8aace524228efe25c74114a7173ab4b933555))
* font-family of header ([3333bc5](https://github.com/khsura/sui/commit/3333bc5e3e3f4f5195a36f5b74cfa2979f2545af))
* form event ([648d486](https://github.com/khsura/sui/commit/648d48632f6b1c5f2079f04aaa29563e96d7fb2d))
* layout bug ([fb6c1dc](https://github.com/khsura/sui/commit/fb6c1dc1c6043f188561fd9cf75078fdbaeaaa8a))
* menu ([53d21df](https://github.com/khsura/sui/commit/53d21df9eeab1f862c3b852d2f30d1c0b2a3b0ec))
* navigationDrawer issue ([eb401c2](https://github.com/khsura/sui/commit/eb401c24748a13164aaa88c7e7e8a51a23314b8c))
* refactor sCardText, sCardSubtitle ([#12](https://github.com/khsura/sui/issues/12)) ([eb6dfec](https://github.com/khsura/sui/commit/eb6dfeceb34a558c1c97b2653fed03be7862deb2))
* remove third party dependency types ([#23](https://github.com/khsura/sui/issues/23)) ([8fee903](https://github.com/khsura/sui/commit/8fee903c1adb4dc08e227f8452fb732a540e4202))
* remove vue-i18n dependency ([b23145b](https://github.com/khsura/sui/commit/b23145b285915b50595352188984ec04f95cac3d))
* rename package names ([72ac744](https://github.com/khsura/sui/commit/72ac744315485ca662961cc9bd3c073c78bd6030))
* sCardText.vue ([2497574](https://github.com/khsura/sui/commit/249757411eebf7829bc33452fa6f9f61008e4411))
* sCardTitle ([7a7e01e](https://github.com/khsura/sui/commit/7a7e01e4656d8e56120a454737f52ca3aa77d732))
* slide group hydration issue ([989ad69](https://github.com/khsura/sui/commit/989ad69e95a018e2aa8e5a7ee0c2792e44afeaed))
* sSelect style error ([3ee88a2](https://github.com/khsura/sui/commit/3ee88a214dd9612618abfa6079dce7047a921724))
* ssr issue ([6524d32](https://github.com/khsura/sui/commit/6524d327e897a2ab049827f591070b6c405e6203))
* ssr issue ([e543875](https://github.com/khsura/sui/commit/e5438756f53b321caee2b2aedf7deef85548ee37))
* switch issue ([afb7f02](https://github.com/khsura/sui/commit/afb7f024ce0cad244379bdae3a0d413ae8777ae0))
* test ([35d105a](https://github.com/khsura/sui/commit/35d105a77088e2d6f8d4d97e8b36265c47e8023e))
* test code ([429a4b2](https://github.com/khsura/sui/commit/429a4b2c72706fd577af9b24ce3278ff552f17ca))
* textarea model type ([9199d71](https://github.com/khsura/sui/commit/9199d71a62010de8d3bc65b3da2f658981701250))
* tooltip bug ([80a6435](https://github.com/khsura/sui/commit/80a64354648a9d83b978400589e66f1b56dd4248))
* upgrade eslint and others, fix related bugs ([bd9f088](https://github.com/khsura/sui/commit/bd9f088f993a602e32cd5e8acce8f1825925d6c9))
* upgrade packages ([11e3452](https://github.com/khsura/sui/commit/11e3452be6518df62d52d3f00b68ba43ab2d9fbc))

## [1.2.11](https://github.com/khsura/sui/compare/sui-v1.2.10...sui-v1.2.11) (2025-04-03)


### Bug Fixes

* bug ([1c3f14f](https://github.com/khsura/sui/commit/1c3f14f196f3611cea81c08e190ac45ee540d8a4))

## [1.2.10](https://github.com/khsura/sui/compare/sui-v1.2.9...sui-v1.2.10) (2025-04-03)


### Bug Fixes

* bug ([c3196df](https://github.com/khsura/sui/commit/c3196df736143e04203718da2cc25e4fa24bcb9f))

## [1.2.9](https://github.com/khsura/sui/compare/sui-v1.2.8...sui-v1.2.9) (2025-04-03)


### Bug Fixes

* bug ([0f05423](https://github.com/khsura/sui/commit/0f05423784ee23a59410e8702004a4c14ca52e6c))

## [1.2.8](https://github.com/khsura/sui/compare/sui-v1.2.7...sui-v1.2.8) (2025-04-03)


### Bug Fixes

* navigationDrawer issue ([eb401c2](https://github.com/khsura/sui/commit/eb401c24748a13164aaa88c7e7e8a51a23314b8c))

## [1.2.7](https://github.com/khsura/sui/compare/sui-v1.2.6...sui-v1.2.7) (2025-03-29)


### Bug Fixes

* dayjs import bug ([9be23b6](https://github.com/khsura/sui/commit/9be23b63192ffcbdf1811479c4d32b4d6e783d0d))

## [1.2.6](https://github.com/khsura/sui/compare/sui-v1.2.5...sui-v1.2.6) (2025-03-29)


### Bug Fixes

* upgrade packages ([11e3452](https://github.com/khsura/sui/commit/11e3452be6518df62d52d3f00b68ba43ab2d9fbc))

## [1.2.5](https://github.com/khsura/sui/compare/sui-v1.2.4...sui-v1.2.5) (2025-03-22)


### Bug Fixes

* upgrade eslint and others, fix related bugs ([bd9f088](https://github.com/khsura/sui/commit/bd9f088f993a602e32cd5e8acce8f1825925d6c9))

## [1.2.4](https://github.com/khsura/sui/compare/sui-v1.2.3...sui-v1.2.4) (2025-03-22)


### Bug Fixes

* textarea model type ([9199d71](https://github.com/khsura/sui/commit/9199d71a62010de8d3bc65b3da2f658981701250))

## [1.2.3](https://github.com/khsura/sui/compare/sui-v1.2.2...sui-v1.2.3) (2025-03-22)


### Bug Fixes

* bug ([48660b0](https://github.com/khsura/sui/commit/48660b0b6c77072838d6340163adea9ed7d6803a))

## [1.2.2](https://github.com/khsura/sui/compare/sui-v1.2.1...sui-v1.2.2) (2025-03-09)


### Bug Fixes

* bug ([ab1765f](https://github.com/khsura/sui/commit/ab1765feb9e1ed4806f5159f95e23ae8f06e704b))

## [1.2.1](https://github.com/khsura/sui/compare/sui-v1.2.0...sui-v1.2.1) (2025-03-06)


### Bug Fixes

* ssr issue ([6524d32](https://github.com/khsura/sui/commit/6524d327e897a2ab049827f591070b6c405e6203))

## [1.2.0](https://github.com/khsura/sui/compare/sui-v1.1.17...sui-v1.2.0) (2025-03-06)


### Features

* add fixed extension option ([#27](https://github.com/khsura/sui/issues/27)) ([c135d2d](https://github.com/khsura/sui/commit/c135d2d4010d697ec3589b3e7e627cba2ecffe05))
* upgrade sass and other packages ([#45](https://github.com/khsura/sui/issues/45)) ([714fcf6](https://github.com/khsura/sui/commit/714fcf620cb53428f8d3cb17fbe9d60c4439d4fc))


### Bug Fixes

* add change event ([bcab6f8](https://github.com/khsura/sui/commit/bcab6f8d15758bbd6b5fd5d0850f9f5d67aa3a91))
* add some readme file ([93887be](https://github.com/khsura/sui/commit/93887be1dac70cb7ed1c33f219df1522cc216d03))
* appBar related bugs ([ecca84d](https://github.com/khsura/sui/commit/ecca84da28295774c3f9dc1a38cdaa21673e5f3a))
* appBar related issues ([984dca0](https://github.com/khsura/sui/commit/984dca0425eb85ed0381c7442dffe3bdc35df5ad))
* bad codes ([b852b13](https://github.com/khsura/sui/commit/b852b13b87c81b14cfe23cd564a02017d699d7b1))
* bug ([3169731](https://github.com/khsura/sui/commit/3169731f9b6ed2c6aa450217d042545ea6b8df04))
* bug ([be831d7](https://github.com/khsura/sui/commit/be831d7c1643b829729a4d4a6f92dc672b0ee850))
* bug ([a4a3b3e](https://github.com/khsura/sui/commit/a4a3b3e31de201edfe89e7c5509bfb37dcf9b6eb))
* bug ([462a9fc](https://github.com/khsura/sui/commit/462a9fc2851aab26df59dc3bc6e2292d7eb894ad))
* bug ([513c69e](https://github.com/khsura/sui/commit/513c69e856c139f10861793b1a6c93cf0b7048d0))
* bug ([181dc62](https://github.com/khsura/sui/commit/181dc6231cbc279a35c9a08b900e0445d3c886c9))
* bug ([1663663](https://github.com/khsura/sui/commit/16636634bfaa370d35e9d9e5186ab50f7167e5c5))
* bug ([5644219](https://github.com/khsura/sui/commit/564421954caa6ac370e035f8910115d3ff7a371d))
* bug ([d82a380](https://github.com/khsura/sui/commit/d82a380b200c82f696b45283ddbc3c9a841c3245))
* bug ([6e9d97d](https://github.com/khsura/sui/commit/6e9d97dd99707a8e8837ea97da8019712175b3bc))
* bug ([e734e02](https://github.com/khsura/sui/commit/e734e0220ee83a65d6d26662f889e50a6634d3f2))
* bug ([11d5593](https://github.com/khsura/sui/commit/11d55939446f8bf5f604a8f8c263172c1e4b06a5))
* bug ([3be0c23](https://github.com/khsura/sui/commit/3be0c23002acacc4ea6c1c24b6c4b197678db097))
* bug ([7e3a51e](https://github.com/khsura/sui/commit/7e3a51eeb2c0a4bb96749996b220b2e999b92dec))
* bug ([276b22f](https://github.com/khsura/sui/commit/276b22ff32178b3f364820b28a6a424257299237))
* bug ([942fc20](https://github.com/khsura/sui/commit/942fc20835b83ef9cdde43ca769a1089430be91a))
* bug ([43b38fa](https://github.com/khsura/sui/commit/43b38fab2525b934ac9ac6ba0fea0c3f4d7f3450))
* bug ([48f2981](https://github.com/khsura/sui/commit/48f29814b5919ec2d7bc9075f79077fcd8ecbbbe))
* bug ([4681c8e](https://github.com/khsura/sui/commit/4681c8e3a97a27cb6137c718b46fc83c612f8865))
* build errors ([b84be9b](https://github.com/khsura/sui/commit/b84be9b061b3e098790e50d6cf3bac416439712f))
* dialog etc many bugs ([12b5413](https://github.com/khsura/sui/commit/12b5413a9444683c776b10c4aa0f8a1b69f709f7))
* elevation ([0831788](https://github.com/khsura/sui/commit/0831788bb71ed78d28cc2c3138ce4c7c9c821cba))
* eslint issues ([d3a8aac](https://github.com/khsura/sui/commit/d3a8aace524228efe25c74114a7173ab4b933555))
* font-family of header ([3333bc5](https://github.com/khsura/sui/commit/3333bc5e3e3f4f5195a36f5b74cfa2979f2545af))
* form event ([648d486](https://github.com/khsura/sui/commit/648d48632f6b1c5f2079f04aaa29563e96d7fb2d))
* layout bug ([fb6c1dc](https://github.com/khsura/sui/commit/fb6c1dc1c6043f188561fd9cf75078fdbaeaaa8a))
* menu ([53d21df](https://github.com/khsura/sui/commit/53d21df9eeab1f862c3b852d2f30d1c0b2a3b0ec))
* refactor sCardText, sCardSubtitle ([#12](https://github.com/khsura/sui/issues/12)) ([eb6dfec](https://github.com/khsura/sui/commit/eb6dfeceb34a558c1c97b2653fed03be7862deb2))
* remove third party dependency types ([#23](https://github.com/khsura/sui/issues/23)) ([8fee903](https://github.com/khsura/sui/commit/8fee903c1adb4dc08e227f8452fb732a540e4202))
* remove vue-i18n dependency ([b23145b](https://github.com/khsura/sui/commit/b23145b285915b50595352188984ec04f95cac3d))
* rename package names ([72ac744](https://github.com/khsura/sui/commit/72ac744315485ca662961cc9bd3c073c78bd6030))
* sCardText.vue ([2497574](https://github.com/khsura/sui/commit/249757411eebf7829bc33452fa6f9f61008e4411))
* sCardTitle ([7a7e01e](https://github.com/khsura/sui/commit/7a7e01e4656d8e56120a454737f52ca3aa77d732))
* slide group hydration issue ([989ad69](https://github.com/khsura/sui/commit/989ad69e95a018e2aa8e5a7ee0c2792e44afeaed))
* sSelect style error ([3ee88a2](https://github.com/khsura/sui/commit/3ee88a214dd9612618abfa6079dce7047a921724))
* ssr issue ([e543875](https://github.com/khsura/sui/commit/e5438756f53b321caee2b2aedf7deef85548ee37))
* switch issue ([afb7f02](https://github.com/khsura/sui/commit/afb7f024ce0cad244379bdae3a0d413ae8777ae0))
* test ([35d105a](https://github.com/khsura/sui/commit/35d105a77088e2d6f8d4d97e8b36265c47e8023e))
* test code ([429a4b2](https://github.com/khsura/sui/commit/429a4b2c72706fd577af9b24ce3278ff552f17ca))
* tooltip bug ([80a6435](https://github.com/khsura/sui/commit/80a64354648a9d83b978400589e66f1b56dd4248))

## [1.1.16](https://github.com/khsura/sui/compare/sui-v1.1.15...sui-v1.1.16) (2024-12-27)


### Bug Fixes

* sSelect style error ([3ee88a2](https://github.com/khsura/sui/commit/3ee88a214dd9612618abfa6079dce7047a921724))

## [1.1.15](https://github.com/khsura/sui/compare/sui-v1.1.14...sui-v1.1.15) (2024-12-19)


### Bug Fixes

* bug ([3169731](https://github.com/khsura/sui/commit/3169731f9b6ed2c6aa450217d042545ea6b8df04))

## [1.1.14](https://github.com/khsura/sui/compare/sui-v1.1.13...sui-v1.1.14) (2024-12-03)


### Bug Fixes

* bug ([be831d7](https://github.com/khsura/sui/commit/be831d7c1643b829729a4d4a6f92dc672b0ee850))

## [1.1.13](https://github.com/khsura/sui/compare/sui-v1.1.12...sui-v1.1.13) (2024-12-03)


### Bug Fixes

* bug ([a4a3b3e](https://github.com/khsura/sui/commit/a4a3b3e31de201edfe89e7c5509bfb37dcf9b6eb))

## [1.1.12](https://github.com/khsura/sui/compare/sui-v1.1.11...sui-v1.1.12) (2024-12-03)


### Bug Fixes

* bug ([462a9fc](https://github.com/khsura/sui/commit/462a9fc2851aab26df59dc3bc6e2292d7eb894ad))

## [1.1.11](https://github.com/khsura/sui/compare/sui-v1.1.10...sui-v1.1.11) (2024-12-03)


### Bug Fixes

* add change event ([bcab6f8](https://github.com/khsura/sui/commit/bcab6f8d15758bbd6b5fd5d0850f9f5d67aa3a91))

## [1.1.10](https://github.com/khsura/sui/compare/sui-v1.1.9...sui-v1.1.10) (2024-11-21)


### Bug Fixes

* font-family of header ([3333bc5](https://github.com/khsura/sui/commit/3333bc5e3e3f4f5195a36f5b74cfa2979f2545af))

## [1.1.9](https://github.com/khsura/sui/compare/sui-v1.1.8...sui-v1.1.9) (2024-11-15)


### Bug Fixes

* form event ([648d486](https://github.com/khsura/sui/commit/648d48632f6b1c5f2079f04aaa29563e96d7fb2d))

## [1.1.8](https://github.com/khsura/sui/compare/sui-v1.1.7...sui-v1.1.8) (2024-09-30)


### Bug Fixes

* bug ([513c69e](https://github.com/khsura/sui/commit/513c69e856c139f10861793b1a6c93cf0b7048d0))

## [1.1.7](https://github.com/khsura/sui/compare/sui-v1.1.6...sui-v1.1.7) (2024-09-30)


### Bug Fixes

* remove vue-i18n dependency ([b23145b](https://github.com/khsura/sui/commit/b23145b285915b50595352188984ec04f95cac3d))

## [1.1.6](https://github.com/khsura/sui/compare/sui-v1.1.5...sui-v1.1.6) (2024-09-30)


### Bug Fixes

* bug ([181dc62](https://github.com/khsura/sui/commit/181dc6231cbc279a35c9a08b900e0445d3c886c9))

## [1.1.5](https://github.com/khsura/sui/compare/sui-v1.1.4...sui-v1.1.5) (2024-09-23)


### Bug Fixes

* ssr issue ([e543875](https://github.com/khsura/sui/commit/e5438756f53b321caee2b2aedf7deef85548ee37))

## [1.1.4](https://github.com/khsura/sui/compare/sui-v1.1.3...sui-v1.1.4) (2024-09-23)


### Bug Fixes

* bug ([1663663](https://github.com/khsura/sui/commit/16636634bfaa370d35e9d9e5186ab50f7167e5c5))

## [1.1.3](https://github.com/khsura/sui/compare/sui-v1.1.2...sui-v1.1.3) (2024-09-23)


### Bug Fixes

* appBar related issues ([984dca0](https://github.com/khsura/sui/commit/984dca0425eb85ed0381c7442dffe3bdc35df5ad))

## [1.1.2](https://github.com/khsura/sui/compare/sui-v1.1.1...sui-v1.1.2) (2024-09-18)


### Bug Fixes

* bug ([5644219](https://github.com/khsura/sui/commit/564421954caa6ac370e035f8910115d3ff7a371d))

## [1.1.1](https://github.com/khsura/sui/compare/sui-v1.1.0...sui-v1.1.1) (2024-09-18)


### Bug Fixes

* bug ([d82a380](https://github.com/khsura/sui/commit/d82a380b200c82f696b45283ddbc3c9a841c3245))

## [1.1.0](https://github.com/khsura/sui/compare/sui-v1.0.14...sui-v1.1.0) (2024-09-18)


### Features

* add fixed extension option ([#27](https://github.com/khsura/sui/issues/27)) ([c135d2d](https://github.com/khsura/sui/commit/c135d2d4010d697ec3589b3e7e627cba2ecffe05))

## [1.0.14](https://github.com/khsura/sui/compare/sui-v1.0.13...sui-v1.0.14) (2024-09-16)


### Bug Fixes

* bug ([6e9d97d](https://github.com/khsura/sui/commit/6e9d97dd99707a8e8837ea97da8019712175b3bc))

## [1.0.13](https://github.com/khsura/sui/compare/sui-v1.0.12...sui-v1.0.13) (2024-08-17)


### Bug Fixes

* elevation ([0831788](https://github.com/khsura/sui/commit/0831788bb71ed78d28cc2c3138ce4c7c9c821cba))

## [1.0.12](https://github.com/khsura/sui/compare/sui-v1.0.11...sui-v1.0.12) (2024-08-16)


### Bug Fixes

* remove third party dependency types ([#23](https://github.com/khsura/sui/issues/23)) ([8fee903](https://github.com/khsura/sui/commit/8fee903c1adb4dc08e227f8452fb732a540e4202))

## [1.0.11](https://github.com/khsura/sui/compare/sui-v1.0.10...sui-v1.0.11) (2024-08-15)


### Bug Fixes

* add some readme file ([93887be](https://github.com/khsura/sui/commit/93887be1dac70cb7ed1c33f219df1522cc216d03))

## [1.0.10](https://github.com/khsura/sui/compare/sui-v1.0.9...sui-v1.0.10) (2024-08-15)


### Bug Fixes

* slide group hydration issue ([989ad69](https://github.com/khsura/sui/commit/989ad69e95a018e2aa8e5a7ee0c2792e44afeaed))

## [1.0.9](https://github.com/khsura/sui/compare/sui-v1.0.8...sui-v1.0.9) (2024-08-13)


### Bug Fixes

* dialog etc many bugs ([12b5413](https://github.com/khsura/sui/commit/12b5413a9444683c776b10c4aa0f8a1b69f709f7))
* eslint issues ([d3a8aac](https://github.com/khsura/sui/commit/d3a8aace524228efe25c74114a7173ab4b933555))
* test ([35d105a](https://github.com/khsura/sui/commit/35d105a77088e2d6f8d4d97e8b36265c47e8023e))

## [1.0.8](https://github.com/khsura/sui/compare/sui-v1.0.7...sui-v1.0.8) (2024-08-03)


### Bug Fixes

* switch issue ([afb7f02](https://github.com/khsura/sui/commit/afb7f024ce0cad244379bdae3a0d413ae8777ae0))

## [1.0.7](https://github.com/khsura/sui/compare/sui-v1.0.6...sui-v1.0.7) (2024-08-02)


### Bug Fixes

* appBar related bugs ([ecca84d](https://github.com/khsura/sui/commit/ecca84da28295774c3f9dc1a38cdaa21673e5f3a))

## [1.0.6](https://github.com/khsura/sui/compare/sui-v1.0.5...sui-v1.0.6) (2024-07-19)


### Bug Fixes

* bug ([e734e02](https://github.com/khsura/sui/commit/e734e0220ee83a65d6d26662f889e50a6634d3f2))

## [1.0.5](https://github.com/khsura/sui/compare/sui-v1.0.4...sui-v1.0.5) (2024-07-18)


### Bug Fixes

* bug ([11d5593](https://github.com/khsura/sui/commit/11d55939446f8bf5f604a8f8c263172c1e4b06a5))
* bug ([3be0c23](https://github.com/khsura/sui/commit/3be0c23002acacc4ea6c1c24b6c4b197678db097))
* layout bug ([fb6c1dc](https://github.com/khsura/sui/commit/fb6c1dc1c6043f188561fd9cf75078fdbaeaaa8a))

## [1.0.4](https://github.com/khsura/sui/compare/sui-v1.0.3...sui-v1.0.4) (2024-05-25)


### Bug Fixes

* bad codes ([b852b13](https://github.com/khsura/sui/commit/b852b13b87c81b14cfe23cd564a02017d699d7b1))
* bug ([7e3a51e](https://github.com/khsura/sui/commit/7e3a51eeb2c0a4bb96749996b220b2e999b92dec))
* bug ([942fc20](https://github.com/khsura/sui/commit/942fc20835b83ef9cdde43ca769a1089430be91a))
* bug ([43b38fa](https://github.com/khsura/sui/commit/43b38fab2525b934ac9ac6ba0fea0c3f4d7f3450))
* bug ([48f2981](https://github.com/khsura/sui/commit/48f29814b5919ec2d7bc9075f79077fcd8ecbbbe))
* bug ([4681c8e](https://github.com/khsura/sui/commit/4681c8e3a97a27cb6137c718b46fc83c612f8865))
* build errors ([b84be9b](https://github.com/khsura/sui/commit/b84be9b061b3e098790e50d6cf3bac416439712f))
* menu ([53d21df](https://github.com/khsura/sui/commit/53d21df9eeab1f862c3b852d2f30d1c0b2a3b0ec))
* refactor sCardText, sCardSubtitle ([#12](https://github.com/khsura/sui/issues/12)) ([eb6dfec](https://github.com/khsura/sui/commit/eb6dfeceb34a558c1c97b2653fed03be7862deb2))
* rename package names ([72ac744](https://github.com/khsura/sui/commit/72ac744315485ca662961cc9bd3c073c78bd6030))
* sCardText.vue ([2497574](https://github.com/khsura/sui/commit/249757411eebf7829bc33452fa6f9f61008e4411))
* sCardTitle ([7a7e01e](https://github.com/khsura/sui/commit/7a7e01e4656d8e56120a454737f52ca3aa77d732))
* test code ([429a4b2](https://github.com/khsura/sui/commit/429a4b2c72706fd577af9b24ce3278ff552f17ca))
* tooltip bug ([80a6435](https://github.com/khsura/sui/commit/80a64354648a9d83b978400589e66f1b56dd4248))

## [1.0.3](https://github.com/sura0111/sui/compare/app-v1.0.2...app-v1.0.3) (2024-05-24)


### Bug Fixes

* sCardTitle ([7a7e01e](https://github.com/sura0111/sui/commit/7a7e01e4656d8e56120a454737f52ca3aa77d732))

## [1.0.2](https://github.com/sura0111/sui/compare/app-v1.0.1...app-v1.0.2) (2024-05-24)


### Bug Fixes

* sCardText.vue ([2497574](https://github.com/sura0111/sui/commit/249757411eebf7829bc33452fa6f9f61008e4411))

## [1.0.1](https://github.com/sura0111/sui/compare/app-v1.0.0...app-v1.0.1) (2024-05-24)


### Bug Fixes

* bug ([942fc20](https://github.com/sura0111/sui/commit/942fc20835b83ef9cdde43ca769a1089430be91a))

## 1.0.0 (2024-05-24)


### Bug Fixes

* bad codes ([b852b13](https://github.com/sura0111/sui/commit/b852b13b87c81b14cfe23cd564a02017d699d7b1))
* bug ([43b38fa](https://github.com/sura0111/sui/commit/43b38fab2525b934ac9ac6ba0fea0c3f4d7f3450))
* bug ([48f2981](https://github.com/sura0111/sui/commit/48f29814b5919ec2d7bc9075f79077fcd8ecbbbe))
* bug ([4681c8e](https://github.com/sura0111/sui/commit/4681c8e3a97a27cb6137c718b46fc83c612f8865))
* build errors ([b84be9b](https://github.com/sura0111/sui/commit/b84be9b061b3e098790e50d6cf3bac416439712f))
* menu ([53d21df](https://github.com/sura0111/sui/commit/53d21df9eeab1f862c3b852d2f30d1c0b2a3b0ec))
* test code ([429a4b2](https://github.com/sura0111/sui/commit/429a4b2c72706fd577af9b24ce3278ff552f17ca))
* tooltip bug ([80a6435](https://github.com/sura0111/sui/commit/80a64354648a9d83b978400589e66f1b56dd4248))
