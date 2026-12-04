"use strict";

// Pushed into a module-level array that nothing ever empties.
const cache = /** @mut */ [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		cache.push({ id: i });
	}
};
