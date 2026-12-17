"use strict";

// Every entry added during the run is deleted before it ends: nothing is held.
/** @type {InteriorMutable<Map<string, string>>} */
const cache = new Map();

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		cache.set(`key-${i}`, `value-${i}`);
	}
	for (let i = 0; i < 3; i++) {
		cache.delete(`key-${i}`);
	}
};
