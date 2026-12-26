"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	// "first" is built first, so each cycle is walked from its `a.js`
	entry: {
		first: "./first.js",
		main: "./index.js"
	},
	output: {
		filename: "[name].js"
	},
	optimization: {
		concatenateModules: false,
		minimize: false
	}
};
