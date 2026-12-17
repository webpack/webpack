"use strict";

// The owner forgets what was moved into it when it is disposed.
/** @type {InteriorMutable<{ children: { id: number; }[]; closed: boolean; }>} */
const owner = {
	children: /** @type {{ id: number }[]} */ ([]),
	closed: false
};

/**
 * @param {Owned<{ id: number }>} child owned by `owner` from now on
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
	owner.closed = true;
};
