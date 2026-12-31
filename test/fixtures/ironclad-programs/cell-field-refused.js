"use strict";

// `cell-field.js` without the `Cell`: the same shape, whose write is refused.

/** @import { Borrowed, i32 } from "../../../tooling/ironclad/ironclad" */

/** @typedef {{ name: string, reads: i32 }} Token */

/**
 * @param {Borrowed<Token>} token a token
 * @returns {i32} how often it was read
 */
const read = (token) => {
	// @ts-expect-error a borrow is read-only
	token.reads += 1;
	return token.reads;
};

/**
 * @returns {i32} how often it was read
 */
const run = () => {
	/** @type {Token} */
	const token = { name: "a", reads: 0 };
	read(token);
	return read(token);
};

module.exports = { run };
