/** @ironclad strict */

"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

class Listener {
	/**
	 * @param {(value: i32) => i32} run a function
	 */
	constructor(run) {
		/** @type {(value: i32) => i32} */
		this.run = (value) => run(value);
	}

	/**
	 * @param {i32} value a number
	 * @returns {i32} what the function gives for it
	 */
	tell(value) {
		return this.run(value);
	}
}

/** @type {Listener | null} */
let held = null;

/**
 * @param {(value: i32) => i32} run a function, kept past the call
 * @returns {void}
 */
const hold = (run) => {
	held = new Listener(run);
};

module.exports = { Listener, hold };
