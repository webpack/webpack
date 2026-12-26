"use strict";

/** @import { Configuration } from "../../../../" */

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
		lib: { import: "./page.html", library: { type: "commonjs2" } }
	},
	output: {
		filename: "[name].js"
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
