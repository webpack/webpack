"use strict";

// JavaScript drops what `using` declares at the end of its scope even when
// it was returned: the caller then uses a dropped value (E0382). The compiler
// refuses the move itself (E0505).
class Watcher {
	/**
	 * @param {string} path what it watches
	 */
	constructor(path) {
		this.path = path;
	}

	/**
	 * @returns {string} what it watches
	 */
	poll() {
		return this.path;
	}

	/** Rust's `impl Drop`, run by `using` here. */
	[Symbol.dispose]() {}
}

/**
 * @returns {Watcher} a watcher already dropped
 */
const open = () => {
	using watcher = new Watcher("src");
	return watcher;
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const watcher = open();
		watcher.poll();
	}
};
