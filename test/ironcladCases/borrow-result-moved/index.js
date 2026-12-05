"use strict";

// Moving what a live result borrows from is Rust's E0505.

/**
 * @borrow items
 * @param {{ id: number }[]} items the items
 * @returns {{ id: number }} the first one
 */
const first = (items) => items[0];

/**
 * @param {{ id: number }[]} items taken by value
 * @returns {number} how many there are
 */
const consume = (items) => items.length;

module.exports.run = () => {
	const items = [{ id: 1 }];
	const item = first(items);
	consume(items);
	void item.id;
};
