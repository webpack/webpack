/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Growable arrays for compiled programs, written in ironclad's subset over
 * linear memory: a header (length, capacity, slot size, data) and a data block
 * that doubles as it fills. Releasing the items is the compiler's, by their type.
 */

/** @import { i32 } from "./numbers.d.ts" */

const { allocate, release } = require("./heap");
const { load32, store32, trap } = require("./memory");

// The header's fields, by offset.
const LENGTH = 0;
const CAPACITY = 4;
const SLOT = 8;
const DATA = 12;
const HEADER = 16;
// The capacity of an array's first data block.
const FIRST_CAPACITY = 4;
// A bit of the capacity word: the array is a host's, lent for one call, and
// its drop does nothing, as `instantiate` writes it back and frees it after.
const LENT = 0x40000000;

/**
 * @param {i32} slot bytes per item, 4 or 8
 * @returns {i32} a new, empty array
 */
function arrayNew(slot) {
	const array = allocate(HEADER);
	if (array === 0) trap();
	store32(array + LENGTH, 0);
	store32(array + CAPACITY, 0);
	store32(array + SLOT, slot);
	store32(array + DATA, 0);
	return array;
}

/**
 * @param {i32} array an array
 * @returns {i32} how many items it has
 */
function arrayLength(array) {
	return load32(array + LENGTH);
}

/**
 * @param {i32} array an array
 * @param {i32} index a position
 * @returns {i32} the address of the item there; out of range stops the program
 */
function arraySlot(array, index) {
	if (index < 0 || index >= load32(array + LENGTH)) trap();
	return load32(array + DATA) + index * load32(array + SLOT);
}

/**
 * Makes the data block hold at least `needed` items, doubling it until it does.
 * @param {i32} array an array
 * @param {i32} needed how many items it must hold
 * @returns {void}
 */
function reserve(array, needed) {
	const word = load32(array + CAPACITY);
	const capacity = word & ~LENT;
	if (needed <= capacity) return;
	let grown = capacity === 0 ? FIRST_CAPACITY : capacity * 2;
	while (grown < needed) grown *= 2;
	const slot = load32(array + SLOT);
	const data = allocate(grown * slot);
	if (data === 0) trap();
	const old = load32(array + DATA);
	const length = load32(array + LENGTH);
	for (let offset = 0; offset < length * slot; offset += 4) {
		store32(data + offset, load32(old + offset));
	}
	if (old !== 0) release(old);
	store32(array + DATA, data);
	store32(array + CAPACITY, grown | (word & LENT));
}

/**
 * Makes room for one more item at the end, doubling the data block when full.
 * @param {i32} array an array
 * @returns {i32} the address of the new last item, for the caller to write
 */
function arrayPush(array) {
	const length = load32(array + LENGTH);
	reserve(array, length + 1);
	store32(array + LENGTH, length + 1);
	return load32(array + DATA) + length * load32(array + SLOT);
}

/**
 * @param {i32} array an array
 * @param {i32} index a position, at most its length
 * @returns {i32} the address of the item there, a new last one at its length, zeroed for the write to let go; past it stops the program
 */
function arraySlotForWrite(array, index) {
	if (index !== load32(array + LENGTH)) return arraySlot(array, index);
	const slot = arrayPush(array);
	store32(slot, 0);
	if (load32(array + SLOT) === 8) store32(slot + 4, 0);
	return slot;
}

/**
 * Takes the last item off; the caller reads it from the address before the next push.
 * @param {i32} array an array
 * @returns {i32} where the item was; an empty array stops the program
 */
function arrayPop(array) {
	const length = load32(array + LENGTH);
	if (length === 0) trap();
	store32(array + LENGTH, length - 1);
	return load32(array + DATA) + (length - 1) * load32(array + SLOT);
}

/**
 * Removes items and opens room for others, as `splice(start, count, ...added)`
 * does: `start` counts from the end when negative, and both are clamped to the array.
 * @param {i32} array an array of copied items
 * @param {i32} start where to start removing
 * @param {i32} count how many to remove
 * @param {i32} added how many items go in their place
 * @returns {i32} the address of the first opened slot, for the caller to write
 */
function arraySplice(array, start, count, added) {
	const length = load32(array + LENGTH);
	let from = start;
	if (from < 0) from = length + from < 0 ? 0 : length + from;
	if (from > length) from = length;
	let removed = count < 0 ? 0 : count;
	if (removed > length - from) removed = length - from;
	reserve(array, length - removed + added);
	const slot = load32(array + SLOT);
	const data = load32(array + DATA);
	// The items after move by `added - removed` slots, from the far end when up.
	const tail = (length - from - removed) * slot;
	const source = data + (from + removed) * slot;
	const target = data + (from + added) * slot;
	if (target < source) {
		for (let offset = 0; offset < tail; offset += 4) {
			store32(target + offset, load32(source + offset));
		}
	} else {
		for (let offset = tail - 4; offset >= 0; offset -= 4) {
			store32(target + offset, load32(source + offset));
		}
	}
	store32(array + LENGTH, length - removed + added);
	return data + from * slot;
}

/**
 * Copies the items between two positions into a new array, as `slice(start,
 * end)` does: each counts from the end when negative and is clamped.
 * @param {i32} array an array of copied items
 * @param {i32} start the first position
 * @param {i32} end the position after the last
 * @returns {i32} the new array
 */
function arraySlice(array, start, end) {
	const length = load32(array + LENGTH);
	let from = start;
	if (from < 0) from = length + from < 0 ? 0 : length + from;
	if (from > length) from = length;
	let to = end;
	if (to < 0) to = length + to < 0 ? 0 : length + to;
	if (to > length) to = length;
	const slot = load32(array + SLOT);
	const copy = arrayNew(slot);
	if (to <= from) return copy;
	reserve(copy, to - from);
	const source = load32(array + DATA) + from * slot;
	const target = load32(copy + DATA);
	for (let offset = 0; offset < (to - from) * slot; offset += 4) {
		store32(target + offset, load32(source + offset));
	}
	store32(copy + LENGTH, to - from);
	return copy;
}

/**
 * Frees an array's blocks; its items are released before, by their type.
 * @param {i32} array an array, or `0` for none
 * @returns {void}
 */
function arrayFree(array) {
	if (array === 0 || arrayLent(array)) return;
	const data = load32(array + DATA);
	if (data !== 0) release(data);
	release(array);
}

/**
 * @param {i32} array an array
 * @returns {boolean} whether it is a host's, lent for one call: its drop does nothing
 */
function arrayLent(array) {
	return (load32(array + CAPACITY) & LENT) !== 0;
}

/**
 * A host's array, copied in for one call: `instantiate` writes its items.
 * @param {i32} slot bytes per item, 4 or 8
 * @param {i32} length how many items it has
 * @returns {i32} the array, its data block holding `length` items
 */
function arrayLend(slot, length) {
	const array = arrayNew(slot);
	reserve(array, length);
	store32(array + LENGTH, length);
	store32(array + CAPACITY, load32(array + CAPACITY) | LENT);
	return array;
}

/**
 * Frees a lent array once `instantiate` wrote it back; its items are released before.
 * @param {i32} array a lent array
 * @returns {void}
 */
function arrayReturn(array) {
	store32(array + CAPACITY, load32(array + CAPACITY) & ~LENT);
	arrayFree(array);
}

module.exports = {
	arrayFree,
	arrayLend,
	arrayLength,
	arrayLent,
	arrayNew,
	arrayPop,
	arrayPush,
	arrayReturn,
	arraySlice,
	arraySlot,
	arraySlotForWrite,
	arraySplice
};
