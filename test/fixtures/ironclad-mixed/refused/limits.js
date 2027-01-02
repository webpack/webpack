"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

/** @typedef {{ at: i32 }} Place */

// Dynamic code may throw one into `run`, which would have to make it again.
class Odd extends Error {
	/**
	 * @param {string} message what went wrong
	 * @param {i32} at where
	 */
	constructor(message, at) {
		super(message);
		this.name = "Odd";
		/** @type {i32} */
		this.at = 0;
		if (at > 0) this.at = at;
	}
}

class Placed extends Error {
	/**
	 * @param {string} message what went wrong
	 */
	constructor(message) {
		super(message);
		/** @type {Place} */
		this.place = { at: 1 };
	}
}

/**
 * @param {i32} kind which
 * @returns {i32[] | null | undefined} an array, or either kind of nothing
 */
const either = (kind) => {
	if (kind === 0) return null;
	if (kind === 1) return undefined;
	return [kind];
};

/**
 * @param {(value: i32) => i32} run what may throw
 * @returns {i32} what it returns
 */
const run = (run) => run(1);

module.exports = { Odd, Placed, either, run };
