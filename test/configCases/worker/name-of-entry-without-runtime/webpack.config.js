"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	{
		target: "web",
		entry: {
			main: "./index.js",
			worker: "./worker.js"
		},
		output: {
			filename: "[name].js"
		},
		optimization: {
			runtimeChunk: "single"
		}
	},
	{
		target: "web",
		entry: {
			main: "./index.js",
			shared: "./shared.js",
			worker: { import: "./worker.js", dependOn: "shared" }
		},
		output: {
			filename: "depend-on-[name].js",
			chunkFilename: "depend-on-[id].js"
		}
	}
];
