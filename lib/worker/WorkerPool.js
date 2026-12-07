/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

const os = require("os");
const v8 = require("v8");
const WorkerJobCloneError = require("../errors/WorkerJobCloneError");
const ArrayQueue = require("../util/ArrayQueue");
const {
	CHILD_MESSAGE_CALL,
	CHILD_MESSAGE_END,
	CHILD_MESSAGE_PRELOAD,
	CHILD_MESSAGE_RPC_RESULT,
	PARENT_MESSAGE_CLIENT_ERROR,
	PARENT_MESSAGE_MEM_USAGE,
	PARENT_MESSAGE_OK,
	PARENT_MESSAGE_PRELOADED,
	PARENT_MESSAGE_RPC,
	PARENT_MESSAGE_RPC_SYNC,
	SYNC_HEADER_BYTES,
	SYNC_LENGTH,
	SYNC_READY,
	SYNC_STATE,
	SYNC_TOO_LARGE,
	WORKER_CONTEXT,
	WORKER_DATA_KIND,
	decodeError,
	encodeError,
	toError
} = require("./protocol");
const { readTransferResult, snapshotTransferList } = require("./transfer");

/** @import WorkerThreads, { ResourceLimits, Worker as WorkerThread } from "worker_threads" */
/** @import { JobMessage, PreloadMessage, ResponseMessage, RpcMessage, RpcSyncMessage, WorkerData, CloneableValue, WorkerExports, WorkerToMainMessage } from "./protocol.js" */

/**
 * `worker_threads` needs `--experimental-worker` on Node 10; the flag was removed in Node 11.7.
 * @type {WorkerThreads | undefined}
 */
let workerThreads;
try {
	// eslint-disable-next-line n/no-unsupported-features/node-builtins
	workerThreads = require("worker_threads");
} catch (_err) {
	workerThreads = undefined;
}

/**
 * A handler a worker calls on the main thread while a job runs.
 * @typedef {(method: string, args: CloneableValue[]) => CloneableValue | Promise<CloneableValue>} RpcHandler
 */

/**
 * @typedef {object} WorkerPoolOptions
 * @property {number} max upper bound of threads; `0` runs every call inline
 * @property {number} idleTimeout milliseconds an idle thread survives after a plain call
 * @property {number} loaderPoolTimeout milliseconds an idle thread survives after a loader job
 * @property {number} loaderParallelJobs jobs a thread may run at once for loader work
 * @property {boolean} strictClone clone arguments and results on the inline path
 * @property {number} maxRetries default times a call whose thread exits is sent to another thread before it runs inline
 * @property {(error: Error) => void} onFallback default for being told when a call runs inline after its retries
 * @property {ResourceLimits | undefined} resourceLimits V8 resource limits for each thread; undefined keeps the Node default
 * @property {number | undefined} idleMemoryLimit bytes after a call above which an idle thread is retired; `0` retires after every call, undefined disables
 */

/**
 * A call waiting for, or in flight on, a thread.
 * @typedef {object} PendingCall
 * @property {number} id echoed by the response
 * @property {number} order position among queued calls, renewed on retry
 * @property {string} module absolute path of the module
 * @property {string} method name of the export to call
 * @property {CloneableValue[]} args arguments after the module
 * @property {readonly ArrayBuffer[] | undefined} transferList the input buffers, until sent
 * @property {boolean} canRetry whether a dispatched call may run again
 * @property {"call" | "loader"} type whether the child passes an RPC context
 * @property {number} parallelJobs calls allowed beside this one on one thread
 * @property {number} blocked awaited main-thread calls of the job still running
 * @property {RpcHandler | undefined} rpc handler for the job's main-thread calls
 * @property {(value: CloneableValue) => void} resolve settles the caller
 * @property {(error: Error) => void} reject settles the caller
 * @property {number} retries times the call was sent again after its thread exited
 * @property {number} maxRetries times it may be sent again before it runs inline
 * @property {(error: Error) => void} onFallback told when it runs inline after its retries
 * @property {string | undefined} key calls with the same key of the same module run on one thread
 * @property {number} sentAt when the call last went to a thread, for the pool's loader timings
 * @property {boolean} firstOnThread whether it was the first loader job of its thread, which pays the thread's warm-up
 * @property {string[] | undefined} affinity modules the call loads on its thread, which prefers threads that loaded them
 */

/**
 * @typedef {object} WorkerCallQueue
 * @property {PendingCall} pending the first call waiting for this thread
 * @property {ArrayQueue<PendingCall>} queue the remaining calls in order
 */

/**
 * @typedef {object} RunJobOptions
 * @property {readonly ArrayBuffer[]=} transferList the input buffers the caller surrenders
 * @property {RpcHandler=} rpc handler for a loader job's main-thread calls
 * @property {number=} parallelJobs calls allowed beside this job on one thread
 * @property {number=} maxRetries times the call is sent to another thread when its thread exits, before it runs inline; defaults to the pool's
 * @property {((error: Error) => void)=} onFallback told when the call runs inline after its retries; defaults to the pool's
 * @property {string[]=} affinity modules the job loads on its thread (a loader chain): threads that already loaded them are preferred, so Babel or Sass load on fewer threads
 * @property {string=} key calls of the module with this key run on the thread that ran the first of them, while it lives, so state the module keeps (a TypeScript program) stays warm; they wait for it when it is busy
 */

/**
 * A preload waiting for its acknowledgement.
 * @typedef {object} PendingPreload
 * @property {(error?: Error) => void} resolve settles the caller
 */

/**
 * The pool's record of one thread.
 * @typedef {object} PoolWorker
 * @property {number} id id given in `workerData`
 * @property {WorkerThread} thread Node's thread handle
 * @property {"idle" | "busy" | "exiting" | "exited"} state current state
 * @property {Map<number, PendingCall>} calls calls in flight by id
 * @property {"call" | "loader" | undefined} lastJobType kind of the last job
 * @property {string | undefined} module module of the last job
 * @property {number} moduleCalls jobs in a row the thread ran for `module`
 * @property {Map<number, PendingPreload>} preloads pending preloads by id
 * @property {NodeJS.Timeout | undefined} idleTimer runs while the worker is idle
 * @property {Error | undefined} error what the thread threw before exiting
 * @property {boolean} releaseWhenIdle retire the worker once its calls settle
 * @property {boolean} closeWhenIdle close the worker once its calls settle
 * @property {(() => void)[]} exitWaiters resolved when the thread exits
 * @property {Buffer | undefined} syncPending a synchronous answer too large for the thread's buffer, kept until it asks again
 * @property {boolean} used whether the thread ran a call since the last `markUnused()`
 * @property {Set<string>} keys the call keys bound to this thread
 * @property {number} loaderJobs loader jobs sent to this thread
 * @property {number} lastSettledAt when its last loader job settled
 * @property {Set<string>} loaded modules preloaded or named by the affinity of a call sent to this thread
 * @property {number} spawnedAt when the thread started
 * @property {number | undefined} readyAt when its first preload finished, if it had one
 * @property {number | undefined} usedMemory heap bytes reported after the last call, when idle-memory recycling is enabled
 */

/**
 * @typedef {object} PoolStats
 * @property {number} workers live threads
 * @property {number} idle threads with nothing in flight
 * @property {number} queued calls waiting for a thread
 * @property {number} running calls in flight, remote and inline
 * @property {number} completed calls settled since the pool was created
 * @property {number} spawned threads started since the pool was created
 * @property {number} crashed threads that exited with a call in flight
 */

