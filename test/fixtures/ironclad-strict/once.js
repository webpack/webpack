"use strict";

// `FnOnce<F>`, as in Rust: called or handed on at most once on every path.

// call: run(-1)
// call: run(4)
// call: run(12)

/**
 * @param {FnOnce<(code: i32) => i32>} done what finishes
 * @param {i32} code how it ended
 * @returns {i32} what it answered
 */
const finish = (done, code) => {
	if (code < 0) return done(0);
	if (code > 9) {
		code = done(9);
	} else {
		code = done(code);
	}
	return code;
};

/**
 * @param {FnOnce<(code: i32) => i32>} done handed on
 * @param {i32} code how it ended
 * @returns {i32} what it answered
 */
const handOn = (done, code) => finish(done, code);

/**
 * @param {i32} code how it ended
 * @returns {i32} each answer added up
 */
const run = (code) => {
	let total = 0;
	for (let i = 0; i < 3; i++) {
		/** @type {FnOnce<(by: i32) => i32>} */
		const add = (by) => by + i;
		total += add(code);
	}
	/** @type {FnOnce<(by: i32) => i32>} */
	const last = (by) => by * 2;
	/** @returns {i32} what it answered */
	const once = () => last(code);
	return total + once() + handOn((by) => by + 1, code);
};

module.exports = { run };
