"use strict";

/** @type {import("webpack").Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	devtool: false,
	externals: { fs: "commonjs fs", path: "commonjs path" },
	node: { __dirname: false },
	entry: {
		test: "./test.js",
		page: "../css-modules-base-fragments/query.html?x=1"
	},
	output: { filename: "[name].js", htmlFilename: "query.html?x=1" },
	experiments: { html: true, css: true },
	module: {
		generator: { "css/module": { localIdentName: "scoped-[local]" } }
	}
};
