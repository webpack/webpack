"use strict";

// `let x;` takes its first assignment's type, as Rust's does: an `i32` here,
// which `Infinity` never is, so every run would stop; it is refused instead.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} code a unit
 * @returns {number} its digit, or `Infinity` past the digits
 */
function digit(code) {
	let value;
	if (code >= 48 && code <= 57) value = code - 48;
	else value = Infinity;
	return value;
}

module.exports = { digit };
