"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
const common = {
	target: "web",
	experiments: { asyncWebAssembly: true, sourceImport: true },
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
	{ ...common, entry: "./classic.js" },
	{ ...common, entry: "./source.js" },
	{
		...common,
		entry: "./shared.js",
		output: { ...common.output, module: false }
	},
	{
		...common,
		entry: "./classic.js",
		output: { ...common.output, module: false }
	},
	{
		...common,
		entry: "./name-only.js",
		output: { ...common.output, module: false }
	},
	{ ...common, entry: "./duplicate-name.js" }
];
