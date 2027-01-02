/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The allocator compiled programs use, written in ironclad's subset so the
 * compiler builds it and Node.js runs it alike. Blocks come from size-class
 * free lists, else from a bump pointer; each keeps an 8-byte header. Those past
 * 64 KiB are cut to size, and merge with their free neighbors when given back.
 */

/** @import { i32 } from "./ironclad.d.ts" */

const { growMemory, load32, memoryPages, store32, trap } = require("./memory");

// The heap's first bytes: the bump pointer, the live count, 76 free lists and
// the huge blocks' own, where the memory was never used, at 344 the one-unit
// strings of `strings.js`, then the chunk `allocateInRegion` bumps through.
const BUMP = 0;
const LIVE = 4;
const FREE_LISTS = 8;
const HUGE_LIST = 312;
const UNTOUCHED = 316;
const REGION = 348;
// Where the state of `dynamic/cells.js` starts, up to the heap.
const DYNAMIC_STATE = 352;
const HEAP_START = 656;
// A block's header: its size class, or for a region's block the chunk
// holding it; then whether it is allocated, the low bit. A region's and a huge
// block keep their size above that bit, and a free huge one the next after it.
const HEADER = 8;
const ALLOCATED = 1;
// No size has the two bits above it, which `markBlock` sets: a large block's is
// a multiple of 8, doubled.
// A region's chunk: its live count and bump pointer, then its blocks.
const CHUNK_SIZE = 65536;
const CHUNK_HEADER = 8;
// The largest block a region holds; a larger one comes from `allocate`.
const REGION_LIMIT = 1024;
// Sizes up to 1024 bytes in 16-byte steps, then two steps a power of two, up
// to 64 KiB; past it a block is huge, the class after the last.
const SMALL_LIMIT = 1024;
const SMALL_CLASSES = 64;
const CLASS_LIMIT = 65536;
const HUGE = 76;
const LARGEST = 1073741824;
const PAGE = 65536;
// What stays free past the last block, so a vector read at any byte of one is in the memory.
const VECTOR = 16;

/**
 * @param {i32} size bytes asked for, from 1 to `CLASS_LIMIT`
 * @returns {i32} its size class
 */
function sizeClass(size) {
	if (size <= SMALL_LIMIT) return ((size + 15) >> 4) - 1;
	let bits = 11;
	while (1 << bits < size) bits++;
	const step = size > 3 << (bits - 2) ? 1 : 0;
	return SMALL_CLASSES + (bits - 11) * 2 + step;
}

/**
 * @param {i32} index a size class
 * @returns {i32} how many bytes its blocks hold, the header left out
 */
function classSize(index) {
	if (index < SMALL_CLASSES) return (index + 1) << 4;
	const step = index - SMALL_CLASSES;
	const bits = 11 + (step >> 1);
	return (step & 1) === 0 ? 3 << (bits - 2) : 1 << bits;
}

/**
 * Moves the bump pointer past a new block, growing the memory where it must.
 * @param {i32} block where the block starts
 * @param {i32} bytes how many it holds, its header left out
 * @returns {boolean} whether the memory has room for it
 */
function bumpPast(block, bytes) {
	const end = block + HEADER + bytes;
	// An `end` past 2^31 wraps below `block`: no memory is that large.
	if (end < block) return false;
	const pages = memoryPages();
	const available = pages * PAGE;
	if (end + VECTOR > available) {
		const needed = (end + VECTOR - available + PAGE - 1) >> 16;
		// An engine takes long for each growth, however small: an eighth at once
		// makes them few, and only what is needed when there is no more.
		const more = pages >> 3;
		if ((more <= needed || growMemory(more) < 0) && growMemory(needed) < 0) {
			return false;
		}
	}
	store32(BUMP, end);
	if (end > load32(UNTOUCHED)) store32(UNTOUCHED, end);
	return true;
}

/**
 * @param {i32} block a huge block
 * @returns {i32} how many bytes it holds
 */
function hugeSize(block) {
	return load32(block + 4) >>> 1;
}

/**
 * The free huge block that fits best, cut to size, else one at the bump pointer.
 * @param {i32} size how many bytes are needed, past `CLASS_LIMIT`
 * @returns {i32} the block, `0` when memory runs out
 */
