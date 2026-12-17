"use strict";

// Reading a borrowed `Map` every way there is writes nothing.

/**
 * @param {Borrowed<Map<string, { size: number }>>} lookup lent for the call
 * @returns {number} the total size
 */
const total = (lookup) => {
	/** @type {Mutable<number>} */
	let sum = lookup.size;
	for (const [, value] of lookup) sum += value.size;
	for (const value of lookup.values()) sum += value.size;
	lookup.forEach(/** @param {Borrowed<{ size: number }>} value */ (value) => {
		sum += value.size;
	});
	return sum + (lookup.has("a") ? /** @type {{ size: number }} */ (lookup.get("a")).size : 0);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		total(new Map([["a", { size: i }]]));
	}
};
