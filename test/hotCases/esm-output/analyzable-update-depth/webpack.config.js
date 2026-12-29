"use strict";

/** @import { Configuration } from "../../../../" */

// The runtime chunk sits a directory deep and its hot update at the output root, so
// the path each reads a chunk through differs - the loader writes one of them.

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	optimization: { chunkIds: "named" },
	output: {
		module: true,
		chunkFormat: "module",
		filename: "js/bundle.mjs",
		chunkFilename: "js/[name].[fullhash].mjs",
		publicPath: "auto"
	},
	node: { __dirname: false }
};
