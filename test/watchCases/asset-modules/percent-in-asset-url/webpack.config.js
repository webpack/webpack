"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	target: "node",
	devtool: false,
	output: {
		module: true,
		filename: "bundle.mjs",
		publicPath: "",
		assetModuleFilename: "[name]%50-[contenthash:8][ext]"
	},
	module: {
		parser: { javascript: { importMeta: { resolve: true } } },
		rules: [{ test: /\.txt$/, type: "asset/resource" }]
	}
};
