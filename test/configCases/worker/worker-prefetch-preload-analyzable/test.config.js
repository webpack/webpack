"use strict";

module.exports = {
	// The case reads the worker URLs webpack generates.
	unminified: true,
	/**
	 * @param {import("../../../harness/runner").ModuleScope} scope bundle globals
	 * @returns {void}
	 */
	moduleScope(scope) {
		// The preceding prefetch/preload case leaves workers for the harness to close.
		/** @type {typeof global & Record<symbol, { size: number } | undefined>} */
		const workerGlobal = global;
		const live = workerGlobal[Symbol.for("webpack.test.fakeWorkers")];
		scope.previousWorkerCount = live ? live.size : 0;
	},
	findBundle() {
		return ["main.mjs"];
	}
};
