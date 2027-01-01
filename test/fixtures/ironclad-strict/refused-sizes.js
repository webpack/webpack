"use strict";

// A `usize` is never negative: what may be goes to one only once it is tested or
// cast, as Rust's `usize::try_from(at)` or `at as usize`, and it is never asked.

/** @import { i32, isize, usize } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {string} text a text
 * @param {usize} at an offset in it
 * @returns {i32} the character there
 */
const unitAt = (text, at) => text.charCodeAt(at);

/**
 * @param {string} text a text
 * @param {usize} from where to start
 * @returns {isize} where its `a` is, `-1` for none
 */
const find = (text, from) => text.indexOf("a", from);

/**
 * @param {string} text a text
 * @returns {usize} where its `a` is
 */
const lost = (text) => text.indexOf("a"); // refused: may be negative

/**
 * @param {string} text a text
 * @returns {i32} a character
 */
const untested = (text) => {
	const at = find(text, 0);
	return unitAt(text, at); // refused: may be negative
};

/**
 * @param {string} text a text
 * @returns {i32} a character
 */
const maybe = (text) => {
	let at = 0;
	if (text.length > 3) at = -1;
	return unitAt(text, at); // refused: may be negative
};

/**
 * @param {string} text a text
 * @returns {usize} a length
 */
const chosen = (text) => (text === "" ? -1 : text.length); // refused: may be negative

/**
 * @param {string} text a text
 * @param {usize} end where it ends
 * @returns {i32} how many
 */
const endless = (text, end) => {
	let count = 0;
	while (end >= 0) { // refused: never changes
		end--;
		count++;
	}
	return count + text.length;
};

/**
 * @param {usize} at an offset
 * @returns {boolean} whether there is none
 */
const none = (at) => at === -1; // refused: never changes

/** @typedef {{ start: usize, last: isize }} Span */

/**
 * @param {string} text a text
 * @returns {Span} where it is
 */
const spanOf = (text) => ({
	start: text.indexOf("a"), // refused: may be negative
	last: text.lastIndexOf("a")
});

/**
 * @param {string} text a text
 * @returns {usize} how many it holds
 */
const gather = (text) => {
	/** @type {Mutable<usize[]>} */
	const list = [0];
	list.push(text.indexOf("a")); // refused: may be negative
	/** @type {Mutable<Map<i32, usize>>} */
	const map = new Map();
	map.set(1, find(text, 0)); // refused: may be negative
	const span = spanOf(text);
	list.push(span.last); // refused: may be negative
	return list.length + map.size;
};

/**
 * @param {Borrowed<Span>} span a span
 * @param {string} text a text
 * @returns {i32} a character
 */
const looped = (span, text) => {
	let at = span.last;
	let sum = 0;
	for (let i = 0; i < 3; i++) {
		if (i === 1) continue;
		sum += unitAt(text, at); // refused: may be negative
		at = i;
	}
	if (span.start < 0) return 0; // refused: never changes
	return sum;
};

module.exports = {
	chosen,
	endless,
	gather,
	looped,
	lost,
	maybe,
	none,
	untested
};
