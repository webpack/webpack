"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed, Mutable, MutablyBorrowed } from "../../../../tooling/ironclad/markers" */

class Point {
	/**
	 * @param {i32} x a number
	 */
	constructor(x) {
		/** @type {i32} */
		this.x = x;
	}
}

class Failure extends Error {
	/**
	 * @param {string} message what went wrong
	 * @param {i32} at where
	 */
	constructor(message, at) {
		super(message);
		this.name = "Failure";
		/** @type {i32} */
		this.at = at;
	}
}

/**
 * @param {Int32Array} items numbers
 * @returns {i32} how many
 */
function owns(items) {
	return items.length;
}

/**
 * @param {Borrowed<Map<i32[], i32>>} table a table
 * @returns {i32} how large it is
 */
function keyed(table) {
	return table.size;
}

/**
 * @param {MutablyBorrowed<Int32Array>} items numbers
 * @param {(value: i32) => i32} change what each becomes
 * @returns {void}
 */
function update(items, change) {
	for (let i = 0; i < items.length; i++) items[i] = change(items[i]);
}

/**
 * @param {(items: Borrowed<Int32Array>) => void} run a function
 * @returns {void}
 */
function lend(run) {
	run(new Int32Array(1));
}

/**
 * @param {MutablyBorrowed<{ point: Point }>} holder what holds a point
 * @returns {void}
 */
function replace(holder) {
	holder.point = new Point(2);
}

/**
 * @param {i32} by a number
 * @returns {{ add: (value: i32) => i32 }} what adds it
 */
function adder(by) {
	return { add: (value) => value + by };
}

/**
 * @param {i32} value a number
 * @returns {i32} it
 */
function fine(value) {
	return value;
}

const origin = new Point(0);
/** @type {Mutable<string[]>} */
const names = ["a", "b"];

/**
 * @param {string} name a name
 * @returns {void}
 */
function addName(name) {
	names.push(name);
}

module.exports = {
	Failure,
	Point,
	addName,
	adder,
	fine,
	keyed,
	lend,
	names,
	origin,
	owns,
	replace,
	update
};
