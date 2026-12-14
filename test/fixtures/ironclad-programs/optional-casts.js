"use strict";

// A number that may be absent cast to a number, as the syntax tree writes a
// node's slots: its double as it is, so `| 0` reads an absent one as 0.

/**
 * @param {(number | null)=} slot a slot
 * @returns {number} it as an integer
 */
const asInteger = (slot) => /** @type {number} */ (slot) | 0;

/**
 * @param {number} n which
 * @returns {number} the sum
 */
const sum = (n) =>
	asInteger(n > 1 ? n : n > 0 ? null : undefined) + asInteger(n * 2.5);

module.exports = { sum };
