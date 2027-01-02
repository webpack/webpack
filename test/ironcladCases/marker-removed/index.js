"use strict";

// `Mutable<T>` and a lifetime-less `Owned<T>` say nothing on a parameter, which
// its function owns anyhow: each is refused.

/**
 * @param {Mutable<number[]>} list taken over
 */
const empty = (list) => {
	list.length = 0;
};

/**
 * @param {Owned<{ size: number }>} input taken over
 * @returns {Owned<number[], "a">} a list, with a lifetime
 */
const taken = (input) => [input.size];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) empty(taken({ size: 1 }));
};
