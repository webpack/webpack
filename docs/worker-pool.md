# Worker pool

`lib/worker/` runs CPU-heavy plugin work on `worker_threads`. One pool per process owns the threads, shared by every compiler that turns `experiments.threads` on, and `compiler.worker(workerPath, options)` binds a module to it. A thread is not tied to one module, one call or one compiler.

This file is the spec. When code and spec disagree, fix one of them in the same commit.

## Goals

- One set of threads per compiler, reused across calls.
- Any CommonJS module can be a target; no per-plugin thread script.
- The public API stays stateless: a call carries everything it needs, and any thread may run any call.
- The same code runs inline on the main thread when a call is not sent to a thread.
- Loader threads will use the same pool through its internal RPC jobs (`runJob` with `rpc`); they are not part of this API yet.

## Non-goals

- Threading the JavaScript parser, code generation or the module graph.
- Shared references and function handles in the public API.
- Pre-empting a running call. `end()` only rejects queued calls and terminates after a deadline.

## Terms

| Term        | Meaning                                                                                                             |
| ----------- | ------------------------------------------------------------------------------------------------------------------- |
| pool        | A `WorkerPool` on the main thread. Owns the queue and up to `max` threads.                                          |
| thread      | One `worker_threads.Worker` running `WorkerChild.js`. The pool's record of it is a `PoolWorker`.                    |
| child       | The `WorkerChild` inside a thread. Loads modules and answers calls.                                                 |
| call        | One request with a module, method and arguments; settled by one response.                                           |
| job         | The protocol message carrying one call to a thread (`JobMessage`); the pool bookkeeping calls the same unit a call. |
| worker      | What `compiler.worker(workerPath, options)` returns: a module bound to the pool.                                    |
| inline path | Running the method on the main thread instead of a thread.                                                          |

## Files

| File              | Holds                                                                                  |
| ----------------- | -------------------------------------------------------------------------------------- |
| `WorkerPlugin.js` | Sets up the farm for `experiments.threads`; warns without `worker_threads`.            |
| `WorkerFarm.js`   | The compiler's farm: lazily creates the pool and one facade per module path.           |
| `WorkerPool.js`   | `WorkerPool`, the queue, scheduling, lifecycle and the inline path.                    |
| `Worker.js`       | `Worker`: the module-bound facade.                                                     |
| `WorkerChild.js`  | The thread entry. Never loaded on the main thread.                                     |
| `protocol.js`     | Message typedefs, `WORKER_DATA_KIND`, `WORKER_CONTEXT`, `encodeError` / `decodeError`. |

## Public API

```js
const worker = compiler.worker(require.resolve("./worker"));

await worker.run("minify", options);
await worker.run({ method: "minify", args: [options] });
```

| Member                                  | Behavior                                                                                                                                                  |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `compiler.worker(workerPath, options?)` | Absolute path or `file:` URL, required. Returns the facade; without `experiments.threads` or `worker_threads`, its calls run directly on the main thread. |
| `worker.run(method, ...args)`           | Quick call; keeps the existing main API shape and has no per-call options.                                                                                |
| `worker.run(task, options?)`            | Task call; `task` is `{ method, args }`; `options.transferList` explicitly transfers input ArrayBuffers.                                                  |

`options.numWorkers` asks for threads without `experiments.threads`, for work that ran on `jest-worker` before, such as minification:

```js
const worker = compiler.worker(require.resolve("./minify"), {
	numWorkers: os.availableParallelism() - 1
});

await worker.run({ method: "minify", args: [options] });
```

| `experiments.threads` | `numWorkers`   | Calls run on                                                      |
| --------------------- | -------------- | ----------------------------------------------------------------- |
| off                   | not set or `0` | the main thread, a plain call                                     |
| off                   | `n > 0`        | the shared pool, with up to `n` threads (capped at cores − 1)     |
| on                    | ignored        | the shared pool, with `threads.max` threads; `max: 0` runs inline |

