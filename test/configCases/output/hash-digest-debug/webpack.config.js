"use strict";

module.exports = ["base99", "base99", "base64"].map((hashDigest, index) => ({
	name: `debug-${index}`,
	mode: "development",
	target: "node",
	devtool: false,
	optimization: { realContentHash: index === 2 },
	output: {
		hashFunction: "debug",
		hashDigest,
		filename:
			index === 0 ? "debug0.js" : `debug${index}.[fullhash:base64url:24].js`,
		chunkFilename: [
			"plain.[id].js",
			"chunk.[id].[fullhash:base64url:24].[chunkhash:base64url:24].js",
			"content.[id].[contenthash:base64:24].js"
		][index]
	}
}));
