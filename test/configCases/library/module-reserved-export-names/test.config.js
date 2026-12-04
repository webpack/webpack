"use strict";

module.exports = {
	/**
	 * @param {number} index configuration index
	 * @returns {string} bundle filename
	 */
	findBundle(index) {
		return `main-${index}.mjs`;
	}
};
