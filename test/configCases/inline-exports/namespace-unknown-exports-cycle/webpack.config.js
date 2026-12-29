"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [true, false].map((inlineExports) => ({
	mode: "production",
	optimization: {
		concatenateModules: false,
		inlineExports,
		minimize: false
	}
}));
