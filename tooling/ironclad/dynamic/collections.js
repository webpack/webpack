/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What `Map`, `Set` and the weak collections hold: a hash table whose entries
 * stay in the order they were added. A removed entry leaves a hole until the
 * table grows; a cursor finds its place again by the number of the last entry
 * it saw, so entries may come and go while one runs.
 */

/** @import { i32, i64 } from "../ironclad.d.ts" */

const { release } = require("../heap");
const {
	copyBytes,
	load32,
	load64,
	low32,
	store32,
	store64
} = require("../memory");
const {
	COLLECTION_CAPACITY,
	COLLECTION_ENTRIES,
	COLLECTION_FIRST,
	COLLECTION_IS_WEAK,
	COLLECTION_LIVE,
	COLLECTION_ORDER,
	COLLECTION_SIZE,
	COLLECTION_USED,
	HELD_KEY,
	HELD_NEXT,
	HELD_ORDER,
	HELD_SIZE,
	HELD_VALUE,
	KIND_COLLECTION,
	SCOPE_SLOTS,
	TAG_BIGINT,
	TAG_INTERNAL,
	addFlags,
	flagsOf,
	fromBoolean,
	fromInt,
	fromNumber,
	hashKey,
	holeValue,
	intern,
	isNumber,
	isString,
	linkBuckets,
	newBlock,
	newCell,
	newScope,
	numberOf,
	pack,
	tagOf,
	touch,
	undefinedValue
} = require("./cells");
const { fail, protect, unprotect } = require("./objects");
const { strictEquals } = require("./operators");

const FIRST_CAPACITY = 4;
// As many as V8 lets one have, and the flag of what a `Set` holds, for the error.
const MOST_HELD = 16777216;
const COLLECTION_IS_SET = 2;
const FAIL_COLLECTION_SIZE = 46;

// A cursor, a scope: its collection, the index after the last entry it saw,
// that one's number, then its key and value.
const CURSOR_COLLECTION = SCOPE_SLOTS;
const CURSOR_INDEX = SCOPE_SLOTS + 8;
const CURSOR_ORDER = SCOPE_SLOTS + 16;
const CURSOR_KEY = SCOPE_SLOTS + 24;
const CURSOR_VALUE = SCOPE_SLOTS + 32;

/**
 * @param {boolean} isWeak whether it keeps none of its keys alive, nor what only those do
 * @returns {i64} an empty collection, a value of the runtime's own
 */
function newCollection(isWeak) {
	const cell = newCell(KIND_COLLECTION, COLLECTION_SIZE);
	if (isWeak) addFlags(cell, COLLECTION_IS_WEAK);
	store32(
		cell + COLLECTION_ENTRIES,
		newBlock(FIRST_CAPACITY * (HELD_SIZE + 4))
	);
	store32(cell + COLLECTION_CAPACITY, FIRST_CAPACITY);
	linkBuckets(cell);
	return pack(TAG_INTERNAL, cell);
}

/**
 * @param {i64} collection a new collection, which a `Set` holds
 * @returns {void}
 */
function markSet(collection) {
	addFlags(low32(collection), COLLECTION_IS_SET);
}

/**
 * @param {i64} value any value
 * @returns {i64} the key it is: the same bits for two values `SameValueZero` calls the same, but for two of BigInt
 */
function keyOf(value) {
	if (isNumber(value)) return fromNumber(numberOf(value) + 0);
	return isString(value) ? intern(value) : value;
}

/**
 * @param {i32} cell a collection
 * @param {i64} key a key of `keyOf`
 * @returns {i32} the index of its entry, `-1` for none
 */
function findHeld(cell, key) {
	const entries = load32(cell + COLLECTION_ENTRIES);
	const capacity = load32(cell + COLLECTION_CAPACITY);
	let index = load32(
		entries + capacity * HELD_SIZE + (hashKey(key) & (capacity - 1)) * 4
	);
	if (tagOf(key) === TAG_BIGINT) {
		const top = protect(pack(TAG_INTERNAL, cell));
		protect(key);
		while (
			index !== -1 &&
			!strictEquals(load64(entries + index * HELD_SIZE + HELD_KEY), key)
		) {
			index = load32(entries + index * HELD_SIZE + HELD_NEXT);
		}
		unprotect(top);
		return index;
	}
	while (index !== -1) {
		const entry = entries + index * HELD_SIZE;
		if (load64(entry + HELD_KEY) === key) return index;
		index = load32(entry + HELD_NEXT);
	}
	return -1;
}

