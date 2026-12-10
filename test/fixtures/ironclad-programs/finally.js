"use strict";

// The HTML tokenizer's `tokenize`: a `try` whose `finally` lets the input go,
// and the string methods its scans use.

/** @typedef {number} i32 */

class Reader {
	constructor() {
		this._source = "";
		this.runs = 0;
	}

	/**
	 * @mut this
	 * @param {string} input the input
	 * @param {i32} pos where to start
	 * @returns {i32} where it ended
	 */
	run(input, pos) {
		try {
			return this._run(input, pos);
		} finally {
			this._source = "";
			this.runs++;
		}
	}

	/**
	 * @mut this
	 * @param {string} input the input
	 * @param {i32} pos where to start
	 * @returns {i32} where it ended
	 */
	_run(input, pos) {
		this._source = input;
		return pos + input.length;
	}

	/**
	 * @returns {i32} how much input it still holds
	 */
	kept() {
		return this._source.length;
	}
}

/**
 * @param {string} input the input
 * @returns {i32} what a run returns, and what its `finally` left
 */
function run(input) {
	/** @mut */
	const reader = new Reader();
	const end = reader.run(input, 1);
	return end * 100 + reader.kept() * 10 + reader.runs;
}

/**
 * @param {i32} n a number
 * @returns {i32} what a `finally` adds after its block falls through
 */
function fallthrough(n) {
	let total = 0;
	try {
		total = n * 2;
	} finally {
		total += 1;
	}
	return total;
}

/**
 * @param {i32} n a number
 * @returns {i32} what nested `finally` blocks give, a return's value taken before they run
 */
function nested(n) {
	let log = 0;
	try {
		try {
			if (n > 2) return log + 100;
			log += 1;
		} finally {
			log += 10;
		}
	} finally {
		log += 1000;
	}
	return log;
}

/**
 * @param {string} text a text
 * @param {string} search what to find
 * @returns {i32} whether the lowercased text includes it from its second unit, and its length
 */
function lowered(text, search) {
	const lower = text.toLowerCase();
	return (lower.includes(search, 1) ? 1000 : 0) + lower.length;
}

module.exports = { fallthrough, lowered, nested, run };
