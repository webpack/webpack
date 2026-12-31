"use strict";

// A name does not hide what it borrows: a local's field, another lifetime, or a static
// that may change. Refused with rustc's codes.

/** @import { Borrowed, Mutable, MutablyBorrowed, Owned } from "../../../tooling/ironclad/ironclad" */

class Inner {
	constructor() {
		/** @type {number[]} */
		this.list = [1];
	}
}

class Box {
	constructor() {
		/** @type {Inner} */
		this.inner = new Inner();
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

/** @type {Mutable<Box>} */
const changing = new Box();

/**
 * @param {Borrowed<Box, "a">} _box a box
 * @returns {Owned<Parser, "a">} a parser
 */
const ofLocal = (_box) => {
	const local = new Box();
	const { inner } = local;
	const named = inner;
	return new Parser(named); // refused: E0515
};

/**
 * @param {Borrowed<Box, "a">} _box a box
 * @param {Borrowed<Box, "b">} other another
 * @returns {Owned<Parser, "a">} a parser
 */
const ofOther = (_box, other) => {
	const { inner } = other;
	return new Parser(inner); // refused: E0621
};

/**
 * @param {MutablyBorrowed<Box, "a">} box a box
 * @returns {Owned<Parser, "a">} a parser
 */
const replacing = (box) => {
	const { inner } = box;
	box.inner = new Inner(); // refused: E0506
	return new Parser(inner);
};

/**
 * @returns {Owned<Parser, "static">} a parser
 */
const ofChanging = () => new Parser(changing.inner); // refused: E0515

/**
 * @param {Borrowed<Inner, "a">} inner what is read
 * @returns {Owned<Parser, "static">} a parser
 */
const ofParameter = (inner) => new Parser(inner); // refused: E0621

/**
 * @param {Borrowed<Box, "a">} box a box
 * @returns {Owned<Parser, "a">} a parser
 */
const ofName = (box) => {
	const { inner } = box;
	return new Parser(inner);
};

/**
 * @returns {number} a number
 */
const run = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const inner = new Inner();
	const local = ofLocal(box);
	const other = ofOther(box, box);
	const constant = ofChanging();
	const parameter = ofParameter(inner);
	const sum =
		local.count() + other.count() + constant.count() + parameter.count();
	const replaced = replacing(box);
	const last = replaced.count();
	const parser = ofName(box);
	box.inner = new Inner(); // refused: E0506
	return sum + last + parser.count();
};

module.exports = { run };
