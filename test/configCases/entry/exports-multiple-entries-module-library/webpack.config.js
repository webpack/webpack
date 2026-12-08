"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	target: "node14",
	entry: {
		main: "./index.js",
		library: { import: ["./a.js", "./b.js"], library: { type: "module" } }
	},
	output: {
		module: true,
		filename: "[name].mjs"
	},
	optimization: {
		avoidEntryIife: true,
		usedExports: false
	}
};
