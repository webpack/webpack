/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

const { snapshotTransferList } = require("./transfer");

/** @import WorkerPool, { RunJobOptions } from "./WorkerPool.js" */
/** @import { CloneableValue } from "./protocol.js" */
/** @import { TransferResult } from "./transfer.js" */
/**
 * @template T
 * @typedef {T extends TransferResult<infer V> ? V : T} WorkerResultValue
 */
/**
 * Untyped facade: every method takes and returns cloneable values.
 * @typedef {Record<string, (...args: CloneableValue[]) => CloneableValue | Promise<CloneableValue>>} WorkerDefaultModule
 */

/**
 * Options for `compiler.worker()`. Fields reuse the jest-worker or thread-loader name when the purpose matches.
 * @typedef {object} WorkerOptions
 * @property {number=} numWorkers without `experiments.threads`, run on up to this many threads (at most one less than the CPUs) instead of inline; `0` runs inline. Ignored when `experiments.threads` is set, which configures the threads.
 * @property {((method: string, ...args: CloneableValue[]) => string | null | undefined)=} computeWorkerKey as in jest-worker: calls that return the same key run on the thread that ran the first of them, while it lives, so state the module keeps between calls (a TypeScript program, a warm cache) is reused; a call returning `null` or `undefined` goes to any thread
 */

/**
 * @template {Record<string, unknown>} M
 * @template {keyof M & string} K
 * @typedef {object} WorkerTask
 * @property {K} method name of the export to call
 * @property {Parameters<Extract<M[K], (...args: never[]) => void>>} args arguments
 */

/**
 * Per-call controls for the explicit task form of `run`.
 * @typedef {object} WorkerRunOptions
 * @property {readonly ArrayBuffer[]=} transferList input buffers the caller surrenders; nonempty lists disable crash retries and fallback
 */

/**
 * A module path bound to the compiler's worker pool. Calls run on a thread when available, inline otherwise, with `this.webpack` set to the webpack that owns the pool.
 * @template {Record<string, unknown>} [M=WorkerDefaultModule] exports of the worker module: any, only the ones a caller runs need to be functions
 * @since 5.113.0
 * @experimental
 */
class Worker {
	/**
	 * @param {WorkerPool} pool the compiler's pool
	 * @param {string} module absolute path of the module
	 * @param {WorkerOptions=} options options
	 * @param {RunJobOptions=} jobOptions what every call passes to the pool, e.g. the compiler's retry policy
	 */
	constructor(pool, module, options, jobOptions) {
		this._pool = pool;
		this._module = module;
		this._options = options;
		this._jobOptions = jobOptions;
	}

	/**
	 * Calls one export of the module.
	 * @template {keyof M & string} K
	 * @overload
	 * @param {K} method name of the export
	 * @param {...Parameters<Extract<M[K], (...args: never[]) => void>>} args arguments
	 * @returns {Promise<WorkerResultValue<Awaited<ReturnType<Extract<M[K], (...args: never[]) => void>>>>>} what the method returned
	 */
	/**
	 * Calls one export with an explicit task and per-call options.
	 * @template {keyof M & string} K
	 * @overload
	 * @param {WorkerTask<M, K>} task method and arguments
	 * @param {WorkerRunOptions=} options per-call options
	 * @returns {Promise<WorkerResultValue<Awaited<ReturnType<Extract<M[K], (...args: never[]) => void>>>>>} what the method returned
	 */
	/**
	 * @param {string | WorkerTask<M, keyof M & string>} methodOrTask method or task
	 * @param {...EXPECTED_ANY} rest the method's arguments, or the task's options
	 * @returns {Promise<WorkerResultValue<Awaited<ReturnType<Extract<M[keyof M & string], (...args: never[]) => void>>>>>} what the method returned
	 */
	run(methodOrTask, ...rest) {
		// WHY: beside a JSDoc `@overload` with a rest, TypeScript 6 accepts only an
		// `any` rest and TypeScript 7 requires a rest. TODO when TypeScript 7.1 is
		// the minimum: type `rest` as `Parameters<...> | [WorkerRunOptions?]`.
		if (typeof methodOrTask === "string") {
			return /** @type {Promise<WorkerResultValue<Awaited<ReturnType<Extract<M[keyof M & string], (...args: never[]) => void>>>>>} */ (
				this._runTask(
					/** @type {WorkerTask<M, keyof M & string>} */ ({
						method: methodOrTask,
						args: rest
					}),
					undefined
				)
			);
		}
		if (rest.length > 1) {
			return Promise.reject(
				new TypeError("'task' mode accepts at most one options argument")
			);
		}
		return /** @type {Promise<WorkerResultValue<Awaited<ReturnType<Extract<M[keyof M & string], (...args: never[]) => void>>>>>} */ (
			this._runTask(methodOrTask, rest[0])
		);
	}

	/**
	 * @param {WorkerTask<M, keyof M & string>} task method and arguments
	 * @param {WorkerRunOptions=} options per-call options
	 * @returns {Promise<CloneableValue>} what the method returned
	 */
	_runTask(task, options) {
		if (
			task === null ||
			typeof task !== "object" ||
			typeof task.method !== "string" ||
			task.method.length === 0
		) {
			return Promise.reject(
				new TypeError("'task.method' must be a non-empty string")
			);
		}
		if (!Array.isArray(task.args)) {
			return Promise.reject(new TypeError("'task.args' must be an array"));
		}
		/** @type {CloneableValue[]} */
		const args = [...task.args];
		/** @type {RunJobOptions | undefined} */
		let jobOptions;
		try {
			/** @type {readonly ArrayBuffer[] | undefined} */
			let transferList;
			if (options !== undefined) {
				if (options === null || typeof options !== "object") {
					throw new TypeError("'options' must be an object");
				}
				if (Object.keys(options).some((key) => key !== "transferList")) {
					throw new TypeError("'options' only supports 'transferList'");
				}
				const requested = options.transferList;
				if (requested !== undefined) {
					transferList = snapshotTransferList(requested);
				}
			}
			jobOptions = this._withKey(task.method, args);
			if (transferList !== undefined) {
				jobOptions = { ...jobOptions, transferList };
			}
		} catch (error) {
			// Option getters and the key function fail through the same Promise.
			return Promise.reject(error);
		}
		return this._pool.runJob(this._module, task.method, args, jobOptions);
	}

	/**
	 * @param {string} method name of the export
	 * @param {CloneableValue[]} args arguments
	 * @returns {RunJobOptions | undefined} the job options, with the call's key
	 */
	_withKey(method, args) {
		const computeWorkerKey =
			this._options === undefined ? undefined : this._options.computeWorkerKey;
		if (typeof computeWorkerKey !== "function") return this._jobOptions;
		const key = computeWorkerKey(method, ...args);
		if (key === null || key === undefined) return this._jobOptions;
		// eslint-disable-next-line unicorn/no-useless-coercion -- the user's `computeWorkerKey` may return any value
		return { ...this._jobOptions, key: String(key) };
	}
}

module.exports = Worker;
