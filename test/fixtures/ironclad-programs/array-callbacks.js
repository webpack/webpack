"use strict";

// An array's methods taking a callback written in place, which may read
// and write the variables around it, as a closure does.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} n how many numbers
 * @returns {i32} a sum over `map`, `filter`, `forEach` and `findIndex`
 */
function numbers(n) {
	/**
	 * @type {Mutable<i32[]>}
	 */
	const items = [];
	for (let i = 0; i < n; i++) items.push((i * 7) % 10);
	const scale = 3;
	const scaled = items.map((item, at) => item * scale + at);
	const big = scaled.filter((value) => value > 10);
	let total = 0;
	big.forEach((value) => {
		total += value;
	});
	let count = 0;
	big.forEach((value) => (count += value > 20 ? 1 : 0));
	const found = items.findIndex(function (item) {
		return item === 4;
	});
	return total * 1000 + count * 100 + big.length * 10 + found;
}

/**
 * @param {i32} n how many numbers
 * @param {i32} limit a bound
 * @returns {i32} what `some` and `every` say, stopping early
 */
function bounds(n, limit) {
	/**
	 * @type {Mutable<i32[]>}
	 */
	const items = [];
	for (let i = 0; i < n; i++) items.push(i);
	let calls = 0;
	const over = items.some((item) => {
		calls++;
		return item > limit;
	});
	const under = items.every((item) => item < limit);
	return (over ? 1000 : 0) + (under ? 100 : 0) + calls;
}

/**
 * @param {string} text words split by spaces
 * @returns {string} the words of three letters or more, marked, longest first
 */
function words(text) {
	const parts = text.split(/ /);
	const kept = parts.filter((word) => word.length >= 3);
	/** @type {Mutable<string[]>} */
	const loud = kept.map((word) => word + "!");
	loud.sort((a, b) => b.length - a.length);
	let joined = "";
	for (const word of loud) joined += word + ",";
	return joined;
}

/**
 * @param {i32} n how many numbers
 * @returns {i32} them sorted by a comparator, stable on equal keys
 */
function sorted(n) {
	/**
	 * @type {Mutable<i32[]>}
	 */
	const items = [];
	for (let i = 0; i < n; i++) items.push((i * 37) % 23);
	items.sort((a, b) => (a % 5) - (b % 5));
	let hash = 0;
	for (const item of items) hash = (hash * 31 + item) | 0;
	return hash;
}

module.exports = { bounds, numbers, sorted, words };
