"use strict";

// A fast path only Node.js takes: its functions tagged `@ironclad <value>`
// compile as returning that value, so compiled code takes the fallback.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

const memo = new Function("return Object.create(null)")();

/**
 * @param {i32} n a number
 * @returns {i32 | undefined} its square, when remembered
 * @ironclad undefined
 */
function remembered(n) {
	const hit = memo[n];
	return typeof hit === "number" ? hit : undefined;
}

/**
 * @param {i32} n a number
 * @param {i32} value its square
 * @returns {boolean} whether it was kept
 * @ironclad false
 */
const remember = (n, value) => {
	memo[n] = value;
	return Object.keys(memo).length > 0;
};

/**
 * @param {i32} n a number
 * @returns {i32} its square, remembered on Node.js
 */
function squared(n) {
	const hit = remembered(n);
	if (hit !== undefined) return hit;
	const value = n * n;
	remember(n, value);
	return value;
}

module.exports = { squared };
