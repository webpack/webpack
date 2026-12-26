"use strict";

module.exports.oneName = { get: () => "z" };
module.exports.reservedWord = { get: () => "if" };
module.exports.threeNames = {
	/**
	 * @param {number} index how many names came before
	 * @returns {string} a name, the same three again and again
	 */
	get: (index) => ["z", "a", "b"][index % 3]
};
