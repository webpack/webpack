"use strict";

// Each name a parameter pattern binds is a parameter of its own, as in
// Rust's `fn f((a, mut b): (T, T))`.

/**
 * @param {{ list: number[], cache: Map<number, number> }} state what to update
 */
const update = ({ list, /** @mut */ cache }) => {
	cache.set(1, 1);
	list.push(1);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		update({ list: [], cache: new Map() });
	}
};
