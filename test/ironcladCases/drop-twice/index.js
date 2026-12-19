"use strict";

// Rust's `drop(watcher); drop(watcher);`: a value is dropped once (E0382).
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
		watcher[Symbol.dispose]();
		watcher[Symbol.dispose]();
	}
};
