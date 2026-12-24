/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

const v8 = require("v8");
// eslint-disable-next-line n/no-unsupported-features/node-builtins
const workerThreads = require("worker_threads");

const parentPort = workerThreads.parentPort;

const DeferredTransferResult = require("./DeferredTransferResult");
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
	SYNC_PENDING,
	SYNC_STATE,
	SYNC_TOO_LARGE,
	WORKER_CONTEXT,
	WORKER_DATA_KIND,
	decodeError,
	encodeError,
	toError
} = require("./protocol");
const { readTransferResult } = require("./transfer");

/** @import { MessagePort } from "worker_threads" */
/** @import { EncodedError, JobMessage, MainToWorkerMessage, PreloadMessage, ResponseMessage, RpcResultMessage, WorkerData, CloneableValue, RpcContext, WorkerExports } from "./protocol.js" */

/** @type {WorkerData | null} */
const workerData = workerThreads.workerData;

/**
 * Writes what Node's compile cache holds so far, so a thread the pool
 * terminates does not lose it: after a preload and after the first job, by
 * when the thread loaded most of what it will.
 * @returns {void}
 */
const flushCompileCache = () => {
	const NativeModule = require("module");

	// Guarded: Node 22.1+ only
	// eslint-disable-next-line n/no-unsupported-features/node-builtins
	if (typeof NativeModule.flushCompileCache === "function") {
		// eslint-disable-next-line n/no-unsupported-features/node-builtins
		NativeModule.flushCompileCache();
	}
};

/** Bytes a synchronous answer may take before the thread asks again with a larger buffer */
const INITIAL_SYNC_BYTES = 64 * 1024;

/**
 * The thread side of the pool: answers jobs from the port, loading modules on first use.
 */
class WorkerChild {
	/**
	 * @param {MessagePort} port the port to the pool
	 * @param {number} workerId id the pool gave this thread
	 * @param {boolean=} reportMemory whether to report heap usage after jobs
	 */
	constructor(port, workerId, reportMemory) {
		this.port = port;
		this.workerId = workerId;
		this._reportMemory = reportMemory === true;
		/** @type {Map<string, Promise<{ exports: WorkerExports }>>} */
		this._modules = new Map();
		/** @type {Map<number, { jobId: number, resolve: (value: CloneableValue) => void, reject: (error: Error) => void }>} */
		this._rpc = new Map();
		this._nextRpcId = 1;
		/** @type {boolean} */
		this._answered = false;
		/** @type {SharedArrayBuffer | undefined} */
		this._syncBuffer = undefined;
	}

	/**
	 * Posts a synchronous call and blocks until the main thread writes its
	 * answer to `buffer`. The thread's event loop is stopped meanwhile, so the
	 * answer cannot come as a message.
	 * @param {SharedArrayBuffer} buffer where the answer is written
	 * @param {number} jobId the job the call belongs to
	 * @param {string | null} method the handler, or `null` for an answer too large for the last buffer
	 * @param {CloneableValue[] | null} args its arguments
	 * @returns {Int32Array} the header, once the main thread has answered
	 */
	_waitForMain(buffer, jobId, method, args) {
		const header = new Int32Array(buffer, 0, 2);
		Atomics.store(header, SYNC_STATE, SYNC_PENDING);
		this.port.postMessage([
			PARENT_MESSAGE_RPC_SYNC,
			jobId,
			buffer,
			method,
			args
		]);
		// The last answer's `notify` can come after this call started waiting on the
		// same buffer: only the state says whether this one is answered
		while (Atomics.load(header, SYNC_STATE) === SYNC_PENDING) {
			Atomics.wait(header, SYNC_STATE, SYNC_PENDING);
		}
		return header;
	}

