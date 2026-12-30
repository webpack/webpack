/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Linear memory for code in ironclad's subset. On Node.js these functions work
 * on a `WebAssembly.Memory`; the compiler turns each call into the one
 * WebAssembly instruction it stands for, so both run the same program.
 */

/** @import { f64, i32, i64 } from "./ironclad.d.ts" */

// Pages of 64 KiB; the most an `i32` address reaches, as the compiler's memory.
const MAXIMUM_PAGES = 32767;

const memory = new WebAssembly.Memory({ initial: 1, maximum: MAXIMUM_PAGES });
let view = new DataView(memory.buffer);

/**
 * @param {i32} address where to read
 * @returns {i32} the byte there, unsigned
 */
const load8 = (address) => view.getUint8(address);

/**
 * @param {i32} address where to read, a multiple of 2 for speed
 * @returns {i32} the 16-bit unit there, unsigned, little-endian
 */
const load16 = (address) => view.getUint16(address, true);

/**
 * @param {i32} address where to read, a multiple of 4 for speed
 * @returns {i32} the 32-bit integer there, little-endian
 */
const load32 = (address) => view.getInt32(address, true);

/**
 * @param {i32} address where to write
 * @param {i32} value the byte to write, its low 8 bits
 * @returns {void}
 */
const store8 = (address, value) => view.setUint8(address, value);

/**
 * @param {i32} address where to write, a multiple of 2 for speed
 * @param {i32} value the 16-bit unit to write, its low 16 bits, little-endian
 * @returns {void}
 */
const store16 = (address, value) => view.setUint16(address, value, true);

/**
 * @param {i32} address where to write, a multiple of 4 for speed
 * @param {i32} value the 32-bit integer to write, little-endian
 * @returns {void}
 */
const store32 = (address, value) => view.setInt32(address, value, true);

/**
 * @param {i32} address where the bytes start
 * @param {i32} count how many bytes to look at
 * @param {i32} unit the byte looked for
 * @returns {i32} its offset from `address`, `-1` when absent
 */
const find8 = (address, count, unit) =>
	new Uint8Array(memory.buffer, address, count).indexOf(unit);

/**
 * @param {i32} address where the 16-bit units start
 * @param {i32} count how many units to look at
 * @param {i32} unit the unit looked for
 * @returns {i32} its index from `address`, `-1` when absent
 */
const find16 = (address, count, unit) => {
	for (let i = 0; i < count; i++) {
		if (load16(address + i * 2) === unit) return i;
	}
	return -1;
};

/**
 * @param {i32} address where a byte is
 * @returns {i32} it, `0` past the memory
 */
const byteOrZero = (address) =>
	address < memory.buffer.byteLength ? load8(address) : 0;

/**
 * @param {i32} address where the bytes start, one more than `count` of them
 * @param {i32} count how many places to look at
 * @param {i32} first the byte looked for
 * @param {i32} second the byte after it
 * @returns {i32} the offset of the two from `address`, `-1` when absent
 */
const findPair8 = (address, count, first, second) => {
	for (let i = 0; i < count; i++) {
		if (load8(address + i) === first && load8(address + i + 1) === second) {
			return i;
		}
	}
	return -1;
};

/**
 * @param {i32} address where the 16-bit units start, one more than `count` of them
 * @param {i32} count how many places to look at
 * @param {i32} first the unit looked for
 * @param {i32} second the unit after it
 * @returns {i32} the index of the two from `address`, `-1` when absent
 */
const findPair16 = (address, count, first, second) => {
	for (let i = 0; i < count; i++) {
		if (
			load16(address + i * 2) === first &&
			load16(address + i * 2 + 2) === second
		) {
			return i;
		}
	}
	return -1;
};

/**
 * @param {i32} first where 16 bytes start; past the memory's last, each is `0`
 * @param {i32} second where 16 others do
 * @returns {i32} a bit for each byte that differs, the first the lowest
 */
const differing16 = (first, second) => {
	let differing = 0;
	for (let i = 0; i < 16; i++) {
		if (byteOrZero(first + i) !== byteOrZero(second + i)) differing |= 1 << i;
	}
	return differing;
};

/**
 * @param {i32} to where 16 bytes go
 * @param {i32} from where they are
 * @returns {void}
 */
const copy16 = (to, from) => {
	new Uint8Array(memory.buffer).copyWithin(to, from, from + 16);
};

