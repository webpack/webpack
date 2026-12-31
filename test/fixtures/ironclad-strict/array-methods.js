"use strict";

// An array's `concat`, `join`, `lastIndexOf`, `reverse`, `shift`, `slice` of
// strings, `sort` of strings and `unshift`; a map's keys and values spread;
// numbers in a radix and strings padded.

// call: joined("a,b,c", "-")
// call: joined("a", "-")
// call: joined("é,Ā,b", "·")
// call: joined("x,,y", "")
// call: joined("x,y", null)
// call: middle("a,b,c,d", 1, 3)
// call: middle("a,b,c,d", -2, 9)
// call: middle("a,b", 5, 1)
// call: both("a,b", "c")
// call: numbers(5)
// call: numbers(0)
// call: turned("a,b,c")
// call: turned("")
// call: queue("a,b,c")
// call: sorted("pear,apple,fig,apple,Zoo,ä,b,a")
// call: sorted("")
// call: sorted("b")
// call: ordered("aa,b,cccc,ddd,b")
// call: last("a,b,a,c", "a")
// call: last("a,b", "z")
// call: keyed("b,a,b,c")
// call: radix(255, 16)
// call: radix(-31, 2)
// call: radix(0, 36)
// call: radix(2147483647, 36)
// call: wide(1099511627775, 16)
// call: padded("7", 3)
// call: padded("abcd", 3)
// call: padded("é", 6)
// call: limits(1)
// call: widened(3)
// call: chosen(0)
// call: chosen(1)
// call: chosen(2)

/** @import { i32 } from "../../../tooling/ironclad/ironclad.d.ts" */

/**
 * @param {string} text words between commas
 * @param {string | null} separator what goes between, `null` for none given
 * @returns {string} them joined
 */
const joined = (text, separator) => {
	const words = text.split(",");
	return separator === null
		? words.join()
		: `${words.join(separator)}|${text.split(",").join(`${separator}${separator}`)}`;
};

/**
 * @param {string} text words between commas
 * @param {i32} start where to start
 * @param {i32} end where to end
 * @returns {string} the words between, and that the others stay
 */
const middle = (text, start, end) => {
	/** @type {Mutable<string[]>} */
	const words = text.split(",").map((word) => `${word}${word}`);
	const some = words.slice(start, end);
	words[0] = "changed";
	return `${some.join(" ")}|${words.slice().join(" ")}|${words.slice(1).length}`;
};

/**
 * @param {string} first words between commas
 * @param {string} second more
 * @returns {string} all of them, and how many each has
 */
const both = (first, second) => {
	const some = first.split(",");
	const more = second.split(",");
	const all = some.concat(more);
	return `${all.join("+")}${some.length}${more.length}${all.length}`;
};

/**
 * @param {number} count how many
 * @returns {string} numbers turned round and joined with others
 */
const numbers = (count) => {
	/** @type {Mutable<number[]>} */
	const list = [];
	for (let i = 0; i < count; i++) list.push(i * 1.5);
	list.reverse();
	const all = list.concat([7, 8]);
	let out = `${all.length}:`;
	for (const one of all.slice()) out += `${one} `;
	return `${out}${all.lastIndexOf(7)}`;
};

/**
 * @param {string} text words between commas
 * @returns {string} them turned round, a copy, then themselves
 */
const turned = (text) => {
	/** @type {Mutable<string[]>} */
	const words = text.split(",");
	const back = words.slice().reverse();
	const before = words.join("");
	words.reverse();
	return `${back.join("")} ${before} ${words.join("")}`;
};

/**
 * @param {string} text words between commas
 * @returns {string} them taken from the front, more put there meanwhile
 */
const queue = (text) => {
	/** @type {Mutable<string[]>} */
	const words = text.split(",");
	words.unshift(`first of ${words.length}`);
	let out = "";
	while (words.length > 0) {
		const word = words.shift();
		out += `${word};`;
		if (word === "a") words.unshift("again");
	}
	return out;
};

