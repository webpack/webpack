"use strict";

// Module state in a `let`: numbers, a boolean and a string a function changes
// between calls, as Rust's `static mut`.

/** @import { f64, i32 } from "../../../tooling/ironclad/ironclad" */

let calls = 0;
let total = 0.5;
let seen = false;
let last = "none";

/**
 * @param {i32} value a value
 * @param {string} name its name
 * @returns {string} what the module state holds after this call
 */
function record(value, name) {
	calls++;
	++calls;
	total += value;
	if (value > 2) seen = true;
	const before = last;
	last = name;
	last += "!";
	return (
		before +
		"/" +
		last +
		"/" +
		String(calls) +
		"/" +
		String(total) +
		"/" +
		String(seen)
	);
}

/**
 * @returns {void}
 */
function reset() {
	last = "none";
}

module.exports = { record, reset };