/**
 * Before any loader job finished, so there are no timings yet, the second
 * thread starts when more than this many loader jobs wait, and each later one
 * when `EARLY_JOBS_STEP` more do. A Babel job takes 10-40 ms and a thread
 * 400-500 ms to start and load the loaders; a 50-module build stays on one
 * thread, while 300 and more modules (webpack starts at most `parallelism`,
 * 100, at once) get three right away.
 */
const EARLY_JOBS = 55;
const EARLY_JOBS_STEP = 15;

/**
 * Later loader jobs timed before the pool trusts their average: the first ones
 * on a thread run before V8 optimized the loaders and take several times
 * longer, which would start threads a small build does not need.
 */
const TRUSTED_JOB_TIMINGS = 8;

/**
 * Smoothing of the pool's loader timings: the weight of the newest one.
 */
const TIMING_WEIGHT = 0.2;

/**
 * @param {number | undefined} average the running average
 * @param {number} value the newest timing
 * @returns {number} the new average
 */
const smooth = (average, value) =>
	average === undefined
		? value
		: average * (1 - TIMING_WEIGHT) + value * TIMING_WEIGHT;

/** @type {Required<WorkerPoolOptions>} */
const DEFAULT_OPTIONS = {
	max: 0,
	idleTimeout: 30000,
	loaderPoolTimeout: 500,
	loaderParallelJobs: 20,
	strictClone: false,
	maxRetries: 3,
	onFallback: () => {},
	resourceLimits: undefined,
	idleMemoryLimit: undefined
};

/**
 * Resolves the jest-worker-compatible idle memory limit: `0` means always,
 * values up to and including `1` are a share of the total system memory,
 * larger values are bytes.
 * @param {number | undefined} value the configured value
 * @returns {number | undefined} bytes, or undefined when disabled
 */
const resolveIdleMemoryLimit = (value) => {
	if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
		return undefined;
	}
	if (value === 0) return 0;
	return Math.floor(value <= 1 ? os.totalmem() * value : value);
};

/**
 * Copies a value the way `postMessage` would, so the inline path fails on the same values the remote path does.
 * @template T
 * @param {T} value the value
 * @returns {T} its copy
 */
const cloneValue = (value) => {
	// eslint-disable-next-line n/no-unsupported-features/node-builtins -- Node before 17 uses the V8 fallback.
	if (typeof structuredClone === "function") return structuredClone(value);
	// The default V8 serializer copies each view separately from its buffer.
	// `_getSharedArrayBufferId` is the hook V8 calls on meeting a SharedArrayBuffer.
	const serializer =
		/** @type {import("v8").Serializer & { _getSharedArrayBufferId: (buffer: SharedArrayBuffer) => number }} */ (
			new v8.Serializer()
		);
	let refusedSharedBuffer = false;
	serializer._getSharedArrayBufferId = () => {
		refusedSharedBuffer = true;
		throw new Error("A SharedArrayBuffer cannot be restored");
	};
	serializer.writeHeader();
	try {
		serializer.writeValue(value);
	} catch (err) {
		// No Deserializer restores a SharedArrayBuffer; the default serializer
		// copies the views' bytes, as before. Any other error, a getter's too, stays.
		if (!refusedSharedBuffer) throw err;
		return v8.deserialize(v8.serialize(value));
	}
	return v8.deserialize(serializer.releaseBuffer());
};

/**
 * Terminates a thread on both the callback and Promise forms of `terminate`.
 * @param {WorkerThread} thread the thread
 * @returns {Promise<void>} settled when the thread was asked to stop
 */
const terminateThread = (thread) =>
	new Promise((resolve) => {
		try {
			// No callback: it is deprecated (DEP0132); Node before 12.5 returns
			// nothing, and its `exit` event settles instead.
			const result = thread.terminate();
			if (result && typeof result.then === "function") {
				result.then(
					() => resolve(),
					() => resolve()
				);
			} else {
				thread.once("exit", () => resolve());
			}
		} catch (_err) {
			resolve();
		}
	});

/**
 * Whether a failed `postMessage` means the value cannot be structured-cloned.
 * Node throws a `DataCloneError`; Deno and Bun throw their own error type and
 * only the message says why.
 * @param {ThrownValue} error what `postMessage` threw
 * @returns {boolean} whether the value could not be cloned
 */
const isCloneError = (error) => {
	if (typeof error !== "object" || error === null) return false;
	if ("name" in error && error.name === "DataCloneError") return true;
	return (
		"message" in error &&
		typeof error.message === "string" &&
		/(?:can ?not|could not) be cloned/i.test(error.message)
	);
};

/**
 * @returns {Error} the error a call rejects with once the pool is ending
 */
const createEndingError = () => new Error("The worker pool is ending");

/**
 * WHY: V8 sizes a thread's heap limit from the work it has done, so a thread
 * one module grew lets the next module's garbage pile up longer than in a
 * fresh thread: Stylelint then a JavaScript minifier on shared threads peaked 26% above
 * jest-worker's separate pools. At `max`, a thread that ran this many calls of
 * one module is replaced for a call of another; fewer calls grew little heap,
 * and the count bounds the new threads when two modules' calls interleave.
 */
const RECYCLE_AFTER_CALLS = 8;

/**
 * WHY: loading Babel or Sass on a thread costs about as much as a hundred of
 * their jobs, so at `max` a loader job goes to a thread that would load its
 * loaders first only when that thread runs this many fewer jobs.
 */
const AFFINITY_SLACK = 10;

/**
 * WHY: V8 gives each thread the main thread's 32MB young generation, half of
 * what a thread running Babel holds (87MB). With 8MB, 1000 Babel modules on
 * three threads peaked at 410MB instead of 480MB, and neither they nor
 * ESLint, Stylelint and Terser on the shared threads ran slower.
 */
const THREAD_YOUNG_GENERATION_MB = 8;

/** Whether the user sized the young generation (`--max-semi-space-size`), which threads then keep */
const YOUNG_GENERATION_TUNED = [
	...process.execArgv,
	...(process.env.NODE_OPTIONS || "").split(/\s+/)
].some((arg) => arg.startsWith("--max-semi-space-size"));

/**
 * @param {PoolWorker} worker the thread
 * @param {PendingCall} call the call
 * @returns {number} modules of the call's affinity the thread has not loaded
 */
const countMissing = (worker, call) => {
	if (call.affinity === undefined) return 0;
	let missing = 0;
	for (const module of call.affinity) {
		if (!worker.loaded.has(module)) missing++;
	}
	return missing;
};

/**
 * Whether a worker exited because V8 hit the heap limit imposed by
 * `resourceLimits`; Node exposes this as an error code and message.
 * @param {Error | undefined} error the error that ended the thread
 * @returns {boolean} whether it was an out-of-memory exit
 */
const isOutOfMemory = (error) => {
	if (error === undefined) return false;
	if (
		/** @type {{ code?: string }} */ (error).code === "ERR_WORKER_OUT_OF_MEMORY"
	) {
		return true;
	}
	return /JavaScript heap out of memory|JS heap out of memory|reaching memory limit/i.test(
		error.message
	);
};

/**
 * @param {PoolWorker} worker an idle thread
 * @param {PendingCall} call the call it would take
 * @returns {boolean} whether it ran `RECYCLE_AFTER_CALLS` calls of another module in a row
 */
const isWorn = (worker, call) =>
	// a thread holding keyed state is kept for its key's calls
	worker.keys.size === 0 &&
	worker.module !== undefined &&
	worker.module !== call.module &&
	worker.moduleCalls >= RECYCLE_AFTER_CALLS;

/**
 * A pool of threads that runs CommonJS module methods. A thread runs one plain call at a time and may run several loader jobs; without `worker_threads`, or with `max: 0`, every call runs inline.
 */
