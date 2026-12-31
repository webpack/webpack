"use strict";

// A value of several types whose class frees itself has one holder: a second is refused.

/** @import { i32, Mutable } from "../../../tooling/ironclad/ironclad" */

class Handle {
	/**
	 * @param {i32} id its id
	 */
	constructor(id) {
		/** @type {i32} */
		this.id = id;
	}

	[Symbol.dispose]() {}
}

class Holder {
	constructor() {
		/** @type {string | number | Handle} */
		this.handle = 1;
		/** @type {string | number | Handle} */
		this.last = 2;
	}
}

/**
 * @returns {i32} a number
 */
const copied = () => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	holder.handle = new Handle(1);
	holder.last = holder.handle; // refused: cannot have a second holder: that class has a `[Symbol.dispose]()` method
	return 1;
};

module.exports = { copied };
