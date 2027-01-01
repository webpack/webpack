"use strict";

/** @import { i32, isize, usize } from "../../../tooling/ironclad/ironclad" */
/** @import { Mutable, MutablyBorrowed } from "../../../tooling/ironclad/markers" */

// A default that is an object made there, and a method picked as a value.

/** @typedef {{ from: usize, to: isize }} Search */

class Counter {
	constructor() {
		/** @type {i32} */
		this.total = 0;
	}

	/**
	 * @param {usize} start where it starts
	 * @param {usize} end where it ends
	 * @returns {void}
	 */
	count(start, end) {
		this.total += end - start;
	}

	/**
	 * @param {usize} start where it starts
	 * @param {usize} end where it ends
	 * @param {MutablyBorrowed<Search>=} search what is searched
	 * @returns {void}
	 */
	search(start, end, search = { from: end, to: -1 }) {
		if (search.to === -1) search.to = start * 2;
		this.total += search.from + search.to;
	}

	/**
	 * @param {boolean} isCounting which method it calls
	 * @returns {i32} the total
	 */
	run(isCounting) {
		const method = isCounting ? this.count : this.search;
		method.call(this, 1, 5);
		this.search(1, 2);
		/** @type {Mutable<Search>} */
		const search = { from: 7, to: -1 };
		this.search(3, 4, search);
		return this.total + search.to;
	}
}

/**
 * @param {boolean} isCounting which method it calls
 * @returns {i32} the total
 */
const run = (isCounting) => new Counter().run(isCounting);

module.exports = { run };
