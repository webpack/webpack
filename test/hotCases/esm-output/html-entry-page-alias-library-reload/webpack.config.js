"use strict";

/** @import { Configuration } from "../../../../types.d.ts" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	target: "web",
	// The page is the entry; its script, named `main`, holds the test code.
	// A library name for the same page, listed after it, keeps the page's
	// JavaScript, but the page-only name still reloads on an edit.
	entry: {
		page: "./page.html",
		lib: { import: "./page.html", library: { type: "module" } }
	},
	output: {
		module: true,
		chunkFormat: "module",
		filename: "[name].mjs",
		chunkFilename: "[name].chunk.mjs"
	},
	experiments: {
		html: true
	},
	plugins: [
		{
			// The harness gives every build a library; here only `lib` has one.
			apply(compiler) {
				compiler.options.output.library = undefined;
			}
		}
	]
};
