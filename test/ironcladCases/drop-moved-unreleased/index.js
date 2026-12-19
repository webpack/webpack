"use strict";

// A `Watcher` moved into the registry is the registry's to drop; disposing
// it without dropping what it holds misses every drop.
class Watcher {
	/**
	 * @param {string} path what it watches
	 */
	constructor(path) {
		this.path = path;
	}

	/** Rust's `impl Drop`, run by `x[Symbol.dispose]()`. */
	[Symbol.dispose]() {}

	/**
	 * @returns {string} what it watches
	 */
	poll() {
		return this.path;
	}
}

/** @type {RefCell<Set<Watcher>>} */
const registry = new Set();

/**
 * @param {Owned<Watcher>} watcher owned by the registry from now on
 */
const register = (watcher) => {
	registry.add(watcher);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		register(new Watcher("lib"));
	}
};

module.exports.dispose = () => {
	registry.clear();
};
