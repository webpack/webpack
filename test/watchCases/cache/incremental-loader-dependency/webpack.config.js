"use strict";

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: {
		rules: [{ test: /[\\/]data\.js$/, use: require.resolve("./loader") }]
	},
	optimization: { concatenateModules: false }
};
