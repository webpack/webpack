"use strict";

// Optional values the compiler refuses yet, each with why.

/** @import { f64, i32 } from "../../../tooling/ironclad/ironclad" */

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
	 * @type {Mutable<Point[]>}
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

/**
 * @param {string | undefined} text a text, or none
 * @param {boolean} flag which side
 * @returns {i32} rejected: `undefined` and `null` in one value
 */
function bothAbsent(text, flag) {
	const both = flag ? text : null;
	return both === null ? 0 : 1;
}

/**
 * @param {boolean} flag which side
 * @returns {i32} rejected: `||` gives a number or a string, not an instance
 */
function eitherPoint(flag) {
	const point = (flag && new Point(1)) || new Point(2);
	return point.x;
}

/**
 * @returns {string | null} none, as `null`
 */
const nulled = () => null;

/**
 * @returns {string | undefined} none, as `undefined`
 */
const unset = () => undefined;

/**
 * @param {boolean} flag which side
 * @returns {i32} rejected: two calls giving `null` and `undefined` in one value
 */
function bothCalls(flag) {
	const both = flag ? nulled() : unset();
	return both ? 1 : 0;
}

module.exports = { bothAbsent, bothCalls, eitherPoint, found, orZero };
