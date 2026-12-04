"use strict";

// Cached, then the cache is emptied.
const cache = [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		cache.push({ id: i }); // freed
	}
	cache.length = 0;
};
