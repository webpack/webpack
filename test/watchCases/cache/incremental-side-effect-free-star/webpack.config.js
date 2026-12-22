"use strict";

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: {
		rules: [
			{ test: /[\\/](inner|outer|full)[\\/]/, sideEffects: false },
			{
				test: /[\\/]full[\\/]index\.js$/,
				use: require.resolve("./trigger-loader")
			},
			{ test: /[\\/]user\.js$/, use: require.resolve("./drop-loader") }
		]
	},
	optimization: { concatenateModules: false }
};
