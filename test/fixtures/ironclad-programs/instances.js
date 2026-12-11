"use strict";

// Class instances a module owns, built when the program starts: one only read,
// as Rust's `static`, and two `@mut` ones written between calls, as `static mut`.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

class Tally {
	/**
	 * @param {i32} start the first count
	 */
	constructor(start) {
		/** @type {i32} */
		this.count = start;
		this.items = new Int32Array(4);
	}
}

/**
 * @param {Tally} into what gains
 * @param {Tally} from what it gains
 * @returns {void}
 * @borrowMut into
 * @borrowMut from
 */
const move = (into, from) => {
	into.count += from.count;
	from.count = 0;
};

/**
 * @param {i32} value how much more
 * @returns {i32} both counts and the fixed one, as one number
 */
function add(value) {
	LEFT.count += value;
	LEFT.items[value & 3] += 1;
	RIGHT.count += 1;
	if (value > 2) move(LEFT, RIGHT);
	return LEFT.count * 10000 + RIGHT.count * 100 + FIXED.count + LEFT.items[1];
}

const FIXED = new Tally(7);
/** @mut */
const LEFT = new Tally(0);
/** @mut */
const RIGHT = new Tally(1);

module.exports = { add };
