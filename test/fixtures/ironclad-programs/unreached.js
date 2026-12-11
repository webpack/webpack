"use strict";

// Functions the program never reaches compile to stubs, so what they refuse
// stops nothing: a method, one breaking a rule of the subset, one refused.

/** @import { f64, i32 } from "../../../tooling/ironclad/numbers" */

class Box {
	constructor() {
		/** @type {f64} */
		this.value = 2.5;
	}

	/**
	 * @returns {f64} its value's remainder, refused
	 */
	odd() {
		return this.value % 1.5;
	}
}

/**
 * @param {i32} count a number
 * @returns {i32} it, through a `var`
 */
function scoped(count) {
	var copy = count;
	return copy;
}

/**
 * @param {f64} value a number
 * @returns {f64} its remainder, refused
 */
function remainder(value) {
	return value % 1.5;
}

/**
 * @param {i32} count a number
 * @returns {i32} it doubled, from a box it makes
 */
function doubled(count) {
	const box = new Box();
	return count * 2 + (box.value > 2 ? 1 : 0);
}

module.exports = { doubled };
