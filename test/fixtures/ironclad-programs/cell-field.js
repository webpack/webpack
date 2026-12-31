"use strict";

// A `Cell` field is written through a shared borrow, as Rust's `Cell::set`.

/** @import { Borrowed, Cell, i32 } from "../../../tooling/ironclad/ironclad" */

/** @typedef {{ name: string, reads: Cell<i32> }} Token */

/**
 * @param {Borrowed<Token>} token a token
 * @returns {i32} how often it was read
 */
const read = (token) => {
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
