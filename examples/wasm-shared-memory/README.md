This example shares one `WebAssembly.Memory` between the main thread and a worker.

A WebAssembly module imports its memory like any other value: the import `"./memory.js" "memory"` is the `memory` export of `memory.js`.
So no webpack option is needed. A JavaScript module creates a shared memory and exports it, and `counter.wasm` imports it.

Each thread instantiates `counter.wasm` on its own, so each one must import the _same_ memory object:

- the main thread creates it with `shared: true` and sends it to the worker with `postMessage`;
- in the worker, `memory.js` waits for that message with top-level `await`, so `counter.wasm` is instantiated only once the memory has arrived.

The memory's `initial`, `maximum` and `shared` settings must match the import the WebAssembly module declares.
A page can only create a shared memory when it is [cross-origin isolated](https://developer.mozilla.org/en-US/docs/Web/API/Window/crossOriginIsolated), so serve it with these headers:

```
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

# example.js

```javascript
import { memory } from "./memory.js";
import { get } from "./counter.wasm";

const worker = new Worker(new URL("./worker.js", import.meta.url));

worker.addEventListener("message", () => {
	// The worker wrote 42 through its own instance of counter.wasm
	console.log(get());
});
worker.postMessage(memory);
```

# worker.js

```javascript
import { set } from "./counter.wasm";

set(42);
self.postMessage("done");
```

# memory.js

```javascript
// The main thread creates the shared memory; a worker receives it.
export const memory =
	typeof window !== "undefined"
		? new WebAssembly.Memory({ initial: 1, maximum: 1, shared: true })
		: await new Promise((resolve) => {
				self.addEventListener("message", (event) => resolve(event.data), {
					once: true
				});
			});
```

# counter.wasm

To rebuild `counter.wasm`, save this WebAssembly text as `counter.wat` and run `wat2wasm --enable-threads counter.wat`:

```wat
(module
  (import "./memory.js" "memory" (memory 1 1 shared))
  (func (export "get") (result i32)
    (i32.load (i32.const 0)))
  (func (export "set") (param i32)
    (i32.store (i32.const 0) (local.get 0))))
```

# dist/output.js

```javascript
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ([
/* 0 */
/*!********************!*\
  !*** ./example.js ***!
  \********************/
/*! namespace exports */
/*! exports [not provided] [no usage info] */
/*! runtime requirements: __webpack_require__, __webpack_require__.r, __webpack_exports__, module, __webpack_require__.a, __webpack_require__.p, __webpack_require__.b, __webpack_require__.u, __webpack_require__.* */
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _memory_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./memory.js */ 1);
/* harmony import */ var _counter_wasm__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./counter.wasm */ 2);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_memory_js__WEBPACK_IMPORTED_MODULE_0__, _counter_wasm__WEBPACK_IMPORTED_MODULE_1__]);
([_memory_js__WEBPACK_IMPORTED_MODULE_0__, _counter_wasm__WEBPACK_IMPORTED_MODULE_1__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);



const worker = new Worker(new URL(/* worker import */ __webpack_require__.p + __webpack_require__.u(447), __webpack_require__.b));

worker.addEventListener("message", () => {
	// The worker wrote 42 through its own instance of counter.wasm
	console.log((0,_counter_wasm__WEBPACK_IMPORTED_MODULE_1__.get)());
});
worker.postMessage(_memory_js__WEBPACK_IMPORTED_MODULE_0__.memory);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),
/* 1 */
/*!*******************!*\
  !*** ./memory.js ***!
  \*******************/
/*! namespace exports */
/*! export memory [provided] [no usage info] [missing usage info prevents renaming] */
/*! other exports [not provided] [no usage info] */
/*! runtime requirements: __webpack_require__.r, __webpack_exports__, module, __webpack_require__.a, __webpack_require__.d, __webpack_require__.* */
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   memory: () => (/* binding */ memory)
/* harmony export */ });
// The main thread creates the shared memory; a worker receives it.
const memory =
	typeof window !== "undefined"
		? new WebAssembly.Memory({ initial: 1, maximum: 1, shared: true })
		: await new Promise((resolve) => {
				self.addEventListener("message", (event) => resolve(event.data), {
					once: true
				});
			});

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } }, 1);

/***/ }),
/* 2 */
/*!**********************!*\
  !*** ./counter.wasm ***!
  \**********************/
