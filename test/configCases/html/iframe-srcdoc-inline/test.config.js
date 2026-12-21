"use strict";

module.exports = {
	/**
	 * @param {number} i config index
	 * @returns {string[]} bundles to run
	 */
	findBundle(i) {
		return i === 0 ? ["test.js"] : [];
	}
};
