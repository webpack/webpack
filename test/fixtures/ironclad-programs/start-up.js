"use strict";

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

// Filled when the program loads: the compiler runs this once and keeps the result.
const TABLE = new Int32Array(3);
for (let i = 0; i < 2; i++) TABLE[i] = i + 7;
TABLE[2] = -1;

/**
 * @param {i32} index a place in the table
 * @returns {i32} the number there
 */
function at(index) {
	return TABLE[index];
}

module.exports = { at };
