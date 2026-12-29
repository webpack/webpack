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
// at 344 the word `strings.js` keeps its one-unit strings in, then the
// region's chunk that `allocateInRegion` bumps through.
const BUMP = 0;
const LIVE = 4;
const FREE_LISTS = 8;
const REGION = 348;
const HEAP_START = 352;
// A block's header: its size class, or for a region's block the chunk
// holding it; then whether it is allocated, the low bit.
const HEADER = 8;
const ALLOCATED = 1;
// A region's chunk: its live count and bump pointer, then its blocks.
const CHUNK_SIZE = 65536;
const CHUNK_HEADER = 8;
// The largest block a region holds; a larger one comes from `allocate`.
const REGION_LIMIT = 1024;
// Sizes up to 1024 bytes in 16-byte steps, then powers of two up to 1 GiB.
const SMALL_LIMIT = 1024;
const SMALL_CLASSES = 64;
const LARGEST = 1073741824;
const PAGE = 65536;
// What stays free past the last block, so a vector read at any byte of one is in the memory.
const VECTOR = 16;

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
 * A small block given back before is reused at once, kept apart from the rest
 * as most calls end there.
 * @param {i32} size how many bytes are needed
 * @returns {i32} the address of a block holding them, `0` when memory runs out
 */
function allocate(size) {
	if ((size - 1) >>> 0 < SMALL_LIMIT) {
		const list = FREE_LISTS + (((size - 1) >> 4) << 2);
		const block = load32(list);
		if (block !== 0) {
			store32(list, load32(block + HEADER));
			store32(block + 4, ALLOCATED);
			store32(LIVE, load32(LIVE) + 1);
			return block + HEADER;
		}
	}
	return allocateAny(size);
}

/**
 * `allocate` of any size, from a free list or the bump pointer.
 * @param {i32} size how many bytes are needed
 * @returns {i32} the address of a block holding them, `0` when memory runs out
 */
function allocateAny(size) {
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
		if (
			end + VECTOR > available &&
			growMemory((end + VECTOR - available + PAGE - 1) >> 16) < 0
		) {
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
 * A block bump-allocated in a chunk, as an arena gives one, and released as
 * any block: its chunk goes back to the heap once none of its blocks is live.
 * @param {i32} size how many bytes are needed
 * @returns {i32} the address of a block holding them, `0` when memory runs out
 */
function allocateInRegion(size) {
	if (size < 1 || size > REGION_LIMIT) return allocate(size);
	const bytes = (HEADER + size + 7) & -8;
	let chunk = load32(REGION);
	if (chunk !== 0 && load32(chunk + 4) + bytes > chunk + CHUNK_SIZE) {
		if (load32(chunk) === 0) {
			store32(chunk + 4, chunk + CHUNK_HEADER);
		} else {
			// its last release gives it back, as it is no longer the current one
			chunk = 0;
		}
	}
	if (chunk === 0) {
		chunk = allocatePermanent(CHUNK_SIZE);
		if (chunk === 0) return 0;
		store32(chunk, 0);
		store32(chunk + 4, chunk + CHUNK_HEADER);
		store32(REGION, chunk);
	}
	const block = load32(chunk + 4);
	store32(chunk + 4, block + bytes);
	store32(chunk, load32(chunk) + 1);
	store32(block, chunk);
	store32(block + 4, ((bytes - HEADER) << 1) | ALLOCATED);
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
 * Counts a region's block out of its chunk, kept apart so that `release`
 * stays small enough to inline: an emptied chunk goes back to the heap.
 * @param {i32} chunk the chunk that held the block
 * @returns {void}
 */
function releaseFromChunk(chunk) {
	const live = load32(chunk) - 1;
	store32(chunk, live);
	if (live !== 0) return;
	if (chunk === load32(REGION)) {
		store32(chunk + 4, chunk + CHUNK_HEADER);
	} else {
		store32(LIVE, load32(LIVE) + 1);
		release(chunk);
	}
}

/**
 * Gives a block back; giving one back twice stops the program.
 * @param {i32} address what `allocate` returned, or `0` for nothing
 * @returns {void}
 */
function release(address) {
	if (address === 0) return;
	const block = address - HEADER;
	if ((load32(block + 4) & ALLOCATED) === 0) trap();
	store32(block + 4, 0);
	store32(LIVE, load32(LIVE) - 1);
	const owner = load32(block);
	if (owner >= HEAP_START) {
		releaseFromChunk(owner);
		return;
	}
	const list = FREE_LISTS + (owner << 2);
	store32(address, load32(list));
	store32(list, block);
}

/**
 * @param {i32} address what `allocate` returned
 * @returns {i32} how many bytes the block holds: at least what was asked, as
 * its size class rounds up
 */
function blockSize(address) {
	const owner = load32(address - HEADER);
	if (owner >= HEAP_START) return load32(address - HEADER + 4) >> 1;
	return classSize(owner);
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
	allocateInRegion,
	allocatePermanent,
	blockSize,
	liveBlocks,
	release
};
