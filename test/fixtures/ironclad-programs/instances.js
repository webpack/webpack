"use strict";

// Class instances a module owns, built when the program starts: one only read,
// as Rust's `static`, and two `Mutable<T>` ones written between calls, as `static mut`.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const NO_ITEMS = new Int32Array(0);

class Tally {
	/**
	 * @param {i32} start the first count
	 */
	constructor(start) {
		/** @type {i32} */
		this.count = start;
		this.items = new Int32Array(4);
		this.spare = NO_ITEMS;
	}
}

/**
 * @param {MutablyBorrowed<Tally>} into what gains
 * @param {MutablyBorrowed<Tally>} from what it gains
 * @returns {void}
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

/**
 * @param {i32} value what to count
 * @returns {i32} the counts through names that borrow them
 */
function named(value) {
	const left = LEFT;
	const fixed = FIXED;
	left.count += value;
	move(left, RIGHT);
	return left.count + fixed.count;
}

/**
 * @param {i32} size how many items the spare holds
 * @returns {i32} its length, and the empty one's it had before
 */
function spare(size) {
	const before = LEFT.spare.length;
	LEFT.spare = new Int32Array(size);
	const tally = new Tally(size);
	return LEFT.spare.length * 100 + before * 10 + tally.spare.length;
}

class Holder {
	constructor() {
		// The module's own tally, which no holder frees.
		this.tally = FIXED;
		const base = 1;
		/** @type {i32} */
		this.extra = base;
		this.extra++;
	}
}

/**
 * @returns {i32} the fixed count through holders, after one is freed
 */
function held() {
	const first = new Holder();
	const count = first.tally.count + first.extra;
	{
		/** @type {Mutable<Holder>} */
		const second = new Holder();
		second.tally = FIXED;
	}
	const third = new Holder();
	return count + third.tally.count + FIXED.count;
}

/**
 * @param {i32} value what to store
 * @returns {i32} the item written through a binding that lends the field mutably
 */
function lentField(value) {
	/** @type {MutablyBorrowed<Int32Array>} */
	const items = LEFT.items;
	items[1] = value;
	/** @type {Mutable<i32[]>} */
	const list = [];
	list.push(value);
	return LEFT.items[1] + list.length;
}

const FIXED = new Tally(7);
/** @type {Mutable<Tally>} */
const LEFT = new Tally(0);
/** @type {Mutable<Tally>} */
const RIGHT = new Tally(1);

module.exports = { add, held, lentField, named, spare };
