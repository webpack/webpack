"use strict";

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

/** @typedef {{ kind: string }} Named */
/** @typedef {{ kind: number }} Numbered */
/** @typedef {Named | Numbered} Either */
/** @typedef {{ later: Promise<number> }} Later */
/** @typedef {{ kind: string, other: number }} Plain */
/** @typedef {Plain | Later} Pending */
/** @typedef {ReturnType<typeof notAFunction>} Unknown */
/** @typedef {Plain["absent"]} Absent */

/**
 * @param {Unknown} value a value
 * @param {Absent} other another
 * @returns {i32} rejected: neither type names anything
 */
function unknowable(value, other) {
	return value === other ? 1 : 0;
}

/**
 * @typedef {{ size: i32, inner: { label: string } }} Holder
 * @cell inner an owned field, which `@cell` leaves as it is
 */

/**
 * @param {Holder} holder a holder
 * @returns {void} rejected: E0594, only a number or boolean is a `Cell`
 * @borrow holder
 */
function replaceInner(holder) {
	holder.inner = { label: "b" };
}

class Box {
	constructor() {
		/** @type {i32} */
		this.value = 0;
	}
}

/**
 * @param {Either} value a value
 * @returns {i32} rejected: its members disagree on what `kind` is
 * @borrow value
 */
function kindOf(value) {
	return value === undefined ? 0 : 1;
}

/**
 * @param {Pending} value a value
 * @returns {i32} rejected: a member's field has no type the compiler has
 * @borrow value
 */
function pendingOf(value) {
	return value === undefined ? 0 : 1;
}

/**
 * @param {Box} box a box
 * @returns {i32} rejected: E0506, a write while a copy of the borrow is used
 * @borrowMut box
 */
function aliased(box) {
	const alias = box;
	box.value = 1;
	return alias.value;
}

/**
 * @returns {i32} the two
 */
function both() {
	/** @mut */
	const box = new Box();
	/** @type {Named} */
	const named = { kind: "a" };
	return kindOf(named) + aliased(box);
}

/**
 * @returns {i32} rejected: `Plain` is a member of a union the compiler cannot lay out
 */
function plainly() {
	/** @type {Plain} */
	const plain = { kind: "a", other: 1 };
	return pendingOf(plain);
}

/**
 * @returns {i32} a holder's inner record replaced through a shared borrow
 */
function replaced() {
	/** @type {Holder} */
	const holder = { size: 1, inner: { label: "a" } };
	replaceInner(holder);
	return holder.size;
}

/**
 * @returns {i32} a call to a function whose types name nothing
 */
function unknown() {
	return unknowable(1, 2);
}

/**
 * @returns {i32} a holder copied by a spread, its inner record needing a clone
 */
function copied() {
	/** @type {Holder} */
	const holder = { size: 1, inner: { label: "a" } };
	/** @type {Holder} */
	const copy = { ...holder, size: 2 };
	return copy.size;
}

/**
 * @returns {i32} a spread given a field its record does not have
 */
function widened() {
	/** @type {Named} */
	const named = { kind: "a" };
	const copy = { ...named, extra: 1 };
	return copy.kind.length;
}

/** @typedef {{ size: i32, inner?: { label: string } }} MaybeHolder */

/**
 * @returns {i32} a record copied by a spread, its inner record that may be left out needing a clone
 */
function maybeCopied() {
	/** @type {MaybeHolder} */
	const holder = { size: 1 };
	/** @type {MaybeHolder} */
	const copy = { ...holder, size: 2 };
	return copy.size;
}

/**
 * @returns {i32} a pattern taking apart what is no record
 */
function unpatterned() {
	const { length } = "abc";
	return length;
}

/**
 * @returns {i32} a pattern with a default
 */
function defaulted() {
	/** @type {Named} */
	const named = { kind: "a" };
	const { kind = "b" } = named;
	return kind.length;
}

/**
 * @returns {i32} a nested pattern
 */
function nested() {
	/** @type {[i32, i32][]} */
	const pairs = [[1, 2]];
	const [[inner]] = pairs;
	return inner;
}

/**
 * @returns {i32} a pattern naming no field
 */
function unnamed() {
	/** @type {Named} */
	const named = { kind: "a" };
	const { missing } = named;
	return missing;
}

/** @typedef {{ parent: i32 }} Spot */

class Spots {
	constructor() {
		/** @type {Spot} */
		this.shared = { parent: 0 };
	}
}

/** @mut */
const SPOTS = new Spots();

/**
 * @returns {Spot} the shared spot, lent back
 */
const sharedSpot = () => SPOTS.shared;

/**
 * @param {i32} fresh 1 for a new spot
 * @returns {Spot} a new spot, or the shared one moved out
 */
const mixedSpot = (fresh) => {
	if (fresh === 1) return { parent: 1 };
	return sharedSpot();
};

/**
 * @returns {i32} a pattern gathering the rest
 */
function gathered() {
	/** @type {Named} */
	const named = { kind: "a" };
	const { ...rest } = named;
	return rest.kind.length;
}

/**
 * @returns {i32} a pattern taking apart what has no type
 */
function untyped() {
	const [first] = unknowable(1, 2);
	return first;
}

/**
 * @param {Holder} holder a holder
 * @returns {void}
 * @borrowMut holder
 */
const relabeled = (holder) => {
	/** @bm */
	const inner = holder.inner;
	/** @bm */
	const { inner: again } = holder;
	inner.label = "a";
	again.label = "b";
};

/**
 * @param {Holder} holder a holder
 * @returns {void}
 * @borrowMut holder
 */
const doubled = (holder) => {
	holder.inner.label ||= "b";
};

/**
 * @typedef {object} Callbacks
 * @property {((value: i32) => i32)=} known a callback
 */

/** @type {Callbacks["unknown"]} */
const unknownCallback = (value) => value;

/**
 * @returns {i32} a call of a function typed as a property no type has
 */
function calledUnknown() {
	return unknownCallback(1);
}

module.exports = {
	calledUnknown,
	doubled,
	gathered,
	relabeled,
	mixedSpot,
	untyped,
	both,
	copied,
	defaulted,
	maybeCopied,
	nested,
	unnamed,
	unpatterned, plainly, replaced, unknown, widened };
