/** @ironclad strict */

"use strict";

/** @import { MutablyBorrowed, Mutable, WeakReference } from "../../../../tooling/ironclad/ironclad" */

class Holder {
	constructor() {
		/** @type {((n: number) => number) | null} */
		this.kept = null;
		/** @type {WeakReference<Holder> | null} */
		this.parent = null;
	}

	/**
	 * @param {number} n a number
	 * @returns {number} what the closure gives
	 */
	ask(n) {
		return this.kept === null ? -1 : this.kept(n);
	}
}

/**
 * @param {MutablyBorrowed<Holder>} holder where the closure is kept
 * @param {number} by a number
 * @returns {void}
 */
const keep = (holder, by) => {
	holder.kept = (n) => n + by;
};

/**
 * @param {number} count a number
 * @returns {number} it, by a closure freed when it is replaced
 */
const counted = (count) => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	keep(holder, count);
	keep(holder, count * 10);
	return holder.ask(count);
};

/**
 * @param {number} count a number
 * @returns {number} it, asked of a parent that does not own the child
 */
const linked = (count) => {
	/** @type {Mutable<Holder>} */
	const parent = new Holder();
	/** @type {Mutable<Holder>} */
	const child = new Holder();
	keep(parent, count);
	child.parent = parent;
	return child.parent === null ? -1 : child.parent.ask(1);
};

module.exports = { counted, linked };
