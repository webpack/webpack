"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
const common = {
	target: "node22",
	experiments: { asyncWebAssembly: true },
	module: {
		parser: { javascript: { classicWorker: "preserve" } },
		rules: [
			{ test: /\.wat$/, loader: "wast-loader", type: "webassembly/async" }
		]
	},
	output: {
		module: true,
		workerChunkFilename: "workers/[id].mjs",
		workerWasmLoading: "universal"
	}
};

/** @type {Configuration[]} */
module.exports = [
	{ ...common, entry: "./node.js", output: { ...common.output } },
	{
		...common,
		entry: "./module.js",
		target: "web",
		output: { ...common.output, workerChunkFilename: "module-workers/[id].mjs" }
	},
	{
		...common,
		entry: "./spread.js",
		target: "web",
		output: { ...common.output, workerChunkFilename: "spread-workers/[id].mjs" }
	},
	{
		...common,
		entry: "./classic-output-module-workers.js",
		target: "web",
		output: {
			...common.output,
			module: false,
			workerChunkFilename: "classic-output-workers/[id].mjs"
		}
	}
];
