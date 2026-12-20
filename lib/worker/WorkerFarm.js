/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

const os = require("os");
const { ABSOLUTE_PATH_REGEXP, fileUrlToPath } = require("../util/identifier");

/** @import Compiler from "../Compiler.js" */
/** @import { ResourceLimits } from "worker_threads" */
/** @import Worker, { WorkerOptions } from "./Worker.js" */
/** @import WorkerPool from "./WorkerPool.js" */

/**
 * The threaded pool every compiler of the process shares, and the farms using it.
 * @typedef {object} SharedPool
 * @property {WorkerPool} pool the pool
 * @property {Set<FarmRef>} farms the farms using it, held weakly so an unclosed compiler can be freed; the last to end ends the pool
 * @property {ResourceLimits | undefined} resourceLimits the pool's V8 limits
 * @property {number | undefined} idleMemoryLimit the pool's resolved idle limit in bytes
 */

/**
 * WHY: cores are a process-wide budget. A MultiCompiler runs its compilers at
 * once, and per-compiler pools would start cores - 1 threads for each.
 * @type {SharedPool | undefined}
 */
let sharedPool;

/**
 * A reference to a farm that does not keep it alive where the runtime has `WeakRef`.
 * @typedef {{ deref: () => WorkerFarm | undefined }} FarmRef
 */

const {
	// only available on Node.js >= 14.6; guarded at its use site
	// eslint-disable-next-line n/no-unsupported-features/es-builtins, n/no-unsupported-features/es-syntax
	WeakRef: NativeWeakRef
} = /** @type {{ WeakRef?: new (target: WorkerFarm) => FarmRef }} */ (global);

/**
 * @param {WorkerFarm} farm the farm
 * @returns {FarmRef} a weak reference, or a strong one before Node.js 14.6
 */
const createFarmRef = (farm) =>
	NativeWeakRef === undefined ? { deref: () => farm } : new NativeWeakRef(farm);

/**
 * Whether a live farm using the shared pool matches, dropping the references to freed ones.
 * @param {SharedPool} shared the shared pool
 * @param {(farm: WorkerFarm) => boolean} test the check
 * @returns {boolean} whether one matched
 */
const someLiveFarm = (shared, test) => {
	for (const ref of shared.farms) {
		const farm = ref.deref();
		if (farm === undefined) shared.farms.delete(ref);
		else if (test(farm)) return true;
	}
	return false;
};

/**
 * @param {WorkerFarm} farm a farm
 * @returns {boolean} whether it keeps the shared pool's idle threads alive
 */
const isKeptAlive = (farm) => farm._keepAlive;

const PLUGIN_NAME = "WorkerFarm";
/** @type {(keyof ResourceLimits)[]} */
const RESOURCE_LIMIT_KEYS = [
	"maxOldGenerationSizeMb",
	"maxYoungGenerationSizeMb",
	"codeRangeSizeMb",
	"stackSizeMb"
];

/**
 * Copies the supported limits, treating an empty object as no override as Node does.
 * @param {ResourceLimits | undefined} limits configured limits
 * @returns {ResourceLimits | undefined} a snapshot, or undefined when empty
 */
const normalizeResourceLimits = (limits) => {
	if (!limits) return undefined;
	/** @type {ResourceLimits} */
	const snapshot = {};
	let hasLimit = false;
	for (const key of RESOURCE_LIMIT_KEYS) {
		const value = limits[key];
		if (value !== undefined) {
			snapshot[key] = value;
			hasLimit = true;
		}
	}
	return hasLimit ? snapshot : undefined;
};

/**
 * @param {ResourceLimits | undefined} a limits
 * @param {ResourceLimits | undefined} b limits
 * @returns {boolean} whether both set the same four supported fields
 */
const sameResourceLimits = (a, b) => {
	if (a === b) return true;
	if (a === undefined || b === undefined) return false;
	return RESOURCE_LIMIT_KEYS.every((key) => a[key] === b[key]);
};

/**
 * The compiler's worker resource: its pools and one facade per pool and module
 * path, created lazily. Calls run on the shared threaded pool when
 * `experiments.threads` is on, or when it is off and the caller asks for
 * threads with `numWorkers`; otherwise they run inline.
 */
