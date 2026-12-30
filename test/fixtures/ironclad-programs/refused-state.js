"use strict";

// The parser-state shapes the compiler refuses.

/** @import { i32, i64 } from "../../../tooling/ironclad/ironclad" */

/** @typedef {{ start: i32, count: i32 }} Run */

class State {
	constructor() {
		/** @type {i32} */
		this.id = 0;
		/** @type {Run} */
		this.run = { start: 0, count: 0 };
	}
}

class Other {
	constructor() {
		/** @type {i32} */
		this.id = 0;
	}
}

/** @type {Mutable<State>} */
const CURRENT = new State();
// Not `Mutable<T>`: no swap may write it.
const FIXED = new State();
const COUNT = 3;

// A filter it cannot read, and a list of something that is no instance.
const LONG = /** @type {(keyof State)[]} */ (Object.keys(CURRENT)).filter(
	(key) => key.length > 2
);
const NONE = /** @type {string[]} */ (Object.keys(COUNT));
const ALL = /** @type {(keyof State)[]} */ (Object.keys(CURRENT));
const ALL_FIXED = /** @type {(keyof State)[]} */ (Object.keys(FIXED));
/** @type {Mutable<Other>} */
const OTHER = new Other();
const OTHERS = /** @type {(keyof State)[]} */ (Object.keys(OTHER));
const NESTED = /** @type {(keyof State)[]} */ (Object.keys(CURRENT.run));

/**
 * @param {MutablyBorrowed<State>} other another state
 * @param {keyof State} key a field
 * @returns {void}
 */
const swapField = (other, key) => {
	const value = CURRENT[key];
	CURRENT[key] = other[key];
	other[key] = value;
};

/**
 * @param {MutablyBorrowed<State>} other another state
 * @param {keyof State} key a field
 * @returns {void}
 */
const swapFixed = (other, key) => {
	const value = FIXED[key];
	FIXED[key] = other[key];
	other[key] = value;
};

/**
 * @param {MutablyBorrowed<State>} other another state
 * @param {keyof State} key a field
 * @returns {void}
 */
const copyField = (other, key) => {
	const value = CURRENT[key];
	other[key] = value;
	CURRENT[key] = value;
};

/**
 * @param {MutablyBorrowed<State>} other another state
 * @returns {void} rejected: a filter it cannot read
 */
const swapLong = (other) => {
	for (const key of LONG) swapField(other, key);
};

/**
 * @param {MutablyBorrowed<State>} other another state
 * @returns {void} rejected: a list of no instance's fields
 */
const swapNone = (other) => {
	for (const key of NONE) swapField(other, key);
};

/**
 * @param {MutablyBorrowed<State>} other another state
 * @returns {void} rejected: a body that is no swap
 */
const copyAll = (other) => {
	for (const key of ALL) copyField(other, key);
};

/**
 * @param {MutablyBorrowed<State>} other another state
 * @returns {void} rejected: the module's instance is not `Mutable<T>`
 */
const swapIntoFixed = (other) => {
	for (const key of ALL_FIXED) swapFixed(other, key);
};

/**
 * @param {MutablyBorrowed<State>} other another state
 * @returns {void} rejected: a list of another class's fields
 */
const swapOther = (other) => {
	for (const key of OTHERS) swapField(other, key);
};

/**
 * @param {MutablyBorrowed<State>} other another state
 * @returns {void} rejected: a list of a field's fields
 */
const swapNested = (other) => {
	for (const key of NESTED) swapField(other, key);
};

/**
 * @returns {Run} a new run
 */
const makeRun = () => ({ start: 1, count: 1 });

/**
 * @param {boolean} flag which side
 * @returns {i32} rejected: one side of `?:` is a new run, which no one lends
 */
function chosenNew(flag) {
	const run = flag ? makeRun() : CURRENT.run;
	return run.count;
}

/**
 * @param {boolean} flag which side
 * @returns {i32} rejected: one side of `?:` owns its run
 */
function chosenOwned(flag) {
	/** @type {Run} */
	const own = { start: 2, count: 2 };
	const run = flag ? own : CURRENT.run;
	return run.count;
}

/**
 * @param {Borrowed<Run | null | undefined>} run a run, or one of two kinds of nothing
 * @returns {i32} rejected: telling `null` from `undefined`
 */
const told = (run) => (run === null ? 0 : 1);

/**
 * @param {i64 | undefined} big a 64-bit integer, which has no value to spare
 * @returns {i32} rejected: the parameter has no type
 */
const bigOrNone = (big) => (big === undefined ? 0 : 1);

module.exports = {
	bigOrNone,
	chosenNew,
	chosenOwned,
	copyAll,
	swapIntoFixed,
	swapLong,
	swapNested,
	swapNone,
	swapOther,
	told
};
