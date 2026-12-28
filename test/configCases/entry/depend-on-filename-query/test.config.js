"use strict";

module.exports = {
	/**
	 * @param {number} index compiler index
	 * @returns {string} the entry depending on the other one
	 */
	findBundle(index) {
		return `./main/${index}.js`;
	}
};
