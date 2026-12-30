"use strict";

// Numbers written and read as text, `Math`, and rest parameters.

/** @import { f64, i32, i64, u8, u32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} value a number
 * @param {u32} wide an unsigned one
 * @param {i64} big a 64-bit one
 * @returns {string} each written in decimal
 */
function written(value, wide, big) {
	/** @type {u8} */
	const small = 200;
	return (
		String(value) +
		"," +
		wide.toString() +
		"," +
		String(big) +
		"," +
		String(small) +
		"," +
		String(value > 0) +
		"," +
		String("text") +
		"," +
		big.toString() +
		"," +
		(value / 4).toString()
	);
}

/**
 * @param {string} text a text
 * @param {i32} radix a radix, `0` for none
 * @returns {f64} what `parseInt` reads
 */
function parsed(text, radix) {
	return radix === 0 ? parseInt(text) : parseInt(text, radix);
}

/**
 * @param {f64} value a number
 * @returns {f64} what `Math` makes of it
 */
function maths(value) {
	return (
		Math.round(value) * 1000000 +
		Math.sign(value) * 100000 +
		Math.abs(Math.floor(value)) * 1000 +
		Math.trunc(Math.hypot(value, 3)) * 10 +
		Number(Math.clz32(Math.abs(value) | 0)) +
		Math.sin(value) +
		Math.pow(2, value) +
		Math.atan2(value, 2) +
		Math.PI
	);
}

/**
 * @param {f64} value a number
 * @returns {f64} rounded as `Math.round` rounds
 */
function rounded(value) {
	return Math.round(value);
}

/**
 * @param {f64} value a number
 * @returns {i32} what `Number`'s tests and `isNaN` tell, as bits
 */
function tested(value) {
	let bits = 0;
	if (Number.isNaN(value)) bits |= 1;
	if (isNaN(value)) bits |= 2;
	if (Number.isFinite(value)) bits |= 4;
	if (isFinite(value)) bits |= 8;
	if (Number.isInteger(value)) bits |= 16;
	if (Number.isSafeInteger(value)) bits |= 32;
	return bits;
}

/**
 * @param {i32} first a number
 * @param {...i32} rest more of them
 * @returns {i32} the first, then how many more and their sum
 */
function summed(first, ...rest) {
	let total = 0;
	for (const value of rest) total += value;
	return first * 10000 + rest.length * 1000 + total;
}

/**
 * @param {i32} value a number
 * @returns {i32} what calls passing a rest parameter none, one and more give
 */
function rests(value) {
	return summed(value) + summed(value, 1) + summed(value, 1, 2, 3);
}

module.exports = { maths, parsed, rests, rounded, tested, written };
