"use strict";

// Variables, fields and closures, written as types: the same program as `state.tags.js`.

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

/**
 * @typedef {object} Entry
 * @property {string} name what it is
 * @property {Cell<i32>} hits how often it was read
 */

/** @type {RefCell<string[], "static">} */
const log = [];

/** @type {Mutable<Map<string, i32>>} */
const counts = new Map();

/** @returns {CompiledAs<boolean, true>} */
const isCompiled = () => typeof process === "undefined";

/** @satisfies {Rc<Scope>} */
class Scope {
	/**
	 * @param {i32} depth how deep it is
	 */
	constructor(depth) {
		/** @type {i32} */
		this.depth = depth;
		/** @type {RefCell<string[]>} */
		this.names = [];
		/** @type {Cell<i32>} */
		this.reads = 0;
		/** @type {Weak<Scope> | null} */
		this.parent = null;
	}

	/**
	 * @returns {i32} how many names it has
	 */
	size() {
		this.reads = this.reads + 1;
		return this.names.length;
	}
}

/**
 * @param {Borrowed<Entry>} entry read through what is lent
 * @returns {i32} how often it was
 */
const read = (entry) => {
	entry.hits = entry.hits + 1;
	return entry.hits;
};

/**
 * @param {FnOnce<() => i32>} done called once
 * @returns {i32} what it gave
 */
const finish = (done) => done();

/**
 * @returns {i32} what they all found
 */
const main = () => {
	/** @type {Mutable<Scope>} */
	const scope = new Scope(1);
	/** @type {Mutable<Scope>} */
	const child = new Scope(2);
	child.parent = scope;
	scope.names.push("a");
	log.push("b");
	counts.set("c", 3);
	/** @type {Entry} */
	const entry = { name: "d", hits: 0 };
	read(entry);
	const base = counts.get("c");
	return (
		read(entry) * 100 +
		scope.size() * 10 +
		scope.reads +
		finish(/** @type {Move<() => i32>} */ (() => child.depth)) +
		(base === undefined ? 0 : base) +
		log.length
	);
};

module.exports = { isCompiled, main };
