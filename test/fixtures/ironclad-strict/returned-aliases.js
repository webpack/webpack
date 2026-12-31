"use strict";

// A returned borrower may be made of a name for what a parameter holds, or of a
// constant `static`, which outlives every function.

// call: named()
// call: item()
// call: constant()
// leaks

/** @import { Borrowed, Mutable, Owned } from "../../../tooling/ironclad/ironclad" */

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

const shared = new Box();

/**
 * @param {Borrowed<Box, "a">} box a box
 * @returns {Owned<Parser, "a">} a parser
 */
const ofName = (box) => {
	const { inner } = box;
	const named = inner;
	return new Parser(named);
};

/**
 * @param {Borrowed<Box[], "a">} boxes boxes
 * @returns {Owned<Parser, "a">} a parser
 */
const ofItem = (boxes) => {
	const first = boxes[0];
	const { inner } = first;
	return new Parser(inner);
};

/**
 * @returns {Owned<Parser, "static">} a parser
 */
const ofStatic = () => new Parser(shared.inner);

/**
 * @returns {Owned<Parser, "static">} a parser
 */
const ofStaticName = () => {
	const { inner } = shared;
	return new Parser(inner);
};

/**
 * @returns {number} a number
 */
const named = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const parser = ofName(box);
	const count = parser.count();
	box.inner = new Inner();
	return count;
};

/**
 * @returns {number} a number
 */
const item = () => {
	/** @type {Mutable<Box[]>} */
	const boxes = [new Box()];
	const parser = ofItem(boxes);
	const count = parser.count();
	boxes.pop();
	return count;
};

/**
 * @returns {number} a number
 */
const constant = () => {
	const parser = ofStatic();
	const other = ofStaticName();
	return parser.count() + other.count();
};

module.exports = { constant, item, named };
