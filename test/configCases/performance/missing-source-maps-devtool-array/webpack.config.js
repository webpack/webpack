"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	target: "web",
	devtool: [
		{ type: "css", use: "inline-source-map" },
		{ type: "javascript", use: "eval-source-map" }
	],
	experiments: {
		css: true
	},
	module: {
		rules: [
			{
				test: /linked\.css$/,
				use: path.resolve(__dirname, "losing-loader.js")
			}
		]
	},
	performance: {
		hints: "warning",
		sourceMaps: true
	}
};
