"use strict";

/** @import { Configuration } from "../../../../" */

// The asset's own source never changes, so only the value `assign.js` settles moves
// its generated url: what bakes that url has to reach the result's cache key.

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "node",
	devtool: false,
	cache: { type: "memory" },
	entry: { bundle: "./index.js" },
	output: {
		module: true,
		filename: "[name].mjs",
		publicPath: "https://example.com/configured/",
		assetModuleFilename: "[name][ext]"
	},
	module: { rules: [{ test: /\.txt$/, type: "asset/resource" }] }
};
