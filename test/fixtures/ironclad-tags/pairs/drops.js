"use strict";

// A class with a method that drops it, `[Symbol.dispose]()`: the same program
// as `drops.tags.js`, whose method is tagged `@drop`.

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

class Watcher {
	/**
	 * @param {i32} path what it watches, as a number
	 */
	constructor(path) {
		this.path = path;
		/** @type {Int32Array} */
		this.events = new Int32Array(4);
	}

	/**
	 * @returns {i32} what it watches
	 */
	poll() {
		return this.path + this.events.length;
	}

	/**
	 * @param {i32} event what happened
	 * @returns {void}
	 */
	record(event) {
		this.events[event & 3] += 1;
	}

	/** Rust's `impl Drop`. */
	[Symbol.dispose]() {}
}

class Compilation {
	/**
	 * @param {i32} modules how many modules
	 */
	constructor(modules) {
		/** @type {Int32Array} */
		this.sizes = new Int32Array(modules);
		/** @type {Point} */
		this.origin = new Point(1, 2);
	}

	/**
	 * @param {i32} size a module size
	 * @returns {void}
	 */
	resize(size) {
		// Replacing an owning field frees what it held.
		this.sizes = new Int32Array(size);
		this.origin = new Point(size, size);
	}
}

class Point {
	/**
	 * @param {i32} x across
	 * @param {i32} y down
	 */
	constructor(x, y) {
		this.x = x;
		this.y = y;
	}
}

/**
 * @param {Borrowed<Int32Array>} sizes lent
 * @returns {i32} how many there are
 */
function count(sizes) {
	return sizes.length;
}

/**
 * @param {Watcher} watcher taken by move; dropped here, by its owner now
 * @returns {i32} what it watched
 */
function finish(watcher) {
	const path = watcher.poll();
	watcher[Symbol.dispose]();
	return path;
}

/**
 * @param {i32} rounds how many watchers
 * @returns {i32} what they watched, each dropped on every path
 */
function watch(rounds) {
	let total = 0;
	for (let i = 0; i < rounds; i++) {
		/** @type {Mutable<Watcher>} */
		const watcher = new Watcher(i);
		watcher.record(i);
		if (i % 2 === 0) {
			total += finish(watcher);
			continue;
		}
		total += watcher.poll();
		watcher[Symbol.dispose]();
	}
	return total;
}

/**
 * @param {i32} modules how many modules
 * @returns {i32} what a compilation held, after its fields were replaced
 */
function compilation(modules) {
	/** @type {Mutable<Compilation>} */
	const current = new Compilation(modules);
	current.resize(modules + 2);
	return count(current.sizes) + current.origin.x;
}

/**
 * @returns {i32} what they all found
 */
const main = () => watch(5) * 100 + compilation(3);

module.exports = { main };
