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

	/** @drop */
	close() {}

	/**
	 * @returns {string} what it watches
	 */
	poll() {
		return this.path;
	}
}

/** @type {InteriorMutable<Set<Watcher>>} */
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
		watcher.close();
		register(new Watcher("lib"));
	}
};

module.exports.dispose = () => {
	for (const watcher of registry) watcher.close();
	registry.clear();
};
