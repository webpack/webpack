"use strict";

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: {
		rules: [{ test: /[\\/]b\.js$/, use: require.resolve("./loader") }]
	},
	optimization: { sideEffects: false, concatenateModules: false }
};
