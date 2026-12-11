"use strict";

// Object literals as records, Rust's structs: written in place, named by a
// `@typedef`, holding strings and arrays they release, nested and lent.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

/** @typedef {{ x: i32, y: i32 }} Point */

/**
 * @typedef {object} Labelled
 * @property {string} label a label
 * @property {Point} at where it is
 * @property {i32[]} marks its marks
 * @property {string=} note a note, left out
 */

/**
 * @param {i32} n a number
 * @returns {{ count: i32, ratio: number, name?: string }} a record written in place
 */
function counted(n) {
	return { count: n, ratio: n / 2 };
}

/**
 * @param {i32} n a number
 * @returns {Labelled} a record of a `@typedef`, holding others
 */
function labelled(n) {
	/** @type {i32[]} */
	const marks = [n, n * 2];
	return { label: "n" + String(n), at: { x: n, y: -n }, marks };
}

/**
 * @borrow item
 * @param {Labelled} item a record, lent
 * @returns {i32} what it holds, added
 */
function weigh(item) {
	let total = item.label.length + item.at.x - item.at.y;
	for (const mark of item.marks) total += mark;
	return item.note === undefined ? total : -1;
}

/**
 * @param {i32} n a number
 * @returns {number} what records give
 */
function records(n) {
	const first = counted(n);
	/** @mut */
	const item = labelled(n);
	item.at.x = item.at.x + 1;
	item.label = "changed";
	const pair = { a: 1, b: "x" };
	return (
		first.count +
		first.ratio +
		(first.name === undefined ? 0 : 100) +
		weigh(item) +
		pair.a +
		pair.b.length
	);
}

/** @typedef {Point[]} Points */

/**
 * @param {Points} points points, a list no record is
 * @param {{ [key: string]: i32 }} index an index signature, no record
 * @param {{ apply: (value: i32) => i32, table: Map<string, i32> }} hooks a function among its fields
 * @returns {i32} nothing reaches it
 */
function unread(points, index, hooks) {
	return points.length;
}

module.exports = { records };
