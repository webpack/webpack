"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	entry: "./index.js",
	output: {
		filename: "[name].js"
	},
	optimization: {
		minimize: false,
		splitChunks: {
			chunks: "all",
			minSize: 50,
			minRemainingSize: 1
		}
	}
};
