"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "development",
	devtool: false,
	output: {
		chunkFilename: "[name].js",
		workerChunkFilename: "[fullhash].[name].js"
	}
};