class WorkerPool {
	/**
	 * @param {Partial<WorkerPoolOptions>=} options options
	 */
	constructor(options) {
		const merged = { ...DEFAULT_OPTIONS, ...options };
		/**
		 * @param {number} value the value
		 * @param {number} fallback the default
		 * @returns {number} a finite value
		 */
		const number = (value, fallback) =>
			typeof value === "number" && Number.isFinite(value) ? value : fallback;
		/** @type {Required<WorkerPoolOptions>} */
		this.options = {
			max: Math.max(Math.floor(number(merged.max, DEFAULT_OPTIONS.max)), 0),
			idleTimeout: number(merged.idleTimeout, DEFAULT_OPTIONS.idleTimeout),
			loaderPoolTimeout: number(
				merged.loaderPoolTimeout,
				DEFAULT_OPTIONS.loaderPoolTimeout
			),
			loaderParallelJobs: Math.max(
				Math.floor(
					number(merged.loaderParallelJobs, DEFAULT_OPTIONS.loaderParallelJobs)
				),
				1
			),
			strictClone: merged.strictClone,
			maxRetries: Math.max(
				Math.floor(number(merged.maxRetries, DEFAULT_OPTIONS.maxRetries)),
				0
			),
			onFallback:
				typeof merged.onFallback === "function"
					? merged.onFallback
					: DEFAULT_OPTIONS.onFallback,
			resourceLimits:
				merged.resourceLimits === undefined
					? undefined
					: { ...merged.resourceLimits },
			idleMemoryLimit: resolveIdleMemoryLimit(merged.idleMemoryLimit)
		};
		/** @type {Set<PoolWorker>} */
		this._workers = new Set();
		/** @type {Map<string, PoolWorker>} */
		this._keys = new Map();
		/** @type {PoolWorker[]} */
		this._idleWorkers = [];
		/** @type {ArrayQueue<PendingCall>} */
		this._queue = new ArrayQueue();
		/** @type {PendingCall | undefined} */
		this._pending = undefined;
		/** @type {Map<PoolWorker, WorkerCallQueue>} */
		this._workerQueues = new Map();
		/** @type {number} */
		this._nextQueueOrder = 0;
		/** @type {Map<string, Promise<{ exports: WorkerExports }>>} */
		this._inlineModules = new Map();
		/** @type {number} */
		this._inlineRunning = 0;
		/** @type {number} */
		this._nextWorkerId = 1;
		/** @type {number} */
		this._nextCallId = 1;
		/** @type {number} */
		this._nextPreloadId = 1;
		/** @type {Promise<void> | undefined} */
		this._ending = undefined;
		/** @type {(() => void) | undefined} */
		this._resolveEnding = undefined;
		/** @type {NodeJS.Timeout | undefined} */
		this._endingTimer = undefined;
		/** @type {number} */
		this._completed = 0;
		/** @type {number} */
		this._spawned = 0;
		/** @type {number} */
		this._crashed = 0;
		/** @type {boolean} */
		this._keepAlive = false;
		/** @type {number} */
		this._loaderOutstanding = 0;
		/** @type {number} */
		this._loaderBusySince = 0;

		/**
		 * Milliseconds a thread's first loader job takes, which includes
		 * starting the thread and loading the loaders, and a later one takes.
		 * They decide whether another thread pays for itself.
		 * @type {{ warmup: number | undefined, job: number | undefined, jobs: number }}
		 */
		this._loaderTimings = { warmup: undefined, job: undefined, jobs: 0 };
	}

	/**
	 * Resolves the jest-worker-compatible idle memory limit.
	 * @param {number | undefined} value configured value
	 * @returns {number | undefined} bytes, or undefined when disabled
	 */
	static resolveIdleMemoryLimit(value) {
		return resolveIdleMemoryLimit(value);
	}

	/**
	 * @param {string=} version Node.js version, current by default
	 * @returns {boolean} whether Worker accepts resourceLimits
	 */
	static supportsResourceLimits(version = process.versions.node) {
		const [major, minor] = version.split(".").map(Number);
		return (
			major > 13 ||
			(major === 13 && minor >= 7) ||
			(major === 12 && minor >= 16)
		);
	}

	/**
	 * @returns {boolean} whether this Node can spawn threads at all
	 */
	static isThreadingAvailable() {
		return (
			workerThreads !== undefined && typeof workerThreads.Worker === "function"
		);
	}

	/**
	 * Runs one method of one module, on a thread when possible.
	 * @param {string} module absolute path of the module
	 * @param {string} method name of the export to call
	 * @param {CloneableValue[]=} args arguments after the module
	 * @returns {Promise<CloneableValue>} what the method returned
	 */
	run(module, method, args = []) {
		return this.runJob(module, method, args);
	}

	/**
	 * Runs one method of one module and, for loader jobs, routes the worker's main-thread calls through `options.rpc`.
	 * @param {string} module absolute path of the module
	 * @param {string} method name of the export to call
	 * @param {CloneableValue[]=} args arguments after the module
	 * @param {RunJobOptions=} options job options
	 * @returns {Promise<CloneableValue>} what the method returned
	 */
	runJob(module, method, args, options) {
		if (args === undefined) args = [];
		/** @type {readonly ArrayBuffer[] | undefined} */
		let transferList;
		try {
			const requested =
				options === undefined ? undefined : options.transferList;
			if (requested !== undefined) {
				transferList = snapshotTransferList(requested);
			}
		} catch (error) {
			return Promise.reject(error);
		}
		const rpc = options === undefined ? undefined : options.rpc;
		const requestedParallelJobs =
			options === undefined ? undefined : options.parallelJobs;
		const parallelJobs =
			requestedParallelJobs !== undefined &&
			Number.isFinite(requestedParallelJobs)
				? Math.max(Math.floor(requestedParallelJobs), 1)
				: rpc === undefined
					? 1
					: this.options.loaderParallelJobs;
		if (this._ending !== undefined) return Promise.reject(createEndingError());
		if (this.options.max === 0 || !WorkerPool.isThreadingAvailable()) {
			return this._runInline(module, method, args, rpc);
		}
		const requestedRetries =
			options === undefined ? undefined : options.maxRetries;
		const maxRetries =
			requestedRetries !== undefined && Number.isFinite(requestedRetries)
				? Math.max(Math.floor(requestedRetries), 0)
				: this.options.maxRetries;
		const onFallback =
			options !== undefined && typeof options.onFallback === "function"
				? options.onFallback
				: this.options.onFallback;
		const key =
			options !== undefined && typeof options.key === "string"
				? `${module}\0${options.key}`
				: undefined;
		return new Promise((resolve, reject) => {
			const type = rpc === undefined ? "call" : "loader";
			if (type === "loader" && this._loaderOutstanding++ === 0) {
				this._loaderBusySince = Date.now();
			}
			/** @type {PendingCall} */
			const call = {
				id: this._nextCallId++,
				order: this._nextQueueOrder++,
				module,
				method,
				args,
				transferList,
				canRetry: transferList === undefined || transferList.length === 0,
				type,
				parallelJobs,
				blocked: 0,
				rpc,
				resolve:
					type === "loader"
						? (value) => {
								this._loaderOutstanding--;
								resolve(value);
							}
						: resolve,
				reject:
					type === "loader"
						? (error) => {
								this._loaderOutstanding--;
								reject(error);
							}
						: reject,
				retries: 0,
				maxRetries,
				onFallback,
				key,
				sentAt: 0,
				firstOnThread: false,
				affinity:
					options !== undefined &&
					Array.isArray(options.affinity) &&
					options.affinity.length > 0
						? options.affinity
						: undefined
			};
			this._queue.enqueue(call);
			this._dispatch();
		});
	}

