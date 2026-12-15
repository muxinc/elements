# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [0.22.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.21.0...@mux/mux-video@0.22.0) (2024-10-24)


### Features

* **playback-core, mux-video, mux-audio, mux-video-react, mux-audio-react, mux-player, mux-player-react:** Add asset start and end time props and attrs. ([#1002](https://github.com/muxinc/elements/issues/1002)) ([99a0726](https://github.com/muxinc/elements/commit/99a07268cfa78ee026a0ee7b7f9af90fcf3feb4c))
* **playback-core:** error handling rearchitecture (including more granular and DRM error cases)  ([4d0b670](https://github.com/muxinc/elements/commit/4d0b670eacb57f44891fab781941dab6e97e06fe))





# [0.21.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.20.2...@mux/mux-video@0.21.0) (2024-09-20)


### Bug Fixes

* chapters and cuepoints interface doesnt reflect internal types ([#977](https://github.com/muxinc/elements/issues/977)) ([e3eadec](https://github.com/muxinc/elements/commit/e3eadec050160ed44f01b91b4a49e84cce9188fc)), closes [#947](https://github.com/muxinc/elements/issues/947)


### Features

* **mux-player, mux-player-react, mux-video:** cast custom data ([2722b6e](https://github.com/muxinc/elements/commit/2722b6ea6c5497c0bd0a28fd1732bd0b9c2474b6))





## [0.31.7](https://github.com/muxinc/elements/compare/@mux/mux-video@0.31.6...@mux/mux-video@0.31.7) (2026-12-15)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.36.1 to 0.36.2

## [0.31.6](https://github.com/muxinc/elements/compare/@mux/mux-video@0.31.5...@mux/mux-video@0.31.6) (2026-10-23)


### Bug Fixes

* **deps:** bump custom-media-element, castable-video and media-chrome ([#1379](https://github.com/muxinc/elements/issues/1379)) ([1aaa023](https://github.com/muxinc/elements/commit/1aaa0239e862d9fede12d496fa97d8714ba981fc))
* harden attribute and message handling in mux-video, mux-uploader and mux-player ([#1374](https://github.com/muxinc/elements/issues/1374)) ([a0871d6](https://github.com/muxinc/elements/commit/a0871d6c3e01cd74b6921f3e40caba30a2f8ad73))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.36.0 to 0.36.1

## [0.31.5](https://github.com/muxinc/elements/compare/@mux/mux-video@0.31.4...@mux/mux-video@0.31.5) (2026-10-02)


### Bug Fixes

* bump @mux/mux-data-google-ima from 0.3.4 to 0.3.17 ([#1324](https://github.com/muxinc/elements/issues/1324)) ([5c96dac](https://github.com/muxinc/elements/commit/5c96dacfd74471fdeff8bf60dd2c13199458e1b5))
* bump the prod-dependencies group across 1 directory with 2 updates ([#1336](https://github.com/muxinc/elements/issues/1336)) ([9176ea2](https://github.com/muxinc/elements/commit/9176ea2d6f46fd87fb13ecf40cf57df1077432d9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.35.4 to 0.36.0

## [0.31.4](https://github.com/muxinc/elements/compare/@mux/mux-video@0.31.3...@mux/mux-video@0.31.4) (2026-09-15)


### Bug Fixes

* bumped hls.js version ([#1357](https://github.com/muxinc/elements/issues/1357)) ([6a7528a](https://github.com/muxinc/elements/commit/6a7528ae74454d53f15c02443a372a7b9384ca44))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.35.3 to 0.35.4

## [0.31.3](https://github.com/muxinc/elements/compare/@mux/mux-video@0.31.2...@mux/mux-video@0.31.3) (2026-09-09)


### Bug Fixes

* make disableCookies reactive ([#1349](https://github.com/muxinc/elements/issues/1349)) ([cff2c35](https://github.com/muxinc/elements/commit/cff2c352bf84b7cff0752ddd70bf1c31f90002a3))
* **mux-video, mux-audio:** don't re-derive src when the element doesn't own the playback id ([#1352](https://github.com/muxinc/elements/issues/1352)) ([4ba2579](https://github.com/muxinc/elements/commit/4ba2579f6bb7abed4b94b6e1740dc682725c742e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.35.2 to 0.35.3

## [0.31.2](https://github.com/muxinc/elements/compare/@mux/mux-video@0.31.1...@mux/mux-video@0.31.2) (2026-07-23)


### Bug Fixes

* Add Network interruption recovery ([#1344](https://github.com/muxinc/elements/issues/1344)) ([d86d4e1](https://github.com/muxinc/elements/commit/d86d4e1360719927ebac1d632afb1cbb13f19dd5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.35.1 to 0.35.2

## [0.31.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.31.0...@mux/mux-video@0.31.1) (2026-05-14)


### Bug Fixes

* Added a warning when tracks are being added before player init ([#1317](https://github.com/muxinc/elements/issues/1317)) ([095f04c](https://github.com/muxinc/elements/commit/095f04ca9a2f19001f6cec6ae5d4100e54ecd4a5))
* resolve TypeScript errors with moduleResolution nodenext and skipLibCheck false ([#1313](https://github.com/muxinc/elements/issues/1313)) ([243cf1e](https://github.com/muxinc/elements/commit/243cf1e669b065b0bed3a5f94913d4c8e726723e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.35.0 to 0.35.1

## [0.31.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.30.7...@mux/mux-video@0.31.0) (2026-04-28)


### Features

* Add ABR startup quality attributes ([#1315](https://github.com/muxinc/elements/issues/1315)) ([3cdf0bc](https://github.com/muxinc/elements/commit/3cdf0bc7e21e3230b3ceec7a0ae9e2c6818cb4dd))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.34.1 to 0.35.0

## [0.30.7](https://github.com/muxinc/elements/compare/@mux/mux-video@0.30.6...@mux/mux-video@0.30.7) (2026-04-24)


### Bug Fixes

* bump the prod-dependencies group across 2 directories with 3 updates ([#1318](https://github.com/muxinc/elements/issues/1318)) ([f3dac22](https://github.com/muxinc/elements/commit/f3dac22aafc0d3639ad98f8d0bfd8e0d6768a738))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.34.0 to 0.34.1

## [0.30.6](https://github.com/muxinc/elements/compare/@mux/mux-video@0.30.5...@mux/mux-video@0.30.6) (2026-04-16)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.33.3 to 0.34.0

## [0.30.5](https://github.com/muxinc/elements/compare/@mux/mux-video@0.30.4...@mux/mux-video@0.30.5) (2026-03-25)


### Bug Fixes

* Added attributes used in toMuxVideoURL to attribute changed callback ([#1286](https://github.com/muxinc/elements/issues/1286)) ([76ba494](https://github.com/muxinc/elements/commit/76ba494791da018525914600213c208dba10f614))

## [0.30.4](https://github.com/muxinc/elements/compare/@mux/mux-video@0.30.3...@mux/mux-video@0.30.4) (2026-03-19)


### Bug Fixes

* Patch Memory Leaks ([#1285](https://github.com/muxinc/elements/issues/1285)) ([b7f93e2](https://github.com/muxinc/elements/commit/b7f93e2457ff77518804049b11da18031846a3b3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.33.2 to 0.33.3

## [0.30.3](https://github.com/muxinc/elements/compare/@mux/mux-video@0.30.2...@mux/mux-video@0.30.3) (2026-02-26)


### Bug Fixes

* **core:** Add WebKit FairPlay DRM fallback for AirPlay on newer OS versions ([#1277](https://github.com/muxinc/elements/issues/1277)) ([f283080](https://github.com/muxinc/elements/commit/f28308022a094d22c99b79fa49f2437cee7cc959))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.33.1 to 0.33.2

## [0.30.2](https://github.com/muxinc/elements/compare/@mux/mux-video@0.30.1...@mux/mux-video@0.30.2) (2026-02-11)


### Bug Fixes

* **mux-video:** remove duplicate word in prefer-playback docs ([#1274](https://github.com/muxinc/elements/issues/1274)) ([d72f1f8](https://github.com/muxinc/elements/commit/d72f1f822dd1e39595c6b4083ee0b70b234e0ac6))

## [0.30.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.30.0...@mux/mux-video@0.30.1) (2026-02-10)


### Bug Fixes

* add Mux Data SDK packages to Dependabot allow-list ([#1267](https://github.com/muxinc/elements/issues/1267)) ([9d5c6b9](https://github.com/muxinc/elements/commit/9d5c6b926c7ce8674ab10937175414640b6be61e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.33.0 to 0.33.1

## [0.30.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.29.2...@mux/mux-video@0.30.0) (2026-01-16)


### Features

* cap-rendition-to-player-size ([#1263](https://github.com/muxinc/elements/issues/1263)) ([9dfac1b](https://github.com/muxinc/elements/commit/9dfac1bc555d5432ef8e877578b584b3dbf7785f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.32.2 to 0.33.0

## [0.29.2](https://github.com/muxinc/elements/compare/@mux/mux-video@0.29.1...@mux/mux-video@0.29.2) (2025-12-18)


### Bug Fixes

* Resolve infinite loading state in Safari with MSE and on-demand stream type ([#1257](https://github.com/muxinc/elements/issues/1257)) ([dadca90](https://github.com/muxinc/elements/commit/dadca90d7787a8f76cc00eca281c20461a3a5df2))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.32.1 to 0.32.2

## [0.29.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.29.0...@mux/mux-video@0.29.1) (2025-12-10)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.32.0 to 0.32.1

## [0.29.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.28.2...@mux/mux-video@0.29.0) (2025-12-04)


### Features

* add `max-auto-resolution` attribute for automatic resolution capping ([#1243](https://github.com/muxinc/elements/issues/1243)) ([a43edd5](https://github.com/muxinc/elements/commit/a43edd5185d5c23b933c536df880ed0a1ca5b2ac))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.31.4 to 0.32.0

## [0.28.2](https://github.com/muxinc/elements/compare/@mux/mux-video@0.28.1...@mux/mux-video@0.28.2) (2025-12-01)


### Bug Fixes

* Upgrade ce-la-react ([#1248](https://github.com/muxinc/elements/issues/1248)) ([976b47c](https://github.com/muxinc/elements/commit/976b47c4e23f23689ed9a8e8b01bd1b5058b5b5b))

## [0.28.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.28.0...@mux/mux-video@0.28.1) (2025-11-26)


### Bug Fixes

* upgrade hls.js to 1.6.15 ([#1244](https://github.com/muxinc/elements/issues/1244)) ([677b17d](https://github.com/muxinc/elements/commit/677b17d64a21f40e6a5db33d60094904b7554d10))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.31.3 to 0.31.4

## [0.28.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.27.2...@mux/mux-video@0.28.0) (2025-11-21)


### Features

* player disable tracking and cookies reactive ([#1214](https://github.com/muxinc/elements/issues/1214)) ([54f7793](https://github.com/muxinc/elements/commit/54f779317e42630cbf5a96efc95b9d436f128e7e))


### Bug Fixes

* Add display names to React Components ([#1237](https://github.com/muxinc/elements/issues/1237)) ([a201167](https://github.com/muxinc/elements/commit/a201167ee6cd251bc6e8f120b57a75f844e015f9))
* bump the prod-dependencies group across 1 directory with 2 updates ([#1242](https://github.com/muxinc/elements/issues/1242)) ([3379e62](https://github.com/muxinc/elements/commit/3379e628c3ed10752997becf44430a8d2a3360a5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.31.2 to 0.31.3

## [0.27.2](https://github.com/muxinc/elements/compare/@mux/mux-video@0.27.1...@mux/mux-video@0.27.2) (2025-10-30)


### Bug Fixes

* bump the prod-dependencies group across 2 directories with 3 updates ([#1230](https://github.com/muxinc/elements/issues/1230)) ([4d3fc77](https://github.com/muxinc/elements/commit/4d3fc773cf3516fc4de3a246f826727d17da6177))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.31.1 to 0.31.2

## [0.27.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.27.0...@mux/mux-video@0.27.1) (2025-10-24)


### Bug Fixes

* upgrade hls.js to 1.6.13 ([#1211](https://github.com/muxinc/elements/issues/1211)) ([8f0c917](https://github.com/muxinc/elements/commit/8f0c917269391d901692f0bdd7156b965f0582d6))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.31.0 to 0.31.1

## [0.27.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.26.1...@mux/mux-video@0.27.0) (2025-09-09)


### Features

* Add switch to control the behavior of the ended event ([#1181](https://github.com/muxinc/elements/issues/1181)) ([9c0f58f](https://github.com/muxinc/elements/commit/9c0f58f9ae1d0e9fc30097f93e92fbb98aaac950))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.30.1 to 0.31.0

## [0.26.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.26.0...@mux/mux-video@0.26.1) (2025-07-03)


### Bug Fixes

* upgrade hls.js to 1.6.6, rm workaround MTA (multi-track audio) ([#1162](https://github.com/muxinc/elements/issues/1162)) ([ceb2d15](https://github.com/muxinc/elements/commit/ceb2d156af9f245577d2ca06f8863bec3acaeb80))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.30.0 to 0.30.1

## [0.26.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.25.3...@mux/mux-video@0.26.0) (2025-06-23)


### Features

* add free plan logo ([#1140](https://github.com/muxinc/elements/issues/1140)) ([a6b369e](https://github.com/muxinc/elements/commit/a6b369e6fb97427374be5aa960cf709a3851b7e9))
* Google IMA support for mux-player and mux-video variants ([#1128](https://github.com/muxinc/elements/issues/1128)) ([ec31d4d](https://github.com/muxinc/elements/commit/ec31d4d55e856e20cc67170f25d996afc549403b))


### Bug Fixes

* typeerror getLogoHTML of undefined ([35478ce](https://github.com/muxinc/elements/commit/35478ce0db11f7ef6304fba61d0e8d8574b88fcb))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.29.1 to 0.30.0

## [0.25.3](https://github.com/muxinc/elements/compare/@mux/mux-video@0.25.2...@mux/mux-video@0.25.3) (2025-06-12)


### Bug Fixes

* bump the prod-dependencies group across 1 directory with 2 updates ([#1129](https://github.com/muxinc/elements/issues/1129)) ([e2ae00b](https://github.com/muxinc/elements/commit/e2ae00b3307161971326099a1a7af7c8f45163f4))
* bump the prod-dependencies group across 2 directories with 4 updates ([#1138](https://github.com/muxinc/elements/issues/1138)) ([0ac6871](https://github.com/muxinc/elements/commit/0ac68711fbf083964c442b8cea04dd76f1cfd288))
* remove old cast events from mux-video ([73a85cd](https://github.com/muxinc/elements/commit/73a85cd37a4771bf54fdb09ab6d441cf849cc87b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.29.0 to 0.29.1

## [0.25.2](https://github.com/muxinc/elements/compare/@mux/mux-video@0.25.1...@mux/mux-video@0.25.2) (2025-05-01)


### Bug Fixes

* bump castable-video from 1.1.5 to 1.1.6 in the prod-dependencies group across 1 directory ([#1103](https://github.com/muxinc/elements/issues/1103)) ([9f27791](https://github.com/muxinc/elements/commit/9f277919fa249f028ad57da174470b2d845e2b9b))
* bump the prod-dependencies group across 1 directory with 2 updates ([#1109](https://github.com/muxinc/elements/issues/1109)) ([7969b53](https://github.com/muxinc/elements/commit/7969b53261ef055a76cf26ced26ab978338f2db9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.28.7 to 0.29.0

## [0.25.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.25.0...@mux/mux-video@0.25.1) (2025-04-10)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.28.6 to 0.28.7

## [0.25.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.24.5...@mux/mux-video@0.25.0) (2025-04-03)


### Features

* add optional mux logo to mux video ([#1090](https://github.com/muxinc/elements/issues/1090)) ([e61c2fa](https://github.com/muxinc/elements/commit/e61c2fa0e775ef4c577551afe5adabc64044b9a7))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.28.5 to 0.28.6

## [0.24.5](https://github.com/muxinc/elements/compare/@mux/mux-video@0.24.4...@mux/mux-video@0.24.5) (2025-03-31)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.28.4 to 0.28.5

## [0.24.4](https://github.com/muxinc/elements/compare/@mux/mux-video@0.24.3...@mux/mux-video@0.24.4) (2025-03-21)


### Bug Fixes

* upgrade dependencies (castable-video, ...) ([#1087](https://github.com/muxinc/elements/issues/1087)) ([dc84f07](https://github.com/muxinc/elements/commit/dc84f07109565dc7ee29d691a0fc941c6854f762))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.28.3 to 0.28.4

## [0.24.3](https://github.com/muxinc/elements/compare/@mux/mux-video@0.24.2...@mux/mux-video@0.24.3) (2025-02-13)


### Bug Fixes

* **playback-core:** Update hls.js version to fix multi-DRM playready bug. ([#1060](https://github.com/muxinc/elements/issues/1060)) ([380ded2](https://github.com/muxinc/elements/commit/380ded2ce544b9c9ae6a1d108b9d48cd4feb58fd))
* upgrade MC, fix theme flicker ([#1067](https://github.com/muxinc/elements/issues/1067)) ([b2fad06](https://github.com/muxinc/elements/commit/b2fad068300420d12ad25f26f24f8189f7ba6907))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.28.2 to 0.28.3

## [0.24.2](https://github.com/muxinc/elements/compare/@mux/mux-video@0.24.1...@mux/mux-video@0.24.2) (2024-12-20)


### Bug Fixes

* upgrade deps custom-media-element, hls.js, mux-embed, ... ([#1052](https://github.com/muxinc/elements/issues/1052)) ([dd4264d](https://github.com/muxinc/elements/commit/dd4264d51671989a29c037e912a128056acea5f8))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.28.1 to 0.28.2

## [0.24.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.24.0...@mux/mux-video@0.24.1) (2024-12-19)


### Bug Fixes

* mux-video/react import issue ([#1049](https://github.com/muxinc/elements/issues/1049)) ([f390932](https://github.com/muxinc/elements/commit/f3909329932f1f65bd29f7c5eb830ff6b73c1996))

## [0.24.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.23.1...@mux/mux-video@0.24.0) (2024-12-19)


### Features

* add `@mux/mux-video/react` import ([#1047](https://github.com/muxinc/elements/issues/1047)) ([8470223](https://github.com/muxinc/elements/commit/8470223e27a870b81d7bf4a3afbdfc8c23c29ec5))

## [0.23.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.23.0...@mux/mux-video@0.23.1) (2024-12-17)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.28.0 to 0.28.1

## [0.23.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.22.0...@mux/mux-video@0.23.0) (2024-12-12)


### Features

* Set default player init time for all elements for greater accuracy. Expose attr+prop for externally defined player init time. ([#1034](https://github.com/muxinc/elements/issues/1034)) ([61f10d3](https://github.com/muxinc/elements/commit/61f10d3933e487e44795a8e42e36721ae00873d2))


### Bug Fixes

* move package exports default condition to be last ([#1013](https://github.com/muxinc/elements/issues/1013)) ([192aa79](https://github.com/muxinc/elements/commit/192aa79903d3c01fc9ce9fda3d8a35be3c56fc83))
* **mux-video, mux-video-react, mux-audio, mux-audio-react, mux-player, mux-player-react:** Expose element name and version via exports and statics for web components. ([#1017](https://github.com/muxinc/elements/issues/1017)) ([27b6858](https://github.com/muxinc/elements/commit/27b6858de2190e2caf2b1315ebbc469c01bbd25f))
* tracks updating after load new playback id ([#1021](https://github.com/muxinc/elements/issues/1021)) ([b762184](https://github.com/muxinc/elements/commit/b762184001dfb373e1715bb3283e593aa2bf08eb))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @mux/playback-core bumped from 0.27.0 to 0.28.0

## [0.20.2](https://github.com/muxinc/elements/compare/@mux/mux-video@0.20.1...@mux/mux-video@0.20.2) (2024-08-06)

**Note:** Version bump only for package @mux/mux-video





## [0.20.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.20.0...@mux/mux-video@0.20.1) (2024-08-02)

**Note:** Version bump only for package @mux/mux-video





# [0.20.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.19.0...@mux/mux-video@0.20.0) (2024-07-10)


### Bug Fixes

* upgrade hls.js, custom-media-element, etc. ([#931](https://github.com/muxinc/elements/issues/931)) ([efb5c51](https://github.com/muxinc/elements/commit/efb5c514f65f017fdeea50682e1cdb15229cfd92)), closes [#927](https://github.com/muxinc/elements/issues/927)


### Features

* basic drm support ([#905](https://github.com/muxinc/elements/issues/905)) ([79acc9d](https://github.com/muxinc/elements/commit/79acc9d8cb520da469f1c72196befc384ee5b4f9))





# [0.19.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.18.1...@mux/mux-video@0.19.0) (2024-05-28)


### Features

* **mux-player, mux-player-react, mux-video, mux-video-react, mux-audio, mux-audio-react, playback-core:** pdt clipping ([#923](https://github.com/muxinc/elements/issues/923)) ([22e9b06](https://github.com/muxinc/elements/commit/22e9b06e2e0913a6c34ebea53f4bbeded969b5a4))
* **playback-core, mux-video, mux-player:** addChapters interface ([#909](https://github.com/muxinc/elements/issues/909)) ([84392f1](https://github.com/muxinc/elements/commit/84392f14ee429b63ce26326e84e80e93bbdc70db))





## [0.18.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.18.0...@mux/mux-video@0.18.1) (2024-05-03)

**Note:** Version bump only for package @mux/mux-video





# [0.18.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.17.5...@mux/mux-video@0.18.0) (2024-04-18)


### Bug Fixes

* upgrade mux-embed v5.2.0 & media-chrome v3.2.0 ([#897](https://github.com/muxinc/elements/issues/897)) ([fd91d94](https://github.com/muxinc/elements/commit/fd91d946ee2f8e58e05551fcb247422de6fbb761))


### Features

* add `disable-tracking` attribute and prop ([#900](https://github.com/muxinc/elements/issues/900)) ([0f5966e](https://github.com/muxinc/elements/commit/0f5966ec6cdf3cacde017a4ddd9c388bea3168d7))
* **playback-core, mux-video, mux-audio, mux-player:** Upg hls.js ([#902](https://github.com/muxinc/elements/issues/902)) ([a6a76b6](https://github.com/muxinc/elements/commit/a6a76b69e03867cc11c348d2b48e0160ea295309))





## [0.17.5](https://github.com/muxinc/elements/compare/@mux/mux-video@0.17.4...@mux/mux-video@0.17.5) (2024-03-29)

**Note:** Version bump only for package @mux/mux-video





## [0.17.4](https://github.com/muxinc/elements/compare/@mux/mux-video@0.17.3...@mux/mux-video@0.17.4) (2024-03-20)

**Note:** Version bump only for package @mux/mux-video





## [0.17.3](https://github.com/muxinc/elements/compare/@mux/mux-video@0.17.2...@mux/mux-video@0.17.3) (2024-02-16)


### Bug Fixes

* **custom-media-element:** fix chapters & metadata tracks ([#871](https://github.com/muxinc/elements/issues/871)) ([4518456](https://github.com/muxinc/elements/commit/4518456b33ed4bb76253477c887939223ec692f0))





## [0.17.2](https://github.com/muxinc/elements/compare/@mux/mux-video@0.17.1...@mux/mux-video@0.17.2) (2024-01-02)


### Bug Fixes

* media-tracks types not polluting global HTMLMediaElement ([#855](https://github.com/muxinc/elements/issues/855)) ([ce7235b](https://github.com/muxinc/elements/commit/ce7235bfab8b3e54d4731aaf944a121163286e6a))
* upgrade custom-media-element ([#858](https://github.com/muxinc/elements/issues/858)) ([eb39e54](https://github.com/muxinc/elements/commit/eb39e546073c9c78b385809b27d095f36350737f))
* upgrade external deps, allow patches uniform ([#850](https://github.com/muxinc/elements/issues/850)) ([f72acf4](https://github.com/muxinc/elements/commit/f72acf49199497cb45c186bd4b2bc2a67e5431c0))





## [0.17.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.17.0...@mux/mux-video@0.17.1) (2023-12-07)


### Bug Fixes

* Adding unofficial _hlsConfig to media elements and playback core. ([#833](https://github.com/muxinc/elements/issues/833)) ([b86f6e6](https://github.com/muxinc/elements/commit/b86f6e6eb2c116d1d676fbaecd46d77a0baa3416)), closes [#792](https://github.com/muxinc/elements/issues/792)
* ts error due to duplicate same dependency ([#837](https://github.com/muxinc/elements/issues/837)) ([411f382](https://github.com/muxinc/elements/commit/411f382ca9d701fae30bdf12d65b7c314f3e9618)), closes [#836](https://github.com/muxinc/elements/issues/836)
* upgrade media-chrome + turbo ([#838](https://github.com/muxinc/elements/issues/838)) ([a7c4948](https://github.com/muxinc/elements/commit/a7c49488ccbc3c1a9d087775d8ee83298acd1e91))
* upgrade media-chrome v2 & castable-video v1 ([#840](https://github.com/muxinc/elements/issues/840)) ([7752977](https://github.com/muxinc/elements/commit/775297721575680994ca1b96576080ac1f14c47d))





# [0.17.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.16.5...@mux/mux-video@0.17.0) (2023-10-24)


### Features

* Manifest manipulation and other media stream query param props. ([954b2c8](https://github.com/muxinc/elements/commit/954b2c80d7df88bb4585c46a15dd1185d56dcf9a))





## [0.16.5](https://github.com/muxinc/elements/compare/@mux/mux-video@0.16.4...@mux/mux-video@0.16.5) (2023-10-03)

**Note:** Version bump only for package @mux/mux-video





## [0.16.4](https://github.com/muxinc/elements/compare/@mux/mux-video@0.16.3...@mux/mux-video@0.16.4) (2023-09-05)


### Bug Fixes

* **mux-video,mux-audio:** reload core on DOM connect ([#765](https://github.com/muxinc/elements/issues/765)) ([3b61394](https://github.com/muxinc/elements/commit/3b61394e4a60ded6c2a7f30b85c281f5ef5cea03))





## [0.16.3](https://github.com/muxinc/elements/compare/@mux/mux-video@0.16.2...@mux/mux-video@0.16.3) (2023-08-30)

**Note:** Version bump only for package @mux/mux-video





## [0.16.2](https://github.com/muxinc/elements/compare/@mux/mux-video@0.16.1...@mux/mux-video@0.16.2) (2023-08-23)

**Note:** Version bump only for package @mux/mux-video





## [0.16.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.16.0...@mux/mux-video@0.16.1) (2023-08-15)


### Bug Fixes

* Reverting packages type (defaults to cjs) for accuracy per node … ([#745](https://github.com/muxinc/elements/issues/745)) ([9e7a171](https://github.com/muxinc/elements/commit/9e7a17113e14b711c8da9b1bdafe65ee86454b3b))
* upgrade media-tracks ([#744](https://github.com/muxinc/elements/issues/744)) ([af957c2](https://github.com/muxinc/elements/commit/af957c2421715d62e6cef658d0e608a6a3f20968))





# [0.16.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.15.6...@mux/mux-video@0.16.0) (2023-08-14)


### Features

* implement renditions API ([#708](https://github.com/muxinc/elements/issues/708)) ([f3e8db2](https://github.com/muxinc/elements/commit/f3e8db21fd03c5d5570a628853f49c51d428d26e))





## [0.15.6](https://github.com/muxinc/elements/compare/@mux/mux-video@0.15.5...@mux/mux-video@0.15.6) (2023-07-07)

**Note:** Version bump only for package @mux/mux-video





## [0.15.5](https://github.com/muxinc/elements/compare/@mux/mux-video@0.15.4...@mux/mux-video@0.15.5) (2023-06-29)

**Note:** Version bump only for package @mux/mux-video





## [0.15.4](https://github.com/muxinc/elements/compare/@mux/mux-video@0.15.3...@mux/mux-video@0.15.4) (2023-06-12)


### Bug Fixes

* **playback-core, mux-video:** Handle native playback edge cases wher… ([#705](https://github.com/muxinc/elements/issues/705)) ([16f8941](https://github.com/muxinc/elements/commit/16f8941799a5186f28205a70105b26764f39b295))





## [0.15.3](https://github.com/muxinc/elements/compare/@mux/mux-video@0.15.2...@mux/mux-video@0.15.3) (2023-06-06)


### Bug Fixes

* use custom-media-element pkg ([#697](https://github.com/muxinc/elements/issues/697)) ([71c3341](https://github.com/muxinc/elements/commit/71c334157cbb16f88d57b020425534e9dde2b4ca))





## [0.15.2](https://github.com/muxinc/elements/compare/@mux/mux-video@0.15.1...@mux/mux-video@0.15.2) (2023-05-08)

**Note:** Version bump only for package @mux/mux-video





## [0.15.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.15.0...@mux/mux-video@0.15.1) (2023-04-24)


### Bug Fixes

* use webkit pseudo element for captions movement, where available ([#674](https://github.com/muxinc/elements/issues/674)) ([1f236d4](https://github.com/muxinc/elements/commit/1f236d4b42f83fe40884732305259ff5a1fda679)), closes [#660](https://github.com/muxinc/elements/issues/660)





# [0.15.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.14.1...@mux/mux-video@0.15.0) (2023-04-14)


### Features

* add currentPdt getter and getStartDate() method ([#661](https://github.com/muxinc/elements/issues/661)) ([530170b](https://github.com/muxinc/elements/commit/530170b789d7734d2b70fde7d59abb1ebf8a582c))
* inferred stream type ([#592](https://github.com/muxinc/elements/issues/592)) ([db4cc9f](https://github.com/muxinc/elements/commit/db4cc9f60660f2b860ecce0a5a5ef2a3a09cc40b))





## [0.14.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.14.0...@mux/mux-video@0.14.1) (2023-03-31)


### Bug Fixes

* update typedefs, disable skipLibChecks in tsconfig ([#601](https://github.com/muxinc/elements/issues/601)) ([1664aec](https://github.com/muxinc/elements/commit/1664aec20e4cf4a59779848b298d4504eef24080))





# [0.14.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.13.2...@mux/mux-video@0.14.0) (2023-02-15)


### Features

* add attribute max-resolution on mux-player and mux-video ([#581](https://github.com/muxinc/elements/issues/581)) ([1936c8e](https://github.com/muxinc/elements/commit/1936c8ecb47805ee75fd04ffee514b846043efc1))





## [0.13.2](https://github.com/muxinc/elements/compare/@mux/mux-video@0.13.1...@mux/mux-video@0.13.2) (2023-02-14)


### Bug Fixes

* **playback-core:** Typescript + min acrobatics to make svelte and others happy ([fdf34bb](https://github.com/muxinc/elements/commit/fdf34bb8fd409f0c2b5945802251ed2e6ffafd7e))





## [0.13.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.13.0...@mux/mux-video@0.13.1) (2023-02-02)

**Note:** Version bump only for package @mux/mux-video





# [0.13.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.12.1...@mux/mux-video@0.13.0) (2023-02-01)


### Features

* **mux-player, mux-video, playback-core:** Add API for CuePoints metadata. ([1f0b40a](https://github.com/muxinc/elements/commit/1f0b40a6d7f09c0e08a42353e241a26857edaad6))





## [0.12.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.12.0...@mux/mux-video@0.12.1) (2023-01-20)

**Note:** Version bump only for package @mux/mux-video





# [0.12.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.11.0...@mux/mux-video@0.12.0) (2022-12-13)


### Bug Fixes

* **mux-video:** Clean up some type defs. ([6daddd2](https://github.com/muxinc/elements/commit/6daddd2cb72dc496bb138b06c2673026db299dc0))


### Features

* allow video, audio and player elements to get any metadata-* attrs set ([#501](https://github.com/muxinc/elements/issues/501)) ([8ee139d](https://github.com/muxinc/elements/commit/8ee139d2bbd08e1e3c08d047f870c1dcf01dac7e))
* Remove experimentalCmcd and add none to preferCmcd. Update secret docs. ([2656631](https://github.com/muxinc/elements/commit/2656631968f2b7e97a07d435818ee43c16627002))





# [0.11.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.10.0...@mux/mux-video@0.11.0) (2022-11-21)


### Bug Fixes

* add async effect for loading media ([#492](https://github.com/muxinc/elements/issues/492)) ([d2b250a](https://github.com/muxinc/elements/commit/d2b250a2d86e4e6a4c17fc34196e6468c4fedf1f))


### Features

* **mux-video:** Add prefer cmcd attr and prop. ([25f0fb7](https://github.com/muxinc/elements/commit/25f0fb7779a6fb30428a7df3a920030836b79dab))





# [0.10.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.9.2...@mux/mux-video@0.10.0) (2022-10-25)


### Features

* **mux-video:** Add disable cookies attr and prop. ([d3bf5a2](https://github.com/muxinc/elements/commit/d3bf5a2d1af898569add4151a06c5bc4c7e469d9))
* **mux-video:** Expose experimental cmcd prop and attr. ([969251d](https://github.com/muxinc/elements/commit/969251dd1ec6f3a2cfe924935077d50915288e30))





## [0.9.2](https://github.com/muxinc/elements/compare/@mux/mux-video@0.9.1...@mux/mux-video@0.9.2) (2022-10-12)

### Bug Fixes

- add default value to object-fit and object-position ([#460](https://github.com/muxinc/elements/issues/460)) ([56b4068](https://github.com/muxinc/elements/commit/56b4068ef170e03fca104561d402337c9172d03b))

## [0.9.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.9.0...@mux/mux-video@0.9.1) (2022-10-07)

### Bug Fixes

- also add media-object-fit/position to video ([#455](https://github.com/muxinc/elements/issues/455)) ([2ffa983](https://github.com/muxinc/elements/commit/2ffa9832153e26a2fc5f52c60317dffc7f174152))

# [0.9.0](https://github.com/muxinc/elements/compare/@mux/mux-video@0.8.6...@mux/mux-video@0.9.0) (2022-10-05)

### Bug Fixes

- preload bugs, add more tests ([bcfc23d](https://github.com/muxinc/elements/commit/bcfc23d0415d6bc5ffd1f65a8704f1ae40d251b9))
- preload for mux-audio, add tests ([e795fe0](https://github.com/muxinc/elements/commit/e795fe047af1feac832786aa03d8f419e57881b5))
- preload playback core change ([15313ea](https://github.com/muxinc/elements/commit/15313eaad81f748b5853a0fdaabfe141963f885e))
- subsequent preload changes ([bd49465](https://github.com/muxinc/elements/commit/bd494653192c205eed043292427946848e1824f5))

### Features

- add `prefer-playback` attribute ([#402](https://github.com/muxinc/elements/issues/402)) ([8da36d6](https://github.com/muxinc/elements/commit/8da36d6b597ddbc4ae006873fee13a971b7ec2f3))
- remove deprecated .hls and .video props ([#408](https://github.com/muxinc/elements/issues/408)) ([2bd4861](https://github.com/muxinc/elements/commit/2bd48618d1b59d054e470ce9011c5c2f4904f8b6))

### BREAKING CHANGES

- remove deprecated .hls and .video props.

## [0.8.6](https://github.com/muxinc/elements/compare/@mux/mux-video@0.8.5...@mux/mux-video@0.8.6) (2022-09-16)

### Bug Fixes

- mux-video & mux-audio memory leak ([#387](https://github.com/muxinc/elements/issues/387)) ([4a0d921](https://github.com/muxinc/elements/commit/4a0d921c49a3bf730ad86a77e46a085c44ef91ea))
- update PlaybackEngine types ([1873781](https://github.com/muxinc/elements/commit/187378165a83e70d62bd5ba954b4986d0ae50738))

## [0.8.5](https://github.com/muxinc/elements/compare/@mux/mux-video@0.8.4...@mux/mux-video@0.8.5) (2022-08-31)

### Bug Fixes

- polyfills mutating global ([#355](https://github.com/muxinc/elements/issues/355)) ([71d18a4](https://github.com/muxinc/elements/commit/71d18a427f0171bb214a0df7c1425d3d1bddc47a))

## [0.8.4](https://github.com/muxinc/elements/compare/@mux/mux-video@0.8.3...@mux/mux-video@0.8.4) (2022-08-03)

**Note:** Version bump only for package @mux/mux-video

## [0.8.3](https://github.com/muxinc/elements/compare/@mux/mux-video@0.8.2...@mux/mux-video@0.8.3) (2022-08-02)

### Bug Fixes

- CustomVideo.nativeEl being null in some cases ([#316](https://github.com/muxinc/elements/issues/316)) ([0563c30](https://github.com/muxinc/elements/commit/0563c3041cccd9b985a9093a8c7c7cc80433147c)), closes [#314](https://github.com/muxinc/elements/issues/314)

## [0.8.2](https://github.com/muxinc/elements/compare/@mux/mux-video@0.8.1...@mux/mux-video@0.8.2) (2022-07-21)

**Note:** Version bump only for package @mux/mux-video

## [0.8.1](https://github.com/muxinc/elements/compare/@mux/mux-video@0.8.0...@mux/mux-video@0.8.1) (2022-07-05)

**Note:** Version bump only for package @mux/mux-video

# 0.8.0 (2022-07-05)

### Bug Fixes

- Add catches with error logging if mux-video or mux-audio fails to load or parse metadata from metadata-url. ([c53a9be](https://github.com/muxinc/elements/commit/c53a9be15b7a8ec8e7191ce1136152bf3d046a63))
- clear some state on playbackId change ([#174](https://github.com/muxinc/elements/issues/174)) ([af0738e](https://github.com/muxinc/elements/commit/af0738ea5ae5a75861f75fc2ae3809ada735f3e2))
- custom video events handling ([#203](https://github.com/muxinc/elements/issues/203)) ([a909f89](https://github.com/muxinc/elements/commit/a909f89a69ee0d4b67e9d9371ac0f80984016181))
- error message was not passed back to player ([ade8143](https://github.com/muxinc/elements/commit/ade81438834610a7bddfa158ff20ec671ccd508f))
- fix 3x init of playback-core if `src` used ([#213](https://github.com/muxinc/elements/issues/213)) ([1d3e465](https://github.com/muxinc/elements/commit/1d3e465f8cc40544f0fb2c17ff4fb435c9e9a807))
- importing castable-video ([44cbb2f](https://github.com/muxinc/elements/commit/44cbb2f26290952ac8d3fe51a1d933352b0b9134))
- keep .hls but have it log a warning saying to use .\_hls ([11e6c10](https://github.com/muxinc/elements/commit/11e6c102a7e238bc8104c52ae9b94e7e3c2c7e19))
- make mux-player size based on video element ([#185](https://github.com/muxinc/elements/issues/185)) ([e4af9a8](https://github.com/muxinc/elements/commit/e4af9a885720f172837eb20ea49dc96bf66a77be))
- **mux-video:** initial muted autoplay attribute should autoplay muted ([#148](https://github.com/muxinc/elements/issues/148)) ([0757127](https://github.com/muxinc/elements/commit/0757127bc3095b43d3b265e46b5eb8123a7e1bb5))
- **mux-video:** prevent forward custom attrs ([#172](https://github.com/muxinc/elements/issues/172)) ([91a7812](https://github.com/muxinc/elements/commit/91a7812dff7163396440d8d1af26f94d04d3fea3))
- **mux-video:** use generateInitTime() instead of Date.now. ([3ac1722](https://github.com/muxinc/elements/commit/3ac1722dc2140b1970323d96fa908e384682f93e))
- point pkgjson#browser at mjs build for webpack 4 ([#191](https://github.com/muxinc/elements/issues/191)) ([a73a495](https://github.com/muxinc/elements/commit/a73a4951052bfc77cc24667b9bc0a05efbcbb355))
- prettier format all elements files ([741d607](https://github.com/muxinc/elements/commit/741d607521ca9578cfad9f0a9216a6565b4c56a1))
- switch cjs extension to .cjs.js ([30e83c3](https://github.com/muxinc/elements/commit/30e83c3ce0bd9bfda4817c30ffe0921e425619e4))
- update condition for when we should use hls vs native playback. ([b5ada22](https://github.com/muxinc/elements/commit/b5ada22c35be0757442706f9b19b7f53333e8359))

### Features

- (interim solution) use local version of CustomVideoElement with updated styles so mux-video will better correspond to video size/position/layout behavior. Add example html for smoke testing. ([5705ebf](https://github.com/muxinc/elements/commit/5705ebf18d9faf9684d2950a2fd3e3476d641c8c))
- add beaconCollectionDomain option to replace beaconDomain ([a44b699](https://github.com/muxinc/elements/commit/a44b699ae3138590b9d953f693f95971694658df))
- Add built-in player_version support (fixes [#8](https://github.com/muxinc/elements/issues/8)) ([f623a88](https://github.com/muxinc/elements/commit/f623a882df7cc2464a3243b44e7b666c387425e7))
- add casting logic without cast-button ([#237](https://github.com/muxinc/elements/issues/237)) ([f7f1fe9](https://github.com/muxinc/elements/commit/f7f1fe9713f8c2dcedb2840f463b5478d6fffca0))
- add errorTranslator prop & muxVideo.error property ([#195](https://github.com/muxinc/elements/issues/195)) ([3afc2f0](https://github.com/muxinc/elements/commit/3afc2f0af75a5ad8ef00257a4ebc34882ff8c9ab))
- Add high priority metadata attribute support. Add playback id as video id defaulting. (fixes [#6](https://github.com/muxinc/elements/issues/6)) ([8dbbcbb](https://github.com/muxinc/elements/commit/8dbbcbbc4740bbefb1c733b857f9a2b2992fd1b7))
- add part=video/audio for mux-video/audio ([49e5b6f](https://github.com/muxinc/elements/commit/49e5b6f14fde14d429afae5c5a46d7595c4e027e)), closes [#125](https://github.com/muxinc/elements/issues/125)
- Add prefer-native support to use native video playback of hls if available. (fixes [#5](https://github.com/muxinc/elements/issues/5)). ([3578195](https://github.com/muxinc/elements/commit/3578195857e314d6691aebd19cf9d54063e03019))
- add support for mux-data beaconDomain. Add support for stream-type and stream-type-specific hls config. ([d99c069](https://github.com/muxinc/elements/commit/d99c06968c25a65bf406fda138e89925a30f229d))
- Add support for playback_id with query params (fixes [#7](https://github.com/muxinc/elements/issues/7)). ([6b44897](https://github.com/muxinc/elements/commit/6b44897f743551c0760d1c80d52b756b507dc00e))
- Extended autoplay options ([#116](https://github.com/muxinc/elements/issues/116)) ([475e838](https://github.com/muxinc/elements/commit/475e83884f641c578fa601c9501147d485fc1831))
- handle 'big boy' cases as well. ([7e2d671](https://github.com/muxinc/elements/commit/7e2d67182ce669ada008222a4016f11e771293a2))
- make sure mux data is monitoring as early as possible. ([d821ec5](https://github.com/muxinc/elements/commit/d821ec5e49130cf87811b3d6f56d05730330bd4f))
- **mux-video-init:** 'bake in' hls error recovery. Only auto-load if we have a src. ([a16cd11](https://github.com/muxinc/elements/commit/a16cd112b8a7dafeaf317bff47cf2ef0db1ff067))
- **mux-video-init:** (temporarily) adding polyfill to mux-video to allow server side smoke testing. ([36eefc8](https://github.com/muxinc/elements/commit/36eefc8962f8e0317fe11deb79aad017de0640a3))
- **mux-video-init:** Add basic snowpack build (currenty based on media-chrome but will change) plus example. ([467a604](https://github.com/muxinc/elements/commit/467a6042ce4eee327628301235f15c1f6dd41829))
- **mux-video-init:** add controls to simplify using example ([923a561](https://github.com/muxinc/elements/commit/923a561ee9f52f9a1c53313ecee70044315717f6))
- **mux-video-init:** Add support initial support for debug, mux data metadata. Update typedefs. Update example. ([7845462](https://github.com/muxinc/elements/commit/7845462eeb1a2553a9bd3ffc728305d45e747201))
- **mux-video-init:** Adding basic integration of mux-embed (untested). ([2d86620](https://github.com/muxinc/elements/commit/2d86620344c234be7f518e3f0f33ce7f19bfef14))
- **mux-video-init:** Adding Hls as export of mux-video root module. Adding stub for env-key to use mux data/mux-embed. ([fecde00](https://github.com/muxinc/elements/commit/fecde0055da0d177e3927f12d4d487ca0884c7e5))
- **mux-video-init:** Adding support for playback id. Clean up example. ([a48f4c6](https://github.com/muxinc/elements/commit/a48f4c64bc8984c8a9b007663c859ca968bdd09b))
- **mux-video-init:** Beef up typings for mux-embed. ([3b86e54](https://github.com/muxinc/elements/commit/3b86e5433b6f06c5d9d95623d4e9623bdf95835c))
- **mux-video-init:** example of loading metadata from a URL ([7c47434](https://github.com/muxinc/elements/commit/7c47434c42a31365a9b219a2c00d9203a85c1258))
- **mux-video-init:** handle various src attr changes. Add unload. ([bdf0559](https://github.com/muxinc/elements/commit/bdf05592488600c3a8b65354a11be4436d2cf045))
- **mux-video-init:** Initial implementation of mux-video. Start scaffolding out components, types, and build infrastructure. ([b6d7f35](https://github.com/muxinc/elements/commit/b6d7f35fad1b926f644212df6d01522b0ba4a814))
- **mux-video:** Add basic support for custom video domains. ([82cfb15](https://github.com/muxinc/elements/commit/82cfb15ecb9729329018c1fe999a1585bcae55c7))
- rename hls to \_hls ([2d53bc2](https://github.com/muxinc/elements/commit/2d53bc2517840d65a8fd5e2bb2d979ce8b491116))
- **support-media-types:** Add support for non hls media. Add (optional) type attribute. (refs [#23](https://github.com/muxinc/elements/issues/23)) ([fe4cdd5](https://github.com/muxinc/elements/commit/fe4cdd59f63188033d737c9166ef0522b6ef74d6))
- **support-media-types:** ignore case for shorthand types. (fixes [#23](https://github.com/muxinc/elements/issues/23)) ([64eb088](https://github.com/muxinc/elements/commit/64eb0888d3d41880ff26b471db0cb964b61350ad))
- Updates to make mux-audio and mux-video builds easy to use in next.js (fixes [#15](https://github.com/muxinc/elements/issues/15)) ([99b8ea7](https://github.com/muxinc/elements/commit/99b8ea74785903c5b300007cf8c3bc8a7601ae2d))

# [0.7.0](https://github.com/muxinc/elements/compare/@mux-elements/mux-video@0.6.1...@mux-elements/mux-video@0.7.0) (2022-06-23)

### Features

- **mux-video:** Add basic support for custom video domains. ([82cfb15](https://github.com/muxinc/elements/commit/82cfb15ecb9729329018c1fe999a1585bcae55c7))

## [0.6.1](https://github.com/muxinc/elements/compare/@mux-elements/mux-video@0.6.0...@mux-elements/mux-video@0.6.1) (2022-06-07)

### Bug Fixes

- importing castable-video ([44cbb2f](https://github.com/muxinc/elements/commit/44cbb2f26290952ac8d3fe51a1d933352b0b9134))

# [0.6.0](https://github.com/muxinc/elements/compare/@mux-elements/mux-video@0.5.4...@mux-elements/mux-video@0.6.0) (2022-06-06)

### Features

- add casting logic without cast-button ([#237](https://github.com/muxinc/elements/issues/237)) ([f7f1fe9](https://github.com/muxinc/elements/commit/f7f1fe9713f8c2dcedb2840f463b5478d6fffca0))

## [0.5.4](https://github.com/muxinc/elements/compare/@mux-elements/mux-video@0.5.3...@mux-elements/mux-video@0.5.4) (2022-05-26)

**Note:** Version bump only for package @mux-elements/mux-video

## [0.5.3](https://github.com/muxinc/elements/compare/@mux-elements/mux-video@0.5.2...@mux-elements/mux-video@0.5.3) (2022-05-23)

**Note:** Version bump only for package @mux-elements/mux-video

## [0.5.2](https://github.com/muxinc/elements/compare/@mux-elements/mux-video@0.5.1...@mux-elements/mux-video@0.5.2) (2022-05-20)

### Bug Fixes

- switch cjs extension to .cjs.js ([30e83c3](https://github.com/muxinc/elements/commit/30e83c3ce0bd9bfda4817c30ffe0921e425619e4))

## [0.5.1](https://github.com/muxinc/elements/compare/@mux-elements/mux-video@0.5.0...@mux-elements/mux-video@0.5.1) (2022-05-10)

### Bug Fixes

- error message was not passed back to player ([ade8143](https://github.com/muxinc/elements/commit/ade81438834610a7bddfa158ff20ec671ccd508f))
- fix 3x init of playback-core if `src` used ([#213](https://github.com/muxinc/elements/issues/213)) ([1d3e465](https://github.com/muxinc/elements/commit/1d3e465f8cc40544f0fb2c17ff4fb435c9e9a807))

# [0.5.0](https://github.com/muxinc/elements/compare/@mux-elements/mux-video@0.4.5...@mux-elements/mux-video@0.5.0) (2022-05-03)

### Bug Fixes

- custom video events handling ([#203](https://github.com/muxinc/elements/issues/203)) ([a909f89](https://github.com/muxinc/elements/commit/a909f89a69ee0d4b67e9d9371ac0f80984016181))
- keep .hls but have it log a warning saying to use .\_hls ([11e6c10](https://github.com/muxinc/elements/commit/11e6c102a7e238bc8104c52ae9b94e7e3c2c7e19))

### Features

- add errorTranslator prop & muxVideo.error property ([#195](https://github.com/muxinc/elements/issues/195)) ([3afc2f0](https://github.com/muxinc/elements/commit/3afc2f0af75a5ad8ef00257a4ebc34882ff8c9ab))
- add part=video/audio for mux-video/audio ([49e5b6f](https://github.com/muxinc/elements/commit/49e5b6f14fde14d429afae5c5a46d7595c4e027e)), closes [#125](https://github.com/muxinc/elements/issues/125)
- rename hls to \_hls ([2d53bc2](https://github.com/muxinc/elements/commit/2d53bc2517840d65a8fd5e2bb2d979ce8b491116))

## [0.4.5](https://github.com/muxinc/elements/compare/@mux-elements/mux-video@0.4.4...@mux-elements/mux-video@0.4.5) (2022-04-22)

### Bug Fixes

- point pkgjson#browser at mjs build for webpack 4 ([#191](https://github.com/muxinc/elements/issues/191)) ([a73a495](https://github.com/muxinc/elements/commit/a73a4951052bfc77cc24667b9bc0a05efbcbb355))

## [0.4.4](https://github.com/muxinc/elements/compare/@mux-elements/mux-video@0.4.3...@mux-elements/mux-video@0.4.4) (2022-04-18)

### Bug Fixes

- make mux-player size based on video element ([#185](https://github.com/muxinc/elements/issues/185)) ([e4af9a8](https://github.com/muxinc/elements/commit/e4af9a885720f172837eb20ea49dc96bf66a77be))

## [0.4.3](https://github.com/muxinc/elements/compare/@mux-elements/mux-video@0.4.2...@mux-elements/mux-video@0.4.3) (2022-04-12)

### Bug Fixes

- clear some state on playbackId change ([#174](https://github.com/muxinc/elements/issues/174)) ([af0738e](https://github.com/muxinc/elements/commit/af0738ea5ae5a75861f75fc2ae3809ada735f3e2))

## [0.4.2](https://github.com/muxinc/elements/compare/@mux-elements/mux-video@0.4.1...@mux-elements/mux-video@0.4.2) (2022-04-08)

### Bug Fixes

- **mux-video:** prevent forward custom attrs ([#172](https://github.com/muxinc/elements/issues/172)) ([91a7812](https://github.com/muxinc/elements/commit/91a7812dff7163396440d8d1af26f94d04d3fea3))

## [0.4.1](https://github.com/muxinc/elements/compare/@mux-elements/mux-video@0.4.0...@mux-elements/mux-video@0.4.1) (2022-04-01)

**Note:** Version bump only for package @mux-elements/mux-video

# [0.4.0](https://github.com/muxinc/elements/compare/@mux-elements/mux-video@0.3.0...@mux-elements/mux-video@0.4.0) (2022-03-28)

### Bug Fixes

- **mux-video:** initial muted autoplay attribute should autoplay muted ([#148](https://github.com/muxinc/elements/issues/148)) ([0757127](https://github.com/muxinc/elements/commit/0757127bc3095b43d3b265e46b5eb8123a7e1bb5))
- **mux-video:** use generateInitTime() instead of Date.now. ([3ac1722](https://github.com/muxinc/elements/commit/3ac1722dc2140b1970323d96fa908e384682f93e))
- prettier format all elements files ([741d607](https://github.com/muxinc/elements/commit/741d607521ca9578cfad9f0a9216a6565b4c56a1))

### Features

- add beaconCollectionDomain option to replace beaconDomain ([a44b699](https://github.com/muxinc/elements/commit/a44b699ae3138590b9d953f693f95971694658df))