/**
 * @param {i64} collection a collection
 * @param {i64} value a key
 * @returns {i64} what it holds for it, the hole for none
 */
function getHeld(collection, value) {
	const cell = low32(collection);
	const index = findHeld(cell, keyOf(value));
	if (index === -1) return holeValue();
	return load64(
		load32(cell + COLLECTION_ENTRIES) + index * HELD_SIZE + HELD_VALUE
	);
}

/**
 * @param {i64} collection a collection
 * @param {i64} value a key
 * @returns {boolean} whether it has it
 */
function hasHeld(collection, value) {
	return findHeld(low32(collection), keyOf(value)) !== -1;
}

/**
 * Makes room for an entry, without those that were removed.
 * @param {i32} cell a collection whose block is full
 * @returns {void}
 */
function growCollection(cell) {
	const old = load32(cell + COLLECTION_ENTRIES);
	const used = load32(cell + COLLECTION_USED);
	const live = load32(cell + COLLECTION_LIVE);
	if (live >= MOST_HELD) {
		const isSet = (flagsOf(cell) & COLLECTION_IS_SET) !== 0;
		fail(FAIL_COLLECTION_SIZE, fromBoolean(isSet), undefinedValue());
	}
	let capacity = load32(cell + COLLECTION_CAPACITY);
	if (live > capacity >> 1) capacity *= 2;
	const entries = newBlock(capacity * (HELD_SIZE + 4));
	let kept = 0;
	for (let i = load32(cell + COLLECTION_FIRST); i < used; i++) {
		const entry = old + i * HELD_SIZE;
		if (load64(entry) === holeValue()) continue;
		copyBytes(entries + kept * HELD_SIZE, entry, HELD_SIZE);
		kept++;
	}
	release(old);
	store32(cell + COLLECTION_ENTRIES, entries);
	store32(cell + COLLECTION_CAPACITY, capacity);
	store32(cell + COLLECTION_USED, kept);
	store32(cell + COLLECTION_FIRST, 0);
	linkBuckets(cell);
}

/**
 * @param {i64} collection a collection
 * @param {i64} value a key
 * @param {i64} held what it holds for it from now on
 * @returns {void}
 */
function setHeld(collection, value, held) {
	const cell = low32(collection);
	const key = keyOf(value);
	const known = findHeld(cell, key);
	touch(cell);
	if (known !== -1) {
		store64(
			load32(cell + COLLECTION_ENTRIES) + known * HELD_SIZE + HELD_VALUE,
			held
		);
		return;
	}
	if (load32(cell + COLLECTION_USED) === load32(cell + COLLECTION_CAPACITY)) {
		growCollection(cell);
	}
	const index = load32(cell + COLLECTION_USED);
	const entries = load32(cell + COLLECTION_ENTRIES);
	const capacity = load32(cell + COLLECTION_CAPACITY);
	const order = load32(cell + COLLECTION_ORDER) + 1;
	const entry = entries + index * HELD_SIZE;
	const bucket =
		entries + capacity * HELD_SIZE + (hashKey(key) & (capacity - 1)) * 4;
	store64(entry + HELD_KEY, key);
	store64(entry + HELD_VALUE, held);
	store32(entry + HELD_NEXT, load32(bucket));
	store32(entry + HELD_ORDER, order);
	store32(bucket, index);
	store32(cell + COLLECTION_ORDER, order);
	store32(cell + COLLECTION_USED, index + 1);
	store32(cell + COLLECTION_LIVE, load32(cell + COLLECTION_LIVE) + 1);
}

/**
 * @param {i64} collection a collection
 * @param {i64} value a key
 * @returns {boolean} whether it had it, and no longer does
 */
function deleteHeld(collection, value) {
	const cell = low32(collection);
	const key = keyOf(value);
	const index = findHeld(cell, key);
	if (index === -1) return false;
	const entries = load32(cell + COLLECTION_ENTRIES);
	const capacity = load32(cell + COLLECTION_CAPACITY);
	const entry = entries + index * HELD_SIZE;
	let link =
		entries + capacity * HELD_SIZE + (hashKey(key) & (capacity - 1)) * 4;
	while (load32(link) !== index) {
		link = entries + load32(link) * HELD_SIZE + HELD_NEXT;
	}
	store32(link, load32(entry + HELD_NEXT));
	store64(entry + HELD_KEY, holeValue());
	store64(entry + HELD_VALUE, undefinedValue());
	store32(cell + COLLECTION_LIVE, load32(cell + COLLECTION_LIVE) - 1);
	// A queue removes at its front, which nothing should walk over again.
	const used = load32(cell + COLLECTION_USED);
	let first = load32(cell + COLLECTION_FIRST);
	while (first < used && load64(entries + first * HELD_SIZE) === holeValue()) {
		first++;
	}
	store32(cell + COLLECTION_FIRST, first);
	return true;
}

