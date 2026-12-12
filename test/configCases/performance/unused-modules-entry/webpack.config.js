"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	// The same module is the entry of both chunks, so neither bundles it for nothing.
	entry: {
		main: "./index.js",
		again: "./index.js"
	},
	optimization: {
		minimize: false
	},
	output: {
		filename: "[name].js"
	},
	performance: {
		hints: "warning",
		unusedModules: true
	}
};
