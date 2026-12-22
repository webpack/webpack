"use strict";

module.exports.customNames = {
	reset() {},
	consider() {},
	sort() {},
	/**
	 * @param {number} index name index
	 * @returns {string} the name
	 */
	get(index) {
		return `custom${index}`;
	}
};
