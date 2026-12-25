"use strict";

/** @import { Configuration } from "../../../../" */

// The program assigns a string, never a template, and an empty one is a value like
// any other: it puts nothing in front of the filename.

/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "development",
	devtool: false,
	entry: {
		bundle0: "./index.js",
		empty: "./empty.js",
		templated: "./templated.js",
		urldep: "./urldep.js",
		badscheme: "./badscheme.js",
		rulepath: "./rulepath.js",
		constbind: "./constbind.js",
		letbind: "./letbind.js",
		constlate: "./constlate.js",
		constjoined: "./constjoined.js"
	},
	optimization: { chunkIds: "named", runtimeChunk: false },
	module: {
		rules: [
			{
				test: /ruled\.txt$/,
				type: "asset/resource",
				generator: { publicPath: "https://rule.example.com/" }
			},
			{ test: /\.txt$/, type: "asset/resource" }
		]
	},
	output: {
		module: true,
		chunkFormat: "module",
		filename: "[name].mjs",
		publicPath: "https://example.com/configured/",
		assetModuleFilename: "[name][ext]",
		chunkFilename: "[name].mjs"
	}
};
