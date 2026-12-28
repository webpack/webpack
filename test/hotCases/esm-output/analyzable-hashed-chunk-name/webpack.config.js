"use strict";

/** @import { Configuration } from "../../../../" */

// A chunk named from the compilation hash moves on every rebuild, so the map spelling
// it is filled in after hashing and the update has to re-ship the runtime module.

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	optimization: { chunkIds: "named" },
	output: {
		module: true,
		chunkFormat: "module",
		filename: "[name].mjs",
		chunkFilename: "[name].[fullhash].mjs",
		publicPath: "auto"
	}
};
