/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

/** @import WorkerPool, { RunJobOptions } from "./WorkerPool.js" */
/** @import { CloneableValue } from "./protocol.js" */
/**
 * Constraint for a worker module: any exports. Only the ones a caller runs
 * need to be functions.
 * @typedef {Record<string, unknown>} WorkerModule
 */

/**
 * Untyped facade: every method takes and returns cloneable values.
 * @typedef {Record<string, (...args: CloneableValue[]) => CloneableValue | Promise<CloneableValue>>} WorkerDefaultModule
 */

/**
 * Options for `compiler.worker()`. Fields reuse the jest-worker or thread-loader name when the purpose matches.
 * @typedef {object} WorkerOptions
 * @property {number=} numWorkers without `experiments.threads`, run on up to this many threads (at most one less than the CPUs) instead of inline; `0` runs inline. Ignored when `experiments.threads` is set, which configures the threads.
 */

/**
 * @template {WorkerModule} M
 * @template {keyof M & string} K
 * @typedef {object} WorkerTask
 * @property {K} method name of the export to call
 * @property {Parameters<Extract<M[K], (...args: never[]) => void>>} args arguments
 */

/**
 * Per-call options. Reserved for transfer, cancellation and timing controls;
 * no field is supported yet.
 * @typedef {Record<string, never>} WorkerRunOptions
 */

/**
 * A module path bound to the compiler's worker pool. Calls run on a thread when available, inline otherwise.
 * @template {WorkerModule} [M=WorkerDefaultModule] exports of the worker module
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
	 * @returns {Promise<Awaited<ReturnType<Extract<M[K], (...args: never[]) => void>>>>} what the method returned
	 */
	/**
	 * Calls one export with an explicit task and per-call options.
	 * @template {keyof M & string} K
	 * @overload
	 * @param {WorkerTask<M, K>} task method and arguments
	 * @param {WorkerRunOptions=} options per-call options
	 * @returns {Promise<Awaited<ReturnType<Extract<M[K], (...args: never[]) => void>>>>} what the method returned
	 */
	/**
	 * @param {string | WorkerTask<M, keyof M & string>} methodOrTask method or task
	 * @param {...EXPECTED_ANY} args arguments or one options object
	 * @returns {Promise<Awaited<ReturnType<Extract<M[keyof M & string], (...args: never[]) => void>>>>} what the method returned
	 */
	run(methodOrTask, ...args) {
		if (typeof methodOrTask === "string") {
			return /** @type {Promise<Awaited<ReturnType<Extract<M[keyof M & string], (...args: never[]) => void>>>>} */ (
				this._runTask(
					/** @type {WorkerTask<M, keyof M & string>} */ ({
						method: methodOrTask,
						args
					}),
					undefined
				)
			);
		}
		if (args.length > 1) {
			return Promise.reject(
				new TypeError("'task' mode accepts at most one options argument")
			);
		}
		return /** @type {Promise<Awaited<ReturnType<Extract<M[keyof M & string], (...args: never[]) => void>>>>} */ (
			this._runTask(
				/** @type {WorkerTask<M, keyof M & string>} */ (methodOrTask),
				/** @type {WorkerRunOptions | undefined} */ (args[0])
			)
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
		if (options !== undefined) {
			if (options === null || typeof options !== "object") {
				return Promise.reject(new TypeError("'options' must be an object"));
			}
			if (Object.keys(options).length > 0) {
				return Promise.reject(
					new TypeError("'options' has no supported fields yet")
				);
			}
		}
		return this._pool.runJob(this._module, task.method, args, this._jobOptions);
	}
}

module.exports = Worker;
