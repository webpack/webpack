"use strict";

// For the migration report: a function of each kind, and what it needs.

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} value a number
 * @returns {i32} its square
 */
function square(value) {
	return value * value;
}

/**
 * @param {i32} value a number
 */
function returns(value) {
	return value + 1;
}

function parameters(first, second) {
	return first + second;
}

/**
 * @param {i32} value a number
 * @returns {boolean} whether it is zero
 */
const loose = (value) => {
	return value == 0;
};

class Counter {
	constructor() {
		/** @type {i32} */
		this.count = 0;
	}

	/**
	 * @returns {i32} how many so far
	 */
	next() {
		return ++this.count;
	}

	add(value) {
		this.count += value;
	}
}

module.exports.assigned = () => 1;
module.exports.square = square;
