"use strict";

/** @import { Compiler, Configuration } from "../../" */

/**
 * Runs the default minimizer on the main thread, as `TestCases` does with
 * `parallel: false`, so thousands of minimized builds don't each start threads.
 * @param {Configuration} options options of a case built minimized
 * @returns {void}
 */
module.exports = (options) => {
	if (!options.plugins) options.plugins = [];
	options.plugins.push({
		/**
		 * @param {Compiler} compiler compiler
		 * @returns {void}
		 */
		apply(compiler) {
			// a case configuring the threads itself keeps them
			if (compiler.options.experiments.threads) return;
			const worker = compiler.worker.bind(compiler);
			/** @type {Compiler["worker"]} */
			compiler.worker = (workerPath, workerOptions) =>
				worker(
					workerPath,
					workerOptions && workerOptions.numWorkers
						? { ...workerOptions, numWorkers: 0 }
						: workerOptions
				);
		}
	});
};
