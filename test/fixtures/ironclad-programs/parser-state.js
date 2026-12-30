"use strict";

// The shapes the HTML parser's own state takes: module state holding objects
// as raw pointers, a `mem::swap` of a module instance's fields, borrows chosen
// by `?:`, and optionals of one or two kinds of nothing.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/** @typedef {{ start: i32, count: i32 }} Run */

// A shared run no one frees, a record of the module.
const EMPTY_RUN = /** @type {Run} */ (Object.freeze({ start: 0, count: 0 }));

class State {
	constructor() {
		/** @type {i32} */
		this.id = 0;
		this.label = "";
		/** @type {i32[]} */
		this.items = [];
		/** @type {Set<i32> | null} */
		this.seen = null;
		/** @type {Run} */
		this.run = { start: 1, count: 2 };
		// A field of no type, left out: a swap passes it by.
		this.loose = undefined;
		// Another, written an empty object cast to what it holds, as the CSS parser's
		// `_walkVisitors` is.
		this.visitors = /** @type {Record<string, () => void>} */ ({});
		/** @type {i32} */
		this.tag = 0;
	}
}

/** @type {Mutable<State>} */
const CURRENT = new State();

/** @type {State | null} a spare state, made once and kept for the program's life */
let kept = null;
/** @type {State | null} a state made in place, kept for the program's life */
let fresh = null;
/** @type {State | null} a state lent for a while */
let spare = null;

const SWAPPED = /** @type {(keyof State)[]} */ (Object.keys(CURRENT)).filter(
	(key) => key !== "id" && key !== "tag"
);

/**
 * @param {MutablyBorrowed<State>} other the state to exchange with
 * @param {keyof State} key one field
 * @returns {void}
 */
const swapField = (other, key) => {
	const value = CURRENT[key];
	CURRENT[key] = other[key];
	other[key] = value;
};

/**
 * @param {MutablyBorrowed<State>} other the state to exchange with
 * @returns {void}
 */
const swapStates = (other) => {
	for (const key of SWAPPED) swapField(other, key);
};

/**
 * @param {Borrowed<Run | null | undefined>} run a run, or one of two kinds of nothing
 * @returns {i32} its count, `-1` for none
 */
const countOf = (run) => (run ? run.count : -1);

/**
 * @param {string} name a name
 * @param {string=} context what it sits in, perhaps left out
 * @returns {string} the two
 */
const placed = (name, context) =>
	context === undefined ? name : `${context}/${name}`;

/**
 * @param {Borrowed<State>} state a state lent
 * @returns {void}
 */
const remember = (state) => {
	// A borrow kept in module state: only its pointer, as `unsafe` code may.
	spare = state;
};

/**
 * @param {i32} n a number
 * @returns {string} what the state's shapes give
 */
function states(n) {
	CURRENT.label = `current${n}`;
	CURRENT.items.push(n);
	CURRENT.id = 7;
	/** @type {Mutable<State>} */
	const other = new State();
	other.label = "other";
	other.id = 9;
	/** @type {Mutable<Set<i32>>} */
	const seen = new Set([n, n + 1]);
	other.seen = seen;
	swapStates(other);
	let total = 0;
	if (CURRENT.seen !== null) {
		for (const item of CURRENT.seen) total += item;
	}
	// A borrow chosen by `?:`, of a module record or a field.
	const run = n > 1 ? EMPTY_RUN : CURRENT.run;
	const counts = `${countOf(run)}/${countOf(null)}/${countOf(undefined)}`;
	// Module state holding an object: set, read through a copy, cleared.
	if (kept === null) {
		const made = new State();
		kept = made;
	}
	if (fresh === null) fresh = new State();
	const held = kept;
	const again = held;
	again.id += n;
	const total2 = held.id + countOf(held.run);
	remember(other);
	const remembered = spare === null ? -1 : spare.id;
	spare = null;
	const listed = ["a", "b", "c"].includes(n > 2 ? "c" : "z");
	const named = placed("x", n > 0 ? "frame" : undefined);
	swapStates(other);
	return `${CURRENT.label}|${CURRENT.id}|${other.label}|${other.id}|${total}|${counts}|${total2}|${remembered}|${listed}|${named}`;
}

module.exports = { states };
