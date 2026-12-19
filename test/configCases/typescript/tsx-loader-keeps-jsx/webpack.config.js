"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	entry: "./index.ts",
	experiments: {
		typescript: true
	},
	module: {
		rules: [
			{
				test: /\.tsx$/,
				loader: require.resolve("./identity-loader.js")
			}
		]
	}
};
