"use strict";

// Accessors and `@this` functions the compiler refuses, each with why.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

class Gauge {
	constructor() {
		/** @type {i32} */
		this.stored = 0;
	}

	/**
	 * @param {i32} value what to store
	 */
	set level(value) {
		this.stored = value;
	}
}

/**
 * @returns {i32} a setter with no getter written by `+=`
 */
function added() {
	/** @type {Mutable<Gauge>} */
	const gauge = new Gauge();
	gauge.level += 2;
	return gauge.stored;
}

/**
 * @this {Gauge}
 * @returns {i32} what it stores
 */
function stored() {
	return this.stored;
}

/**
 * @returns {i32} a function given `this` and an argument it does not take
 */
function overGiven() {
	const gauge = new Gauge();
	return stored.call(gauge, 1);
}

module.exports = { added, overGiven, stored };
