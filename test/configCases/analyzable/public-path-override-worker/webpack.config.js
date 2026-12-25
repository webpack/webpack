"use strict";

/** @import { Configuration } from "../../../../" */

// `output.workerPublicPath` defaults to the empty string, which reads as none set,
// so the worker's url is spelled against the value this runtime settled on.

/** @type {Configuration} */
module.exports = {
	target: "web",
	mode: "development",
	devtool: false,
	entry: { bundle0: "./index.js" },
	optimization: { chunkIds: "named", runtimeChunk: false },
	output: {
		module: true,
		chunkFormat: "module",
		filename: "[name].mjs",
		publicPath: "https://example.com/configured/",
		workerChunkFilename: "[name].worker.mjs"
	}
};
