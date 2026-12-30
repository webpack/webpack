"use strict";

// A function the compiler refuses, reached only when asked for: with the
// `stubs` option it stays a trap, as the HTML parser's visitors do for now.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @returns {i32} what an unsupported pattern gives
 */
function unsupported() {
	const [[inner]] = [[1]];
	return inner;
}

/**
 * @param {i32} flag 1 to reach the refused function
 * @returns {i32} 2, or what the refused function gives
 */
function run(flag) {
	return flag === 1 ? unsupported() : 2;
}

module.exports = { run };
