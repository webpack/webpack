"use strict";

// Rust's `Rc`: a `ReferenceCounted<T>` value has many owners, so handing it on clones it
// rather than moving it, and no owner may change its data (E0594); `Mutable<T>`
// only lets the binding be given another `Rc`.

/**
 * @param {{ id: number }} node taken by value
 * @returns {number} its id
 */
const adopt = (node) => node.id;

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @type {ReferenceCounted<{ id: number; }>} */
		const node = { id: i };
		adopt(node);
		const other = node;
		void (node.id + other.id);
		node.id = 5;
		/** @type {Mutable<ReferenceCounted<{ id: number }>>} */
		let current = { id: i };
		current = { id: i + 1 };
		void current.id;
		const plain = { id: i };
		adopt(plain);
		void plain.id;
	}
};
