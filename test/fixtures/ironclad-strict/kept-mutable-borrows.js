"use strict";

// A `MutablyBorrowed<T, "a">` a constructor keeps is Rust's `&'a mut T`: written
// through the instance, and free for others again after its last use.

// call: written(3)
// call: ofField()
// call: ofThis()
// call: inherited()
// call: looped(4)
// call: thrown()

/** @import { Borrowed, i32, Mutable, MutablyBorrowed } from "../../../tooling/ironclad/ironclad" */

class Scope {
	constructor() {
		/** @type {string[]} */
		this.names = ["first"];
		/** @type {i32} */
		this.depth = 1;
	}
}

class Writer {
	/**
	 * @param {MutablyBorrowed<Scope, "a">} scope what it writes while it is used
	 */
	constructor(scope) {
		scope.depth++;
		this.scope = scope;
	}

	/**
	 * @param {string} name a name to add
	 * @returns {void}
	 */
	add(name) {
		this.scope.names.push(`${name} ${this.scope.names.length}`);
	}

	/**
	 * @returns {void}
	 */
	empty() {
		this.scope.names = [];
	}

	/**
	 * @returns {Borrowed<string[]>} its names
	 */
	all() {
		return this.scope.names;
	}
}

class LoudWriter extends Writer {
	/**
	 * @param {MutablyBorrowed<Scope, "a">} scope what it writes while it is used
	 */
	constructor(scope) {
		super(scope);
		this.count = 2;
	}

	/**
	 * @returns {void}
	 */
	shout() {
		for (let i = 0; i < this.count; i++) this.add("LOUD");
	}
}

class Appender {
	/**
	 * @param {MutablyBorrowed<string[], "a">} list a field of another
	 */
	constructor(list) {
		this.list = list;
	}

	/**
	 * @param {string} name a name to add
	 * @returns {i32} how many names
	 */
	add(name) {
		this.list.push(name);
		return this.list.length;
	}
}

class Holder {
	constructor() {
		this.scope = new Scope();
		/** @type {i32} */
		this.used = 0;
	}

	/**
	 * @returns {i32} how many names, writing another field meanwhile
	 */
	run() {
		/** @type {Mutable<Writer>} */
		const writer = new Writer(this.scope);
		writer.add("held");
		this.used++;
		writer.add("again");
		return writer.all().length * 10 + this.used;
	}
}

/**
 * @param {i32} count how many names to add
 * @returns {string} the names, read past the last use of the writer
 */
const written = (count) => {
	/** @type {Mutable<Scope>} */
	const scope = new Scope();
	/** @type {Mutable<Writer>} */
	const writer = new Writer(scope);
	writer.empty();
	const add = () => {
		writer.add("name");
	};
	for (let i = 0; i < count; i++) add();
	const last = writer.all().length;
	scope.names.push(`end ${last}`);
	return `${scope.names.join()} ${scope.depth}`;
};

/**
 * @returns {i32} a number, another field read and written meanwhile
 */
const ofField = () => {
	/** @type {Mutable<Scope>} */
	const scope = new Scope();
	/** @type {Mutable<Appender>} */
	const appender = new Appender(scope.names);
	scope.depth = 7;
	appender.add("second");
	const count = appender.add(`third ${scope.depth}`);
	return count * 10 + scope.names.length;
};

/**
 * @returns {i32} a number
 */
const ofThis = () => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	return holder.run() * 100 + holder.run();
};

/**
 * @returns {string} the names a derived class wrote
 */
const inherited = () => {
	/** @type {Mutable<Scope>} */
	const scope = new Scope();
	/** @type {Mutable<LoudWriter>} */
	const writer = new LoudWriter(scope);
	writer.shout();
	return scope.names.join();
};

/**
 * @param {i32} count how many turns, each with a writer of its own
 * @returns {i32} how many names
 */
const looped = (count) => {
	/** @type {Mutable<Scope>} */
	const scope = new Scope();
	for (let i = 0; i < count; i++) {
		if (scope.names.length > 3) scope.names = [];
		/** @type {Mutable<Writer>} */
		const writer = new Writer(scope);
		writer.add("turn");
		if (i === 1) continue;
		writer.add("more");
	}
	return scope.names.length + scope.depth * 10;
};

/**
 * @returns {i32} a number read after an error left the writer behind
 */
const thrown = () => {
	/** @type {Mutable<Scope>} */
	const scope = new Scope();
	try {
		/** @type {Mutable<Writer>} */
		const writer = new Writer(scope);
		writer.add("before");
		if (writer.all().length > 1) throw new Error("full");
		writer.empty();
	} catch (_err) {
		scope.names.push("caught");
	}
	return scope.names.length;
};

module.exports = { inherited, looped, ofField, ofThis, thrown, written };
