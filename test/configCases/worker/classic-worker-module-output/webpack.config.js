"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	devtool: false,
	output: {
		module: true,
		// a classic worker is a script, which the harness loads with `require`
		workerChunkFilename: "[name].js",
		assetModuleFilename: "[name][ext]"
	},
	optimization: {
		chunkIds: "named"
	},
	module: {
		parser: { javascript: { classicWorker: "preserve" } },
		rules: [
			{ test: /legacy\.js$/, type: "asset/resource" },
			{
				test: /cdn\.txt$/,
				type: "asset/resource",
				generator: { publicPath: "https://cdn.example/assets/" }
			}
		]
	}
};
