"use strict";

// A function lent for a call, or a closure borrowing its own object, kept where
// it would outlive what it borrows: refused with rustc's code.

/** @typedef {(n: number) => number} Step */

class Holder {
	constructor() {
		/** @type {Step | null} */
		this.kept = null;
	}
}

class Owner {
	/** @param {number} by how much each step adds */
	constructor(by) {
		/** @type {number} */
		this.by = by;
		/** @type {Step} */
		this.add = (n) => n + this.by;
	}

	/**
	 * @param {MutablyBorrowed<Holder>} holder another object
	 * @returns {void}
	 */
	give(holder) {
		holder.kept = (n) => n + this.by; // refused: E0521
	}

	/**
	 * @param {MutablyBorrowed<Holder>} holder another object
	 * @returns {void}
	 */
	pass(holder) {
		holder.kept = this.add; // refused: E0521
	}
}

/**
 * @param {number} count how many
 * @param {Step} step what each does
 * @returns {number} the sum
 */
const each = (count, step) => {
	let sum = 0;
	for (let i = 0; i < count; i++) sum += step(i);
	return sum;
};

/**
 * @param {MutablyBorrowed<Holder>} holder where it is kept
 * @param {number} count a number
 * @returns {number} the sum
 */
const inside = (holder, count) => {
	/** @type {number[]} */
	const list = [count];
	return each(count, (n) => {
		holder.kept = (m) => m + list.length; // refused: a closure stored past its function captures only its function's own names yet
		return n;
	});
};

/**
 * @param {number} count a number
 * @returns {number} how many closures an array keeps
 */
const listed = (count) => {
	/** @type {Mutable<Step[]>} */
	const steps = [];
	steps.push((n) => n + count); // refused: a closure kept in an array or map is not supported yet
	return steps.length;
};

/**
 * @param {number} count a number
 * @returns {number} a number
 */
const run = (count) => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	const owner = new Owner(count);
	owner.give(holder);
	owner.pass(holder);
	return inside(holder, count) + listed(count);
};

module.exports = { run };
