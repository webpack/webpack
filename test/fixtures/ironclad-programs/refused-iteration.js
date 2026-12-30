"use strict";

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} count a number
 * @returns {i32} what iterating a number would give
 */
function number(count) {
	let total = 0;
	for (const item of count) total += item;
	return total;
}

/**
 * @param {string} text a text
 * @returns {i32} what a string's `keys()` would give
 */
function stringKeys(text) {
	let total = 0;
	for (const key of text.keys()) total += key;
	return total;
}

/**
 * @returns {i32} what a loop without a declaration would give
 */
function undeclared() {
	const list = [1];
	let item = 0;
	for (item of list) item++;
	return item;
}

/**
 * @returns {i32} what a pattern over an array would give
 */
function pattern() {
	const list = [1];
	let total = 0;
	for (const [first, second] of list) total += first + second;
	return total;
}

/**
 * @returns {i32} what a nested pattern over a map would give
 */
function nested() {
	/** @type {Map<i32, i32>} */
	const sizes = new Map();
	let total = 0;
	for (const [key, [value]] of sizes) total += key + value;
	return total;
}

/**
 * @returns {i32} what writing into an array no binding holds would give
 */
function literalWrite() {
	[1][0] = 2;
	return 0;
}

module.exports = { literalWrite, nested, number, pattern, stringKeys, undeclared };
