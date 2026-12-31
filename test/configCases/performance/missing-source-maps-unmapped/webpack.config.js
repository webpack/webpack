"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	devtool: "source-map",
	optimization: {
		minimize: false
	},
	experiments: {
		html: true
	},
	module: {
		rules: [
			{
				test: /[/\\](?:lost\.js|data\.json|page\.html)$/,
				use: path.resolve(__dirname, "losing-loader.js")
			},
			{
				test: /image\.svg$/,
				type: "asset/resource",
				use: path.resolve(__dirname, "losing-loader.js")
			},
			{
				test: /inline\.svg$/,
				type: "asset/inline",
				generator: { binary: false },
				use: path.resolve(__dirname, "losing-loader.js")
			},
			{
				test: /\.txt$/,
				type: "asset/source",
				use: path.resolve(__dirname, "losing-loader.js")
			}
		]
	},
	performance: {
		hints: "warning",
		sourceMaps: true
	}
};