	/**
	 * @param {number} jobId the job the call belongs to
	 * @param {string} method the main-thread handler
	 * @param {CloneableValue[]} args its arguments
	 * @returns {CloneableValue} what the handler returned
	 */
	_callMainSync(jobId, method, args) {
		let buffer =
			this._syncBuffer ||
			(this._syncBuffer = new SharedArrayBuffer(
				SYNC_HEADER_BYTES + INITIAL_SYNC_BYTES
			));
		let header = this._waitForMain(buffer, jobId, method, args);
		if (Atomics.load(header, SYNC_STATE) === SYNC_TOO_LARGE) {
			buffer = this._syncBuffer = new SharedArrayBuffer(
				SYNC_HEADER_BYTES + header[SYNC_LENGTH]
			);
			header = this._waitForMain(buffer, jobId, null, null);
		}
		/** @type {[true, CloneableValue] | [false, ...EncodedError]} */
		const answer = v8.deserialize(
			// A copy: the next call reuses the buffer
			Buffer.from(
				new Uint8Array(buffer, SYNC_HEADER_BYTES, header[SYNC_LENGTH])
			)
		);
		if (answer[0]) return answer[1];
		throw decodeError(/** @type {EncodedError} */ (answer.slice(1)));
	}

	/**
	 * Attaches to the port.
	 * @returns {void}
	 */
	start() {
		this.port.on("message", (/** @type {MainToWorkerMessage} */ message) => {
			this.receive(message).catch(
				/**
				 * @template T
				 * @param {T} error what it rejected with
				 */
				(error) => {
					// WHY: a failure outside a job (a preload) has no response to
					// travel in; rethrowing ends the thread, and the pool reports it
					// through the thread's `error` and `exit` events.
					process.nextTick(() => {
						throw error;
					});
				}
			);
		});
	}

	/**
	 * Handles one message from the pool.
	 * @param {MainToWorkerMessage} message the message
	 * @returns {Promise<void>} settled when it was handled
	 */
	async receive(message) {
		if (!Array.isArray(message)) {
			throw new TypeError("Unexpected request from parent process");
		}
		switch (message[0]) {
			case CHILD_MESSAGE_PRELOAD:
				await this._preload(message);
				break;
			case CHILD_MESSAGE_CALL:
				// Jobs may run beside each other; their RPC calls interleave.
				await this._answer(message);
				break;
			case CHILD_MESSAGE_RPC_RESULT:
				this._settleRpc(message);
				break;
			case CHILD_MESSAGE_END:
				this.close();
				break;
			default:
				throw new TypeError(
					`Unexpected request from parent process: ${message[0]}`
				);
		}
	}

	/**
	 * Loads a module on first use.
	 * @param {string} module absolute path
	 * @returns {Promise<{ exports: WorkerExports }>} the wrapped module
	 */
	load(module) {
		let loaded = this._modules.get(module);
		if (loaded === undefined) {
			loaded = Promise.resolve().then(() => ({ exports: require(module) }));
			this._modules.set(module, loaded);
		}
		return loaded;
	}

	/**
	 * Detaches from the port.
	 * @returns {void}
	 */
	close() {
		for (const pending of this._rpc.values()) {
			pending.reject(new Error("The worker closed"));
		}
		this._rpc.clear();
		if (typeof this.port.close === "function") {
			this.port.close();
		} else if (typeof this.port.unref === "function") {
			// Deno's `parentPort` has no `close()`; without the unref its
			// thread never exits, and `end()` waits for the forced termination.
			this.port.unref();
		}
	}

	/**
	 * @param {PreloadMessage} message the preload
	 * @returns {Promise<void>} settled when every module loaded
	 */
	async _preload(message) {
		try {
			await Promise.all(message[2].map((module) => this.load(module)));
		} catch (error) {
			this.port.postMessage([
				PARENT_MESSAGE_PRELOADED,
				message[1],
				false,
				...encodeError(toError(error))
			]);
			return;
		}
		this.port.postMessage([PARENT_MESSAGE_PRELOADED, message[1], true]);
		flushCompileCache();
	}

