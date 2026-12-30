/** @ironclad strict */

"use strict";

/** @import { NonZeroI32, f64, i32, u8 } from "../../../../tooling/ironclad/ironclad" */

const LIMIT = 100;
const Kind = { NONE: 0, WORD: 1, DIGIT: 2 };

/**
 * @param {i32} a a number
 * @param {i32} b another
 * @returns {i32} what divides both
 */
function gcd(a, b) {
	while (b !== 0) {
		const rest = a % b;
		a = b;
		b = rest;
	}
	return a;
}

/**
 * @param {f64} a a number
 * @param {number} b another
 * @returns {f64} their mean
 */
const mean = (a, b) => (a + b) / 2;

/**
 * @param {i32} value a number
 * @returns {boolean} whether it is even
 */
function isEven(value) {
	return (value & 1) === 0;
}

/**
 * @param {boolean} value a boolean
 * @returns {boolean} the other one
 */
function not(value) {
	return !value;
}

/**
 * @param {i32} value a number
 * @param {i32} step how much is added
 * @returns {i32} the sum
 */
function advance(value, step = 2) {
	return value + step;
}

let count = 0;

/**
 * @returns {i32} how many times it was called
 */
function tick() {
	count++;
	return count;
}

/**
 * @returns {void}
 */
function reset() {
	count = 0;
}

/**
 * @param {u8} byte a byte
 * @returns {i32} it with its bits turned
 */
function flip(byte) {
	return byte ^ 255;
}

module.exports = {
	Kind,
	LIMIT,
	advance,
	flip,
	gcd,
	isEven,
	mean,
	not,
	reset,
	tick
};
