"use strict";

// Each holder of a counted record writes its fields, so they are checked as a
// `RefCell<T>`'s are: none is written, there or in a callee, while borrowed.

/** @import { Borrowed, i32, Mutable, ReferenceCounted } from "../../../tooling/ironclad/ironclad" */

/** @typedef {{ lists: i32[][], name: string }} Hooks */

class Owner {
	constructor() {
		/** @type {ReferenceCounted<Hooks>} */
		this.hooks = { lists: [[1]], name: "own" };
	}

	/**
	 * @returns {Borrowed<i32[]>} its first list
	 */
	first() {
		return this.hooks.lists[0];
	}
}

/**
 * @param {Mutable<ReferenceCounted<Hooks>>} hooks one of its owners
 * @returns {i32} how many are left
 */
const cut = (hooks) => {
	hooks.lists.pop();
	return hooks.lists.length;
};

/**
 * @returns {i32} a number
 */
const throughOther = () => {
	/** @type {ReferenceCounted<Hooks>} */
	const hooks = { lists: [[1], [2]], name: "a" };
	/** @type {Mutable<ReferenceCounted<Hooks>>} */
	const other = hooks;
	const { lists } = hooks;
	other.lists = []; // refused: E0506
	return lists.length;
};

/**
 * @returns {i32} a number
 */
const inCallee = () => {
	/** @type {ReferenceCounted<Hooks>} */
	const hooks = { lists: [[1], [2]], name: "a" };
	const last = hooks.lists[1];
	cut(hooks); // refused: E0502
	return last[0];
};

/**
 * @returns {i32} a number
 */
const looped = () => {
	/** @type {ReferenceCounted<Hooks>} */
	const hooks = { lists: [[1], [2]], name: "a" };
	let sum = 0;
	for (const list of hooks.lists) sum += list[0] + cut(hooks); // refused: E0502
	return sum;
};

/**
 * @returns {i32} a number
 */
const lentBack = () => {
	const owner = new Owner();
	const first = owner.first();
	cut(owner.hooks); // refused: E0502
	return first[0];
};

/**
 * @returns {i32} a number
 */
const undeclared = () => {
	/** @type {ReferenceCounted<Hooks>} */
	const hooks = { lists: [], name: "a" };
	hooks.lists = [[1]]; // refused: E0594
	return hooks.lists.length;
};

module.exports = { inCallee, lentBack, looped, throughOther, undeclared };
