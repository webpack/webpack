"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed } from "../../../../tooling/ironclad/markers" */
/** @typedef {{ value: i32, next: Link | null }} Link a list, which a list holds */
/** @typedef {{ log?: (text: string) => void, size?: i32 }} Logger */

class Spare {
	constructor() {
		/** @type {i32} */
		this.size = 4;
	}

	/**
	 * @returns {i32} its size
	 */
	half() {
		return this.size / 2 > 1 ? 2 : 1;
	}

	/**
	 * @returns {i32} what the strict compiler refuses, and no strict code calls
	 */
	refused() {
		return arguments.length;
	}
}

/**
 * @param {Borrowed<Link>} link a list
 * @returns {i32} its sum
 */
function sum(link) {
	return link.value + (link.next === null ? 0 : sum(link.next));
}

/**
 * @param {i32} count how many
 * @returns {Link | null} a list of those
 */
function chain(count) {
	return count === 0 ? null : { value: count, next: chain(count - 1) };
}

/**
 * @param {Borrowed<Link>} link a list
 * @param {(value: i32) => i32} run what is called for its first
 * @returns {i32} what that gives
 */
function first(link, run) {
	return run(link.value);
}

/**
 * @param {Borrowed<Logger[]>} all what may log
 * @returns {i32} how many did
 */
function logAll(all) {
	let count = 0;
	for (const each of all) {
		if (each.log === undefined) continue;
		each.log(`log ${String(count)}`);
		count++;
	}
	return count;
}

/**
 * @returns {Spare} one
 */
function spare() {
	return new Spare();
}

module.exports = { chain, first, logAll, spare, sum };
