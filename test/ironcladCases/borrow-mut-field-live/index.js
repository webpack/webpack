"use strict";

// While `chunks` borrows `group.chunks` mutably, reading it is Rust's E0502
// and writing to it through `group` E0499; a disjoint field stays free.
module.exports.run = () => {
	/** @type {Mutable<{ chunks: number[]; size: number; }>} */
	const group = { chunks: [1, 2], size: 2 };
	/** @type {MutablyBorrowed<number[]>} */
	const chunks = group.chunks;
	void group.chunks.length;
	group.chunks.push(3);
	group.size++;
	chunks.push(4);
};
