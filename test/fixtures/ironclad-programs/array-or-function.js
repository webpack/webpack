"use strict";

// An option that is a callback or an array to push to, as acorn's `onToken`:
// one 64-bit value, as a function value is, the array a table index no
// function has; `Array.isArray` tells them apart.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @typedef {object} SinkOptions
 * @property {(((word: string, note?: string) => void) | string[])=} onWord where each word goes, a note the reader never passes
 */

/**
 * @typedef {object} Sinks
 * @property {(((word: string) => void) | string[])=} onWord where each word goes, its callback taking one
 */

/** @type {Mutable<Partial<Sinks>>} where words go while a text is read */
const SINKS = { onWord: undefined };

/**
 * @param {string} text words
 * @param {SinkOptions=} options where they go
 * @returns {i32} how many words were read, times 100, and how many the array held before
 */
const read = (text, options = {}) => {
	const { onWord } = options;
	// How many words the array held before, as a failed parse takes back what it wrote.
	const before = Array.isArray(onWord) ? onWord.length : -1;
	SINKS.onWord = options.onWord;
	let count = 0;
	let start = 0;
	for (let i = 0; i <= text.length; i++) {
		if (i === text.length || text.charCodeAt(i) === 32) {
			if (i > start) {
				count++;
				const word = text.slice(start, i);
				/** @type {MutablyBorrowed<((word: string) => void) | string[] | undefined>} */
				const sink = SINKS.onWord;
				if (Array.isArray(sink)) sink.push(word);
				else if (sink !== undefined) sink(word);
			}
			start = i + 1;
		}
	}
	SINKS.onWord = undefined;
	return count * 100 + before;
};

module.exports = { read };
