"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "node",
	devtool: "source-map",
	module: {
		rules: [
			{
				test: /\.js$/,
				extractSourceMap: true
			}
		]
	}
};
