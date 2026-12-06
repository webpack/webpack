"use strict";

// Pushed into a module-level array that nothing ever empties.
/** @cell */
const cache = [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		cache.push({ id: i });
	}
};
