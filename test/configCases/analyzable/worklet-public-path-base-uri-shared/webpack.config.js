"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	externals: { fs: "module fs", path: "module path" },
	mode: "development",
	devtool: false,
	entry: {
		nobase: "./nobase.js",
		withbase: {
			import: "./withbase.js",
			baseUri: "https://base.example.com/app/"
		}
	},
	optimization: { chunkIds: "named", runtimeChunk: false },
	output: {
		module: true,
		filename: "[name].mjs",
		publicPath: "auto",
		workerPublicPath: "./",
		workerChunkFilename: "[name].mjs"
	},
	module: {
		rules: [{ test: /\.[cm]?js$/, parser: { worklet: true } }]
	}
};
