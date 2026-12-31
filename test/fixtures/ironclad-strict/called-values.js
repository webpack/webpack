"use strict";

// A function value is called wherever it is read: an item of an array, a field of an
// item, or what a call gives, which is let go once it ran.

// call: items()
// call: results()
// call: lending()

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
 * @param {number} value a number
 * @returns {number} the next
 */
const next = (value) => value + 1;

/**
 * @param {number} value a number
 * @returns {number} twice that
 */
const double = (value) => value * 2;

/**
 * @param {number} by what is added
 * @returns {(value: number) => number} adds it
 */
const adder = (by) => (value) => value + by;

/**
 * @param {string} text what follows
 * @returns {(value: string) => string} adds it
 */
const suffix = (text) => (value) => value + text;

/**
 * @returns {number} a number
 */
const items = () => {
	const all = [next, double];
	let value = 1;
	for (let i = 0; i < 4; i++) value = all[i % 2](value);
	return value;
};

/**
 * @returns {number} a number
 */
const results = () => {
	let value = 0;
	let text = "";
	for (let i = 0; i < 4; i++) {
		value = adder(i)(adder(1)(value));
		text = suffix(`${i}-`)(text);
	}
	return value * 100 + text.length;
};

/**
 * @returns {number} a number
 */
const lending = () => {
	/** @type {Mutable<Inner>} */
	const inner = new Inner();
	const makers = [parserOf, otherOf];
	let sum = 0;
	for (let i = 0; i < 2; i++) {
		const parser = makers[i](inner);
		sum += parser.count();
	}
	inner.list.push(2);
	const maker = sum > 1 ? parserOf : otherOf;
	const last = maker(inner);
	return sum * 10 + last.count();
};

module.exports = { items, lending, results };
