"use strict";

// What module state in a `let` held is not freed when another value goes in, as
// a borrow of it may be left: Rust's `Box::leak`.
// leaks

// call: marks(3)
// call: marks(9)
// call: marks(2)

/** @import { i32 } from "../../../tooling/ironclad/ironclad.d.ts" */

/** @type {Uint8Array} */
let flags = new Uint8Array(2);

/**
 * @param {i32} at which mark
 * @returns {string} the marks before and after more room is made
 */
const marks = (at) => {
	const before = flags;
	if (at >= flags.length) {
		/** @type {Mutable<Uint8Array>} */
		const grown = new Uint8Array(at + 1);
		grown.set(flags);
		flags = grown;
	}
	flags[at] = 1;
	let out = `${before.length} `;
	for (let i = 0; i < flags.length; i++) out += String(flags[i]);
	return out;
};

module.exports = { marks };
