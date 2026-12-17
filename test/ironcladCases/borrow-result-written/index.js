"use strict";

// `first` hands back a borrow of `items`, so while `item` lives, writing to
// `items` is Rust's E0502 and assigning its field E0506.

/**
 * @param {Borrowed<{ list: { id: number }[] }>} items the items
 * @returns {{ id: number }} the first one
 */
const first = (items) => items.list[0];

module.exports.run = () => {
	/** @type {Mutable<{ list: { id: number; }[]; }>} */
	const items = { list: [{ id: 1 }] };
	const item = first(items);
	items.list.push({ id: 2 });
	items.list = [];
	void item.id;
};
