"use strict";

/** @import { Borrowed, Mutable } from "../../../../../tooling/ironclad/ironclad" */

/**
 * @template T
 */
class Chain {
	/**
	 * @param {T} value what it holds
	 * @param {Chain<T>=} next the rest of it
	 */
	constructor(value, next) {
		/** @type {T} */
		this.value = value;
		/** @type {Chain<T> | undefined} */
		this.next = next;
	}

	/**
	 * @returns {number} how long it is
	 */
	depth() {
		return this.next === undefined ? 1 : 1 + this.next.depth();
	}
}

/**
 * @template T, R
 * @param {Borrowed<T[]>} list a list
 * @param {(item: T) => R} fn what gives an item for each
 * @returns {R[]} those
 */
const mapped = (list, fn) => {
	/** @type {Mutable<R[]>} */
	const out = [];
	for (const item of list) out.push(fn(item));
	return out;
};

module.exports = { Chain, mapped };
