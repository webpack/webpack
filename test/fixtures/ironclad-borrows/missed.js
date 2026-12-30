"use strict";

// ironclad's `drop-missed`: a value with `[Symbol.dispose]()` let go without it.
// Rust would drop it there; JavaScript runs it only by a call or `using`, so
// the compiler asks for one, which keeps the compiled program equal to it.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

class Watcher {
	/**
	 * @param {i32} path what it watches, as a number
	 */
	constructor(path) {
		this.path = path;
	}

	/** Rust's `impl Drop`, run by `x[Symbol.dispose]()`. */
	[Symbol.dispose]() {}
}

/**
 * @returns {void} rejected: never closed
 */
function dropMissed() {
	/** @type {Mutable<Watcher>} */
	const watcher = new Watcher(1);
	watcher.path = 2;
}

/**
 * @param {i32} flag which path
 * @returns {void} rejected: closed on one path only
 */
function dropMissedOnOnePath(flag) {
	const watcher = new Watcher(1);
	if (flag > 0) watcher[Symbol.dispose]();
}

/**
 * @param {Watcher} watcher taken by move, so this function's to close
 * @returns {void} rejected: never closed
 */
function movedInAndMissed(watcher) {
	watcher.path;
}

/**
 * @param {i32} flag which path
 * @returns {void} accepted: closed or moved on every path
 */
function dropHonoured(flag) {
	const watcher = new Watcher(1);
	if (flag > 0) {
		watcher[Symbol.dispose]();
	} else {
		movedInAndMissed(watcher);
	}
}

module.exports = { dropHonoured, dropMissed, dropMissedOnOnePath };
