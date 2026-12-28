"use strict";

/** @import { Configuration } from "../../../../" */

// Script output keeps the runtime form, where the call site wraps its own href, and
// the entry `baseUri` makes the base that href is read against a different one from
// the document's.

/** @type {Configuration} */
module.exports = {
	target: "web",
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
		publicPath: "/assets/",
		workerPublicPath: "workers/",
		workerChunkFilename: "[fullhash].[name].js"
	}
};
