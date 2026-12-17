"use strict";

const { Counter } = require("./trait-base");

class Ticking extends Counter {
	/**
	 * @returns {void}
	 */
	hook() {
		this.count++;
	}
}

/**
 * @param {i32} times how often to tick
 * @returns {i32} the count after
 */
function ticks(times) {
	/** @type {Mutable<Ticking>} */
	const ticking = new Ticking();
	return ticking.run(times);
}

module.exports = { ticks };
