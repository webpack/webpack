"use strict";

/** @import { Configuration } from "../../../../" */

// The shared chunk's runtime spans entries that disagree about the base, so no one
// url resolved here serves both.

/** @type {Configuration} */
module.exports = {
	target: "node14",
	mode: "development",
	devtool: false,
	entry: {
		bundle0: {
			import: "./index.js",
			baseUri: "https://base.example.com/app/"
		},
		other: { import: "./other.js" }
	},
	optimization: { chunkIds: "named" },
	output: {
		module: true,
		filename: "[name].mjs",
		chunkFilename: "[name].chunk.mjs",
		publicPath: "auto",
		workerPublicPath: "workers/[fullhash]/",
		workerChunkFilename: "[name].mjs"
	}
};
