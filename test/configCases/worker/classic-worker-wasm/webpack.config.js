"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	devtool: false,
	output: {
		module: true,
		// a classic worker is a script, which the harness loads with `require`
		workerChunkFilename: "[name].js"
	},
	optimization: {
		chunkIds: "named"
	},
	module: {
		parser: { javascript: { classicWorker: "preserve" } },
		rules: [
			{ test: /\.wat$/, loader: "wast-loader", type: "webassembly/async" }
		]
	},
	experiments: { asyncWebAssembly: true }
};
