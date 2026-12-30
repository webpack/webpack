"use strict";

// `replace` with a function, and closures of methods passed as values.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const LETTER = /[a-z]/g;

/**
 * @param {string} text a text
 * @returns {string} its letters doubled, each counted
 */
function doubled(text) {
	let count = 0;
	const out = text.replace(LETTER, (letter) => {
		count++;
		return letter + letter;
	});
	return count === 0 ? out : out + "!";
}

/**
 * @param {string} text a text
 * @returns {string} its first `key=value` swapped, reading the groups
 */
function swapped(text) {
	return text.replace(/(\w+)=(\w+)/, (match, key, value) => value + "=" + key);
}

/**
 * @param {string} text a text
 * @returns {string} the text with each empty match marked
 */
function marked(text) {
	return text.replace(/x*/g, (match) => "[" + match + "]");
}

class Scale {
	/**
	 * @param {i32} factor a factor
	 */
	constructor(factor) {
		this.factor = factor;
	}

	/**
	 * @param {i32} count how many
	 * @returns {i32} a sum a closure of this method gives through a function value
	 */
	sum(count) {
		return sumOf(count, (at) => at * this.factor);
	}

	/**
	 * @param {i32} count how many
	 * @param {(at: i32) => i32} step what each gives
	 * @returns {i32} the sum, scaled by the factor
	 */
	scaled(count, step) {
		return sumOf(count, step) * this.factor;
	}

	/**
	 * @param {i32} count how many
	 * @returns {i32} sums through a closure nested in another, passed twice
	 */
	nested(count) {
		/**
		 * @param {i32} times how often
		 * @returns {i32} a sum
		 */
		const outer = (times) => {
			/**
			 * @param {i32} at a position
			 * @returns {i32} it scaled
			 */
			const inner = (at) => at * this.factor + times;
			return sumOf(count, inner) + sumOf(times, inner);
		};
		return outer(2) + this.scaled(count, (at) => at + 1);
	}

	/**
	 * @param {string} text a text
	 * @returns {string} its digits repeated by the factor
	 */
	repeated(text) {
		return text.replace(/\d/g, (digit) => {
			let out = "";
			for (let i = 0; i < this.factor; i++) out += digit;
			return out;
		});
	}
}

/**
 * @param {i32} count how many times
 * @param {(at: i32) => i32} step what each time gives
 * @returns {i32} the sum of what it gave
 */
function sumOf(count, step) {
	let total = 0;
	for (let i = 0; i < count; i++) total += step(i);
	return total;
}

/**
 * @param {i32} factor a factor
 * @param {i32} count how many
 * @returns {i32} what a method's closure summed
 */
function scaledSum(factor, count) {
	const scale = new Scale(factor);
	return scale.sum(count);
}

/**
 * @param {i32} factor a factor
 * @param {string} text a text
 * @returns {string} what a method's replacing closure made
 */
function scaledDigits(factor, text) {
	const scale = new Scale(factor);
	return scale.repeated(text);
}

/**
 * @param {i32} n how many
 * @returns {i32} a sum over `Array.from(items, fn)`
 */
function fromItems(n) {
	/**
	 * @type {Mutable<i32[]>}
	 */
	const items = [];
	for (let i = 0; i < n; i++) items.push(i);
	const tripled = Array.from(items, (item, at) => item * 3 + at);
	let total = 0;
	for (const item of tripled) total += item;
	return total;
}

/**
 * @param {i32} factor a factor
 * @param {i32} count how many
 * @returns {i32} what nested method closures summed
 */
function nestedSum(factor, count) {
	const scale = new Scale(factor);
	return scale.nested(count);
}

/**
 * @param {string} text a text
 * @returns {string} each run of `a` from where the last ended, replaced
 */
function sticky(text) {
	return text.replace(/a/gy, (match) => match + "!");
}

/**
 * @param {string} match the reference as written
 * @param {string | undefined} hex its hexadecimal digits, if written so
 * @param {string | undefined} decimal its decimal digits, if written so
 * @returns {string} which digits it has
 */
const reference = (match, hex, decimal) =>
	hex === undefined ? "d" + decimal : "x" + hex;

/**
 * @param {string} text a text
 * @returns {string} each reference named by a top-level function, twice over
 */
function references(text) {
	const once = text.replace(/&#(?:x([\da-f]+)|(\d+));/g, reference);
	return once.replace(/&#(?:x([\da-f]+)|(\d+));/g, reference);
}

/**
 * @param {string} text a text
 * @param {string} mark what follows each vowel
 * @returns {string} each vowel marked by a closure named
 */
function vowels(text, mark) {
	/**
	 * @param {string} vowel a vowel
	 * @returns {string} it marked
	 */
	const marking = (vowel) => vowel + mark;
	return text.replace(/[aeiou]/g, marking);
}

module.exports = {
	doubled,
	references,
	vowels,
	nestedSum,
	sticky,
	fromItems,
	marked,
	scaledDigits,
	scaledSum,
	swapped
};