	/**
	 * Runs a job and posts its response.
	 * @param {JobMessage} message the job
	 * @returns {Promise<void>} settled when the response was posted
	 */
	async _answer(message) {
		/** @type {import("./protocol").WorkerResult} */
		let result;
		/** @type {ResponseMessage} */
		let response;
		try {
			const { exports: loaded } = await this.load(message[2]);
			const fn = loaded[message[3]];
			if (typeof fn !== "function") {
				throw new Error(`${message[2]} has no export named ${message[3]}`);
			}
			result = message[5]
				? await Reflect.apply(fn, WORKER_CONTEXT, [
						this._createContext(message[1]),
						...message[4]
					])
				: await Reflect.apply(fn, WORKER_CONTEXT, message[4]);
			response = [PARENT_MESSAGE_OK, message[1], undefined];
		} catch (error) {
			response = [
				PARENT_MESSAGE_CLIENT_ERROR,
				message[1],
				...encodeError(toError(error))
			];
		}
		if (this._reportMemory) {
			try {
				this.port.postMessage([
					PARENT_MESSAGE_MEM_USAGE,
					process.memoryUsage().heapUsed
				]);
			} catch (_err) {
				// The response below reports a closed port as the call error.
			}
		}
		try {
			if (response[0] === PARENT_MESSAGE_OK) {
				const prepared = DeferredTransferResult.is(result)
					? result.prepare(result.value)
					: readTransferResult(result);
				response[2] = /** @type {CloneableValue} */ (
					prepared === undefined ? result : prepared.value
				);
				if (prepared === undefined) {
					this.port.postMessage(response);
				} else {
					this.port.postMessage(response, [...prepared.transferList]);
				}
			} else {
				this.port.postMessage(response);
			}
		} catch (error) {
			this.port.postMessage([
				PARENT_MESSAGE_CLIENT_ERROR,
				message[1],
				...encodeError(toError(error))
			]);
		} finally {
			for (const [callId, pending] of this._rpc) {
				if (pending.jobId !== message[1]) continue;
				this._rpc.delete(callId);
				pending.reject(new Error("The loader job finished"));
			}
			if (!this._answered) {
				this._answered = true;
				flushCompileCache();
			}
		}
	}

	/**
	 * @param {number} jobId the job this context belongs to
	 * @returns {RpcContext} its RPC context
	 */
	_createContext(jobId) {
		return {
			workerId: this.workerId,
			callMain: (method, args) =>
				/** @type {Promise<CloneableValue>} */ (
					new Promise((resolve, reject) => {
						const callId = this._nextRpcId++;
						this._rpc.set(callId, { jobId, resolve, reject });
						try {
							this.port.postMessage([
								PARENT_MESSAGE_RPC,
								jobId,
								callId,
								method,
								args
							]);
						} catch (error) {
							this._rpc.delete(callId);
							reject(toError(error));
						}
					})
				),
			callMainNoWait: (method, args) => {
				try {
					this.port.postMessage([PARENT_MESSAGE_RPC, jobId, 0, method, args]);
				} catch (_err) {
					// A fire-and-forget call has no response channel to report the clone failure in.
				}
			},
			callMainSync: (method, args) => this._callMainSync(jobId, method, args)
		};
	}

	/**
	 * @param {RpcResultMessage} message the result
	 * @returns {void}
	 */
	_settleRpc(message) {
		const pending = this._rpc.get(message[2]);
		if (pending === undefined) return;
		this._rpc.delete(message[2]);
		if (message[3]) {
			pending.resolve(message[4]);
		} else {
			pending.reject(
				decodeError(
					/** @type {import("./protocol").EncodedError} */ (message.slice(4))
				)
			);
		}
	}
}

module.exports = WorkerChild;

if (
	parentPort !== null &&
	workerData !== null &&
	typeof workerData === "object" &&
	workerData.kind === WORKER_DATA_KIND
) {
	// Each thread compiles the code it loads (loaders, their dependencies)
	// again; Node's on-disk cache lets later threads and builds reuse it. A
	// cache the user configured with `NODE_COMPILE_CACHE` is left as it is.
	const NativeModule = require("module");

	if (
		// Guarded: Node 22.1+ only
		// eslint-disable-next-line n/no-unsupported-features/node-builtins
		typeof NativeModule.enableCompileCache === "function" &&
		process.env.NODE_COMPILE_CACHE === undefined &&
		process.env.NODE_DISABLE_COMPILE_CACHE === undefined
	) {
		try {
			// eslint-disable-next-line n/no-unsupported-features/node-builtins
			NativeModule.enableCompileCache();
		} catch (_err) {
			// an unwritable cache directory only costs the speed-up
		}
	}
	new WorkerChild(
		parentPort,
		workerData.workerId,
		workerData.reportMemory === true
	).start();
}
