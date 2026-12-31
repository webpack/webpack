"use strict";

// A lifetime named by a method's, a closure's or a function value's result, and
// by a `return` with a `finally` still to run.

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
		/** @type {Hooks[]} */
		this.others = [new Hooks()];
	}

	/**
	 * @returns {Owned<Parser, "this">} a parser of its own hooks
	 */
	own() {
		return new Parser(this.hooks);
	}

	/**
	 * @returns {Owned<Parser, "this">} a parser of its first others
	 */
	first() {
		const parser = new Parser(this.others[0]);
		return parser;
	}

	/**
	 * @param {Borrowed<Hooks, "a">} hooks what the parser reads
	 * @param {i32} depth how often it calls itself
	 * @returns {Owned<Parser, "a">} a parser, which borrows nothing of this
	 */
	of(hooks, depth) {
		return depth === 0 ? new Parser(hooks) : this.of(hooks, depth - 1);
	}

	/**
	 * @param {Borrowed<Hooks, "this">} hooks living as long as this
	 * @returns {Owned<Parser, "this">} a parser of one or the other
	 */
	either(hooks) {
		return hooks.list.length > 2 ? new Parser(hooks) : new Parser(this.hooks);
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
}

class Special extends Factory {
	/**
	 * @returns {Owned<Parser, "this">} its base's
	 */
	own() {
		return super.own();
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
 * @param {Borrowed<Factory, "a">} factory a factory
 * @returns {Owned<Parser, "a">} a parser of its hooks
 */
const deep = (factory) => new Parser(factory.hooks);

/**
 * @returns {i32} a number
 */
const ofMethods = () => {
	/** @type {Mutable<Special>} */
	const factory = new Special();
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	const parser = factory.of(hooks, 2);
	// It borrows the argument, not the factory.
	factory.renew();
	let sum = parser.count();
	hooks.list = [1];
	const own = factory.own();
	const first = factory.first();
	const either = factory.either(hooks);
	const other = deep(factory);
	sum += own.count() + first.count() + either.count() + other.count();
	factory.renew();
	/** @type {Mutable<Writer>} */
	const writer = factory.writer();
	sum = sum * 10 + writer.fill();
	return sum * 10 + factory.hooks.list.length;
};

/**
 * @returns {i32} a number
 */
const ofClosures = () => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	/**
	 * @param {Borrowed<Hooks, "a">} given what the parser reads
	 * @returns {Owned<Parser, "a">} a new parser
	 */
	const make = (given) => new Parser(given);
	/**
	 * @returns {Owned<Parser, "a">} a parser of what it captures
	 */
	const captured = () => new Parser(hooks);
	/**
	 * @returns {Owned<Parser, "a">} that parser
	 */
	const nested = () => captured();
	const one = make(hooks);
	const two = captured();
	const three = nested();
	const count = one.count() + two.count() + three.count();
	hooks.list = [];
	return count * 10 + hooks.list.length;
};

/**
 * @param {(hooks: Borrowed<Hooks, "a">) => Owned<Parser, "a">} make makes a parser
 * @returns {i32} a number
 */
const using = (make) => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	const parser = make(hooks);
	const count = parser.count();
	hooks.list = [];
	return count * 10 + hooks.list.length;
};

/**
 * @returns {i32} a number
 */
const ofValues = () => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	const make = parserOf;
	const parser = make(hooks);
	const count = parser.count();
	const makeWriter = writerOf;
	/** @type {Mutable<Writer>} */
	const writer = makeWriter(hooks);
	return (
		count +
		writer.fill() * 10 +
		hooks.list.length * 100 +
		using(parserOf) +
		using((given) => new Parser(given))
	);
};

/**
 * @param {i32} code a number, thrown on
 */
const refuse = (code) => {
	if (code > 0) throw new Error("refused");
};

/**
 * @param {Borrowed<Hooks, "a">} hooks what the parser reads
 * @param {i32} code thrown on by the `finally`
 * @returns {Owned<Parser, "a">} a parser, let go where that throws
 */
const guarded = (hooks, code) => {
	try {
		const parser = new Parser(hooks);
		if (parser.count() > 5) return parserOf(hooks);
		return parser;
	} finally {
		refuse(code);
	}
};

/**
 * @param {MutablyBorrowed<Hooks, "a">} hooks what the writer writes
 * @param {MutablyBorrowed<i32[]>} log written by the `finally`
 * @returns {Owned<Writer, "a">} a writer
 */
const logged = (hooks, log) => {
	try {
		return new Writer(hooks);
	} finally {
		log.push(1);
	}
};

/**
 * @returns {i32} a number
 */
const ofFinally = () => {
	/** @type {Mutable<Hooks>} */
	const hooks = new Hooks();
	let sum = 0;
	for (let i = 0; i < 4; i++) {
		try {
			const parser = guarded(hooks, i % 2);
			sum += parser.count();
		} catch (_err) {
			sum += 10;
		}
	}
	/** @type {Mutable<i32[]>} */
	const log = [];
	/** @type {Mutable<Writer>} */
	const writer = logged(hooks, log);
	return sum * 10 + writer.fill() + log.length;
};

// call: ofMethods()
// call: ofClosures()
// call: ofValues()
// call: ofFinally()
module.exports = { ofClosures, ofFinally, ofMethods, ofValues };
