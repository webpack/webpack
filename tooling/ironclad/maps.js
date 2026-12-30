/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Insertion-ordered hash tables for compiled `Map` and `Set`, written in
 * ironclad's subset over linear memory. Entries sit in an array in the order
 * they were added; buckets chain them by hash. Releasing keys and values is the
 * compiler's, by their type.
 */

/** @import { i32 } from "./ironclad.d.ts" */

const { allocate, release } = require("./heap");
const { load32, store32, trap } = require("./memory");
const { stringEquals, stringHash } = require("./strings");

// The header's fields, by offset.
const SIZE = 0;
const USED = 4;
const CAPACITY = 8;
const ENTRY = 12;
const KIND = 16;
const BUCKETS = 20;
const ENTRIES = 24;
const HEADER = 28;
// An entry's fields: the next entry in its bucket (its index plus one), its
// hash, whether it is live, the key's two words, then the value.
const NEXT = 0;
const HASH = 4;
const LIVE = 8;
const LOW = 12;
const HIGH = 16;
const VALUE = 20;
// How keys compare: by their bits (numbers by value, objects by identity), or
// strings by their characters.
const BITS = 0;
const STRING = 1;
// The capacity of a table's first entries block.
const FIRST_CAPACITY = 4;

/**
 * @param {i32} slot bytes per value: 0 for a set, else 4 or 8
 * @param {i32} kind how keys compare, `BITS` or `STRING`
 * @returns {i32} a new, empty table
 */
function mapNew(slot, kind) {
	const map = allocate(HEADER);
	if (map === 0) trap();
	store32(map + SIZE, 0);
	store32(map + USED, 0);
	store32(map + CAPACITY, 0);
	store32(map + ENTRY, VALUE + slot);
	store32(map + KIND, kind);
	store32(map + BUCKETS, 0);
	store32(map + ENTRIES, 0);
	return map;
}

/**
 * @param {i32} map a table
 * @returns {i32} how many live entries it has
 */
function mapSize(map) {
	return load32(map + SIZE);
}

/**
 * @param {i32} map a table
 * @returns {i32} how many entries it has used, removed ones included
 */
function mapUsed(map) {
	return load32(map + USED);
}

/**
 * @param {i32} map a table
 * @param {i32} index an entry's position in insertion order, below `mapUsed`
 * @returns {i32} its address when it is live, else `0`
 */
function mapEntryAt(map, index) {
	const entry = load32(map + ENTRIES) + index * load32(map + ENTRY);
	return load32(entry + LIVE) === 1 ? entry : 0;
}

/**
 * @param {i32} kind how keys compare
 * @param {i32} low a key's first word
 * @param {i32} high its second word, `0` for a one-word key
 * @returns {i32} its hash
 */
function hashOf(kind, low, high) {
	if (kind === STRING) return stringHash(low);
	const mixed = Math.imul(low ^ Math.imul(high, -1640531535), -1640531535);
	return mixed ^ (mixed >> 15);
}

/**
 * @param {i32} map a table
 * @param {i32} low a key's first word
 * @param {i32} high its second word
 * @returns {i32} its hash, for `mapFindHashed` and then `mapAdd`
 */
function mapHash(map, low, high) {
	return hashOf(load32(map + KIND), low, high);
}

/**
 * @param {i32} map a table
 * @param {i32} low a key's first word
 * @param {i32} high its second word
 * @returns {i32} the live entry with that key, else `0`
 */
function mapFind(map, low, high) {
	if (load32(map + CAPACITY) === 0) return 0;
	return mapFindHashed(map, low, high, mapHash(map, low, high));
}

/**
 * @param {i32} map a table
 * @param {i32} low a key's first word
 * @param {i32} high its second word
 * @param {i32} hash its hash, as `mapHash` gives
 * @returns {i32} the live entry with that key, else `0`
 */
function mapFindHashed(map, low, high, hash) {
	const capacity = load32(map + CAPACITY);
	if (capacity === 0) return 0;
	const kind = load32(map + KIND);
	const entries = load32(map + ENTRIES);
	const size = load32(map + ENTRY);
	let next = load32(load32(map + BUCKETS) + (hash & (capacity - 1)) * 4);
	while (next !== 0) {
		const entry = entries + (next - 1) * size;
		if (
			load32(entry + LIVE) === 1 &&
			load32(entry + HASH) === hash &&
			(kind === STRING
				? stringEquals(load32(entry + LOW), low)
				: load32(entry + LOW) === low && load32(entry + HIGH) === high)
		) {
			return entry;
		}
		next = load32(entry + NEXT);
	}
	return 0;
}

/**
 * `mapFind` of a table keyed by strings.
 * @param {i32} map the table
 * @param {i32} text a string
 * @returns {i32} the live entry with that key, else `0`
 */
