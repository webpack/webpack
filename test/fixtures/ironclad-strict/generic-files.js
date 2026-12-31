"use strict";

// The generics of another file, given a class only this one declares.

// call: scopes()
// call: holds()
// call: filtered()
// call: lent()

const { Holder, Scope, kept: only, marksOf } = require("./files/generics");

class Token {
	/**
	 * @param {number} id its id
	 */
	constructor(id) {
		/** @type {number[]} */
		this.marks = [id, id];
	}

	/**
	 * @returns {number[]} its marks, lent
	 */
	marked() {
		return this.marks;
	}
}

/** @returns {string} what a scope of texts and one of numbers have */
const scopes = () => {
	/** @type {Mutable<Scope<string, number>>} */
	const outer = new Scope();
	outer.set("a", 1);
	const inner = new Scope(outer);
	/** @type {Mutable<Scope<number, Token>>} */
	const tokens = new Scope();
	tokens.set(1, new Token(1));
	return `${inner.has("a")}${inner.has("b")}${tokens.has(1)}`;
};

/** @returns {number} what a holder gives before and after it is given others */
const holds = () => {
	/** @type {Mutable<Holder<Token>>} */
	const holder = new Holder(new Token(1));
	const before = holder.peek().marked().length;
	holder.replace(new Token(2));
	holder.replace(new Token(5));
	return before * 10 + holder.peek().marked()[0];
};

/** @returns {number} how many tokens and numbers are kept */
const filtered = () =>
	only(
		[new Token(1), new Token(2), new Token(3)],
		(token) => token.marks[0] > 1
	).length *
		10 +
	only([1.5, 2, 3], (number) => number > 1.6).length;

/** @returns {number} what a copy borrows from a token, twice */
const lent = () => {
	const token = new Token(3);
	return marksOf(token) + marksOf(token) + token.marks[1];
};

module.exports = { filtered, holds, lent, scopes };
