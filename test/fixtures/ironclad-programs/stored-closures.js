"use strict";

// What the JavaScript parser's constructor does: a closure kept in a field
// past its function, as Rust's `move` closure; a field pointing at the
// caller's array, `@unsafe`; a fast path compiled code never takes, behind
// a function whose `@returns` is `CompiledAs<T, null>`; `f || null`; and a callback taking a base
// class where its subclass is passed.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

class Reader {
	constructor() {
		/** @type {i32} */
		this.at = 0;
	}
}

class WordReader extends Reader {
	constructor() {
		super();
		/** @type {string} */
		this.word = "";
	}
}

/**
 * @typedef {object} ReadOptions
 * @property {i32[]=} found where each word's start goes
 * @property {((reader: Reader) => void)=} onRead told each word, read off the reader
 */

/**
 * @typedef {object} Settings
 * @property {i32[]=} found where each word's start goes
 * @property {((reader: Reader) => void)=} onRead told each word, read off the reader
 */

/**
 * @param {Borrowed<Partial<Settings>>} options what the caller gave
 * @returns {CompiledAs<i32[] | null, null>} a cache only Node.js keeps
 */
const cached = (options) => (options.found === undefined ? null : []);

class Words {
	/**
	 * @param {Borrowed<Partial<Settings>>} options what the caller gave, read as the parser reads its own
	 * @param {i32} step how far apart the starts are counted
	 */
	constructor(options, step) {
		const fast = cached(options);
		if (fast !== null) {
			fast.push(step);
		}
		/** @type {RawPointer<i32[] | undefined>} */
		this._found = options.found;
		/** @type {((reader: WordReader) => void) | null} */
		this._onRead = options.onRead || null;
		/** @type {(at: i32) => i32} */
		this._scaled = (at) => at * step;
	}

	/**
	 * @param {string} text words
	 * @returns {i32} how many were read
	 * @mut this
	 */
	read(text) {
		/** @type {Mutable<WordReader>} */
		const reader = new WordReader();
		let count = 0;
		let start = 0;
		for (let i = 0; i <= text.length; i++) {
			if (i === text.length || text.charCodeAt(i) === 32) {
				if (i > start) {
					count++;
					reader.at = start;
					reader.word = text.slice(start, i);
					const found = this._found;
					if (found !== undefined) found.push(this._scaled(start));
					const onRead = this._onRead;
					if (onRead !== null) onRead(reader);
				}
				start = i + 1;
			}
		}
		return count;
	}
}

/**
 * @param {string} text words
 * @param {ReadOptions=} options where they go
 * @returns {i32} how many words were read
 */
const readWords = (text, options = {}) => {
	/** @type {Partial<Settings>} */
	const settings = { found: options.found, onRead: options.onRead };
	/** @type {Mutable<Words>} */
	const words = new Words(settings, 10);
	return words.read(text);
};

module.exports = { readWords };
