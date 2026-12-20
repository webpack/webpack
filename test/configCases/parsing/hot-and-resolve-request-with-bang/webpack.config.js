"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	mode: "development",
	devtool: false,
	resolve: {
		alias: {
			hot$: path.resolve(__dirname, "x!y/hot.js"),
			resolve$: path.resolve(__dirname, "x!y/resolve.mjs")
		}
	},
	output: {
		assetModuleFilename: "[name][ext]"
	},
	node: {
		__filename: true,
		__dirname: true
	},
	plugins: [new webpack.HotModuleReplacementPlugin()]
};
