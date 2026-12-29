/** @ironclad strict */

"use strict";

/** @import { i32, i64 } from "../../../../tooling/ironclad/numbers" */
/** @import { Borrowed } from "../../../../tooling/ironclad/markers" */

class Point {
	/**
	 * @param {i32} x a number
	 */
	constructor(x) {
		/** @type {i32} */
		this.x = x;
	}
}

/**
 * @param {i32} x a number
 * @returns {Point} a point there
 */
function make(x) {
	return new Point(x);
}

/**
 * @param {Borrowed<string[]>} items texts
 * @returns {i32} how many
 */
function count(items) {
	return items.length;
}

/**
 * @param {i64} value a number
 * @returns {void}
 */
function wide(value) {}

/**
 * @param {(value: i32) => i32} run a function
 * @returns {i32} what it gives
 */
function apply(run) {
	return run(1);
}

/**
 * @param {i32} value a number
 * @returns {i32} it
 */
function fine(value) {
	return value;
}

const names = ["a", "b"];

module.exports = { Point, apply, count, fine, make, names, wide };