class WorkerFarm {
	/**
	 * @param {Compiler} compiler the root compiler
	 */
	constructor(compiler) {
		/** @type {Compiler} */
		this._compiler = compiler;
		/** @type {WorkerPool | undefined} */
		this._inline = undefined;
		/** @type {SharedPool | undefined} */
		this._shared = undefined;
		/** @type {FarmRef} */
		this._ref = createFarmRef(this);
		/** @type {Map<WorkerPool, Map<string, Worker>>} */
		this._workers = new Map();
		/** @type {Promise<void> | undefined} */
		this._ending = undefined;
		this._closed = false;
		this._keepAlive = false;
		this._building = false;
		const { threads } = compiler.options.experiments;
		if (
			threads &&
			normalizeResourceLimits(threads.resourceLimits) !== undefined &&
			!require("./WorkerPool").supportsResourceLimits()
		) {
			compiler
				.getInfrastructureLogger(PLUGIN_NAME)
				.warn(
					`experiments.threads.resourceLimits is ignored on Node.js ${process.version}; resource limits need Node.js 12.16+ (13.7+ on Node 13)`
				);
		}
		// WHY: a build hands its threads from loaders to minimizers with idle
		// gaps between (seal can outlast an idle timeout), and a watch rebuild
		// may come minutes later; spawning a thread costs far more than a call.
		// The farm taps the hooks itself: `numWorkers` threads run without
		// `experiments.threads`, so without `WorkerPlugin`.
		compiler.hooks.compile.tap(PLUGIN_NAME, () => this.startBuild());
		const endBuild = () => this.endBuild(compiler.watchMode);
		compiler.hooks.done.tap(PLUGIN_NAME, endBuild);
		compiler.hooks.failed.tap(PLUGIN_NAME, endBuild);
		compiler.hooks.watchClose.tap(PLUGIN_NAME, () => this.setKeepAlive(false));
		// created mid-build, e.g. by a minimizer in `processAssets`
		if (compiler.running) this.startBuild();
	}

	/**
	 * The pool `experiments.threads` configures, or `undefined` once the farm is closing.
	 * @returns {WorkerPool | undefined} the pool
	 */
	getPool() {
		if (this._closed) return undefined;
		return this._getPool(undefined);
	}

	/**
	 * One facade per pool and module path. Once the farm closes, a facade made
	 * before keeps being returned; its calls reject through the ended pool.
	 * @param {string | URL} workerPath absolute path or file URL
	 * @param {WorkerOptions=} options options
	 * @returns {Worker} the facade
	 */
	getWorker(workerPath, options) {
		const module = normalizeWorkerPath(workerPath);
		const numWorkers = options === undefined ? undefined : options.numWorkers;
		if (
			numWorkers !== undefined &&
			(typeof numWorkers !== "number" || !(numWorkers >= 0))
		) {
			throw new TypeError(
				`'numWorkers' must be a non-negative number, got ${String(numWorkers)}`
			);
		}
		const pool = this._closed
			? this._peekPool(numWorkers)
			: this._getPool(numWorkers);
		// a facade with its own key function is not shared: another caller of
		// the same module would get keys it did not ask for
		const keyed =
			options !== undefined && typeof options.computeWorkerKey === "function";
		const workers = pool && this._workers.get(pool);
		let worker = keyed ? undefined : workers && workers.get(module);
		if (worker !== undefined) return worker;
		if (this._closed || pool === undefined) {
			throw new Error(
				"compiler.worker() cannot create a worker after compiler.close()"
			);
		}
		worker = new (require("./Worker"))(pool, module, options, {
			// per call: the compiler that made it reports its fallback
			onFallback: (error) => this._reportFallback(error)
		});
		if (keyed) return worker;
		if (workers === undefined) {
			this._workers.set(pool, new Map([[module, worker]]));
		} else {
			workers.set(module, worker);
		}
		return worker;
	}

