"use strict";

/** @import { Configuration } from "../../../../" */

// Two entries share the module spawning the worker; only one sets a `baseUri`, so the
// relative worker public path can be baked for one of them and not the other.

/** @type {Configuration} */
module.exports = {
	target: "node14",
	mode: "development",
	devtool: false,
	entry: {
		bundle0: "./index.js",
		withbase: {
			import: "./withbase.js",
			baseUri: "https://base.example.com/app/"
		},
		nobase: "./nobase.js"
	},
	optimization: { chunkIds: "named", runtimeChunk: false },
	output: {
		module: true,
		filename: "[name].mjs",
		publicPath: "auto",
		workerPublicPath: "workers/",
		workerChunkFilename: "[name].mjs"
	}
};
