"use strict";

// Classes whose static methods are not the functions they are declared with.

class Replaced {
	/**
	 * @returns {number} one
	 */
	static one() {
		return 1;
	}

	/**
	 * @returns {number} two
	 */
	static two() {
		return 2;
	}
}

/**
 * @returns {number} ten
 */
const ten = () => 10;

Replaced.one = ten;

module.exports = { Replaced };