	/**
	 * Spawns up to `workers` threads and preloads the modules in each.
	 * @param {string[]} modules absolute paths
	 * @param {number=} workers number of threads to reach; defaults to `max`
	 * @returns {Promise<void>} settled when every targeted thread loaded the modules
	 */
	warmup(modules, workers) {
		if (this._ending !== undefined) {
			return Promise.reject(createEndingError());
		}
		if (this.options.max === 0 || !WorkerPool.isThreadingAvailable()) {
			return Promise.resolve();
		}
		const requested = workers === undefined ? this.options.max : workers;
		const target = Number.isFinite(requested)
			? Math.min(Math.max(Math.floor(requested), 0), this.options.max)
			: this.options.max;
		if (target === 0) return Promise.resolve();
		/** @type {Promise<void>[]} */
		const preloads = [];
		let usable = 0;
		for (const worker of this._workers) {
			if (worker.state === "exiting" || worker.state === "exited") continue;
			usable++;
			preloads.push(this._preload(worker, modules));
		}
		/** @type {PoolWorker[]} */
		const spawned = [];
		while (usable < target) {
			try {
				const worker = this._spawn();
				usable++;
				spawned.push(worker);
				preloads.push(this._preload(worker, modules));
			} catch (error) {
				for (const preload of preloads) preload.catch(() => {});
				return Promise.all(
					spawned.map((worker) => this._terminate(worker))
				).then(() => {
					throw toError(error);
				});
			}
		}
		return Promise.all(preloads).then(() => {});
	}

	/**
	 * Whether `end()` was called; an ending pool takes no new work.
	 * @returns {boolean} whether the pool is ending
	 */
	get ending() {
		return this._ending !== undefined;
	}

	/**
	 * Keeps idle threads alive while on, so the next task of any module reuses them; turning it off restarts their idle timers.
	 * @param {boolean} keepAlive whether idle threads stay alive
	 * @returns {void}
	 */
	setKeepAlive(keepAlive) {
		if (this._keepAlive === keepAlive) return;
		this._keepAlive = keepAlive;
		for (const worker of this._idleWorkers) {
			if (keepAlive) {
				if (worker.idleTimer !== undefined) {
					clearTimeout(worker.idleTimer);
					worker.idleTimer = undefined;
				}
			} else {
				this._idle(worker);
			}
		}
	}

	/**
	 * Starts a round for `releaseUnused()`: every thread counts as unused until it runs a call.
	 * @returns {void}
	 */
	markUnused() {
		for (const worker of this._workers) worker.used = false;
	}

	/**
	 * Retires idle threads that ran no call since `markUnused()`, so the pool keeps only what the work needed. Without any used thread nothing was learned, and every thread stays.
	 * @returns {void}
	 */
	releaseUnused() {
		let anyUsed = false;
		for (const worker of this._workers) {
			if (worker.used) {
				anyUsed = true;
				break;
			}
		}
		if (!anyUsed) return;
		for (const worker of this._workers) {
			if (!worker.used) this._retire(worker);
		}
	}

	/**
	 * Releases idle threads. Calls in flight finish, then their threads retire; the pool stays usable.
	 * @returns {Promise<void>} settled when the idle threads exited
	 */
	release() {
		/** @type {Promise<void>[]} */
		const promises = [];
		for (const worker of this._workers) {
			promises.push(this._waitForExit(worker));
			worker.releaseWhenIdle = true;
			if (worker.calls.size === 0 && worker.preloads.size === 0) {
				this._retire(worker);
			}
		}
		return Promise.all(promises).then(() => {});
	}

	/**
	 * @param {PoolWorker} worker the thread
	 * @returns {Promise<void>} settled when the thread exits
	 */
	_waitForExit(worker) {
		if (worker.state === "exited") return Promise.resolve();
		return new Promise((resolve) => {
			worker.exitWaiters.push(resolve);
		});
	}

	/**
	 * Ends the pool. Queued calls reject; in-flight calls finish until the deadline, then their threads are terminated.
	 * @param {{ force?: boolean }=} options options
	 * @returns {Promise<void>} settled when every thread exited
	 */
	end(options) {
		if (this._ending !== undefined) return this._ending;
		this._ending = new Promise((resolve) => {
			this._resolveEnding = resolve;
		});
		const force = options !== undefined && options.force === true;
		if (this._pending !== undefined) {
			this._pending.reject(createEndingError());
			this._pending = undefined;
		}
		for (
			let call = this._queue.dequeue();
			call !== undefined;
			call = this._queue.dequeue()
		) {
			call.reject(createEndingError());
		}
		for (const { pending, queue } of this._workerQueues.values()) {
			pending.reject(createEndingError());
			for (const call of queue) {
				/** @type {PendingCall} */ (call).reject(createEndingError());
			}
		}
		this._workerQueues.clear();
		for (const worker of this._workers) {
			// An idle thread does not hold the process by itself; `end()` must.
			worker.thread.ref();
			if (force) {
				this._terminate(worker);
			} else if (worker.calls.size === 0 && worker.preloads.size === 0) {
				this._close(worker);
			} else {
				worker.closeWhenIdle = true;
			}
		}
		if (this._workers.size > 0) {
			// WHY: The deadline keeps the process alive until stuck threads are terminated.
			this._endingTimer = setTimeout(() => {
				for (const worker of this._workers) this._terminate(worker);
			}, 1000);
		}
		this._finishEnding();
		return this._ending;
	}

	/**
	 * @returns {PoolStats} counts
	 */
	get stats() {
		let idle = 0;
		let running = this._inlineRunning;
		let queued = this._queue.length + (this._pending === undefined ? 0 : 1);
		for (const queue of this._workerQueues.values()) {
			queued += 1 + queue.queue.length;
		}
		for (const worker of this._workers) {
			if (worker.calls.size === 0 && worker.preloads.size === 0) idle++;
			running += worker.calls.size;
		}
		return {
			workers: this._workers.size,
			idle,
			queued,
			running,
			completed: this._completed,
			spawned: this._spawned,
			crashed: this._crashed
		};
	}

	/**
	 * Runs one call inline, with the same module cache and clone checks.
	 * @param {string} module absolute path of the module
	 * @param {string} method name of the export to call
	 * @param {CloneableValue[]} args arguments after the module
	 * @param {RpcHandler | undefined} rpc handler for a loader job
	 * @returns {Promise<CloneableValue>} what the method returned
	 */
	async _runInline(module, method, args, rpc) {
		this._inlineRunning++;
		try {
			const { exports: loaded } = await this._loadInline(module);
			const fn = loaded[method];
			if (typeof fn !== "function") {
				throw new Error(`${module} has no export named ${method}`);
			}
			/** @type {CloneableValue[]} */
			let values;
			try {
				values = this.options.strictClone ? cloneValue(args) : args;
			} catch (error) {
				throw isCloneError(error)
					? new WorkerJobCloneError(
							/** @type {{ message: string }} */ (error).message
						)
					: toError(error);
			}
			try {
				const value =
					rpc === undefined
						? await Reflect.apply(fn, WORKER_CONTEXT, values)
						: await Reflect.apply(fn, WORKER_CONTEXT, [
								{
									workerId: 0,
									callMain: (
										/** @type {string} */ name,
										/** @type {CloneableValue[]} */ args
									) => Promise.resolve().then(() => rpc(name, args)),
									callMainNoWait: (
										/** @type {string} */ name,
										/** @type {CloneableValue[]} */ args
									) => {
										Promise.resolve()
											.then(() => rpc(name, args))
											.catch(() => {});
									},
									callMainSync: (
										/** @type {string} */ name,
										/** @type {CloneableValue[]} */ args
									) => {
										const value = rpc(name, args);
										if (
											value !== null &&
											typeof value === "object" &&
											typeof (
												/** @type {Promise<CloneableValue>} */ (value).then
											) === "function"
										) {
											// The caller gets the error below, so a later rejection has no one to report to
											/** @type {Promise<CloneableValue>} */ (value).then(
												undefined,
												() => {}
											);
											throw new Error(
												`The synchronous main-thread call ${name} answered with a promise`
											);
										}
										return /** @type {CloneableValue} */ (value);
									}
								},
								...values
							]);
				const prepared = readTransferResult(value);
				const result = /** @type {CloneableValue} */ (
					prepared === undefined ? value : prepared.value
				);
				return this.options.strictClone ? cloneValue(result) : result;
			} catch (error) {
				// Same wire round trip as the remote path, so callers see the
				// same error kind whether the call ran inline or on a thread.
				throw decodeError(encodeError(toError(error)));
			}
		} finally {
			this._inlineRunning--;
			this._completed++;
			this._finishEnding();
		}
	}

