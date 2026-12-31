"use strict";

/**
 * @param {string} text a text
 * @param {number=} seed what to start from
 * @returns {number} its hash
 */
const hash = (text, seed = 7) => {
	let value = seed;
	for (let i = 0; i < text.length; i++) {
		value = (value * 31 + text.charCodeAt(i)) | 0;
	}
	return value;
};
/**
 * @param {string} text a text
 * @param {number} times how often
 * @returns {string} all of it
 */
function repeated(text, times) {
	let all = "";
	for (let i = 0; i < times; i++) all += text;
	return all;
}
/** @type {string[]} */
const kept = [];
/**
 * @param {any} value a value
 * @param {{ a: unknown }=} deep more
 * @returns {number} a number
 */
const loose = (value, deep) => (deep ? 1 : value.length);
/**
 * @template T
 */
class Box {
	/** @type {T} */
	item;

	/**
	 * @param {T} item an item
	 */
	constructor(item) {
		this.item = item;
	}
}
/**
 * @returns {number} a sum
 */
const main = () => {
	kept.push(repeated("ab", 3));
	return hash(kept[0]) + loose("abc") + new Box(4).item;
};

module.exports = { main };
