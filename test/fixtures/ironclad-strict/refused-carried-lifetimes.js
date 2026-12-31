"use strict";

// What `@returns {Owned<Parser, "a">}` gives borrows only parameters typed `"a"`,
// and those stay borrowed while the caller uses it. Refused with rustc's codes.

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
	 * @returns {void}
	 */
	empty() {
		this.hooks.list = [];
	}
}

/**
 * @param {Borrowed<Hooks, "a">} hooks what the parser reads
 * @returns {Owned<Parser, "a">} a new parser
 */
const parserOf = (hooks) => new Parser(hooks);

/**
 * @param {MutablyBorrowed<Hooks, "a">} hooks what the writer writes
 * @returns {Owned<Writer, "a">} a new writer
 */
const writerOf = (hooks) => new Writer(hooks);

/**
 * @param {Borrowed<Hooks, "a">} hooks not what the parser reads
 * @returns {Owned<Parser, "a">} a parser of hooks that are gone
 */
const ofLocal = (hooks) => {
	/** @type {Mutable<Hooks>} */
	const own = new Hooks();
	own.list = [hooks.list.length];
	const parser = new Parser(own); // refused: E0515
	if (own.list[0] > 5) return new Parser(hooks);
	return parser;
};

/**
 * @param {Borrowed<Hooks, "a">} hooks read by one
 * @param {Borrowed<Hooks, "b">} others read by the other, which `"a"` does not name
 * @returns {Owned<Parser, "a">} a parser
 */
const ofOther = (hooks, others) =>
	hooks.list.length > 1 ? new Parser(hooks) : new Parser(others); // refused: E0621

/**
 * @param {Borrowed<Hooks, "a">} hooks what the parser reads
 * @returns {Parser} a parser, no type saying what it borrows
 */
const unnamed = (hooks) => {
	const parser = new Parser(hooks);
	return parser; // refused: it stays in the `const` it is made for
};

/**
 * @returns {i32} a number
 */
const written = () => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	const parser = parserOf(hooks);
	hooks.list = []; // refused: E0506
	return parser.count();
};

/**
 * @param {Hooks} hooks some hooks, taken
 * @returns {i32} how many
 */
const take = (hooks) => hooks.list.length;

/**
 * @returns {i32} a number
 */
const moved = () => {
	const hooks = new Hooks();
	const parser = parserOf(hooks);
	return take(hooks) + parser.count(); // refused: E0505
};

/**
 * @returns {i32} a number
 */
const readMeanwhile = () => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	/** @type {Mutable<Writer>} */
	const writer = writerOf(hooks);
	const count = hooks.list.length; // refused: E0502
	writer.empty();
	return count;
};

/**
 * @returns {i32} a number
 */
const temporary = () => {
	const parser = parserOf(new Hooks()); // refused: E0716
	return parser.count();
};

/**
 * @returns {i32} a number
 */
const mapped = () => {
	const all = [new Hooks()];
	const parsers = all.map(parserOf); // refused: do not pass it on
	return parsers.length;
};

/**
 * @returns {i32} a number
 */
const run = () => {
	const hooks = new Hooks();
	const first = ofLocal(hooks);
	const second = ofOther(hooks, hooks);
	const third = unnamed(hooks);
	return first.count() + second.count() + third.count();
};

module.exports = {
	mapped,
	moved,
	readMeanwhile,
	run,
	temporary,
	written
};
