"use strict";

/** @import { Configuration } from "../../../../" */

module.exports = {
	/**
	 * @param {number} i the index of the configuration
	 * @param {Configuration} options its options
	 * @returns {string} the bundle to run
	 */
	findBundle: (i, options) => `./${options.name}/main.js`
};
