This example shows how `module.parser.javascript.classicWorker` keeps a `type: "classic"` worker a classic script under `output.module`.

By default (`"module"`), webpack rewrites `new Worker(url, { type: "classic" })` to a module worker when it emits ES modules. With `"preserve"`, the worker stays a classic script, so it can call `importScripts()`. Its code is bundled into one file, because a classic worker can't load module chunks. A `/* webpackClassicWorker: "module" */` or `/* webpackClassicWorker: "preserve" */` comment overrides the option for one call.

# example.js

```javascript
// A classic worker stays a script, so it can call `importScripts()`.
const legacyWorker = new Worker(
	new URL("./legacy-worker.js", import.meta.url),
	{ name: "legacy", type: "classic" }
);
legacyWorker.onmessage = (event) => {
	console.log("legacy worker:", event.data);
};
legacyWorker.postMessage(21);

// The comment turns this one call into a module worker again, which can load
// its lazy chunks with `import()`.
const moduleWorker = new Worker(
	/* webpackClassicWorker: "module" */
	new URL("./module-worker.js", import.meta.url),
	{ name: "module", type: "classic" }
);
moduleWorker.onmessage = (event) => {
	console.log("module worker:", event.data);
};
moduleWorker.postMessage(21);
```

# legacy-worker.js

```javascript
// `legacy-lib.js` is a plain script that defines `self.double`.
self.importScripts(new URL("./legacy-lib.js", import.meta.url).href);

self.onmessage = async (event) => {
	// bundled into this worker: a classic worker loads no chunks
	const { format } = await import("./format.js");
	self.postMessage(format(self.double(event.data)));
};
```

# module-worker.js

```javascript
self.onmessage = async (event) => {
	// a chunk of its own, loaded with `import()`
	const { format } = await import("./format.js");
	self.postMessage(format(event.data * 2));
};
```

# webpack.config.js

```javascript
"use strict";

const path = require("path");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
const config = {
	entry: "./example.js",
	output: {
		module: true,
		path: path.join(__dirname, "dist"),
		filename: "[name].js",
		chunkFilename: "[name].js",
		publicPath: "/dist/"
	},
	module: {
		parser: {
			javascript: {
				// keep `type: "classic"` workers as scripts instead of module workers
				classicWorker: "preserve"
			}
		},
		rules: [{ test: /legacy-lib\.js$/, type: "asset/resource" }]
	},
	optimization: {
		chunkIds: "deterministic" // To keep filename consistent between different modes (for example building only)
	},
	target: "browserslist: last 2 Chrome versions"
};

module.exports = config;
```

# dist/main.js

```javascript
/*!********************!*\
  !*** ./example.js ***!
  \********************/
/*! unknown exports (runtime-defined) */
/*! runtime requirements:  */
// A classic worker stays a script, so it can call `importScripts()`.
const legacyWorker = new Worker(
	new URL(/* worker import */ "/dist/legacy.js", import.meta.url),
	{ name: "legacy", type: "classic" }
);
legacyWorker.onmessage = (event) => {
	console.log("legacy worker:", event.data);
};
legacyWorker.postMessage(21);

// The comment turns this one call into a module worker again, which can load
// its lazy chunks with `import()`.
const moduleWorker = new Worker(
	/* webpackClassicWorker: "module" */
	new URL(/* worker import */ "/dist/module.js", import.meta.url),
	{ name: "module", type: "module" }
);
moduleWorker.onmessage = (event) => {
	console.log("module worker:", event.data);
};
moduleWorker.postMessage(21);
```

# dist/legacy.js

```javascript
/******/ var __webpack_modules__ = ({

/***/ 2
/*!*******************!*\
  !*** ./format.js ***!
  \*******************/
/*! namespace exports */
/*! export format [provided] [no usage info] [missing usage info prevents renaming] */
/*! other exports [not provided] [no usage info] */
/*! runtime requirements: __webpack_require__.r, __webpack_exports__, __webpack_require__.d, __webpack_require__.* */
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   format: () => (/* binding */ format)
/* harmony export */ });
const format = (value) => `result: ${value}`;


/***/ }

/******/ });
```

<details><summary><code>/* webpack runtime code */</code></summary>

``` js
/************************************************************************/
/******/ // The module cache
/******/ var __webpack_module_cache__ = {};
/******/ 
/******/ // The require function
/******/ function __webpack_require__(moduleId) {
/******/ 	// Check if module is in cache
/******/ 	var cachedModule = __webpack_module_cache__[moduleId];
/******/ 	if (cachedModule !== undefined) {
/******/ 		return cachedModule.exports;
/******/ 	}
/******/ 	// Create a new module (and put it into the cache)
/******/ 	var module = __webpack_module_cache__[moduleId] = {
/******/ 		// no module.id needed
/******/ 		// no module.loaded needed
/******/ 		exports: {}
/******/ 	};
/******/ 
/******/ 	// Execute the module function
/******/ 	__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 
/******/ 	// Return the exports of the module
/******/ 	return module.exports;
/******/ }
/******/ 
/************************************************************************/
/******/ /* webpack/runtime/define property getters */
/******/ // define getter/value functions for harmony exports
/******/ __webpack_require__.d = (exports, definition) => {
/******/ 	for(var key in definition) {
/******/ 		if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 			Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 		}
/******/ 	}
/******/ };
/******/ 
/******/ /* webpack/runtime/hasOwnProperty shorthand */
/******/ __webpack_require__.o = (obj, prop) => (Object.hasOwn(obj, prop));
/******/ 
/******/ /* webpack/runtime/make namespace object */
/******/ // define __esModule on exports
/******/ __webpack_require__.r = (exports) => (Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } }));
/******/ 
/******/ /* webpack/runtime/publicPath */
/******/ __webpack_require__.p = "/dist/";
/******/ 
/******/ /* webpack/runtime/base uri */
/******/ __webpack_require__.b = new URL("./", location.href);
/******/ 
/************************************************************************/
```

