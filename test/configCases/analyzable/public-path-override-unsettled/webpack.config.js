"use strict";

/** @import { Configuration } from "../../../../" */

// Which value a reference is read against depends on where between the assignments
// it ran, so no one literal can stand for the slot.

/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "development",
	devtool: false,
	entry: {
		bundle0: "./index.js",
		disagreeing: "./disagreeing.js",
		twice: "./twice.js",
		branching: "./branching.js",
		compound: "./compound.js",
		logical: "./logical.js",
		conditional: "./conditional.js",
		returning: "./returning.js",
		optional: "./optional.js",
		updating: "./updating.js",
		rebound: "./rebound.js",
		destructured: "./destructured.js",
		unpacked: "./unpacked.js",
		converted: "./converted.js"
	},
	optimization: { chunkIds: "named", runtimeChunk: false },
	output: {
		module: true,
		chunkFormat: "module",
		filename: "[name].mjs",
		publicPath: "https://example.com/configured/",
		chunkFilename: "[name].mjs"
	}
};
