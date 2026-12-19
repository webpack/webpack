"use strict";

// `using` drops its value at the end of the scope: dropping it by hand
// first drops it twice (E0382).
class Watcher {
	/**
	 * @param {string} path what it watches
	 */
	constructor(path) {
		this.path = path;
	}

	/** Rust's `impl Drop`, run by `using` and by hand. */
	[Symbol.dispose]() {}
}

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		using watcher = new Watcher("src");
		watcher[Symbol.dispose]();
	}
};
