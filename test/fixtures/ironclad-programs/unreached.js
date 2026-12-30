"use strict";

// Functions the program never reaches compile to stubs, so what they refuse
// stops nothing: a method, one breaking a rule of the subset, one refused.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

class Box {
	constructor() {
		/** @type {i32} */
		this.value = 2;
	}

	/**
	 * @returns {i32} its value squared, refused
	 */
	squared() {
		return this.value ** 2;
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
 * @param {i32} value a number
 * @returns {i32} it squared, refused
 */
function squared(value) {
	return value ** 2;
}

/**
 * @param {i32} count a number
 * @returns {i32} it doubled, from a box it makes
 */
function doubled(count) {
	const box = new Box();
	return count * 2 + (box.value > 1 ? 1 : 0);
}

module.exports = { doubled };
