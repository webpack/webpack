"use strict";

// `@returns {Owned<Parser, "a">}` is Rust's `Parser<'a>`: what the function returns
// borrows its parameters of that lifetime, for as long as the caller uses it.

// call: made()
// call: chosen(1)
// call: chosen(3)
// call: mutable()
// call: absent(0)
// call: absent(2)
// call: thrown()

/** @import { Borrowed, i32, Mutable, MutablyBorrowed, Owned } from "../../../tooling/ironclad/ironclad" */

class Hooks {
	/**
	 * @param {i32} count how many
	 */
	constructor(count) {
		/** @type {i32[]} */
		this.list = [count, count + 1];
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
	 * @returns {i32} a number
	 */
	sum() {
		return this.hooks.list[0] + this.hooks.list.length * 10;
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
	add() {
		this.hooks.list.push(this.hooks.list.length);
	}
}

/**
 * @param {Borrowed<Hooks, "a">} hooks what the parser reads
 * @returns {Owned<Parser, "a">} a new parser
 */
const parserOf = (hooks) => new Parser(hooks);

/**
 * @param {Borrowed<Hooks, "a">} hooks what the parser reads
 * @param {Borrowed<Hooks>} others only read by the call
 * @returns {Owned<Parser, "a">} a parser, by one of three ways
 */
const choose = (hooks, others) => {
	const parser = new Parser(hooks);
	if (others.list[0] > 5) throw new Error("too many");
	if (others.list[0] > 2) return parser;
	return parser.sum() > 0 ? parserOf(hooks) : new Parser(hooks);
};

/**
 * @param {MutablyBorrowed<Hooks, "a">} hooks what the writer writes
 * @returns {Owned<Writer, "a">} a writer, used once already
 */
const writerOf = (hooks) => {
	/** @type {Mutable<Writer>} */
	const writer = new Writer(hooks);
	writer.add();
	return writer;
};

/**
 * @param {Borrowed<Hooks, "a">} hooks what the parser reads
 * @param {i32} count a number
 * @returns {Owned<Parser | null, "a">} a parser, or none
 */
const maybe = (hooks, count) => {
	if (count === 0) return null;
	return new Parser(hooks);
};

/**
 * @returns {i32} a number
 */
const made = () => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks(3);
	const parser = parserOf(hooks);
	const other = parserOf(hooks);
	const sum = parser.sum() + other.sum();
	hooks.list = [];
	return sum + hooks.list.length;
};

/**
 * @param {i32} count a number
 * @returns {i32} a number, what the call alone read written meanwhile
 */
const chosen = (count) => {
	const hooks = new Hooks(count);
	/** @type {Mutable<Hooks>} */
	const others = new Hooks(count);
	const parser = choose(hooks, others);
	others.list = [];
	return parser.sum() + others.list.length;
};

/**
 * @returns {i32} how many, read past the last use of the writer
 */
const mutable = () => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks(1);
	/** @type {Mutable<Writer>} */
	const writer = writerOf(hooks);
	writer.add();
	return hooks.list.length;
};

/**
 * @param {i32} count a number
 * @returns {i32} a number
 */
const absent = (count) => {
	const hooks = new Hooks(count);
	const parser = maybe(hooks, count);
	return parser === null ? -1 : parser.sum();
};

/**
 * @returns {i32} a number
 */
const thrown = () => {
	const hooks = new Hooks(1);
	try {
		const parser = choose(hooks, new Hooks(9));
		return parser.sum();
	} catch (_err) {
		return hooks.list.length;
	}
};

module.exports = { absent, chosen, made, mutable, thrown };
