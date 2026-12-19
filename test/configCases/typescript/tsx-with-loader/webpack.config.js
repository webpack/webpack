"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	entry: "./index.tsx",
	experiments: {
		typescript: true
	},
	module: {
		rules: [
			{
				test: /\.tsx$/,
				loader: require.resolve("./jsx-loader.js")
			}
		]
	}
};
