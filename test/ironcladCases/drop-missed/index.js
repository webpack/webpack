"use strict";

// Rust's `Drop` runs when its owner lets go; JavaScript runs it only by a call
// or `using`, so one that never ran is a missed cleanup: a handle left open.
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

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const watcher = new Watcher("src");
		watcher.poll();
	}
};
