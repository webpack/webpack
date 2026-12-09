"use strict";

const common = {
	mode: "production",
	target: "web",
	experiments: { asyncWebAssembly: true },
	module: {
		rules: [
			{ test: /\.wat$/, loader: "wast-loader", type: "webassembly/async" }
		]
	},
	output: { module: true, workerWasmLoading: "universal" }
};

module.exports = [
	{
		...common,
		name: "classic",
		entry: "./classic.js",
		module: {
			...common.module,
			parser: { javascript: { classicWorker: "preserve" } }
		}
	},
	{ ...common, name: "module", entry: "./classic.js" }
];
