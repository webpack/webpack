"use strict";

// A class whose instances several holders keep, `@shared`: Rust's `Rc<T>`, as
// the CSS parser's `LocConverter` is kept by a tokenizer, its state and a tree.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

/**
 * A text's lines, counted on each read.
 * @implements {Shared}
 */
class Lines {
	/**
	 * @param {string} text a text
	 */
	constructor(text) {
		this.text = text;
		/** @type {i32} */
		this.reads = 0;
	}

	/**
	 * @param {i32} offset where in the text
	 * @returns {i32} the line it is on, from 1
	 */
	lineOf(offset) {
		this.reads++;
		let line = 1;
		for (let i = 0; i < offset && i < this.text.length; i++) {
			if (this.text.charCodeAt(i) === 10) line++;
		}
		return line;
	}
}

class Reader {
	/**
	 * @param {Lines} lines the lines it reads, kept
	 */
	constructor(lines) {
		this.lines = lines;
	}
}

class Keeper {
	constructor() {
		/** @type {Lines | null} */
		this.lines = null;
	}
}

/** @type {Mutable<Keeper>} */
const KEPT = new Keeper();

/**
 * @param {string} text a text
 * @param {i32} offset where in it
 * @returns {string} the line there, read through each holder, and how many reads the one instance saw
 */
function lines(text, offset) {
	const shared = new Lines(text);
	/** @type {Mutable<Reader>} */
	const first = new Reader(shared);
	/** @type {Mutable<Reader>} */
	const second = new Reader(shared);
	KEPT.lines = first.lines;
	const line = first.lines.lineOf(offset) + second.lines.lineOf(offset);
	/** @type {Mutable<Reader>} */
	const third = new Reader(second.lines);
	return `${line},${third.lines.lineOf(offset)},${shared.reads}`;
}

/**
 * @returns {i32} how many reads the instance the module keeps saw, after its other holders are gone
 */
function kept() {
	const held = KEPT.lines;
	if (held === null) return -1;
	return held.reads;
}

/**
 * @returns {i32} `0`, once the module lets its instance go
 */
function forget() {
	KEPT.lines = null;
	return 0;
}

module.exports = { forget, kept, lines };
