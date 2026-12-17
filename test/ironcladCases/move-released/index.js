"use strict";

// Ownership moves into `owner`, which lets go when it is disposed.
/** @type {InteriorMutable<{ children: { id: number; }[]; }>} */
const owner = { children: /** @type {{ id: number }[]} */ ([]) };

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		owner.children.push({ id: i });
	}
};

module.exports.dispose = () => {
	owner.children.length = 0;
};
