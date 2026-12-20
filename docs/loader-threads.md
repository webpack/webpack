# Loader threads

With `experiments.threads` on, webpack runs a module's loader chain on a worker thread when a matching rule sets `threads: true`. This is a built-in module-build capability, not a loader: nothing is added to `module.rules[].use`.

The supported loader API is the subset [thread-loader](https://github.com/webpack-contrib/thread-loader) supports. When code and this file disagree, fix one of them in the same commit.

## How it plugs in

`NormalModule` knows nothing about threads. It calls `NormalModule.getCompilationHooks(compilation).runLoaders`, a `SyncBailHook` with the module and its loader job; a tap that takes the job returns `true` and finishes the build through `args.finishLoaders` (or hands it back with `args.runLocal`), and without one the chain runs on the main thread. `LoaderThreadsPlugin`, applied with `experiments.threads`, is that tap. Another plugin could run loader chains elsewhere the same way.

## Configuration

```js
module.exports = {
	experiments: {
		threads: true
	},
	module: {
		rules: [
			{
				test: /\.js$/,
				use: ["babel-loader"],
				threads: true
			},
			{
				// A loader that breaks in a thread stays on the main thread
				test: /\.legacy\.js$/,
				threads: false
			}
		]
	}
};
```

- `experiments.threads` must be on; otherwise the rule flag is ignored and every chain runs on the main thread.
- `module.rules[].threads` defaults to `false`: with `experiments.threads` on, a module runs its whole loader chain in a worker only when a matching rule sets `threads: true`, and a later matching rule can set it back with `threads: false`. Modules without loaders never go to a thread.
- Each thread keeps one options object per distinct loader options and hands it to every job, as the main thread hands every module of a rule the same object: loaders such as babel-loader cache what they build from their options by the object, and a fresh copy per job would make `@babel/core` load its presets again for every module.
- Once a thread finds a loader's options valid for its schema (`this.getOptions(schema)`), it tells the main thread, and other threads skip validating the same loader, schema and options: compiling a schema costs a fresh thread 110-150ms, the time of 20-30 Babel jobs. A custom `check` passed as the second or third argument runs on every job and is never cached, as on the main thread. Options are keyed by content on every call, so a loader that changes them gets them validated again; only plain data can be cached.
- A job prefers a thread that already loaded its loaders: an idle one first and, with every thread running, one up to 10 jobs busier than a thread that would load them again. Babel or Sass then load on fewer threads (a project with 100 JSX and 20 SCSS files ran about 10% faster).
- Loader jobs run on the same threads as `compiler.worker`, so `experiments.threads.max` limits both. Compilers in one process share one pool, which grows to the largest effective `max` any of them asks for (each `max` is capped at one less than the CPU count): `max` is not a per-compiler cap. A compiler with `max: 0` runs its loaders on the main thread instead of sharing that pool.

## Why the whole chain

thread-loader is a pitch loader: it borrows `loader-runner`'s pitch/normal ordering and takes over the rest of the chain at its own position. Without adding a loader, supporting an arbitrary split point means changing the runner's pitch/normal orchestration. The first version runs the whole chain, so the behavior stays predictable. A loader that cannot run in a worker makes the whole module fall back or fail; it cannot stay on the main thread alone.

## Worker side

`LoaderThreadsPlugin.runLoaders`, a static method the thread calls, runs `loader-runner` with a context equivalent to thread-loader's:

- `this.async()` / `this.callback()`
- `this.getOptions(schema)`
- `this.resolve()` / `this.getResolve()`
- `this.loadModule()` / `this.importModule()`
- `this.emitWarning()` / `this.emitError()`
- `this.getLogger()`
- `this.cacheable()`
- `this.addDependency()` / `addContextDependency()` / `addMissingDependency()` / `addBuildDependency()`
- `this.emitFile()`: the main thread's, called through the proxy below, so the asset lands on the real module
- `this.exec()`
- `this.utils.createHash()`
- `this.resourcePath` / `resourceQuery` / `resourceFragment`
- `this.mode` / `target` / `minimize` / `sourceMap` / `rootContext` / `environment` / `hot`
- `this._module` / `this._compilation` / `this._compiler`: the real objects, through synchronous proxies (below)
- any other key the main-thread loader context has: what plugins add (a function, an object, a symbol key such as `mini-css-extract-plugin`'s) and whatever webpack adds later, read through the same proxies from the main-thread context; plain data is copied once per job instead
- `this.options.context`
- `this.webpack === true`

`this.exec()` is available only in a worker job, like thread-loader. The main-thread fallback does not provide it, and `loadModule` does not pass back its fourth `module` argument.

### Not supported in a thread

These send the module to the main thread, so the build still works:

- a custom `inputFileSystem` / memfs (the module falls back to the main thread)
- a `loaderContext.fs` replaced through `loader.fs`, the `loader` hook or `beforeLoaders` (the module falls back to the main thread)
- a `readResource` tap or interceptor for the module's initial resource (the module falls back to the main thread; source maps use the main-thread hook)
- functions or symbols inside loader options
- passing one of the loader's own functions (not one it got from them), a symbol or an unsupported class instance to `this._module`, `this._compilation` or `this._compiler`, such as a hook tap (the module falls back to the main thread)

### Main-thread fallbacks

A loader that does what cannot cross threads (passing one of its own functions to a main-thread method, below) fails its job with `UnsupportedLoaderThreadApiError`, even if the loader caught the error. The module then builds on the main thread, and so does every later module of the same root compiler that uses that loader; that compiler's infrastructure logger warns once per loader. This keeps a loader written for the main thread working after its rule opts in; `threads: false` on its rule skips the attempt.

The main-thread loader context reaches a thread whole, so a plugin's API or a key webpack adds later works without a change here. For every key of the main-thread context that is not an accessor (the loader runner's own state, which the thread's runner keeps) and not the runner's `LOADER_STATE` / `LOADER_TIMING` symbols: a string key holding plain data (primitives, plain objects, arrays) is copied when the job starts; any other value is read through the proxies from the main-thread context when a loader reads it, and a method runs there with that context as `this`; a symbol key is matched by its description, as each thread creates its own `Symbol("name")`. A prototype answers only the keys the thread's context lacks, so its own reads stay local and a key neither context has reads as missing without a call. Keys the thread context already has (`loadModule`, `importModule`, `hot`, `target`, ...) keep the thread's own version.

If the job itself cannot be structured-cloned, the module falls back to the main thread before any loader starts; a loader result that cannot be cloned fails the build instead of running the chain twice.

### `_module`, `_compilation` and `_compiler`

They are proxies for the real main-thread objects, not copies, so a loader reads and writes them as on the main thread. For example, `ts-loader` writes `this._module.buildMeta.tsLoaderFileVersion` and needs no `happyPackMode`.

- Every property read, write, `in`, `delete`, key listing or method call is one synchronous call to the main thread. The thread blocks on a `SharedArrayBuffer` (`Atomics.wait`) until the main thread writes the answer there; see `callMainSync` in [worker-pool.md](./worker-pool.md).
- Objects, arrays and functions come back as handles, so writes reach the real object and `===` holds. Buffers, dates and regexps come back as copies.
- Generic built-ins (`Array.prototype.map`, `Object.prototype.hasOwnProperty`, `Function.prototype.call`, ...) run on the thread, so a callback passed to them stays there, unless the built-in hands it on to a proxied function: `hook.tap.call(hook, name, fn)` still tries to pass `fn` to the main thread, which the proxy refuses, so the module falls back. `Array.isArray`, spreading and `JSON.stringify` work. Array methods that change the array without a callback (`push`, `splice`, `pop`, ...) run on the main thread as one call instead, so concurrent jobs pushing to `compilation.warnings` cannot lose entries.
- A loader that passes one of its own functions, a symbol or a class instance to these objects (a function or object it got from them, a buffer, a date or a regexp is fine), such as `compilation.hooks.x.tap(fn)` or `compilation.emitAsset(name, new RawSource(buffer))`, cannot work across threads: the main thread would call back into a thread that is blocked, or receive a copy without its methods. The job then fails with `UnsupportedLoaderThreadApiError`, even if the loader caught the error, and the module builds on the main thread. So does every later module of the same root compiler that uses that loader, and that compiler's infrastructure logger warns once per loader.
- Defining a property through a proxy, passing circular plain objects or arrays, and reading a symbol value also trigger this fallback. Property definitions and circular inputs are rejected before the operation reaches the main thread; a symbol response is reported by the thread so catching its error cannot suppress fallback. Repeated references without a cycle still travel as copies.
- A loader that reads them on a thread gets one `info` from the `webpack.LoaderThreads` infrastructure logger per root compiler: the build works, but internals can be a problem for multi-threading, so the message suggests reporting it to the loader's authors or setting `threads: false` on its rule.
- Each access costs a round trip, so a loader that reads many fields runs slower than on the main thread. Calls the main thread already made, such as `emitWarning`, are not undone when the module falls back.

## Main thread

`NormalModule._doBuild()` keeps:

- `beforeLoaders`
- the main loader context used by RPC handlers
- `processResult`
- `createSource` and source-map handling
- `ModuleBuildError` wrapping

The worker runs the chain, reading the resource only when no pitch answered and from the path the pitch phase left (a path with a scheme goes through the main thread's `readResource` hook), and returns:

- the loader result array
- `cacheable`
- file, context, missing and build dependencies

The main thread applies those to `buildInfo`, then continues through the existing result pipeline.

## RPC

While a loader job runs, the worker may send `rpc` messages:

| Method         | Main-side call               |
| -------------- | ---------------------------- |
| `resolve`      | the module's resolver        |
| `getResolve`   | the module's resolver        |
| `loadModule`   | `loaderContext.loadModule`   |
| `importModule` | `loaderContext.importModule` |
| `readResource` | `hooks.readResource`         |

A loader's warnings, errors and log entries are not calls: they travel with the job's outcome, so an attempt that falls back to the main thread leaves none of them. A thread-side logger measures `time` and `timeEnd` itself, and drops an entry whose arguments cannot be cloned.

A resolve sends back the file, context and missing dependencies it recorded, failed lookups included, and the worker adds them to its own loader context before the loader goes on. `getDependencies()`, `getContextDependencies()` and `getMissingDependencies()` return them (a failed lookup's paths are missing dependencies), and `clearDependencies()` drops them, as on the main thread.

## Process model

- `worker_threads`, not child processes.
- While a loader job has `loadModule` or `importModule` in flight, other modules in the same compilation run their loaders on the main thread. This avoids a worker waiting on a build that waits on a worker, and lowers parallelism during nested builds.
- A native addon or a loader that changes process-global state is outside the guarantee; such loaders should stay on the main thread or use the external thread-loader package.
- A worker that exits mid-job does not fail the build: the pool retries the job on another thread and, once its retries run out, runs it on the main thread (see [worker-pool.md](./worker-pool.md)). That last run is not a guarantee: a loader that exits the process on every run ends the build there too. A pool that is shutting down rejects the job instead of retrying it. A loader error is different: it is the module's result and fails the build, as on the main thread.

## Cache

`threads: true` does not change `NormalModule.identifier()`: identity stays `type|request|layer`, so deterministic module ids, stats and long-term cache keys are unaffected by the scheduling flag. The flag travels as module data instead (`getUnsafeCacheData()`, serialization), so a restored module keeps its execution mode. The persistent module cache is keyed by the identifier and invalidated by `cache.buildDependencies` like every other option: register the config (webpack-cli does) so switching `threads` invalidates cached modules.

## Files

| File                                 | Holds                                                                                                                                                                                                                                                                                         |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `lib/loaders/LoaderThreadsPlugin.js` | taps `NormalModule`'s `runLoaders` hook: which modules go to a thread, the job, the main-thread calls it makes, the main-thread loader context's keys, and warming the first thread; on the thread, `LoaderThreadsPlugin.runLoaders` runs `loader-runner` with the worker-side loader context |
| `lib/loaders/remoteObjects.js`       | both sides of the `_module` / `_compilation` / `_compiler` proxies                                                                                                                                                                                                                            |
| `lib/worker/WorkerChild.js`          | RPC context and job dispatch                                                                                                                                                                                                                                                                  |
| `lib/worker/WorkerPool.js`           | loader jobs beside plain calls                                                                                                                                                                                                                                                                |
| `lib/module/NormalModule.js`         | rule flag, cache key, the `runLoaders` hook and the main-thread run; no thread code                                                                                                                                                                                                           |

## Tests

- `test/configCases/loader-threads/basic`: async loader, options, `resolve`, `loadModule`, `importModule`, logger, warning, cacheable, dependencies.
- `test/configCases/loader-threads/fallback`: options that cannot be cloned run on the main thread.
- `test/configCases/loader-threads/logger-fallback`: a loader that logs, then falls back to the main thread, logs once.
- `ConfigCacheTestCases` runs the same cases against the persistent cache.
