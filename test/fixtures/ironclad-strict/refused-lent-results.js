"use strict";

// What a call lends back borrows its argument while it is used, and is only read.
// Refused with rustc's codes.

/** @import { Borrowed, i32, Mutable, MutablyBorrowed, Owned } from "../../../tooling/ironclad/ironclad" */

class Hooks {
	constructor() {
		/** @type {i32[]} */
		this.list = [1, 2];
	}
}

class Parser {
	/**
	 * @param {Borrowed<Hooks, "a">} hooks kept while the parser is used
	 */
	constructor(hooks) {
		this.hooks = hooks;
	}

	/**
	 * @returns {i32} how many
	 */
	count() {
		return this.hooks.list.length;
	}
}

class Writer {
	/**
	 * @param {MutablyBorrowed<Hooks, "a">} hooks written while the writer is used
	 */
	constructor(hooks) {
		this.hooks = hooks;
	}

	/**
	 * @returns {i32} how many
	 */
	fill() {
		this.hooks.list = [1, 2, 3];
		return this.hooks.list.length;
	}
}

class Box {
	constructor() {
		/** @type {Hooks} */
		this.hooks = new Hooks();
	}

	/**
	 * @returns {Borrowed<Hooks>} its hooks
	 */
	get() {
		return this.hooks;
	}
}

/**
 * @param {Borrowed<Box, "a">} box a box
 * @returns {Borrowed<Hooks, "a">} its hooks
 */
const hooksOf = (box) => box.hooks;

/**
 * @param {MutablyBorrowed<Hooks>} hooks emptied
 * @returns {i32} how many
 */
const clear = (hooks) => {
	hooks.list = [];
	return hooks.list.length;
};

/**
 * @returns {Borrowed<Hooks, "a">} hooks of a box that is gone
 */
const ofLocal = () => {
	const box = new Box();
	return hooksOf(box); // refused: E0515
};

/**
 * @returns {i32} a number
 */
const replaced = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const hooks = hooksOf(box);
	box.hooks = new Hooks(); // refused: E0506
	return hooks.list.length;
};

/**
 * @returns {i32} a number
 */
const patterned = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const { list } = hooksOf(box);
	box.hooks.list = []; // refused: E0506
	return list.length;
};

/**
 * @returns {i32} a number
 */
const written = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	hooksOf(box).list = []; // refused: E0594
	return box.hooks.list.length;
};

/**
 * @returns {i32} a number
 */
const passed = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	return clear(hooksOf(box)); // refused: E0596
};

/**
 * @returns {i32} a number
 */
const temporary = () => {
	const hooks = hooksOf(new Box()); // refused: E0716
	return hooks.list.length;
};

/**
 * @returns {i32} a number
 */
const receiver = () => {
	const hooks = new Box().get(); // refused: E0716
	return hooks.list.length;
};

/**
 * @returns {i32} a number
 */
const throughCall = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const parser = new Parser(hooksOf(box));
	box.hooks = new Hooks(); // refused: E0506
	return parser.count();
};

/**
 * @returns {i32} a number
 */
const run = () =>
	ofLocal().list.length +
	replaced() +
	patterned() +
	written() +
	passed() +
	temporary() +
	receiver() +
	throughCall();

module.exports = { run };