/*! namespace exports */
/*! export get [provided] [no usage info] [provision prevents renaming (no use info)] */
/*! export set [provided] [no usage info] [provision prevents renaming (no use info)] */
/*! other exports [not provided] [no usage info] */
/*! runtime requirements: module, module.id, __webpack_exports__, __webpack_require__.v, __webpack_require__, __webpack_require__.a, __webpack_require__.* */
/***/ ((module, exports, __webpack_require__) => {

var __webpack_instantiate__ = ([WEBPACK_IMPORTED_MODULE_0]) => {
	return __webpack_require__.v(exports, module.id, "7c6feb8d9b013603238d", {
		"./memory.js": {
			"memory": WEBPACK_IMPORTED_MODULE_0.memory
		}
	});
}
__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => {
	try {
	/* harmony import */ var WEBPACK_IMPORTED_MODULE_0 = __webpack_require__(/*! ./memory.js */ 1);
	var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([WEBPACK_IMPORTED_MODULE_0]);
	var [WEBPACK_IMPORTED_MODULE_0] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__;
	await __webpack_require__.v(exports, module.id, "7c6feb8d9b013603238d", {
		"./memory.js": {
			"memory": WEBPACK_IMPORTED_MODULE_0.memory
		}
	});
	__webpack_async_result__();
	} catch(e) { __webpack_async_result__(e); }
}, 1);

/***/ })
/******/ 	]);
```

<details><summary><code>/* webpack runtime code */</code></summary>

``` js
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/async module */
/******/ 	(() => {
/******/ 		var webpackQueues = Symbol("webpack queues");
/******/ 		var webpackExports = Symbol("webpack exports");
/******/ 		var webpackError = Symbol("webpack error");
/******/ 		
/******/ 		var resolveQueue = (queue) => {
/******/ 			if(queue?.d < 1) {
/******/ 				queue.d = 1;
/******/ 				queue.forEach((fn) => (fn.r--));
/******/ 				queue.forEach((fn) => (fn.r-- ? fn.r++ : fn()));
/******/ 			}
/******/ 		}
/******/ 		var wrapDeps = (deps) => (deps.map((dep) => {
/******/ 			if(dep && typeof dep === "object") {
/******/ 		
/******/ 				if(dep[webpackQueues]) return dep;
/******/ 				if(dep.then) {
/******/ 					var queue = [];
/******/ 					queue.d = 0;
/******/ 					dep.then((r) => {
/******/ 						obj[webpackExports] = r;
/******/ 						resolveQueue(queue);
/******/ 					}, (e) => {
/******/ 						obj[webpackError] = e;
/******/ 						resolveQueue(queue);
/******/ 					});
/******/ 					var obj = {};
/******/ 		
/******/ 					obj[webpackQueues] = (fn) => (fn(queue));
/******/ 					return obj;
/******/ 				}
/******/ 			}
/******/ 			return { [webpackQueues]: x => {}, [webpackExports]: dep };
/******/ 		}));
/******/ 		__webpack_require__.a = (module, body, hasAwait) => {
/******/ 			var queue;
/******/ 			hasAwait && ((queue = []).d = -1);
/******/ 			var depQueues = new Set();
/******/ 			var exports = module.exports;
/******/ 			var currentDeps;
/******/ 			var outerResolve;
/******/ 			var reject;
/******/ 			var promise = new Promise((resolve, rej) => {
/******/ 				reject = rej;
/******/ 				outerResolve = resolve;
/******/ 			});
/******/ 			promise[webpackExports] = exports;
/******/ 			promise[webpackQueues] = (fn) => (queue && fn(queue), depQueues.forEach(fn), promise["catch"](x => {}));
/******/ 			module.exports = promise;
/******/ 			var handle = (deps) => {
/******/ 				currentDeps = wrapDeps(deps);
/******/ 				var fn;
/******/ 				var getResult = () => (currentDeps.map((d) => {
/******/ 		
/******/ 					if(d[webpackError]) throw d[webpackError];
/******/ 					return d[webpackExports];
/******/ 				}))
/******/ 				var promise = new Promise((resolve) => {
/******/ 					fn = () => (queue || ((queue = []).d = 0), resolve(getResult));
/******/ 					fn.r = 0;
/******/ 					var fnQueue = (q) => (q !== queue && !depQueues.has(q) && (depQueues.add(q), q && !q.d && (fn.r++, q.push(fn))));
/******/ 					currentDeps.forEach((dep) => (dep[webpackQueues](fnQueue)));
/******/ 				});
/******/ 				return fn.r ? promise : getResult();
/******/ 			}
/******/ 			var done = (err) => ((err ? reject(promise[webpackError] = err) : outerResolve(exports)), resolveQueue(queue))
/******/ 		
/******/ 			body(handle, done);
/******/ 			queue?.d < 0 && (queue.d = 0);
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/get javascript chunk filename */
/******/ 	// This function allow to reference async chunks
/******/ 	__webpack_require__.u = (chunkId) => (chunkId + ".output.js");
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => (Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } }));
/******/ 	
/******/ 	/* webpack/runtime/wasm loading */
/******/ 	(() => {
/******/ 		__webpack_require__.v = (exports, wasmModuleId, wasmModuleHash, importsObj) => {
/******/ 		
/******/ 			var req = fetch(__webpack_require__.p + "" + wasmModuleHash + ".wasm");
/******/ 			var fallback = () => (req
/******/ 				.then((x) => (x.arrayBuffer()))
/******/ 				.then((bytes) => (WebAssembly.instantiate(bytes, importsObj)))
/******/ 				.then((res) => {
/******/ 					var instanceExports = res.instance.exports;
/******/ 					Object.keys(instanceExports).forEach((key) => {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, writable: true, configurable: true, value: instanceExports[key] });
/******/ 					});
/******/ 					return exports;
/******/ 				}));
/******/ 			return req.then((res) => {
/******/ 				if (typeof WebAssembly.instantiateStreaming === "function") {
/******/ 		
/******/ 					return WebAssembly.instantiateStreaming(res, importsObj)
/******/ 						.then(
/******/ 							(res) => {
/******/ 								var instanceExports = res.instance.exports;
/******/ 								Object.keys(instanceExports).forEach((key) => {
/******/ 									Object.defineProperty(exports, key, { enumerable: true, writable: true, configurable: true, value: instanceExports[key] });
/******/ 								});
/******/ 								return exports;
/******/ 							},
/******/ 							(e) => {
/******/ 								if(res.headers.get("Content-Type") !== "application/wasm") {
/******/ 									console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);
/******/ 									return fallback();
/******/ 								}
/******/ 								throw e;
/******/ 							}
/******/ 						);
/******/ 				}
/******/ 				return fallback();
/******/ 			});
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (typeof document !== "undefined") {
/******/ 			var currentScript = document.currentScript;
/******/ 			scriptUrl = currentScript && /^script$/i.test(currentScript.tagName) && currentScript.src || document.baseURI;
/******/ 		} else if (typeof importScripts !== "undefined") scriptUrl = location + "";
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		__webpack_require__.b = (typeof document !== 'undefined' && typeof document.baseURI === 'string' && document.baseURI) || self.location.href;
/******/ 		
/******/ 		// no installed chunks
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// no jsonp function
/******/ 	})();
/******/ 	
/************************************************************************/
```

</details>

``` js
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module used 'module' so it can't be inlined
/******/ 	let __webpack_exports__ = __webpack_require__(0);
/******/ 	
/******/ })()
;
```

# Info

## Unoptimized

```
asset output.js 12.8 KiB [emitted] (name: main)
asset 447.output.js 11.5 KiB [emitted]
asset 7c6feb8d9b013603238d.wasm 86 bytes [emitted] [immutable] (auxiliary name: main)
chunk (runtime: 1fad8bf8de78b0a77bfd) 447.output.js 463 bytes (javascript) 86 bytes (webassembly) 4.57 KiB (runtime) [entry] [rendered]
  > ./example.js 4:15-66
  runtime modules 4.57 KiB 6 modules
  dependent modules 389 bytes (javascript) 86 bytes (webassembly) [dependent] 2 modules
  ./worker.js 74 bytes [built] [code generated]
    [no exports]
    [used exports unknown]
    new Worker() ./worker.js ./example.js 4:15-66
