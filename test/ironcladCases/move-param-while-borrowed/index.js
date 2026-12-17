"use strict";

// Rust's "cannot move out of a borrowed value": a shared borrower hands what it
// was only lent to a function that takes ownership.
/** @type {InteriorMutable<{ children: { id: number; }[]; }>} */
const owner = { children: /** @type {{ id: number }[]} */ ([]) };

/**
 * @param {Owned<{ id: number }>} child owned by `owner` from now on
 */
const adopt = (child) => {
	owner.children.push(child);
};

/**
 * @param {Borrowed<{ id: number }>} child lent for the call
 */
const inspect = (child) => {
	adopt(child);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		inspect({ id: i });
	}
};

module.exports.dispose = () => {
	owner.children.length = 0;
};
