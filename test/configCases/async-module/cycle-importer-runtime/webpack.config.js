"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	devtool: false,
	target: "node",
	entry: {
		first: "./first.js",
		second: "./second.js"
	},
	output: {
		filename: "[name].js"
	},
	optimization: {
		minimize: false,
		concatenateModules: false
	},
	module: {
		rules: [{ test: /p\.js$/, sideEffects: false }]
	},
	experiments: {
		topLevelAwait: true
	}
};
