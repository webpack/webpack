"use strict";

// A key a dictionary or map has not gives `undefined`, for functions and values of several
// types too; a value read stays the reader's when the entry is replaced.

// call: functions()
// call: fromMap()
// call: several()
// call: optional()

/** @import { Borrowed, Mutable } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {number} value a number
 * @returns {number} the next
 */
const next = (value) => value + 1;

/**
 * @returns {number} a function found and one missing
 */
const functions = () => {
	/** @type {Record<string, (value: number) => number>} */
	const table = { next };
	const found = table["next"];
	const missing = table["other"];
	return (found ? found(2) : 0) * 10 + (missing ? missing(2) : 7);
};

/**
 * @returns {number} the same of a map, and cast to one it has
 */
const fromMap = () => {
	/** @type {Mutable<Map<string, (value: number) => number>>} */
	const map = new Map();
	map.set("next", next);
	const missing = map.get("other");
	const found = /** @type {(value: number) => number} */ (map.get("next"));
	return found(4) * 10 + (missing === undefined ? 7 : missing(2));
};

/**
 * @param {string | number | undefined} value a value
 * @returns {string} its text
 */
const textOf = (value) => (value === undefined ? "none" : String(value));

/**
 * @returns {string} values of several types, one replaced once read
 */
const several = () => {
	/** @type {Mutable<Record<string, string | number>>} */
	const table = { a: `x${String(3)}`, b: 2 };
	const before = table["a"];
	table["a"] = `y${String(4)}`;
	const after = table["a"];
	const number = table["b"];
	const missing = table["c"];
	return `${textOf(before)} ${textOf(after)} ${textOf(number)} ${textOf(missing)}`;
};

/**
 * @returns {number} entries that may be `undefined` themselves
 */
const optional = () => {
	/** @type {Record<string, number | undefined>} */
	const table = { a: 1, b: undefined };
	const given = table["a"];
	const absent = table["b"];
	const missing = table["c"];
	return (
		(given === undefined ? 5 : given) +
		(absent === undefined ? 50 : absent) +
		(missing === undefined ? 500 : missing)
	);
};

module.exports = { fromMap, functions, optional, several };
