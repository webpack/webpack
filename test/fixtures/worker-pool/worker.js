"use strict";

module.exports.add = (a, b) => a + b;

module.exports.addAsync = async (a, b) => a + b;

module.exports.info = () => {
	try {
		const { threadId, isMainThread } = require("worker_threads");

		return { threadId, isMainThread };
	} catch (_err) {
		return { threadId: 0, isMainThread: true };
	}
};

module.exports.heapLimit = () => {
	const { getHeapStatistics } = require("v8");

	return getHeapStatistics().heap_size_limit;
};

// Sleeps a little and reports the thread, so calls overlap.
// Holds the thread for `ms` like a CPU-bound loader, then reports where it ran
module.exports.busyInfo = (context, ms) => {
	const end = Date.now() + ms;
	while (Date.now() < end) {
		// spin
	}
	return module.exports.info();
};

module.exports.infoAfter = async (ms) => {
	await new Promise((resolve) => setTimeout(resolve, ms));
	return module.exports.info();
};

// A worker-only allocation, so an inline fallback is observable as "main thread".
module.exports.outOfMemory = () => {
	const { isMainThread } = require("worker_threads");
	if (isMainThread) return "main thread";
	const values = [];
	while (true) values.push(new Array(1e6).fill(1));
};

/**
 * @param {Int32Array} flags shared started and release flags
 * @returns {Promise<{ threadId: number, isMainThread: boolean }>} the thread
 */
module.exports.waitForSignal = async (flags) => {
	Atomics.store(flags, 0, 1);
	while (Atomics.load(flags, 1) === 0) {
		await new Promise((resolve) => setTimeout(resolve, 5));
	}
	return module.exports.info();
};

/**
 * @param {import("../../../lib/worker/protocol").RpcContext} context RPC context
 * @param {Int32Array} flags shared started and release flags
 * @returns {Promise<{ threadId: number, isMainThread: boolean }>} the thread
 */
module.exports.loaderWaitForSignal = (context, flags) =>
	module.exports.waitForSignal(flags);

module.exports.fail = () => {
	const error = new Error("boom");
	error.code = "E_BOOM";
	throw error;
};

module.exports.failType = () => {
	throw new TypeError("typed");
};

module.exports.failAggregate = () => {
	if (typeof global.AggregateError !== "function") {
		throw new Error("AggregateError is unavailable");
	}
	throw new global.AggregateError([new Error("inner")], "aggregate");
};

module.exports.failWithFunction = () => {
	const error = new Error("boom");
	error.code = "E_BOOM";
	error.fn = () => {};
	throw error;
};

/**
 * @param {boolean} withFunction whether an additional field cannot be cloned
 * @returns {never} throws an error with readable and unreadable fields
 */
module.exports.failWithGetter = (withFunction) => {
	const error = new Error("original failure");
	Object.defineProperties(error, {
		code: {
			enumerable: true,
			get: () => "E_TASK"
		},
		details: {
			enumerable: true,
			get: () => {
				throw new Error("details failed");
			}
		},
		after: { enumerable: true, value: "preserved" }
	});
	if (withFunction) error.fn = () => {};
	throw error;
};

module.exports.throwString = () => {
	throw "not an error";
};

module.exports.throwPlain = () => {
	throw { message: "plain", code: 7 };
};

// Whether this runs on a thread the pool spawned. `isMainThread` is not enough:
// under `jest --workerThreads` (the Bun job) the test itself runs on a thread.
const onPoolThread = () => {
	try {
		const { workerData } = require("worker_threads");
		const { WORKER_DATA_KIND } = require("../../../lib/worker/protocol");

		return (
			workerData !== null &&
			typeof workerData === "object" &&
			workerData.kind === WORKER_DATA_KIND
		);
	} catch (_err) {
		return false;
	}
};

/**
 * @param {Int32Array} flags shared started, release and crash flags
 * @returns {Promise<{ threadId: number, isMainThread: boolean }>} the retry's thread
 */
module.exports.crashAfterSignal = async (flags) => {
	await module.exports.waitForSignal(flags);
	if (Atomics.compareExchange(flags, 2, 0, 1) === 0 && onPoolThread()) {
		process.exit(3);
	}
	return module.exports.info();
};

// Exits only on a pool thread: the main-thread fallback must not end the test process.
module.exports.crash = (ms = 0) => {
	if (!onPoolThread()) return "main thread";
	return new Promise((resolve) => {
		setTimeout(() => process.exit(3), ms);
	});
};

