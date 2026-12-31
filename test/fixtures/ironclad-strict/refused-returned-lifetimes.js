"use strict";

// What a method, a closure, a function value or a `return` with a `finally`
// gives borrows as its types say. Refused with rustc's codes.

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

class Factory {
	constructor() {
		/** @type {Hooks} */
		this.hooks = new Hooks();
	}

	/**
	 * @returns {Owned<Parser, "this">} a parser of its own hooks
	 */
	own() {
		return new Parser(this.hooks);
	}

	/**
	 * @returns {Owned<Parser, "a">} one no type says borrows this
	 */
	unnamed() {
		return new Parser(this.hooks); // refused: E0621
	}

	/**
	 * @param {Borrowed<Hooks, "a">} hooks not of the lifetime the result names
	 * @returns {Owned<Parser, "this">} a parser
	 */
	other(hooks) {
		return new Parser(hooks); // refused: E0621
	}

	/**
	 * @param {Borrowed<Hooks, "a">} hooks what the parser reads
	 * @returns {Owned<Parser, "a">} a parser
	 */
	of(hooks) {
		return new Parser(hooks);
	}

	/**
	 * @returns {Owned<Writer, "this">} a writer of its own hooks
	 */
	writer() {
		return new Writer(this.hooks);
	}

	/**
	 * @returns {void}
	 */
	renew() {
		this.hooks = new Hooks();
	}

	/**
	 * @returns {Owned<Parser, "this">} a parser of what the `finally` lets go
	 */
	replaced() {
		try {
			return new Parser(this.hooks);
		} finally {
			this.hooks = new Hooks(); // refused: E0506
		}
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
 * @param {MutablyBorrowed<Hooks, "a">} hooks what the writer writes
 * @returns {Owned<Writer, "a">} a writer
 */
const readAfter = (hooks) => {
	try {
		return new Writer(hooks);
	} finally {
		hooks.list.push(1); // refused: E0502
	}
};

/**
 * @param {MutablyBorrowed<Hooks, "a">} hooks what the parser reads
 * @returns {Owned<Parser, "a">} a parser
 */
const writtenAfter = (hooks) => {
	try {
		return new Parser(hooks);
	} finally {
		hooks.list = [1]; // refused: E0506
		hooks.list.push(1); // refused: E0502
	}
};

/**
 * @returns {Owned<Parser, "a">} a parser of a factory that is gone
 */
const ofLocal = () => {
	const factory = new Factory();
	return factory.own(); // refused: E0515
};

/**
 * @returns {i32} a number
 */
const replaced = () => {
	/** @type {Mutable<Factory>} */
	const factory = new Factory();
	const parser = factory.own();
	factory.hooks = new Hooks(); // refused: E0506
	return parser.count();
};

/**
 * @returns {i32} a number
 */
const mutated = () => {
	/** @type {Mutable<Factory>} */
	const factory = new Factory();
	const parser = factory.own();
	factory.renew(); // refused: E0502
	return parser.count();
};

/**
 * @returns {i32} a number
 */
const twice = () => {
	/** @type {Mutable<Factory>} */
	const factory = new Factory();
	/** @type {Mutable<Writer>} */
	const writer = factory.writer();
	/** @type {Mutable<Writer>} */
	const other = factory.writer(); // refused: E0499
	return writer.fill() + other.fill();
};

/**
 * @returns {i32} a number
 */
const ofArgument = () => {
	const factory = new Factory();
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	const parser = factory.of(hooks);
	hooks.list = []; // refused: E0506
	return parser.count();
};

/**
 * @param {Factory} factory a factory, taken
 * @returns {i32} how many
 */
const take = (factory) => factory.hooks.list.length;

/**
 * @returns {i32} a number
 */
const moved = () => {
	const factory = new Factory();
	const parser = factory.own();
	return take(factory) + parser.count(); // refused: E0505
};

/**
 * @returns {i32} a number
 */
const temporary = () => {
	const parser = new Factory().own(); // refused: E0716
	return parser.count();
};

/**
 * @returns {i32} a number
 */
const inClosure = () => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	/**
	 * @returns {Owned<Parser, "a">} a parser of what it captures
	 */
	const make = () => new Parser(hooks);
	const parser = make();
	hooks.list = []; // refused: E0506
	return parser.count();
};

/**
 * @returns {i32} a number
 */
const ofItsOwn = () => {
	/**
	 * @returns {Owned<Parser, "a">} a parser of hooks that are gone
	 */
	const make = () => {
		const hooks = new Hooks();
		return new Parser(hooks); // refused: E0515
	};
	const parser = make();
	return parser.count();
};

/**
 * @returns {i32} a number
 */
const escaping = () => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	/**
	 * @returns {Owned<Writer, "a">} a writer of what it captures
	 */
	const make = () => new Writer(hooks); // refused: captured variable cannot escape `FnMut` closure body
	/** @type {Mutable<Writer>} */
	const writer = make();
	return writer.fill();
};

/**
 * @returns {i32} a number
 */
const ofValue = () => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	const make = parserOf;
	const parser = make(hooks);
	hooks.list = []; // refused: E0506
	return parser.count();
};

/**
 * @param {(hooks: Borrowed<Hooks, "a">) => Owned<Parser, "a">} make makes a parser
 * @returns {i32} a number
 */
const using = (make) => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	const parser = make(hooks);
	hooks.list = []; // refused: E0506
	return parser.count();
};

/**
 * @param {(hooks: MutablyBorrowed<Hooks, "a">) => Owned<Writer, "a">} make makes a writer
 * @returns {i32} a number
 */
const writing = (make) => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	/** @type {Mutable<Writer>} */
	const writer = make(hooks);
	return writer.fill();
};

/**
 * @returns {i32} a number
 */
const passed = () => writing(writerOf); // refused: call this one by its name

/**
 * @returns {i32} a number
 */
const run = () => {
	/** @type {Mutable<Factory>} */
	const factory = new Factory();
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	const unnamed = factory.unnamed();
	const other = factory.other(hooks);
	const local = ofLocal();
	const sum = unnamed.count() + other.count() + local.count();
	const late = factory.replaced();
	const parser = writtenAfter(hooks);
	if (parser.count() > 9) return 0;
	/** @type {Mutable<Writer>} */
	const writer = readAfter(hooks);
	return (
		sum +
		late.count() +
		writer.fill() +
		replaced() +
		mutated() +
		twice() +
		ofArgument() +
		moved() +
		temporary() +
		inClosure() +
		ofItsOwn() +
		escaping() +
		ofValue() +
		using(parserOf) +
		passed()
	);
};

module.exports = { run };
