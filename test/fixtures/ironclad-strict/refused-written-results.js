"use strict";

// What a method returns as a `Borrowed<T>` is only read, and one returning a
// `MutablyBorrowed<T>` of its own field is `&mut self`.

/** @import { Borrowed, Mutable, MutablyBorrowed } from "../../../tooling/ironclad/ironclad" */

class Inner {
	constructor() {
		/** @type {number[]} */
		this.list = [1];
	}
}

class Box {
	constructor() {
		/** @type {Inner} */
		this.inner = new Inner();
	}

	/**
	 * @returns {Borrowed<Inner>} only read
	 */
	get() {
		return this.inner;
	}

	/**
	 * @returns {MutablyBorrowed<Inner>} written through
	 */
	getMut() {
		return this.inner;
	}
}

/**
 * @returns {number} a number
 */
const assigned = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	box.get().list = []; // refused: E0594
	const inner = box.get();
	inner.list = []; // refused: E0594
	inner.list.push(1); // refused: E0596
	return box.inner.list.length;
};

/**
 * @returns {number} a number
 */
const run = () => {
	const box = new Box();
	box.getMut().list = []; // refused: E0596
	return box.inner.list.length + assigned();
};

module.exports = { run };