Without `worker_threads`, every call runs on the main thread. A compiler can hold facades for both: with threads off, a facade made without `numWorkers` stays inline while one made with it runs on threads.

No `bind`, no `end`, no `warmup`, no `release`, no handles, no shared references: webpack owns the threads, so a plugin only runs calls. The pool's own `warmup()` and `release()` stay internal.

Coming from jest-worker: `numWorkers` and `threads.max` are its `numWorkers`. The facade has no `end()`: `compiler.close()` is what ends the pool.

`options.computeWorkerKey(method, ...args)`, as in jest-worker, keeps state a module holds between calls warm (a TypeScript program, a lint cache): calls that return the same key run on the thread that ran the first of them, waiting for it when it is busy, and a thread holding a key is not replaced for another module's calls. The binding ends when the thread exits; the next call with the key binds to whichever thread takes it. A call returning `null` or `undefined` goes to any thread. A facade made with `computeWorkerKey` is not shared with other callers of the module.

The remaining jest-worker options either have a counterpart here or are deliberately unsupported:

| jest-worker                                    | Here                                                                                                                                                                                                                                                |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `setupArgs`                                    | A module that loads is loaded once per thread and stays cached: keep setup in module scope, keyed by the options it needs.                                                                                                                          |
| `maxRetries`                                   | Pool and per-call option (default 3), then the main thread; a compute call's out-of-memory exit rejects instead, a call with a nonempty input `transferList` rejects on any exit, and every call rejects while the pool ends. Not a webpack option. |
| `idleMemoryLimit`                              | Available as `experiments.threads.idleMemoryLimit`; off by default. `0` retires after each call, values up to `1` are a per-thread share of total system memory and larger values are bytes.                                                        |
| `enableWorkerThreads: false` (child processes) | Threads only. Code that can crash natively belongs on the main thread.                                                                                                                                                                              |
| `resourceLimits`                               | Available as `experiments.threads.resourceLimits`; passed to each `Worker`. `forkOptions` has no counterpart.                                                                                                                                       |

New `options` fields reuse the `jest-worker` or `thread-loader` name for the same purpose; pool-wide settings stay in `experiments.threads`.

`compiler.worker` is a `Compiler` method:

- the farm is created once per `compiler.root`: when `experiments.threads` is on, or on the first `compiler.worker` call. It taps `compile`, `done`, `failed` and `watchClose` itself, so threads asked for with `numWorkers` follow the same lifecycle;
- child compilers return the root's facade;
- every threaded compiler of the process, `numWorkers` facades included, the compilers of a `MultiCompiler` included, shares one pool: cores are a process-wide budget, so a `MultiCompiler` that builds its configs at once still runs on at most `max` threads. The pool's `max` is the largest any of them asks for; it stays alive while any of them builds or watches, and ends when the last of them closes. Every compiler using the pool must request the same `resourceLimits` and `idleMemoryLimit`; a different value throws from `compiler.worker()`. A compiler with no memory options (`threads: true` or a `numWorkers` facade) requests no limits, so it cannot join a pool created with them;
- a compiler with `max: 0`, threads off without `numWorkers`, or no `worker_threads` keeps its own inline pool;
- `compiler.close()` sets a closed flag immediately and, if it is the pool's last compiler, ends the pool before `shutdown`; an existing facade can still run calls until the pool ends;
- the farm is created on first use, so a plugin calls `compiler.worker` the same way whether threads are on or off, as it calls `getCache` whether caching is on or off;
- after `compiler.close()` starts, a farm whose pool was never created throws; otherwise the same facade is returned, and its calls reject because the pool ended.

## Explicit ownership transfer

Plugins can surrender input buffers through the task form:

```js
const input = new Uint8Array(new ArrayBuffer(4096));
const worker = compiler.worker(require.resolve("./worker"), { numWorkers: 1 });
const output = await worker.run(
	{ method: "transform", args: [input] },
	{ transferList: [input.buffer] }
);
```

Worker methods surrender output buffers with an explicit top-level return wrapper:

