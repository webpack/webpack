"use strict";

// `using x = …` drops `x` at the end of its block on every exit, the last
// declared first, as Rust drops its locals; lending it is fine.

/** @type {RefCell<string[]>} */
const log = [];

/** @implements {Disposable} */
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

	/** Rust's `impl Drop`: notes the drop. */
	[Symbol.dispose]() {
		log.push(this.path);
	}
}

/**
 * @param {Borrowed<Watcher>} watcher lent
 * @returns {string} what it watches
 */
const inspect = (watcher) => watcher.poll();

/**
 * @param {boolean} early whether to return from the inner block
 * @returns {string} what the watchers watch
 */
const leave = (early) => {
	using outer = new Watcher("outer");
	{
		using inner = new Watcher("inner");
		if (early) return inner.poll();
	}
	using last = new Watcher("last");
	return inspect(last) + outer.poll();
};

/**
 * @returns {string} never: it throws with two watchers held
 */
const fail = () => {
	using first = new Watcher("first");
	using second = new Watcher("second");
	throw new Error(`${first.poll()} ${second.poll()}`);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		log.length = 0;
		leave(true);
		leave(false);
		try {
			fail();
		} catch (_err) {
			// Both watchers were dropped while it left.
		}
		for (const path of ["a", "b", "c"]) {
			using watcher = new Watcher(path);
			if (path === "b") continue;
			if (path === "c") break;
			inspect(watcher);
		}
		for (using watcher of [new Watcher("d")]) inspect(watcher);
		/** @type {Mutable<number>} */
		let turns = 0;
		for (using watcher = new Watcher("e"); turns < 2; turns++) {
			inspect(watcher);
		}
		const order = log.join(" ");
		if (order !== "inner outer inner last outer second first a b c d e") {
			throw new Error(`unexpected ${order}`);
		}
	}
};
