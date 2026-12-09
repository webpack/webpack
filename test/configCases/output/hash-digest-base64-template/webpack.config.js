"use strict";

module.exports = [
	{
		name: "base64 in a template",
		output: {
			filename: "bundle0.[contenthash:base64url].js",
			chunkFilename: "[id].[chunkhash:base64].js"
		}
	},
	{
		name: "no inline digest",
		output: {
			chunkFilename: "[id]-plain.[chunkhash].js"
		}
	},
	{
		name: "safe digest in a template",
		output: {
			filename: "bundle2.[contenthash:base64safe].js",
			chunkFilename: "[id]-plain.[chunkhash].js"
		}
	},
	{
		name: "real content hash in a template",
		mode: "production",
		output: {
			filename: "bundle3.js",
			chunkFilename: "rehash.[contenthash:base64].js"
		}
	}
];
