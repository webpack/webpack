"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	target: "web",
	output: {
		module: true,
		chunkFormat: "module",
		filename: "[name].mjs",
		chunkFilename: "[name].chunk.mjs"
	},
	module: {
		generator: {
			html: {
				// Opt the HTML module into the DOM-patch HMR path even
				// though it isn't reached as a compilation entry.
				extract: true
			}
		}
	},
	experiments: {
		html: true
	}
};
