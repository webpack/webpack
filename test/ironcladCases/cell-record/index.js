"use strict";

// A `@typedef`'s field typed `Cell<T>` or `RefCell<T>` is written through a
// shared borrow as a class's is; its other fields are not.

/**
 * @typedef {object} Entry
 * @property {string} name what it is
 * @property {Cell<number>} hits how often it was read
 */

/** @typedef {{ size: number, seen: RefCell<number[]> }} Page */

/**
 * @param {Borrowed<Entry>} entry read, its count written
 * @returns {string} its name
 */
const read = (entry) => {
	entry.hits++;
	return entry.name;
};

/**
 * @param {Borrowed<Page>} page read, what it saw written
 */
const see = (page) => {
	page.seen.push(page.size);
};

/**
 * @param {Borrowed<Page>} page read, and written where it may not be
 */
const resize = (page) => {
	page.size = 2;
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @type {Entry} */
		const entry = { name: "a", hits: 0 };
		entry.hits++;
		read(entry);
		see({ size: 1, seen: [] });
		resize({ size: 1, seen: [] });
	}
};
