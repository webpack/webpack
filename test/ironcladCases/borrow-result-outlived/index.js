"use strict";

// The result is used after the block holding what it borrows from has ended:
// Rust's E0597, "`inner` does not live long enough".

/**
 * @param {Borrowed<{ id: number }[]>} items the items
 * @returns {{ id: number }} the first one
 */
const first = (items) => items[0];

module.exports.run = () => {
	/** @type {Mutable<{ id: number }>} */
	let item;
	{
		const inner = [{ id: 3 }];
		item = first(inner);
	}
	void item.id;
	void { item };
};
