"use strict";

// A test that changes something and whose branches both end the function alike:
// it runs all the same.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/** @type {i32} */
let count = 0;

/**
 * @returns {boolean} whether it was called often
 */
function isOften() {
	count++;
	return count > 10;
}

/**
 * @returns {void}
 */
function twice() {
	if (isOften()) return;
	if (isOften()) return;
}

/**
 * @returns {i32} a number, whatever the test says
 */
function alike() {
	if (isOften()) return 1;
	return 1;
}

/**
 * @returns {i32} how many tests ran
 */
function run() {
	twice();
	alike();
	return count;
}

module.exports = { run };
