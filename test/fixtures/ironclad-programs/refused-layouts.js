"use strict";

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

/** @typedef {{ kind: string }} Named */
/** @typedef {{ kind: number }} Numbered */
/** @typedef {Named | Numbered} Either */
/** @typedef {{ later: Promise<number> }} Later */
/** @typedef {{ kind: string, other: number }} Plain */
/** @typedef {Plain | Later} Pending */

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

module.exports = { both, plainly };
