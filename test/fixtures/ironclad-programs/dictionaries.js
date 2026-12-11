"use strict";

// A `Record<string, V>` as a dictionary, Rust's `HashMap`: made by
// `Object.create(null)`, written and read by key, its keys listed.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */
/**
 * @param {string[]} names names
 * @returns {Record<string, string>} each lowercased name, to the name
 */
const adjusted = (names) => {
	/**
	 * @type {Record<string, string>}
	 * @mut
	 */
	const table = Object.create(null);
	for (const name of names) table[name.toLowerCase()] = name;
	return table;
};

const ADJUST = adjusted(["altGlyph", "clipPath"]);
/**
 * @param {string} name a name
 * @returns {i32} what the dictionary gives
 */
function lookup(name) {
	const found = ADJUST[name];
	const keys = [...Object.keys(ADJUST), "x"];
	return (found === undefined ? 0 : found.length) * 10 + keys.length;
}

/**
 * @returns {i32} a record's keys, which only a dictionary lists yet: unreached
 */
function recordKeys() {
	const point = { x: 1 };
	return Object.keys(point).length;
}

module.exports = { lookup };