/**
 * @param {string} text words between commas
 * @returns {string} them in order
 */
const sorted = (text) => {
	/** @type {Mutable<string[]>} */
	const words = text.split(",");
	const copy = words.slice().sort();
	const before = words.join();
	words.sort();
	return `${copy.join()} ${before} ${words.join()}`;
};

/**
 * @param {string} text words between commas
 * @param {string} word one
 * @returns {number} where it is last
 */
const last = (text, word) => text.split(",").lastIndexOf(word);

/**
 * @param {string} text words between commas
 * @returns {string} each word and how often it is there
 */
const keyed = (text) => {
	/** @type {Mutable<Map<string, number>>} */
	const counts = new Map();
	/** @type {Mutable<Map<number, string>>} */
	const lengths = new Map();
	for (const word of text.split(",")) {
		const seen = counts.get(word);
		counts.set(word, seen === undefined ? 1 : seen + 1);
		lengths.set(counts.size + 0.5, `${word}.`);
	}
	/** @type {Mutable<string[]>} */
	const names = [...counts.keys()];
	const values = [...counts.values()];
	/** @type {number} */
	let sum = 0;
	for (const value of values) sum = sum * 10 + value;
	for (const key of [...lengths.keys()]) sum += key;
	return `${names.sort().join()} ${sum} ${[...lengths.values()].join()}`;
};

/**
 * @param {i32} value an integer
 * @param {i32} base a radix
 * @returns {string} it in that radix
 */
const radix = (value, base) => value.toString(base);

/**
 * @param {number} value an integer
 * @param {i32} base a radix
 * @returns {string} it in that radix
 */
const wide = (value, base) => value.toString(base);

/**
 * @param {string} text a text
 * @param {i32} length how long to make it
 * @returns {string} it padded each way
 */
const padded = (text, length) =>
	`${text.padStart(length, "0")}|${text.padEnd(length)}|${text.padStart(length, "ab")}|${text.padEnd(length, "")}`;

/**
 * @param {number} value a number
 * @returns {boolean} whether it is within the limits
 */
const limits = (value) =>
	value < Number.POSITIVE_INFINITY &&
	value < Number.MAX_SAFE_INTEGER &&
	value > Number.NEGATIVE_INFINITY &&
	value > Number.EPSILON;

/**
 * @param {i32} count how many
 * @returns {number} the sum of integers given as numbers
 */
const widened = (count) => {
	const text = "a".repeat(count);
	/** @type {number[]} */
	const lengths = [text, `${text}b`].map((word) => word.length);
	/** @type {number[]} */
	const more = Array.from([1, 2], (one) => one | 0);
	return lengths[0] / 2 + lengths[1] + more[1] / 4;
};

/**
 * @param {string} text words between commas
 * @returns {string[]} them by length, the longest first
 */
const byLength = (text) => {
	/** @type {Mutable<string[]>} */
	const words = text.split(",");
	return words.sort((a, b) => b.length - a.length);
};

/**
 * @param {string} text words between commas
 * @returns {string} them sorted in several ways, one after another
 */
const ordered = (text) =>
	`${byLength(text).join()} ${text
		.split(",")
		.sort((a, b) => a.length - b.length)
		.reverse()
		.join()} ${[...new Set(text.split(","))].sort().join("")}`;

/**
 * @param {number} which which list
 * @returns {number[]} it
 */
const listOf = (which) => (which === 0 ? [] : which === 1 ? [1, 2] : [3]);

/**
 * @param {number} which which list
 * @returns {string} what it holds
 */
const chosen = (which) => {
	let out = "";
	for (const one of listOf(which)) out += `${one / 2} `;
	return out;
};

module.exports = {
	both,
	chosen,
	joined,
	keyed,
	last,
	limits,
	middle,
	numbers,
	ordered,
	padded,
	queue,
	radix,
	sorted,
	turned,
	wide,
	widened
};
