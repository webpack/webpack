"use strict";

// `NonZeroI32`, Rust's `NonZero`: an id that is never `0`, so that one that may
// be missing keeps `0` for it and a list of either is laid out alike.

/** @import { NonZeroI32, i32 } from "../../../tooling/ironclad/ironclad" */

/** @typedef {{ id: NonZeroI32, parent: NonZeroI32 | null, last?: NonZeroI32 }} Entry */

/**
 * @param {i32} value a number
 * @returns {NonZeroI32} it, `1` in place of `0`
 */
const idOf = (value) => (value === 0 ? 1 : value);

/**
 * @param {i32} value a number
 * @returns {NonZeroI32 | null} it, `null` in place of a negative
 */
const maybeId = (value) => (value < 0 ? null : idOf(value));

/**
 * @param {NonZeroI32 | null | undefined} id an id that may be missing
 * @returns {i32} it, `0` for none
 */
const orZero = (id) => (id ? id : 0);

/**
 * @param {Borrowed<(NonZeroI32 | null)[]>} ids ids, some missing
 * @returns {string} each, `-` for a missing one
 */
const listed = (ids) => {
	let out = "";
	for (let i = 0; i < ids.length; i++) {
		const id = ids[i];
		out += id === null ? "-" : `${id}`;
	}
	return out;
};

/**
 * @param {i32} count how many ids
 * @returns {string} lists of ids, with and without missing ones
 */
function lists(count) {
	/** @type {Mutable<(NonZeroI32 | null)[]>} */
	const some = [];
	/** @type {Mutable<NonZeroI32[]>} */
	const all = [];
	for (let i = 0; i < count; i++) {
		some.push(i % 2 === 0 ? null : idOf(i));
		all.push(idOf(i));
	}
	return `${listed(some)}|${listed(all)}|${some.length}`;
}

/**
 * @param {i32} value a number
 * @returns {string} an entry's ids, computed with, compared and tested
 */
function entry(value) {
	/** @type {Mutable<Entry>} */
	const made = { id: idOf(value), parent: maybeId(value - 2) };
	const before = made.last === undefined ? "none" : "some";
	made.last = made.id;
	const { id, parent } = made;
	const sum = id - id;
	const kind = parent ? "child" : "root";
	const same = parent === id ? "same" : "other";
	return `${id} ${orZero(parent)} ${before} ${orZero(made.last)} ${sum} ${-id} ${id * 2} ${id / 2} ${id > 2} ${id === 1} ${kind} ${same}`;
}

/**
 * @param {number} value a number
 * @returns {i32} an id made of a double: `0` and a fraction stop the program
 */
function narrowed(value) {
	/** @type {NonZeroI32} */
	const id = value;
	return id;
}

/**
 * @param {NonZeroI32 | null} slot a slot, or none
 * @returns {i32} it as a column holds it, `0` for none
 */
const written = (slot) => /** @type {i32} */ (slot) | 0;

/**
 * @param {i32} value a number, `0` for none
 * @returns {string} it cast to a slot and back
 */
function slots(value) {
	const slot = /** @type {NonZeroI32 | null} */ (value);
	return `${written(slot)} ${written(null)} ${slot ? "some" : "none"}`;
}

module.exports = { entry, lists, narrowed, slots };
