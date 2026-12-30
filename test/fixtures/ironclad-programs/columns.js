"use strict";

/** @import { i32, u8, u32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {Borrowed<Int32Array>} column numbers to add, borrowed
 * @returns {i32} their sum
 */
function sum(column) {
	let total = 0;
	for (let i = 0; i < column.length; i++) total += column[i];
	return total;
}

/**
 * @param {i32} count how many squares
 * @returns {i32} the sum of the first squares, built in a column
 */
function sumOfSquares(count) {
	/** @type {Mutable<Int32Array>} */
	const column = new Int32Array(count);
	for (let i = 0; i < count; i++) column[i] = i * i;
	return sum(column);
}

/**
 * @param {i32} seed where the bytes start
 * @param {i32} count how many bytes
 * @returns {u32} a checksum of a histogram of the bytes' low nibbles
 */
function histogram(seed, count) {
	/** @type {Mutable<Uint8Array>} */
	const bytes = new Uint8Array(count);
	for (let i = 0; i < count; i++) bytes[i] = (seed + i * 7) & 0xff;
	/** @type {Mutable<Uint32Array>} */
	const buckets = new Uint32Array(16);
	for (let i = 0; i < bytes.length; i++) buckets[bytes[i] & 15]++;
	/** @type {u32} */
	let checksum = 0;
	for (let i = 0; i < 16; i++) checksum = (checksum * 31 + buckets[i]) >>> 0;
	return checksum;
}

/**
 * @param {i32} count how many rows
 * @returns {i32} a running total, each row's array made and released in the loop
 */
function rows(count) {
	let total = 0;
	for (let row = 0; row < count; row++) {
		/** @type {Mutable<Uint8Array>} */
		const cells = new Uint8Array(row + 1);
		cells[row] = 200;
		cells[0] += 100;
		if (row === 2) continue;
		if (row === 6) break;
		total += cells[0] + cells[row] + cells.length;
	}
	return total;
}

/**
 * @param {i32} value a value to find
 * @returns {i32} where it is in a small table, `-1` when it is not
 */
function find(value) {
	/** @type {Mutable<Int32Array>} */
	const table = new Int32Array(8);
	for (let i = 0; i < table.length; i++) table[i] = i * 3 - 4;
	for (let i = 0; i < table.length; i++) {
		if (table[i] === value) return i;
	}
	return -1;
}

/**
 * @param {i32} index an index
 * @returns {i32} the element there, of a column of three
 */
function at(index) {
	/** @type {Mutable<Int32Array>} */
	const column = new Int32Array(3);
	column[1] = 5;
	return column[index]++ + ++column[1];
}

/**
 * @param {i32} kind which array
 * @returns {i32} the length of the array made for it
 */
function inSwitch(kind) {
	switch (kind) {
		case 1: {
			const small = new Uint8Array(4);
			return small.length;
		}
		case 2:
			break;
		default:
			return 0;
	}
	return 2;
}

/**
 * @param {u8} value a byte
 * @returns {u8} it, through an array of one
 */
function through(value) {
	/** @type {Mutable<Uint8Array>} */
	const one = new Uint8Array(1);
	one[0] = value;
	return one[0];
}

module.exports = {
	at,
	find,
	histogram,
	inSwitch,
	rows,
	sumOfSquares,
	through
};
