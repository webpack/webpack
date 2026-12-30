"use strict";

// Slots keyed by a module's symbols, set on first read as the JavaScript
// parser's `LazyComment` sets its text, and a `CompiledAs` typedef
// read as the class its values are.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const kSource = Symbol("source");
/** @satisfies {CompiledAs<symbol, string | undefined>} */
const kText = Symbol("text");
/** @satisfies {CompiledAs<symbol, i32 | undefined>} */
const kLength = Symbol("length");

class Note {
	/**
	 * @param {string} source the text it is in
	 * @param {i32} start where it starts
	 * @param {i32} end where it ends
	 */
	constructor(source, start, end) {
		this.start = start;
		this.end = end;
		this[kSource] = source;
	}

	/**
	 * @returns {string} its text, sliced on the first read
	 */
	get text() {
		const cached = this[kText];
		if (cached !== undefined) return cached;
		return (this[kText] = this[kSource].slice(this.start, this.end));
	}

	/**
	 * @returns {i32} how long it is, counted on the first read
	 */
	get length() {
		const cached = this[kLength];
		if (cached !== undefined) return cached;
		return (this[kLength] = this.end - this.start);
	}

}

/**
 * @typedef {CompiledAs<{ start: number, end: number, text: string }, Note>} NoteLike
 */

/**
 * @param {Borrowed<NoteLike>} note a note, lent
 * @returns {string} its text and where it ends
 */
const describe = (note) => `${note.text}@${note.end}`;

/**
 * @param {string} source a text
 * @returns {string} its first word and its length, each read twice
 */
function firstWord(source) {
	const space = source.indexOf(" ");
	const note = new Note(source, 0, space === -1 ? source.length : space);
	return `${note.text}|${describe(note)}|${note.length}|${note.length}`;
}

module.exports = { firstWord };
