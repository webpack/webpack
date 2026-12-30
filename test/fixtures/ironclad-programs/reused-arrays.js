"use strict";

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} length how many items
 * @returns {i32} how many of a new array's items are not zero, before each is set
 */
function dirtyItems(length) {
	/** @type {Mutable<Int32Array>} */
	const items = new Int32Array(length);
	let dirty = 0;
	for (let i = 0; i < length; i++) {
		if (items[i] !== 0) dirty++;
		items[i] = -1;
	}
	return dirty;
}

/**
 * Arrays taken and freed in turn, so each lies partly in memory used before
 * and partly past it.
 * @param {i32} length the shortest one's
 * @param {i32} step how much longer each next one is
 * @returns {i32} how many items of them all did not start as zero
 */
function reused(length, step) {
	let dirty = 0;
	for (let round = 0; round < 6; round++) {
		dirty += dirtyItems(length + round * step);
	}
	return dirty;
}

module.exports = { reused };
