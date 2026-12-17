"use strict";

// Disposing the owner forgets to release what was moved into it.
/** @type {InteriorMutable<{ children: { id: number; }[]; closed: boolean; }>} */
const owner = { children: /** @type {{ id: number }[]} */ ([]), closed: false };

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		owner.children.push({ id: i });
	}
};

module.exports.dispose = () => {
	owner.closed = true;
};
