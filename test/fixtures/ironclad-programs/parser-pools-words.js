"use strict";

// What `parser-pools.js` requires, as the tokenizer is to the parser: an
// options typedef the other file derives from, naming a type only this file
// gives, and word matchers compiled code holds as interned word sets.

/** @typedef {3 | 5 | 6 | "latest"} Edition */

/**
 * @typedef {object} Settings
 * @property {Edition} edition which edition to read
 * @property {boolean | "never"} reserved whether reserved words are allowed, or never
 */

/** @typedef {Partial<Settings>} GivenSettings */

/**
 * A word matcher, which compiled code holds as a `WordList`.
 * @typedef {CompiledAs<RegExp, WordList>} Words
 */

/**
 * The words of a matcher as a set, its `source` the same text.
 * @implements {Shared}
 */
class WordList {
	/**
	 * @param {string} words a space-separated word list
	 */
	constructor(words) {
		/** @type {string} */
		this.source = `^(?:${words.replace(/ /g, "|")})$`;
		/** @type {Set<string>} */
		this.words = new Set();
		for (const word of words.split(" ")) this.words.add(word);
	}

	/**
	 * @param {string} word a word
	 * @returns {boolean} whether it is in the list
	 */
	test(word) {
		return this.words.has(word);
	}
}

/** @type {Mutable<Map<string, WordList>>} */
const wordLists = new Map();

/**
 * @param {string} words a space-separated word list
 * @returns {WordList} its words, one instance per list
 */
const wordList = (words) => {
	let list = wordLists.get(words);
	if (list === undefined) {
		list = new WordList(words);
		wordLists.set(words, list);
	}
	return list;
};

/** @type {Record<string, RegExp>} */
const matchers = Object.create(null);

/**
 * @param {string} words a space-separated word list
 * @returns {CompiledAs<Words, typeof wordList>} its matcher, one per list
 */
const wordsMatcher = (words) => {
	const cached = matchers[words];
	if (cached !== undefined) return cached;
	const built = new RegExp(`^(?:${words.replace(/ /g, "|")})$`);
	matchers[words] = built;
	return built;
};

/**
 * @param {Borrowed<GivenSettings>} given what a caller gave
 * @returns {number} the edition as a number, `latest` as the newest
 */
const editionOf = (given) =>
	given.edition === undefined || given.edition === "latest"
		? 6
		: given.edition;

/**
 * Lets go of every word list, as the parser drops its caches when idle.
 */
const releaseWords = () => {
	wordLists.clear();
};

// A line terminator, as the tokenizer's `lineBreak` another file tests with.
const lineBreak = /\r\n?|\n|\u2028|\u2029/;

module.exports = {
	WordList,
	editionOf,
	lineBreak,
	releaseWords,
	wordsMatcher
};
