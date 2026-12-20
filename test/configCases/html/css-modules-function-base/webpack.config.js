"use strict";

/** @type {import("webpack").Configuration} */
const config = {
	mode: "development",
	target: "web",
	devtool: false,
	externals: { fs: "commonjs fs", path: "commonjs path" },
	node: { __dirname: false },
	entry: {
		test: "./test.js",
		page: "../css-modules-literal-base/template.html"
	},
	output: { filename: "[name].js", htmlFilename: () => "index.html" },
	experiments: { html: true, css: true },
	module: {
		generator: { "css/module": { localIdentName: "scoped-[local]" } }
	}
};

module.exports = [
	config,
	{
		...config,
		output: { ...config.output, htmlFilename: () => "index[ext]" }
	}
];
