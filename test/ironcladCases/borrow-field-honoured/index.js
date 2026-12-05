"use strict";

// A borrow ends at its binding's last use, and covers only its own path: a
// disjoint field may be written meanwhile, and anything once it is done.
module.exports.run = () => {
	/** @mut */
	const group = { chunks: [1, 2], size: 2 };
	/** @b */
	const chunks = group.chunks;
	group.size++;
	void chunks.length;
	group.chunks.push(3);
	/** @b */
	const unused = group.chunks;
	group.chunks = [];
	void group.size;
};
