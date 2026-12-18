"use strict";

// Each name a parameter pattern binds is a parameter of its own, as in
// Rust's `fn f((a, mut b): (T, T))`: a field's `Mutable<T>` marks its name.

/**
 * @param {{ list: number[], cache: Mutable<Map<number, number>> }} state what to update
 */
const update = ({ list, cache }) => {
	cache.set(1, 1);
	list.push(1);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		update({ list: [], cache: new Map() });
	}
};
