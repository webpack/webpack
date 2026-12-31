"use strict";

// Classes with static methods, one inheriting those of another file's.

/** @import { Borrowed, i32 } from "../../../../tooling/ironclad/ironclad.d.ts" */

const Base = require("./static-base");

class Square extends Base {
	/**
	 * @returns {string} what kind it is, by its base's
	 */
	static kind() {
		return `square ${super.kind()}`;
	}

	/**
	 * @param {Borrowed<Square>} square a square
	 * @returns {i32} its area
	 */
	static area(square) {
		return square.size * square.size;
	}
}

/**
 * @template T
 */
class Pair {
	/**
	 * @param {T} left one
	 * @param {T} right the other
	 */
	constructor(left, right) {
		/** @type {T} */
		this.left = left;
		/** @type {T} */
		this.right = right;
	}

	/**
	 * @template U
	 * @param {U} left one
	 * @param {U} right the other
	 * @returns {Pair<U>} both
	 */
	static of(left, right) {
		return new Pair(left, right);
	}
}

module.exports.Pair = Pair;
module.exports.Square = Square;