function mapFindText(map, text) {
	const capacity = load32(map + CAPACITY);
	if (capacity === 0) return 0;
	const hash = stringHash(text);
	const entries = load32(map + ENTRIES);
	const size = load32(map + ENTRY);
	let next = load32(load32(map + BUCKETS) + (hash & (capacity - 1)) * 4);
	while (next !== 0) {
		const entry = entries + (next - 1) * size;
		const key = load32(entry + LOW);
		// The same string first: a parser's names are mostly the table's own.
		if (
			load32(entry + LIVE) === 1 &&
			(key === text ||
				(load32(entry + HASH) === hash && stringEquals(key, text)))
		) {
			return entry;
		}
		next = load32(entry + NEXT);
	}
	return 0;
}

/**
 * Moves the live entries into blocks with room for twice as many, in order.
 * @param {i32} map a full table
 * @returns {void}
 */
function grow(map) {
	const live = load32(map + SIZE);
	// A power of two, so a hash's low bits pick the bucket.
	let capacity = FIRST_CAPACITY;
	while (capacity < live * 2) capacity *= 2;
	const size = load32(map + ENTRY);
	const entries = allocate(capacity * size);
	const buckets = allocate(capacity * 4);
	if (entries === 0 || buckets === 0) trap();
	for (let i = 0; i < capacity; i++) store32(buckets + i * 4, 0);
	const old = load32(map + ENTRIES);
	const used = load32(map + USED);
	let count = 0;
	for (let i = 0; i < used; i++) {
		const from = old + i * size;
		if (load32(from + LIVE) !== 1) continue;
		const to = entries + count * size;
		for (let offset = 0; offset < size; offset += 4) {
			store32(to + offset, load32(from + offset));
		}
		const bucket = buckets + (load32(to + HASH) & (capacity - 1)) * 4;
		store32(to + NEXT, load32(bucket));
		count++;
		store32(bucket, count);
	}
	if (old !== 0) {
		release(old);
		release(load32(map + BUCKETS));
	}
	store32(map + ENTRIES, entries);
	store32(map + BUCKETS, buckets);
	store32(map + CAPACITY, capacity);
	store32(map + USED, count);
}

/**
 * Adds an entry for a key the table does not have; the caller writes the value.
 * @param {i32} map a table
 * @param {i32} low the key's first word
 * @param {i32} high its second word
 * @param {i32} hash its hash, as `mapHash` gives
 * @returns {i32} the new entry's address
 */
function mapAdd(map, low, high, hash) {
	if (load32(map + USED) === load32(map + CAPACITY)) grow(map);
	const capacity = load32(map + CAPACITY);
	const used = load32(map + USED);
	const entry = load32(map + ENTRIES) + used * load32(map + ENTRY);
	const bucket = load32(map + BUCKETS) + (hash & (capacity - 1)) * 4;
	store32(entry + NEXT, load32(bucket));
	store32(entry + HASH, hash);
	store32(entry + LIVE, 1);
	store32(entry + LOW, low);
	store32(entry + HIGH, high);
	store32(bucket, used + 1);
	store32(map + USED, used + 1);
	store32(map + SIZE, load32(map + SIZE) + 1);
	return entry;
}

/**
 * Takes a key's entry out; the caller releases its key and value before the next add.
 * @param {i32} map a table
 * @param {i32} low the key's first word
 * @param {i32} high its second word
 * @returns {i32} the removed entry, else `0`
 */
function mapRemove(map, low, high) {
	const entry = mapFind(map, low, high);
	if (entry === 0) return 0;
	store32(entry + LIVE, 0);
	store32(map + SIZE, load32(map + SIZE) - 1);
	return entry;
}

/**
 * @param {i32} map a table
 * @param {i32} low a key's first word
 * @param {i32} high its second word
 * @returns {i32} the address of its value; a missing key stops the program
 */
function mapGet(map, low, high) {
	const entry = mapFind(map, low, high);
	if (entry === 0) trap();
	return entry + VALUE;
}

/**
 * Empties a table and frees its blocks; its keys and values are released before, by their type.
 * @param {i32} map a table
 * @returns {void}
 */
function mapClear(map) {
	// Its blocks go back too, as V8 gives a cleared `Map` a new small table.
	const entries = load32(map + ENTRIES);
	if (entries !== 0) {
		release(entries);
		release(load32(map + BUCKETS));
	}
	store32(map + SIZE, 0);
	store32(map + USED, 0);
	store32(map + CAPACITY, 0);
	store32(map + BUCKETS, 0);
	store32(map + ENTRIES, 0);
}

/**
 * Frees a table's blocks; its keys and values are released before, by their type.
 * @param {i32} map a table, or `0` for none
 * @returns {void}
 */
function mapFree(map) {
	if (map === 0) return;
	const entries = load32(map + ENTRIES);
	if (entries !== 0) {
		release(entries);
		release(load32(map + BUCKETS));
	}
	release(map);
}

module.exports = {
	BITS,
	LOW,
	STRING,
	VALUE,
	mapAdd,
	mapClear,
	mapEntryAt,
	mapFind,
	mapFindHashed,
	mapFindText,
	mapFree,
	mapGet,
	mapHash,
	mapNew,
	mapRemove,
	mapSize,
	mapUsed
};
