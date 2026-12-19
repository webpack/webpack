"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	{ concatenateModules: false, minimize: false },
	{ concatenateModules: true, minimize: false },
	{ concatenateModules: true, minimize: true }
].map(({ concatenateModules, minimize }) => ({
	mode: "production",
	optimization: {
		concatenateModules,
		innerGraph: true,
		usedExports: true,
		mangleExports: "size",
		minimize
	}
}));
