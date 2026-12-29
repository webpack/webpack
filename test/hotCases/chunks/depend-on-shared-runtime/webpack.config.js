"use strict";

/** @import { Configuration } from "../../../../types.d.ts" */

/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "development",
	entry: {
		parent: "./parent.js",
		main: { import: "./index.js", dependOn: "parent" }
	},
	output: {
		filename: "[name].js",
		chunkFilename: "[name].chunk.js"
	},
	optimization: { runtimeChunk: "single" }
};
