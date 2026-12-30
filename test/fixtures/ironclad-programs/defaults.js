"use strict";

// Parameters a call leaves out: a literal default, an owned one the callee
// makes, `= undefined`, and an optional callback called once tested, as the
// CSS tokenizer's constructor and its parser's `onRule` sink take them.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

class Label {
	/**
	 * @param {string} text its text
	 */
	constructor(text) {
		this.text = text;
	}
}

class Box {
	/**
	 * @param {i32=} size how big
	 * @param {Label=} label its label, a new one where left out
	 * @param {((size: i32) => i32)=} grow what grows it, none where left out
	 */
	constructor(size = 1, label = new Label("box"), grow = undefined) {
		/** @type {i32} */
		this.size = grow === undefined ? size : grow(size);
		/** @type {Label} */
		this.label = label;
	}
}

class Crate extends Box {
	constructor() {
		super(5);
	}
}

/**
 * @param {i32} size a size
 * @returns {i32} it doubled
 */
const doubled = (size) => size * 2;

/**
 * @param {i32} size a size
 * @param {((size: i32) => i32)=} grow what grows it
 * @returns {i32} it, grown when something grows it
 */
const grown = (size, grow) => {
	if (grow) return grow(size);
	return size;
};

/**
 * @param {string} text a label
 * @returns {string} each box's size and label
 */
function boxes(text) {
	const plain = new Box();
	const sized = new Box(3);
	const named = new Box(4, new Label(text));
	const doubledBox = new Box(6, new Label(text), doubled);
	const crate = new Crate();
	return `${plain.size}:${plain.label.text},${sized.size}:${sized.label.text},${named.size}:${named.label.text},${doubledBox.size}:${doubledBox.label.text},${crate.size}:${crate.label.text},${grown(7)},${grown(7, doubled)}`;
}

module.exports = { boxes };
