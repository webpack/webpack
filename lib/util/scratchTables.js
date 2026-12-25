/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// A build prints many small sources, and a typed array lies outside the heap
// until a collection finds it dead. One buffer, taken from front to back and
// used again by the next print, leaves none behind.

const FIRST_SIZE = 64 * 1024;
// What more than this would take is made anew and freed: a large source must
// not leave its size behind.
const MOST_SIZE = 2 * 1024 * 1024;

let shared = new ArrayBuffer(0);
let open = false;
// What the running print asked for, which the next one's buffer holds.
let wanted = 0;

// The room left: the shared buffer's, and what tables given back or trimmed
// free, by index the buffer, where the room starts and where it ends.
/** @type {ArrayBuffer[]} */
const buffers = [];
/** @type {number[]} */
const starts = [];
/** @type {number[]} */
const ends = [];

/** @type {ArrayBuffer} */
let taken = shared;

/**
 * Lets tables share memory until `closeScratch`, for work done in one go.
 * @returns {boolean} whether this opened it, which `closeScratch` takes
 */
const openScratch = () => {
	if (open) return false;
	if (wanted > shared.byteLength && shared.byteLength < MOST_SIZE) {
		let size = FIRST_SIZE;
		while (size < wanted && size < MOST_SIZE) size *= 2;
		shared = new ArrayBuffer(size);
	}
	open = true;
	wanted = 0;
	buffers.push(shared);
	starts.push(0);
	ends.push(shared.byteLength);
	return true;
};

/**
 * Takes back every table made since `openScratch`, none of which may be read after.
 * @param {boolean=} opened what `openScratch` returned
 * @returns {void}
 */
const closeScratch = (opened = true) => {
	if (!opened) return;
	open = false;
	taken = shared;
	buffers.length = 0;
	starts.length = 0;
	ends.length = 0;
};

/**
 * Finds room in `taken`, the least that is enough.
 * @param {number} bytes how many bytes
 * @returns {number} where they start in it, -1 where a table is made anew
 */
const take = (bytes) => {
	if (!open) return -1;
	const size = (bytes + 7) & ~7;
	wanted += size;
	let found = -1;
	let least = Infinity;
	for (let i = 0; i < buffers.length; i++) {
		const room = ends[i] - starts[i];
		if (room >= size && room < least) {
			found = i;
			least = room;
		}
	}
	if (found === -1) return -1;
	taken = buffers[found];
	const from = starts[found];
	starts[found] = from + size;
	return from;
};

/**
 * @param {number} length how many entries
 * @returns {Uint8Array<ArrayBuffer>} a table of zeros
 */
const scratchBytes = (length) => {
	const from = take(length);
	return from === -1
		? new Uint8Array(length)
		: new Uint8Array(taken, from, length).fill(0);
};

/**
 * @param {number} length how many entries
 * @returns {Int32Array<ArrayBuffer>} a table holding anything, for one written before it is read
 */
const scratchInts = (length) => {
	const from = take(length * 4);
	return from === -1
		? new Int32Array(length)
		: new Int32Array(taken, from, length);
};

/**
 * @param {number} length how many entries
 * @returns {Float64Array<ArrayBuffer>} a table holding anything, for one written before it is read
 */
const scratchFloats = (length) => {
	const from = take(length * 8);
	return from === -1
		? new Float64Array(length)
		: new Float64Array(taken, from, length);
};

/**
 * Leaves the room of a table to the next ones, for one nothing reads again.
 * @param {Uint8Array<ArrayBuffer> | Int32Array<ArrayBuffer>} table a table made since `openScratch`
 * @param {number=} from the first of its bytes left
 * @returns {void}
 */
const giveScratch = (table, from = 0) => {
	const start = table.byteOffset + ((from + 7) & ~7);
	const end = table.byteOffset + table.byteLength;
	if (!open || end - start < 64) return;
	buffers.push(table.buffer);
	starts.push(start);
	ends.push(end);
};

/**
 * @template {Uint8Array<ArrayBuffer> | Int32Array<ArrayBuffer>} T
 * @param {T} table a table
 * @param {number} length how many of its entries to keep
 * @returns {T} those, the room of the rest left to the next tables
 */
const trimScratch = (table, length) => {
	if (!open) return /** @type {T} */ (table.slice(0, length));
	giveScratch(table, length * table.BYTES_PER_ELEMENT);
	return /** @type {T} */ (table.subarray(0, length));
};

module.exports.closeScratch = closeScratch;
module.exports.giveScratch = giveScratch;
module.exports.openScratch = openScratch;
module.exports.scratchBytes = scratchBytes;
module.exports.scratchFloats = scratchFloats;
module.exports.scratchInts = scratchInts;
module.exports.trimScratch = trimScratch;
