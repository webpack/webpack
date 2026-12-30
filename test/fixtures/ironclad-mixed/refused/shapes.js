/** @ironclad strict */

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
	 */
	constructor(message) {
		super(message);
		this.name = "Failure";
	}
}

/**
 * @param {string[]} items texts
 * @returns {i32} how many
 */
function owns(items) {
	return items.length;
}

/**
 * @param {Borrowed<Point[]>} points points
 * @returns {i32} how many
 */
function count(points) {
	return points.length;
}

/**
 * @param {MutablyBorrowed<i32[]>} items numbers
 * @param {(value: i32) => i32} change what each becomes
 * @returns {void}
 */
function update(items, change) {
	for (let i = 0; i < items.length; i++) items[i] = change(items[i]);
}

/**
 * @param {(items: Borrowed<i32[]>) => void} run a function
 * @returns {void}
 */
function lend(run) {
	run([1]);
}

/**
 * @param {Borrowed<Map<string, i32>>} table a table
 * @returns {i32} how large it is
 */
function size(table) {
	return table.size;
}

/**
 * @returns {Int32Array} a new typed array
 */
function typed() {
	return new Int32Array(2);
}

/**
 * @param {i32} value a number
 * @returns {i32} it
 */
function fine(value) {
	return value;
}

const names = ["a", "b"];

module.exports = {
	Failure,
	Point,
	count,
	fine,
	lend,
	names,
	owns,
	size,
	typed,
	update
};
