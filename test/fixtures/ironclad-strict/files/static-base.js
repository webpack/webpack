"use strict";

// A class exported whole, whose static methods other files call and inherit.

/** @import { i32 } from "../../../../tooling/ironclad/ironclad.d.ts" */

class Base {
	/**
	 * @param {i32} size its size
	 */
	constructor(size) {
		/** @type {i32} */
		this.size = size;
	}

	/**
	 * @param {i32} size a size
	 * @returns {Base} an instance of twice that
	 */
	static twice(size) {
		return new Base(size * 2);
	}

	/**
	 * @param {i32} by how much
	 * @returns {i32} its own size, more
	 */
	grown(by) {
		return this.size + by;
	}

	/**
	 * @returns {string} what kind it is
	 */
	static kind() {
		return "base";
	}
}

module.exports = Base;
