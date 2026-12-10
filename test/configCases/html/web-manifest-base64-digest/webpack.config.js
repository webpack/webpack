"use strict";

module.exports = {
	target: "web",
	entry: "./page.html",
	experiments: { html: true },
	externals: { fs: "commonjs fs" },
	node: { __dirname: false },
	output: {
		assetModuleFilename: "[name].[contenthash:base64][ext]",
		hashFunction: "md4"
	}
};
