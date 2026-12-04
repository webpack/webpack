"use strict";

// Disposing the owner forgets to release what was moved into it.
const owner = { children: /** @type {{ id: number }[]} */ ([]), closed: false };

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		owner.children.push(/** @move */ { id: i }); // violation
	}
};

module.exports.dispose = () => {
	owner.closed = true;
};
