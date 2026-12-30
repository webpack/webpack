"use strict";

// Errors the compiler refuses: `instanceof` past the program's classes.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} value a number
 * @returns {i32} a number tested against no class
 */
function tested(value) {
	try {
		if (value < 0) throw new Error("negative");
		return value;
	} catch (err) {
		if (err instanceof Map) return -1;
		return -2;
	}
}

/**
 * @param {i32} value a number
 * @returns {i32} an error tested against what is no class name
 */
function member(value) {
	try {
		if (value < 0) throw new Error("negative");
		return value;
	} catch (err) {
		if (err instanceof globalThis.Map) return -1;
		return -2;
	}
}

module.exports = { member, tested };
