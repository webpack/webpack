"use strict";

// What a `WeakReference<T>` gives borrows of its instance as any holder does,
// and it is given only what something else holds.

/** @import { i32, Mutable, WeakReference } from "../../../tooling/ironclad/ironclad" */

class Module {
	/**
	 * @param {i32} id its id
	 */
	constructor(id) {
		/** @type {i32[]} */
		this.sizes = [id];
		/** @type {WeakReference<Module> | null} */
		this.parent = null;
	}
}

/**
 * @returns {i32} a size
 */
const dead = () => {
	/** @type {Mutable<Module>} */
	const child = new Module(2);
	child.parent = new Module(1); // refused: nothing holds what this `WeakReference<T>` is given
	return child.parent === null ? 0 : child.parent.sizes[0];
};

/**
 * @returns {i32} a size
 */
const written = () => {
	/** @type {Mutable<Module>} */
	const parent = new Module(1);
	/** @type {Mutable<Module>} */
	const child = new Module(2);
	child.parent = parent;
	const up = child.parent;
	if (up === null) return 0;
	const { sizes } = up;
	parent.sizes = []; // refused: error[E0506]: cannot assign to `Module.sizes` because it is borrowed as immutable at
	return sizes[0];
};

/**
 * @returns {i32} a number
 */
const run = () => written() + dead();

module.exports = { run };
