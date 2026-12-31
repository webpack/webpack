"use strict";

// A class and an overload no compiled code has: `Doubling`, which ironclad would
// refuse for an override with another signature, runs on Node.js alone.

/** @import { CompiledAs, i32, NodeOnly } from "../../../tooling/ironclad/ironclad" */

/** What a compiled program counts with. */
class Counter {
	constructor() {
		this.count = 0;
	}

	/**
	 * @param {i32} by how much to add
	 * @returns {i32} the count
	 */
	add(by) {
		this.count += by;
		return this.count;
	}
}

/**
 * A counter only Node.js makes.
 * @implements {NodeOnly}
 */
class Doubling extends Counter {
	/**
	 * @param {...number} by what to add twice
	 * @returns {number} the count
	 */
	add(...by) {
		return super.add(by[0] * 2);
	}
}

/**
 * @overload
 * @param {string} by a number's text
 * @returns {CompiledAs<i32, never>} the count
 */
/**
 * @overload
 * @param {i32} by how much to add
 * @returns {i32} the count
 */
/**
 * @param {i32} by how much to add
 * @returns {i32} the count
 */
function counted(by) {
	/** @type {Mutable<Counter>} */
	const counter = new Counter();
	counter.add(by);
	return counter.add(1);
}

/**
 * @param {i32} by how much to add
 * @returns {i32} the count
 */
function run(by) {
	return counted(by);
}

module.exports = { run };
