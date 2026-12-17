"use strict";

// A Map holds its values until they are deleted.
/** @type {InteriorMutable<Map<number, { id: number }>>} */
const registry = new Map();

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		registry.set(i, { id: i });
	}
};
