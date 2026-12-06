"use strict";

// From lib/util/cleverMerge.js's shape: a cache under a module-level key holds
// what is stored into it, and what that holds, as a Rust `static` would — a
// warning, not a leak. Under a short-lived key, the entry dies with its key.
/** @cell */
const cache = new WeakMap();
const KEY = {};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @mut */
		let byProperty = cache.get(KEY);
		if (byProperty === undefined) {
			byProperty = new Map();
			cache.set(KEY, byProperty);
		}
		byProperty.set(`key-${i}`, { value: i });
		cache.set({ short: i }, { lived: i });
	}
};
