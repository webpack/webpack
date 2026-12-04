"use strict";

// A promise that never settles is not a root: once nothing refers to it, its
// executor's closures go with it.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const request = { i }; // freed
		new Promise(() => request); // freed
	}
};
