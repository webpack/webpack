"use strict";

/** @import { i32, f64, Borrowed } from "../../../../../tooling/ironclad/ironclad" */

/** @typedef {i32} Color */
const Color = { Red: 0, Green: 4, Blue: 8, All: 12 };
/** @typedef {string} Word */
const Word = { Yes: "yes", No: "no" };
/**
 * @template T
 * @typedef {object} Pair
 * @property {T} first one
 * @property {T} second another
 */
/** @typedef {Pair<i32>} Pairs */
class Box {
	/**
	 * @param {i32} value a value
	 */
	constructor(value) {
		/** @type {i32} */
		this.value = value;
	}

	/**
	 * @param {i32} by how much
	 * @returns {i32} the value and that
	 */
	grown(by) {
		return this.value + by;
	}
}
const Limits = { low: 2, high: (3 + 4) * 2 };
/**
 * @param {f64} a a number
 * @returns {f64} its half
 */
function half(a) {
	return a / 2;
}
const SIZE = 12;
/**
 * @param {i32} a a number
 * @returns {i32} one less
 */
const inner = (a) => a - 1;
/**
 * @param {Borrowed<Box>} box a box
 * @returns {i32} its value
 */
const valueOf = (box) => box.value;

module.exports = {
	Color,
	Word,
	Box,
	Limits,
	default: half,
	SIZE,
	less: inner,
	valueOf
};