	/**
	 * Requires a module on the main thread once.
	 * @param {string} module absolute path
	 * @returns {Promise<{ exports: WorkerExports }>} the wrapped module
	 */
	_loadInline(module) {
		let loaded = this._inlineModules.get(module);
		if (loaded === undefined) {
			loaded = Promise.resolve().then(() => ({ exports: require(module) }));
			this._inlineModules.set(module, loaded);
		}
		return loaded;
	}

	/**
	 * Hands queued calls to threads with capacity, spawning while the pool is below `max`.
	 * @returns {void}
	 */
	_dispatch() {
		if (this._ending !== undefined) return;
		while (true) {
			if (this._pending === undefined) {
				this._pending = this._queue.dequeue();
			}
			const bound =
				this._pending === undefined || this._pending.key === undefined
					? undefined
					: this._keys.get(this._pending.key);
			if (bound !== undefined) {
				// A key may have been bound after this call entered the shared queue.
				const call = /** @type {PendingCall} */ (this._pending);
				const queue = this._workerQueues.get(bound);
				if (queue === undefined) {
					this._workerQueues.set(bound, {
						pending: call,
						queue: new ArrayQueue()
					});
				} else {
					queue.queue.enqueue(call);
				}
				this._pending = undefined;
				continue;
			}
			/** @type {PoolWorker | undefined} */
			let worker;
			let order = this._pending === undefined ? Infinity : this._pending.order;
			for (const [candidate, queue] of this._workerQueues) {
				if (queue.pending.order >= order) continue;
				if (
					(candidate.state === "idle" && candidate.calls.size === 0) ||
					(candidate.state === "busy" && this._isBlocked(candidate))
				) {
					worker = candidate;
					order = queue.pending.order;
				}
			}
			if (worker !== undefined) {
				const queue = /** @type {WorkerCallQueue} */ (
					this._workerQueues.get(worker)
				);
				const call = queue.pending;
				const next = queue.queue.dequeue();
				if (next === undefined) this._workerQueues.delete(worker);
				else queue.pending = next;
				this._send(worker, call);
				continue;
			}
			if (this._pending === undefined) return;
			worker = this._findWorker(
				this._pending,
				this._workers.size < this.options.max
			);
			if (worker === undefined) {
				// A synchronous exit during recycling can dispatch the pending call.
				if (
					this._pending === undefined ||
					this._workers.size >= this.options.max
				) {
					return;
				}
				// A loader job waits for a running thread unless another one pays
				// for itself; a thread still preloading takes it right away
				if (this._pending.type === "loader" && !this._loaderGrowthPays()) {
					worker = this._findPreloading();
					if (worker === undefined) return;
					const call = this._pending;
					this._pending = undefined;
					this._send(worker, call);
					continue;
				}
				try {
					worker = this._spawn();
				} catch (error) {
					const call = this._pending;
					this._pending = undefined;
					call.reject(toError(error));
					continue;
				}
			}
			const call = this._pending;
			this._pending = undefined;
			this._send(worker, call);
		}
	}

	/**
	 * Whether starting another thread finishes the loader jobs sooner by at
	 * least what the thread costs. With `n` threads, `remaining` milliseconds of
	 * jobs and a thread that is ready after `warmup`, the jobs end after
	 * `remaining / n` without it and `(remaining + warmup) / (n + 1)` with it;
	 * the saving must be at least the `warmup` the new thread burns, which
	 * holds when `remaining > warmup * n * (n + 2)`. Twice the `warmup` kept a
	 * deep import tree, whose jobs webpack finds a level at a time, on one
	 * thread for most of the build (1000 JSX files: 5.3s, now 5.0s, with the
	 * main thread waiting). Before enough jobs
	 * were timed, the length of the queue decides (`EARLY_JOBS`). Only the jobs
	 * webpack has started count (`parallelism` caps them at 100).
	 * @returns {boolean} whether to spawn a thread for loader jobs
	 */
	_loaderGrowthPays() {
		let threads = 0;
		for (const worker of this._workers) {
			if (worker.state === "idle" || worker.state === "busy") threads++;
		}
		if (threads === 0) return true;
		const waiting = this._loaderOutstanding - threads;
		const { warmup, job, jobs } = this._loaderTimings;
		if (
			warmup === undefined ||
			job === undefined ||
			jobs < TRUSTED_JOB_TIMINGS
		) {
			// No timings yet: a long queue alone pays for the next thread, which
			// then starts beside the first instead of after its first job
			return waiting > EARLY_JOBS + EARLY_JOBS_STEP * (threads - 1);
		}
		// Only the jobs webpack started are known (`parallelism` caps them at
		// 100), so a build that kept the threads busy for a while is expected to
		// need about as much again
		const remaining = Math.max(
			Math.max(waiting, 0) * job,
			(Date.now() - this._loaderBusySince) * threads
		);
		return remaining > warmup * threads * (threads + 2);
	}

	/**
	 * @returns {PoolWorker | undefined} a thread with no calls that is still preloading, which a loader job may queue behind
	 */
	_findPreloading() {
		for (const worker of this._workers) {
			if (
				worker.state === "idle" &&
				worker.calls.size === 0 &&
				worker.preloads.size > 0
			) {
				return worker;
			}
		}
		return undefined;
	}

	/**
	 * @param {PoolWorker} worker the thread
	 * @returns {boolean} whether every call waits on the main thread
	 */
	_isBlocked(worker) {
		if (worker.calls.size === 0) return false;
		for (const call of worker.calls.values()) {
			if (call.blocked === 0) return false;
		}
		return true;
	}

