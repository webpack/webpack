"use strict";

// The base class `index.js` extends: what it infers here, `index.js` reads.
class Base {
	constructor() {
		this.count = 0;
	}

	/**
	 * @returns {void}
	 */
	bump() {
		this.count++;
	}

	/**
	 * @returns {number} the count, read only
	 */
	read() {
		return this.count;
	}

	/**
	 * A hook no override writes through: `&self`, as nothing here can tell.
	 * @returns {void}
	 */
	hook() {}

	/**
	 * A hook only `index.js` overrides: this file cannot see it write.
	 * @returns {void}
	 */
	quiet() {}
}

/**
 * @param {MutablyBorrowed<number[]>} list a list lent writable
 * @returns {void}
 */
const fill = (list) => {
	list.push(1);
};

module.exports = { Base, fill };
