"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	externals: { fs: "commonjs fs", path: "commonjs path" },
	node: { __dirname: false },
	devtool: false,
	entry: {
		test: "./test.js",
		about: "./about.html",
		index: "./index.html",
		rescan: "./rescan.html",
		"base-remote": "./base-remote.html",
		"base-local": "./base-local.html"
	},
	output: { filename: "[name].js" },
	experiments: { html: true, css: true },
	module: {
		generator: {
			"css/auto": { localIdentName: "scoped-[local]" },
			"css/module": { localIdentName: "scoped-[local]" }
		},
		rules: [{ test: /by-rule\.css$/, type: "css/module" }]
	}
};
