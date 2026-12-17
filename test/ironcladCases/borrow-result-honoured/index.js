"use strict";

// A result that borrows nothing — a new value, or a borrow from an argument
// other than the one written — and writes after the last use are all fine.

/**
 * @param {Borrowed<{ id: number }[]>} items the items
 * @returns {{ id: number }} a copy of the first one
 */
const copyFirst = (items) => ({ id: items[0].id });

/**
 * @param {Borrowed<{ id: number }[]>} items the items
 * @returns {{ id: number }} the first one
 */
const first = (items) => items[0];

module.exports.run = () => {
	/** @type {Mutable<{ id: number; }[]>} */
	const items = [{ id: 1 }];
	const copy = copyFirst(items);
	items.push({ id: 2 });
	void copy.id;
	const item = first(items);
	void item.id;
	items.push({ id: 3 });
};
