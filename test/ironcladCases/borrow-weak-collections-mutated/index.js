"use strict";

// The weak collections have the same writers as their strong ones.
const key = {};

/**
 * @borrow cache
 * @param {WeakMap<object, number>} cache lent for the call
 */
const fillCache = (cache) => {
	cache.set(key, 1);
};

/**
 * @borrow seen
 * @param {WeakSet<object>} seen lent for the call
 */
const markSeen = (seen) => {
	seen.add(key);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		fillCache(new WeakMap());
		markSeen(new WeakSet());
	}
};
