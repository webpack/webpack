"use strict";

// A closure kept past its function borrows nothing of it: refused with rustc's codes.

class Holder {
	constructor() {
		/** @type {((n: number) => number) | null} */
		this.kept = null;
	}
}

/**
 * @param {MutablyBorrowed<Holder>} holder where it is kept
 * @param {number} first the first of a list
 * @returns {void}
 */
const owned = (holder, first) => {
	/** @type {number[]} */
	const list = [first, 2, 7];
	holder.kept = (n) => n + list.length; // refused: E0373
};

/**
 * @param {MutablyBorrowed<Holder>} holder where it is kept
 * @param {Borrowed<number[]>} list a list, lent
 * @returns {void}
 */
const lent = (holder, list) => {
	holder.kept = (n) => n + list.length; // refused: E0521
};

/**
 * @param {MutablyBorrowed<Holder>} holder where it is kept
 * @param {number} first the first of a list
 * @returns {number} the list's length
 */
const movedThenRead = (holder, first) => {
	/** @type {number[]} */
	const list = [first, 2, 7];
	holder.kept = /** @type {Move<(n: number) => number>} */ (
		(n) => n + list.length
	);
	return list.length; // refused: E0382
};

/**
 * @param {MutablyBorrowed<Holder>} holder where it is kept
 * @param {number} count a number
 * @returns {void}
 */
const writtenAfter = (holder, count) => {
	let total = count;
	holder.kept = (n) => n + total;
	total += 1; // refused: E0506
};

/**
 * @param {number} count a number
 * @returns {number} a number
 */
const run = (count) => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	owned(holder, count);
	lent(holder, [count]);
	writtenAfter(holder, count);
	return movedThenRead(holder, count);
};

module.exports = { run };