```js
// worker.js
const { transfer } = require("webpack").worker;
exports.transform = (input) => {
	input[0]++;
	return transfer(input, [input.buffer]);
};
```

The caller receives the payload, not the wrapper. Sync and async methods use the same helper.
Nested wrappers are ordinary data, not transfer requests. The helper is experimental.

- Stop using each listed buffer and every view sharing it after submission or returning the helper result.
- The helper records intent; physical detachment happens when the thread posts the message, after any queue wait.
- Inline calls unwrap the result without detaching. They retain the pool's existing `strictClone` behavior.
- Only ordinary `ArrayBuffer` entries are accepted. Pass a view's `.buffer`, not the view itself.
- Resizable `ArrayBuffer` entries are accepted; transfer behavior follows the host runtime without additional compatibility handling.
- `SharedArrayBuffer`, `MessagePort`, duplicate entries and non-array lists are rejected, even inline.
- Lists are snapshotted before key calculation. The list snapshot is frozen; the payload is not copied or frozen.
- `run` rejects invalid options through its Promise. `transfer` throws for an invalid list.
- A transferred view surrenders its whole backing store, including bytes outside its visible range.
- A pooled Node Buffer can share untransferable storage. Node versions may clone or reject that storage; webpack adds no protective copy.
- Failed native transfers reject the call. They do not silently retry through cloning.
- Once dispatched, calls with nonempty input lists never retry or fall back inline after a worker crash.
- Calls with empty lists or only output transfers retain normal retry behavior. Output transfer does not promise exactly-once execution.

For an independent transferable Buffer, allocate with `Buffer.allocUnsafeSlow(size)` and initialize every byte.
Use `Buffer.from(view.buffer, view.byteOffset, view.byteLength)` if a plugin needs a Buffer view of a returned Uint8Array.
The generic pool does not restore Buffer types.

The public result protocol reserves the own `"webpack.worker.transfer"` property with version `1`.
The helper makes this marker non-enumerable, so cloning a nested wrapper drops its transfer intent.
Return types unwrap only the top-level wrapper; they do not model property loss during cloning of nested values.
After cloning, a nested wrapper's marker is absent even if its declared type still includes it.
The string key gives compatible webpack versions the same structural TypeScript type.
Webpack copies recognize the same data envelope; incompatible versions and accessor fields reject the job.
Plugins should use the helper instead of constructing the protocol directly.

### Built-in loader source transfer

Threaded loader jobs can copy the final Buffer in `LoaderResult.result[0]` into an exact, independent ArrayBuffer.
This automatic optimization requires absent or null trailing results and string-only dependency and cacheability-reason lists.
Results with source maps, metadata or other trailing values retain ordinary cloning of the complete result graph.
Getters in those objects can mutate source aliases during serialization, so separating the source would change the snapshot.
Preparation happens after the loader task resolves, immediately before posting its successful result.
Webpack transfers that owned copy and restores a Buffer view on the receiver without another payload copy.
The loader's original Buffer stays usable, including cached buffers and slices.

Strings and SharedArrayBuffer-backed sources retain ordinary cloning. Inline loader execution does not prepare a transfer.
Source maps, metadata, resource reads, emitted assets and loader RPC messages keep their existing transports.
Metadata aliases retain the original structured-clone snapshot and receiver copying behavior.
This trades the source's structured clone and receiver copy for one explicit copy; it is not zero-copy from the loader.

## Usage

A plugin writes the work as a plain CommonJS module and runs it through the compiler. The code is the same whether threads are on or off.

```js
// minify-worker.js: every export is one callable task
const { minify } = require("some-minifier");

module.exports.minify = async (code, options) =>
	(await minify(code, options)).code;
```

