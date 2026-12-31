"use strict";

// A record has no place for a count of its holders: only a class is counted.

/** @import { i32, ReferenceCounted } from "../../../tooling/ironclad/ironclad" */

/** @typedef {{ list: i32[] }} Hooks */

/**
 * @returns {i32} how many
 */
const run = () => {
	/** @type {ReferenceCounted<Hooks>} */ // refused: `ReferenceCounted<Hooks>` counts who holds an instance of a class, as Rust's `Rc`: declare `Hooks` as one
	const hooks = { list: [1, 2] };
	return hooks.list.length;
};

module.exports = { run };
