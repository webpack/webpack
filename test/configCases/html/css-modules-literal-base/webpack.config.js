"use strict";

/** @type {import("webpack").Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	devtool: false,
	externals: { fs: "commonjs fs", path: "commonjs path" },
	node: { __dirname: false },
	entry: { test: "./test.js", page: "./template.html?variant" },
	output: { filename: "[name].js", htmlFilename: "index.html" },
	experiments: { html: true, css: true },
	module: {
		generator: { "css/module": { localIdentName: "scoped-[local]" } }
	}
};
