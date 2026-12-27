"use strict";

/** @import { Configuration } from "../../../../" */

// An absolute `output.workerPublicPath` reaches the same place from any base, so the
// entry `baseUri` leaves nothing for a baked url to resolve differently.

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
		workerPublicPath: "https://cdn.example.com/workers/",
		workerChunkFilename: "[name].mjs"
	}
};
