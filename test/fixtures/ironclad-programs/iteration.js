"use strict";

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const KEYWORDS = new Set(["if", "else", "return"]);

class Module {
	/**
	 * @param {i32} size its size
	 */
	constructor(size) {
		this.size = size;
	}
}

class Chunk {
	constructor() {
		/** @type {Module[]} */
		this.modules = [];
		this.total = 0;
	}

	/**
	 * @param {Module} module a module
	 * @returns {void}
	 */
	add(module) {
		this.modules.push(module);
	}

	/**
	 * @returns {i32} the sum of its modules' sizes, kept in `total`
	 */
	sum() {
		for (const module of this.modules) this.total += module.size;
		return this.total;
	}
}

/**
 * @param {i32} count how many numbers
 * @returns {i32} a sum over an array, skipping and stopping early
 */
function sum(count) {
	/** @type {Mutable<i32[]>} */
	const numbers = [0];
	for (let i = 1; i < count; i++) numbers.push(i);
	let total = 0;
	for (const number of numbers) {
		if (number % 3 === 0) continue;
		if (number > 50) break;
		total += number;
	}
	return total;
}

/**
 * @param {string} text a text
 * @returns {i32} its code points weighted, and how many there are
 */
function points(text) {
	let total = 0;
	let count = 0;
	for (const point of text) {
		total += point.length * 1000 + point.charCodeAt(0);
		count++;
	}
	return total + count;
}

/**
 * @param {string} text a text
 * @returns {string} its first code point that is not a space, or `""`
 */
function firstWord(text) {
	for (const point of text) {
		if (point !== " ") return point;
	}
	return "";
}

/**
 * @param {i32} count how many entries
 * @returns {i32} what iterating a map, its keys and values, and a set give, in order
 */
function tables(count) {
	/** @type {Mutable<Map<string, i32>>} */
	const sizes = new Map();
	/** @type {string[]} */
	const names = ["a", "bb", "ccc", "dddd"];
	for (let i = 0; i < count; i++) sizes.set(names[i % 4], i);
	sizes.delete("bb");
	let total = 0;
	for (const [name, size] of sizes) total = total * 7 + name.length * size;
	for (const name of sizes.keys()) total = total * 3 + name.length;
	for (const size of sizes.values()) total += size;
	for (const [name, size] of sizes.entries()) total -= name.length + size;
	/** @type {Mutable<Set<i32>>} */
	const seen = new Set([5, 1, 4]);
	seen.delete(1);
	seen.add(9);
	for (const item of seen) total = total * 2 + item;
	for (const item of seen.values()) total += item;
	return total;
}

/**
 * @param {string} word a word
 * @returns {i32} how many keywords come before it, in the table's order
 */
function keywordsBefore(word) {
	let count = 0;
	for (const keyword of KEYWORDS) {
		if (keyword === word) return count;
		count++;
	}
	return -1;
}

/**
 * @param {i32} count how many modules
 * @returns {i32} the sum a method takes over a field
 */
function chunk(count) {
	/** @type {Mutable<Chunk>} */
	const chunk = new Chunk();
	for (let i = 0; i < count; i++) {
		const module = new Module(i);
		chunk.add(module);
	}
	return chunk.sum();
}

/**
 * @param {i32} count rows
 * @returns {i32} a sum over nested arrays
 */
function nested(count) {
	/** @type {Mutable<i32[][]>} */
	const rows = [];
	for (let i = 0; i < count; i++) {
		/** @type {Mutable<i32[]>} */
		const row = [];
		for (let j = 0; j <= i; j++) row.push(j);
		rows.push(row);
	}
	let total = 0;
	for (const row of rows) for (const item of row) total += item;
	return total;
}

/**
 * @param {i32} count how many lists
 * @returns {i32} a sum over a map's values, read whole and through `get`
 */
function lists(count) {
	/** @type {Mutable<Map<i32, i32[]>>} */
	const lists = new Map();
	for (let i = 0; i < count; i++) lists.set(i, [i, i * 2]);
	let total = 0;
	for (const [, list] of lists) total += list.length;
	if (lists.has(1)) for (const item of lists.get(1)) total += item;
	return total;
}

module.exports = {
	chunk,
	firstWord,
	keywordsBefore,
	lists,
	nested,
	points,
	sum,
	tables
};