// Ends a pool thread with an out-of-memory error (an uncaught throw, no real
// allocation, so the exit is deterministic); the main-thread fallback returns.
module.exports.oomCrash = () => {
	if (!onPoolThread()) return "main thread";
	return new Promise(() => {
		setTimeout(() => {
			throw new Error(
				"Worker terminated due to reaching memory limit: JS heap out of memory"
			);
		}, 0);
	});
};

// Asks the main thread for something slow, then exits before it answers, the first time only.
module.exports.rpcThenCrashOnce = async (context, marker) => {
	const fs = require("fs");

	if (fs.existsSync(marker) || !onPoolThread()) {
		// still waiting when the first attempt's call settles
		await context.callMain("wait", [300]);
		return "retried";
	}
	fs.writeFileSync(marker, "");
	context.callMain("wait", [150]).catch(() => {});
	await new Promise((resolve) => setTimeout(resolve, 10));
	process.exit(3);
};

// Exits the first time only, marked by `marker` existing.
module.exports.crashOnce = (marker) => {
	const fs = require("fs");

	if (fs.existsSync(marker) || !onPoolThread()) return "retried";
	fs.writeFileSync(marker, "");
	process.exit(3);
};

module.exports.sleep = (ms) =>
	new Promise((resolve) => {
		setTimeout(() => resolve(ms), ms);
	});

module.exports.returnFunction = () => () => {};

module.exports.echo = (...args) => args;

/**
 * @this {import("../../../lib/worker/protocol").WorkerContext}
 * @returns {{ version: string, sourceMapSource: string }} what the call reads from the webpack that owns the pool
 */
module.exports.webpackInfo = function webpackInfo() {
	return {
		version: this.webpack.version,
		sourceMapSource: typeof this.webpack.sources.SourceMapSource
	};
};

/**
 * @this {import("../../../lib/worker/protocol").WorkerContext}
 * @returns {import("../../../lib/worker/protocol").WorkerContext["webpack"]} the webpack that owns the pool
 */
module.exports.ownWebpack = function ownWebpack() {
	return this.webpack;
};

/**
 * @param {ArrayBuffer} buffer backing buffer
 * @param {Uint8Array} view typed view
 * @param {DataView} dataView data view
 * @param {Uint8Array} bufferView Node buffer view
 * @param {boolean} crash whether to force the call to fall back
 * @returns {{ buffer: ArrayBuffer, view: Uint8Array, dataView: DataView, bufferView: Uint8Array, observed: number }} views and the byte read through their buffer
 */
module.exports.mutateBufferViews = (buffer, view, dataView, bufferView, crash) => {
	if (crash && onPoolThread()) process.exit(3);
	view[0] = 42;
	return {
		buffer,
		view,
		dataView,
		bufferView,
		observed: new Uint8Array(buffer)[view.byteOffset]
	};
};

module.exports.rpcAdd = (context, a, b) => context.callMain("add", [a, b]);

module.exports.rpcCloneFail = (context) => context.callMain("echo", [() => {}]);

module.exports.rpcNoWaitCloneFail = (context) => {
	context.callMainNoWait("echo", [() => {}]);
	return "sent";
};

module.exports.rpcNoWaitOk = (context) => {
	context.callMainNoWait("noWait", [1]);
	return "done";
};

module.exports.rpcThrow = (context) => context.callMain("rpcError", []);

module.exports.rpcSync = (context, a, b) => {
	// Synchronous: no await between the calls
	const sum = context.callMainSync("add", [a, b]);
	return [sum, context.callMainSync("add", [sum, 1])];
};

module.exports.rpcSyncLarge = (context, size) =>
	context.callMainSync("large", [size]).length;

module.exports.rpcSyncThrow = (context) => {
	try {
		context.callMainSync("rpcError", []);
	} catch (error) {
		return [error.name, error.message];
	}
	return "no error";
};


module.exports.rpcPending = (context) => {
	context.callMain("never", []).catch(() => {});
	return "pending";
};

module.exports.rpcHold = (context) => {
	context.callMain("never", []).catch(() => {});
	return new Promise(() => {});
};

module.exports.rpcTwo = (context) =>
	Promise.all([context.callMain("fast", []), context.callMain("nested", [])]);

// the limit V8 runs this thread with; the space it grows to varies by V8 version
module.exports.youngGenerationMB = () =>
	require("worker_threads").resourceLimits.maxYoungGenerationSizeMb;
