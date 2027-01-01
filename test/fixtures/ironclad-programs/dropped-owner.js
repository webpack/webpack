"use strict";

// An override dropping a parameter the caller gave away: nothing would free it.

/** @import { Mutable } from "../../../tooling/ironclad/ironclad" */

class Shelf {
	constructor() {
		/** @type {string[][]} */
		this.rows = [];
	}

	/**
	 * @param {string[]} row a row, kept
	 * @returns {void}
	 */
	put(row) {
		this.rows.push(row);
	}
}

class Void extends Shelf {
	/**
	 * Keeps nothing.
	 * @returns {void}
	 */
	put() {
		this.rows.length = 0;
	}
}

/**
 * @param {boolean} keeps whether rows are kept
 * @returns {number} how many rows there are
 */
const stored = (keeps) => {
	/** @type {Mutable<Shelf[]>} */
	const shelves = [new Shelf()];
	if (!keeps) shelves.push(new Void());
	/** @type {MutablyBorrowed<Shelf>} */
	const shelf = shelves[shelves.length - 1];
	shelf.put(["a"]);
	return shelf.rows.length;
};

module.exports = { stored };