/**
 * @param {i64} collection a collection, empty from now on
 * @returns {void}
 */
function clearHeld(collection) {
	const cell = low32(collection);
	release(load32(cell + COLLECTION_ENTRIES));
	store32(
		cell + COLLECTION_ENTRIES,
		newBlock(FIRST_CAPACITY * (HELD_SIZE + 4))
	);
	store32(cell + COLLECTION_CAPACITY, FIRST_CAPACITY);
	store32(cell + COLLECTION_USED, 0);
	store32(cell + COLLECTION_LIVE, 0);
	store32(cell + COLLECTION_FIRST, 0);
	linkBuckets(cell);
}

/**
 * @param {i64} collection a collection
 * @returns {i32} how many keys it has
 */
function countHeld(collection) {
	return load32(low32(collection) + COLLECTION_LIVE);
}

/**
 * @param {i64} collection a collection
 * @returns {i64} what goes through its entries, those added meanwhile too
 */
function newCursor(collection) {
	const cursor = newScope(0, 5, undefinedValue());
	store64(cursor + CURSOR_COLLECTION, collection);
	store64(cursor + CURSOR_INDEX, fromInt(0));
	store64(cursor + CURSOR_ORDER, fromInt(0));
	return pack(TAG_INTERNAL, cursor);
}

/**
 * @param {i32} entries where a collection's entries are
 * @param {i32} used how many there are
 * @param {i32} last an entry's number
 * @returns {i32} the index of the first one added after it
 */
function indexAfter(entries, used, last) {
	let low = 0;
	let high = used;
	while (low < high) {
		const middle = (low + high) >> 1;
		// The numbers may wrap, so what counts is how far apart two are.
		const distance =
			(load32(entries + middle * HELD_SIZE + HELD_ORDER) - last) | 0;
		if (distance > 0) high = middle;
		else low = middle + 1;
	}
	return low;
}

/**
 * @param {i64} value a cursor
 * @returns {boolean} whether it is at a next entry now; once it is not, it never is again
 */
function moveCursor(value) {
	const cursor = low32(value);
	const collection = load64(cursor + CURSOR_COLLECTION);
	if (collection === undefinedValue()) return false;
	const cell = low32(collection);
	const entries = load32(cell + COLLECTION_ENTRIES);
	const used = load32(cell + COLLECTION_USED);
	const last = numberOf(load64(cursor + CURSOR_ORDER)) | 0;
	let index = numberOf(load64(cursor + CURSOR_INDEX)) | 0;
	if (
		index > used ||
		(index > 0 &&
			load32(entries + (index - 1) * HELD_SIZE + HELD_ORDER) !== last)
	) {
		index = indexAfter(entries, used, last);
	}
	const first = load32(cell + COLLECTION_FIRST);
	if (index < first) index = first;
	while (index < used && load64(entries + index * HELD_SIZE) === holeValue()) {
		index++;
	}
	if (index === used) {
		store64(cursor + CURSOR_COLLECTION, undefinedValue());
		store64(cursor + CURSOR_KEY, undefinedValue());
		store64(cursor + CURSOR_VALUE, undefinedValue());
		return false;
	}
	const entry = entries + index * HELD_SIZE;
	touch(cursor);
	store64(cursor + CURSOR_INDEX, fromInt(index + 1));
	store64(cursor + CURSOR_ORDER, fromInt(load32(entry + HELD_ORDER)));
	store64(cursor + CURSOR_KEY, load64(entry + HELD_KEY));
	store64(cursor + CURSOR_VALUE, load64(entry + HELD_VALUE));
	return true;
}

/**
 * @param {i64} cursor a cursor at an entry
 * @returns {i64} the entry's key
 */
function cursorKey(cursor) {
	return load64(low32(cursor) + CURSOR_KEY);
}

/**
 * @param {i64} cursor a cursor at an entry
 * @returns {i64} what the collection holds for the key
 */
function cursorValue(cursor) {
	return load64(low32(cursor) + CURSOR_VALUE);
}

module.exports = {
	clearHeld,
	countHeld,
	cursorKey,
	cursorValue,
	deleteHeld,
	getHeld,
	hasHeld,
	markSet,
	moveCursor,
	newCollection,
	newCursor,
	setHeld
};
