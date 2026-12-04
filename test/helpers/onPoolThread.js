"use strict";

/**
 * Whether the caller runs on a thread webpack's worker pool spawned.
 * `isMainThread` is not enough: under `jest --workerThreads` (the Bun job)
 * the test itself runs on a thread.
 * @returns {boolean} true on a pool thread
 */
module.exports = () => {
	const { workerData } = require("worker_threads");
	const { WORKER_DATA_KIND } = require("../../lib/worker/protocol");

	return (
		workerData !== null &&
		typeof workerData === "object" &&
		workerData.kind === WORKER_DATA_KIND
	);
};
