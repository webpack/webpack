"use strict";

/** Names longer than the ones they replace. */
module.exports.longNames = {
	/**
	 * @param {number} index the name slot
	 * @returns {string} its name
	 */
	get(index) {
		return `customLong_${index}`;
	}
};
