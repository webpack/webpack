"use strict";

// A syntax tree's shape: columns of typed arrays, a string table and a
// nested instance, returned to JavaScript, which walks it as it is.

/** @import { f32, i8, i16, i32, i64, u8, u16, u32, u64 } from "../../../tooling/ironclad/ironclad" */

const WORD = 1;
const NUMBER = 2;

class Span {
	/**
	 * @param {i32} start where it starts
	 * @param {i32} end where it ends
	 */
	constructor(start, end) {
		this.start = start;
		this.end = end;
	}
}

// One field of each number type, each read where it is kept.
class Kinds {
	constructor() {
		/** @type {u8} */
		this.byte = 200;
		/** @type {i8} */
		this.signedByte = -5;
		/** @type {u16} */
		this.half = 60000;
		/** @type {i16} */
		this.signedHalf = -300;
		/** @type {u32} */
		this.word = 4000000000;
		/** @type {f32} */
		this.single = 1.5;
		/** @type {i64} */
		this.long = -7n;
		/** @type {u64} */
		this.unsignedLong = 9n;
	}
}

class WordTree {
	constructor() {
		this._count = 0;
		this._types = new Uint8Array(4);
		this._starts = new Int32Array(4);
		this._ends = new Int32Array(4);
		/** @type {string[]} */
		this._strings = [];
		this.hasNumbers = false;
		this.ratio = 0.5;
		this.whole = new Span(0, 0);
		/** @type {Span | undefined} */
		this.first = undefined;
		this.kinds = new Kinds();
		/** @type {Map<string, i32>} */
		this.seen = new Map();
	}

	/**
	 * @param {i32} type the node's type
	 * @param {i32} start where it starts
	 * @param {i32} end where it ends
	 * @param {string} text what it holds
	 * @returns {void}
	 */
	add(type, start, end, text) {
		if (this._count === this._starts.length) {
			const capacity = this._count * 2;
			/** @type {Mutable<Uint8Array>} */
			const types = new Uint8Array(capacity);
			/** @type {Mutable<Int32Array>} */
			const starts = new Int32Array(capacity);
			/** @type {Mutable<Int32Array>} */
			const ends = new Int32Array(capacity);
			for (let i = 0; i < this._count; i++) {
				types[i] = this._types[i];
				starts[i] = this._starts[i];
				ends[i] = this._ends[i];
			}
			this._types = types;
			this._starts = starts;
			this._ends = ends;
		}
		this._types[this._count] = type;
		this._starts[this._count] = start;
		this._ends[this._count] = end;
		this._strings.push(text);
		this._count++;
		if (type === NUMBER) this.hasNumbers = true;
	}
}

/**
 * @param {i32} code a code unit
 * @returns {boolean} whether it is an ASCII digit
 */
function isDigit(code) {
	return code >= 48 && code <= 57;
}

/**
 * @param {string} input words and numbers between spaces
 * @returns {WordTree} one node per word or number
 */
function split(input) {
	/** @type {Mutable<WordTree>} */
	const tree = new WordTree();
	let pos = 0;
	while (pos < input.length) {
		if (input.charCodeAt(pos) === 32) {
			pos++;
			continue;
		}
		const start = pos;
		while (pos < input.length && input.charCodeAt(pos) !== 32) pos++;
		const type = isDigit(input.charCodeAt(start)) ? NUMBER : WORD;
		tree.add(type, start, pos, input.slice(start, pos));
	}
	tree.whole = new Span(0, pos);
	tree.ratio = tree._count / (pos + 1);
	return tree;
}

/**
 * @param {Borrowed<WordTree>} tree a tree
 * @returns {i32} how many numbers it holds
 */
function numbers(tree) {
	let found = 0;
	for (let i = 0; i < tree._count; i++) {
		if (tree._types[i] === NUMBER) found++;
	}
	return found;
}

/**
 * @param {i32} start where it starts
 * @returns {Span} a span from there to the next ten
 */
function spanFrom(start) {
	return new Span(start, start + 10);
}

/**
 * @param {Borrowed<Span | undefined>} span a span, if any
 * @returns {i32} its length, `-1` without one
 */
function spanLength(span) {
	if (span === undefined) return -1;
	return span.end - span.start;
}

/**
 * @param {MutablyBorrowed<WordTree>} tree a tree
 * @param {string} word a word to add at its end
 * @returns {i32} how many nodes it has then
 */
function append(tree, word) {
	const end = tree.whole.end;
	tree.add(WORD, end + 1, end + 1 + word.length, word);
	return tree._count;
}

module.exports = { append, numbers, spanFrom, spanLength, split };
