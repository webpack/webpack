"use strict";

// What `linked.js` requires: a function, a class, a constant, an enum and a
// table filled by this file's own top-level code.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

const LIMIT = 40;

const Color = { Red: 1, Green: 2 };

const SQUARES = new Int32Array(8);
for (let i = 0; i < 8; i++) SQUARES[i] = i * i;

/**
 * @param {i32} a a number
 * @param {i32} b another
 * @returns {i32} their sum
 */
function add(a, b) {
	return a + b;
}

class Counter {
	constructor() {
		this.count = 0;
	}

	/**
	 * @mut this
	 * @param {i32} by how much to add
	 * @returns {i32} the count after it
	 */
	bump(by) {
		this.count = add(this.count, by);
		return this.count;
	}
}

/**
 * @param {string} text a text
 * @returns {string} it, or `-` for none: a string another file is given back
 */
function orDash(text) {
	if (text !== "") return text;
	return "-";
}

// Another name for the function, which a file requiring it calls by.
const orHyphen = orDash;

module.exports = { Color, Counter, LIMIT, SQUARES, add, orDash, orHyphen };
