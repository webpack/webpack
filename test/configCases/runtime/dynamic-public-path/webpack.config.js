"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	output: {
		publicPath: "",
		chunkFilename: "[name].chunk.js"
	},
	module: {
		rules: [{ test: /\.txt$/, type: "asset/resource" }]
	},
	optimization: {
		chunkIds: "named",
		minimize: false
	}
};
