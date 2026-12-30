"use strict";

// Functions passed as values: closures, callbacks written in place and
// top-level functions, called through a parameter typed as a function.

/** @import { f64, i32 } from "../../../tooling/ironclad/ironclad" */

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
 * @param {i32} count how many times
 * @param {(at: i32) => i32} step what each time gives
 * @returns {i32} the sum, twice, through another function
 */
function twiceSumOf(count, step) {
	return sumOf(count, step) * 2;
}

/**
 * @param {i32} value a number
 * @returns {i32} its square
 */
function square(value) {
	return value * value;
}

/**
 * @param {i32} n how many
 * @returns {i32} sums over a top-level function, a callback and a closure
 */
function sums(n) {
	const offset = 10;
	let seen = 0;
	/**
	 * @param {i32} at a position
	 * @returns {i32} it moved by the offset, counted
	 */
	const shifted = (at) => {
		seen++;
		return at + offset;
	};
	const a = sumOf(n, square);
	const b = sumOf(n, (at) => at * offset);
	const c = twiceSumOf(n, shifted);
	return a + b * 1000 + c * 1000000 + seen * 100000000;
}

/**
 * @param {string} text a text
 * @param {(code: i32) => boolean} keep which code units to keep
 * @returns {string} the text with only them
 */
function keepOnly(text, keep) {
	let kept = "";
	for (let i = 0; i < text.length; i++) {
		if (keep(text.charCodeAt(i))) kept += text.slice(i, i + 1);
	}
	return kept;
}

/**
 * @param {string} text a text
 * @param {i32} least the smallest code unit kept
 * @returns {string} its code units from the least on
 */
function upper(text, least) {
	return keepOnly(text, (code) => code >= least);
}

/**
 * @param {(value: f64) => f64} apply a function
 * @param {f64} value a number
 * @returns {f64} the function applied twice
 */
function twice(apply, value) {
	return apply(apply(value));
}

/**
 * @param {f64} scale a factor
 * @returns {f64} a closure scaling by it, applied twice
 */
function scaledTwice(scale) {
	return twice((value) => value * scale, 1.5);
}

/**
 * @param {i32} count how many times
 * @param {(at: i32) => void} visit what to run each time
 * @returns {void}
 */
function each(count, visit) {
	for (let i = 0; i < count; i++) visit(i);
}

/**
 * @param {i32} n how many
 * @returns {i32} a sum a closure returning nothing kept
 */
function visited(n) {
	let total = 0;
	each(n, (at) => {
		total += at;
	});
	return total;
}

module.exports = { scaledTwice, sums, upper, visited };
