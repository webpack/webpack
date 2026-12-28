"use strict";

/** @import { Configuration } from "../../../../" */

// A relative `output.workerPublicPath` is read against `__webpack_require__.b`, which
// the entry `baseUri` sets: a url resolved against the bundle names another place.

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
		workerPublicPath: "workers/",
		workerChunkFilename: "[name].mjs"
	}
};
