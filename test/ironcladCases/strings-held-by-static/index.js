"use strict";

// A module-level cache gains strings no registry can watch, and objects: both
// are what a Rust `static` cache would hold, reported as warnings.
/** @type {InteriorMutable<Map<string, string | { value: number }>>} */
const cache = new Map();

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		cache.set(`key-${i}`, `value-${i}`);
		cache.set(`obj-${i}`, { value: i });
	}
};
