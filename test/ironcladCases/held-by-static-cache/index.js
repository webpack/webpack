"use strict";

// From lib/util/cleverMerge.js's shape: a cache under a module-level key holds
// what is stored into it, and what that holds, as a Rust `static` would — a
// warning, not a leak. Under a short-lived key, the entry dies with its key.
/** @type {InteriorMutable<WeakMap<{ short?: number }, Map<string, { value: number }> | { lived: number }>>} */
const cache = new WeakMap();
const KEY = {};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @type {Mutable<Map<string, { value: number }> | { lived: number } | undefined>} */
		let byProperty = cache.get(KEY);
		if (byProperty === undefined) {
			byProperty = new Map();
			cache.set(KEY, byProperty);
		}
		byProperty.set(`key-${i}`, { value: i });
		cache.set({ short: i }, { lived: i });
	}
};