chunk (runtime: main) output.js (main) 696 bytes (javascript) 86 bytes (webassembly) 4.98 KiB (runtime) [entry] [rendered]
  > ./example.js main
  runtime modules 4.98 KiB 8 modules
  dependent modules 389 bytes (javascript) 86 bytes (webassembly) [dependent] 2 modules
  ./example.js 307 bytes [built] [code generated]
    [no exports]
    [used exports unknown]
    entry ./example.js main
webpack X.X.X compiled successfully
```

## Production mode

```
assets by path *.js 5.97 KiB
  asset output.js 3.09 KiB [emitted] [minimized] (name: main)
  asset 447.output.js 2.88 KiB [emitted] [minimized]
assets by path *.wasm 172 bytes
  asset 6e1dad1c8e37cd7d8a18.wasm 86 bytes [emitted] [immutable] (auxiliary name: main)
  asset ae72c0ed4e28572f4d02.wasm 86 bytes [emitted] [immutable]
chunk (runtime: 1fad8bf8de78b0a77bfd) 447.output.js 463 bytes (javascript) 86 bytes (webassembly) 4.74 KiB (runtime) [entry] [rendered]
  > ./example.js 4:15-66
  runtime modules 4.74 KiB 5 modules
  dependent modules 389 bytes (javascript) 86 bytes (webassembly) [dependent] 2 modules
  ./worker.js 74 bytes [built] [code generated]
    [no exports]
    [no exports used]
    new Worker() ./worker.js ./example.js 4:15-66
chunk (runtime: main) output.js (main) 696 bytes (javascript) 86 bytes (webassembly) 5.15 KiB (runtime) [entry] [rendered]
  > ./example.js main
  runtime modules 5.15 KiB 7 modules
  dependent modules 389 bytes (javascript) 86 bytes (webassembly) [dependent] 2 modules
  ./example.js 307 bytes [built] [code generated]
    [no exports]
    [no exports used]
    entry ./example.js main
webpack X.X.X compiled successfully
```
