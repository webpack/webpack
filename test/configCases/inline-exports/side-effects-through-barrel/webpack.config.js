"use strict";

/** @import { Configuration } from "../../../../" */

/**
 * @param {number} index config index
 * @param {boolean} concatenateModules concatenateModules
 * @returns {Configuration} config
 */
const config = (index, concatenateModules) => ({
	mode: "production",
	output: {
		filename: `bundle.${index}.js`
	},
	optimization: {
		concatenateModules,
		inlineExports: true,
		minimize: false
	}
});

/** @type {Configuration[]} */
module.exports = [config(0, true), config(1, false)];