	/**
	 * @param {PendingCall} call the call
	 * @param {boolean} spawnAllowed whether `_dispatch` may still spawn another thread
	 * @returns {PoolWorker | undefined} a thread with capacity
	 */
	_findWorker(call, spawnAllowed) {
		/** @type {PoolWorker | undefined} */
		let other;
		/** @type {PoolWorker | undefined} */
		let worn;
		/** @type {PoolWorker | undefined} */
		let same;
		let fewestMissing = Infinity;
		for (let i = this._idleWorkers.length - 1; i >= 0; i--) {
			const worker = this._idleWorkers[i];
			if (worker.state !== "idle" || !this._workers.has(worker)) {
				this._idleWorkers.splice(i, 1);
				continue;
			}
			if (worker.calls.size !== 0) continue;
			if (worker.module === undefined || worker.module === call.module) {
				// a thread that loaded the call's loaders beats one that would
				// load them again
				const missing = countMissing(worker, call);
				if (missing === 0) return this._takeIdle(worker);
				if (missing < fewestMissing) {
					same = worker;
					fewestMissing = missing;
				}
				continue;
			}
			if (!isWorn(worker, call)) {
				if (other === undefined) other = worker;
			} else if (worn === undefined) {
				worn = worker;
			}
		}
		if (same !== undefined) return this._takeIdle(same);
		if (other !== undefined) return this._takeIdle(other);
		for (const worker of this._workers) {
			if (worker.state !== "busy") continue;
			if (!this._isBlocked(worker)) continue;
			// A blocked thread cannot progress, so it takes the next job even at
			// max; this also lets an RPC handler call back into the pool without
			// deadlocking. Blocked calls do not count against parallelJobs.
			return worker;
		}
		// Below `max`, another thread starts instead of packing jobs into this
		// one: `parallelJobs` only widens a thread at saturation, as in
		// thread-loader. Spawning early keeps a burst on all cores.
		if (spawnAllowed) {
			// A worn idle thread cannot drain the queue when loader growth is refused.
			if (
				call.type === "loader" &&
				worn !== undefined &&
				!this._loaderGrowthPays()
			) {
				return this._recycle(worn);
			}
			return undefined;
		}
		if (call.type !== "loader") return this._recycle(worn);
		// At `max`, pick the thread with the fewest running loader jobs so the
		// burst spreads evenly; one that would load the call's loaders first
		// counts as `AFFINITY_SLACK` jobs busier
		/** @type {PoolWorker | undefined} */
		let best;
		let bestScore = Infinity;
		for (const worker of this._workers) {
			if (worker.state !== "idle" && worker.state !== "busy") continue;
			const queue = this._workerQueues.get(worker);
			if (queue !== undefined && queue.pending.order < call.order) continue;
			// a worn idle thread is replaced, not packed
			if (worker.calls.size === 0 && isWorn(worker, call)) continue;
			let limit = call.parallelJobs;
			let active = 0;
			let allowed = true;
			for (const inFlight of worker.calls.values()) {
				if (inFlight.type !== "loader") {
					allowed = false;
					break;
				}
				if (inFlight.parallelJobs < limit) limit = inFlight.parallelJobs;
				if (inFlight.blocked === 0) active++;
			}
			if (!allowed || active >= limit) continue;
			const score =
				countMissing(worker, call) === 0 ? active : active + AFFINITY_SLACK;
			if (score >= bestScore) continue;
			best = worker;
			bestScore = score;
		}
		if (best === undefined) return this._recycle(worn);
		this._removeIdle(best);
		if (best.idleTimer !== undefined) {
			clearTimeout(best.idleTimer);
			best.idleTimer = undefined;
		}
		return best;
	}

	/**
	 * Takes an idle thread off the idle list for a call.
	 * @param {PoolWorker} worker an idle thread
	 * @returns {PoolWorker} the thread
	 */
	_takeIdle(worker) {
		this._removeIdle(worker);
		if (worker.idleTimer !== undefined) {
			clearTimeout(worker.idleTimer);
			worker.idleTimer = undefined;
		}
		return worker;
	}

	/**
	 * Retires a thread worn by another module's calls so a fresh thread can take the call. A thread with a preload in flight is left to finish it, and its `preloaded` answer dispatches again.
	 * @param {PoolWorker | undefined} worn an idle thread that ran `RECYCLE_AFTER_CALLS` calls of another module
	 * @returns {undefined} no thread for the call yet
	 */
	_recycle(worn) {
		if (worn !== undefined && worn.preloads.size === 0) {
			this._terminate(worn);
		}
		return undefined;
	}

	/**
	 * @param {PoolWorker} worker the thread
	 * @param {PendingCall} call the call
	 * @returns {void}
	 */
	_send(worker, call) {
		this._removeIdle(worker);
		if (worker.idleTimer !== undefined) {
			clearTimeout(worker.idleTimer);
			worker.idleTimer = undefined;
		}
		worker.state = "busy";
		worker.used = true;
		worker.lastJobType = call.type;
		if (call.key !== undefined && !this._keys.has(call.key)) {
			this._keys.set(call.key, worker);
			worker.keys.add(call.key);
		}
		if (worker.module === call.module) {
			worker.moduleCalls++;
		} else {
			worker.module = call.module;
			worker.moduleCalls = 1;
		}
		worker.calls.set(call.id, call);
		if (call.affinity !== undefined) {
			for (const module of call.affinity) worker.loaded.add(module);
		}
		if (call.type === "loader") {
			call.sentAt = Date.now();
			call.firstOnThread = worker.loaderJobs === 0;
			worker.loaderJobs++;
		}
		worker.thread.ref();
		/** @type {JobMessage} */
		const message = [
			CHILD_MESSAGE_CALL,
			call.id,
			call.module,
			call.method,
			call.args,
			call.type === "loader"
		];
		try {
			worker.thread.postMessage(message, call.transferList);
			call.transferList = undefined;
		} catch (error) {
			worker.calls.delete(call.id);
			const normalized = toError(error);
			if (isCloneError(error)) {
				call.reject(
					new WorkerJobCloneError(
						/** @type {{ message: string }} */ (error).message
					)
				);
			} else {
				call.reject(normalized);
			}
			if (worker.calls.size === 0) this._idle(worker);
		}
	}

	/**
	 * Starts one thread on WorkerChild.js.
	 * @returns {PoolWorker} its record
	 */
	_spawn() {
		const id = this._nextWorkerId++;
		/** @type {WorkerData} */
		const workerData = {
			kind: WORKER_DATA_KIND,
			workerId: id,
			reportMemory: this.options.idleMemoryLimit !== undefined
		};
		/** @type {import("worker_threads").WorkerOptions} */
		const workerOptions = { workerData };
		/** @type {ResourceLimits | undefined} */
		let resourceLimits = this.options.resourceLimits;
		if (resourceLimits === undefined && !YOUNG_GENERATION_TUNED) {
			resourceLimits = {
				maxYoungGenerationSizeMb: THREAD_YOUNG_GENERATION_MB
			};
		}
		if (resourceLimits !== undefined) {
			workerOptions.resourceLimits = resourceLimits;
		}
		const thread = new /** @type {WorkerThreads} */ (workerThreads).Worker(
			require.resolve("./WorkerChild"),
			workerOptions
		);
		/** @type {PoolWorker} */
		const worker = {
			id,
			thread,
			state: "idle",
			calls: new Map(),
			lastJobType: undefined,
			module: undefined,
			moduleCalls: 0,
			preloads: new Map(),
			idleTimer: undefined,
			error: undefined,
			releaseWhenIdle: false,
			closeWhenIdle: false,
			exitWaiters: [],
			syncPending: undefined,
			used: false,
			keys: new Set(),
			loaderJobs: 0,
			loaded: new Set(),
			lastSettledAt: 0,
			spawnedAt: Date.now(),
			readyAt: undefined,
			usedMemory: undefined
		};
		this._workers.add(worker);
		this._idleWorkers.push(worker);
		this._spawned++;
		thread.on("message", (/** @type {WorkerToMainMessage} */ message) =>
			this._onMessage(worker, message)
		);
		thread.on("error", (/** @type {ThrownValue} */ error) => {
			worker.error = toError(error);
			this._terminate(worker);
		});
		thread.on("messageerror", (/** @type {ThrownValue} */ error) => {
			worker.error = toError(error);
			this._terminate(worker);
		});
		thread.on("exit", (code) => this._exit(worker, code));
		this._idle(worker);
		return worker;
	}

