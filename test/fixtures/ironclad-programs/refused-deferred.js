"use strict";

// Reads of `let x;` some path reaches before an assignment: Rust's E0381.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @returns {i32} rejected: a closure made before the assignment reads it
 */
function inClosure() {
	let total;
	/** @returns {i32} the total */
	const read = () => total;
	total = 1;
	return read();
}

/**
 * @returns {i32} rejected: `+=` reads it first
 */
function compound() {
	let total;
	total += 1;
	return total;
}

/**
 * @param {i32[]} list a list
 * @returns {i32} rejected: an index reads it
 */
function indexed(list) {
	/** @type {i32} */
	let at;
	return list[at];
}

/**
 * @param {boolean} flag which side
 * @returns {i32} rejected: one side of `?:` assigns it
 */
function oneSide(flag) {
	let value;
	const ignored = flag ? (value = 1) : 0;
	return value + ignored;
}

/**
 * @param {boolean} flag whether to go on
 * @returns {i32} rejected: the right of `&&` may not run
 */
function shortCircuit(flag) {
	let value;
	const ignored = flag && (value = 1) > 0;
	return ignored ? value : 0;
}

/**
 * @param {i32} count a count
 * @returns {i32} rejected: a `continue` skips the assignment
 */
function skipped(count) {
	let value;
	let i = 0;
	do {
		i++;
		if (i < count) continue;
		value = i;
	} while (i < count);
	return value;
}

/**
 * @param {i32[]} list a list
 * @returns {i32} rejected: a `for…of` may run no time
 */
function overList(list) {
	let last;
	for (const item of list) last = item;
	return last;
}

/**
 * @param {i32} value a value
 * @returns {i32} rejected: a `catch` may run before the assignment
 */
function caught(value) {
	let result;
	try {
		if (value > 1) throw new Error("big");
		result = value;
	} catch {
		// Nothing assigned here.
	}
	return result;
}

/**
 * @param {i32} value a value
 * @returns {i32} rejected: an object's key reads it
 */
function keyed(value) {
	/** @type {string} */
	let name;
	const record = { [name]: value, other: value };
	return record.other;
}

/**
 * @returns {i32} rejected: an array declared with no value
 */
function ownedLater() {
	let list;
	list = [1];
	return list.length;
}

module.exports = {
	caught,
	compound,
	inClosure,
	keyed,
	oneSide,
	ownedLater,
	shortCircuit,
	skipped
};
