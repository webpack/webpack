"use strict";

// The caller keeps what it moved away, which Rust would reject as a use after
// move: the owner lets go, yet the value lives on.
/** @type {InteriorMutable<{ children: { id: number; }[]; }>} */
const owner = { children: /** @type {{ id: number }[]} */ ([]) };
/** @type {InteriorMutable<{ id: number }[]>} */
const stillMine = [];

/**
 * @param {Owned<{ id: number }>} child owned by `owner` from now on
 */
const adopt = (child) => {
	owner.children.push(child);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const child = { id: i };
		adopt(child);
		stillMine.push(child);
	}
};

module.exports.dispose = () => {
	owner.children.length = 0;
};
