"use strict";

// What a `RefCell<T>` holds written or replaced while it is borrowed, here, in
// a callee or a caller: refused as the program compiles, where Rust's panics.

/** @import { Borrowed, i32, Mutable, MutablyBorrowed, RefCell } from "../../../tooling/ironclad/ironclad" */

class Item {
	/**
	 * @param {i32} id its id
	 */
	constructor(id) {
		/** @type {i32} */
		this.id = id;
		/** @type {i32[]} */
		this.sizes = [id];
	}
}

class Scope {
	constructor() {
		/** @type {RefCell<Item[]>} */
		this.items = [];
		/** @type {RefCell<Map<i32, Item>>} */
		this.byId = new Map();
	}

	/**
	 * @returns {Borrowed<Item[]>} its items
	 */
	all() {
		return this.items;
	}
}

/**
 * @typedef {object} Log
 * @property {RefCell<Item[]>} entries what was said
 */

/** @type {RefCell<Item[]>} */
const ALL = [];
/** @type {RefCell<Item[]>} */
let current = [];

/**
 * @param {Borrowed<Scope>} scope a scope
 * @returns {void}
 */
const reset = (scope) => {
	scope.items = [];
};

/**
 * @param {Borrowed<Scope>} scope a scope
 * @returns {void}
 */
const resetBelow = (scope) => {
	reset(scope);
};

/**
 * @param {Borrowed<Scope>} scope a scope
 * @returns {i32} an id
 */
const local = (scope) => {
	const first = scope.items[0];
	scope.items.push(new Item(1)); // refused: error[E0502]: cannot borrow `Scope.items` as mutable because it is also borrowed as immutable at 67:16
	return first.id;
};

/**
 * @param {Borrowed<Scope>} scope a scope
 * @returns {i32} an id
 */
const replaced = (scope) => {
	const { items } = scope;
	scope.items = []; // refused: error[E0506]: cannot assign to `Scope.items` because it is borrowed as immutable at 77:10
	return items.length;
};

/**
 * @param {Borrowed<Scope>} scope a scope
 * @returns {i32} an id
 */
const inCallee = (scope) => {
	const first = scope.items[0];
	resetBelow(scope); // refused: E0502
	return first.id;
};

/**
 * @param {Borrowed<Scope>} scope a scope
 * @returns {i32} a sum
 */
const looped = (scope) => {
	let sum = 0;
	for (const item of scope.items) {
		sum += item.id;
		if (sum > 3) scope.items.pop(); // refused: E0502
	}
	return sum;
};

/**
 * @param {Borrowed<Item>} item an item
 * @param {Borrowed<Scope>} scope the scope holding it
 * @returns {i32} its id, once the scope let it go
 */
const readAfter = (item, scope) => {
	reset(scope);
	return item.id;
};

/**
 * @param {Borrowed<Scope>} scope a scope
 * @returns {i32} an id
 */
const inCaller = (scope) => readAfter(scope.items[0], scope); // refused: E0502

/**
 * @param {MutablyBorrowed<Item[]>} items items
 * @param {Borrowed<Scope>} scope the scope holding them
 * @returns {i32} an id
 */
const drain = (items, scope) => {
	const first = scope.items[0];
	items.pop(); // refused: E0502
	return first.id;
};

/**
 * @param {Borrowed<Scope>} scope a scope
 * @returns {i32} an id
 */
const twice = (scope) => drain(scope.items, scope); // refused: as immutable, which this call does, because it is also borrowed as mutable at

/**
 * @param {Borrowed<Scope>} scope a scope
 * @returns {i32} an id
 */
const mapped = (scope) => {
	const item = scope.byId.get(1);
	if (item === undefined) return 0;
	scope.byId.clear(); // refused: cannot borrow `Scope.byId` as mutable
	return item.id;
};

/**
 * @param {Borrowed<Scope>} scope a scope
 * @returns {i32} a sum
 */
const calledBack = (scope) => {
	let sum = 0;
	// prettier-ignore
	scope.items.forEach((item) => { // refused: E0502
		reset(scope);
		sum += item.id;
	});
	return sum;
};

/**
 * @param {Borrowed<Item>} item an item
 * @param {(n: i32) => void} run what to run
 * @returns {i32} its id after
 */
const during = (item, run) => {
	run(1);
	return item.id;
};

/**
 * @param {Borrowed<Scope>} scope a scope
 * @returns {i32} an id
 */
const throughValue = (scope) => {
	const again = () => {
		reset(scope);
	};
	return during(scope.items[0], again); // refused: E0502
};

/**
 * @param {Borrowed<Log>} log a log
 * @returns {i32} an id
 */
const inRecord = (log) => {
	const last = log.entries[0];
	log.entries.pop(); // refused: E0502
	return last.id;
};

/**
 * @returns {i32} an id
 */
const inStatic = () => {
	const first = ALL[0];
	ALL.pop(); // refused: error[E0502]: cannot borrow `ALL` as mutable
	return first.id;
};

/**
 * @returns {i32} an id
 */
const inState = () => {
	const first = current[0];
	current.pop(); // refused: error[E0502]: cannot borrow `current` as mutable
	return first.id;
};

/**
 * @param {Borrowed<Scope>} scope a scope
 * @returns {i32} how many there were
 */
const lentBack = (scope) => {
	const items = scope.all();
	reset(scope); // refused: E0502
	return items.length;
};

/**
 * @param {Borrowed<Scope>} scope a scope
 * @returns {i32} how many sizes the old items had
 */
const inner = (scope) => {
	const { sizes } = scope.items[0];
	resetBelow(scope); // refused: E0502
	return sizes.length;
};

/**
 * @param {Borrowed<Scope>} scope a scope
 * @returns {i32} a number
 */
const resized = (scope) => {
	reset(scope);
	return 1;
};

/**
 * @param {Borrowed<Scope>} scope a scope
 * @returns {void}
 */
const computed = (scope) => {
	scope.items[0].sizes[0] = resized(scope); // refused: E0502
};

/**
 * @returns {i32} a number
 */
const run = () => {
	const scope = new Scope();
	/** @type {Log} */
	const log = { entries: [new Item(1)] };
	computed(scope);
	return (
		local(scope) +
		replaced(scope) +
		inCallee(scope) +
		looped(scope) +
		inCaller(scope) +
		twice(scope) +
		mapped(scope) +
		calledBack(scope) +
		throughValue(scope) +
		inRecord(log) +
		inStatic() +
		inState() +
		lentBack(scope) +
		inner(scope)
	);
};

module.exports = { run };
