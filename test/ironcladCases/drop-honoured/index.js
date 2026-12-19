"use strict";

// Each `Watcher` is dropped once, by its owner: the run's own, or the
// registry it moved into, which drops it when it is disposed.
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
		const watcher = new Watcher("src");
		watcher.poll();
		watcher[Symbol.dispose]();
		register(new Watcher("lib"));
	}
};

module.exports.dispose = () => {
	for (const watcher of registry) watcher[Symbol.dispose]();
	registry.clear();
};
