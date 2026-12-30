"use strict";

// A host's arrays lent for one call, as the JavaScript parser fills the
// `typeRanges` and `comments` its caller passes: pushed to, cut and kept a
// while in module state, then written back when the call ends.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @typedef {object} CollectOptions
 * @property {i32[]=} found where each `!` goes
 * @property {string[]=} words where each word goes
 * @property {Mark[]=} marks where each `!` goes, as a mark the program makes
 * @property {((count: i32) => void)=} report told how many were found
 */

class Mark {
	/**
	 * @param {i32} at where it is
	 * @param {string} source the text it is in
	 */
	constructor(at, source) {
		this.at = at;
		this._source = source;
	}

	/**
	 * @returns {string} the text from it on, two characters at most
	 */
	get near() {
		return this._source.slice(this.at, this.at + 2);
	}
}

/**
 * @typedef {object} Kept
 * @property {i32[] | undefined} found what the last call collects into
 */

/** @type {Mutable<Kept>} */
const KEPT = { found: undefined };

/**
 * @param {string} text a text
 * @param {CollectOptions=} options where to collect
 * @returns {i32} how many items `found` holds, `-1` without one
 */
const collect = (text, options = {}) => {
	KEPT.found = options.found;
	/** @type {MutablyBorrowed<string[] | undefined>} */
	const words = options.words;
	/** @type {MutablyBorrowed<Mark[] | undefined>} */
	const marks = options.marks;
	/** @type {MutablyBorrowed<i32[] | undefined>} */
	const found = KEPT.found;
	if (found === undefined) return -1;
	const before = found.length;
	let start = 0;
	for (let i = 0; i <= text.length; i++) {
		if (i === text.length || text.charCodeAt(i) === 32) {
			if (words !== undefined && i > start) words.push(text.slice(start, i));
			start = i + 1;
		} else if (text.charCodeAt(i) === 33) {
			found.push(i);
			if (marks !== undefined) marks.push(new Mark(i, text));
		}
	}
	// A text with `?` takes back what it pushed, as a parse that fails does.
	if (text.includes("?")) found.length = before;
	const count = found.length;
	KEPT.found = undefined;
	return count;
};

module.exports = { collect };
