"use strict";

module.exports = {
	// The case reads the code webpack generates.
	unminified: true,
	/**
	 * @param {number} index compiler index
	 * @returns {string} bundle containing the runtime assertions
	 */
	findBundle(index) {
		return `bundle${index}.js`;
	}
};
