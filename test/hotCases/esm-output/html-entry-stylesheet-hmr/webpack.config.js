"use strict";

/** @import { Configuration } from "../../../../types.d.ts" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	target: "web",
	// The page is the entry; its script, named `main`, holds the test code.
	entry: { page: "./page.html" },
	output: {
		// A query of its own, which the page's `<link>` carries too.
		cssFilename: "[name].css?v=1",
		module: true,
		chunkFormat: "module",
		filename: "[name].mjs",
		chunkFilename: "[name].chunk.mjs"
	},
	experiments: {
		html: true,
		css: true
	}
};
