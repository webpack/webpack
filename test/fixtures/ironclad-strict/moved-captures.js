"use strict";

// A closure cast to `Move<F>`, Rust's `move ||`, takes over what it captures, whether it
// is kept, called by its name or given in place.

// call: named()
// call: inPlace()
// call: borrowed()
// call: lentBefore()

/** @import { Borrowed, Move, Mutable } from "../../../tooling/ironclad/ironclad" */

class Inner {
	constructor() {
		/** @type {number[]} */
		this.list = [1];
	}
}

class Holder {
	constructor() {
		/** @type {(() => number) | null} */
		this.kept = null;
	}
}

/**
 * @param {() => number} read called twice
 * @returns {number} a number
 */
const twice = (read) => read() + read();

/**
 * @returns {number} a number
 */
const named = () => {
	const inner = new Inner();
	/**
	 * @returns {number} how many
	 */
	const count = /** @type {Move<() => number>} */ (() => inner.list.length);
	return count() + count();
};

/**
 * @returns {number} a number
 */
const inPlace = () => {
	let sum = 0;
	for (let i = 0; i < 3; i++) {
		const inner = new Inner();
		sum += twice(/** @type {Move<() => number>} */ (() => inner.list.length));
	}
	return sum;
};

/**
 * @param {Borrowed<Inner>} inner lent: the closure copies the borrow
 * @returns {number} a number
 */
const ofBorrow = (inner) => {
	/**
	 * @returns {number} how many
	 */
	const count = /** @type {Move<() => number>} */ (() => inner.list.length);
	return count() + inner.list.length;
};

/**
 * @returns {number} a number
 */
const lentBefore = () => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	const inner = new Inner();
	const { list } = inner;
	const first = list[0];
	holder.kept = /** @type {Move<() => number>} */ (() => inner.list.length);
	const { kept } = holder;
	return kept === null ? first : first + kept();
};

/**
 * @returns {number} a number
 */
const borrowed = () => ofBorrow(new Inner());

module.exports = { borrowed, inPlace, lentBefore, named };
