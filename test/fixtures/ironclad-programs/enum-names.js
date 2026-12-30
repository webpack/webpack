"use strict";

// An enum read by a name known only when the program runs, module state that
// starts absent, and a class extending another by an alias, as the
// JavaScript parser's start code and `WebpackParser` have them.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const Kind = { Alpha: 1, Beta: 2, Gamma: 3 };

const NAMES = new Set(["Beta", "Gamma"]);

/** @type {Mutable<Uint8Array>} */
const TABLE = new Uint8Array(8);
for (const name of NAMES) {
	const kind = Kind[/** @type {keyof typeof Kind} */ (name)];
	TABLE[kind] = 1;
}

/** @type {string | undefined} */
let lastName;

class Base {
	constructor() {
		this.count = 0;
	}

	/**
	 * @returns {i32} how many it counted
	 */
	bump() {
		return ++this.count;
	}
}

const Aliased = Base;

class Derived extends Aliased {
	/**
	 * @returns {i32} how many it counted, twice over
	 */
	bump() {
		this.count += 2;
		return this.count;
	}
}

/**
 * @param {string} name a kind's name
 * @returns {string} its kind, whether the table marks it, the name before, and what a derived counter counts
 */
function kindOf(name) {
	const kind = Kind[/** @type {keyof typeof Kind} */ (name)];
	const before = lastName === undefined ? "-" : lastName;
	lastName = name;
	/** @type {Mutable<Derived>} */
	const counter = new Derived();
	counter.bump();
	return `${kind === undefined ? -1 : kind}:${kind === undefined ? 0 : TABLE[kind]}:${before}:${counter.bump()}`;
}

/**
 * @returns {i32} `0`, once the name kept is let go of
 */
function forget() {
	lastName = undefined;
	return 0;
}

module.exports = { forget, kindOf };
