"use strict";

// The module the class is declared in: Rust's `mod store`, where its members
// without `pub` may be reached.

class Store {
	constructor() {
		this._items = [];
	}

	/**
	 * @mut this
	 * @param {number} value what to keep
	 */
	_add(value) {
		this._items.push(value);
	}

	/**
	 * @returns {Store} an empty store
	 */
	static _create() {
		return new Store();
	}
}

/**
 * @borrow store
 * @param {Store} store reached from its own module, which Rust allows
 * @returns {number} how many it keeps
 */
const size = (store) => store._items.length;

module.exports = { Store, size };
