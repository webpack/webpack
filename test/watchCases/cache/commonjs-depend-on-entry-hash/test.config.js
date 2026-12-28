"use strict";

module.exports = {
	/**
	 * @param {number} index compiler index
	 * @returns {string[]} the bundle holding the assertions, built by the first compiler
	 */
	findBundle(index) {
		return index === 0 ? ["./bundle.js"] : [];
	}
};
