"use strict";

// Numbers as text and parameters the compiler refuses, each with why.

/** @import { i32, u64 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {u64} value a 64-bit unsigned number
 * @returns {string} it in decimal
 */
function unsigned(value) {
	return String(value);
}

/**
 * @param {i32} values numbers, written without `...`
 * @returns {i32} how many
 */
function untypedRest(...values) {
	return values.length;
}

/**
 * @returns {i32} a parameter taken apart
 */
function apart([first]) {
	return first;
}

module.exports = { apart, unsigned, untypedRest };
