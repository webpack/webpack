"use strict";

const fs = require("fs");
const path = require("path");

/** @type {import("webpack").Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	externals: { fs: "commonjs fs", path: "commonjs path" },
	node: { __dirname: false },
	devtool: false,
	entry: {
		test: "./test.js",
		external: "./external.html",
		relative: "./relative.html",
		ignored: "./ignored.html",
		late: "./late.html",
		rescan: "./rescan.html",
		empty: "./empty.html",
		hash: "./hash.html",
		self: "./self.html",
		file: "./file.html",
		query: "./query.html?x=1",
		"unicode-space": "./unicode-space.html",
		template: "./template.html",
		noscript: "./noscript.html",
		target: "./target.html",
		data: `data:text/html;base64,${fs.readFileSync(path.join(__dirname, "external.html")).toString("base64")}`,
		invalid: "./invalid.html",
		"data-base": "./data-base.html",
		"javascript-base": "./javascript-base.html",
		"vbscript-base": "./vbscript-base.html"
	},
	output: { filename: "[name].js" },
	experiments: { html: true, css: true },
	module: {
		generator: { "css/module": { localIdentName: "scoped-[local]" } },
		rules: [{ test: /style\.css$/, type: "css/module" }]
	}
};
