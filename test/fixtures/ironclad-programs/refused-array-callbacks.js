"use strict";

// Array callbacks the compiler refuses yet, each with why.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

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
	 * @type {Chunk[]}
	 * @mut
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
 * @returns {i32} a callback taking its item apart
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

module.exports = { destructured, largeChunks, untyped, withArray };
