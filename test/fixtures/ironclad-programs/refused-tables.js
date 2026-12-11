"use strict";

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

/** @type {Map<string, i32>} */
const PAIRS = new Map([["a", 1, 2]]);

const WORDS = new Set(["a", "b"]);

/**
 * @returns {i32} what a lookup without a key would give
 */
function noKey() {
	/** @type {Map<i32, i32>} */
	const counts = new Map();
	return counts.get();
}

/**
 * @returns {i32} what a method the subset leaves out would give
 */
function leftOut() {
	/** @type {Set<i32>} */
	const seen = new Set();
	seen.get(1);
	return seen.size;
}

/**
 * @returns {i32} what a set of an array of another type would give
 */
function otherItems() {
	const items = [1, 2];
	/** @type {Set<string>} */
	const names = new Set(items);
	return names.size;
}

/**
 * @returns {i32} what a map entry that is not a pair would give
 */
function notPair() {
	/** @type {Map<i32, i32>} */
	const counts = new Map([[1]]);
	return counts.size;
}

/**
 * @returns {Set<i32>} a new set, moved out
 */
function made() {
	return new Set([1]);
}

/**
 * @returns {boolean} what a lookup in a temporary set would give
 */
function temporary() {
	return made().has(1);
}

/**
 * @param {i32} key a key
 * @returns {i32} a value a map lends, read after the map changed
 */
function changedWhileLent(key) {
	/** @mut @type {Map<i32, i32[]>} */
	const lists = new Map();
	const list = lists.get(key);
	lists.set(key, [1]);
	return list === undefined ? 0 : list[0];
}

/**
 * @param {i32} key a key
 * @returns {i32} a value a map lends, read again after a loop changes the map
 */
function changedInLoop(key) {
	/** @mut @type {Map<i32, i32[]>} */
	const lists = new Map();
	const list = lists.get(key);
	let total = 0;
	for (let i = 0; i < 2; i++) {
		if (list !== undefined) total += list.length;
		lists.clear();
	}
	return total;
}

module.exports = {
	WORDS,
	changedInLoop,
	changedWhileLent,
	leftOut,
	noKey,
	notPair,
	otherItems,
	PAIRS,
	temporary
};
