"use strict";

/** @type {import("webpack").Configuration} */
module.exports = {
	mode: "production",
	target: "web",
	devtool: false,
	externals: { fs: "commonjs fs", path: "commonjs path" },
	node: { __dirname: false },
	entry: { test: "./test.js", page: "./page.html" },
	output: {
		filename: "[name].js",
		htmlFilename: "[name].[contenthash:base64url:8].html"
	},
	experiments: { html: true, css: true },
	module: {
		generator: { "css/module": { localIdentName: "scoped-[local]" } }
	},
	optimization: { minimize: false }
};
