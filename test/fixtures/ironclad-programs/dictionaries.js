"use strict";

// A `Record<string, V>` as a dictionary, Rust's `HashMap`: made by
// `Object.create(null)`, written and read by key, its keys listed.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */
/**
 * @param {string[]} names names
 * @returns {Record<string, string>} each lowercased name, to the name
 */
const adjusted = (names) => {
	/**
	 * @type {Mutable<Record<string, string>>}
	 */
	const table = Object.create(null);
	for (const name of names) table[name.toLowerCase()] = name;
	return table;
};

const ADJUST = adjusted(["altGlyph", "clipPath"]);

/** @type {Record<string, string>} */
const ESCAPES = { $: "&#36;", "<": "&lt;", 9: "&#57;" };

/** @type {Record<string, string>} */
const DEFAULTS = Object.assign(Object.create(null), {
	opacity: "1",
	"vector-effect": "none"
});
/**
 * @param {string} name a name
 * @returns {i32} what the dictionary gives
 */
function lookup(name) {
	const found = ADJUST[name];
	const keys = [...Object.keys(ADJUST), "x"];
	const escaped = ESCAPES[name];
	const fallback = DEFAULTS[name];
	return (
		(found === undefined ? 0 : found.length) * 10 +
		keys.length +
		(escaped === undefined ? 0 : escaped.length * 1000) +
		(fallback === undefined ? 0 : fallback.length * 100000)
	);
}

/**
 * @returns {i32} a record's keys, which only a dictionary lists yet: unreached
 */
function recordKeys() {
	const point = { x: 1 };
	return Object.keys(point).length;
}

/**
 * @param {string} text a text
 * @param {string} separator a separator
 * @returns {string} its pieces, each in brackets after how many there are
 */
function pieces(text, separator) {
	const parts = text.split(separator);
	let out = String(parts.length);
	for (const part of parts) out += "[" + part + "]";
	return out;
}

module.exports = { lookup, pieces };
