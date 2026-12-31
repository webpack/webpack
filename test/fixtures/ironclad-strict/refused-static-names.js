"use strict";

// A static method is compiled under its class's name and its own joined by `$`, so two
// that would share one name are refused, never mixed up.

class Text$first {
	/**
	 * @returns {number} a number
	 */
	static size() {
		return 1;
	}
}

class Text {
	/**
	 * @returns {number} another number
	 */
	static first$size() {
		return 2;
	}
}

/**
 * @returns {number} the first
 */
const one = () => Text$first.size(); // refused: is compiled under its two names joined by `$`

/**
 * @returns {number} the second
 */
const two = () => Text.first$size(); // refused: is compiled under its two names joined by `$`

module.exports = { one, two };
