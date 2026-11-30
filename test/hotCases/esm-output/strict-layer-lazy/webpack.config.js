"use strict";

/** @import { Configuration } from "../../../../" */

// A module of a type other than `javascript/auto` has the layer at the end of
// its identifier, so in the layer `strict` it reads like a strict importer's proxy.
/** @type {Configuration} */
module.exports = {
	mode: "development",
	output: {
		module: true,
		chunkFormat: "module",
		filename: "[name].mjs",
		chunkFilename: "[name].chunk.mjs"
	},
	module: {
		rules: [
			{ test: /loose\.js$/, layer: "strict" },
			{ test: /module\.js$/, type: "javascript/dynamic" }
		]
	},
	experiments: {
		layers: true,
		lazyCompilation: {
			entries: false
		}
	}
};
