"use strict";

// Static methods keep their class, their `this` and what a program writes over
// them: they stay dynamic, and so does each function calling one.

class Text {
	/**
	 * @param {string} text a text
	 */
	constructor(text) {
		this.text = text;
	}

	/**
	 * @param {string} text a text
	 * @returns {Text} an instance of the class it is called on
	 */
	static of(text) {
		return new this(text);
	}

	/**
	 * @param {string} text a text
	 * @returns {number} how many spaces it has
	 */
	static spaces(text) {
		let count = 0;
		for (let i = 0; i < text.length; i++) {
			if (text.charCodeAt(i) === 32) count++;
		}
		return count;
	}
}

class Loud extends Text {}

/**
 * @param {string} text a text
 * @returns {number} how many units it has but spaces
 */
const letters = (text) => {
	let count = 0;
	for (let i = 0; i < text.length; i++) {
		if (text.charCodeAt(i) !== 32) count++;
	}
	return count;
};

/**
 * @param {string} text a text
 * @returns {number} its spaces, as the class counts them now
 */
const spaces = (text) => {
	let count = 0;
	for (let i = 0; i < 2; i++) count += Text.spaces(text);
	return count;
};

exports.counts = () => {
	const before = [letters("a b c"), spaces("a b c"), Loud.spaces(" ")];
	const { spaces: kept } = Text;
	Text.spaces = () => 40;
	const after = [spaces("a b c"), Loud.spaces(" "), kept("  ")];
	Text.spaces = kept;
	return [...before, ...after];
};

exports.makes = () => [
	Text.of("a") instanceof Loud,
	Loud.of("a") instanceof Loud,
	Loud.of("b").text,
	Text.spaces.name
];
