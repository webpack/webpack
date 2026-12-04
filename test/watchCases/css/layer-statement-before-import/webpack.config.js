"use strict";

module.exports = /** @type {import("../../../../").Configuration} */ ({
	mode: "development",
	target: "web",
	devtool: false,
	cache: { type: "memory" },
	output: {
		filename: "bundle.js",
		cssFilename: "bundle.css"
	},
	experiments: { css: true },
	node: { __dirname: false }
});
