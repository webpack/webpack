"use strict";

// Variables, fields and closures, written as tags: the same program as `state.js`.

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

/**
 * @cell hits
 * @typedef {object} Entry
 * @property {string} name what it is
 * @property {i32} hits how often it was read
 */

/** @cell 'static */
/** @type {string[]} */
const log = [];

/** @mut @type {Map<string, i32>} */
const counts = new Map();

/** @ironclad true */
const isCompiled = () => typeof process === "undefined";

/** @shared */
class Scope {
	/**
	 * @param {i32} depth how deep it is
	 */
	constructor(depth) {
		/** @type {i32} */
		this.depth = depth;
		/** @cell @type {string[]} */
		this.names = [];
		/** @cell @type {i32} */
		this.reads = 0;
		/**
		 * @weak
		 * @type {Scope | null}
		 */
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
 * @borrow entry
 * @param {Entry} entry read through what is lent
 * @returns {i32} how often it was
 */
const read = (entry) => {
	entry.hits = entry.hits + 1;
	return entry.hits;
};

/**
 * @once done
 * @param {() => i32} done called once
 * @returns {i32} what it gave
 */
const finish = (done) => done();

/**
 * @returns {i32} what they all found
 */
const main = () => {
	/** @mut */
	const scope = new Scope(1);
	/** @mut */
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
		finish(/** @move */ () => child.depth) +
		(base === undefined ? 0 : base) +
		log.length
	);
};

module.exports = { isCompiled, main };
