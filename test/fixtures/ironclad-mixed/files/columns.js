"use strict";

/** @import { f64, i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed, Mutable, MutablyBorrowed } from "../../../../tooling/ironclad/markers" */

class Leaf {
	/**
	 * @param {string} name what it is called
	 */
	constructor(name) {
		/** @type {string} */
		this.name = name;
	}
}

/** What a parser keeps of a source, in plain arrays. */
class Columns {
	constructor() {
		/** @type {Mutable<i32[]>} */
		this.starts = [];
		/** @type {Mutable<string[]>} */
		this.names = [];
		/** @type {Mutable<f64[]>} */
		this.weights = [];
		/** @type {Mutable<(f64 | undefined)[]>} */
		this.maybe = [];
		/** @type {Mutable<boolean[]>} */
		this.flags = [];
		/** @type {Mutable<Leaf[]>} */
		this.leaves = [];
		/** @type {Mutable<i32[][]>} */
		this.rows = [];
		/** @type {Mutable<string[]> | undefined} */
		this.extra = undefined;
	}

	/**
	 * @param {string} name a name
	 * @param {i32} start where it starts
	 * @returns {void}
	 */
	add(name, start) {
		this.names.push(name);
		this.starts.push(start);
		this.weights.push(start / 2);
		this.maybe.push(start % 2 === 0 ? undefined : start);
		this.flags.push(start % 2 === 0);
		this.leaves.push(new Leaf(name));
		this.rows.push([start, start + 1]);
	}

	/**
	 * @returns {void}
	 */
	clear() {
		this.starts = [];
		this.names = [];
		this.leaves = [];
		this.rows = [];
	}

	/**
	 * @returns {string} all it has
	 */
	show() {
		let text = this.names.join();
		for (const start of this.starts) text += `;${start}`;
		for (const leaf of this.leaves) text += `/${leaf.name}`;
		return text;
	}

	/**
	 * @returns {string[]} its names, which it has no more
	 */
	takeNames() {
		const names = this.names;
		this.names = [];
		return names;
	}

	/**
	 * @param {(names: Borrowed<string[]>, starts: Borrowed<i32[]>) => void} run what is lent both
	 * @returns {i32} how many starts there are then
	 */
	lend(run) {
		run(this.names, this.starts);
		return this.starts.length;
	}
}

/**
 * @param {Borrowed<string[]>} names names
 * @returns {i32} how long they are
 */
const lengthOf = (names) => {
	let length = 0;
	for (const name of names) length += name.length;
	return length;
};

/**
 * @param {MutablyBorrowed<i32[]>} items numbers
 * @returns {void}
 */
const double = (items) => {
	for (let i = 0; i < items.length; i++) items[i] *= 2;
	items.push(0);
};

/**
 * @param {MutablyBorrowed<i32[]>} items numbers
 * @param {(item: i32) => i32} change what each becomes
 * @returns {i32} how many there are
 */
const mapAll = (items, change) => {
	for (let i = 0; i < items.length; i++) items[i] = change(items[i]);
	return items.length;
};

/**
 * @param {Borrowed<string[]>} names names
 * @param {(name: string) => void} run what sees each
 * @returns {void}
 */
const eachOf = (names, run) => {
	for (const name of names) run(name);
};

module.exports = { Columns, Leaf, double, eachOf, lengthOf, mapAll };
