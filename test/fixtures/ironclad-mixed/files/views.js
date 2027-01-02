"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed, Mutable, MutablyBorrowed } from "../../../../tooling/ironclad/markers" */

/** The kinds of some nodes. */
const KINDS = new Uint8Array([3, 1, 4, 1, 5]);

/** A tree in columns, as the parsers of this repository keep theirs. */
class Tree {
	/**
	 * @param {i32} size how many nodes it has room for
	 */
	constructor(size) {
		/** @type {Mutable<Int32Array>} */
		this.types = new Int32Array(size);
		/** @type {Mutable<Uint8Array>} */
		this.flags = new Uint8Array(size);
		/** @type {i32} */
		this.count = 0;
	}

	/**
	 * @param {i32} type its type
	 * @returns {i32} its number
	 */
	add(type) {
		if (this.count === this.types.length) this.grow();
		const at = this.count++;
		this.types[at] = type;
		return at;
	}

	/**
	 * @returns {void}
	 */
	grow() {
		/** @type {Mutable<Int32Array>} */
		const wider = new Int32Array(this.types.length * 2);
		wider.set(this.types);
		this.types = wider;
	}

	/**
	 * @returns {i32} the sum of its types
	 */
	sum() {
		let total = 0;
		for (let i = 0; i < this.count; i++) total += this.types[i];
		return total;
	}

	/**
	 * @param {Int32Array} types what it has from now on
	 * @returns {void}
	 */
	adopt(types) {
		this.count = types.length;
		this.types = types;
	}

	/**
	 * @returns {Int32Array} its types, which it has no more
	 */
	release() {
		const empty = new Int32Array(1);
		const types = this.types;
		this.types = empty;
		this.count = 0;
		return types;
	}

	/**
	 * @param {(types: Borrowed<Int32Array>, count: i32) => i32} read what reads them
	 * @returns {i32} what it returns
	 */
	lend(read) {
		return read(this.types, this.count);
	}
}

/**
 * @param {MutablyBorrowed<Int32Array>} items numbers
 * @param {() => void} run what runs between two of them
 * @returns {i32} what the last was before
 */
const fill = (items, run) => {
	let last = 0;
	for (let i = 0; i < items.length; i++) {
		last = items[i];
		items[i] = i * 10;
		run();
	}
	return last;
};

/**
 * @param {Borrowed<Int32Array>} items numbers
 * @returns {i32} their sum
 */
const sumOf = (items) => {
	let sum = 0;
	for (let i = 0; i < items.length; i++) sum += items[i];
	return sum;
};

/**
 * @param {Borrowed<Int32Array[]>} lists lists of numbers
 * @returns {i32} the sum of all
 */
const sumAll = (lists) => {
	let sum = 0;
	for (const list of lists) sum += sumOf(list);
	return sum;
};

/**
 * @param {Int32Array} items numbers
 * @returns {Int32Array} them, each doubled
 */
const doubled = (items) => {
	/** @type {Mutable<Int32Array>} */
	const own = items;
	for (let i = 0; i < own.length; i++) own[i] *= 2;
	return own;
};

/**
 * @param {(size: i32) => Int32Array} make what makes some
 * @returns {i32} their sum
 */
const sumMade = (make) => {
	const made = make(4);
	return sumOf(made);
};

/**
 * @param {i32} at a place
 * @returns {i32} the kind there
 */
const kindAt = (at) => KINDS[at];

module.exports = { KINDS, Tree, doubled, fill, kindAt, sumAll, sumMade, sumOf };
