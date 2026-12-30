"use strict";

// Object literals as records, Rust's structs: written in place, named by a
// `@typedef`, holding strings and arrays they release, nested and lent.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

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
 * @param {Borrowed<Labelled>} item a record, lent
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
	/** @type {Mutable<Labelled>} */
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

/** @type {Point} */
const ORIGIN = Object.freeze({ x: 0, y: 0 });

/**
 * @param {i32} n a number
 * @returns {Point} a point on the diagonal
 */
function diagonal(n) {
	return Object.freeze({ x: n, y: n });
}

const CORNER = diagonal(7);

// Module-level calls of no function of the file: left unread.
const ROOT = Math.sqrt(4);
const ELSEWHERE = String(1);

/**
 * @param {Iterable<i32>} values numbers, a list as they are passed
 * @param {(i32 | undefined)[]} gaps numbers some of which are missing
 * @returns {i32} their sum, the missing ones left out
 */
function summed(values, gaps) {
	let total = 0;
	for (const value of values) total += value;
	for (const gap of gaps) if (gap !== undefined) total += gap;
	return total;
}

/**
 * @param {i32} n a number
 * @returns {i32} what frozen points, a point a call made and lists give
 */
function frozen(n) {
	const point = diagonal(n);
	/** @type {i32[]} */
	const values = [ORIGIN.x, CORNER.y, point.x];
	/** @type {(i32 | undefined)[]} */
	const gaps = [1, undefined, 2];
	return summed(values, gaps);
}

/** @typedef {Point[]} Points */

/**
 * @param {Points} points points, a list no record is
 * @param {{ [key: string]: i32 }} index an index signature, no record
 * @param {{ apply: (value: i32) => i32, table: Map<string, i32> }} hooks a function among its fields
 * @param {(string) | (i32)} either one of two types, no one in parentheses
 * @returns {i32} nothing reaches it
 */
function unread(points, index, hooks, either) {
	/** @type {i32[]} */
	const holes = [1, , 2];
	return points.length + holes.length;
}

module.exports = { frozen, records };
