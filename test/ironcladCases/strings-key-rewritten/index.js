"use strict";

// One key rewritten each pass: the cache holds one key and one value at the end,
// so only those two strings are reported.
/** @cell */
const cache = new Map();

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		cache.set(`key-${0}`, `value-${i}`);
	}
};
