"use strict";

const common = {
	mode: "production",
	target: "async-node",
	experiments: { asyncWebAssembly: true, sourceImport: true },
	module: {
		rules: [
			{ test: /\.wat$/, loader: "wast-loader", type: "webassembly/async" }
		]
	},
	output: { module: false, wasmLoading: "universal" }
};

module.exports = [
	{ ...common, name: "instantiate", entry: "./index.js" },
	{ ...common, name: "source", entry: "./source.js" },
	{ ...common, name: "both", entry: ["./index.js", "./source.js"] },
	{
		...common,
		name: "entry",
		entry: { main: { import: "./index.js", wasmLoading: "universal" } },
		output: { module: false }
	},
	{
		...common,
		name: "worker",
		target: "web",
		entry: "./worker.js",
		output: { module: false, workerWasmLoading: "universal" }
	},
	{
		...common,
		name: "unused",
		entry: "./index.js",
		output: { module: false, workerWasmLoading: "universal" }
	},
	{
		...common,
		name: "polyfill",
		entry: "./index.js",
		output: { ...common.output, importMetaName: "global.wasmImportMeta" }
	},
	{
		...common,
		name: "module-filename",
		entry: "./index.js",
		output: { ...common.output, filename: "[name].mjs" }
	},
	{
		...common,
		name: "script-type-module",
		entry: "./index.js",
		output: { ...common.output, scriptType: "module" }
	}
];
