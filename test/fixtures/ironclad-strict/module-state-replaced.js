"use strict";

// What module state in a `let` held is freed when another value goes in, as Rust
// drops it: grown, emptied, filled by the first call, taken whole.

// call: marks(3)
// call: marks(9)
// call: marks(2)
// call: words("a b c")
// call: words("d")
// call: words("e f g h i j k l m n o p q r s t u v w x y z")
// call: counted("a,b,a")
// call: counted("c")
// call: cached(4)
// call: cached(2)
// call: forget()
// call: cached(3)
// call: forget()
// call: collect("one")
// call: collect("two")
// call: flush()
// call: flush()
// call: collect("three")
// call: flush()
// call: drain()
// call: collect("one")
// call: collect("two")
// call: drain()
// call: flush()
// call: swapped(3)

/** @import { i32 } from "../../../tooling/ironclad/ironclad.d.ts" */

/** @type {Uint8Array} */
let flags = new Uint8Array(2);
/** @type {string[]} */
let list = [];
/** @type {Map<string, number>} */
let counts = new Map();
/** @type {number[] | null} */
let table = null;
/** @type {string[] | null} */
let pending = null;

/**
 * @param {i32} at which mark
 * @returns {string} the marks before and after more room is made
 */
const marks = (at) => {
	const before = flags.length;
	if (at >= flags.length) {
		/** @type {Mutable<Uint8Array>} */
		const grown = new Uint8Array(at + 1);
		grown.set(flags);
		flags = grown;
	}
	flags[at] = 1;
	let out = `${before} `;
	for (let i = 0; i < flags.length; i++) out += String(flags[i]);
	return out;
};

/**
 * @param {string} text words between spaces
 * @returns {string} the last, read before the words were let go, and how many
 */
const words = (text) => {
	list = text.split(" ");
	const last = list[list.length - 1];
	const count = list.length;
	list = [];
	return `${last}${count}${list.length}`;
};

/**
 * @param {string} text words between commas
 * @returns {string} how often each is there
 */
const counted = (text) => {
	counts = new Map();
	for (const word of text.split(",")) {
		const seen = counts.get(word);
		counts.set(word, seen === undefined ? 1 : seen + 1);
	}
	let out = "";
	for (const [word, count] of counts) out += `${word}${count}`;
	return out;
};

/**
 * @returns {Borrowed<number[]>} the squares, made the first time
 */
const squares = () => {
	if (table === null) {
		/** @type {Mutable<number[]>} */
		const made = [];
		for (let i = 0; i < 8; i++) made.push(i * i);
		table = made;
	}
	return table;
};

/**
 * @param {i32} at which square
 * @returns {number} it, and the one after
 */
const cached = (at) => {
	const all = squares();
	return all[at] + squares()[at + 1];
};

/**
 * @returns {boolean} whether a table was there to let go
 */
const forget = () => {
	const had = table !== null;
	table = null;
	return had;
};

/**
 * @param {string} word a word to keep
 * @returns {number} how many are kept
 */
const collect = (word) => {
	if (pending === null) pending = [];
	pending.push(`${word}!`);
	return pending.length;
};

/**
 * @returns {string} the words kept, which are let go
 */
const flush = () => {
	const taken = pending;
	pending = null;
	if (taken === null) return "none";
	let out = "";
	for (const word of taken) out += word;
	return out;
};

/**
 * @returns {number} how many words were kept, which are let go
 */
const drain = () => {
	const taken = pending;
	if (taken === null) return -1;
	pending = null;
	collect("after");
	return taken.length;
};

/**
 * @param {number} count how many times
 * @returns {number} the length of the last
 */
const swapped = (count) => {
	for (let i = 0; i < count; i++) {
		const length = list.length;
		list = Array.from({ length: length + 1 }, () => "");
	}
	const length = list.length;
	list = [];
	counts = new Map();
	return length;
};

module.exports = {
	cached,
	collect,
	counted,
	drain,
	flush,
	forget,
	marks,
	swapped,
	words
};
