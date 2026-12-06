"use strict";

// Rust's `Drop` runs when its owner lets go; JavaScript never runs it, so a
// `@drop` method that never ran is a missed cleanup: a handle left open.
class Watcher {
	/**
	 * @param {string} path what it watches
	 */
	constructor(path) {
		this.path = path;
	}

	/** @drop */
	close() {}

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