	/**
	 * Keeps the pools' idle threads alive, e.g. for the length of a build; applies to a pool created later too.
	 * @param {boolean} keepAlive whether idle threads stay alive
	 * @returns {void}
	 */
	setKeepAlive(keepAlive) {
		this._keepAlive = keepAlive;
		if (this._shared !== undefined) {
			this._shared.pool.setKeepAlive(this._anyKeepAlive());
		}
		if (this._inline !== undefined) this._inline.setKeepAlive(keepAlive);
	}

	/**
	 * A shared pool stays alive while any farm using it does.
	 * @returns {boolean} whether the shared pool's idle threads stay alive
	 */
	_anyKeepAlive() {
		if (this._shared === undefined) return this._keepAlive;
		return someLiveFarm(this._shared, isKeptAlive);
	}

	/**
	 * Starts a build: idle threads stay alive until it ends.
	 * @returns {void}
	 */
	startBuild() {
		this._building = true;
		this.setKeepAlive(true);
	}

	/**
	 * Ends a build. Watching, the threads stay alive for the next one, except those that ran nothing since the previous build ended; otherwise their idle timers start.
	 * @param {boolean} watching whether a rebuild may follow
	 * @returns {void}
	 */
	endBuild(watching) {
		this._building = false;
		this.setKeepAlive(watching);
		const shared = this._shared;
		if (shared === undefined || this._othersBuilding()) return;
		// the last build of a round trims: an earlier one would retire threads
		// a sibling compiler used before that build ended
		if (watching) shared.pool.releaseUnused();
		shared.pool.markUnused();
	}

	/**
	 * @returns {boolean} whether another compiler of the shared pool is mid-build
	 */
	_othersBuilding() {
		if (this._shared === undefined) return false;
		return someLiveFarm(
			this._shared,
			(farm) => farm !== this && farm._building
		);
	}

	/**
	 * Marks the farm closing without ending the pools; `end()` does both.
	 * @returns {void}
	 */
	close() {
		this._closed = true;
	}

	/**
	 * Opens an ended farm again for a build after `compiler.close()`: later calls get new pools, while a facade made before still rejects through its ended pool.
	 * @returns {void}
	 */
	reopen() {
		if (this._ending === undefined) return;
		this._closed = false;
		this._ending = undefined;
		this._inline = undefined;
		this._shared = undefined;
		this._workers = new Map();
	}

	/**
	 * Marks the farm closed and ends its pools once; the shared pool ends with the last farm using it.
	 * @returns {Promise<void>} settled when every thread exited
	 */
	end() {
		this._closed = true;
		if (this._ending !== undefined) return this._ending;
		/** @type {Promise<void>[]} */
		const ending = [];
		if (this._inline !== undefined) ending.push(this._inline.end());
		const shared = this._shared;
		if (shared !== undefined) {
			shared.farms.delete(this._ref);
			this._keepAlive = false;
			if (someLiveFarm(shared, () => true)) {
				// other compilers still use the threads
				shared.pool.setKeepAlive(this._anyKeepAlive());
			} else {
				if (sharedPool === shared) sharedPool = undefined;
				ending.push(shared.pool.end());
			}
		}
		this._ending = Promise.all(ending).then(() => {});
		return this._ending;
	}

	/**
	 * Which pool a call goes to, as `[threads, strict]`: `threads > 0` is the shared pool.
	 * @param {number | undefined} numWorkers the caller's thread count
	 * @returns {[number, boolean]} thread count and whether inline calls check clones
	 */
	_select(numWorkers) {
		const WorkerPool = require("./WorkerPool");

		const threaded = WorkerPool.isThreadingAvailable();
		const { threads } = this._compiler.options.experiments;
		if (threads) {
			// configured: `numWorkers` is ignored; `max: 0` runs inline with the
			// threads' clone checks
			return threaded ? [getMaxThreads(threads.max), true] : [0, false];
		}
		// Threads off is a plain call on the main thread, like a disabled cache:
		// no clone, so plugins keep one code path. `numWorkers` asks for threads
		// anyway, for work that ran on jest-worker before.
		if (numWorkers === undefined || !threaded) return [0, false];
		return [getMaxThreads(numWorkers), false];
	}

