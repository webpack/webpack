"use strict";

/** @import { Configuration } from "../../../../" */

// One binary read with `fetch` in one runtime and with `readFile` in another: the
// first addresses it through the public path and the second against its chunk, so
// no one url spells both, whatever value the program settles the slot on.

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	entry: {
		bundle0: "./index.js",
		fetching: { import: "./fetching.js", wasmLoading: "fetch" },
		noding: { import: "./noding.js", wasmLoading: "async-node" }
	},
	module: {
		rules: [
			{ test: /\.wat$/, loader: "wast-loader", type: "webassembly/async" }
		]
	},
	experiments: { asyncWebAssembly: true },
	optimization: { chunkIds: "named" },
	output: {
		module: true,
		chunkFormat: "module",
		filename: "[name].mjs",
		chunkFilename: "[name].mjs",
		publicPath: "auto",
		webassemblyModuleFilename: "[id].wasm"
	}
};
