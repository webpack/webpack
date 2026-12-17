"use strict";

// A `@cell` belongs to one class's field, as Rust's `RefCell` is one struct's
// field type: another class's field of the same name is not lifted, so writing
// it through `&self` or an immutable binding is still E0596.

class Memo {
	constructor() {
		/** @type {InteriorMutable<Map<string, number>>} */
		this.cache = new Map();
	}

	/**
	 * @param {string} key what to look up
	 * @returns {number} its length
	 */
	get(key) {
		this.cache.set(key, key.length);
		return key.length;
	}
}

class Plain {
	constructor() {
		this.cache = new Map();
	}

	/**
	 * @param {string} key what to look up
	 * @returns {number} its length
	 */
	get(key) {
		this.cache.set(key, key.length);
		return key.length;
	}
}

module.exports.run = () => {
	const memo = new Memo();
	const plain = new Plain();
	memo.get("a");
	plain.get("a");
	memo.cache.set("b", 1);
	plain.cache.set("b", 1);
};