	/**
	 * @param {PoolWorker} worker the thread
	 * @param {string[]} modules absolute paths of modules to load
	 * @returns {Promise<void>} settled when the preload was acknowledged
	 */
	_preload(worker, modules) {
		return new Promise((resolve, reject) => {
			const id = this._nextPreloadId++;
			this._removeIdle(worker);
			if (worker.idleTimer !== undefined) {
				clearTimeout(worker.idleTimer);
				worker.idleTimer = undefined;
			}
			worker.thread.ref();
			worker.preloads.set(id, {
				resolve: (error) => (error === undefined ? resolve() : reject(error))
			});
			/** @type {PreloadMessage} */
			const message = [CHILD_MESSAGE_PRELOAD, id, modules];
			for (const module of modules) worker.loaded.add(module);
			try {
				worker.thread.postMessage(message);
			} catch (error) {
				worker.preloads.delete(id);
				if (worker.calls.size === 0) this._idle(worker);
				reject(toError(error));
				this._dispatch();
			}
		});
	}

	/**
	 * @param {PoolWorker} worker the thread
	 * @param {WorkerToMainMessage} message the message
	 * @returns {void}
	 */
	_onMessage(worker, message) {
		if (!Array.isArray(message)) return;
		switch (message[0]) {
			case PARENT_MESSAGE_PRELOADED: {
				const pending = worker.preloads.get(message[1]);
				if (pending === undefined) return;
				worker.preloads.delete(message[1]);
				if (worker.readyAt === undefined) worker.readyAt = Date.now();
				pending.resolve(
					message[2]
						? undefined
						: message.length < 4
							? new Error("The preload failed")
							: decodeError(
									/** @type {import("./protocol").EncodedError} */ (
										message.slice(3)
									)
								)
				);
				if (worker.state === "idle") {
					if (worker.releaseWhenIdle && this._ending === undefined) {
						this._retire(worker);
					} else {
						this._idle(worker);
					}
				}
				this._dispatch();
				break;
			}
			case PARENT_MESSAGE_OK:
			case PARENT_MESSAGE_CLIENT_ERROR:
				this._settle(worker, message);
				break;
			case PARENT_MESSAGE_RPC:
				this._answer(worker, message);
				break;
			case PARENT_MESSAGE_RPC_SYNC:
				this._answerSync(worker, message);
				break;
			case PARENT_MESSAGE_MEM_USAGE:
				if (typeof message[1] === "number" && Number.isFinite(message[1])) {
					worker.usedMemory = message[1];
				}
				break;
		}
	}

	/**
	 * Answers a synchronous call: the thread is blocked on `message[2]` until
	 * the answer is written there. Every path writes an answer, so the thread
	 * never waits forever.
	 * @param {PoolWorker} worker the thread
	 * @param {RpcSyncMessage} message the call
	 * @returns {void}
	 */
	_answerSync(worker, message) {
		const buffer = message[2];
		/**
		 * @param {Buffer} bytes the serialized answer
		 * @returns {void}
		 */
		const write = (bytes) => {
			const header = new Int32Array(buffer, 0, 2);
			if (bytes.length > buffer.byteLength - SYNC_HEADER_BYTES) {
				worker.syncPending = bytes;
				header[SYNC_LENGTH] = bytes.length;
				Atomics.store(header, SYNC_STATE, SYNC_TOO_LARGE);
			} else {
				new Uint8Array(buffer, SYNC_HEADER_BYTES, bytes.length).set(bytes);
				header[SYNC_LENGTH] = bytes.length;
				Atomics.store(header, SYNC_STATE, SYNC_READY);
			}
			Atomics.notify(header, SYNC_STATE);
		};
		/**
		 * @param {Error} error why the call failed
		 * @returns {void}
		 */
		const fail = (error) => {
			write(v8.serialize([false, ...encodeError(error)]));
		};
		if (message[3] === null) {
			const pending = worker.syncPending;
			worker.syncPending = undefined;
			if (pending === undefined) {
				fail(new Error("No synchronous answer is pending"));
			} else {
				write(pending);
			}
			return;
		}
		const call = worker.calls.get(message[1]);
		if (call === undefined || call.rpc === undefined) {
			fail(new Error("No call in flight"));
			return;
		}
		const rpc = call.rpc;
		const method = message[3];
		const args = /** @type {CloneableValue[]} */ (message[4]);
		// WHY: no `blocked` count. The thread cannot run anything while it
		// waits, and a synchronous handler never waits on another thread's job.
		Promise.resolve()
			.then(() => rpc(method, args))
			.then(
				(value) => {
					/** @type {Buffer} */
					let bytes;
					try {
						bytes = v8.serialize([true, value]);
					} catch (error) {
						fail(toError(error));
						return;
					}
					write(bytes);
				},
				(/** @type {ThrownValue} */ error) => fail(toError(error))
			);
	}

	/**
	 * Routes a main-thread call from a loader job.
	 * @param {PoolWorker} worker the thread
	 * @param {RpcMessage} message the call
	 * @returns {void}
	 */
	_answer(worker, message) {
		const call = worker.calls.get(message[1]);
		const callId = message[2];
		if (call === undefined || call.rpc === undefined) {
			if (callId !== 0) {
				this._postRpcError(
					worker,
					message[1],
					callId,
					new Error("No call in flight")
				);
			}
			return;
		}
		const rpc = call.rpc;
		if (callId !== 0) {
			call.blocked++;
			this._dispatch();
		}
		Promise.resolve()
			.then(() => rpc(message[3], message[4]))
			.then(
				(value) => {
					if (callId === 0) return;
					// WHY: once the thread exited, the call may be retried on
					// another thread with its own count; this completion is stale.
					if (worker.calls.get(message[1]) === call) call.blocked--;
					try {
						worker.thread.postMessage([
							CHILD_MESSAGE_RPC_RESULT,
							message[1],
							callId,
							true,
							value
						]);
					} catch (error) {
						this._postRpcError(
							worker,
							message[1],
							callId,
							isCloneError(error)
								? new WorkerJobCloneError(
										`The main thread's answer to '${message[3]}' could not be cloned to the thread`,
										{ cause: error }
									)
								: toError(error)
						);
					}
				},
				(/** @type {ThrownValue} */ error) => {
					if (callId === 0) return;
					if (worker.calls.get(message[1]) === call) call.blocked--;
					this._postRpcError(worker, message[1], callId, toError(error));
				}
			);
	}

	/**
	 * @param {PoolWorker} worker the thread
	 * @param {number} jobId the job
	 * @param {number} callId the call
	 * @param {Error} error what the handler threw
	 * @returns {void}
	 */
	_postRpcError(worker, jobId, callId, error) {
		try {
			worker.thread.postMessage([
				CHILD_MESSAGE_RPC_RESULT,
				jobId,
				callId,
				false,
				...encodeError(error)
			]);
		} catch (_err) {
			worker.error = toError(_err);
			this._terminate(worker);
		}
	}

	/**
	 * @param {PoolWorker} worker the thread
	 * @param {ResponseMessage} message the response
	 * @returns {void}
	 */
	_settle(worker, message) {
		const call = worker.calls.get(message[1]);
		if (call === undefined) return;
		worker.calls.delete(message[1]);
		this._completed++;
		if (call.type === "loader") {
			const now = Date.now();
			const duration = now - call.sentAt;
			// Jobs queued on a busy thread wait for the ones before them: the gap
			// since the thread's last loader job settled is what this one cost
			const ran = now - Math.max(call.sentAt, worker.lastSettledAt);
			worker.lastSettledAt = now;
			const timings = this._loaderTimings;
			if (call.firstOnThread) {
				// What starting the thread cost before the job, without time it
				// spent preloaded and waiting for work
				const ready =
					worker.readyAt === undefined
						? call.sentAt
						: Math.min(worker.readyAt, call.sentAt);
				timings.warmup = smooth(
					timings.warmup,
					duration + Math.max(ready - worker.spawnedAt, 0)
				);
			} else {
				timings.job = smooth(timings.job, ran);
				timings.jobs++;
			}
		}
		if (message[0] === PARENT_MESSAGE_OK) {
			call.resolve(message[2]);
		} else {
			call.reject(
				decodeError(
					/** @type {import("./protocol").EncodedError} */ (message.slice(2))
				)
			);
		}
		if (worker.calls.size === 0) {
			if (
				(this._ending !== undefined || worker.closeWhenIdle) &&
				worker.preloads.size === 0
			) {
				this._close(worker);
			} else if (
				(worker.state === "busy" &&
					worker.releaseWhenIdle &&
					worker.preloads.size === 0 &&
					this._ending === undefined) ||
				this._shouldRecycleForMemory(worker)
			) {
				worker.state = "idle";
				this._retire(worker);
			} else {
				this._idle(worker);
			}
		}
		this._dispatch();
	}

