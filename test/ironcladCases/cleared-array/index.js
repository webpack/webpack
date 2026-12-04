"use strict";

// Cached, then the cache is emptied.
const cache = /** @mut */ [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		cache.push({ id: i });
	}
	cache.length = 0;
};
