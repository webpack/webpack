"use strict";

// A borrow ends at its binding's last use, and covers only its own path: a
// disjoint field may be written meanwhile, and anything once it is done.
module.exports.run = () => {
	/** @type {Mutable<{ chunks: number[]; size: number; }>} */
	const group = { chunks: [1, 2], size: 2 };
	/** @type {Borrowed<number[]>} */
	const chunks = group.chunks;
	group.size++;
	void chunks.length;
	group.chunks.push(3);
	/** @type {Borrowed<number[]>} */
	const unused = group.chunks;
	group.chunks = [];
	void group.size;
};
