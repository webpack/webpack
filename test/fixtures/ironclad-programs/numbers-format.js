"use strict";

// Doubles written as text, `String`, `toFixed` and `toPrecision`, digit for
// digit as V8 writes them; and text read as doubles, as V8 reads it.

/** @import { f64, i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {f64} value a number
 * @returns {string} it as `String` writes it
 */
function shortest(value) {
	return String(value);
}

/**
 * @param {f64} value a number
 * @param {i32} digits digits after the point
 * @returns {string} it as `toFixed` writes it
 */
function fixed(value, digits) {
	return value.toFixed(digits);
}

/**
 * @param {f64} value a number
 * @param {i32} digits significant digits
 * @returns {string} it as `toPrecision` writes it
 */
function precise(value, digits) {
	return value.toPrecision(digits);
}

/**
 * @param {string} text a text
 * @returns {f64} what `Number` reads
 */
function number(text) {
	return Number(text);
}

/**
 * @param {string} text a text
 * @returns {f64} what `parseFloat` reads
 */
function float(text) {
	return parseFloat(text);
}

/**
 * @param {string} text a text
 * @returns {f64} what `parseInt` reads
 */
function integer(text) {
	return parseInt(text);
}

module.exports = { fixed, float, integer, number, precise, shortest };
