"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	entry: "./index.js",
	output: {
		filename: "bundle0.js",
		chunkFilename: "[name].js"
	},
	optimization: {
		splitChunks: {
			chunks: "all",
			minSize: 200,
			minRemainingSize: 50
		}
	},
	performance: false
};
