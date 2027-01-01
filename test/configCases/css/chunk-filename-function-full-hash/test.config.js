"use strict";

module.exports = {
	/**
	 * @param {number} i the index of the configuration
	 * @returns {string[]} the scripts to run
	 */
	findBundle: (i) => [`./lazy${i}.js`, `./bundle${i}.js`]
};
