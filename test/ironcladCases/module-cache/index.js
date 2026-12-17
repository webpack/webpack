"use strict";

// Pushed into a module-level array that nothing ever empties.
/** @type {InteriorMutable<{ id: number }[]>} */
const cache = [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		cache.push({ id: i });
	}
};
