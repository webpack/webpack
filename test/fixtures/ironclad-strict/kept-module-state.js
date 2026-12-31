"use strict";

// Typed `RawPointer<T>`, module state frees nothing it held, as Rust's
// `static mut X: *mut T`: the source says that it leaks.
// leaks

// call: grow(3)
// call: grow(5)

/** @import { i32 } from "../../../tooling/ironclad/ironclad.d.ts" */

/** @type {RawPointer<Uint8Array>} */
let flags = new Uint8Array(2);

/**
 * @param {i32} size how many
 * @returns {string} the old length, read once it is replaced, and the new
 */
const grow = (size) => {
	const before = flags;
	flags = new Uint8Array(size);
	return `${before.length} ${flags.length}`;
};

module.exports = { grow };
