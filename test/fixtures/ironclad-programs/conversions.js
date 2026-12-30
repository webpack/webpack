"use strict";

/** @import { i32, i64, u8, u32, u64, f32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {number} value any number
 * @returns {i32} JavaScript's ToInt32 of it
 */
function toInt32(value) {
	return value | 0;
}

/**
 * @param {i32} a one integer
 * @param {i32} b another
 * @returns {i32} a mix of the integer operators
 */
function integers(a, b) {
	let result = Math.imul(a, b) ^ (a << 3) ^ (b >> 1) ^ ~a;
	result -= -a;
	result *= 3;
	result = ++result + --result;
	/** @type {u8} */
	const low = result & 0xff;
	return result + low + (a > 0 || !(b > 0) ? 1 : -2);
}

/**
 * @param {u32} a an unsigned integer
 * @param {u32} b another
 * @returns {boolean} whether `a` is below `b`, unsigned
 */
function below(a, b) {
	return a < b && a % 2 === 0;
}

/**
 * @param {i64} a a large integer
 * @param {i64} b another, not zero
 * @returns {i64} a mix of the 64-bit operators
 */
function wide(a, b) {
	const sum = BigInt.asIntN(64, BigInt(a) * b + a / b - (a % b));
	return a >= b ? sum : -sum + BigInt(7) + 1n;
}

/**
 * @param {u64} a an unsigned large integer
 * @returns {u64} it, kept unsigned
 */
function wideUnsigned(a) {
	return BigInt.asUintN(64, a);
}

/**
 * @param {i32} a an integer
 * @param {u32} b an unsigned integer
 * @param {i64} c a large integer
 * @returns {number} each converted to a number and summed
 */
function toNumber(a, b, c) {
	return Number(c) + Number(BigInt(a)) + Number(BigInt(b)) + Number(b) + +a;
}

/**
 * @param {number} x a number
 * @param {number} y another
 * @returns {number} a mix of `Math`
 */
function maths(x, y) {
	return (
		Math.sqrt(Math.abs(x)) +
		Math.floor(x) -
		Math.ceil(y) +
		Math.trunc(x * y) +
		Math.min(x, y) * Math.max(x, -y)
	);
}

/**
 * @param {number} x a number
 * @param {u8} small a byte
 * @returns {f32} a single-precision result
 */
function single(x, small) {
	/** @type {f32} */
	const rounded = Math.fround(x);
	/** @type {f32} */
	const scaled = Math.fround(Math.fround(rounded * rounded) - -rounded);
	/** @type {f32} */
	const widened = small;
	const sum = Math.fround(Math.fround(scaled / 3) + widened);
	return sum > rounded ? Math.fround(scaled) : rounded;
}

/**
 * @param {i32} n how many times
 * @returns {void}
 */
function nothing(n) {
	for (;;) {
		if (n <= 0) return;
		n = n - 1;
	}
}

/**
 * @param {i32} n a count
 * @returns {i32} it, after calling a function that returns nothing
 */
function callsNothing(n) {
	nothing(n);
	return n;
}

module.exports = {
	below,
	callsNothing,
	integers,
	maths,
	nothing,
	single,
	toInt32,
	toNumber,
	wide,
	wideUnsigned
};
