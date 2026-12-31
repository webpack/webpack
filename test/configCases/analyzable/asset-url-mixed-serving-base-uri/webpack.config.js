"use strict";

/** @import { Configuration } from "../../../../" */

// A relative `baseUri` sits between the output root and the public path, so a chunk
// webpack loaded climbs out of the public path first and one the host loaded does not.

/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "development",
	devtool: false,
	entry: {
		bundle0: { import: "./index.js", baseUri: "app/" },
		lazy: { import: "./lazy-entry.js", baseUri: "app/" }
	},
	output: {
		module: true,
		filename: "[name].mjs",
		chunkFilename: "c/[name].mjs",
		publicPath: "media/",
		assetModuleFilename: "[name][ext]"
	},
	module: {
		rules: [{ test: /\.txt$/, type: "asset/resource" }]
	},
	optimization: { chunkIds: "named", splitChunks: false }
};
