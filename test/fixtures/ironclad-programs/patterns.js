"use strict";

// Declarations taking a record, a tuple or an array apart, as the HTML parser's
// `const { memo, noted } = table` and `const [parent, beforeNode] = fosterPlace()`.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/** @typedef {{ memo: string[], noted: Int32Array, size: i32, name: string, pending: i32[] }} Table */
/** @typedef {[i32, i32]} Pair */

/**
 * @param {i32} a a number
 * @param {i32} b another
 * @returns {Pair} their sum and difference
 */
const pairOf = (a, b) => [a + b, a - b];

/**
 * @param {MutablyBorrowed<Table>} table a table whose columns are cleared
 * @returns {void}
 */
const clear = (table) => {
	// Another field lent beside the pattern's: Rust splits the borrow by field.
	/** @type {MutablyBorrowed<i32[]>} */
	const pending = table.pending;
	/** @type {{ memo: MutablyBorrowed<string[]>, noted: MutablyBorrowed<Int32Array> }} */
	const { memo, noted } = table;
	memo.fill("");
	noted.fill(0);
	pending.length = 0;
};

/**
 * @param {MutablyBorrowed<Table>} table a table whose columns are cleared, once or, when it has a size, through a `return`
 * @returns {void}
 */
const clearedOnce = (table) => {
	if (table.size > 0) return clear(table);
	clear(table);
};

/**
 * @param {Borrowed<Table>} table a table
 * @returns {string} its name, size and first entry
 */
const describe = (table) => {
	const { name: label, size, memo } = table;
	return `${label}:${size}:${memo[0]}`;
};

/**
 * @param {Borrowed<number[]>} matrix a 2×2 matrix, row by row
 * @returns {number} its determinant
 */
const determinant = (matrix) => {
	const [a, b, c, d] = matrix;
	return a * d - b * c;
};

/**
 * @param {[string, i32][]} entries names and counts
 * @returns {i32} the count of the first name longer than one character, its entry taken apart in the callback
 */
const counted = (entries) => {
	const index = entries.findIndex(([name]) => name.length > 1);
	return index === -1 ? -1 : entries[index][1];
};

/**
 * @param {Table[]} tables tables
 * @returns {boolean} whether a table's size is its name's length, each taken apart in the callback
 */
const sized = (tables) =>
	tables.some(({ size, name }) => size === name.length);

/**
 * Callbacks as the HTML parser's options declare them.
 * @typedef {object} Hooks
 * @property {((total: i32, step: i32) => i32)=} add adds a step
 */

/** @type {NonNullable<Hooks["add"]>} */
const addStep = (total, step) => total + step;

/**
 * @param {i32} n a number
 * @returns {i32} the next one
 */
const deeper = (n) => n + 1;

const deepest = deeper;

/**
 * @param {i32} n how deep to go
 * @param {i32=} depth how deep it is, `0` when left out
 * @param {boolean=} odd whether the depth is odd, `false` when left out
 * @returns {string} the depth reached, and whether it is odd
 */
const deepen = (n, depth = 0, odd = false) =>
	n > 0 ? deepen(n - 1, depth + 1, !odd) : `${depth}${odd}`;

/**
 * @param {i32} a a number
 * @param {i32} b another
 * @returns {string} what each pattern took apart
 */
function patterns(a, b) {
	/** @type {Mutable<Table>} */
	const table = {
		memo: ["x", "y"],
		noted: new Int32Array(2),
		size: 2,
		name: "t",
		pending: [a, b]
	};
	table.noted[0] = a;
	table.memo[0] += table.memo[1];
	table.name += String(b);
	const before = `${describe(table)}${table.noted[0]}${table.pending.length}`;
	clearedOnce(table);
	let [sum, difference] = pairOf(a, b);
	sum += 1;
	/** @type {Pair} */
	const [, second] = pairOf(b, a);
	/** @type {[string, i32][]} */
	const entries = [
		["ab", a],
		["c", b],
		["de", b]
	];
	/** @type {Table[]} */
	const tables = [
		{ memo: [], noted: new Int32Array(0), size: a, name: "ab", pending: [] }
	];
	const pairs = `${counted(entries)},${sized(tables)}`;
	let flags = a / 2;
	if (b > 0) flags |= 4;
	const kept = (table.memo[1] = `m${b}`) + table.memo[1];
	const name = table.name;
	const head = `${name[0]}${name[9] === undefined ? "-" : "+"}${deepest(a)}`;
	const truth = `${flags},${kept},${head},${addStep(a, b)},${deepen(a)},${Boolean(a)},${Boolean(table.name === "t" && b > 0)}`;
	return `${truth}|${pairs}|${before}|${describe(table)}${table.noted[0]}${table.pending.length}|${sum},${difference},${second}|${determinant([a, b, 1, 2])}`;
}

module.exports = { patterns };
