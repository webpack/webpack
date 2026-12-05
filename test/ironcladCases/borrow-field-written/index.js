"use strict";

// While `chunks` borrows `group.chunks`, assigning that field is Rust's E0506
// and pushing to it E0502; both happen before the borrow's last use.
module.exports.run = () => {
	/** @mut */
	const group = { chunks: [1, 2], size: 2 };
	/** @b */
	const chunks = group.chunks;
	group.chunks.push(3);
	group.chunks = [];
	void chunks.length;
};