/**
 * Copies bytes, right even where the two ranges overlap: `memory.copy`.
 * @param {i32} to where they go
 * @param {i32} from where they are
 * @param {i32} count how many
 * @returns {void}
 */
const copyBytes = (to, from, count) => {
	new Uint8Array(memory.buffer).copyWithin(to, from, from + count);
};

/**
 * Sets bytes: `memory.fill`.
 * @param {i32} address where they start
 * @param {i32} value what each becomes, its low 8 bits
 * @param {i32} count how many
 * @returns {void}
 */
const fillBytes = (address, value, count) => {
	new Uint8Array(memory.buffer).fill(value, address, address + count);
};

/**
 * @returns {i32} how many 64 KiB pages the memory has
 */
const memoryPages = () => memory.buffer.byteLength >> 16;

/**
 * @param {i32} pages how many 64 KiB pages to add
 * @returns {i32} how many it had before, `-1` when it cannot grow
 */
const growMemory = (pages) => {
	try {
		const previous = memory.grow(pages);
		view = new DataView(memory.buffer);
		return previous;
	} catch (_err) {
		return -1;
	}
};

// Where `f64Bits` reads a number's bits on Node.js.
const scratch = new DataView(new ArrayBuffer(8));

/**
 * @param {f64} value a number
 * @returns {i64} its IEEE 754 bits, as WebAssembly's `i64.reinterpret_f64` gives them
 */
const f64Bits = (value) => {
	scratch.setFloat64(0, value);
	return scratch.getBigInt64(0);
};

/**
 * @param {i64} bits a number's IEEE 754 bits
 * @returns {f64} the number, as WebAssembly's `f64.reinterpret_i64` gives it
 */
const f64FromBits = (bits) => {
	scratch.setBigInt64(0, bits);
	return scratch.getFloat64(0);
};

/**
 * @param {i32} address where to read
 * @returns {i64} the 64-bit word there
 */
const load64 = (address) => view.getBigInt64(address, true);

/**
 * @param {i32} address where to write
 * @param {i64} value the 64-bit word
 * @returns {void}
 */
const store64 = (address, value) => {
	view.setBigInt64(address, value, true);
};

/**
 * @param {i32} address where to read, a multiple of 4 for speed
 * @returns {f64} the 32-bit float there
 */
const loadF32 = (address) => view.getFloat32(address, true);

/**
 * @param {i32} address where to write, a multiple of 4 for speed
 * @param {f64} value the number, rounded to a 32-bit float
 * @returns {void}
 */
const storeF32 = (address, value) => {
	view.setFloat32(address, value, true);
};

/**
 * @param {i64} value a word
 * @returns {i32} its low half, as WebAssembly's `i32.wrap_i64` gives it
 */
const low32 = (value) => Number(BigInt.asIntN(32, value));

/**
 * Calls a function of a dynamic program by its place in the table. Only
 * compiled code has that table, so on Node.js it stops the program.
 * @param {i32} _callee the function's cell, whose table index is loaded
 * @param {i64} _receiver what `this` is
 * @param {i64} _newTarget what `new.target` is
 * @param {i32} _count how many arguments there are
 * @param {i32} _args where they are
 * @returns {i64} what it returned
 */
const callFunction = (_callee, _receiver, _newTarget, _count, _args) => {
	throw new WebAssembly.RuntimeError("only compiled code calls the table");
};

/**
 * Throws a dynamic value, caught by a dynamic program's `try`.
 * @param {i64} _value the value
 * @returns {void}
 */
const throwValue = (_value) => {
	throw new WebAssembly.RuntimeError("only compiled code throws a value");
};

/**
 * Stops the program, as WebAssembly's `unreachable` does.
 * @returns {void}
 */
const trap = () => {
	throw new WebAssembly.RuntimeError("unreachable");
};

module.exports = {
	MAXIMUM_PAGES,
	callFunction,
	copy16,
	copyBytes,
	differing16,
	f64Bits,
	f64FromBits,
	fillBytes,
	find16,
	find8,
	findPair16,
	findPair8,
	growMemory,
	load16,
	load32,
	load64,
	load8,
	loadF32,
	low32,
	memoryPages,
	store16,
	store32,
	store64,
	store8,
	storeF32,
	throwValue,
	trap
};
