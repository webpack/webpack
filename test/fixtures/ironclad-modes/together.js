"use strict";

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */
/** @import { Borrowed, Mutable, MutablyBorrowed } from "../../../tooling/ironclad/markers" */

// Owned and plain code in one file, each calling the other.

const LIMIT = 3;
const VOWELS = new Set(["a", "e", "i", "o", "u"]);

class Counter {
	/**
	 * @param {string} name what it counts
	 */
	constructor(name) {
		/** @type {string} */
		this.name = name;
		/** @type {i32} */
		this.count = 0;
	}

	/**
	 * @param {i32} by how many more
	 * @returns {i32} how many it has now
	 */
	add(by) {
		this.count += by;
		return this.count;
	}
}

/**
 * @param {i32} unit a character
 * @returns {boolean} whether it is a digit
 */
const isDigit = (unit) => unit >= 48 && unit <= 57;

/**
 * @param {MutablyBorrowed<Counter>} counter what counts
 * @param {string} text a text
 * @returns {i32} how many digits it had seen after that
 */
const countDigits = (counter, text) => {
	for (let i = 0; i < text.length; i++) {
		if (isDigit(text.charCodeAt(i))) counter.add(1);
	}
	return counter.count;
};

/**
 * @param {Borrowed<string[]>} words words
 * @returns {string} the longest ones of them, as plain code writes each
 */
const longest = (words) => {
	let text = "";
	for (const word of words) if (word.length > LIMIT) text += label(word);
	return text;
};

// A class that is owned somewhere is owned wherever it is given away.
/**
 * @param {string} name a name
 * @returns {Counter} a counter
 */
function counterOf(name) {
	return new Counter(name);
}

const seen = [];

/**
 * @param {string} word a word
 * @returns {string} it, in brackets
 */
const label = (word) => {
	seen.push({ word, vowels: [...word].filter((it) => VOWELS.has(it)) });
	return `[${word}]`;
};

const describeAll = (...counters) =>
	counters.map(({ name, count }) => ({ name, count }));

module.exports = {
	LIMIT,
	digits: () => {
		const counter = counterOf("digits");
		countDigits(counter, "a1b22");
		return [countDigits(counter, "333"), describeAll(counter, new Counter("none"))];
	},
	isSame: () => counterOf("a") instanceof Counter && isDigit(50),
	words: () => [longest(["one", "three", "seventeen"]), seen.splice(0)]
};
