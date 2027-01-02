/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { i32, Mutable } from "../../../../tooling/ironclad/ironclad" */

/** @type {i32} */
let runs = 0;

class Reader {
	/**
	 * @param {string} text a text
	 */
	constructor(text) {
		/** @type {string} */
		this.text = text;
		/** @type {i32} */
		this.at = 0;
	}

	/**
	 * @returns {string | null} the next word, `null` at the end
	 */
	next() {
		const { text, at } = this;
		if (at >= text.length) return null;
		const end = text.indexOf(" ", at);
		this.at = end === -1 ? text.length : end + 1;
		return text.slice(at, end === -1 ? text.length : end);
	}
}

/**
 * @param {string} text a text
 * @param {(word: string, at: i32) => void} onWord told of each word
 * @returns {i32} how many it has
 */
const scan = (text, onWord) => {
	runs++;
	/** @type {Mutable<Reader>} */
	const reader = new Reader(text);
	let count = 0;
	for (;;) {
		const { at } = reader;
		const word = reader.next();
		if (word === null) return count;
		count++;
		onWord(word, at);
	}
};

/**
 * @returns {i32} how often `scan` was called
 */
const runsOf = () => runs;

module.exports = { Reader, runsOf, scan };