	/**
	 * Memory options from `experiments.threads`, with the idle limit left for the pool to resolve.
	 * @returns {{ resourceLimits: import("worker_threads").ResourceLimits | undefined, idleMemoryLimit: number | undefined }} the options
	 */
	_memoryOptions() {
		const { threads } = this._compiler.options.experiments;
		if (!threads) {
			return { resourceLimits: undefined, idleMemoryLimit: undefined };
		}

		return {
			resourceLimits: normalizeResourceLimits(threads.resourceLimits),
			idleMemoryLimit: threads.idleMemoryLimit
		};
	}

	/**
	 * Logs a call that ran on the main thread after its threads kept exiting; the build goes on.
	 * @param {Error} error why its last thread exited
	 * @returns {void}
	 */
	_reportFallback(error) {
		this._compiler
			.getInfrastructureLogger(PLUGIN_NAME)
			.error(`${error.message}; the call ran on the main thread instead`);
	}

	/**
	 * @param {number | undefined} numWorkers the caller's thread count
	 * @returns {WorkerPool | undefined} the pool a call goes to, if created already
	 */
	_peekPool(numWorkers) {
		const [max] = this._select(numWorkers);
		return max > 0 ? this._shared && this._shared.pool : this._inline;
	}

	/**
	 * @param {number | undefined} numWorkers the caller's thread count
	 * @returns {WorkerPool} the pool a call goes to
	 */
	_getPool(numWorkers) {
		const WorkerPool = require("./WorkerPool");

		const [max, strictClone] = this._select(numWorkers);
		if (max === 0) {
			if (this._inline === undefined) {
				this._inline = new WorkerPool({ max: 0, strictClone });
				this._inline.setKeepAlive(this._keepAlive);
			}
			return this._inline;
		}
		let shared = this._shared;
		if (shared === undefined) {
			const memoryOptions = this._memoryOptions();
			// The pool resolves the raw limit itself; compare the bytes it will use.
			const idleMemoryLimit = WorkerPool.resolveIdleMemoryLimit(
				memoryOptions.idleMemoryLimit
			);
			shared = sharedPool;
			if (shared === undefined || shared.pool.ending) {
				shared = sharedPool = {
					pool: new WorkerPool({
						max,
						strictClone: true,
						...memoryOptions
					}),
					farms: new Set(),
					resourceLimits: memoryOptions.resourceLimits,
					idleMemoryLimit
				};
			} else if (
				!sameResourceLimits(
					shared.resourceLimits,
					memoryOptions.resourceLimits
				) ||
				shared.idleMemoryLimit !== idleMemoryLimit
			) {
				throw new Error(
					"The shared worker pool was created with different memory options; every compiler must use the same experiments.threads.resourceLimits and idleMemoryLimit"
				);
			}
			shared.farms.add(this._ref);
			this._shared = shared;
		}
		shared.pool.setKeepAlive(this._anyKeepAlive());
		if (max > shared.pool.options.max) shared.pool.options.max = max;
		return shared.pool;
	}
}

/**
 * @param {string | URL} workerPath absolute path or file URL
 * @returns {string} absolute path
 */
const normalizeWorkerPath = (workerPath) => {
	const module = fileUrlToPath(
		typeof workerPath === "string" ? workerPath : workerPath.href
	);
	if (!ABSOLUTE_PATH_REGEXP.test(module)) {
		throw new Error(`'workerPath' must be absolute, got '${module}'`);
	}
	return module;
};

/**
 * Threads for `threads.max`, counted as minimizer-webpack-plugin counts its `parallel` workers: one less than the cores, and never more.
 * @param {number | undefined} max the configured maximum; `undefined` takes every core but one
 * @returns {number} the thread count, never negative
 */
const getMaxThreads = (max) => {
	// `os.availableParallelism()` from Node 18.14; before, `os.cpus()`, which
	// can return undefined (https://github.com/nodejs/node/issues/19022)
	const cpus =
		// eslint-disable-next-line n/no-unsupported-features/node-builtins
		typeof os.availableParallelism === "function"
			? // eslint-disable-next-line n/no-unsupported-features/node-builtins
				os.availableParallelism()
			: (os.cpus() || { length: 1 }).length;
	const cores = Math.max(cpus - 1, 0);
	return max === undefined ? cores : Math.min(Math.floor(max), cores);
};

module.exports = WorkerFarm;
