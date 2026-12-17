"use strict";

// The same cache declared `'static`, as Rust's `static CACHE`: what it holds
// is held on purpose, so nothing is reported.
/** @type {InteriorMutable<Map<string, string | { value: number }>, "static">} */
const cache = new Map();

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		cache.set(`key-${i}`, `value-${i}`);
		cache.set(`obj-${i}`, { value: i });
	}
};
