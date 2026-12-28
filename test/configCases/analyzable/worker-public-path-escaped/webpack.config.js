"use strict";

/** @import { Configuration } from "../../../../" */

// The runtime form spells the worker's own public path as a string literal, so a quote
// in it has to be escaped there as it is in a baked one.

/** @type {Configuration} */
module.exports = {
	target: "node14",
	mode: "development",
	devtool: false,
	entry: {
		bundle0: {
			import: "./index.js",
			baseUri: "https://base.example.com/app/"
		}
	},
	optimization: { chunkIds: "named" },
	output: {
		module: true,
		filename: "[name].mjs",
		publicPath: "auto",
		workerPublicPath: 'workers/"quoted"/',
		workerChunkFilename: "[name].mjs"
	}
};
