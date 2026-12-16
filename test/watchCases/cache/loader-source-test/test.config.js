"use strict";

module.exports = {
	restartCompiler: true,
	/**
	 * @param {number} index configuration index
	 * @returns {string} bundle for the corresponding source condition
	 */
	findBundle: (index) => `./bundle-${index === 0 ? "string" : "regexp"}.js`
};
