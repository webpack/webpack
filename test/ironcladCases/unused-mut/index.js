"use strict";

// Rust's `unused_mut`: a `let mut` nothing needed `mut` for is a warning. A
// reassignment, a write through it or a method taking `&mut self` needs it; a
// method taking `&self` does not, which only a run tells.

module.exports.run = () => {
	/** @type {Mutable<number[]>} */
	const kept = [];
	/** @type {Mutable<number[]>} */
	const filled = [];
	filled.push(1);
	/** @type {Mutable<number>} */
	let count = 0;
	count += 1;
	/** @type {Mutable<number[]>} */
	const read = [1];
	void read.indexOf(1);
	void kept.length;
	void count;
};
