"use strict";

/** @import { Configuration } from "../../../../" */

/**
 * @param {boolean} concatenateModules whether modules are concatenated
 * @returns {Configuration} the configuration
 */
const config = (concatenateModules) => ({
	mode: "production",
	optimization: {
		minimize: false,
		concatenateModules
	}
});

/** @type {Configuration[]} */
module.exports = [config(false), config(true)];
