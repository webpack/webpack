"use strict";

// A static method compiles as a function does, and is named as it is written.

class Text {
	/**
	 * @param {string} text a text
	 * @returns {number} how many units it has
	 */
	static units(text) {
		return text.length;
	}

	/**
	 * @param {string} text a text
	 * @returns {string} what no type says
	 */
	static same(text) {
		return this.units(text) === 0 ? "" : text;
	}

	static untyped(text) {
		return text;
	}
}

/**
 * @param {string} text a text
 * @returns {number} its units twice
 */
const twice = (text) => 2 * Text.units(text);

/**
 * @param {string} text a text
 * @returns {string} it
 */
const passed = (text) => Text.untyped(text);

module.exports = { passed, twice };
