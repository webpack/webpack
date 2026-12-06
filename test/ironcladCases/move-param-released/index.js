"use strict";

// Rust's `fn adopt(child: T)`: the owner takes the child and lets go of it when
// it is disposed.
/** @cell */
const owner = { children: /** @type {{ id: number }[]} */ ([]) };

/**
 * @move child
 * @param {{ id: number }} child owned by `owner` from now on
 */
const adopt = (child) => {
	owner.children.push(child);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		adopt({ id: i });
	}
};

module.exports.dispose = () => {
	owner.children.length = 0;
};
