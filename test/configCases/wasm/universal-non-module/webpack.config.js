"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
const common = {
	mode: "production",
	target: "async-node",
	entry: "./index.js",
	experiments: { asyncWebAssembly: true },
	module: {
		rules: [
			{ test: /\.wat$/, loader: "wast-loader", type: "webassembly/async" }
		]
	},
	output: { module: false, wasmLoading: "universal" }
};

/** @type {Configuration[]} */
module.exports = [
	{ ...common, name: "script" },
	{
		...common,
		name: "entry-option",
		entry: { main: { import: "./index.js", wasmLoading: "universal" } },
		output: { module: false }
	},
	{
		...common,
		name: "import-meta-name",
		output: { ...common.output, importMetaName: "global.wasmImportMeta" }
	},
	{
		...common,
		name: "module-filename",
		output: { ...common.output, filename: "[name].mjs" }
	},
	{
		...common,
		name: "module-filename-function",
		output: {
			...common.output,
			filename: (pathData) =>
				`${/** @type {string} */ (pathData.hash).slice(0, 8)}.mjs`
		}
	},
	{
		...common,
		name: "script-type-module",
		output: { ...common.output, scriptType: "module" }
	},
	{
		...common,
		name: "worker",
		target: "web",
		entry: "./worker.js",
		output: { module: false, workerWasmLoading: "universal" }
	}
];
