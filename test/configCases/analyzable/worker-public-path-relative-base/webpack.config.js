"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "node14",
	mode: "development",
	devtool: false,
	entry: {
		bundle0: {
			import: "./index.js",
			baseUri: "sub/"
		}
	},
	optimization: { chunkIds: "named" },
	output: {
		module: true,
		filename: "[name].mjs",
		publicPath: "auto",
		workerPublicPath: "workers/",
		workerChunkFilename: "[name].mjs"
	},
	performance: {
		hints: "warning",
		analyzableBailouts: true
	}
};
