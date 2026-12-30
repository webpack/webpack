"use strict";

// Strings copied, compared and hashed a word at a time, and arrays moved as
// one block, at every short length, both string widths and both item sizes.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {string} text a text
 * @param {string} wide a character past one byte
 * @returns {i32} how many of its slices, narrow or widened, read back as copied
 */
function sliced(text, wide) {
	let same = 0;
	const widened = text + wide;
	for (let start = 0; start < 5; start++) {
		for (let end = start; end <= text.length; end++) {
			const part = text.slice(start, end);
			const other = widened.slice(start, end);
			// The one is a byte a character, the other two.
			if (part === other && other === part && part === `${part}`) same++;
			for (let i = 0; i < part.length; i++) {
				if (part.charCodeAt(i) !== text.charCodeAt(start + i)) return -1;
				if (other.charCodeAt(i) !== text.charCodeAt(start + i)) return -2;
			}
		}
	}
	return same;
}

/**
 * @param {string} text a text
 * @param {string} other a character it does not hold
 * @returns {i32} how many copies, each with one character replaced, were told apart
 */
function changed(text, other) {
	let found = 0;
	for (let length = 1; length <= text.length; length++) {
		const whole = text.slice(0, length);
		for (let at = 0; at < length; at++) {
			const copy = text.slice(0, at) + other + text.slice(at + 1, length);
			if (copy !== whole && copy.length === whole.length) found++;
		}
	}
	return found;
}

/**
 * @param {string} text a text
 * @param {string} wide a character past one byte
 * @returns {string} what a table of its prefixes gives, asked by narrow and by wide keys
 */
function keyed(text, wide) {
	/** @type {Mutable<Map<string, i32>>} */
	const lengths = new Map();
	const widened = text + wide;
	for (let length = 0; length <= text.length; length++) {
		lengths.set(text.slice(0, length), length);
	}
	for (let length = 0; length <= widened.length; length++) {
		const key = widened.slice(0, length);
		if (!lengths.has(key)) lengths.set(key, -1);
	}
	let out = `${lengths.size}:`;
	for (let length = 0; length <= widened.length; length++) {
		out += `${lengths.get(widened.slice(0, length))},`;
	}
	return out;
}

/**
 * @param {i32} count how many items
 * @param {i32} at where to splice
 * @param {i32} removed how many to take out
 * @returns {string} an array of integers and one of numbers, grown and spliced
 */
function moved(count, at, removed) {
	/** @type {Mutable<i32[]>} */
	const integers = [];
	/** @type {Mutable<number[]>} */
	const numbers = [];
	for (let i = 0; i < count; i++) {
		integers.push(i);
		numbers.push(i + 0.5);
	}
	integers.splice(at, removed, -1, -2);
	numbers.splice(at, removed);
	let out = "";
	for (let i = 0; i < integers.length; i++) out += `${integers[i]},`;
	for (let i = 0; i < numbers.length; i++) out += `${numbers[i]},`;
	return out;
}

module.exports = { changed, keyed, moved, sliced };
