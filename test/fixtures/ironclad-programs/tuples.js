"use strict";

// Tuples, Rust's `(A, B)`: array literals typed `[A, B]`, read by index and
// taken apart in a `for…of`, over a list made for the loop too.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */
/**
 * @param {i32} n a number
 * @returns {i32} what tuples give
 */
function tuples(n) {
	/** @type {[i32, string][]} */
	const pairs = [
		[n, "a"],
		[2, "bc"]
	];
	let total = 0;
	for (const [count, text] of pairs) total += count * text.length;
	for (const [count, text] of /** @type {[i32, string][]} */ ([
		[1, "x"],
		[3, "yy"]
	])) {
		total += count + text.length;
	}
	/** @type {[i32, string]} */
	const one = [5, "xyz"];
	return total + one[0] + one[1].length;
}

module.exports = { tuples };