</details>

``` js
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**************************!*\
  !*** ./legacy-worker.js ***!
  \**************************/
/*! unknown exports (runtime-defined) */
/*! runtime requirements: __webpack_require__.p, __webpack_require__.b, __webpack_require__, __webpack_require__.* */
/*! Analyzable ESM bailout: a worker with `type: "classic"` runs this code, and import.meta does not parse in a script */
// `legacy-lib.js` is a plain script that defines `self.double`.
self.importScripts(new URL(/* asset import */ __webpack_require__.p + "a08c8a777ca9ec4b50dc.js", __webpack_require__.b).href);

self.onmessage = async (event) => {
	// bundled into this worker: a classic worker loads no chunks
	const { format } = await Promise.resolve(/*! import() */).then(() => (__webpack_require__(/*! ./format.js */ 2)));
	self.postMessage(format(self.double(event.data)));
};

})();
```

# Info

## Unoptimized

```
asset module.js 5.42 KiB [emitted] [javascript module] (name: module)
asset legacy.js 3.78 KiB [emitted] [javascript module] (name: legacy)
asset main.js 879 bytes [emitted] [javascript module] (name: main)
asset 30.js 760 bytes [emitted] [javascript module]
asset a08c8a777ca9ec4b50dc.js 55 bytes [emitted] [immutable] [from: legacy-lib.js] (auxiliary name: legacy)
chunk (runtime: 9a81d90cfd0dfd13d748) 30.js 53 bytes [rendered]
  > ./format.js ./module-worker.js 3:26-47
  ./format.js 53 bytes [built] [code generated]
    [exports: format]
    [used exports unknown]
    import() ./format.js ./legacy-worker.js 6:26-47
    import() ./format.js ./module-worker.js 3:26-47
chunk (runtime: 9a81d90cfd0dfd13d748) module.js (module) 178 bytes (javascript) 2.6 KiB (runtime) [entry] [rendered]
  > ./example.js 13:21-17:1
  runtime modules 2.6 KiB 5 modules
  ./module-worker.js 178 bytes [built] [code generated]
    [used exports unknown]
    new Worker() ./module-worker.js ./example.js 13:21-17:1
chunk (runtime: main) main.js (main) 697 bytes [entry] [rendered]
  > ./example.js main
  ./example.js 697 bytes [built] [code generated]
    [used exports unknown]
    entry ./example.js main
chunk (runtime: 1fad8bf8de78b0a77bfd) legacy.js (legacy) 392 bytes (javascript) 55 bytes (asset) 42 bytes (asset-url) 646 bytes (runtime) [entry] [rendered]
  > ./example.js 2:21-5:1
  runtime modules 646 bytes 5 modules
  dependent modules 53 bytes (javascript) 55 bytes (asset) 42 bytes (asset-url) [dependent] 2 modules
  ./legacy-worker.js 339 bytes [built] [code generated]
    [used exports unknown]
    new Worker() ./legacy-worker.js ./example.js 2:21-5:1
webpack X.X.X compiled successfully
```

## Production mode

```
asset module.js 1020 bytes [emitted] [javascript module] [minimized] (name: module)
asset legacy.js 709 bytes [emitted] [javascript module] [minimized] (name: legacy)
asset main.js 327 bytes [emitted] [javascript module] [minimized] (name: main)
asset 30.js 113 bytes [emitted] [javascript module] [minimized]
asset 078c08d2f9d26b826bc6.js 36 bytes [emitted] [immutable] [from: legacy-lib.js] [minimized] (auxiliary name: legacy)
chunk (runtime: 9a81d90cfd0dfd13d748) 30.js 53 bytes [rendered]
  > ./format.js ./module-worker.js 3:26-47
  ./format.js 53 bytes [built] [code generated]
    [exports: format]
    [all exports used]
    import() ./format.js ./legacy-worker.js 6:26-47
    import() ./format.js ./module-worker.js 3:26-47
chunk (runtime: 9a81d90cfd0dfd13d748) module.js (module) 178 bytes (javascript) 2.77 KiB (runtime) [entry] [rendered]
  > ./example.js 13:21-17:1
  runtime modules 2.77 KiB 4 modules
  ./module-worker.js 178 bytes [built] [code generated]
    [no exports used]
    new Worker() ./module-worker.js ./example.js 13:21-17:1
chunk (runtime: main) main.js (main) 697 bytes [entry] [rendered]
  > ./example.js main
  ./example.js 697 bytes [built] [code generated]
    [no exports used]
    entry ./example.js main
chunk (runtime: 1fad8bf8de78b0a77bfd) legacy.js (legacy) 392 bytes (javascript) 55 bytes (asset) 42 bytes (asset-url) 823 bytes (runtime) [entry] [rendered]
  > ./example.js 2:21-5:1
  runtime modules 823 bytes 4 modules
  dependent modules 53 bytes (javascript) 55 bytes (asset) 42 bytes (asset-url) [dependent] 2 modules
  ./legacy-worker.js 339 bytes [built] [code generated]
    [no exports used]
    new Worker() ./legacy-worker.js ./example.js 2:21-5:1
webpack X.X.X compiled successfully
```
