# Changelog

All notable changes to this project are documented here.

## [0.3.0](https://github.com/RAMEN-Suite/sushi-angular/compare/v0.2.2...v0.3.0) (2026-12-07)

### ⚠ BREAKING CHANGES

* **sushi:** add SUSHI_TEXTS token for application-wide component texts
* **sushi:** remove the no-op default button shape
* **sushi:** replace pagination and order list label objects with inputs

### Features

* **sushi:** add accordion heading level ([ca10791](https://github.com/RAMEN-Suite/sushi-angular/commit/ca107911a9ae231f27aec921515f55928ca54723))
* **sushi:** add label inputs for hardcoded component text ([0e81ff2](https://github.com/RAMEN-Suite/sushi-angular/commit/0e81ff2a5f8d6508665be7e8d2b347ded7bf9a18))
* **sushi:** add listbox compareWith ([f287af8](https://github.com/RAMEN-Suite/sushi-angular/commit/f287af864d14e5990c10345762838cd5aab1edd1))
* **sushi:** add SUSHI_TEXTS token for application-wide component texts ([5b91a78](https://github.com/RAMEN-Suite/sushi-angular/commit/5b91a787c8ba3702629d74d6e6d467ae184be29e))
* **sushi:** add translatable lightbox and chip remove labels ([bd85f66](https://github.com/RAMEN-Suite/sushi-angular/commit/bd85f668362c53f17a2f06f4a58da7dbaef5b3f2))
* **sushi:** align listbox filter label and group context with select ([1e824c8](https://github.com/RAMEN-Suite/sushi-angular/commit/1e824c82c6433fd74db473847d1f21194107775a))
* **sushi:** remove the no-op default button shape ([42ed956](https://github.com/RAMEN-Suite/sushi-angular/commit/42ed95658b78b0cd738ec35d7c615e89fab1608e))
* **sushi:** replace pagination and order list label objects with inputs ([5441b00](https://github.com/RAMEN-Suite/sushi-angular/commit/5441b003df89093f16033238c319e3bdce17c296))

### Bug Fixes

* **sushi:** announce color and selection changes only after user input ([0e09c6c](https://github.com/RAMEN-Suite/sushi-angular/commit/0e09c6cff8de024ef1867c5ba0f38f9bc35b6cd5))
* **sushi:** defer input number clamping to blur ([bf0144f](https://github.com/RAMEN-Suite/sushi-angular/commit/bf0144f32d8074d533f2a9a2bc3c549c173d87ff))
* **sushi:** format input numbers with the app locale and valid fraction digits ([e31be35](https://github.com/RAMEN-Suite/sushi-angular/commit/e31be356fa7ec9fb512c0498f402e37e9a3a4f33))
* **sushi:** hide tooltips on open drawer triggers ([45dc63f](https://github.com/RAMEN-Suite/sushi-angular/commit/45dc63f78d05b9ddca5618b8c778845a61d846df))
* **sushi:** let unremovable chips pass keys through ([93a33aa](https://github.com/RAMEN-Suite/sushi-angular/commit/93a33aabe0bef035568ac62839c24ba1022a3c26))
* **sushi:** restore drawer focus through focus monitor ([1b3e96b](https://github.com/RAMEN-Suite/sushi-angular/commit/1b3e96bb7f6642b7e0afd921117eaa5406ccdbda))
* **sushi:** show invalid state only after touch ([153e305](https://github.com/RAMEN-Suite/sushi-angular/commit/153e3050b3418ee942740937ec2cf4bd9d067602))

### Refactoring

* **sushi:** share menu settings through an internal context ([292daa6](https://github.com/RAMEN-Suite/sushi-angular/commit/292daa62f1d233447545c57f798cad6a2ffdf748))
* **sushi:** share select internals and overlay placement ([3b95f66](https://github.com/RAMEN-Suite/sushi-angular/commit/3b95f665bc10a263e40c73b653d3172aea9db933))
* **sushi:** tidy imports, queries and small inconsistencies ([267cde9](https://github.com/RAMEN-Suite/sushi-angular/commit/267cde91294f2117c7b866930e6d0bc840203340))

### Documentation

* **sushi:** document component text conventions ([e9262ad](https://github.com/RAMEN-Suite/sushi-angular/commit/e9262adf3baddcfaa3fa8bcb55238873aa581862))

## [0.2.2](https://github.com/RAMEN-Suite/sushi-angular/compare/v0.2.1...v0.2.2) (2026-11-23)

### Bug Fixes

* **sushi:** fix gallery navigation and update Angular ([a7963fb](https://github.com/RAMEN-Suite/sushi-angular/commit/a7963fbc41272478a8822138ab32c7dd05450c00))
* **sushi:** preserve range track appearance with DaisyUI 5.8 ([#102](https://github.com/RAMEN-Suite/sushi-angular/issues/102)) ([8da2ff5](https://github.com/RAMEN-Suite/sushi-angular/commit/8da2ff560f705e6f72c81682508fd8b4bf5e3940))

## [0.2.1](https://github.com/RAMEN-Suite/sushi-angular/compare/v0.2.0...v0.2.1) (2026-10-29)

### Features

* **sushi:** standardize component typography and compact spacing ([#83](https://github.com/RAMEN-Suite/sushi-angular/issues/83)) ([eb39ba2](https://github.com/RAMEN-Suite/sushi-angular/commit/eb39ba20c5a60ee8c4a0570d306152e1e129b589))

### Bug Fixes

* **sushi:** align shared styling and component contracts ([#87](https://github.com/RAMEN-Suite/sushi-angular/issues/87)) ([b7e8117](https://github.com/RAMEN-Suite/sushi-angular/commit/b7e81174f56154db7664b1025ae26b4195454124))
* **sushi:** apply shared style tokens consistently ([#82](https://github.com/RAMEN-Suite/sushi-angular/issues/82)) ([23eb5b7](https://github.com/RAMEN-Suite/sushi-angular/commit/23eb5b74950271401d610fa42e96e2774179267c))
* **sushi:** keep context menus open after pointer release ([#85](https://github.com/RAMEN-Suite/sushi-angular/issues/85)) ([96b2bcb](https://github.com/RAMEN-Suite/sushi-angular/commit/96b2bcbb530f967fb7dd4f7dcff17c88adb7f482))
* **sushi:** keep otp focus rings consistent and visible ([#88](https://github.com/RAMEN-Suite/sushi-angular/issues/88)) ([fba2576](https://github.com/RAMEN-Suite/sushi-angular/commit/fba2576ef3cbf2f09f9eb5e67bdfcbaa6c251bec))
* **sushi:** localize autocomplete suggestion announcements ([#79](https://github.com/RAMEN-Suite/sushi-angular/issues/79)) ([e6eb02e](https://github.com/RAMEN-Suite/sushi-angular/commit/e6eb02effdb68c92b2f09b7ae67b282096340cfe))

### Refactoring

* **sushi:** align component input and type conventions ([#84](https://github.com/RAMEN-Suite/sushi-angular/issues/84)) ([5f880b1](https://github.com/RAMEN-Suite/sushi-angular/commit/5f880b1ad1791934d499edb591704d951be2101d))

### Documentation

* **sushi:** correct commit scope example ([900466c](https://github.com/RAMEN-Suite/sushi-angular/commit/900466c31a9a5cf134db17b677b120faec86fa95))

## [0.2.0](https://github.com/RAMEN-Suite/sushi-angular/compare/v0.1.4...v0.2.0) (2026-10-20)

### ⚠ BREAKING CHANGES

* **sushi:** replace order list with compact row controls ([#71](https://github.com/RAMEN-Suite/sushi-angular/issues/71))

### Features

* **sushi:** add explicit autocomplete opening controls ([#65](https://github.com/RAMEN-Suite/sushi-angular/issues/65)) ([330098e](https://github.com/RAMEN-Suite/sushi-angular/commit/330098edcd177d0f6aa5178977b69cdeb2ce036e))
* **sushi:** add explicit dialog repositioning ([#66](https://github.com/RAMEN-Suite/sushi-angular/issues/66)) ([a5fa37c](https://github.com/RAMEN-Suite/sushi-angular/commit/a5fa37c716bba16bbbcf2b7b1a5769d34553f907))
* **sushi:** add independent accordion actions ([#67](https://github.com/RAMEN-Suite/sushi-angular/issues/67)) ([d28f334](https://github.com/RAMEN-Suite/sushi-angular/commit/d28f3342bcf1f9617b0438a7c6d0349dd5be1b3f))
* **sushi:** add searchable select popups ([#64](https://github.com/RAMEN-Suite/sushi-angular/issues/64)) ([d434c0c](https://github.com/RAMEN-Suite/sushi-angular/commit/d434c0c4e9f00a22fe65b461ea433cadfbedeb39))
* **sushi:** replace order list with compact row controls ([#71](https://github.com/RAMEN-Suite/sushi-angular/issues/71)) ([6cce3c1](https://github.com/RAMEN-Suite/sushi-angular/commit/6cce3c122e2f37308f5f03b4894a713cba3852b2))

### Bug Fixes

* **sushi:** localize number input step labels ([94ba13c](https://github.com/RAMEN-Suite/sushi-angular/commit/94ba13c1cf2aba37539c0821de935f0f61357d73))
* **sushi:** preserve text composition in selection controls ([#70](https://github.com/RAMEN-Suite/sushi-angular/issues/70)) ([bef8ed1](https://github.com/RAMEN-Suite/sushi-angular/commit/bef8ed1e10f82c7575b23f404bcfff90cb59056f))
* **sushi:** prevent tooltip reopening after activation ([#69](https://github.com/RAMEN-Suite/sushi-angular/issues/69)) ([ee214c4](https://github.com/RAMEN-Suite/sushi-angular/commit/ee214c41ac91a1a9d71e8ee1795893f2a4c711c1))

### Refactoring

* **sushi:** align code and check types ([#68](https://github.com/RAMEN-Suite/sushi-angular/issues/68)) ([686309f](https://github.com/RAMEN-Suite/sushi-angular/commit/686309f53ce5f8797de0e2c2c95b54082987c17a))

## [0.1.4](https://github.com/RAMEN-Suite/sushi-angular/compare/v0.1.3...v0.1.4) (2026-10-12)

### Features

* **sushi:** improve component customization, motion and focus styles ([#54](https://github.com/RAMEN-Suite/sushi-angular/issues/54)) ([c80ebd9](https://github.com/RAMEN-Suite/sushi-angular/commit/c80ebd91280307504611f6a42b7660918aef6bb6))

### Bug Fixes

* **sushi:** correct dialog labels and component layout ([#47](https://github.com/RAMEN-Suite/sushi-angular/issues/47)) ([822e60d](https://github.com/RAMEN-Suite/sushi-angular/commit/822e60d1ef71ba7afb2cd9131ce50d48e5d98d82))
* **sushi:** correct dialog styling and positioning ([#45](https://github.com/RAMEN-Suite/sushi-angular/issues/45)) ([329af8f](https://github.com/RAMEN-Suite/sushi-angular/commit/329af8fe69f470740a7ac14c0fbf0a2951971a31))
* **sushi:** support select interaction in modal dialogs ([#46](https://github.com/RAMEN-Suite/sushi-angular/issues/46)) ([f6f45a0](https://github.com/RAMEN-Suite/sushi-angular/commit/f6f45a0c9dd0817a43e3e5e65f87c61a4ca65755))

## [0.1.3](https://github.com/RAMEN-Suite/sushi-angular/compare/v0.1.2...v0.1.3) (2026-10-06)

### Bug Fixes

* **playground:** align page captions across component tabs ([#37](https://github.com/RAMEN-Suite/sushi-angular/issues/37)) ([847cee5](https://github.com/RAMEN-Suite/sushi-angular/commit/847cee5aae99c3a1dd181aedc6d339cf121250d5))

### Documentation

* document setup, pull request flow and dependency policy ([#12](https://github.com/RAMEN-Suite/sushi-angular/issues/12)) ([fb9a17f](https://github.com/RAMEN-Suite/sushi-angular/commit/fb9a17fd8095fb9b72af510f2c90d648c570b59c))
* **sushi:** remove stale project documentation ([#11](https://github.com/RAMEN-Suite/sushi-angular/issues/11)) ([f8b880e](https://github.com/RAMEN-Suite/sushi-angular/commit/f8b880ef8c92556d497ed7c5b491bec2c97f4401))

## [0.1.2](https://github.com/RAMEN-Suite/sushi-angular/compare/v0.1.1...v0.1.2) (2026-10-01)

### Features

* **sushi:** polish components and playground design ([#6](https://github.com/RAMEN-Suite/sushi-angular/issues/6)) ([106ed56](https://github.com/RAMEN-Suite/sushi-angular/commit/106ed56ebb26bcf47d16a6aa622c3d60100e11c1))
* **sushi:** support custom dialog coordinates ([#5](https://github.com/RAMEN-Suite/sushi-angular/issues/5)) ([efdc6cd](https://github.com/RAMEN-Suite/sushi-angular/commit/efdc6cde4098cfebe3c511949b1b2d2a25ddbac5))

### Bug Fixes

* **sushi:** polish responsive navigation and touch feedback ([#9](https://github.com/RAMEN-Suite/sushi-angular/issues/9)) ([34cb9b4](https://github.com/RAMEN-Suite/sushi-angular/commit/34cb9b4ddd2138580485d440bb456294eefe673c))

### Documentation

* **sushi:** polish package documentation ([#10](https://github.com/RAMEN-Suite/sushi-angular/issues/10)) ([5f45b18](https://github.com/RAMEN-Suite/sushi-angular/commit/5f45b186737656c5ae10b3fcd868914bc2574aec))

## [0.1.1](https://github.com/RAMEN-Suite/sushi-angular/compare/v0.1.0...v0.1.1) (2026-09-27)

### Bug Fixes

* **playground:** resolve assets from deployment base ([#2](https://github.com/RAMEN-Suite/sushi-angular/issues/2)) ([deb2a11](https://github.com/RAMEN-Suite/sushi-angular/commit/deb2a118d4051cb1b4196bd926644c7fe31a6214))
* **sushi:** improve mobile layouts and selection feedback ([#4](https://github.com/RAMEN-Suite/sushi-angular/issues/4)) ([7faeed4](https://github.com/RAMEN-Suite/sushi-angular/commit/7faeed4bc51eb9e679f866dac777dcd31ffa4d91))

## 0.1.0 (2026-09-23)

### ⚠ BREAKING CHANGES

* **code:** Added copy button and refactored component.

### Features

* **accordion:** add accessible accordion ([f466ff9](https://github.com/RAMEN-Suite/sushi-angular/commit/f466ff99827537b5ee25ddf0b2d0dd5907674a87))
* add badge directive ([b45b10b](https://github.com/RAMEN-Suite/sushi-angular/commit/b45b10be5a2334939c946497ee07a0c6b8ee7b4d))
* add button directive ([0138512](https://github.com/RAMEN-Suite/sushi-angular/commit/0138512d55426986cfd1e81059af66afdb7eba78))
* add divider directive ([0850ffa](https://github.com/RAMEN-Suite/sushi-angular/commit/0850ffa7478257dc14d423399c78261f047ddcd1))
* Added card directive. ([45d00f0](https://github.com/RAMEN-Suite/sushi-angular/commit/45d00f076361a8625a2cdce0dc0882961b43c3d2))
* Added code directive. ([c60f8c6](https://github.com/RAMEN-Suite/sushi-angular/commit/c60f8c63aa3387d85246ee27c073e404e6df1505))
* **autofocus:** Added autofocus component. ([ba511b7](https://github.com/RAMEN-Suite/sushi-angular/commit/ba511b78bb1150847d273a4bc643fd0a9defe7ea))
* automate theme reference and strengthen browser coverage ([766734c](https://github.com/RAMEN-Suite/sushi-angular/commit/766734ca7af2a8b36f9c627385897afee71ae4f6))
* **avatar:** Added combined avatar with masks and shapes. ([6c00127](https://github.com/RAMEN-Suite/sushi-angular/commit/6c00127f852414f3cbef6f4bb2355ff36a415160))
* **checkbox:** Added checkbox component. ([f5cdad0](https://github.com/RAMEN-Suite/sushi-angular/commit/f5cdad0e224b74f1210e8be89ed4e12bab456900))
* **code:** Added copy button and refactored component. ([ce4e440](https://github.com/RAMEN-Suite/sushi-angular/commit/ce4e440d802a0720adeb12c8f29639804e0a6495))
* **components:** added form and selection controls ([fc503a3](https://github.com/RAMEN-Suite/sushi-angular/commit/fc503a36a034eecd95ceeb86f6d1bf5156f6c185))
* **components:** complete remaining component suite ([4c88ed9](https://github.com/RAMEN-Suite/sushi-angular/commit/4c88ed9a8708497ffb0dc38f6892e21e22846359))
* **components:** expand selection and feedback controls ([25094d6](https://github.com/RAMEN-Suite/sushi-angular/commit/25094d6b63ebdd929593a7d0bfeaf7870a519694))
* **components:** refine display and feedback primitives ([c4df95d](https://github.com/RAMEN-Suite/sushi-angular/commit/c4df95d5a992e29ae070db5dd62decd6b51672a0))
* **data-view:** add flexible collection layouts ([e558d54](https://github.com/RAMEN-Suite/sushi-angular/commit/e558d548a1c758b5b22278a3cc8069de71770b7b))
* **dialog:** add accessible dialog behaviors ([7369a44](https://github.com/RAMEN-Suite/sushi-angular/commit/7369a4495c0844e750f27148ceb8953a30b7027c))
* **docs:** generate component styling references ([e35f503](https://github.com/RAMEN-Suite/sushi-angular/commit/e35f50391fda578c3c2cb546643b57b2a2959237))
* **feedback:** add reusable mask and toast primitives ([b6bd478](https://github.com/RAMEN-Suite/sushi-angular/commit/b6bd478e4a2e9c8a392b9acdd9bf113c5a231927))
* **fieldset:** Added fieldset component. ([4e97166](https://github.com/RAMEN-Suite/sushi-angular/commit/4e97166ea9b734062ee60ec3386e43ca7bd01bfc))
* **file-input:** Added directive. ([fe8a023](https://github.com/RAMEN-Suite/sushi-angular/commit/fe8a02376b8923a7e245d037e9dae9c23c0eb737))
* **form-field:** Added directives. ([7ed8383](https://github.com/RAMEN-Suite/sushi-angular/commit/7ed83838eb70a52f428bbd0ca6ebe8ec47edc852))
* **gallery:** integrate grouped lightbox navigation ([a83ee3f](https://github.com/RAMEN-Suite/sushi-angular/commit/a83ee3f1beb3de956cb42344a6ab288b7b8e0745))
* **icon:** Added icon page for using Lucide. ([fc182fc](https://github.com/RAMEN-Suite/sushi-angular/commit/fc182fc578ee5d487ec63ecdea168035f3db0827))
* **indicator:** Added indicator with vertical and horizontal positions. ([dee1039](https://github.com/RAMEN-Suite/sushi-angular/commit/dee1039a904a6c5fc19e921202fd86e518e569f1))
* **kbd:** Added keyboard key component with keydown-animation. ([da94b9b](https://github.com/RAMEN-Suite/sushi-angular/commit/da94b9b6161b08592b3f2b4b2867e8e79ffa0f59))
* **list:** add configurable row density ([07ff0f8](https://github.com/RAMEN-Suite/sushi-angular/commit/07ff0f8348446cb0b97a6ef8c90d77aa7641c5bc))
* **list:** add optional row hover treatment ([42be9ff](https://github.com/RAMEN-Suite/sushi-angular/commit/42be9ff8ae12e47360b4e11149ba979f61ce6e41))
* **list:** add typed list ([cfd38fd](https://github.com/RAMEN-Suite/sushi-angular/commit/cfd38fd7b30506dacd541232d0b652bf7dd6f0a8))
* **listbox:** add accessible listbox ([1fca578](https://github.com/RAMEN-Suite/sushi-angular/commit/1fca578ecdc9611294ac48327e02f92ac04c4a42))
* **menu:** add accessible menus ([d4d4835](https://github.com/RAMEN-Suite/sushi-angular/commit/d4d483545bf08ef0b9070ee7ff8020b1fd8b3624))
* **message:** Added alert messages. ([eef8bae](https://github.com/RAMEN-Suite/sushi-angular/commit/eef8bae2e89c470af43a3de164740c6883fa8232))
* **navbar:** add responsive application navigation ([2c7bde4](https://github.com/RAMEN-Suite/sushi-angular/commit/2c7bde4da98a79b15209c530fff7ab950efe27e2))
* **navbar:** refine responsive layout controls ([af3709f](https://github.com/RAMEN-Suite/sushi-angular/commit/af3709f8764acacad362cad2e2bb6e7f0d842058))
* **order-list:** add reorderable list ([6da6fa7](https://github.com/RAMEN-Suite/sushi-angular/commit/6da6fa7dbd18cb244da6fe11cd21bd0a0844b7d9))
* **pagination:** add accessible pagination ([cb87d87](https://github.com/RAMEN-Suite/sushi-angular/commit/cb87d87ed2119cb121907a25928dcb9adaa0c2b0))
* **playground:** add quality overview ([15bfb81](https://github.com/RAMEN-Suite/sushi-angular/commit/15bfb817b8ef9db06dc6a7943e22b9996ebfa4ef))
* **playground:** add syntax highlighting ([01ef70e](https://github.com/RAMEN-Suite/sushi-angular/commit/01ef70e53bce2a6ea8ae073c198f8d292c845d2f))
* **playground:** expand generated API references ([b4325cf](https://github.com/RAMEN-Suite/sushi-angular/commit/b4325cf1b9c984fb2e7bbeb8dac9a5cb7ac680e2))
* refine component APIs and playground ([aa22d44](https://github.com/RAMEN-Suite/sushi-angular/commit/aa22d442a584793ee5a39c7a096dd754c5251e5f))
* **spinner:** Added loading spinner. ([215528e](https://github.com/RAMEN-Suite/sushi-angular/commit/215528e58d4866a0242f9f796b9d11a06933ce39))
* **status:** Added status elements with animations. ([143cb2d](https://github.com/RAMEN-Suite/sushi-angular/commit/143cb2d5563ebd8bd419d1ca67f36f1bd98a7255))
* **styles:** Added directive stylings. ([4373f51](https://github.com/RAMEN-Suite/sushi-angular/commit/4373f510b9498cc672185aa24906c404cc86a0e2))
* **table:** add responsive data tables ([134b673](https://github.com/RAMEN-Suite/sushi-angular/commit/134b673a138c98054e3d5bcc425803684bdfb565))
* **toggle-button:** Added new form button ([8f5cabe](https://github.com/RAMEN-Suite/sushi-angular/commit/8f5cabe2b27d8c0e1adf8ed2b708b2f4c9893c30))

### Bug Fixes

* **a11y:** keep disabled controls focusable ([3f53686](https://github.com/RAMEN-Suite/sushi-angular/commit/3f5368693cdfd4b593c10347910710c720ffc8cb))
* **build:** support CommonJS type checking ([0e617b9](https://github.com/RAMEN-Suite/sushi-angular/commit/0e617b983e06852d9b56f23910a9a89508968037))
* **button:** block disabled consumer actions ([6338da6](https://github.com/RAMEN-Suite/sushi-angular/commit/6338da67304d7bdb95869bc67d7d06c6347a4a6f))
* **button:** Fixed default not showing correctly. ([828dcc1](https://github.com/RAMEN-Suite/sushi-angular/commit/828dcc1de930a4eda8873e561ca50b56fef69d5c))
* **code:** keep copy control visible ([670b1d5](https://github.com/RAMEN-Suite/sushi-angular/commit/670b1d5854eb8aaf066882a46afdf4c6a7b0c707))
* fixed notices.md file name for release creation ([0d26741](https://github.com/RAMEN-Suite/sushi-angular/commit/0d267419a05156f66705ee640c1eb950c2ebe11b))
* **input:** refined keyboard focus behavior ([9a7b6de](https://github.com/RAMEN-Suite/sushi-angular/commit/9a7b6de01c29e430c3767cacfe407eecdab7bb11))
* **lightbox:** restore focus across browsers ([9988f5d](https://github.com/RAMEN-Suite/sushi-angular/commit/9988f5d548d0fd015a49a8065ed4a08b213fdbac))
* **menu:** isolate separators and pressed states ([d653742](https://github.com/RAMEN-Suite/sushi-angular/commit/d65374262dafca8db45f051d1a55ba651e72485b))
* **message:** Fixed message actions. ([0ea115f](https://github.com/RAMEN-Suite/sushi-angular/commit/0ea115fcf1268a8dadd07b6f93aa08f5b505a993))
* **navbar:** align wrapped content and shell navigation ([ff55976](https://github.com/RAMEN-Suite/sushi-angular/commit/ff5597614e1e4da1476e31dae1885a66d3a4cfb0))
* **order-list:** preserve focus after keyboard reorder ([edf2a1a](https://github.com/RAMEN-Suite/sushi-angular/commit/edf2a1a665333ce1bfa7648943e1c5e95f3153ed))
* **playground:** align logo with original theme red ([c7dcce5](https://github.com/RAMEN-Suite/sushi-angular/commit/c7dcce5538f133d24adfbad20872dbd87f080870))
* **playground:** initialize active navigation from location ([5bec406](https://github.com/RAMEN-Suite/sushi-angular/commit/5bec406c30046e38da9e43d97df9f37f9f6bc758))
* **playground:** resolve docs from deployment base ([46f260d](https://github.com/RAMEN-Suite/sushi-angular/commit/46f260d436efb09c99edbd2677a5c678e278325b))
* **playground:** restore navigation scroll positions ([2272ec3](https://github.com/RAMEN-Suite/sushi-angular/commit/2272ec386acbd90fa5a8e619c2bc751fcd268a0f))
* **selection:** align active and joined states ([5c4a2cf](https://github.com/RAMEN-Suite/sushi-angular/commit/5c4a2cfa570da4e50df53afc17cd6e5a6885119b))
* **status:** Fixed status animations. ([1e6aa61](https://github.com/RAMEN-Suite/sushi-angular/commit/1e6aa6178f9970684619a2d49facd28c56bb5c80))
* **sushi:** remove Angular rendering warnings ([bb91ba9](https://github.com/RAMEN-Suite/sushi-angular/commit/bb91ba9103a8e24430939d5cd6dc0210c80de1e0))

### Refactoring

* audit actions navigation and overlays ([1fd713c](https://github.com/RAMEN-Suite/sushi-angular/commit/1fd713c9ad689c38a5deb631c924d5b9673d107b))
* audit form and selection components ([dd9bb32](https://github.com/RAMEN-Suite/sushi-angular/commit/dd9bb32b4b33351f837a2a5642816209cd71a7ed))
* **autofocus:** Added aria-disabled. ([2c53e9f](https://github.com/RAMEN-Suite/sushi-angular/commit/2c53e9f6d9a6b490081fa98bde96e2faecae243b))
* **autofocus:** Removed preventScroll. ([1e6598e](https://github.com/RAMEN-Suite/sushi-angular/commit/1e6598ecc4150b60eedee666230525bcdbe006cb))
* **autofocus:** Removed standalone default and global types. ([f16366b](https://github.com/RAMEN-Suite/sushi-angular/commit/f16366be8678cc9e85373124da71b9ba9cb4a8d1))
* **avatar:** Rebuilt and -designed avatar component. ([4e53db1](https://github.com/RAMEN-Suite/sushi-angular/commit/4e53db1eeafcb4498fb51deb6900669a914c3c03))
* **avatar:** Removed folder. ([b37adaf](https://github.com/RAMEN-Suite/sushi-angular/commit/b37adaf4f9c2f491b08886cf6ee82f03b7e98090))
* **avatar:** Updated global types and interfaces. ([04ea281](https://github.com/RAMEN-Suite/sushi-angular/commit/04ea281bd0bbddd13a54834b1565486613d0eda3))
* **badge:** Changed badge page examples. ([8d42815](https://github.com/RAMEN-Suite/sushi-angular/commit/8d42815432acf2597859b7daeba095143c6e8ba8))
* **badge:** Updated global types and interfaces. ([8fd94ba](https://github.com/RAMEN-Suite/sushi-angular/commit/8fd94baa39e37d647496c179031bf296da272434))
* **button:** Changed attribute declaration. ([8fec57b](https://github.com/RAMEN-Suite/sushi-angular/commit/8fec57bfe77def13b4ad20649381d4f1b0db5899))
* **button:** New code conventions ([ceef00e](https://github.com/RAMEN-Suite/sushi-angular/commit/ceef00ef35d7a1a542900209ca45ce2b3aba2f32))
* **button:** Replaced HostListener. ([c2b73a4](https://github.com/RAMEN-Suite/sushi-angular/commit/c2b73a4042d264b22f72edfd9cfe13cbe7018423))
* **button:** Updated global types and interfaces. ([4847121](https://github.com/RAMEN-Suite/sushi-angular/commit/48471211849d8b36d0e5ef7ce773f40b7c102f1c))
* **card:** Added card font sizes and additional stylings. ([183eab1](https://github.com/RAMEN-Suite/sushi-angular/commit/183eab1d71d00b5a26bbb4833a3537c61b57f547))
* **card:** Changed to component. ([cf90666](https://github.com/RAMEN-Suite/sushi-angular/commit/cf906665cd8f8e062cc16196e1ca1e903a43cfd6))
* **card:** Clean up. ([f372377](https://github.com/RAMEN-Suite/sushi-angular/commit/f37237797f0e464a8fd9336f62454bd1a9be1061))
* **card:** Condensed card parts from multiple files to a single file. ([0d9270f](https://github.com/RAMEN-Suite/sushi-angular/commit/0d9270f685abffd22060a777c3da478fb3ff31e9))
* **card:** Split directives. ([418c10e](https://github.com/RAMEN-Suite/sushi-angular/commit/418c10e955763747d9be9abe11dfb42d7bfab652))
* **checkbox:** Updated global types and interfaces. ([3de0ba6](https://github.com/RAMEN-Suite/sushi-angular/commit/3de0ba67c684896aa1537706a5406514b738d7a3))
* Code clean up. ([59ce8ca](https://github.com/RAMEN-Suite/sushi-angular/commit/59ce8ca19a20610f24ceec44930edaac65d9d7c8))
* **code:** Added default square shape. ([d7eef03](https://github.com/RAMEN-Suite/sushi-angular/commit/d7eef0391cad287e2a814d8b264eb9e5b024e067))
* **code:** Added toggle-button and more examples. ([8b20140](https://github.com/RAMEN-Suite/sushi-angular/commit/8b20140906ddac839f096d19202aaf0cfaf4072b))
* **code:** Replace toggle-button with a normal button. ([603a105](https://github.com/RAMEN-Suite/sushi-angular/commit/603a1053c5f556c417202cb270b64eb1a0cf7a95))
* **code:** Updated directory contents. ([811f428](https://github.com/RAMEN-Suite/sushi-angular/commit/811f428bab255d1e984fc0d6085dffbf616dfd13))
* **code:** Updated global types and interfaces. ([04139be](https://github.com/RAMEN-Suite/sushi-angular/commit/04139be2872c4cb1ebca4f12e9cd9db1797c1118))
* **core:** align components with library guidelines ([79dbb69](https://github.com/RAMEN-Suite/sushi-angular/commit/79dbb69f78836e1c5c1219619dbc3f3cbb7112dd))
* **dialog:** complete native dialog API ([652425d](https://github.com/RAMEN-Suite/sushi-angular/commit/652425df208bc3d9dd373d5cb6cd5087eed7bc50))
* **divider:** Changed divider page examples. ([66b796f](https://github.com/RAMEN-Suite/sushi-angular/commit/66b796feb6087c5e0cf1e06678d8a32d902e99ce))
* **divider:** Updated global types and interfaces. ([9f51fee](https://github.com/RAMEN-Suite/sushi-angular/commit/9f51fee5b8f6a56677647b84abf789fa725769b8))
* **docs:** audit display layout and utilities ([a555877](https://github.com/RAMEN-Suite/sushi-angular/commit/a555877ec97127997c1270aaad547f055b14a0a4))
* **docs:** generate maintainable API references ([ef4500f](https://github.com/RAMEN-Suite/sushi-angular/commit/ef4500f476e4fbeeedfc6f032fd6b932012774bb))
* **drawer:** clarify persistent responsive behavior ([a1f326d](https://github.com/RAMEN-Suite/sushi-angular/commit/a1f326d407cadfdc3a7380b1312a876a0bfedd08))
* **drawer:** simplify API and examples ([7be518c](https://github.com/RAMEN-Suite/sushi-angular/commit/7be518cef455144040101a33a5f13559c1433e40))
* **fieldset:** refactored directive setup and styling ([ecd8932](https://github.com/RAMEN-Suite/sushi-angular/commit/ecd89320724c1873c98b062b42b584e54e57420c))
* **fieldset:** Updated directory contents. ([a875c23](https://github.com/RAMEN-Suite/sushi-angular/commit/a875c23d943bfddab61ac7db22f39aa42710d1b9))
* **forms:** simplify control composition ([7e9876f](https://github.com/RAMEN-Suite/sushi-angular/commit/7e9876f3939d92bdbeee47340a4856233effa266))
* **input:** aligned controls and examples ([3811daa](https://github.com/RAMEN-Suite/sushi-angular/commit/3811daa3ef20af7f6f28e44bdc00f687ec230959))
* **input:** updated examples and input semantics ([3cc61e8](https://github.com/RAMEN-Suite/sushi-angular/commit/3cc61e8be9b9f1469ac489d31f0e50774f0ef560))
* **menu:** isolate internal renderers ([5131391](https://github.com/RAMEN-Suite/sushi-angular/commit/513139161cab7582dee90bbe384f0e4c2fb0be42))
* **navbar:** refine states and playground shell ([48dfd07](https://github.com/RAMEN-Suite/sushi-angular/commit/48dfd07c892966ec20d9fb46fe1945c856708ffa))
* **navbar:** streamline navigation api and app shell ([e984cef](https://github.com/RAMEN-Suite/sushi-angular/commit/e984cefb342589b8fd83a17bf722723acdd3a558))
* **navigation:** add typed sidebar rail flyouts ([c7b12ed](https://github.com/RAMEN-Suite/sushi-angular/commit/c7b12ed1ed7bca782490e69527021b37cbf89b7f))
* **pagination:** streamline API examples and coverage ([c41ccb6](https://github.com/RAMEN-Suite/sushi-angular/commit/c41ccb682fc56ebf8cce0b07edb9ddb17fb6480c))
* **playground:** Code clean up. ([f22989f](https://github.com/RAMEN-Suite/sushi-angular/commit/f22989f51bb05a724c3adb7c71aad1dd478968f0))
* **playground:** compose examples from sushi primitives ([c9c4508](https://github.com/RAMEN-Suite/sushi-angular/commit/c9c450865766e9fa5db43fd2e061831898ba66e1))
* **playground:** refine overview and shortcut spacing ([7b804ed](https://github.com/RAMEN-Suite/sushi-angular/commit/7b804ed0b0277553998b6c08c2ebbfd611ab9dd9))
* **playground:** reuse library components ([e565d14](https://github.com/RAMEN-Suite/sushi-angular/commit/e565d14e26012e632964fc02cbffdd644542a10f))
* **playground:** separate API reference pages ([9513eaf](https://github.com/RAMEN-Suite/sushi-angular/commit/9513eafa120110cb09c12052aa8bb488013bf8be))
* **playground:** simplified page structure ([16bff74](https://github.com/RAMEN-Suite/sushi-angular/commit/16bff74cb6201454e09c3825c9e6885464c769db))
* **playground:** Updated playground component apis. ([c8af780](https://github.com/RAMEN-Suite/sushi-angular/commit/c8af78069e9f9c8a564d13438ac30c62bf635b68))
* **playground:** use sushi list for shortcuts ([d5add33](https://github.com/RAMEN-Suite/sushi-angular/commit/d5add33fcc3b3fc077d2cd0c180d5501fecc34ba))
* Renamed components and classes. ([7e64d13](https://github.com/RAMEN-Suite/sushi-angular/commit/7e64d131f15511b994ea5a738c52c716076cb815))
* **selection:** simplify shared behavior ([1e0d6d0](https://github.com/RAMEN-Suite/sushi-angular/commit/1e0d6d009b791cf879266c8f1ba2220c155f0c25))
* **sidebar:** remove default frame ([cb430ea](https://github.com/RAMEN-Suite/sushi-angular/commit/cb430ea1e57dbcb01e7e8bffd3dc5f412d6d4f4e))
* **tabs:** align behavior with common UX patterns ([707d1ea](https://github.com/RAMEN-Suite/sushi-angular/commit/707d1eae3824ae34841f658eb4b72424894e7fad))
* **test:** group specs by feature ([c11d85e](https://github.com/RAMEN-Suite/sushi-angular/commit/c11d85ec4dbbbb3be77a948ab1ca7363a68cc803))
* **test:** scope unit tests to library ([922454f](https://github.com/RAMEN-Suite/sushi-angular/commit/922454f1f91af8a0c3002b23b446d91c349ddc82))
* **toggle-button:** Refactored clicked toggle-buttons. ([d514952](https://github.com/RAMEN-Suite/sushi-angular/commit/d514952f98a789791ec28e67f20473fe55959dac))
* update code conventions and styling. ([3d2b3a3](https://github.com/RAMEN-Suite/sushi-angular/commit/3d2b3a31bb2b1ea42b910e1aa5f0b9bdfb4eb0e4))
* Updated examples. ([ce67426](https://github.com/RAMEN-Suite/sushi-angular/commit/ce67426442b3e7779c81ce213351abf73c5748c6))

### Documentation

* add component creation workflow ([e00c2c1](https://github.com/RAMEN-Suite/sushi-angular/commit/e00c2c11af0c7745c015a18c33aba7d6012a9b1e))
* **api:** document public component APIs ([9c1e586](https://github.com/RAMEN-Suite/sushi-angular/commit/9c1e5868322a17b26fcc2dfc0603cc90a9b20768))
* describe signal tests and package install gate ([3c73f9c](https://github.com/RAMEN-Suite/sushi-angular/commit/3c73f9c4aac0c251b3ed7c1bfd51a668d4f34bd1))
* explain local package testing ([7daa744](https://github.com/RAMEN-Suite/sushi-angular/commit/7daa744e25c36ead0752bdc6380b5dd5c9556f11))
* **media:** replace gallery artwork with optimized photos ([5b352ed](https://github.com/RAMEN-Suite/sushi-angular/commit/5b352ed6a9951ebecf5baa518bb497dda05649df))
* **navbar:** add submenu example ([3e44590](https://github.com/RAMEN-Suite/sushi-angular/commit/3e4459085099f1738a7575ce6b765d7d40c3b31a))
* **playground:** add focused contributor guides ([87e5c39](https://github.com/RAMEN-Suite/sushi-angular/commit/87e5c392e8eddd31fa5d029db69e156e8156aa79))
* **playground:** added component examples and API references ([dda793d](https://github.com/RAMEN-Suite/sushi-angular/commit/dda793dfc3c3d56eb651ebeb83f2c4c0c885ba67))
* **playground:** align form control examples ([cad19eb](https://github.com/RAMEN-Suite/sushi-angular/commit/cad19ebcb96bdac25c796b96c7bf112baa525812))
* **playground:** expand selection examples and references ([1a0a09c](https://github.com/RAMEN-Suite/sushi-angular/commit/1a0a09caeab8992dca1772cdbbfca807f1a9676f))
* **playground:** rebuild component examples ([fe0e4d8](https://github.com/RAMEN-Suite/sushi-angular/commit/fe0e4d8178465c433467e515a1c390c564eca364))
* **repo:** simplify release checklist ([e565fe0](https://github.com/RAMEN-Suite/sushi-angular/commit/e565fe018aaf8bbf0de87596715ef20a0bb3e690))
* streamline component development guide ([56b6486](https://github.com/RAMEN-Suite/sushi-angular/commit/56b64867a7172dc23bdd1973149a38757a5fd70c))
* update component replacements ([c7575f9](https://github.com/RAMEN-Suite/sushi-angular/commit/c7575f92bde49f915f032401897dfd51258d6efc))
* update readme ([884532f](https://github.com/RAMEN-Suite/sushi-angular/commit/884532f83bc7044b0e93ff74ebf1e8f7cdb4b61b))
* Updated README.md. ([a70a812](https://github.com/RAMEN-Suite/sushi-angular/commit/a70a812396f903d01abf57459c9b4629e6be8b88))

### Reverts

* Revert "chore: install fixed peer deps" ([929c0f3](https://github.com/RAMEN-Suite/sushi-angular/commit/929c0f3d3df96f9bbe05384f922ee9d174cab3ac))
