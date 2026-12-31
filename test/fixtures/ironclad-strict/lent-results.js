"use strict";

// A call lending back what its parameter holds, `fn(&'a Box) -> &'a Hooks`: the
// argument is borrowed while the result is used.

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
 * @param {Borrowed<Box, "a">} box a box
 * @returns {Owned<Parser, "a">} a parser of its hooks
 */
const parserOf = (box) => new Parser(hooksOf(box));

/**
 * @returns {i32} a number
 */
const kept = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const hooks = hooksOf(box);
	let sum = hooks.list.length;
	box.hooks = new Hooks();
	const same = box.get();
	sum += same.list.length;
	box.hooks.list = [1, 2, 3, 4];
	return sum * 10 + hooksOf(box).list.length;
};

/**
 * @returns {i32} a number
 */
const taken = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const { list } = hooksOf(box);
	const { list: again } = box.get();
	const sum = list.length + again.length;
	box.hooks.list = [];
	return sum * 10 + box.hooks.list.length;
};

/**
 * @returns {i32} a number
 */
const borrowedOn = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const alias = hooksOf;
	const parser = new Parser(alias(box));
	const other = new Parser(box.get());
	const last = parserOf(box);
	const sum = parser.count() + other.count() + last.count();
	box.hooks = new Hooks();
	return sum;
};

// call: kept()
// call: taken()
// call: borrowedOn()
module.exports = { borrowedOn, kept, taken };
