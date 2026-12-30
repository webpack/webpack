"use strict";

// A file only a function requires, whose top-level code refuses, is left out:
// the function requiring it refuses, which matters only where it is reached.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @returns {i32} what the file left out gives, never asked for
 */
function unreached() {
	const { refused } = require("./lazy-refused");
	return refused();
}

/**
 * @param {string} key a key
 * @returns {string} its entry, made where it is missing: a string the map copies rather than lends
 */
function entry(key) {
	/** @type {Mutable<Map<string, string>>} */
	const names = new Map();
	for (let i = 0; i < 3; i++) {
		let name = names.get(key);
		if (name === undefined) {
			name = `${key}!`;
			names.set(key, name);
		}
	}
	const found = names.get(key);
	return found === undefined ? "" : found;
}

module.exports = { entry };
