"use strict";

// A `Borrowed<T, "a">` a constructor keeps: what it borrows is not written, moved
// or freed until the instance's last use. Refused with rustc's codes.

/** @import { Borrowed, i32, Mutable, MutablyBorrowed } from "../../../tooling/ironclad/ironclad" */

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
	 * @returns {i32} how many hooks
	 */
	count() {
		return this.hooks.list.length;
	}

	/**
	 * @returns {Borrowed<i32[]>} the hooks
	 */
	all() {
		return this.hooks.list;
	}

	/**
	 * @returns {void}
	 */
	empty() {
		this.hooks.list = []; // refused: error[E0594]: cannot assign to `this.hooks.list`, as `hooks` is behind a `&` reference
	}
}

class Inner extends Parser {
	/**
	 * @param {Borrowed<Hooks>} hooks lent for the call alone
	 */
	constructor(hooks) {
		super(hooks); // refused: E0621
	}
}

/**
 * @returns {i32} a number
 */
const written = () => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	const parser = new Parser(hooks);
	hooks.list = []; // refused: E0506
	return parser.count();
};

/**
 * @returns {i32} a number
 */
const pushed = () => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	const parser = new Parser(hooks);
	hooks.list.push(3); // refused: E0502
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
	const parser = new Parser(hooks);
	return take(hooks) + parser.count(); // refused: E0505
};

/**
 * @returns {i32} a number
 */
const lentBack = () => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	const parser = new Parser(hooks);
	const list = parser.all();
	hooks.list = []; // refused: E0506
	return list.length;
};

/**
 * @returns {i32} a number
 */
const inClosure = () => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	const parser = new Parser(hooks);
	/** @returns {i32} how many */
	const count = () => parser.count();
	const empty = () => {
		hooks.list = [];
	};
	empty(); // refused: E0502
	return count();
};

/**
 * @returns {i32} a number
 */
const temporary = () => {
	const parser = new Parser(new Hooks()); // refused: E0716
	return parser.count();
};

/**
 * @returns {Parser} a parser of hooks that are gone
 */
const outlives = () => {
	const hooks = new Hooks();
	const parser = new Parser(hooks);
	return parser; // refused: it stays in the `const` it is made for
};

/**
 * @param {Borrowed<Parser>} parser a parser
 * @param {MutablyBorrowed<Hooks>} hooks its hooks
 * @returns {i32} a number
 */
const both = (parser, hooks) => {
	const list = parser.all();
	hooks.list = [];
	return list.length;
};

/**
 * @returns {i32} a number
 */
const oneCall = () => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	const parser = new Parser(hooks);
	return both(parser, hooks); // refused: E0502
};

/**
 * @returns {i32} a number
 */
const run = () => {
	const hooks = new Hooks();
	const inner = new Inner(hooks);
	/** @type {Mutable<Parser>} */
	const parser = new Parser(hooks);
	parser.empty();
	const other = outlives();
	return (
		inner.count() +
		other.count() +
		written() +
		pushed() +
		moved() +
		lentBack() +
		inClosure() +
		temporary() +
		oneCall()
	);
};

module.exports = { run };
