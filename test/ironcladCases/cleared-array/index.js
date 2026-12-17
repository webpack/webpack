"use strict";

// Cached, then the cache is emptied.
/** @type {InteriorMutable<{ id: number }[]>} */
const cache = [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		cache.push({ id: i });
	}
	cache.length = 0;
};
