"use strict";

/** @import { Configuration } from "../../../../" */

// One runtime's value is no answer for a result its siblings read too: a runtime
// that assigns nothing still reads `output.publicPath`.

/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "development",
	devtool: false,
	entry: {
		bundle0: "./index.js",
		assigning: "./assigning.js",
		silent: "./silent.js",
		"both-a": "./both-a.js",
		"both-b": "./both-b.js"
	},
	optimization: { chunkIds: "named", runtimeChunk: false },
	module: {
		rules: [{ test: /\.txt$/, type: "asset/resource" }]
	},
	output: {
		module: true,
		chunkFormat: "module",
		filename: "[name].mjs",
		publicPath: "https://example.com/configured/",
		assetModuleFilename: "[name][ext]"
	}
};
