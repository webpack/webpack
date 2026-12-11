"use strict";

// Optional values the compiler refuses yet, each with why.

/** @import { f64, i32 } from "../../../tooling/ironclad/numbers" */

class Point {
	/**
	 * @param {i32} x where
	 */
	constructor(x) {
		this.x = x;
	}
}

/**
 * @returns {i32} a point found among points
 */
function found() {
	/**
	 * @type {Point[]}
	 * @mut
	 */
	const points = [];
	points.push(new Point(1));
	points.find((point) => point.x > 0);
	return points.length;
}

/**
 * @param {f64 | undefined} value a number, or none
 * @returns {f64} it, or zero
 */
function orZero(value) {
	return value === undefined ? 0 : value;
}

module.exports = { found, orZero };
