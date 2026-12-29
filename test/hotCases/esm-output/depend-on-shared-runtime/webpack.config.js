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
		module: true,
		chunkFormat: "module",
		filename: "[name].mjs",
		chunkFilename: "[name].chunk.mjs"
	},
	optimization: { runtimeChunk: "single" }
};
