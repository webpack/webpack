"use strict";

// Each name a parameter pattern binds is a parameter of its own, as in
// Rust's `fn f(Parts { list, cache }: Parts)`: a borrowed record lends each.

/**
 * @param {{ list: number[], cache: Map<number, number> }} state what to update, taken over
 */
const update = ({ list, cache }) => {
	cache.set(1, 1);
	list.push(1);
};

/**
 * @param {Borrowed<{ list: number[] }>} state what the caller keeps
 */
const peek = ({ list }) => {
	list.push(1);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		update({ list: [], cache: new Map() });
		peek({ list: [] });
	}
};
