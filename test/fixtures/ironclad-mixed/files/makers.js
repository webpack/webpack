/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { Borrowed, i32, Mutable } from "../../../../tooling/ironclad/ironclad" */

/** @typedef {(value: i32) => i32} Change */
/** @typedef {{ name: string, add: Change, scale?: Change }} Changes */

/**
 * @param {i32} value a number
 * @returns {i32} twice that
 */
const twice = (value) => value * 2;

/**
 * @param {i32} by how much is added
 * @param {boolean} isScaled whether it scales too
 * @returns {Changes} functions in a record
 */
const changesBy = (by, isScaled) =>
	isScaled
		? { name: `by ${by}`, add: (value) => value + by, scale: twice }
		: { name: "one", add: () => 1 };

/**
 * @param {i32} value a number
 * @returns {i32} half that
 */
const half = (value) => value >> 1;

/**
 * @returns {Change[]} functions of the top level in an array
 */
const changesOf = () => [twice, half, twice];

/**
 * @returns {Map<string, Change>} the same by name
 */
const changesByName = () => {
	/** @type {Mutable<Map<string, Change>>} */
	const made = new Map();
	made.set("twice", twice);
	made.set("half", half);
	return made;
};

/**
 * @param {i32} count how many
 * @returns {Changes[]} that many records, each adding its place
 */
const recordsOf = (count) => {
	/** @type {Mutable<Changes[]>} */
	const made = [];
	for (let i = 0; i < count; i++) {
		const by = i;
		const name = `at ${by}`;
		made.push({ name, add: (value) => value + by + name.length });
	}
	return made;
};

/**
 * @param {Changes} changes what dynamic code has
 * @returns {Changes} it
 */
const same = (changes) => changes;

/**
 * @param {(changes: Changes) => void} take what gets some
 * @returns {void}
 */
const giveChanges = (take) => {
	take(changesBy(3, true));
	take(changesBy(4, false));
};

module.exports = {
	changesBy,
	changesByName,
	changesOf,
	giveChanges,
	half,
	recordsOf,
	same,
	twice
};
