"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	target: "web",
	// The page is the entry; its script, named `main`, holds the test code.
	entry: { page: "./page.html" },
	// A query of its own, which the page's `<link>` carries too.
	output: { cssFilename: "[name].css?v=1" },
	experiments: {
		html: true,
		css: true
	}
};