```js
// MinifyPlugin.js
class MinifyPlugin {
	apply(compiler) {
		const { RawSource } = compiler.webpack.sources;
		compiler.hooks.thisCompilation.tap("MinifyPlugin", (compilation) => {
			compilation.hooks.processAssets.tapPromise(
				{
					name: "MinifyPlugin",
					stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE
				},
				async (assets) => {
					// one facade per path; asking again returns the same one
					const worker = compiler.worker(require.resolve("./minify-worker"));
					const names = Object.keys(assets).filter((name) =>
						name.endsWith(".js")
					);
					await Promise.all(
						names.map(async (name) => {
							const code = await worker.run({
								method: "minify",
								args: [assets[name].source().toString(), { compress: true }]
							});
							compilation.updateAsset(name, new RawSource(code));
						})
					);
				}
			);
		});
	}
}

module.exports = MinifyPlugin;
```

What the plugin does not do:

- create or end a pool: the compiler owns it and `compiler.close()` ends it;
- check `experiments.threads`: off, `run` is a direct call on the main thread;
- keep the facade between builds: `compiler.worker` returns the same one.

Reuse:

- One pool serves every module bound through `compiler.worker`, and any thread runs any module's task.
- From `compile` to `done` (or `failed`) idle threads stay alive. Tasks of one build reuse the same threads, whatever the gap between them (for example loaders in `make`, a minimizer in `processAssets`).
- In watch mode, threads stay alive between rebuilds however long the gap: spawning a thread and loading its modules costs far more than a call.
- To keep memory in check, each watch build ends by terminating the idle threads that ran nothing since the previous build ended. A rebuild that minifies one changed asset keeps one thread, not all of them. When no thread ran anything (every result came from cache), all stay: that build says nothing about how many are needed.
- Outside watch mode, and once watching closes, idle threads retire after their idle timeout. Idle threads never keep the process alive.

## Worker module contract

A target module is CommonJS. Each export called through the pool has the shape `(...args) => result | Promise<result>`.
An export named `then` is an ordinary method; loading or preloading the module does not call it.

- `this.webpack` is the webpack that owns the pool. Use `this.webpack.sources`, not `require("webpack")`, which may find another copy or none. Arrow functions don't get `this`.
- Arguments and results cross by structured clone: no functions, no class prototypes, no symbols.
- Each thread caches the module with `require`. Module-level caches may exist, but a result must not depend on which calls ran before it.
- A failed load is not kept: the next call that needs the module loads it again, both on a thread and inline, the way `require` does.
- A call whose arguments cannot be cloned rejects with `WorkerJobCloneError` before its thread runs.
- Any call may run on any thread.
- Errors cross as `[constructorName, message, stack, fields?]`; the constructor name is rebuilt into a built-in `Error` subclass where possible, and `error.type` keeps the constructor name. Own enumerable fields are copied when they survive structured clone; a prototype `name` such as a `DOMException`'s `AbortError` is not preserved, matching jest-worker.
- An extra enumerable field whose getter throws is omitted; other readable fields are preserved.

## Protocol

Messages are arrays; the first element is a numeric tag, following jest-worker's compact shape.

| Tag | Direction     | Message      | Shape                                     |
| --- | ------------- | ------------ | ----------------------------------------- |
| `1` | main → thread | `job`        | `[1, id, module, method, args, rpc]`      |
| `2` | main → thread | `close`      | `[2]`                                     |
| `3` | main → thread | `preload`    | `[3, id, modules]`                        |
| `4` | main → thread | `rpc-result` | `[4, jobId, callId, ok, ...valueOrError]` |
| `0` | thread → main | `response`   | `[0, id, value]`                          |
| `1` | thread → main | error        | `[1, id, ...error]`                       |
| `2` | thread → main | `preloaded`  | `[2, id, ok, ...error?]`                  |
| `3` | thread → main | `rpc`        | `[3, jobId, callId, method, args]`        |
| `4` | thread → main | `rpc-sync`   | `[4, jobId, buffer, method, args]`        |
| `5` | thread → main | `mem-usage`  | `[5, usedMemory]`                         |

`callId` is `0` for a fire-and-forget RPC. `error` is `[constructorName, message, stack, fields?]`.

