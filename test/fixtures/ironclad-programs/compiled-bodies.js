"use strict";

// A fast path only Node.js takes: its functions' `@returns {CompiledAs<T, V>}`
// compile them as returning `V`, so compiled code takes the fallback.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const memo = new Function("return Object.create(null)")();

/**
 * @param {i32} n a number
 * @returns {CompiledAs<i32 | undefined, undefined>} its square, when remembered
 */
function remembered(n) {
	const hit = memo[n];
	return typeof hit === "number" ? hit : undefined;
}

/**
 * @param {i32} n a number
 * @param {i32} value its square
 * @returns {CompiledAs<boolean, false>} whether it was kept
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
