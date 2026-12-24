"use strict";

/** @import { Configuration } from "../../../../" */

// The program assigns a string, never a template, and an empty one is a value like
// any other: it puts nothing in front of the filename.

/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "development",
	devtool: false,
	entry: {
		bundle0: "./index.js",
		empty: "./empty.js",
		templated: "./templated.js"
	},
	optimization: { chunkIds: "named", runtimeChunk: false },
	output: {
		module: true,
		chunkFormat: "module",
		filename: "[name].mjs",
		publicPath: "https://example.com/configured/",
		chunkFilename: "[name].mjs"
	}
};
