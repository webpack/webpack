"use strict";

module.exports = {
	mode: "development",
	target: "node",
	output: {
		assetModuleFilename: "[name].[contenthash:base64url:8][ext]"
	},
	module: {
		rules: [{ test: /\.txt$/, type: "asset/resource" }]
	}
};
