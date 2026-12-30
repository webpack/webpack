"use strict";

// What a lent `this` or field refuses: a change while the binding is used.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

class Marks {
	constructor() {
		/** @type {i32[]} */
		this.items = [];
	}

	/**
	 * @returns {Marks} itself
	 */
	self() {
		return this;
	}

	/**
	 * @returns {i32} a field lent to a binding, pushed to while it is used
	 */
	grow() {
		const items = this.items;
		this.items.push(1);
		return items.length;
	}
}

/**
 * @returns {i32} a lent receiver, changed while it is used
 */
function changed() {
	/** @type {Mutable<Marks>} */
	const marks = new Marks();
	const same = marks.self();
	marks.grow();
	return same.items.length;
}

module.exports = { changed };
