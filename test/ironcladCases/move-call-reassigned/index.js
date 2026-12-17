"use strict";

// Giving a moved binding a value again makes it usable, as in Rust.

/**
 * @param {Mutable<{ size: number }>} options taken by value
 * @returns {{ size: number }} the same options, handed back
 */
const grow = (options) => {
	options.size++;
	return options;
};

module.exports.run = () => {
	/** @type {Mutable<{ size: number; }>} */
	let options = { size: 1 };
	options = grow(options);
	void options.size;
};
