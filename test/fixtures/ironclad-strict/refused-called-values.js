"use strict";

// What a function value returns borrows each argument, whichever function it is.

/** @import { Borrowed, Mutable, Owned } from "../../../tooling/ironclad/ironclad" */

class Inner {
	constructor() {
		/** @type {number[]} */
		this.list = [1];
	}
}

class Parser {
	/**
	 * @param {Borrowed<Inner, "a">} inner read while the parser is used
	 */
	constructor(inner) {
		this.inner = inner;
	}

	/**
	 * @returns {number} how many
	 */
	count() {
		return this.inner.list.length;
	}
}

/**
 * @param {Borrowed<Inner, "a">} inner what is read
 * @returns {Owned<Parser, "a">} a parser
 */
const parserOf = (inner) => new Parser(inner);

/**
 * @param {Borrowed<Inner, "a">} inner what is read
 * @returns {Owned<Parser, "a">} a parser
 */
const otherOf = (inner) => new Parser(inner);

/**
 * @returns {number} a number
 */
const run = () => {
	/** @type {Mutable<Inner>} */
	const inner = new Inner();
	const makers = [parserOf, otherOf];
	const parser = makers[1](inner);
	inner.list = []; // refused: E0506
	return parser.count();
};

module.exports = { run };
