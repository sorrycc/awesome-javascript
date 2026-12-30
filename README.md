# Awesome JavaScript

[![Awesome](https://cdn.jsdelivr.net/gh/sindresorhus/awesome@d7305f38d29fed78fa85652e3a63e154dd8e8829/media/badge.svg)](https://github.com/sorrycc/awesome-javascript/)

A curated list of libraries, tools, and learning resources for JavaScript and TypeScript.

**💰 Paid** indicates paid options, including resources with a free tier. **📦 Archived** indicates that the GitHub repository is archived.

## Contents

* [Build and Packaging](#build-and-packaging)
  * [Package Managers](#package-managers)
  * [Component Management](#component-management)
  * [Loaders](#loaders)
  * [Transpilers](#transpilers)
  * [Bundlers](#bundlers)
  * [Minimizers](#minimizers)
  * [Type Checkers](#type-checkers)
* [Testing and Code Quality](#testing-and-code-quality)
  * [Testing Frameworks](#testing-frameworks)
  * [Assertions and Test Utilities](#assertions-and-test-utilities)
  * [Coverage](#coverage)
  * [Test Runners and Browser Automation](#test-runners-and-browser-automation)
  * [QA Tools](#qa-tools)
  * [Benchmark](#benchmark)
* [Application Development](#application-development)
  * [MVC Frameworks and Libraries](#mvc-frameworks-and-libraries)
  * [Node-Powered CMS Frameworks](#node-powered-cms-frameworks)
  * [Templating Engines](#templating-engines)
  * [Routing](#routing)
  * [Streaming](#streaming)
  * [Generators](#generators)
  * [Game Engines](#game-engines)
* [Data Visualization](#data-visualization)
  * [Timeline](#timeline)
  * [Spreadsheet](#spreadsheet)
  * [Maps](#maps)
* [Documentation](#documentation)
* [Utilities](#utilities)
  * [Files](#files)
  * [Functional Programming](#functional-programming)
  * [Reactive Programming](#reactive-programming)
  * [Data Structure](#data-structure)
  * [Date](#date)
  * [String](#string)
  * [Number](#number)
  * [Storage](#storage)
  * [Color](#color)
  * [i18n And l10n](#i18n-and-l10n)
  * [Control Flow](#control-flow)
  * [Security](#security)
  * [Log](#log)
  * [RegExp](#regexp)
  * [Browser Detection](#browser-detection)
  * [Operating System](#operating-system)
  * [Web Worker](#web-worker)
* [Networking and Data](#networking-and-data)
  * [API](#api)
  * [SDK](#sdk)
  * [Full Text Search](#full-text-search)
  * [ORM](#orm)
  * [WebSockets](#websockets)
* [Machine Learning and AI](#machine-learning-and-ai)
  * [Machine Learning](#machine-learning)
  * [Vision Detection](#vision-detection)
  * [Generative AI](#generative-ai)
* [UI and Media](#ui-and-media)
  * [Editors](#editors)
  * [Code Highlighting](#code-highlighting)
  * [Loading Status](#loading-status)
  * [Validation](#validation)
  * [Keyboard Wrappers](#keyboard-wrappers)
  * [Gesture](#gesture)
  * [Voice Command](#voice-command)
  * [Tours And Guides](#tours-and-guides)
  * [Notifications](#notifications)
  * [Sliders](#sliders)
  * [Range Sliders](#range-sliders)
  * [Form Widgets](#form-widgets)
    * [Input](#input)
    * [Calendar](#calendar)
    * [Select](#select)
    * [File Uploader](#file-uploader)
    * [Other](#other)
  * [Tooltips](#tooltips)
  * [Modals and Popups](#modals-and-popups)
  * [Scroll](#scroll)
  * [Menu](#menu)
  * [Table/Grid](#tablegrid)
  * [UI Frameworks](#ui-frameworks)
  * [Boilerplates](#boilerplates)
  * [Images](#images)
    * [Image Processing](#image-processing)
  * [Video/Audio](#videoaudio)
  * [Typography](#typography)
  * [Animations](#animations)
* [Learning and References](#learning-and-references)
  * [ES6](#es6)
  * [Worth Reading](#worth-reading)
  * [Other Awesome Lists](#other-awesome-lists)
* [Misc](#misc)
* [Contributing](#contributing)
* [License](#license)

----

## Build and Packaging

### Package Managers

* [npm](https://github.com/npm/cli) - the package manager for JavaScript
* [Bower](https://github.com/bower/bower) - A package manager for the web
* [component](https://github.com/componentjs/component) **📦 Archived** - frontend package manager and build tool for modular web applications
* [spm](https://github.com/spmjs/spm) **📦 Archived** - Brand new static package manager.
* [jam](https://github.com/caolan/jam) **📦 Archived** - JavaScript package manager - using a browser-focused and RequireJS compatible repository
* [jspm](https://github.com/jspm/jspm) - Import Map Package Manager
* [Ender](https://github.com/ender-js/Ender) **📦 Archived** - the no-library library: open module JavaScript framework
* [volo](https://github.com/volojs/volo) - Create front end projects from templates, add dependencies, and automate the resulting projects
* [Duo](https://github.com/duojs/duo) **📦 Archived** - A next-generation package manager for the front-end
* [yarn](https://github.com/yarnpkg/berry) - Active development trunk for Yarn
* [pnpm](https://github.com/pnpm/pnpm) - Fast, disk space efficient package manager
* [bun](https://github.com/oven-sh/bun) - Incredibly fast JavaScript runtime, bundler, test runner, and package manager – all in one

### Component Management

* [Bit](https://github.com/teambit/bit) **💰 Paid** - AI-powered development workspaces with reusable components, architectural clarity and zero overhead.

### Loaders

* [RequireJS](https://github.com/requirejs/requirejs) - A file and module loader for JavaScript
* [SeaJS](https://github.com/seajs/seajs) - A Module Loader for the Web
* [HeadJS](https://github.com/headjs/headjs) **📦 Archived** - The only script in your HEAD.
* [script.js](https://github.com/ded/script.js) - Asyncronous JavaScript loader and dependency manager
* [systemjs](https://github.com/systemjs/systemjs) - Dynamic ES module loader
* [LodJS](https://github.com/yanhaijing/lodjs) - A JavaScript module loader based on AMD. To date, the best implementation with the best understanding of AMD.
* [ESL](https://github.com/ecomfe/esl) - enterprise standard loader
* [modulejs](https://github.com/lrsjng/modulejs) - Lightweight JavaScript module system.

### Transpilers

* [SWC](https://github.com/swc-project/swc) - Rust-based platform for the Web
* [Babel](https://github.com/babel/babel) - A compiler for writing next generation JavaScript.
* [Traceur compiler](https://github.com/google/traceur-compiler) **📦 Archived** - A JavaScript.next-to-JavaScript-of-today compiler

### Bundlers

* [webpack](https://github.com/webpack/webpack) - A bundler for javascript and friends. Packs many modules into a few bundled assets. Code Splitting allows for loading parts of the application on demand. Through "loaders", modules can be CommonJs, AMD, ES6 modules, CSS, Images, JSON, Coffeescript, LESS, ... and your custom stuff.
* [Rollup](https://github.com/rollup/rollup) - Next-generation ES module bundler
* [Brunch](https://github.com/brunch/brunch) - Web applications made easy. Since 2011.
* [Parcel](https://github.com/parcel-bundler/parcel) - The zero configuration build tool for the web.
* [Microbundle](https://github.com/developit/microbundle) - Zero-configuration bundler for tiny modules.
* [FuseBox](https://github.com/fuse-box/fuse-box) **📦 Archived** - A blazing fast js bundler/loader with a comprehensive API.
* [Snowpack](https://github.com/FredKSchott/snowpack) - ESM-powered frontend build tool. Instant, lightweight, unbundled development.
* [bundle](https://github.com/okikio/bundle) - An online tool to quickly bundle & minify your projects, while viewing the compressed gzip/brotli bundle size, all running locally on your browser.
* [Vite](https://github.com/vitejs/vite) - Next generation frontend tooling. It's fast!
* [browserify](https://github.com/browserify/browserify) - browser-side require() the node.js way

### Minimizers

* [Terser](https://github.com/terser/terser) - JavaScript parser, mangler and compressor toolkit for ES6+
* [UglifyJS](https://github.com/mishoo/UglifyJS) - JavaScript parser / mangler / compressor / beautifier toolkit

### Type Checkers

* [TypeScript](https://github.com/microsoft/TypeScript) - A superset of JavaScript that compiles to clean JavaScript output.
* [Flow.js](https://github.com/meta/flow) - Adds static typing to JavaScript to improve developer productivity and code quality.
* [Hegel](https://github.com/JSMonk/hegel) **📦 Archived** - An advanced static type checker
* [TypL](https://github.com/getify/TypL) - The Type Linter for JS

## Testing and Code Quality

### Testing Frameworks

* [mocha](https://github.com/mochajs/mocha) - Classic, reliable, trusted test framework for Node.js and the browser
* [jasmine](https://github.com/jasmine/jasmine) - Simple JavaScript testing framework for browsers and node.js
* [qunit](https://github.com/qunitjs/qunit) - An easy-to-use JavaScript unit testing framework.
* [jest](https://github.com/jestjs/jest) - Delightful JavaScript Testing.
* [prova](https://github.com/azer/prova) - Test runner based on Tape and Browserify
* [Protractor](https://github.com/angular/protractor) **📦 Archived** - E2E test framework for Angular apps
* [tape](https://github.com/tape-testing/tape) - tap-producing test harness for node and browsers
* [TestCafe](https://github.com/DevExpress/testcafe) - A Node.js tool to automate end-to-end web testing.
* [ava](https://github.com/avajs/ava) - Node.js test runner that lets you develop with confidence
* [Cypress](https://github.com/cypress-io/cypress) - Fast, easy and reliable testing for anything that runs in a browser.
* [Suites](https://github.com/suites-dev/suites) - A unit testing framework for TypeScript backends working with inversion of control and dependency injection

### Assertions and Test Utilities

* [chai](https://github.com/chaijs/chai) - BDD / TDD assertion framework for node.js and the browser that can be paired with any testing framework.
* [Enzyme](https://github.com/enzymejs/enzyme) - JavaScript Testing utilities for React
* [react testing library](https://github.com/testing-library/react-testing-library) - Simple and complete React DOM testing utilities that encourage good testing practices.
* [Sinon.JS](https://github.com/sinonjs/sinon) - Test spies, stubs and mocks for JavaScript.
* [expect.js](https://github.com/Automattic/expect.js) - Minimalistic BDD-style assertions for Node.JS and the browser.
* [proxyquire](https://github.com/thlorenz/proxyquire) - Proxies nodejs require in order to allow overriding dependencies during testing.
* [Supertest](https://github.com/forwardemail/supertest) - Super-agent driven library for testing node.js HTTP servers using a fluent API.
* [Pocket Mocker](https://github.com/tianchangNorth/pocket-mocker) - In-page HTTP controller for frontend development. Intercept, modify, and simulate API responses directly in the browser.
* [interface-forge](https://github.com/Goldziher/interface-forge) - Graceful mock-data generation using TypeScript

### Coverage

* [istanbul](https://github.com/gotwarlost/istanbul) **📦 Archived** - Yet another JS code coverage tool that computes statement, line, function and branch coverage with module loader hooks to transparently add coverage when running tests. Supports all JS coverage use cases including unit tests, server side functional tests and browser tests. Built for scale.
* [blanket](https://github.com/alex-seville/blanket) - A simple code coverage library for javascript.  Designed to be easy to install and use, for both browser and nodejs.
* [JSCover](https://github.com/tntim96/JSCover) - A JavaScript Code Coverage Tool that measures line, branch and function coverage

### Test Runners and Browser Automation

* [phantomjs](https://github.com/ariya/phantomjs) **📦 Archived** - Scriptable Headless Browser
* [slimerjs](https://github.com/laurentj/slimerjs) - A scriptable browser like PhantomJS, based on Firefox
* [casperjs](https://github.com/casperjs/casperjs) **📦 Archived** - CasperJS is no longer actively maintained. Navigation scripting and testing utility for PhantomJS and SlimerJS
* [zombie](https://github.com/assaf/zombie) **📦 Archived** - Insanely fast, full-stack, headless browser testing using node.js
* [totoro](https://github.com/totorojs/totoro) - A simple and stable cross-browser testing tool.
* [karma](https://github.com/karma-runner/karma) - Spectacular Test Runner for JavaScript
* [nightwatch](https://github.com/nightwatchjs/nightwatch) - Integrated end-to-end testing framework written in Node.js and using W3C Webdriver API.
* [intern](https://github.com/theintern/intern) - A next-generation code testing stack for JavaScript.
* [puppeteer](https://github.com/puppeteer/puppeteer) - JavaScript API for Chrome and Firefox
* [webdriverio](https://github.com/webdriverio/webdriverio) - Next-gen browser and mobile automation test framework for Node.js
* [taiko](https://github.com/getgauge/taiko) - A node.js library for testing modern web applications
* [Playwright](https://github.com/microsoft/playwright) - A framework for Web Testing and Automation. It allows testing Chromium, Firefox and WebKit with a single API.
* [e2e](https://github.com/e2e-inc/e2e) - Next generation e2e testing framework for web and mobile apps.

### QA Tools

* [prettier](https://github.com/prettier/prettier) - An opinionated code formatter.
* [JSHint](https://github.com/jshint/jshint) - A tool that helps to detect errors and potential problems in your JavaScript code.
* [jsfmt](https://github.com/rdio/jsfmt) - For formatting, searching, and rewriting JavaScript.
* [jsinspect](https://github.com/danielstjules/jsinspect) - Detect copy-pasted and structurally similar code.
* [buddy.js](https://github.com/danielstjules/buddy.js) - Magic number detection for JavaScript.
* [ESLint](https://github.com/eslint/eslint) - Find and fix problems in your JavaScript code.
* [JSLint](https://github.com/jslint-org/jslint) - The JavaScript Code Quality and Coverage Tool.
* [JavaScript Standard Style](https://github.com/standard/standard) - JavaScript Style Guide, with linter & automatic code fixer.
* [Pre-evaluate code at buildtime](https://github.com/kentcdodds/preval.macro) - Pre-evaluate code at build-time with babel-macros.
* [JS-Beautifier](https://github.com/beautifier/js-beautify) - Beautifier for javascript.
* [husky](https://github.com/typicode/husky) - Git hooks made easy.
* [Rev-dep](https://github.com/jayu/rev-dep) - Dependency analysis and optimization toolkit for modern JavaScript and TypeScript codebases. Enforce dependency graph hygiene and remove unused code with a very fast CLI.
* [fallow](https://github.com/fallow-rs/fallow) - Codebase intelligence for TypeScript and JavaScript. Health, complexity hotspots, duplication, architecture boundaries, circular dependencies, design-system drift, and unused code, from one graph. CLI, GitHub Action, LSP, MCP, and VS Code. Rust, MIT licensed.

### Benchmark

* [benchmark.js](https://github.com/bestiejs/benchmark.js) **📦 Archived** - A benchmarking library. As used on jsPerf.com.
* [matcha](https://github.com/logicalparadox/matcha) - A caffeine driven, simplistic approach to benchmarking.
* [bencher](https://github.com/bencherdev/bencher) - Continuous Benchmarking

## Application Development

### MVC Frameworks and Libraries

* [angular.js](https://github.com/angular/angular.js) **📦 Archived** - HTML enhanced for web apps!
* [angular](https://github.com/angular/angular) - Deliver web apps with confidence.
* [aurelia](https://github.com/aurelia/aurelia) - A standards-based, front-end framework designed for high-performing, ambitious applications.
* [backbone](https://github.com/jashkenas/backbone) - Give your JS App some Backbone with Models, Views, Collections, and Events.
* [ember.js](https://github.com/emberjs/ember.js) - A JavaScript framework for creating ambitious web applications.
* [meteor](https://github.com/meteor/meteor) - The JavaScript App Platform.
* [ractive](https://github.com/ractivejs/ractive) - Next-generation DOM manipulation.
* [Vue](https://github.com/vuejs/core) - A progressive, incrementally-adoptable JavaScript framework for building UI on the web.
* [svelte](https://github.com/sveltejs/svelte) - web development for the rest of us.
* [knockout](https://github.com/knockout/knockout) - Knockout makes it easier to create rich, responsive UIs with JavaScript.
* [spine](https://github.com/spine/spine) **📦 Archived** - Lightweight MVC library for building JavaScript applications.
* [espresso.js](https://github.com/akrymski/espresso.js) - Super minimal MVC library.
* [canjs](https://github.com/canjs/canjs) - Build CRUD apps in fewer lines of code.
* [React](https://github.com/react/react) - The library for web and native user interfaces.
* [hyperapp](https://github.com/hyperapp/hyperapp) - 1kB-ish JavaScript framework for building hypertext applications.
* [preact](https://github.com/preactjs/preact) - Fast 3kB React alternative with the same modern API. Components & Virtual DOM.
* [nativescript](https://github.com/NativeScript/NativeScript) - Write Native with TypeScript.
* [react-native](https://github.com/react/react-native) - A framework for building native applications using React.
* [riot](https://github.com/riot/riot) - Simple and elegant component-based UI library.
* [thorax](https://github.com/walmartlabs/thorax) **📦 Archived** - Strengthening your Backbone.
* [chaplin](https://github.com/chaplinjs/chaplin) **📦 Archived** - HTML5 application architecture using Backbone.js.
* [marionette](https://github.com/marionettejs/marionette) - A JavaScript library for structured interfaces, with explicit ownership and lifecycle.
* [ripple](https://github.com/ripplejs/ripple) - A tiny foundation for building reactive views.
* [rivets](https://github.com/mikeric/rivets) - A lightweight data binding library.
* [derby](https://github.com/derbyjs/derby) - MVC framework making it easy to write realtime, collaborative applications that run in both Node.js and browsers.
* [way.js](https://github.com/gwendall/way.js) - Simple, lightweight, persistent two-way databinding.
* [mithril.js](https://github.com/MithrilJS/mithril.js) - A JavaScript Framework for Building Brilliant Applications.
* [jsblocks](https://github.com/astoilkov/jsblocks) - 2012 UI framework.
* [feathers](https://github.com/feathersjs/feathers) - The API and real-time application framework.
* [Keo](https://github.com/Wildhoney/Keo) - Plain functions for a more functional Deku approach to creating stateless React components, with functional goodies such as compose, memoize, etc... for free.
* [atvjs](https://github.com/emadalam/atvjs) - Blazing fast Apple TV application development using pure JavaScript.
* [Alpine.js](https://github.com/alpinejs/alpine) - A rugged, minimal framework for composing JavaScript behavior in your markup.
* [inferno](https://github.com/infernojs/inferno) - An extremely fast, React-like JavaScript library for building modern user interfaces.
* [FoalTS](https://github.com/FoalTS/foal) - Full-featured Node.js framework.
* [Lucia](https://github.com/aidenybai/lucia) **📦 Archived** - 3kb library for tiny web apps.
* [Adonis](https://github.com/adonisjs/core) - A TypeScript-first web framework for building web apps and API servers. It comes with support for testing, modern tooling, an ecosystem of official packages, and more.
* [GrapesJS](https://github.com/GrapesJS/grapesjs) - Free and Open source Web Builder Framework. Next generation tool for building templates without coding.
* [Rete.js](https://github.com/retejs/rete) - JavaScript framework for visual programming.
* [litegraph.js](https://github.com/jagenjo/litegraph.js) - A graph node engine and editor written in Javascript similar to PD or UDK Blueprints, comes with its own editor in HTML5 Canvas2D. The engine can run client side or server side using Node. It allows to export graphs as JSONs to be included in applications independently.
* [Drawflow](https://github.com/jerosoler/Drawflow) - Simple flow library.
* [Blockly](https://github.com/RaspberryPiFoundation/blockly) - The web-based visual programming editor.
* [Million](https://github.com/aidenybai/million) - Optimizing compiler for React.
* [Whatsup](https://github.com/whatsup/whatsup) - A frontend framework for chillout-mode development.
* [Remult](https://github.com/remult/remult) - Full-stack CRUD, simplified, with SSOT TypeScript entities.
* [sprae](https://github.com/dy/sprae) - Reactive HTML attributes. No build step, signals-based, CSP-safe.
* [pion](https://github.com/pionjs/pion) - React's Hooks API implemented for web components.

### Node-Powered CMS Frameworks

* [KeystoneJS](https://github.com/keystonejs/keystone) - The superpowered headless CMS for Node.js — built with GraphQL and React.
* [Ghost](https://github.com/TryGhost/Ghost) - Independent technology for modern publishing, memberships, subscriptions and newsletters.
* [Apostrophe](https://github.com/apostrophecms/apostrophe) - A full-featured, open-source content management framework built with Node.js that empowers organizations by combining in-context editing and headless architecture in a full-stack JS environment.
* [Nodizecms](https://github.com/nodize/nodizecms) **📦 Archived** - A Node.js CMS written in CoffeeScript, with a user friendly backend.
* [Cody](https://github.com/jcoppieters/cody) - Javascript Content Management System running on Node.js.
* [PencilBlue](https://github.com/pencilblue/pencilblue) - Business class content management for Node.js (plugins, server cluster management, data-driven pages).
* [Strapi](https://github.com/strapi/strapi) - The leading open-source headless CMS. It’s 100% JavaScript/TypeScript, fully customizable, and developer-first.

### Templating Engines

* [mustache.js](https://github.com/janl/mustache.js) - Minimal templating with {{mustaches}} in JavaScript.
* [handlebars.js](https://github.com/handlebars-lang/handlebars.js) - Minimal templating on steroids.
* [nunjucks](https://github.com/mozilla/nunjucks) - A powerful templating engine with inheritance, asynchronous control, and more (jinja2 inspired).
* [hogan.js](https://github.com/twitter/hogan.js) - A compiler for the Mustache templating language.
* [doT](https://github.com/olado/doT) - The fastest + concise javascript template engine for nodejs and browsers. Partials, custom delimiters and more.
* [dustjs](https://github.com/linkedin/dustjs) - Asynchronous Javascript templating for the browser and server.
* [eco](https://github.com/sstephenson/eco) **📦 Archived** - Embedded CoffeeScript templates.
* [JavaScript-Templates](https://github.com/blueimp/JavaScript-Templates) **📦 Archived** - 1KB lightweight, fast & powerful JavaScript templating engine with zero dependencies.
* [t.js](https://github.com/jasonmoo/t.js) - A tiny javascript templating framework in ~400 bytes gzipped.
* [Pug](https://github.com/pugjs/pug) - Robust, elegant, feature rich template engine for Node.js.
* [EJS](https://github.com/mde/ejs) - Embedded JavaScript templates.
* [xtemplate](https://github.com/xtemplate/xtemplate) - eXtensible Template Engine lib for node and the browser.
* [marko](https://github.com/marko-js/marko) - A declarative, HTML-based language that makes building web apps fun.
* [swig](https://github.com/paularmstrong/swig) **📦 Archived** - Take a swig of the best template engine for JavaScript.
* [HMPL](https://github.com/hmpl-language/hmpl) - A lightweight server-oriented template language for JavaScript. Fetch HTML, render it safely, and keep apps dynamic, modern, and small.

### Routing

* [director](https://github.com/flatiron/director) - a tiny and isomorphic URL router for JavaScript
* [page.js](https://github.com/visionmedia/page.js) - Micro client-side router inspired by the Express router
* [pathjs](https://github.com/mtrpcic/pathjs) - Simple, lightweight routing for web browsers
* [crossroads](https://github.com/millermedeiros/crossroads.js) - JavaScript Routes
* [davis.js](https://github.com/olivernn/davis.js) - RESTful degradable JavaScript routing using pushState
* [navaid](https://github.com/lukeed/navaid) - A navigation aid (aka, router) for the browser in 850 bytes~!
* [speedy-router](https://github.com/anonrig/router) - The TanStack Router API. Rebuilt for the hot path.

### Streaming

* [Tailor](https://github.com/zalando/tailor) **📦 Archived** - A streaming layout service for front-end microservices
* [Markstream](https://github.com/Simon-He95/markstream-vue) - Multi-framework streaming Markdown renderers for AI apps: Vue/Nuxt, React/Next.js, Octane, SolidJS, Svelte, Angular, and Vue 2. Mermaid, KaTeX, streaming code blocks, SSR, and virtualized histories.

### Generators

* [Gatsby.js](https://github.com/gatsbyjs/gatsby) - React-based framework with performance, scalability, and security built in.
* [Gridsome](https://github.com/gridsome/gridsome) - The Jamstack framework for Vue.js
* [Docusaurus](https://github.com/meta/docusaurus) - Easy to maintain open source documentation websites.
* [Next.js](https://github.com/vercel/next.js) - The React Framework
* [Lume](https://github.com/lumeland/lume) - Fast and flexible static site generator
* [Astro](https://github.com/withastro/astro) - The web framework for content-driven websites.
* [Nuxt](https://github.com/nuxt/nuxt) - The full-stack Vue framework.

### Game Engines

* [A-Frame](https://github.com/aframevr/aframe) - Web framework for building virtual reality experiences.
* [Impact](https://github.com/phoboslab/impact) - HTML5 Game Engine.
* [GDevelop](https://github.com/4ian/GDevelop) **💰 Paid** - Open-source, cross-platform 2D/3D/multiplayer game engine designed for everyone.
* [Kaboom.js](https://github.com/replit/kaboom) **📦 Archived** - JavaScript game library.
* [Matter.js](https://github.com/liabru/matter-js) - a 2D rigid body physics engine for the web.
* [melonJS](https://github.com/melonjs/melonJS) - A modern & fully featured HTML5 game engine (2D & 3D) for JavaScript/TypeScript, with WebGL/WebGPU rendering, built-in physics, Tiled map & glTF support and WebAudio.
* [Phaser](https://github.com/phaserjs/phaser) - A fun, free and fast 2D game framework for making HTML5 games for desktop and mobile web browsers, supporting Canvas and WebGL rendering.
* [PixiJS](https://github.com/pixijs/pixijs) - The HTML5 Creation Engine: Create beautiful digital content with the fastest, most flexible 2D WebGL renderer.
* [PlayCanvas](https://github.com/playcanvas/engine) **💰 Paid** - Open-source web graphics engine built on WebGPU and WebGL2

## Data Visualization

* [d3](https://github.com/d3/d3) - Bring data to life with SVG, Canvas and HTML.
* [metrics-graphics](https://github.com/metricsgraphics/metrics-graphics) - A library optimized for concise and principled data graphics and layouts.
* [three.js](https://github.com/mrdoob/three.js) - JavaScript 3D Library.
* [Chart.js](https://github.com/chartjs/Chart.js) - Simple HTML5 Charts using the <canvas> tag.
* [paper.js](https://github.com/paperjs/paper.js) - The Swiss Army Knife of Vector Graphics Scripting – Scriptographer ported to JavaScript and the browser, using HTML5 Canvas.
* [fabric.js](https://github.com/fabricjs/fabric.js) - Javascript Canvas Library, SVG-to-Canvas (& canvas-to-SVG) Parser.
* [peity](https://github.com/benpickles/peity) - Progressive <svg> pie, donut, bar and line charts.
* [raphael](https://github.com/DmitryBaranovskiy/raphael) - JavaScript Vector Library.
* [echarts](https://github.com/apache/echarts) - A powerful, interactive charting and data visualization library for browser.
* [visjs](https://github.com/visjs/vis-charts) - Plug'n play replacement for the dead almende/vis.
* [two.js](https://github.com/jonobr1/two.js) - A renderer agnostic two-dimensional drawing api for the web.
* [g.raphael](https://github.com/DmitryBaranovskiy/g.raphael) - Charts for Raphaël.
* [sigma.js](https://github.com/jacomyal/sigma.js) - A JavaScript library aimed at visualizing graphs of thousands of nodes and edges.
* [arbor](https://github.com/samizdatco/arbor) - a graph visualization library using web workers and jQuery.
* [cubism](https://github.com/square/cubism) - Cubism.js: A JavaScript library for time series visualization.
* [dc.js](https://github.com/dc-js/dc.js) - Multi-Dimensional charting built to work natively with crossfilter rendered with d3.js.
* [envisionjs](https://github.com/HumbleSoftware/envisionjs) - Dynamic HTML5 visualization.
* [rickshaw](https://github.com/shutterstock/rickshaw) - JavaScript toolkit for creating interactive real-time graphs.
* [flot](https://github.com/flot/flot) - Attractive JavaScript charts for jQuery.
* [morris.js](https://github.com/morrisjs/morris.js) - Pretty time-series line graphs.
* [nvd3](https://github.com/novus/nvd3) - A reusable charting library written in d3.js.
* [svg.js](https://github.com/svgdotjs/svg.js) - The lightweight library for manipulating and animating SVG.
* [heatmap.js](https://github.com/pa7/heatmap.js) - JavaScript Library for HTML5 canvas based heatmaps.
* [jquery.sparkline](https://github.com/gwatts/jquery.sparkline) - A plugin for the jQuery javascript library to generate small sparkline charts directly in the browser.
* [trianglify](https://github.com/qrohlf/trianglify) - Algorithmically generated triangle art.
* [d3-cloud](https://github.com/jasondavies/d3-cloud) - Create word clouds in JavaScript.
* [d4](https://github.com/heavysixer/d4) - A friendly reusable charts DSL for D3.
* [dimple.js](https://github.com/pmsi-alignalytics/dimple) - An object-oriented API for business analytics.
* [epoch](https://github.com/epochjs/epoch) - A general purpose, real-time visualization library.
* [c3](https://github.com/c3js/c3) - A D3-based reusable chart library.
* [BabylonJS](https://github.com/BabylonJS/Babylon.js) - A powerful, beautiful, simple, and open game and rendering engine packed into a friendly JavaScript framework.
* [recharts](https://github.com/recharts/recharts) - Redefined chart library built with React and D3.
* [GraphicsJS](https://github.com/AnyChart/GraphicsJS) - A lightweight JavaScript graphics library with the intuitive API, based on SVG/VML technology.
* [mxGraph](https://github.com/jgraph/mxgraph) **📦 Archived** - A fully client side JavaScript diagramming library.
* [Frappe Charts](https://github.com/frappe/charts) - Simple, responsive, modern SVG Charts with zero dependencies.
* [Frappe Gantt](https://github.com/frappe/gantt) - Open Source Javascript Gantt.
* [G2](https://github.com/antvis/G2) - The concise and progressive visualization grammar.
* [G2Plot](https://github.com/antvis/G2Plot) - An interactive and responsive charting library based on G2.
* [Cytoscape.js](https://github.com/cytoscape/cytoscape.js) - Graph theory (network) library for visualisation and analysis.
* [WebCola](https://github.com/tgdwyer/WebCola) - Javascript constraint-based graph layout.
* [jointjs](https://github.com/clientIO/joint) **💰 Paid** - A proven SVG-based JavaScript diagramming library powering exceptional UIs.
* [vizzu](https://github.com/vizzuhq/vizzu-lib) - Library for animated data visualizations and data stories.
* [G6](https://github.com/antvis/G6) - A Graph Visualization Framework in JavaScript.
* [Infographic](https://github.com/antvis/Infographic) - An Infographic Generation and Rendering Framework, bring words to life with AI!
* [d3-3d](https://github.com/Niekes/d3-3d) - 3D charts and shapes for D3.js. Projects 3D data to plain SVG or canvas, no WebGL needed. TypeScript.
* [amCharts](https://github.com/amcharts/amcharts5) **💰 Paid** - The newest, fastest, and most advanced amCharts charting library for JavaScript and TypeScript apps.
* [Plotly.js](https://github.com/plotly/plotly.js) - Open-source JavaScript charting library behind Plotly and Dash.

### Timeline

* [TimelineJS v3](https://github.com/NUKnightLab/TimelineJS3) - A Storytelling Timeline built in JavaScript.
* [timesheet.js](https://github.com/sbstjn/timesheet.js) - JavaScript library for HTML5 & CSS3 time sheets.

### Spreadsheet

* [Handsontable](https://github.com/handsontable/handsontable) **💰 Paid** - JavaScript Data Grid / Data Table with a Spreadsheet Look & Feel. Works with React, Angular, and Vue. Supported by the Handsontable team.
* [Luckysheet](https://github.com/mengshukeji/Luckysheet) **📦 Archived** - Luckysheet upgraded to Univer.
* [Jspreadsheet CE](https://github.com/jspreadsheet/ce) **💰 Paid** - A lightweight JavaScript data grid component for creating interactive data grids with advanced spreadsheet controls.
* [RevoGrid](https://github.com/revolist/revogrid) **💰 Paid** - Powerful virtual data table smartsheet with advanced customization. Best features from excel plus incredible performance.

### Maps

* [Leaflet](https://github.com/Leaflet/Leaflet) - number one JavaScript library for interactive maps.
* [Cesium](https://github.com/CesiumGS/cesium) - An open-source JavaScript library for world-class 3D globes and maps.
* [gmaps](https://github.com/hpneo/gmaps) **📦 Archived** - the easiest way to use Google Maps.
* [polymaps](https://github.com/simplegeo/polymaps) - A free JavaScript library for making dynamic, interactive maps in modern web browsers.
* [mapbox.js](https://github.com/mapbox/mapbox.js) **📦 Archived** - Mapbox JavaScript API, a Leaflet Plugin.
* [jqvmap](https://github.com/10bestdesign/jqvmap) - jQuery Vector Map Library
* [OpenLayers](https://github.com/openlayers/openlayers) - A high-performance, feature-packed library for creating interactive maps on the web.
* [H3js](https://github.com/uber/h3) - Hexagonal hierarchical geospatial indexing system.

## Documentation

* [DevDocs](https://github.com/freeCodeCamp/devdocs) - API Documentation Browser.
* [docco](https://github.com/jashkenas/docco) - Literate Programming can be Quick and Dirty.
* [styledocco](https://github.com/jacobrask/styledocco) - Automatically generate a style guide from your stylesheets.
* [Ronn](https://github.com/rtomayko/ronn) - the opposite of roff.
* [dox](https://github.com/tj/dox) - JavaScript documentation generator for node using markdown and jsdoc.
* [jsdox](https://github.com/sutoiku/jsdox) - simplified jsdoc 3.
* [ESDoc](https://github.com/esdoc/esdoc) - Good Documentation for JavaScript.
* [YUIDoc](https://github.com/yui/yuidoc) - YUI Javascript Documentation Tool.
* [sphinx](https://github.com/sphinx-doc/sphinx) - The Sphinx documentation generator.
* [Beautiful docs](https://github.com/beautiful-docs/beautiful-docs) **📦 Archived** - A beautiful way to read documentation.
* [documentation.js](https://github.com/documentationjs/documentation) - documentation for modern JavaScript.
* [jsduck](https://github.com/senchalabs/jsduck) - Simple JavaScript Duckumentation generator.
* [codecrumbs](https://github.com/CodecrumbsIO/codecrumbs) - Learn, design or document codebase by putting breadcrumbs in source code. Live updates, multi-language support and more.

## Utilities

### Files

* [Papa Parse](https://github.com/mholt/PapaParse) - Fast and powerful CSV (delimited text) parser that gracefully handles large files and malformed input
* [jBinary](https://github.com/jDataView/jBinary) - High-level API for working with binary data.
* [diff2html](https://github.com/rtfpessoa/diff2html) - Pretty diff to html javascript library (diff2html)
* [jsPDF](https://github.com/parallax/jsPDF) - Client-side JavaScript PDF generation for everyone.
* [PDF.js](https://github.com/mozilla/pdf.js) - PDF Reader in JavaScript
* [File Viewer](https://github.com/flyfish-dev/file-viewer) - Preview 275+ file formats in the browser: Office, PDF, OFD, CAD, 3D, archives. Pure frontend, no server conversion. Vue / React / Svelte / Web Components.

### Functional Programming

* [underscore](https://github.com/jashkenas/underscore) - JavaScript's utility _ belt
* [lodash](https://github.com/lodash/lodash) - A modern JavaScript utility library delivering modularity, performance, & extras.
* [Sugar](https://github.com/andrewplummer/Sugar) - A Javascript library for working with native objects.
* [lazy.js](https://github.com/dtao/lazy.js) - Like Underscore, but lazier
* [ramda](https://github.com/ramda/ramda) - Practical functional Javascript
* [mout](https://github.com/mout/mout) - Modular JavaScript Utilities
* [preludejs](https://github.com/alanrsoares/prelude-js) - functional/point-free utils for JavaScript
* [rambda](https://github.com/selfrefactor/rambda) - Typescript focused FP library similar to Remeda and Ramda
* [fxts](https://github.com/marpple/FxTS) - A functional programming library for TypeScript/JavaScript
* [wild-wild-path](https://github.com/ehmicky/wild-wild-path) - Object property paths with wildcards and regexps
* [sweet-monads](https://github.com/JSMonk/sweet-monads) - The library which provides useful monads, interfaces, and lazy iterators.
* [Effect](https://github.com/Effect-TS/effect) - A powerful TypeScript library designed to help developers easily create complex, synchronous, and asynchronous programs.

### Reactive Programming

* [RxJS](https://github.com/ReactiveX/rxjs) - A reactive programming library for JavaScript
* [Bacon](https://github.com/baconjs/bacon.js) - Functional reactive programming library for TypeScript and JavaScript
* [Highland](https://github.com/caolan/highland) - High-level streams library for Node.js and the browser
* [Most.js](https://github.com/cujojs/most) - Ultra-high performance reactive programming
* [MobX](https://github.com/mobxjs/mobx) - Simple, scalable state management.
* [Cycle.js](https://github.com/cyclejs/cyclejs) - A functional and reactive JavaScript framework for predictable code
* [Helux](https://github.com/heluxjs/helux) - A reactive atomic state engine for React(including React 18) and all React like, carrying dependency collection feature, supporting fine-grained updates.
* [stunk](https://github.com/I-am-abdulazeez/stunk) - A framework-agnostic state management library that keeps your app’s state clean and simple. It uses a fine-grained state model, breaking state into independent, manageable chunks.

### Data Structure

* [immutable-js](https://github.com/immutable-js/immutable-js) - Immutable persistent data collections for Javascript which increase efficiency and simplicity.
* [mori](https://github.com/swannodette/mori) - ClojureScript's persistent data structures and supporting API from the comfort of vanilla JavaScript
* [buckets](https://github.com/mauriciosantos/Buckets-JS) - A complete, fully tested and documented data structure library written in pure JavaScript.
* [hashmap](https://github.com/flesler/hashmap) - HashMap JavaScript class for Node.js and the browser. The keys can be anything and won't be stringified
* [ngraph.graph](https://github.com/anvaka/ngraph.graph) - Graph data structure in JavaScript

### Date

* [moment](https://github.com/moment/moment) - Parse, validate, manipulate, and display dates in javascript.
* [moment-timezone](https://github.com/moment/moment-timezone) - Timezone support for moment.js
* [jquery-timeago](https://github.com/rmm5t/jquery-timeago) - The original jQuery plugin that makes it easy to support automatically updating fuzzy timestamps (e.g. "4 minutes ago").
* [date](https://github.com/matthewmueller/date) - Date() for humans
* [ms.js](https://github.com/vercel/ms) - Tiny millisecond conversion utility
* [timeago.js](https://github.com/hustcc/timeago.js) - A tiny(2.0 kb) library used to format date with `*** time ago` statement.
* [fecha](https://github.com/taylorhakes/fecha) - Lightweight and simple JS date formatting and parsing
* [date-fns](https://github.com/date-fns/date-fns) - Modern JavaScript date utility library
* [dayjs](https://github.com/iamkun/dayjs) - 2kB immutable date-time library alternative to Moment.js with the same modern API
* [luxon](https://github.com/moment/luxon) - A library for working with dates and times in JS
* [tempo](https://github.com/formkit/tempo) - Parse, format, manipulate, and internationalize dates and times in JavaScript and TypeScript.

### String

* [voca](https://github.com/panzerdp/voca) - The ultimate JavaScript string library
* [underscore.string](https://github.com/esamattis/underscore.string) - String manipulation helpers for javascript
* [string.js](https://github.com/jprichardson/string.js) **📦 Archived** - Extra JavaScript string methods.
* [he](https://github.com/mathiasbynens/he) - A robust HTML entity encoder/decoder written in JavaScript.
* [multiline](https://github.com/sindresorhus/multiline) **📦 Archived** - Multiline strings in JavaScript
* [query-string](https://github.com/sindresorhus/query-string) - Parse and stringify URL query strings
* [URI.js](https://github.com/medialize/URI.js) - Javascript URL mutation library
* [jsurl](https://github.com/Mikhus/domurl) - Lightweight URL manipulation with JavaScript
* [sprintf.js](https://github.com/alexei/sprintf.js) - A complete open source JavaScript sprintf implementation
* [url-pattern](https://github.com/snd/url-pattern) - easier than regex string matching patterns for urls and other strings. turn strings into data or data into strings.
* [plexis](https://github.com/plexis-js/plexis) - Lo-fi, powerful, community-driven string manipulation library.
* [url-state-machine](https://github.com/anonrig/url-js) - Super fast spec-compliant URL state machine for Node.js

### Number

* [Numeral-js](https://github.com/adamwdraper/Numeral-js) - A javascript library for formatting and manipulating numbers.
* [chance.js](https://github.com/chancejs/chancejs) - Random generator helper for JavaScript
* [odometer](https://github.com/HubSpot/odometer) **📦 Archived** - Smoothly transitions numbers with ease.
* [Fraction.js](https://github.com/rawify/Fraction.js) - The RAW rational numbers library written in JavaScript
* [Complex.js](https://github.com/rawify/Complex.js) - A complex numbers library written in JavaScript
* [Polynomial.js](https://github.com/rawify/Polynomial.js) - The RAW JavaScript library to work with polynomials
* [Quaternion.js](https://github.com/rawify/Quaternion.js) - The RAW JavaScript Quaternion library

### Storage

* [store.js](https://github.com/marcuswestin/store.js) - Cross-browser storage for all use cases, used across the web.
* [localForage](https://github.com/localForage/localForage) - Offline storage, improved. Wraps IndexedDB, WebSQL, or localStorage using a simple but powerful API.
* [jStorage](https://github.com/andris9/jStorage) - A simple key/value database to store data on browser side
* [cross-storage](https://github.com/zendesk/cross-storage) - Cross domain local storage, with permissions
* [basket.js](https://github.com/addyosmani/basket.js) - A script and resource loader for caching & loading files with localStorage
* [basil.js](https://github.com/Wisembly/basil.js) - The missing Javascript smart persistent layer
* [js-cookie](https://github.com/js-cookie/js-cookie) - A simple, lightweight JavaScript API for handling cookies, client-side.
* [Cookies](https://github.com/ScottHamper/Cookies) - JavaScript Client-Side Cookie Manipulation Library
* [DB.js](https://github.com/aaronpowell/db.js) - A wrapper for IndexedDB to make it easier to work against
* [lawnchair.js](https://github.com/brianleroux/lawnchair) - A lightweight clientside JSON document store,
* [sql.js](https://github.com/sql-js/sql.js) - A javascript library to run SQLite on the web.
* [pouchdb](https://github.com/apache/pouchdb) - A pocket-sized database.
* [crumbsjs](https://github.com/nirtz89/crumbsjs) - A lightweight vanilla ES6 cookies and local storage JavaScript library
* [awesome-web-storage](https://github.com/softvar/awesome-web-storage) - Everything you need to know about Client-side Storage.
* [datavore](https://github.com/StanfordHCI/datavore) - A small, fast, in-browser database engine written in JavaScript.
* [Hoodie](https://github.com/hoodiehq/hoodie) - The Offline First JavaScript Backend
* [NeDB](https://github.com/louischatriot/nedb) - The JavaScript Database, for Node.js, nw.js, electron and the browser
* [Lovefield](https://github.com/google/lovefield) **📦 Archived** - A relational database for web apps. Written in JavaScript, works cross-browser. Provides SQL-like APIs that are fast, safe, and easy to use.
* [Dexie.js](https://github.com/dexie/Dexie.js) - A Minimalistic Wrapper for IndexedDB
* [Stokado](https://github.com/KID-joker/stokado) - Feature-rich proxy wrapper for browser storage with serialization, reactivity, expiration, and one-time values. Works with localStorage, sessionStorage, and async storages like localForage.
* [PostgreSQL Browser](https://github.com/datawan-labs/pg) - In Browser PostgreSQL Playground, no server, just client and pglite (postgresql wasm)

### Color

* [randomColor](https://github.com/davidmerfield/randomColor) - A tiny script for generating attractive colors
* [chroma.js](https://github.com/gka/chroma.js) - JavaScript library for all kinds of color manipulations
* [color](https://github.com/Qix-/color) - Javascript color conversion and manipulation library
* [colors](https://github.com/mrmrs/colors) - Smarter defaults for colors on the web.
* [PleaseJS](https://github.com/Fooidge/PleaseJS) - JavaScript Library for creating random pleasing colors and color schemes
* [TinyColor](https://github.com/bgrins/TinyColor) - Fast, small color manipulation and conversion for JavaScript
* [Vibrant.js](https://github.com/jariz/vibrant.js) **📦 Archived** - Extract prominent colors from an image. JS port of Android's Palette.
* [color-space](https://github.com/colorjs/color-space) - Open collection of color spaces

### i18n And l10n

*Localization (l10n) and internationalization (i18n) JavaScript libraries.*

* [i18next](https://github.com/i18next/i18next) - i18next: learn once - translate everywhere
* [polyglot](https://github.com/airbnb/polyglot.js) - Give your JavaScript the ability to speak many languages.
* [babelfish](https://github.com/nodeca/babelfish) - human friendly i18n for javascript (node.js + browser)
* [ttag](https://github.com/ttag-org/ttag) - simple approach for javascript localization
* [attranslate](https://github.com/fkirc/attranslate) - A CLI to assist Coding Agents in doing translations

### Control Flow

* [async](https://github.com/caolan/async) - Async utilities for node and the browser
* [q](https://github.com/kriskowal/q) **📦 Archived** - A promise library for JavaScript
* [step](https://github.com/creationix/step) - An async control-flow library that makes stepping through logic easy.
* [contra](https://github.com/bevacqua/contra) - Asynchronous flow control with a functional taste to it
* [Bluebird](https://github.com/petkaantonov/bluebird) - A full featured promise library with unmatched performance.
* [when](https://github.com/cujojs/when) - A solid, fast Promises/A+ and when() implementation, plus other async goodies.

### Security

* [DOMPurify](https://github.com/cure53/DOMPurify) - A DOM-only, super-fast, uber-tolerant XSS sanitizer for HTML, MathML and SVG. DOMPurify works with a secure default, but offers a lot of configurability and hooks. Demo:
* [js-xss](https://github.com/leizongmin/js-xss) - Sanitize untrusted HTML (to prevent XSS) with a configuration specified by a Whitelist
* [xss-filters](https://github.com/YahooArchive/xss-filters) **📦 Archived** - Secure XSS Filters.
* [sanitize-html](https://github.com/apostrophecms/sanitize-html) **📦 Archived** - Clean up user-submitted HTML, preserving whitelisted elements and whitelisted attributes on a per-element basis. Built on htmlparser2 for speed and tolerance
* [pompelmi](https://github.com/pompelmi/pompelmi) - ClamAV antivirus scanning for Node.js — scan file uploads with a single  function call. Zero dependencies. Typed Symbol verdicts. Local or Docker/clamd.

### Log

* [log](https://github.com/adamschwartz/log) - Console.log with style.
* [Conzole](https://github.com/Oaxoa/Conzole) - Oaxoa.github.io
* [console.log-wrapper](https://github.com/patik/console.log-wrapper) - Clear console logging for every browser
* [loglevel](https://github.com/pimterry/loglevel) - Minimal lightweight logging for JavaScript, adding reliable log level methods to wrap any available console.log methods
* [minilog](https://github.com/mixu/minilog) - Lightweight client & server-side logging with Stream-API backends
* [storyboard](https://github.com/guigrpa/storyboard) - End-to-end, hierarchical, real-time, colorful logs and stories
* [LogTape](https://github.com/dahlia/logtape) - Unobtrusive logging library with zero dependencies for Deno, Node.js, Bun, browsers, and edge functions

### RegExp

* [RegExr](https://github.com/gskinner/regexr) - A HTML/JS based tool for creating, testing, and learning about Regular Expressions.
* [Regulex](https://github.com/CJex/regulex) - Regular Expression Excited!
* [Regex-Vis](https://github.com/Bowen7/regex-vis) - Regex visualizer & editor

### Browser Detection

* [bowser](https://github.com/bowser-js/bowser) - a browser detector

### Operating System

* [os.js](https://github.com/os-js/OS.js) - JavaScript Web Desktop Platform

### Web Worker

* [partytown](https://github.com/QwikDev/partytown) - Relocate resource intensive third-party scripts off of the main thread and into a web worker.
* [comlink](https://github.com/GoogleChromeLabs/comlink) - Comlink makes WebWorkers enjoyable.
* [greenlet](https://github.com/developit/greenlet) - Move an async function into its own thread.
* [workerize](https://github.com/developit/workerize) - Run a module in a Web Worker.
* [worker-dom](https://github.com/ampproject/worker-dom) - The same DOM API and Frameworks you know, but in a Web Worker.
* [threads.js](https://github.com/andywer/threads.js) - Make web workers & worker threads as simple as a function call.
* [workly](https://github.com/pshihn/workly) - A really simple way to move a function or class to a web worker.
* [stockroom](https://github.com/developit/stockroom) - Offload your store management to a worker easily.
* [workerpool](https://github.com/josdejong/workerpool) - Offload tasks to a pool of workers on node.js and in the browser
* [clooney](https://github.com/GoogleChromeLabs/clooney) - An actor library for the web. Use workers without thinking about workers.

## Networking and Data

### API

* [axios](https://github.com/axios/axios) - Promise based HTTP client for the browser and node.js
* [bottleneck](https://github.com/SGrondin/bottleneck) - Job scheduler and rate limiter, supports Clustering
* [oauth-signature-js](https://github.com/bettiolo/oauth-signature-js) - JavaScript OAuth 1.0a signature generator (RFC 5849) for node and the browser
* [amygdala](https://github.com/lincolnloop/amygdala) **📦 Archived** - RESTful HTTP client for JavaScript powered web applications
* [jquery.rest](https://github.com/jpillora/jquery.rest) - A jQuery plugin for easy consumption of RESTful APIs
* [wretch](https://github.com/elbywan/wretch) - A tiny wrapper built around fetch with an intuitive syntax.
* [Optic](https://github.com/opticdev/optic) **📦 Archived** - OpenAPI linting, diffing and testing. Optic helps prevent breaking changes, publish accurate documentation and improve the design of your APIs.
* [SWR](https://github.com/vercel/swr) - React Hooks for Data Fetching
* [React Query](https://github.com/TanStack/query) - Powerful asynchronous state management, server-state utilities and data fetching for the web. TS/JS, React Query, Solid Query, Svelte Query and Vue Query.
* [SWRV](https://github.com/Kong/swrv) - Stale-while-revalidate data fetching for Vue
* [Vue Query](https://github.com/DamianOsipiuk/vue-query) - Hooks for fetching, caching and updating asynchronous data in Vue
* [HyperFetch](https://github.com/BetterTyped/hyper-fetch) - Fetching and realtime data exchange framework.

### SDK

* [javascript-sdk-design](https://github.com/hueitan/javascript-sdk-design) - JavaScript SDK Design Guide extracted from work and personal experience.
* [Spotify SDK](https://github.com/loverajoel/spotify-sdk) - Entity and Collection oriented.
* [OpenAI SDK](https://github.com/openai/openai-node) **💰 Paid** - Official JavaScript / TypeScript library for the OpenAI API.
* [Stripe Node.js SDK](https://github.com/stripe/stripe-node) **💰 Paid** - Node.js library for the Stripe API.
* [Social SDK](https://github.com/opencoredev/social-sdk) - Typed TypeScript SDK for direct and managed social platform integrations, with capability checks, explicit outcomes, and deterministic testing.

### Full Text Search

* [lunr](https://github.com/olivernn/lunr.js) - A bit like Solr, but much smaller and not as bright
* [flexsearch](https://github.com/nextapps-de/flexsearch) - Next-generation full-text search library for Browser and Node.js.
* [Elasticlunr](https://github.com/weixsong/elasticlunr.js) - Based on lunr.js, but more flexible and customized.

### ORM

* [Prisma](https://github.com/prisma/orm) - Write your application in TypeScript with human-readable queries instead of SQL.
* [Sequelize](https://github.com/sequelize/sequelize) - Feature-rich ORM for modern Node.js and TypeScript, it supports PostgreSQL (with JSON and JSONB support), MySQL, MariaDB, SQLite, MS SQL Server, Snowflake, Oracle DB, DB2 and DB2 for IBM i.
* [Mongoose](https://github.com/Automattic/mongoose) - MongoDB object modeling designed to work in an asynchronous environment.
* [TypeORM](https://github.com/typeorm/typeorm) - TypeScript & JavaScript ORM for Node.js — supports PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle, and more.
* [Drizzle ORM](https://github.com/drizzle-team/drizzle-orm) - Headless ORM for NodeJS, TypeScript and JavaScript.
* [Kysely](https://github.com/kysely-org/kysely) - A type-safe TypeScript SQL query builder.
* [Knex](https://github.com/knex/knex) - A query builder for PostgreSQL, MySQL, CockroachDB, SQL Server, SQLite3 and Oracle, designed to be flexible, portable, and fun to use.
* [MikroORM](https://github.com/mikro-orm/mikro-orm) - TypeScript ORM for Node.js based on Data Mapper, Unit of Work and Identity Map patterns. Supports MongoDB, MySQL, MariaDB, MS SQL Server, PostgreSQL and SQLite/libSQL databases.
* [Objection.js](https://github.com/Vincit/objection.js) - An SQL-friendly ORM for Node.js.
* [Reylo](https://github.com/reylosql/reylo) - Import .sql files into TypeScript with full type inference and zero codegen.

### WebSockets

* [Socket.io](https://github.com/socketio/socket.io) - Bidirectional and low-latency communication for every platform.
* [ws](https://github.com/websockets/ws) - Simple to use, blazing fast and thoroughly tested WebSocket client and server for Node.js.

## Machine Learning and AI

### Machine Learning

* [ConvNetJS](https://github.com/karpathy/convnetjs) - Deep Learning in Javascript. Train Convolutional Neural Networks (or ordinary ones) in your browser.
* [DN2A](https://github.com/antoniodeluca/dn2a) - Dynamic Neural Networks Architect
* [Brain.js](https://github.com/harthur/brain) **📦 Archived** - Simple feed-forward neural network in JavaScript
* [Mind.js](https://github.com/stevenmiller888/mind) - A neural network library built in JavaScript
* [Synaptic.js](https://github.com/cazala/synaptic) - architecture-free neural network library for node.js and the browser
* [TensorFlow.js](https://github.com/tensorflow/tfjs) - A WebGL accelerated JavaScript library for training and deploying ML models.
* [ml5.js](https://github.com/ml5js/ml5-library) - Friendly machine learning for the web!
* [m2cgen](https://github.com/BayesWitnesses/m2cgen) - Transform ML models into a native code (Java, C, Python, Go, JavaScript, Visual Basic, C#, R, PowerShell, PHP, Dart, Haskell, Ruby, F#, Rust) with zero dependencies
* [JS-PyTorch](https://github.com/eduardoleao052/js-pytorch) - A JavaScript library like PyTorch, with GPU acceleration.

### Vision Detection

* [tracking.js](https://github.com/eduardolundgren/tracking.js) - A modern approach for Computer Vision on the web
* [ocrad.js](https://github.com/antimatter15/ocrad.js) - OCR in Javascript via Emscripten

### Generative AI

* [KaibanJS](https://github.com/kaiban-ai/KaibanJS) - A JavaScript-native framework for building and managing multi-agent systems  with a Kanban-inspired approach.
* [liter-llm](https://github.com/xberg-io/liter-llm) - One API for every LLM: 170+ providers through one client, with a Rust core and native bindings for every major language.

## UI and Media

### Editors

* [ace](https://github.com/ajaxorg/ace) - Ajax.org Cloud9 Editor.
* [CodeMirror 5](https://github.com/codemirror/codemirror5) **📦 Archived** - In-browser code editor (version 5, legacy).
* [esprima](https://github.com/ariya/esprima) - ECMAScript parsing infrastructure for multipurpose analysis.
* [quill](https://github.com/slab/quill) - A modern WYSIWYG editor built for compatibility and extensibility.
* [medium-editor](https://github.com/yabwe/medium-editor) - Medium.com WYSIWYG editor clone. Uses contenteditable API to implement a rich text solution.
* [pen](https://github.com/sofish/pen) - enjoy live editing (+markdown).
* [jquery-notebook](https://github.com/raphaelcruzeiro/jquery-notebook) - A modern, simple and elegant WYSIWYG rich text editor.
* [bootstrap-wysiwyg](https://github.com/mindmup/bootstrap-wysiwyg) **📦 Archived** - Tiny bootstrap-compatible WISWYG rich text editor.
* [CKEditor 4](https://github.com/ckeditor/ckeditor4-releases) **💰 Paid** - Official distribution releases of CKEditor 4.
* [editor](https://github.com/lepture/editor) - A markdown editor.
* [EpicEditor](https://github.com/OscarGodson/EpicEditor) - An embeddable JavaScript Markdown editor with split fullscreen editing, live previewing, automatic draft saving, offline support, and more.
* [jsoneditor](https://github.com/josdejong/jsoneditor) - A web-based tool to view, edit, format, and validate JSON.
* [vim.js](https://github.com/coolwanglu/vim.js) **📦 Archived** - JavaScript port of Vim.
* [Squire](https://github.com/fastmail/Squire) - The rich text editor for arbitrary HTML.
* [TinyMCE](https://github.com/tinymce/tinymce) **💰 Paid** - The world's #1 JavaScript library for rich text editing. Available for React, Vue and Angular.
* [trix](https://github.com/basecamp/trix) - A rich text editor for everyday writing.
* [Trumbowyg](https://github.com/Alex-D/Trumbowyg) - A lightweight and amazing WYSIWYG JavaScript editor under 10kB.
* [Draft.js](https://github.com/facebookarchive/draft-js) **📦 Archived** - A React framework for building text editors.
* [bootstrap-wysihtml5](https://github.com/jhollingworth/bootstrap-wysihtml5) - Simple, beautiful wysiwyg editor.
* [wysihtml5](https://github.com/tiff/wysihtml5) **📦 Archived** - Open source rich text editor based on HTML5 and the progressive-enhancement approach. Uses a sophisticated security concept and aims to generate fully valid HTML5 markup by preventing unmaintainable tag soups and inline styles.
* [raptor-editor](https://github.com/PANmedia/raptor-editor) - An HTML5 WYSIWYG content editor!
* [popline](https://github.com/kenshin54/popline) - An HTML5 Rich-Text-Editor Toolbar.
* [Summernote](https://github.com/summernote/summernote) - Super Simple WYSIWYG Editor.
* [Everright-formEditor](https://github.com/Liberty-liu/Everright-formEditor) - Powerful lowcode|vue form editor,generator,designer,builder library. It provides an easy way to create custom forms.
* [markdown-text-editor](https://github.com/nezanuha/markdown-text-editor) - An embeddable Markdown editor that enhances a standard textarea instead of replacing it, so native form submission, validation and required fields keep working. Hybrid WYSIWYG mode, live preview, find and replace, draft recovery and merge tags.

### Code Highlighting

* [Highlight.js](https://github.com/highlightjs/highlight.js) - JavaScript syntax highlighter with language auto-detection and zero dependencies.
* [PrismJS](https://github.com/PrismJS/prism) - Lightweight, robust, elegant syntax highlighting.
* [shiki](https://github.com/shikijs/shiki) - A beautiful yet powerful syntax highlighter
* [speed-highlight](https://github.com/speed-highlight/core) - A tiny, fast, simple syntax highlighter for the web and the terminal in JavaScript

### Loading Status

* [Mprogress.js](https://github.com/lightningtgc/MProgress.js) - Google Material Design Progress linear bar. By using CSS3 and vanilla JavaScript.
* [NProgress](https://github.com/rstacruz/nprogress) - For slim progress bars like on YouTube, Medium, etc
* [Spin.js](https://github.com/fgnass/spin.js) - A spinning activity indicator
* [progress.js](https://github.com/usablica/progress.js) - A JavaScript and CSS3 library which help developers to create and manage progress bar for every objects on the page.
* [progressbar.js](https://github.com/kimmobrunfeldt/progressbar.js) - Responsive and slick progress bars.
* [pace](https://github.com/CodeByZach/pace) - Automatically add a progress bar to your site.
* [topbar](https://github.com/buunguyen/topbar) - Tiny & beautiful site-wide progress indicator.
* [nanobar](https://github.com/jacoborus/nanobar) - Very lightweight progress bars. No jQuery.
* [PageLoadingEffects](https://github.com/codrops/PageLoadingEffects) - Modern ways of revealing new content using SVG animations.
* [SpinKit](https://github.com/tobiasahlin/SpinKit) - A collection of loading indicators animated with CSS.
* [Ladda](https://github.com/hakimel/Ladda) - Buttons with built-in loading indicators.
* [css-loaders](https://github.com/lukehaas/css-loaders) - A collection of loading spinners animated with CSS.
* [svg-loaders-react](https://github.com/ajwann/svg-loaders-react) - React adaptation of the SVG Loaders library by Sam Herbert

### Validation

* [Parsley.js](https://github.com/guillaumepotier/Parsley.js) - Validate your forms, frontend, without writing a single line of javascript.
* [jquery-validation](https://github.com/jquery-validation/jquery-validation) - jQuery Validation Plugin library sources
* [validator.js](https://github.com/validatorjs/validator.js) - String validation.
* [validate.js](https://github.com/rickharrison/validate.js) - Lightweight JavaScript form validation library inspired by CodeIgniter.
* [validatr](https://github.com/jaymorrow/validatr) - Cross Browser HTML5 Form Validation.
* [is.js](https://github.com/arasatasaygin/is.js) - Micro check library.
* [FieldVal](https://github.com/FieldVal/fieldval-js) - Library allows you to easily validate data and provide readable and structured error reports.
* [Computed Types](https://github.com/neuledge/computed-types) - Joi like validations for TypeScript
* [vest](https://github.com/ealush/vest) - Declarative validations framework
* [Zod](https://github.com/colinhacks/zod) - TypeScript-first schema validation with static type inference.
* [Yup](https://github.com/jquense/yup) - Dead simple Object schema validation.
* [Hindley Milner Definitions](https://github.com/xodio/hm-def) - Runtime type checking for JS with Hindley Milner signatures.

### Keyboard Wrappers

* [mousetrap](https://github.com/ccampbell/mousetrap) - Simple library for handling keyboard shortcuts in Javascript.
* [keymaster](https://github.com/madrobby/keymaster) - A simple micro-library for defining and  dispatching keyboard shortcuts. It has no dependencies.
* [Keypress](https://github.com/dmauro/Keypress) - A keyboard input capturing utility in which any key can be a modifier key.
* [KeyboardJS](https://github.com/RobertWHurst/KeyboardJS) - A JavaScript library for binding keyboard combos without the pain of key codes and key combo conflicts.
* [jquery.hotkeys](https://github.com/jeresig/jquery.hotkeys) - jQuery Hotkeys lets you watch for keyboard events anywhere in your code supporting almost any key combination.
* [jwerty](https://github.com/keithamus/jwerty) **📦 Archived** - Awesome handling of keyboard events.

### Gesture

* [hammer.js](https://github.com/hammerjs/hammer.js) - A javascript library for multi-touch gestures.
* [touchemulator](https://github.com/hammerjs/touchemulator) - Emulate touch input on your desktop.
* [Dragula](https://github.com/bevacqua/dragula) - Drag and drop so simple it hurts.

### Voice Command

* [annyang](https://github.com/TalAter/annyang) - Speech recognition for your site
* [voix.js](https://github.com/pazguille/voix) - A JavaScript library to add voice commands to your sites, apps or games.

### Tours And Guides

* [intro.js](https://github.com/usablica/intro.js) - Lightweight, user-friendly onboarding tour library.
* [shepherd](https://github.com/shipshapecode/shepherd) - Guide your users through a tour of your app.
* [bootstrap-tour](https://github.com/sorich87/bootstrap-tour) - Quick and easy product tours with Twitter Bootstrap Popovers.
* [tourist](https://github.com/easelinc/tourist) **📦 Archived** - Simple, flexible tours for your app.
* [hopscotch](https://github.com/LinkedInAttic/hopscotch) **📦 Archived** - A framework to make it easy for developers to add product tours to their pages.
* [joyride](https://github.com/zurb/joyride) - jQuery feature tour plugin.
* [focusable](https://github.com/zzarcon/focusable) - Set a spotlight focus on DOM element adding a overlay layer to the rest of the page.
* [driver.js](https://github.com/nilbuild/driver.js) - A lightweight, dependency-free JavaScript library for guiding user focus across the page.

### Notifications

* [iziToast](https://github.com/marcelodolza/iziToast) - Elegant, responsive, flexible and lightweight notification plugin with no dependencies.
* [messenger](https://github.com/HubSpot/messenger) - Growl-style alerts and messages for your app.
* [pnotify](https://github.com/sciactive/pnotify) - Beautiful JavaScript notifications with Web Notifications support.
* [toastr](https://github.com/CodeSeven/toastr) - Simple javascript toast notifications.
* [humane-js](https://github.com/wavded/humane-js) - A simple, modern, browser notification system.
* [smoke.js](https://github.com/jyoungblood/smoke.js) - framework-agnostic styled alert system for javascript.
* [notie](https://github.com/jaredreich/notie) **📦 Archived** - a clean and simple notification, input, and selection suite for javascript, with no dependencies.
* [Novu](https://github.com/novuhq/novu) **💰 Paid** - The open-source communication infrastructure for agents and products.
* [toastify-js](https://github.com/apvarun/toastify-js) - Pure JavaScript library for better notification messages.

### Sliders

* [Swiper](https://github.com/nolimits4web/swiper) - Most modern mobile touch slider with hardware accelerated transitions.
* [slick](https://github.com/kenwheeler/slick) - the last carousel you'll ever need.
* [SlidesJS](https://github.com/nathansearles/slidesjs) **📦 Archived** - SlidesJS is obsolete and no longer maintained.
* [FlexSlider](https://github.com/woocommerce/FlexSlider) **📦 Archived** - An awesome, fully responsive jQuery slider plugin.
* [sly](https://github.com/darsain/sly) - JavaScript library for one-directional scrolling with item based navigation support.
* [vegas](https://github.com/jaysalvat/vegas) - A jQuery/Zepto plugin to add beautiful backgrounds and Slideshows to DOM elements.
* [Sequence](https://github.com/IanLunn/Sequence) - The responsive CSS animation framework for creating unique sliders, presentations, banners, and other step-based applications.
* [reveal.js](https://github.com/hakimel/reveal.js) - The HTML Presentation Framework.
* [impress.js](https://github.com/impress/impress.js) - It's a presentation framework based on the power of CSS3 transforms and transitions in modern browsers and inspired by the idea behind prezi.com.
* [bespoke.js](https://github.com/bespokejs/bespoke) - DIY Presentation Micro-Framework.
* [Strut](https://github.com/tantaman/strut) - An Impress.js and Bespoke.js Presentation Editor.
* [PhotoSwipe](https://github.com/dimsemenov/PhotoSwipe) - JavaScript image gallery for mobile and desktop, modular, framework independent.
* [basic-jquery-slider](https://github.com/jcobb/basic-jquery-slider) - Simple to use, simple to theme, simple to customise.
* [slidr](https://github.com/bchanx/slidr) - add some slide effects.
* [Flickity](https://github.com/metafizzy/flickity) - Touch, responsive, flickable carousels.
* [Glide.js](https://github.com/glidejs/glide) - A dependency-free JavaScript ES6 slider and carousel. It’s lightweight, flexible and fast. Designed to slide. No less, no more.
* [Embla Carousel](https://github.com/davidjerleke/embla-carousel) - A lightweight carousel library with fluid motion and great swipe precision.

### Range Sliders

* [Ion.RangeSlider](https://github.com/IonDen/ion.rangeSlider) - jQuery range slider plugin. Skinnable, touch-friendly, highly configurable. Works with jQuery 1.8 through 4.x.
* [jQRangeSlider](https://github.com/ghusse/jQRangeSlider) **📦 Archived** - A jquery UI range selection slider that supports dates.
* [noUiSlider](https://github.com/leongersen/noUiSlider) - A lightweight, ARIA-accessible JavaScript range slider with multi-touch and keyboard support. It is fully GPU animated: no reflows, so it is fast; even on older devices. It also fits wonderfully in responsive designs and has no dependencies.
* [rangeslider.js](https://github.com/andreruffert/rangeslider.js) **📦 Archived** - HTML5 input range slider element.

### Form Widgets

* [SurveyJS](https://github.com/surveyjs/survey-library) **💰 Paid** - Open-source JavaScript form library for React, Angular, Vue, and plain JavaScript. Render dynamic JSON-driven forms, multi-step form wizards, surveys, quizzes, and other data-entry tools.

#### Input

* [typeahead.js](https://github.com/twitter/typeahead.js) - A fast and fully-featured autocomplete library.
* [tag-it](https://github.com/aehlke/tag-it) - A jQuery UI plugin to handle multi-tag fields as well as tag suggestions/autocomplete.
* [At.js](https://github.com/ichord/At.js) - Add Github like mentions autocomplete to your application.
* [Placeholders.js](https://github.com/jamesallardice/Placeholders.js) - A JavaScript polyfill for the HTML5 placeholder attribute
* [fancyInput](https://github.com/yairEO/fancyInput) **📦 Archived** - Makes typing in input fields fun with CSS3 effects.
* [jQuery-Tags-Input](https://github.com/xoxco/jQuery-Tags-Input) **📦 Archived** - Magically convert a simple text input into a cool tag list with this jQuery plugin.
* [awesomplete](https://github.com/nudeui/awesomplete) - Ultra lightweight, usable, beautiful autocomplete with zero dependencies.

#### Calendar

* [pickadate.js](https://github.com/amsul/pickadate.js) - The mobile-friendly, responsive, and lightweight jQuery date & time input picker.
* [bootstrap-datepicker](https://github.com/uxsolutions/bootstrap-datepicker) - A datepicker for twitter bootstrap.
* [Pikaday](https://github.com/Pikaday/Pikaday) **📦 Archived** - A refreshing JavaScript Datepicker — lightweight, no dependencies, modular CSS.
* [FullCalendar](https://github.com/fullcalendar/fullcalendar) **💰 Paid** - Full-sized drag & drop event calendar in JavaScript.
* [rome](https://github.com/bevacqua/rome) - Customizable date (and time) picker. Opt-in UI, no jQuery!
* [Date Range Picker](https://github.com/dangrossman/daterangepicker) - JavaScript Date Range, Date and Time Picker Component.
* [Duet Date Picker](https://github.com/duetds/date-picker) **📦 Archived** - An open source version of Duet Design System’s accessible date picker.
* [tui.calendar](https://github.com/nhn/tui.calendar) **📦 Archived** - A JavaScript calendar that has everything you need.
* [Schedule-X](https://github.com/schedule-x/schedule-x) **💰 Paid** - JavaScript event calendar. Modern alternative to fullcalendar and react-big-calendar.

#### Select

* [selectize.js](https://github.com/selectize/selectize.js) **📦 Archived** - The hybrid of a textbox and <select> box. It's jQuery based, and it has autocomplete and native-feeling keyboard navigation; useful for tagging, contact lists, etc.
* [select2](https://github.com/select2/select2) - A jQuery based replacement for select boxes. It supports searching, remote data sets, and infinite scrolling of results.

#### File Uploader

* [jQuery-File-Upload](https://github.com/blueimp/jQuery-File-Upload) **📦 Archived** - File Upload widget with multiple file selection, drag&drop support, progress bar, validation and preview images, audio and video for jQuery.
* [dropzone](https://github.com/enyo/dropzone) - An easy to use drag'n'drop library. It supports image previews and shows nice progress bars.
* [flow.js](https://github.com/flowjs/flow.js) - A JavaScript library providing multiple simultaneous, stable, fault-tolerant and resumable/restartable file uploads via the HTML5 File API.
* [fine-uploader](https://github.com/FineUploader/fine-uploader) **📦 Archived** - Multiple file upload plugin with image previews, drag and drop, progress bars.
* [FileAPI](https://github.com/mailru/FileAPI) - A set of javascript tools for working with files. Multiupload, drag'n'drop and chunked file upload. Images: crop, resize and auto orientation by EXIF.
* [plupload](https://github.com/moxiecode/plupload) - JavaScript API for building file uploaders. It supports multiple file selection, file filtering, chunked upload, client side image downsizing and when necessary can fallback to alternative runtimes, like Flash and Silverlight.
* [filepond](https://github.com/pqina/filepond) - A flexible and fun JavaScript file upload library.

#### Other

* [form](https://github.com/jquery-form/form) - jQuery Form Plugin.
* [Garlic.js](https://github.com/guillaumepotier/Garlic.js) - Automatically persist your forms' text and select field values locally, until the form is submitted.
* [Countable](https://github.com/RadLikeWhoa/Countable) - Add live paragraph-, word- and character-counting to an HTML element.
* [card](https://github.com/jessepollak/card) - Make your credit card form better in one line of code.
* [stretchy](https://github.com/LeaVerou/stretchy) - Form element autosizing, the way it should be.
* [analytics](https://github.com/DavidWells/analytics) - Lightweight analytics abstraction layer for tracking page views, custom events, & identifying visitors.
* [dat.GUI](https://github.com/dataarts/dat.gui) - Lightweight controller library for JavaScript.

### Tooltips

* [tipsy](https://github.com/jaz303/tipsy) - Facebook-style tooltips plugin for jQuery.
* [opentip](https://github.com/enyo/opentip) - An open source javascript tooltip based on the protoype framework.
* [qTip2](https://github.com/qTip2/qTip2) **📦 Archived** - Pretty powerful tooltips.
* [tooltipster](https://github.com/calebjacob/tooltipster) - A jQuery tooltip plugin.
* [simptip](https://github.com/arashmanteghi/simptip) - A simple CSS tooltip made with Sass.
* [toolbar](https://github.com/paulkinzett/toolbar) - A tooltip style toolbar jQuery plugin.
* [hint.css](https://github.com/chinchang/hint.css) - A CSS only tooltip library for your lovely websites.

### Modals and Popups

* [Magnific-Popup](https://github.com/dimsemenov/Magnific-Popup) - Light and responsive lightbox script with focus on performance.
* [jquery-popbox](https://github.com/gristmill/jquery-popbox) - jQuery PopBox UI Element.
* [jquery.avgrund.js](https://github.com/voronianski/jquery.avgrund.js) - jQuery plugin with new modal concept for popups.
* [vex](https://github.com/HubSpot/vex) - A modern dialog library which is highly configurable and easy to style.
* [bootstrap-modal](https://github.com/jschr/bootstrap-modal) - Extends the default Bootstrap Modal class. Responsive, stackable, ajax and more.
* [css-modal](https://github.com/drublic/css-modal) - A modal built with pure CSS, enhanced with JavaScript.
* [jquery-popup-overlay](https://github.com/vast-engineering/jquery-popup-overlay) - jQuery plugin for responsive and accessible modal windows and tooltips.
* [SweetAlert](https://github.com/t4t5/sweetalert) - A beautiful replacement for JavaScript's "alert".
* [SweetAlert2](https://github.com/sweetalert2/sweetalert2) - A beautiful, responsive, highly customizable and accessible (WAI-ARIA) replacement for JavaScript's popup boxes. Zero dependencies.
* [baguetteBox.js](https://github.com/feimosi/baguetteBox.js) - Simple and easy to use lightbox script written in pure JavaScript.
* [colorbox](https://github.com/jackmoore/colorbox) **📦 Archived** - A light-weight, customizable lightbox plugin for jQuery.
* [Fancybox](https://github.com/fancyapps/ui) **💰 Paid** - A library of JavaScript UI components that includes the best lightbox - Fancybox, the powerful Carousel, and the convenient Panzoom.
* [swipebox](https://github.com/brutaldesign/swipebox) - A touchable jQuery lightbox.
* [jBox](https://github.com/stephanwagner/jBox) **📦 Archived** - A jQuery plugin that makes it easy to create customizable tooltips, modal windows, image galleries and more.
* [lightGallery](https://github.com/sachinchoolur/lightGallery) **💰 Paid** - A customizable, modular, responsive, lightbox gallery plugin.
* [screenfull.js](https://github.com/sindresorhus/screenfull) - Simple wrapper for cross-browser usage of the JavaScript Fullscreen API.

### Scroll

* [scrollMonitor](https://github.com/stutrek/scrollmonitor) - A simple and fast API to monitor elements as you scroll.
* [headroom](https://github.com/WickyNilliams/headroom.js) - Give your pages some headroom. Hide your header until you need it.
* [onepage-scroll](https://github.com/peachananr/onepage-scroll) - Create an Apple-like one page scroller website (iPhone 5S website) with One Page Scroll plugin.
* [iscroll](https://github.com/cubiq/iscroll) **📦 Archived** - Smooth scrolling for the web.
* [skrollr](https://github.com/Prinzhorn/skrollr) **📦 Archived** - Stand-alone parallax scrolling library for mobile (Android + iOS) and desktop. No jQuery. Just plain JavaScript (and some love).
* [parallax](https://github.com/wagerfield/parallax) - Parallax Engine that reacts to the orientation of a smart device
* [stellar.js](https://github.com/markdalgleish/stellar.js) - Parallax scrolling made easy.
* [plax](https://github.com/cameronmcefee/plax) - JQuery powered parallaxing.
* [jparallax](https://github.com/stephband/jparallax) - jQuery plugin for creating interactive parallax effect.
* [fullPage](https://github.com/alvarotrigo/fullPage.js) **💰 Paid** - Create full screen pages fast and simple.
* [ScrollMenu](https://github.com/s-yadav/ScrollMenu) - A new interface to replace your old boring scrollbar
* [Clusterize.js](https://github.com/NeXTs/Clusterize.js) - Tiny vanilla JS plugin to display large data sets easily.
* [simpleParallax.js](https://github.com/geosigno/simpleParallax.js) - A lightweight React & vanilla JavaScript library that adds a parallax effect to any image.
* [rellax](https://github.com/dixonandmoe/rellax) - Lightweight, vanilla javascript parallax library
* [asscroll](https://github.com/ashthornton/asscroll) **📦 Archived** - Ash's Smooth Scroll.
* [stroll](https://github.com/hakimel/stroll.js) - CSS3 list scroll effects.
* [locomotive-scroll](https://github.com/locomotivemtl/locomotive-scroll) - Detection of elements in viewport & smooth scrolling with parallax.
* [elevator.js](https://github.com/tholman/elevator.js) - Finally, a "back to top" button that behaves like a real elevator.

### Menu

* [jQuery-menu-aim](https://github.com/kamens/jQuery-menu-aim) - jQuery plugin to fire events when user's cursor aims at particular dropdown menu items. For making responsive mega dropdowns like Amazon's.
* [jQuery contextMenu](https://github.com/swisnl/jQuery-contextMenu) - jQuery contextMenu plugin & polyfill.
* [Slideout](https://github.com/Mango/slideout) - A touch slideout navigation menu for your mobile web apps.
* [Slide and swipe](https://github.com/JoanClaret/slide-and-swipe-menu) - A sliding swipe menu that works with touchSwipe library.
* [mmenu](https://github.com/FrDH/mmenu-js) - The best javascript plugin for app look-alike on- and off-canvas menus with sliding submenus for your website and webapp.

### Table/Grid

* [jTable](https://github.com/volosoft/jtable) - A JQuery plugin to create AJAX based CRUD tables.
* [DataTables](https://github.com/DataTables/DataTablesSrc/) **💰 Paid** - Enhance HTML tables.
* [Tabulator](https://github.com/tabulator-tables/tabulator) - Interactive Tables and Data Grids for JavaScript.
* [Bootstrap Table](https://github.com/wenzhixin/bootstrap-table) - An extended table for integration with some of the most widely used CSS frameworks.
* [floatThead](https://github.com/mkoryak/floatThead) - Fixed <thead>. Doesn't need any custom css/html. Does what position:sticky can't
* [Masonry](https://github.com/desandro/masonry) - Cascading grid layout plugin.
* [Packery](https://github.com/metafizzy/packery) - Gapless, draggable grid layouts.
* [Isotope](https://github.com/metafizzy/isotope) **💰 Paid** - Filter & sort magical layouts.
* [flexboxgrid](https://github.com/kristoferjoseph/flexboxgrid) - Grid based on CSS3 flexbox.
* [Frappe Datatable](https://github.com/frappe/datatable) - The Missing Javascript Datatable for the Web.

### UI Frameworks

* [Semantic UI](https://github.com/semantic-org/semantic-ui) - A UI component framework based around useful principles from natural language.
* [W2UI](https://github.com/vitmalina/w2ui) - UI widgets for modern apps. Data table, forms, toolbars, sidebar, tabs, tooltips, popups. All under 120kb (gzipped).
* [fluidity](https://github.com/mrmrs/fluidity) - The worlds smallest fully-responsive css framework.
* [DataFormsJS](https://github.com/dataformsjs/dataformsjs) - A minimal JavaScript Framework, standalone React and Web Components, and JSX Compiler for rapid development of high quality websites and single page applications.
* [EHTML](https://github.com/Guseyn/EHTML) - Extended HTML.

### Boilerplates

* [html5-boilerplate](https://github.com/h5bp/html5-boilerplate) - A professional front-end template for building fast, robust, and adaptable web apps or sites.
* [webplate](https://github.com/chrishumboldt/Webplate) **📦 Archived** - An awesome front-end framework that lets you stay focused on building your site or app all the while remaining really easy to use.
* [Cerberus](https://github.com/emailmonday/Cerberus) - Simple, but solid patterns for responsive HTML email templates and newsletters. Even in Outlook and Gmail.
* [this-is-responsive](https://github.com/bradfrost/this-is-responsive) - This Is Responsive.
* [Wasp](https://github.com/wasp-lang/wasp) - The batteries-included full-stack framework for the AI era.

### Images

* [Drift](https://github.com/strawdynamics/drift) - Easily add "zoom on hover" functionality to your site's images. Lightweight, no-dependency JavaScript.
* [Magnificent.js](https://github.com/AndersDJohnson/magnificent.js) - Zoom responsively, images & more, w/ jQuery.
* [Panolens.js](https://github.com/pchen66/panolens.js) **📦 Archived** - Javascript panorama viewer based on Three.js
* [SnapDOM](https://github.com/zumerlab/snapdom) - High-performance engine for capturing, modifying, and converting DOM elements into any format.

#### Image Processing

* [lena.js](https://github.com/davidsonfellipe/lena.js) - Library for image processing.
* [pica](https://github.com/nodeca/pica) - Resize image in browser with high quality and high speed.
* [ImageScript](https://github.com/imagescript/ImageScript) - Image processing in pure TypeScript, from PNG to AVIF and JPEG XL.

### Video/Audio

* [prettyembed.js](https://github.com/mike-zarandona/PrettyEmbed.js) - Prettier embeds for your YouTubes - with nice options like high-res preview images, advanced customization of embed options, and optional FitVids support.
* [flowplayer](https://github.com/flowplayer/flowplayer) **📦 Archived** - The HTML5 video player for the web.
* [mediaelement](https://github.com/mediaelement/mediaelement) - HTML5 <audio> or <video> player with support for MP4, WebM, and MP3 as well as HLS, Dash, YouTube, Facebook, SoundCloud and others with a common HTML5 MediaElement API, enabling a consistent UI in all browsers.
* [SoundJS](https://github.com/CreateJS/SoundJS) - A Javascript library for working with Audio. It provides a consistent API for loading and playing audio on different browsers and devices.
* [video.js](https://github.com/videojs/video.js) - Open source media player framework for HTML and React.
* [FitVids.js](https://github.com/davatron5000/FitVids.js) - A lightweight, easy-to-use jQuery plugin for fluid width video embeds.
* [Ion.Sound](https://github.com/IonDen/ion.sound) - JavaScript plugin for playing sounds and music in browsers.
* [photobooth-js](https://github.com/WolframHempel/photobooth-js) - A widget that allows users to take their avatar pictures on your site.
* [clappr](https://github.com/clappr/clappr) - An extensible, plugin-oriented, HTML5-first media player for the web.
* [ts-audio](https://github.com/EvandroLG/ts-audio) - An agnostic library that makes it easy to work with AudioContext and create audio playlists in the browser.
* [AmplitudeJS](https://github.com/serversideup/amplitudejs) - Open Source HTML5 Web Audio Library. Design your web audio player, the way you want. No dependencies required.
* [Liqvid](https://github.com/liqvidjs/liqvid) - Library for interactive videos in React.
* [ffmpeg.js](https://github.com/Kagami/ffmpeg.js) - Port of FFmpeg with Emscripten.
* [flv.js](https://github.com/bilibili/flv.js) - HTML5 FLV Player.
* [hls.js](https://github.com/video-dev/hls.js) - A JavaScript library that plays HLS in browsers with support for MSE.
* [HyperFrames](https://github.com/heygen-com/hyperframes) - Open-source framework and CLI that renders HTML, CSS and JavaScript animations (GSAP, Lottie, Three.js) to MP4, with skills for AI coding agents.

### Typography

* [FlowType.JS](https://github.com/simplefocus/FlowType.JS) - Web typography at its finest: font-size and line-height based on element width.
* [BigText](https://github.com/zachleat/BigText) **📦 Archived** - jQuery plugin, calculates the font-size and word-spacing needed to match a line of text to a specific width.
* [circletype](https://github.com/peterhry/CircleType) - A JavaScript library that lets you curve type on the web.
* [slabText](https://github.com/freqdec/slabText) - A jQuery plugin for producing big, bold & responsive headlines
* [simple-text-rotator](https://github.com/peachananr/simple-text-rotator) - Add a super simple rotating text to your website with little to no markup
* [novacancy.js](https://github.com/chuckyglitch/novacancy.js) - Text Neon Golden effect jQuery plug-in
* [jquery-responsive-text](https://github.com/ghepting/jquery-responsive-text) **📦 Archived** - Make your text sizing responsive!
* [FitText.js](https://github.com/davatron5000/FitText.js) - A jQuery plugin for inflating web type.
* [Lettering.js](https://github.com/davatron5000/Lettering.js) - A lightweight, easy to use Javascript <span> injector for radical Web Typography.

### Animations

* [velocity](https://github.com/julianshapiro/velocity) - Accelerated JavaScript animation.
* [jquery.transit](https://github.com/rstacruz/jquery.transit) - Super-smooth CSS3 transformations and transitions for jQuery.
* [bounce.js](https://github.com/tictail/bounce.js) - Create beautiful CSS3 powered animations in no time.
* [GSAP](https://github.com/greensock/GSAP) - High-performance JavaScript animation for anything JavaScript can touch. 100% free, including every plugin.
* [Dynamic.js](https://github.com/michaelvillar/dynamics.js) - Javascript library to create physics-based animations.
* [animate.css](https://github.com/animate-css/animate.css) - A cross-browser library of CSS animations. As easy to use as an easy thing.
* [textillate](https://github.com/jschr/textillate) - A jquery plugin for CSS3 text animations.
* [move.js](https://github.com/visionmedia/move.js) - CSS3 backed JavaScript animation framework.
* [animatable](https://github.com/LeaVerou/animatable) - One property, two values, endless possiblities.
* [shuffle-images](https://github.com/peachananr/shuffle-images) - The Simplest Way to shuffle through images in a Creative Way.
* [smoothState.js](https://github.com/miguel-perez/smoothState.js) - Unobtrusive page transitions with jQuery.
* [Anime.js](https://github.com/juliangarnier/anime) - JavaScript animation engine
* [Mo.js](https://github.com/mojs/mojs) - The motion graphics toolbelt for the web
* [particles.js](https://github.com/VincentGarreau/particles.js) - A lightweight JavaScript library for creating particles.
* [tsParticles](https://github.com/tsparticles/tsparticles) - Easily create highly customizable JavaScript particles effects, confetti explosions and fireworks animations and use them as animated backgrounds for your website.
* [particles-bg](https://github.com/lindelof/particles-bg) - React particles animation background component.
* [barbajs](https://github.com/barbajs/barba) - Create badass, fluid and smooth transitions between your website's pages.
* [typicaljs](https://github.com/camwiegert/typical) - Animated typing in ~400 bytes of JavaScript.
* [AutoAnimate](https://github.com/formkit/auto-animate) - A zero-config, drop-in animation utility that adds smooth transitions to your web app. You can use it with React, Vue, or any other JavaScript application.

## Misc

* [echo](https://github.com/toddmotto/echo) - Lazy-loading images with data-* attributes.
* [picturefill](https://github.com/scottjehl/picturefill) **📦 Archived** - A responsive image polyfill for <picture>, srcset, sizes, and more
* [platform.js](https://github.com/bestiejs/platform.js) **📦 Archived** - A platform detection library.
* [BitSet.js](https://github.com/rawify/BitSet.js) - Fast arbitrary-length and infinite-complement bit sets with ranges, iteration, and bitwise operations
* [spoiler-alert](https://github.com/joshbuddy/spoiler-alert) - A happy little bit of javascript to hide spoilers on your site.
* [list.js](https://github.com/javve/list.js) - The perfect library for adding search, sort, filters and flexibility to tables, lists and various HTML elements. Built to be invisible and work on existing HTML.
* [mixitup](https://github.com/patrickkunka/mixitup) **📦 Archived** - A high-performance, dependency-free library for animated filtering, sorting, insertion, removal and more.
* [jquery-match-height](https://github.com/liabru/jquery-match-height) - a responsive equal heights plugin.
* [Array Explorer](https://github.com/sdras/array-explorer) - A resource to help figure out what JavaScript array method would be best to use at any given time.
* [Object Explorer](https://github.com/sdras/object-explorer) - A resource to help figure out what JavaScript object method would be best to use at any given time.
* [Clipboard.js](https://github.com/zenorocha/clipboard.js) - Modern copy to clipboard. No Flash. Just 3kb gzipped.
* [ky](https://github.com/sindresorhus/ky) - Tiny & elegant JavaScript HTTP client based on the Fetch API.
* [Fcal](https://github.com/5anthosh/fcal) - Extensive math expression evaluator library for JavaScript and Node.js.
* [PicMo](https://github.com/joeattardi/picmo) **📦 Archived** - JavaScript emoji picker. Any app, any framework.
* [iooxa](https://github.com/curvenote/article) - Components for interactive scientific writing, reactive documents and explorable explanations.
* [Idyll](https://github.com/idyll-lang/idyll) - Create explorable explanations and interactive essays.
* [javascript-algorithms](https://github.com/trekhleb/javascript-algorithms) - Algorithms and data structures implemented in JavaScript with explanations and links to further readings.
* [FingerprintJS](https://github.com/fingerprintjs/fingerprintjs) **💰 Paid** - The most advanced free and open-source browser fingerprinting library.
* [Peg.js](https://github.com/pegjs/pegjs) - Parser generator for JavaScript.
* [lune](https://github.com/ryanseys/lune) - Calculate the phases of the moon.
* [jsemu](https://github.com/fcambus/jsemu) - A list of emulators written in the JavaScript programming language.
* [rrweb](https://github.com/rrweb-io/rrweb) - record and replay the web.
* [enum-plus](https://github.com/shijistar/enum-plus) - A drop-in replacement for native enum. Like native enum, but much better!

## Learning and References

### ES6

* [es6features](https://github.com/lukehoban/es6features) - Overview of ECMAScript 6 features.
* [es6-features](https://github.com/rse/es6-features) - ECMAScript 6: Feature Overview & Comparison.
* [es6-cheatsheet](https://github.com/DrkSephy/es6-cheatsheet) - ES2015 [ES6] cheatsheet containing tips, tricks, best practices and code snippets.
* [ECMAScript 6 compatibility table](https://github.com/kangax/compat-table) - ECMAScript compatibility tables.

### Worth Reading

* [You Don't Know JS](https://github.com/getify/You-Dont-Know-JS) - A book series (2 published editions) on the JS language.
* [braziljs/js-the-right-way](https://github.com/jstherightway/js-the-right-way) - An easy-to-read, quick reference for JS best practices, accepted coding standards, and links around the Web.
* [Roadmap.sh JavaScript Roadmap](https://roadmap.sh/javascript) - Step by step guide to learn JavaScript in 2026.
* [JavaScript Info](https://github.com/javascript-tutorial/en.javascript.info) - Modern JavaScript Tutorial.

### Other Awesome Lists

* [sotayamashita/awesome-css](https://github.com/awesome-css-group/awesome-css) - A curated contents of amazing CSS
* [emijrp/awesome-awesome](https://github.com/emijrp/awesome-awesome) - A curated list of awesome curated lists of many topics.
* [bayandin/awesome-awesomeness](https://github.com/bayandin/awesome-awesomeness) - A curated list of awesome awesomeness
* [sindresorhus/awesome](https://github.com/sindresorhus/awesome) - 😎 Awesome lists about all kinds of interesting topics.
* [jnv/list](https://github.com/jnv/lists) - The definitive list of lists (of lists) curated on GitHub and elsewhere
* [gianarb/angularjs](https://github.com/gianarb/awesome-angularjs) **📦 Archived** - A list of awesome AngularJs services, directives, utilities and resources.
* [addyosmani/es6-tools](https://github.com/addyosmani/es6-tools) - An aggregation of tooling for using ES6 today
* [ericdouglas/ES6-Learning](https://github.com/ericdouglas/ES6-Learning) - List of resources to learn ECMAScript 6!
* [obetomuniz/awesome-webcomponents](https://github.com/obetomuniz/awesome-webcomponents) - A curated list of awesome Web Components tools, articles and resources.
* [willianjusten/awesome-svg](https://github.com/willianjusten/awesome-svg) - A curated list of SVG.
* [davidsonfellipe/awesome-wpo](https://github.com/davidsonfellipe/awesome-wpo) - A curated list of Web Performance Optimization.
* [instanceofpro/awesome-backbone](https://github.com/sadcitizen/awesome-backbone) - A list of resources for backbone.js
* [enaqx/awesome-react](https://github.com/enaqx/awesome-react) - A collection of awesome things regarding React ecosystem
* [bolshchikov/js-must-watch](https://github.com/bolshchikov/js-must-watch) - Must-watch videos about javascript
* [peterkokot/awesome-jquery](https://github.com/petk/awesome-jquery) - A curated list of awesome jQuery plugins, resources and other shiny things.
* [MaximAbramchuck/awesome-interviews](https://github.com/DopplerHQ/awesome-interview-questions) **📦 Archived** - A curated awesome list of lists of interview questions. Feel free to contribute!
* [denolib/awesome-deno](https://github.com/denolib/awesome-deno) - Curated list of awesome things related to Deno
* [apvarun/awesome-bun](https://github.com/oven-sh/awesome-bun) - A curated list of awesome things related to Bun

## Contributing

Contributions welcome! Read the [contribution guidelines](.github/CONTRIBUTING.md) first and follow the [code of conduct](.github/CODE_OF_CONDUCT.md).

## License

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](https://creativecommons.org/publicdomain/zero/1.0/)

To the extent possible under law, [chencheng](https://github.com/sorrycc) has waived all copyright and related or neighboring rights to this work.
