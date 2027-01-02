"use strict";

// Ownership written as JSDoc tags, for a project without TypeScript: each says
// what its type does, so a run that holds to them reports nothing.

/** @cell 'static */
const counts = new Map();

/**
 * @cell hits
 * @typedef {object} Entry
 * @property {string} name what it is
 * @property {number} hits how often it was read
 */

class Scope {
	/**
	 * @borrow parent 'a
	 * @param {Scope | null} parent the one around it
	 */
	constructor(parent) {
		/**
		 * @borrow 'a
		 * @type {Scope | null}
		 */
		this.parent = parent;
		/** @cell */
		this.names = [];
	}

	/** @drop */
	close() {
		counts.set(this.names.length, 1);
	}
}

/**
 * @borrow entry
 * @param {Entry} entry read, its count written
 * @returns {string} its name
 */
const read = (entry) => {
	entry.hits++;
	return entry.name;
};

/**
 * @b from
 * @bm to
 * @param {string[]} from read
 * @param {string[]} to written
 */
const copy = (from, to) => {
	to.push(from[0]);
};

/**
 * @borrow list 'a
 * @param {{ id: number }[]} list searched
 * @returns {{ id: number }} 'a the first
 */
const first = (list) => list[0];

/**
 * @once done
 * @param {() => number} done called once
 * @returns {number} what it gave
 */
const finish = (done) => done();

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const outer = new Scope(null);
		const inner = new Scope(outer);
		inner.names.push("a");
		/** @mut */
		const list = [];
		copy(["b"], list);
		const { /** @mut */ kept, size } = { kept: [], size: i };
		kept.push(size);
		read({ name: "c", hits: 0 });
		const items = [{ id: i }];
		const item = first(items);
		finish(() => item.id);
		items.forEach((/** @borrow */ each) => each.id);
		inner.close();
		outer.close();
	}
};
