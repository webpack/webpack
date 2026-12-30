"use strict";

// A column grown as the syntax tree grows its own: `@overload`s, one copy per
// typed array, each making another of its own type by `new (array.constructor)(n)`.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @overload
 * @param {Borrowed<Uint8Array>} array the column
 * @param {number} capacity the length it needs at least
 * @returns {Uint8Array} a longer copy
 */
/**
 * @overload
 * @param {Borrowed<Int32Array>} array the column
 * @param {number} capacity the length it needs at least
 * @returns {Int32Array} a longer copy
 */
/**
 * @template {Int32Array | Uint8Array} T
 * @param {Borrowed<T>} array the column
 * @param {number} capacity the length it needs at least
 * @returns {T} a longer copy
 */
const grow = (array, capacity) => {
	/** @type {Mutable<T>} */
	// eslint-disable-next-line new-cap
	const copy = new /** @type {new (length: number) => T} */ (array.constructor)(
		Math.max(array.length * 2, capacity)
	);
	copy.set(array);
	return copy;
};

/**
 * @param {i32} count how many entries to write
 * @returns {string} the columns' lengths and a few entries
 */
const columns = (count) => {
	/** @type {Mutable<Uint8Array>} */
	let small = new Uint8Array(2);
	/** @type {Mutable<Int32Array>} */
	let wide = new Int32Array(1);
	for (let i = 0; i < count; i++) {
		if (i >= small.length) small = grow(small, i + 1);
		if (i >= wide.length) wide = grow(wide, i + 1);
		small[i] = i * 7;
		wide[i] = -i * 1000;
	}
	return `${small.length} ${wide.length} ${small[count - 1]} ${wide[count - 1]}`;
};

/**
 * @param {i32} length how long a column to make
 * @param {i32} at where to read it
 * @returns {i32} what a column filled with -1 holds there
 */
const filled = (length, at) => {
	/** @type {Mutable<Int8Array>} */
	const column = new Int8Array(length).fill(-1);
	column[0] = 5;
	return column[at];
};

module.exports = { columns, filled };
