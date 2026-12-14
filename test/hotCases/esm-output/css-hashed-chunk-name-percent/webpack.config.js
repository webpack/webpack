"use strict";

/** @import { Configuration } from "../../../../" */

// The update carries the stylesheet's new name, which a browser decodes like any url:
// `%50` has to reach it as `%2550`, as the runtime's own name map spells it.

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	output: {
		module: true,
		chunkFormat: "module",
		filename: "[name].mjs",
		chunkFilename: "[name].chunk.mjs",
		cssChunkFilename: "[name]%50.[contenthash].css"
	},
	experiments: {
		css: true
	}
};
