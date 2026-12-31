"use strict";

// While an instance keeping a `MutablyBorrowed<T, "a">` is used, itself or what it
// lends, nothing else reads or writes what it holds. Refused with rustc's codes.

/** @import { Borrowed, i32, Mutable, MutablyBorrowed, ReferenceCounted } from "../../../tooling/ironclad/ironclad" */

class Scope {
	constructor() {
		/** @type {i32[]} */
		this.list = [1, 2];
		/** @type {i32} */
		this.depth = 1;
	}
}

class Shared {
	constructor() {
		/** @type {i32[]} */
		this.list = [1, 2];
	}
}

class Writer {
	/**
	 * @param {MutablyBorrowed<Scope, "a">} scope kept while the writer is used
	 */
	constructor(scope) {
		this.scope = scope;
	}

	/**
	 * @returns {void}
	 */
	empty() {
		this.scope.list = [];
	}

	/**
	 * @returns {Borrowed<i32[]>} what it writes
	 */
	all() {
		return this.scope.list;
	}
}

class Late extends Writer {
	/**
	 * @param {MutablyBorrowed<Scope, "a">} scope kept by the base
	 */
	constructor(scope) {
		super(scope);
		scope.depth = 2; // refused: E0382
	}
}

class Weaker extends Writer {
	/**
	 * @param {Borrowed<Scope, "a">} scope only read here
	 */
	constructor(scope) {
		super(scope); // refused: E0596
	}
}

class Mismatched {
	/**
	 * @param {Borrowed<Scope, "a">} scope only read here
	 */
	constructor(scope) {
		/** @type {MutablyBorrowed<Scope, "a">} */
		this.scope = scope; // refused: E0308
	}
}

class SharedWriter {
	/**
	 * @param {MutablyBorrowed<Shared, "a">} held kept while it is used
	 */
	constructor(held) {
		this.held = held;
	}
}

/**
 * @returns {i32} a number
 */
const read = () => {
	/** @type {Mutable<Scope>} */
	const scope = new Scope();
	/** @type {Mutable<Writer>} */
	const writer = new Writer(scope);
	const depth = scope.depth; // refused: E0503
	const count = scope.list.length; // refused: E0502
	writer.empty();
	return depth + count;
};

/**
 * @returns {void}
 */
const written = () => {
	/** @type {Mutable<Scope>} */
	const scope = new Scope();
	/** @type {Mutable<Writer>} */
	const writer = new Writer(scope);
	scope.depth = 4; // refused: E0506
	scope.list.push(3); // refused: E0499
	writer.empty();
};

/**
 * @returns {void}
 */
const twice = () => {
	/** @type {Mutable<Scope>} */
	const scope = new Scope();
	/** @type {Mutable<Writer>} */
	const writer = new Writer(scope);
	/** @type {Mutable<Writer>} */
	const other = new Writer(scope); // refused: E0499
	writer.empty();
	other.empty();
};

/**
 * @param {Scope} scope a scope, taken
 * @returns {i32} its depth
 */
const take = (scope) => scope.depth;

/**
 * @returns {i32} a number
 */
const moved = () => {
	/** @type {Mutable<Scope>} */
	const scope = new Scope();
	/** @type {Mutable<Writer>} */
	const writer = new Writer(scope);
	const depth = take(scope); // refused: E0505
	writer.empty();
	return depth;
};

/**
 * @returns {i32} a number
 */
const lentBefore = () => {
	/** @type {Mutable<Scope>} */
	const scope = new Scope();
	const { list } = scope;
	/** @type {Mutable<Writer>} */
	const writer = new Writer(scope); // refused: E0502
	writer.empty();
	return list[0];
};

/**
 * @returns {i32} a number
 */
const lentBack = () => {
	/** @type {Mutable<Scope>} */
	const scope = new Scope();
	const writer = new Writer(scope);
	const list = writer.all();
	scope.list = []; // refused: E0506
	return list[0];
};

/**
 * @returns {i32} a number
 */
const inClosure = () => {
	/** @type {Mutable<Scope>} */
	const scope = new Scope();
	/** @returns {i32} its depth */
	const depth = () => scope.depth;
	/** @type {Mutable<Writer>} */
	const writer = new Writer(scope);
	const known = depth(); // refused: E0502
	writer.empty();
	return known;
};

/**
 * @returns {i32} a number
 */
const inCallback = () => {
	/** @type {Mutable<Scope>} */
	const scope = new Scope();
	const writer = new Writer(scope);
	let sum = 0;
	writer.all().forEach((item) => {
		sum += item * scope.depth; // refused: E0503
	});
	return sum;
};

/**
 * @returns {void}
 */
const inFinally = () => {
	/** @type {Mutable<Scope>} */
	const scope = new Scope();
	/** @type {Mutable<Writer>} */
	const writer = new Writer(scope);
	try {
		scope.list = []; // refused: E0506
		return;
	} finally {
		writer.empty();
	}
};

/**
 * @returns {void}
 */
const counted = () => {
	/** @type {Mutable<ReferenceCounted<Shared>>} */
	const held = new Shared();
	const writer = new SharedWriter(held); // refused: which only what this function owns or is lent mutably gives
	writer.held.list = [];
};

module.exports = {
	Late,
	Mismatched,
	Weaker,
	counted,
	inCallback,
	inClosure,
	inFinally,
	lentBack,
	lentBefore,
	moved,
	read,
	twice,
	written
};
