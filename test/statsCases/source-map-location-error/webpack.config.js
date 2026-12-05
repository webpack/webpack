"use strict";

/** @import { Configuration } from "../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	entry: "./index",
	devtool: "source-map",
	stats: "errors-only",
	module: {
		rules: [
			{
				test: /index\.js$/,
				loader: "./drop-blank-lines-loader"
			}
		]
	}
};
