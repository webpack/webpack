"use strict";

// Rust's `unsafe`: a `static mut` may be changed inside it, and is E0133
// outside. `@unsafe` on a function is `fn f() { unsafe { … } }`: safe to call,
// its body unchecked for what Rust lifts there, and listed as having run.

/** @type {Mutable<number[]>} */
const counts = [];

/**
 * @unsafe
 * @param {number} value what to record
 */
const record = (value) => {
	counts.push(value);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		record(i);
		counts.push(i);
	}
};
