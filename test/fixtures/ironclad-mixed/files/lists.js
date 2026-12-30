/** @ironclad strict */

"use strict";

/** @import { f64, i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed, Mutable, MutablyBorrowed } from "../../../../tooling/ironclad/markers" */

const { sumOf } = require("./functions");

class Item {
	/**
	 * @param {string} name what it is called
	 */
	constructor(name) {
		/** @type {string} */
		this.name = name;
	}
}

class Bag {
	constructor() {
		/** @type {string[]} */
		this.names = [];
	}

	/**
	 * @param {Borrowed<string[]>} names what to add
	 * @returns {i32} how many it has
	 */
	add(names) {
		for (const name of names) this.names.push(name);
		return this.names.length;
	}

	/**
	 * @returns {string[]} a new array of all of them
	 */
	all() {
		/** @type {Mutable<string[]>} */
		const out = [];
		for (const name of this.names) out.push(name);
		return out;
	}
}

/**
 * @param {Borrowed<f64[]>} values numbers
 * @returns {f64} their sum
 */
function sum(values) {
	let total = 0.5;
	for (let i = 0; i < values.length; i++) total += values[i];
	return total;
}

/**
 * @param {Borrowed<string[]>} words texts
 * @param {(word: string) => boolean} test which ones
 * @returns {string[]} those
 */
function pick(words, test) {
	/** @type {Mutable<string[]>} */
	const out = [];
	for (const word of words) {
		if (test(word)) out.push(word + "!");
	}
	return out;
}

/**
 * @param {MutablyBorrowed<i32[]>} values numbers
 * @param {i32} limit how many stay
 * @returns {i32} how many were taken off
 */
function halve(values, limit) {
	let count = 0;
	for (let i = 0; i < values.length; i++) values[i] = values[i] >> 1;
	while (values.length > limit) {
		values.pop();
		count++;
	}
	if (values.length < limit) values.push(-1);
	return count;
}

/**
 * @param {MutablyBorrowed<Uint8Array>} bytes bytes
 * @param {Borrowed<Int32Array>} by what each is turned by
 * @returns {void}
 */
function turn(bytes, by) {
	for (let i = 0; i < bytes.length; i++)
		bytes[i] = bytes[i] + by[i % by.length];
}

/**
 * @param {i32} count how many
 * @returns {Item[]} new ones
 */
function makeItems(count) {
	/** @type {Mutable<Item[]>} */
	const out = [];
	for (let i = 0; i < count; i++) out.push(new Item("item " + String(i)));
	return out;
}

/**
 * @param {string} text a text
 * @returns {boolean[]} whether each unit of it is a space
 */
function spaces(text) {
	/** @type {Mutable<boolean[]>} */
	const out = [];
	for (let i = 0; i < text.length; i++) out.push(text.charAt(i) === " ");
	return out;
}

/**
 * @param {i32} by a number a closure given to another file's function reads
 * @returns {i32} the sum of what it gives
 */
function shifted(by) {
	return sumOf((value) => value + by, 3);
}

module.exports = { Bag, halve, makeItems, pick, shifted, spaces, sum, turn };