function takeHuge(size) {
	const bytes = (size + 15) & -16;
	let from = 0;
	let least = 0;
	let before = HUGE_LIST;
	let block = load32(HUGE_LIST);
	while (block !== 0) {
		const held = hugeSize(block);
		if (held >= bytes && (least === 0 || held < least)) {
			from = before;
			least = held;
		}
		before = block + HEADER;
		block = load32(before);
	}
	if (least === 0) {
		block = load32(BUMP);
		if (!bumpPast(block, bytes)) return 0;
		store32(block, HUGE);
		store32(block + 4, bytes << 1);
		return block;
	}
	block = load32(from);
	const rest = least - bytes - HEADER;
	if (rest < CLASS_LIMIT) {
		store32(from, load32(block + HEADER));
		return block;
	}
	// What is left stays free, in the block's place in the list.
	const left = block + HEADER + bytes;
	store32(left, HUGE);
	store32(left + 4, rest << 1);
	store32(left + HEADER, load32(block + HEADER));
	store32(from, left);
	store32(block + 4, bytes << 1);
	return block;
}

/**
 * Puts a huge block back in its list, which goes up by address, merged with
 * the free ones beside it; one ending at the bump pointer moves that back.
 * @param {i32} block the block
 * @returns {void}
 */
function giveHuge(block) {
	let previous = 0;
	let before = HUGE_LIST;
	let next = load32(HUGE_LIST);
	let beforePrevious = HUGE_LIST;
	while (next !== 0 && next < block) {
		beforePrevious = before;
		previous = next;
		before = next + HEADER;
		next = load32(before);
	}
	let bytes = load32(block + 4) >>> 1;
	if (next !== 0 && block + HEADER + bytes === next) {
		bytes += HEADER + hugeSize(next);
		next = load32(next + HEADER);
	}
	let start = block;
	let from = before;
	if (previous !== 0 && previous + HEADER + hugeSize(previous) === block) {
		bytes += HEADER + hugeSize(previous);
		start = previous;
		from = beforePrevious;
	}
	if (start + HEADER + bytes === load32(BUMP)) {
		store32(BUMP, start);
		store32(from, next);
		return;
	}
	store32(start + 4, bytes << 1);
	store32(start + HEADER, next);
	store32(from, start);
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
	if (size > CLASS_LIMIT) {
		const huge = takeHuge(size);
		if (huge === 0) return 0;
		store32(huge + 4, load32(huge + 4) | ALLOCATED);
		store32(LIVE, load32(LIVE) + 1);
		return huge + HEADER;
	}
	const index = sizeClass(size);
	const list = FREE_LISTS + (index << 2);
	let block = load32(list);
	if (block !== 0) {
		store32(list, load32(block + HEADER));
	} else {
		block = load32(BUMP);
		if (!bumpPast(block, classSize(index))) return 0;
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
	const word = load32(block + 4);
	if ((word & ALLOCATED) === 0) trap();
	store32(block + 4, word - ALLOCATED);
	store32(LIVE, load32(LIVE) - 1);
	const owner = load32(block);
	if (owner >= HUGE) {
		if (owner === HUGE) giveHuge(block);
		else releaseFromChunk(owner);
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
	if (owner >= HUGE) return hugeSize(address - HEADER);
	return classSize(owner);
}

/**
 * Marks a block until it is given back: one that takes its place has no mark.
 * @param {i32} address what `allocate` returned, no more than `CLASS_LIMIT` bytes
 * @param {i32} mark the bit to mark it with, 2 or 4
 * @returns {void}
 */
function markBlock(address, mark) {
	const word = address - HEADER + 4;
	store32(word, load32(word) | mark);
}

/**
 * @param {i32} address where a block `markBlock` marked was
 * @param {i32} mark the mark it has
 * @returns {boolean} whether that one is still there
 */
function isMarked(address, mark) {
	const word = load32(address - HEADER + 4);
	return (word & (ALLOCATED | mark)) === (ALLOCATED | mark);
}

/**
 * @returns {i32} how many blocks are allocated and not yet released
 */
function liveBlocks() {
	return load32(LIVE);
}

module.exports = {
	DYNAMIC_STATE,
	HEAP_START,
	UNTOUCHED,
	allocate,
	allocateInRegion,
	allocatePermanent,
	blockSize,
	isMarked,
	liveBlocks,
	markBlock,
	release
};
