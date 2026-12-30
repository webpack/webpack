"use strict";

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} a first
 * @param {i32} b second
 * @returns {i32} their greatest common divisor
 */
function gcd(a, b) {
	while (b !== 0) {
		const t = b;
		b = a % b;
		a = t;
	}
	return a;
}

module.exports = { gcd };