Tags `1`/`2` and `0`/`1` are the same numbers as jest-worker's call/end and success/error. The other tags are webpack-specific and occupy numbers jest-worker assigns to memory usage, call setup, setup errors and custom messages; do not port a jest message without checking its direction and meaning.

Ordering rules:

- The port delivers in order, so a `preload` posted before a `job` is seen first.
- When `idleMemoryLimit` is on, the child posts `mem-usage` before the response so the pool can recycle the thread after settling the call.
- The child requires modules on first use; a `job` does not wait for `preloaded`.
- A job whose response cannot be posted falls back to an error response carrying the clone failure.
- A loader job (`rpc: true`) may send `rpc` messages; the main thread answers with `rpc-result` with tag `4`.
- A loader job may also call `context.callMainSync(method, args)`, for APIs a caller reads synchronously. The thread sends `rpc-sync` with a `SharedArrayBuffer` and blocks in `Atomics.wait`, because its event loop cannot receive a message while it waits. The main thread runs the handler, writes the `v8.serialize`d `[ok, ...valueOrError]` after the buffer's 8-byte header (state, byte length) and calls `Atomics.notify`. An answer larger than the buffer (64 KiB at first) sets the state to "too large" with its size; the thread then sends `rpc-sync` with a buffer of that size and a `null` method, and the main thread writes the answer it kept. Every path writes an answer, so the thread never waits forever. A synchronous handler must not wait on another job of the pool, and does not count the call as blocked: the thread cannot run anything while it waits. Inline, `callMainSync` calls the handler directly and rejects one that answers with a promise.

## Scheduling

