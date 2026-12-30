"use strict";

// Array callbacks the compiler refuses yet, each with why.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

class Chunk {
	/**
	 * @param {i32} size its size
	 */
	constructor(size) {
		this.size = size;
	}
}

/**
 * @returns {i32} how many chunks are large, kept in a second array
 */
function largeChunks() {
	/**
	 * @type {Mutable<Chunk[]>}
	 */
	const chunks = [];
	chunks.push(new Chunk(20));
	const large = chunks.filter((chunk) => chunk.size > 10);
	return large.length;
}

/**
 * @returns {i32} a callback reading the array it is called for
 */
function withArray() {
	/** @type {i32[]} */
	const items = [1, 2];
	let total = 0;
	items.forEach((item, at, all) => {
		total += item + all.length;
	});
	return total;
}

/**
 * @returns {i32} a callback whose result has no type
 */
function untyped() {
	/** @type {i32[]} */
	const items = [1, 2];
	const lengths = items.map((item, at, all) => all.length);
	return lengths.length;
}

/**
 * @returns {i32} a callback taking apart an item that is a number
 */
function destructured() {
	/** @type {i32[]} */
	const items = [1, 2];
	let total = 0;
	items.forEach(([first]) => {
		total += first;
	});
	return total;
}

/** @typedef {{ size: i32 }} Sized */

/**
 * @param {i32} item an item
 * @param {i32} at its index
 * @param {i32} extra one more than a callback is given
 * @returns {boolean} whether the three add up
 */
function threeParameters(item, at, extra) {
	return item + at === extra;
}

/**
 * @param {Sized} entry an entry, taken by move
 * @returns {boolean} whether it is empty
 */
function takesEntry(entry) {
	return entry.size === 0;
}

/**
 * @param {i32} item an item
 * @returns {i32} not a boolean
 */
function notTested(item) {
	return item;
}

/**
 * @returns {boolean} named callbacks that do not fit
 */
function namedCallbacks() {
	/** @type {i32[]} */
	const items = [1, 2];
	/** @type {Sized[]} */
	const entries = [{ size: 1 }];
	return (
		items.some(threeParameters) ||
		entries.some(takesEntry) ||
		items.every(notTested)
	);
}

/**
 * @returns {i32} a sized array keyed other than `length`
 */
function keyedSize() {
	/** @type {i32[]} */
	const keyed = Array.from({ size: 2 });
	return keyed.length;
}

/**
 * @returns {i32} a sized array whose fill takes a parameter
 */
function indexedFill() {
	/** @type {i32[]} */
	const indexed = Array.from({ length: 2 }, (unused) => 1);
	return indexed.length;
}

/**
 * @returns {i32} a sized array whose fill has no type
 */
function untypedFill() {
	const unknown = Array.from({ length: 2 }, () => missing);
	return unknown.length;
}

module.exports = {
	destructured,
	indexedFill,
	keyedSize,
	untypedFill,
	largeChunks,
	namedCallbacks,
	untyped,
	withArray
};
