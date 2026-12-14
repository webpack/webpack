/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The allocator compiled programs use, written in ironclad's subset so the
 * compiler builds it and Node.js runs it alike. Blocks come from size-class
 * free lists, else from a bump pointer; each keeps an 8-byte header.
 */

/** @import { i32 } from "./numbers.d.ts" */

const { growMemory, load32, memoryPages, store32, trap } = require("./memory");

// The heap's first bytes: the bump pointer, the live count, 84 free lists,
// then at 344 the word `strings.js` keeps its one-unit strings in.
const BUMP = 0;
const LIVE = 4;
const FREE_LISTS = 8;
const HEAP_START = 352;
// A block's header: its size class, then whether it is allocated.
const HEADER = 8;
const ALLOCATED = 1;
// Sizes up to 1024 bytes in 16-byte steps, then powers of two up to 1 GiB.
const SMALL_LIMIT = 1024;
const SMALL_CLASSES = 64;
const LARGEST = 1073741824;
const PAGE = 65536;

/**
 * @param {i32} size bytes asked for, from 1 to `LARGEST`
 * @returns {i32} its size class
 */
function sizeClass(size) {
	if (size <= SMALL_LIMIT) return ((size + 15) >> 4) - 1;
	let bits = 11;
	while (1 << bits < size) bits++;
	return SMALL_CLASSES + bits - 11;
}

/**
 * @param {i32} index a size class
 * @returns {i32} how many bytes its blocks hold, the header left out
 */
function classSize(index) {
	if (index < SMALL_CLASSES) return (index + 1) << 4;
	return 1 << (index - SMALL_CLASSES + 11);
}

/**
 * @param {i32} size how many bytes are needed
 * @returns {i32} the address of a block holding them, `0` when memory runs out
 */
function allocate(size) {
	if (size < 1 || size > LARGEST) return 0;
	if (load32(BUMP) === 0) store32(BUMP, HEAP_START);
	const index = sizeClass(size);
	const list = FREE_LISTS + (index << 2);
	let block = load32(list);
	if (block !== 0) {
		store32(list, load32(block + HEADER));
	} else {
		block = load32(BUMP);
		const end = block + HEADER + classSize(index);
		// An `end` past 2^31 wraps below `block`: no memory is that large.
		if (end < block) return 0;
		const available = memoryPages() * PAGE;
		if (end > available && growMemory((end - available + PAGE - 1) >> 16) < 0) {
			return 0;
		}
		store32(BUMP, end);
		store32(block, index);
	}
	store32(block + 4, ALLOCATED);
	store32(LIVE, load32(LIVE) + 1);
	return block + HEADER;
}

/**
 * A block never given back, as a Rust `static`: left out of `liveBlocks`.
 * @param {i32} size how many bytes are needed
 * @returns {i32} the address of a block holding them, `0` when memory runs out
 */
function allocatePermanent(size) {
	const address = allocate(size);
	if (address !== 0) store32(LIVE, load32(LIVE) - 1);
	return address;
}

/**
 * Gives a block back; giving one back twice stops the program.
 * @param {i32} address what `allocate` returned, or `0` for nothing
 * @returns {void}
 */
function release(address) {
	if (address === 0) return;
	const block = address - HEADER;
	if (load32(block + 4) !== ALLOCATED) trap();
	store32(block + 4, 0);
	const list = FREE_LISTS + (load32(block) << 2);
	store32(address, load32(list));
	store32(list, block);
	store32(LIVE, load32(LIVE) - 1);
}

/**
 * @param {i32} address what `allocate` returned
 * @returns {i32} how many bytes the block holds: at least what was asked, as
 * its size class rounds up
 */
function blockSize(address) {
	return classSize(load32(address - HEADER));
}

/**
 * @returns {i32} how many blocks are allocated and not yet released
 */
function liveBlocks() {
	return load32(LIVE);
}

module.exports = {
	HEAP_START,
	allocate,
	allocatePermanent,
	blockSize,
	liveBlocks,
	release
};
