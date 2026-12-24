"use strict";

/** @import { Configuration } from "../../../../" */

// A fetched binary carries the public path, so a reassignment the runtime settled on
// is what its url spells - the loader and the call site read the same one.

/** @type {Configuration} */
module.exports = {
	target: "web",
	mode: "development",
	devtool: false,
	module: {
		rules: [
			{ test: /\.wat$/, loader: "wast-loader", type: "webassembly/async" }
		]
	},
	experiments: { asyncWebAssembly: true },
	output: {
		module: true,
		chunkFormat: "module",
		publicPath: "auto",
		webassemblyModuleFilename: "[id].wasm"
	}
};
