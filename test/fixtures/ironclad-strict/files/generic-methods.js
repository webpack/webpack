"use strict";

/** @template T */
class List {
	constructor() {
		/** @type {T[]} */
		this.items = [];
	}

	/**
	 * @param {T} item an item, taken
	 * @returns {void}
	 */
	add(item) {
		this.items.push(item);
	}

	/**
	 * @template R
	 * @param {(item: T) => R} fn what gives an item for each
	 * @returns {List<R>} a list of those
	 */
	map(fn) {
		/** @type {Mutable<List<R>>} */
		const list = new List();
		for (const item of this.items) list.add(fn(item));
		return list;
	}

	/**
	 * @template R
	 * @param {R} start what it starts from
	 * @param {(sum: R, item: T) => R} fn what adds an item
	 * @returns {R} each item added
	 */
	fold(start, fn) {
		/** @type {Mutable<R>} */
		let sum = start;
		for (const item of this.items) sum = fn(sum, item);
		return sum;
	}
}

/**
 * @template T
 * @param {T} item an item, taken
 * @returns {List<T>} a list of it
 */
const wrapped = (item) => {
	/** @type {Mutable<List<T>>} */
	const list = new List();
	list.add(item);
	return list;
};

module.exports = { List, wrapped };
