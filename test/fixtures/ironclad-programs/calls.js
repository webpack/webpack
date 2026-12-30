"use strict";

/** @import { i32, i64, u8 } from "../../../tooling/ironclad/ironclad" */

/** @type {u8} */
const BASE = 10;
const LIMIT = 46;
const SCALE = 0.5;
const BIG = -9007199254740993n;
const VERBOSE = false;

/**
 * @param {i32} n which Fibonacci number
 * @returns {i32} the Fibonacci number, computed recursively
 */
function fib(n) {
	if (n < 2) return n;
	return fib(n - 1) + fib(n - 2);
}

/**
 * @param {i32} n a non-negative integer
 * @returns {boolean} whether it is even, asked of `isOdd`
 */
function isEven(n) {
	return n === 0 ? true : isOdd(n - 1);
}

/**
 * @param {i32} n a non-negative integer
 * @returns {boolean} whether it is odd, asked of `isEven`
 */
function isOdd(n) {
	return n === 0 ? false : isEven(n - 1);
}

/**
 * @param {i32} n an integer
 * @returns {i32} how many digits it has in `BASE`
 */
function digits(n) {
	let count = 1;
	let rest = n < 0 ? -n : n;
	while (rest >= BASE) {
		rest = (rest / BASE) | 0;
		count++;
	}
	return count;
}

/**
 * @param {i32} n which Fibonacci number, clamped to `LIMIT`
 * @returns {number} it, scaled, with its digit count
 */
function report(n) {
	const clamped = n > LIMIT ? LIMIT : n;
	const value = fib(clamped);
	return Number(value) * SCALE + Number(digits(value)) + (VERBOSE ? 1.0 : 0.25);
}

/**
 * @param {i64} offset what to add
 * @returns {i64} `BIG` moved by it
 */
function shifted(offset) {
	return BIG + offset;
}

module.exports = { digits, fib, isEven, isOdd, report, shifted };