	/**
	 * Whether the last call left the thread above the configured idle memory limit.
	 * @param {PoolWorker} worker the thread
	 * @returns {boolean} whether it should be retired
	 */
	_shouldRecycleForMemory(worker) {
		const limit = this.options.idleMemoryLimit;
		if (limit === undefined || worker.usedMemory === undefined) return false;
		return limit === 0 || worker.usedMemory > limit;
	}

	/**
	 * @param {PoolWorker} worker the thread
	 * @returns {void}
	 */
	_idle(worker) {
		if (worker.state === "exited" || worker.state === "exiting") return;
		if (!this._workers.has(worker)) return;
		if (worker.calls.size !== 0) return;
		worker.state = "idle";
		if (!this._idleWorkers.includes(worker)) {
			this._idleWorkers.push(worker);
		}
		if (worker.preloads.size > 0) return;
		worker.thread.unref();
		if (worker.idleTimer !== undefined) return;
		if (this._ending !== undefined) {
			this._close(worker);
			return;
		}
		if (this._keepAlive) return;
		worker.idleTimer = setTimeout(
			() => this._retire(worker),
			worker.lastJobType === "loader"
				? this.options.loaderPoolTimeout
				: this.options.idleTimeout
		);
		worker.idleTimer.unref();
	}

	/**
	 * Closes an idle thread and lets it exit on its own.
	 * @param {PoolWorker} worker the thread
	 * @returns {void}
	 */
	_close(worker) {
		if (worker.state === "exiting" || worker.state === "exited") return;
		worker.state = "exiting";
		this._removeIdle(worker);
		if (worker.idleTimer !== undefined) {
			clearTimeout(worker.idleTimer);
			worker.idleTimer = undefined;
		}
		try {
			worker.thread.postMessage([CHILD_MESSAGE_END]);
		} catch (_err) {
			this._terminate(worker);
		}
	}

	/**
	 * Terminates a thread and forgets it.
	 * @param {PoolWorker} worker the thread
	 * @returns {Promise<void>} settled when it exited
	 */
	_terminate(worker) {
		if (worker.state === "exited") return Promise.resolve();
		worker.state = "exiting";
		this._removeIdle(worker);
		if (worker.idleTimer !== undefined) {
			clearTimeout(worker.idleTimer);
			worker.idleTimer = undefined;
		}
		return terminateThread(worker.thread);
	}

	/**
	 * @param {PoolWorker} worker the thread
	 * @returns {Promise<void>} settled when it exited
	 */
	_retire(worker) {
		if (worker.idleTimer !== undefined) {
			clearTimeout(worker.idleTimer);
			worker.idleTimer = undefined;
		}
		if (worker.state !== "idle" || worker.calls.size > 0) {
			return Promise.resolve();
		}
		if (worker.preloads.size > 0) {
			worker.releaseWhenIdle = true;
			return Promise.resolve();
		}
		return this._terminate(worker);
	}

	/**
	 * @param {PoolWorker} worker the thread
	 * @returns {void}
	 */
	_removeIdle(worker) {
		const index = this._idleWorkers.indexOf(worker);
		if (index !== -1) this._idleWorkers.splice(index, 1);
	}

	/**
	 * @param {PoolWorker} worker the thread
	 * @param {number} code its exit code
	 * @returns {void}
	 */
	_exit(worker, code) {
		if (!this._workers.has(worker)) {
			this._finishEnding();
			return;
		}
		this._workers.delete(worker);
		this._removeIdle(worker);
		for (const key of worker.keys) this._keys.delete(key);
		worker.keys.clear();
		if (worker.idleTimer !== undefined) {
			clearTimeout(worker.idleTimer);
			worker.idleTimer = undefined;
		}
		worker.state = "exited";
		const queue = this._workerQueues.get(worker);
		if (queue !== undefined) {
			this._workerQueues.delete(worker);
			const calls = /** @type {PendingCall[]} */ ([
				queue.pending,
				...queue.queue,
				...this._queue
			]);
			if (this._pending !== undefined) calls.push(this._pending);
			this._pending = undefined;
			// Calls still waiting keep their place; only crashed calls join the tail.
			calls.sort((a, b) => a.order - b.order);
			for (const call of calls) this._queue.enqueue(call);
		}
		const cause = worker.error === undefined ? "" : `: ${worker.error.message}`;
		const outOfMemory = isOutOfMemory(worker.error);
		if (worker.calls.size > 0) this._crashed++;
		for (const call of worker.calls.values()) {
			const error = new Error(
				`Worker ${worker.id} exited with code ${code} during ${call.method}${cause}`
			);
			if (this._ending !== undefined || !call.canRetry) {
				call.reject(error);
			} else if (call.retries < call.maxRetries) {
				// WHY: a thread that exits (out of memory, `process.exit`, a
				// terminated isolate) takes no other work down with it, so the
				// call runs again on another thread instead of failing the build.
				call.retries++;
				call.blocked = 0;
				call.order = this._nextQueueOrder++;
				this._queue.enqueue(call);
			} else if (outOfMemory && call.type !== "loader") {
				// A compute job keeps the hard limit: its allocation is not retried
				// on the main thread. A loader runs there by default, so a thread's
				// limit must not fail its module and poison the persistent cache.
				call.reject(error);
			} else {
				this._fallBack(call, error);
			}
		}
		worker.calls.clear();
		for (const pending of worker.preloads.values()) {
			pending.resolve(
				new Error(`Worker ${worker.id} exited with code ${code}${cause}`)
			);
		}
		worker.preloads.clear();
		for (const resolve of worker.exitWaiters) resolve();
		worker.exitWaiters.length = 0;
		this._dispatch();
		this._finishEnding();
	}

	/**
	 * Runs a call on the main thread once its retries are spent, so a thread that keeps exiting costs the build its parallelism, not its result.
	 * @param {PendingCall} call the call
	 * @param {Error} error why its last thread exited
	 * @returns {void}
	 */
	_fallBack(call, error) {
		// Count the fallback before the logger can re-enter compiler.close().
		this._runInline(call.module, call.method, call.args, call.rpc).then(
			call.resolve,
			call.reject
		);
		try {
			call.onFallback(error);
		} catch (_err) {
			// A failing report (a throwing `infrastructureLog` tap) must not
			// leave the call unsettled or the rest of the exit unhandled.
		}
	}

	/**
	 * @returns {void}
	 */
	_finishEnding() {
		if (this._resolveEnding === undefined) return;
		if (this._workers.size > 0 || this._inlineRunning > 0) return;
		if (this._endingTimer !== undefined) {
			clearTimeout(this._endingTimer);
			this._endingTimer = undefined;
		}
		const resolve = this._resolveEnding;
		this._resolveEnding = undefined;
		this._inlineModules.clear();
		this._queue.clear();
		resolve();
	}
}

module.exports = WorkerPool;
