"use strict";

// The arrays' and strings' library the HTML parser reaches for.

/** @import { f64, i32, i64 } from "../../../tooling/ironclad/ironclad" */

/** @typedef {{ name: string, size: i32 }} Entry */

/**
 * @param {i32} value a value
 * @returns {boolean} whether it is even
 */
function isEven(value) {
	return value % 2 === 0;
}

/**
 * @param {i32} first one item
 * @param {i32} second another
 * @returns {i32} above zero when the first goes after, for a descending order
 */
function descending(first, second) {
	return second - first;
}

/**
 * @param {Borrowed<Entry>} entry an entry
 * @returns {boolean} whether it is empty
 */
function isEmpty(entry) {
	return entry.size === 0;
}

/**
 * @param {i32} count how many items
 * @param {i32} sought what to look for
 * @returns {string} what the array methods give
 */
function arrays(count, sought) {
	/** @type {Mutable<i32[]>} */
	const items = [];
	for (let i = 0; i < count; i++) items.push(i * 3, i * 3 + 1);
	const found = `${items.includes(sought)}/${items.indexOf(sought)}`;
	const tested = `${items.some(isEven)}/${items.every(isEven)}`;
	items.sort(descending);
	const sorted = items.length === 0 ? -1 : items[0];
	items.splice(1, 2);
	items.splice(-1, 5);
	items.splice(100, 1);
	const spliced = items.length;
	/** @type {Mutable<string[]>} */
	const words = ["a", "b", "c", "d"];
	words.length = count < 4 ? count : 4;
	/** @type {Mutable<Entry[]>} */
	const entries = [
		{ name: "x", size: 0 },
		{ name: "y", size: 2 }
	];
	const empty = `${entries.some(isEmpty)}/${entries.every(isEmpty)}`;
	entries.length = 1;
	/** @type {f64[]} */
	const doubles = [0.5, Number.NaN];
	const nan = `${doubles.includes(Number.NaN)}/${doubles.indexOf(Number.NaN)}/${doubles.indexOf(0.5)}`;
	/** @type {string[]} */
	const names = ["p", "div"];
	const named = `${names.includes("div")}/${names.indexOf("span")}`;
	/** @type {i64[]} */
	const bigs = [BigInt(count)];
	const big = `${bigs.includes(BigInt(3))}/${sorted}`;
	return `${found}|${tested}|${spliced}|${words.length}|${empty}|${entries.length}|${nan}|${named}|${big}`;
}

/**
 * @param {string} text a text
 * @param {i32} at a position
 * @returns {string} what the string functions give
 */
function strings(text, at) {
	const point = text.codePointAt(at);
	const shown = point === undefined ? "none" : String(point);
	const made =
		String.fromCharCode(65 + at) +
		String.fromCodePoint(0x1f600 + at) +
		String.fromCharCode(0xd83d, 0xde00 + at, 66);
	const parsed = Number.parseInt("42px", 10) + Number.parseFloat("1.5e1");
	return `${shown}|${made}|${parsed}`;
}

/**
 * @param {i32} length a length
 * @returns {i32} what is left after a length past the end
 */
function grow(length) {
	/** @type {Mutable<i32[]>} */
	const items = [1];
	items.length = length;
	return items.length;
}

/**
 * @param {i32} n a size
 * @returns {string} what fill and set give
 */
function filled(n) {
	/** @type {Mutable<Int32Array>} */
	const a = new Int32Array(n + 2);
	/** @type {Mutable<Int32Array>} */
	const b = new Int32Array(2);
	b[0] = 7;
	b[1] = 8;
	a.set(b);
	a.set(b, n);
	/** @type {Mutable<Uint8Array>} */
	const c = new Uint8Array(5);
	c.fill(200, 1, -1);
	/** @type {Mutable<string[]>} */
	const s = ["a", "b", "c", "d"];
	s.fill(`x${n}`, 1, 3);
	s.fill("z", -1);
	/** @type {Mutable<boolean[]>} */
	const flags = [false, false];
	flags.fill(true);
	let out = "";
	for (let i = 0; i < a.length; i++) out += `${a[i]},`;
	for (let i = 0; i < c.length; i++) out += `${c[i]},`;
	for (const v of s) out += v;
	return `${out}|${flags[0]}${flags[1]}`;
}

/**
 * @param {i32} n a number
 * @returns {string} what `splice` gives when it also adds items
 */
function inserted(n) {
	/** @type {Mutable<i32[]>} */
	const items = [1, 2, 3];
	items.splice(1, 0, n);
	items.splice(-1, 1, items[0], n * 2, 9);
	items.splice(0, 2, 5);
	/** @type {Mutable<f64[]>} */
	const doubles = [0.5];
	doubles.splice(n, 0, 1.5, 2.5);
	let out = "";
	for (const item of items) out += `${item},`;
	return `${out}|${doubles[0]},${doubles[1]},${doubles[2]}`;
}

/**
 * @param {i32} n a number
 * @returns {string | undefined} its name, when it has one
 */
const nameOf = (n) => (n === 1 ? "one" : undefined);

/**
 * @param {i32} n a number
 * @returns {string} a name from a call that may give none, or a fallback
 */
function chosen(n) {
	const name = n >= 0 ? nameOf(n) : "negative";
	return name === undefined ? "none" : name;
}

/** @typedef {{ text: string }} Labeled */

/**
 * @param {Borrowed<Labeled | null | undefined>} labeled a record, if any
 * @returns {string} its text, or a dash
 */
const orDash = (labeled) => (labeled ? labeled.text : "-");

/**
 * @param {i32} n a number
 * @returns {string} a `T | null` given where `T | null | undefined` is taken
 */
function widened(n) {
	/** @type {Labeled | null} */
	const labeled = n > 0 ? { text: "x" } : null;
	return orDash(labeled);
}

/**
 * @param {string} a a string
 * @param {string} b another
 * @returns {string} how `<`, `<=`, `>` and `>=` order them, unit by unit
 */
function ordered(a, b) {
	return `${a < b} ${a <= b} ${a > b} ${a >= b}`;
}

/**
 * @param {string} text some text
 * @returns {boolean} whether it holds a Latin-1 letter, a class taking some units past ASCII
 */
function accented(text) {
	return /[\u00c0-\u00ff]/.test(text);
}

module.exports = {
	accented,
	arrays,
	chosen,
	filled,
	grow,
	inserted,
	ordered,
	strings,
	widened
};
