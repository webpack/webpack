"use strict";

const path = require("path");
const { DefinePlugin } = require("../../../../");
const InternalCompiler = require("../../../../lib/Compiler");
const WorkerPool = require("../../../../lib/worker/WorkerPool");

/** @import { Compiler, Configuration } from "../../../../" */

/**
 * @param {Compiler} compiler the compiler
 * @returns {WorkerPool | undefined} its worker pool
 */
const getPool = (compiler) => {
	if (!(compiler instanceof InternalCompiler)) {
		throw new Error("the compiler is not one webpack made");
	}
	return compiler._getWorkerPool();
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	// Node 10 has no worker_threads: the case still runs, inline
	ignoreWarnings: [/worker_threads is unavailable/],
	module: {
		rules: [
			{
				test: /\.txt$/,
				threads: true,
				use: [path.resolve(__dirname, "loader.js")]
			}
		]
	},
	plugins: [
		{
			apply(compiler) {
				compiler.hooks.beforeCompile.tap("threads-reuse", () => {
					const pool = getPool(compiler);
					// Outside watch mode an idle thread would now retire at once; only
					// watch mode can keep it, and its loaded loader, between rebuilds
					if (pool) pool.options.loaderPoolTimeout = 1;
				});
			}
		},
		new DefinePlugin({
			THREADS: JSON.stringify(WorkerPool.isThreadingAvailable())
		})
	]
};