- A shared FIFO queue and one FIFO queue per thread with waiting bound calls. `_dispatch` runs after every enqueue, settle, preload completion and exit. A bound call waits in its thread's queue without blocking other threads.
- Calls receive increasing enqueue numbers. Dispatch compares the shared head with eligible thread-bound heads and takes the oldest. Binding is checked again at dispatch, so calls queued before their key first runs still use the same thread.
- A thread runs at most one plain call and up to the pool's `loaderParallelJobs` (20) loader jobs at once; blocked jobs do not count against either limit.
- Among idle threads, the pool takes the last from its idle list (LIFO) whose last call ran the same module, or that ran none. Next comes one whose run of another module's calls is under 8. If none can take the call and fewer than `max` threads live, it spawns one; a loader job spawns one only when that pays (next item), and otherwise packs into a running thread with loader capacity as at `max`.
- Loader jobs grow the pool only as far as they pay for it. The pool times every thread's first loader job, which includes starting the thread and loading the loaders (`warmup`), and smooths the later ones (`job`): each as the time since the later of its start and the thread's previous loader job settling, so a job queued behind others on a busy thread counts what it ran, not what it waited. Until 8 later jobs were timed (the first ones run before V8 optimized the loaders, several times slower), a thread is added when more than 55 loader jobs wait, and one more per 15 more: the entry module goes through the loaders first, so the rest arrive at once when it finishes, and a 50-module Babel build stays on one thread while 300 and more modules (webpack starts at most `parallelism`, 100, at once) get three. After that, with `n` live threads and `remaining = (waiting loader jobs) * job`, another thread spawns only when `remaining > warmup * n * (n + 2)`: when finishing the jobs sooner saves at least the `warmup` the thread burns. Twice the `warmup` kept a deep import tree, found a level at a time, on one thread for most of the build. `remaining` is at least the time the loader jobs have kept the threads busy, times the threads: webpack starts at most `parallelism` (100) modules at once, so a build that has been busy that long is expected to need about as much again, which adds a third thread late in a large build. A loader job queues behind a thread that is still running `warmup()` preloads instead of spawning another.
- At `max`, when only idle threads that ran 8 or more calls of another module remain, the pool terminates one, once any preload it is running has finished, and a fresh thread takes the call once it exits; loader jobs never pack into such a thread. Below `max`, a loader job also retires a worn idle thread when growth does not pay, so an unusable thread cannot leave the queue waiting indefinitely. V8 sizes a thread's heap limit from the work it has done, so a thread one module grew lets the next module's garbage pile up: Stylelint then terser on three shared threads peaked 26% above jest-worker's separate pools, and replacing the threads brought the peak back to jest-worker's. The count of 8 bounds how many threads start when two modules' calls interleave.
- When every call on a thread waits on the main thread, that thread takes the next queued job of any type before a new one spawns: it cannot make progress itself. A plain call taken this way avoids a deadlock when an RPC handler calls back into the pool, and runs beside the loader jobs once they resume.
- That rule assumes a thread whose jobs are not all waiting makes progress. So a loader job must not await work owned by another job on the same thread, and an RPC handler that calls `run()` must not depend on another loader job in flight: the pool cannot see such a wait, and every job on the thread would stall.
- At `max`, or below it when loader growth does not pay, a loader job goes to the thread with the fewest running loader jobs, up to its `parallelJobs`. It cannot pass an older bound call waiting for that thread.
- A queued unbound plain call keeps the shared queue's head: when every thread is busy, later loader jobs wait even if a thread still has loader capacity. This head-of-line blocking preserves shared call order; only thread-bound waits allow unrelated work to pass.
- When a call settles, its thread goes idle and dispatch continues.
- On exit, the thread is removed and the next queued call spawns a replacement. A thread that exits (out of memory, `process.exit`) must not crash the process, so its in-flight calls go back to the end of the queue, up to `maxRetries` times each (default 3). The policy travels with each call (`runJob` options, else the pool's), so a plugin can ask for its own count. It is not a webpack option: the default suits a build, and a plugin knows better than a config what its calls can afford. After the retries, an exit runs the call inline on the main thread; the exception is an out-of-memory exit of a compute call, which rejects instead, since a compute allocation must not be retried on the main thread. A loader runs on the main thread anyway, so its worker heap limit must not fail its module and poison the persistent cache; it falls back even on an out-of-memory exit. The pool calls the fallen-back call's `onFallback` with `Worker <id> exited with code <code> during <method>`; a `compiler.worker()` call passes one that logs it as an infrastructure error, while a loader call passes none, so the default no-op runs and its fallback is silent. A main-thread call that settles after its thread exited leaves the retried call's `blocked` count alone. While the pool ends, the call rejects with that error instead. A call that throws is not retried: it settled. A native crash (a segfault) is a signal to the whole process, so no thread contains it; code that can crash that way belongs on the main thread.
- A synchronous `postMessage` failure rejects that call; the thread stays usable.

### Queue differences from jest-worker

The reference is [jest-worker's Farm](https://github.com/jestjs/jest/blob/aa88f7cf0bfc7a3a2efbfcab97914886b22d4454/packages/jest-worker/src/Farm.ts) and [FifoQueue](https://github.com/jestjs/jest/blob/aa88f7cf0bfc7a3a2efbfcab97914886b22d4454/packages/jest-worker/src/FifoQueue.ts), version 30.5.1. Both separate shared tasks from tasks bound to a worker. The differences below apply to scheduling; existing webpack lifecycle and retry policies stay in place.

| Area              | jest-worker                                                                                | webpack                                                                                                            | Reason and cost                                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Queue storage     | Linked queues; each bound entry refers to the preceding shared task.                       | Existing `ArrayQueue`; calls carry a numeric enqueue order.                                                        | Reuses webpack's queue and avoids retaining preceding task objects.                                                                     |
| Dispatch order    | Each available logical worker chooses between its own head and the shared head.            | Each dispatch chooses the oldest eligible bound head or the shared head.                                           | Preserves ordering across webpack's task types; scans waiting thread queues, not every queued call.                                     |
| Binding time      | Looks up the key when submitting a task.                                                   | Checks the binding again before dispatch.                                                                          | Calls submitted before the first binding still stay on one thread.                                                                      |
| Worker selection  | Fixed logical workers, selected in rotation or index order.                                | Lazy threads with module affinity, idle-thread preference and recycling.                                           | Keeps webpack's shared pool and warm module caches.                                                                                     |
| Key scope         | A key belongs to one Farm.                                                                 | A key belongs to one module in the shared pool.                                                                    | Different modules can reuse the same key string.                                                                                        |
| Busy workers      | One task holds a worker lock until completion.                                             | Loader jobs can overlap; a thread whose calls all await RPC can take another call.                                 | Retains loader concurrency and prevents RPC reentry deadlocks; bound calls still wait unless the thread is idle or all calls await RPC. |
| Exit and retry    | Restarts a logical worker, retaining its key and queue; retries its current request first. | Clears the binding, merges waiting calls back by their original order, and appends retries with new order numbers. | Preserves webpack's retry-to-tail policy. Waiting successors may precede a retry; merging currently sorts the waiting calls on exit.    |
| Later loader jobs | No webpack loader-capacity rule.                                                           | A later loader cannot pass a shared plain head or an older bound head on its chosen thread.                        | Preserves existing plain/loader ordering while removing cross-thread blocking by a bound key.                                           |

For example, with two threads, a running `A1` and queued `A2` sharing key `a` do not delay `B1` with key `b`. `A2` still waits for `A1` on the same thread. Closing rejects both shared and thread-bound queues; queue statistics count both.

## Lifecycle

- Spawn lazily from dispatch or `warmup`.
- With `experiments.threads` and a rule that sets `threads: true`, `LoaderThreadsPlugin` warms one thread when the compilation's first module builds (the entry, on a cold build) and none lives: it preloads `LoaderThreadsPlugin.js` (the thread side of loader jobs), then each loader the rules name (up to 8, rules with `threads: false` skipped) once webpack's loader resolver (`resolveLoader`) finds it, so the thread starts while the main thread works through the entries. A build whose modules all come from the persistent cache builds none and starts no thread (600 JSX + 400 SCSS, warm: 350 ms less CPU and 40 MB less memory than warming at `compile`).
- Threads start with an 8MB young generation (`resourceLimits.maxYoungGenerationSizeMb`) instead of the main thread's 32MB, unless `--max-semi-space-size` is set in `execArgv` or `NODE_OPTIONS`: the young generation was half of what a thread running Babel held, and 1000 Babel modules on three threads peaked at 410MB instead of 480MB, with neither them nor ESLint, Stylelint and Terser on the shared threads running slower.
- A thread turns on Node's on-disk compile cache (`module.enableCompileCache()`, Node 22.1+) unless `NODE_COMPILE_CACHE` or `NODE_DISABLE_COMPILE_CACHE` is set, and flushes it after its first preload and its first job, so later threads and builds skip compiling the loaders' code again. It trades memory for speed.
- While `setKeepAlive(true)` is on, idle threads start no idle timer; `setKeepAlive(false)` starts the timers again. `WorkerPlugin` turns it on at `compile`, off at `done` and `failed` outside watch mode, and off at `watchClose`.
- `markUnused()` starts a round; `releaseUnused()` retires idle threads that ran no call in it, unless none ran one. `WorkerPlugin` calls `releaseUnused()` then `markUnused()` when the last build of a round ends: with a shared pool, an earlier compiler's build end would retire threads a sibling used before it.
- An idle thread is released with `unref()` at once, so an idle pool never keeps the process alive, and starts an `idleTimeout` timer (itself released with `unref()`). A pending preload keeps the thread referenced and delays that timer.
- When it fires and the thread is still idle, the thread is terminated.
- Posting a call clears the timer and `ref()`s the thread.
- `release()` terminates idle threads and resolves after their threads exited; a busy thread or one with a pending preload is retired once it settles.
- `end()` closes a thread only when it has no calls and no preloads; a pending preload finishes or is rejected by the deadline.
- `end()` is idempotent:
  - sets the ending flag and rejects queued calls;
  - `ref()`s every thread and closes idle ones;
  - waits for in-flight calls, with a 1 second deadline after which the remaining threads are terminated;
  - resolves when every thread exited; in-flight calls reject through the normal exit path.
- `end()` resolves after every thread exited. Inline calls cannot be terminated, so an inline task that never settles also delays `end()`.
- `compiler.close()` ends the pool. Consumers never call `end()`.

## Inline path

A call runs inline when `max === 0`, or when a pool is used on a runtime without `worker_threads`.

Inline requires the module on the main thread, caches it, and calls the method. With `strictClone`, arguments and results go through `structuredClone`, or the basic `v8.Serializer` and `v8.deserialize` on older Node versions. Both preserve buffers shared by multiple views; on older Node versions a value holding a `SharedArrayBuffer` falls back to `v8.serialize`, which copies its views' bytes instead of sharing the memory. The inline path does not transfer ownership or support `MessagePort`. With threads on, the compiler passes `strictClone: true`, so inline calls (`max: 0`) reject values the thread path cannot clone. With threads off or without `worker_threads`, it passes `strictClone: false`: a call is a plain call, with no clone and no extra cost.

## Configuration

```js
module.exports = {
	experiments: {
		threads: {
			max: 4
		}
	}
};
```

| Value             | Effect                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------- |
| `false` (default) | Every call runs directly on the main thread.                                             |
| `true`            | `{ max: cores - 1 }`.                                                                    |
| `max: n`          | `min(floor(n), cores - 1)`; `0` runs every call inline.                                  |
| `resourceLimits`  | V8 resource limits passed to each worker; unset keeps the 8 MB young-generation default. |
| `idleMemoryLimit` | After a call, retire a worker whose heap exceeds this limit; default off.                |

`resourceLimits` maps to Node's `Worker` option; it limits each worker's V8 heap but not native or external memory. It needs Node.js 12.16+ (13.7+ on Node 13); older runtimes ignore it and warn. Setting it replaces the 8 MB young generation described under [Lifecycle](#lifecycle); unset, threads keep that default unless `--max-semi-space-size` is set. A parent-process V8 heap flag such as `--max-old-space-size` can override `maxOldGenerationSizeMb` for every worker thread; start the build without it when the limit must hold. `idleMemoryLimit` is checked after a call from the heap bytes the child reports, so it cannot prevent a single allocation from exceeding the process budget; combine it with `resourceLimits` when that matters. A worker killed by `resourceLimits` is retried as usual; a compute call then rejects instead of running inline, while a loader call runs inline on the main thread, where this worker heap limit does not apply. `idleMemoryLimit` values up to `1` are a per-thread share of total system memory and larger values are bytes. `0` retires after each call once no other call is in flight on that thread. Retiring a keyed worker clears its key bindings, so the next call with that key binds to whichever idle thread takes it and loses the module state. Both options are ignored by the inline path, including `max: 0`.

`cores` is `os.availableParallelism()` when available (Node 18.14+), else `os.cpus().length`, and `1` when `os.cpus()` returns nothing; the result is clamped to at least 0. This is how minimizer-webpack-plugin counts its `parallel` workers, so `max` never exceeds the cores either. Plain calls keep an idle thread for 30 seconds; RPC jobs use the pool's `loaderPoolTimeout` (500 ms). When `worker_threads` is unavailable, the compiler emits a warning on each compilation and `compiler.worker()` calls run directly on the main thread.

## First consumer

`minimizer-webpack-plugin` today builds a `jest-worker` pool per compilation. With the pool it binds `dist/minify.js` once per compiler, calls `run({ method: "minify", args: [options] })` or `run({ method: "transform", args: [serialized] })`, and warms up only the threads its asset count needs. That change lands in the plugin's repository; webpack only exposes `compiler.worker`.

Source maps were measured and rejected for the farm: shipping an asset's `Source` tree to a thread costs more on the main thread than composing its map in place. Work fits the pool when its compute per byte of input is high.
