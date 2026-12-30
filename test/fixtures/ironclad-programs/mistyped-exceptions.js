"use strict";

// What the checker refuses to throw: anything but an error.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} value a number
 * @returns {i32} it, or a number thrown
 */
function thrown(value) {
	if (value < 0) throw value;
	return value;
}

module.exports = { thrown };
