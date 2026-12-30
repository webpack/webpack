"use strict";

// Slices longer than 12 units come from the heap's region: chunks of blocks
// given back once none is live, whichever order their strings are released in.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} count how many names
 * @param {boolean} wide whether a unit past Latin-1 makes them two bytes each
 * @param {i32} keepEvery how often a name outlives the others
 * @returns {i32} the kept names' lengths, then how many matched their source
 */
function sliceNames(count, wide, keepEvery) {
	const text = names(count, wide);
	const width = 19;
	/** @type {Mutable<string[]>} */
	const all = [];
	/** @type {Mutable<string[]>} */
	const kept = [];
	let index = 0;
	for (let i = 0; i + width <= text.length; i += width) {
		const name = text.slice(i, i + width);
		if (index % keepEvery === 0) kept.push(name);
		all.push(name);
		index++;
	}
	let matched = 0;
	for (let i = 0; i < all.length; i++) {
		if (all[i] === text.slice(i * width, i * width + width)) matched++;
	}
	// the others go first: chunks they filled are given back as `kept` empties
	all.length = 0;
	let total = 0;
	for (let i = 0; i < kept.length; i++) total += kept[i].length;
	return total * 1000 + matched;
}

/**
 * @param {string} text a name longer than 12 units
 * @param {i32} times how often to append to its slice
 * @returns {string} the slice, appended to, held alone so it may grow in place
 */
function grownSlice(text, times) {
	let name = text.slice(1);
	for (let i = 0; i < times; i++) name += "_x";
	return name;
}

/**
 * @param {i32} count how many names
 * @param {boolean} wide whether a unit past Latin-1 makes them two bytes each
 * @returns {string} `count` names of 19 units
 */
function names(count, wide) {
	let text = "";
	for (let i = 0; i < count; i++) {
		text += `${wide ? "nam\u0101" : "name"}_${String(100000 + i)}_longer_`;
	}
	return text;
}

module.exports = { grownSlice, sliceNames };
