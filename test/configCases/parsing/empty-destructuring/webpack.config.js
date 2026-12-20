"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	{ concatenateModules: false, minimize: false },
	{ concatenateModules: true, minimize: false },
	{ concatenateModules: true, minimize: true }
].map(({ concatenateModules, minimize }, i) => ({
	mode: "production",
	output: {
		chunkFilename: `chunk-${i}.[id].js`
	},
	optimization: {
		concatenateModules,
		mangleExports: "size",
		minimize
	}
}));
