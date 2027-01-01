"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

/** @type {Readonly<Record<string, i32>>} */
const Kind = Object.freeze({ plain: 1, quotedText: 2 });

/** @type {Map<i32, string>} */
const KIND_NAMES = new Map();
for (const name of Object.keys(Kind)) {
	KIND_NAMES.set(Kind[name], name.toLowerCase());
}

/** The words of a text. */
class Words {
	constructor() {
		/** @type {string[]} */
		this.list = [];
	}

	/**
	 * @param {string} word a word
	 * @returns {void}
	 */
	add(word) {
		this.list.push(word);
	}

	/**
	 * @returns {i32} the room they take
	 */
	size() {
		let size = 0;
		for (const word of this.list) size += word.length;
		return size;
	}
}

module.exports.KIND_NAMES = KIND_NAMES;
module.exports.Words = Words;
