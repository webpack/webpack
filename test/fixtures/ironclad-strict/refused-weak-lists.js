"use strict";

// A weak one is a field's whole type: an array of them would not count them.

/** @import { i32, WeakReference } from "../../../tooling/ironclad/ironclad" */

class Module {
	constructor() {
		/** @type {WeakReference<Module>[]} */ // refused: a `WeakReference<T>` is a class's field of its own
		this.reasons = [];
	}
}

/**
 * @returns {i32} how many
 */
const run = () => new Module().reasons.length;

module.exports = { run };
