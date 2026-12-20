"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	entry: {
		main: "./index.js",
		second: "./second.js"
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
