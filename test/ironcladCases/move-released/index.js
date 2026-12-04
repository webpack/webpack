"use strict";

// Ownership moves into `owner`, which lets go when it is disposed.
const owner = /** @mut */ { children: /** @type {{ id: number }[]} */ ([]) };

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		owner.children.push(/** @move */ { id: i });
	}
};

module.exports.dispose = () => {
	owner.children.length = 0;
};
