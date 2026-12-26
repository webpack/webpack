"use strict";

/** @import { Configuration } from "../../../../" */

// The runtime of an entry point depending on a stylesheet is in the
// stylesheet's chunk, which has no JavaScript of its own; its script must
// still be emitted to hold that runtime.
/** @type {Configuration[]} */
module.exports = [
	{
		target: "web",
		entry: {
			style: "./style.css",
			main: { import: "./index.js", dependOn: "style" }
		},
		output: { filename: "[name].js" },
		experiments: { css: true }
	},
	{
		target: "web",
		entry: {
			style: "./style.css",
			other: { import: "./other.css", dependOn: "style" },
			main: { import: "./index.js", dependOn: "other" }
		},
		output: { filename: "chain-[name].js", cssFilename: "chain-[name].css" },
		experiments: { css: true }
	}
];
