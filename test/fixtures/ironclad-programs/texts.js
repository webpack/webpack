"use strict";

// Reads string constants another file declares.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const { CSS, KINDS, MARKUP, measured, weight } = require("./texts-constants");

/**
 * @param {readonly string[]} words words, only read
 * @returns {i32} their total length
 */
function lengthOf(words) {
	let total = 0;
	for (const word of words) total += word.length;
	return total;
}

/**
 * @param {string} kind a kind of source
 * @returns {i32} 1 for CSS, 2 for another known kind, else a length
 */
function kindOf(kind) {
	if (kind === CSS) return 1;
	const measure = measured(kind);
	/** @type {{ length: i32 }} */
	const copy = { length: measure.length };
	if (copy.length === 0) return 0;
	/** @type {string[]} */
	const words = [kind, MARKUP];
	return KINDS.has(kind) ? 2 : lengthOf(words) + weight(2) * 100;
}

module.exports = { kindOf };
