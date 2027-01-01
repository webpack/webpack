"use strict";

// A result that borrows nothing — a new value, or a borrow from an argument
// other than the one written — and writes after the last use are all fine.

/** @typedef {{ size: number, next: Linked | null }} Linked */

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

/**
 * @param {Borrowed<Linked>} link a link
 * @returns {Linked | null} the next one
 */
const following = (link) => link.next;

/**
 * @param {Borrowed<Linked>} head the first link
 * @returns {number} how many there are: the update reads `at` after the body's last use
 */
const lengthOf = (head) => {
	let length = 0;
	for (let at = following(head); at !== null; at = following(at)) {
		length += at.size;
	}
	return length;
};

/**
 * @param {Borrowed<{ id: number }[]>} items the items
 * @returns {number} nothing, as it always fails
 */
const refuse = (items) => {
	throw new Error(`${items.length} items`);
};

/**
 * @param {{ id: number }[]} items the items, taken over
 * @returns {number} how many there were
 */
const consume = (items) => items.length;

/**
 * A call that failed while `view` borrowed `items` holds them no longer.
 * @returns {number} how many items were consumed
 */
const recovered = () => {
	const items = [{ id: 1 }];
	const view = first(items);
	try {
		refuse(items);
	} catch (_err) {
		// Nothing to undo.
	}
	void view.id;
	return consume(items);
};

module.exports.run = () => {
	/** @type {Mutable<{ id: number; }[]>} */
	const items = [{ id: 1 }];
	const copy = copyFirst(items);
	items.push({ id: 2 });
	void copy.id;
	const item = first(items);
	void item.id;
	items.push({ id: 3 });
	const last = { size: 1, next: null };
	const middle = { size: 1, next: last };
	const head = { size: 1, next: middle };
	recovered();
	if (lengthOf(head) !== 2) throw new Error("the loop lost its variable");
};
