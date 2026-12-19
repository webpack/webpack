"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
const base = {
	target: ["web", "node"],
	devtool: false,
	mode: "development",
	experiments: {
		css: true
	},
	output: {
		module: true,
		filename: "[name].mjs",
		chunkFilename: "[name].mjs"
	},
	optimization: {
		minimize: false,
		splitChunks: {
			cacheGroups: {
				separate: {
					test: /style2/,
					chunks: "all",
					filename: "separate.mjs",
					enforce: true
				}
			}
		}
	}
};

/** @type {Configuration[]} */
module.exports = [
	{ name: "web", ...base },
	{ name: "node", ...base }
];
