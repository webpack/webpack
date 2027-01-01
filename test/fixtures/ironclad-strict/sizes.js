"use strict";

// Lengths and offsets are `usize`, one that may be `-1` an `isize`: tested, or
// cast once it is known, it is an offset as any other.

// call: run("banana")
// call: run("xyz")
// call: run("")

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

class Cursor {
	/**
	 * @param {string} text what it is in
	 */
	constructor(text) {
		/** @type {string} */
		this.text = text;
		/** @type {usize} */
		this.position = 0;
		/** @type {isize} */
		this.last = -1;
	}

	/**
	 * @returns {boolean} whether there was one more `a`
	 */
	next() {
		const at = find(this.text, this.position);
		if (at === -1) return false;
		this.last = at;
		this.position = at + 1;
		return true;
	}

	/**
	 * @returns {i32} the last one found, its character
	 */
	unit() {
		return this.last >= 0 ? unitAt(this.text, this.last) : 0;
	}
}

/**
 * @param {string} text a text
 * @returns {usize} past its last `a`, its length without one
 */
const pastLast = (text) => {
	const at = text.lastIndexOf("a");
	if (at < 0) return text.length;
	return at + 1;
};

/**
 * @param {string} text a text
 * @returns {usize} its first `a`, or its end
 */
const firstOrEnd = (text) => {
	let at = find(text, 0);
	if (at === -1) at = text.length;
	return at;
};

/**
 * @param {string} text a text
 * @returns {i32} the character at its `a`
 */
const known = (text) => {
	const at = find(text, 0);
	const isThere = at !== -1;
	return isThere ? unitAt(text, /** @type {usize} */ (at)) : -1;
};

/**
 * @param {string} message what is wrong
 * @returns {never} never returns
 */
const fail = (message) => {
	throw new Error(message);
};

/** @typedef {{ start: usize, last: isize }} Span */

/**
 * @param {string} text a text
 * @param {usize} end where to stop
 * @returns {usize} the offsets of its `a`, added up
 */
const sum = (text, end) => {
	/** @type {Mutable<Span[]>} */
	const spans = [];
	let at = find(text, 0);
	while (at !== -1 && at < end) {
		spans.push({ start: at, last: at === 1 ? -1 : at });
		at = find(text, at + 1);
	}
	let total = 0;
	for (const span of spans) {
		const { last } = span;
		if (last >= 0) total += unitAt(text, last);
		switch (span.start) {
			case 1:
				total++;
				break;
			default:
				total += span.start;
		}
	}
	const last = text.lastIndexOf("a");
	if (spans.length > 0) {
		if (last < 0) fail("none");
		total += unitAt(text, last);
	}
	return total;
};

/**
 * @param {string} text a text
 * @returns {number} all of it
 */
const run = (text) => {
	/** @type {Mutable<Cursor>} */
	const cursor = new Cursor(text);
	let count = 0;
	while (cursor.next()) count++;
	return (
		count * 1000000 +
		cursor.unit() * 1000 +
		pastLast(text) * 100 +
		firstOrEnd(text) * 10 +
		known(text) +
		sum(text, text.length)
	);
};

module.exports = { run };
