"use strict";

// What the JavaScript tokenizer keeps for each token: a value that is a
// number, a string, a record or nothing, held as one NaN-boxed double, as an
// engine holds a JavaScript value, and told apart by `typeof`.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/** @typedef {{ pattern: string, flags: string }} Pattern */

/** @typedef {string | number | boolean | bigint | Pattern | null | undefined} Carried */

class Reader {
	constructor() {
		/** @type {Carried} */
		this.value = null;
		/** @type {i32} */
		this.count = 0;
	}

	/**
	 * @param {Carried=} value what the token carries
	 * @returns {void}
	 */
	finish(value) {
		this.value = value;
		this.count++;
	}

	/**
	 * @returns {string} what the current token carries, written out
	 */
	describe() {
		const value = this.value;
		if (typeof value === "string") return `s:${value}`;
		if (typeof value === "number") return `n:${value + 1}`;
		if (typeof value === "boolean") return value ? "yes" : "no";
		if (value && typeof value === "object") {
			return `p:/${value.pattern}/${value.flags}`;
		}
		return "none";
	}
}

/**
 * @param {string} text space-separated words; digits read as numbers, `/x/g` as a pattern
 * @returns {string} what each word carries, then how many were read
 */
const carried = (text) => {
	/** @type {Mutable<Reader>} */
	const reader = new Reader();
	let out = reader.describe();
	for (const word of text.split(" ")) {
		if (word === "") {
			reader.finish();
		} else if (word === "true" || word === "false") {
			reader.finish(word === "true");
		} else if (word.charCodeAt(0) >= 48 && word.charCodeAt(0) <= 57) {
			reader.finish(Number(word));
		} else if (word.charCodeAt(0) === 47) {
			const end = word.lastIndexOf("/");
			reader.finish({ pattern: word.slice(1, end), flags: word.slice(end + 1) });
		} else {
			reader.finish(word);
		}
		out += ` ${reader.describe()}`;
	}
	return `${out} ${reader.count}`;
};

/**
 * @param {string} word a word
 * @param {i32} times how many times to keep it
 * @returns {boolean} whether the value kept is still that word
 */
const kept = (word, times) => {
	/** @type {Mutable<Reader>} */
	const reader = new Reader();
	for (let i = 0; i < times; i++) reader.finish(`${word}${i}`);
	reader.finish(word);
	return reader.value === word;
};

/**
 * @param {string} text space-separated words, `true` and `false` read as booleans
 * @returns {string} for each word, whether it is true, and whether it is `true`
 */
const truths = (text) => {
	/** @type {Mutable<Reader>} */
	const reader = new Reader();
	let out = "";
	for (const word of text.split(" ")) {
		if (word === "true" || word === "false") {
			reader.finish(word === "true");
		} else if (word === "-") {
			reader.finish();
		} else if (word.charCodeAt(0) >= 48 && word.charCodeAt(0) <= 57) {
			reader.finish(Number(word));
		} else {
			reader.finish(word.slice(1));
		}
		const value = reader.value;
		out += `${value ? 1 : 0}${value === true ? "t" : ""}${value === false ? "f" : ""}`;
	}
	return out;
};

/**
 * The tree's release, clearing its values with `fill`, and a cut by
 * `length`: each string they replace or cut is released.
 * @param {string} text space-separated words, a number read as one
 * @param {string} filler what to fill the first half with, `-` for nothing
 * @returns {string} the strings left, written out
 */
const filled = (text, filler) => {
	/** @type {Mutable<(string | number | undefined)[]>} */
	const values = [];
	for (const word of text.split(" ")) {
		const code = word.charCodeAt(0);
		if (code >= 48 && code <= 57) {
			values.push(Number(word));
		} else {
			values.push(word.slice(0));
		}
	}
	const half = values.length >> 1;
	if (filler === "-") {
		values.fill(undefined, 0, half);
	} else {
		values.fill(filler.slice(0), 0, half);
	}
	let out = "";
	for (const value of values) {
		if (typeof value === "string") out += `${value},`;
	}
	// cut back as a probe's writes are undone, the rest released by the drop
	values.length = values.length > 1 ? 1 : 0;
	return out;
};

module.exports = { carried, filled, kept, truths };
