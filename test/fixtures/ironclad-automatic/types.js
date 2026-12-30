"use strict";

// What each type written means, ironclad's own and those of today.

/** @typedef {number} Offset */

/**
 * @param {i32} from an integer
 * @param {i32} count how many
 * @returns {i32} a product, `-0` and past 2 ** 31 too
 */
function product(from, count) {
	let result = 1;
	for (let i = 0; i < count; i++) result = result * (from + i);
	return result;
}

/**
 * @param {u8} byte a byte
 * @returns {u8} it, turned round
 */
function turned(byte) {
	let result = 0;
	for (let i = 0; i < 8; i++) result = (result << 1) | ((byte >> i) & 1);
	return result;
}

/**
 * @param {i32} a an integer
 * @param {i32} b another
 * @returns {number} each operator that gives `-0`, `NaN` or a fraction, or grows
 */
function edges(a, b) {
	let found = 0;
	for (let i = 0; i < 1; i++) found = a % b;
	return 1 / found + 1 / -a + a / b + a * b + (a + b) - (a - b);
}

/**
 * @param {string} text a text
 * @returns {i32} its hash
 */
function hash(text) {
	let value = 5381;
	for (let i = 0; i < text.length; i++) {
		value = (value * 33 + text.charCodeAt(i)) | 0;
	}
	return value;
}

/**
 * @param {string} text a text
 * @param {Offset} from where to start
 * @returns {Offset} where its next space is, its end for none
 */
function nextSpace(text, from) {
	let at = from;
	while (at < text.length && text.charCodeAt(at) !== 32) at++;
	return /** @type {number} */ (at);
}

/**
 * @param {string} text a text
 * @returns {number} how many units come before a space: past the end each is `NaN`
 */
function unitsBeforeSpace(text) {
	let at = 0;
	while (text.charCodeAt(at) !== 32 && at < 20) at++;
	return at;
}

/**
 * @param {string} text what is a number
 * @returns {string} what it is not
 */
function wrong(text) {
	let result = "";
	for (let i = 0; i < 2; i++) result += text;
	return result;
}

/**
 * @param {number[]} values numbers
 * @returns {number} their sum
 */
function sum(values) {
	let total = 0;
	for (let i = 0; i < values.length; i++) total += values[i];
	return total;
}

const values = [
	0,
	-0,
	1,
	-1,
	3,
	7,
	12,
	200,
	256,
	1.5,
	-2147483648,
	2147483647,
	4294967296,
	NaN,
	Infinity,
	"3",
	null,
	undefined,
	true
];

const show = (value) => (Object.is(value, -0) ? "-0" : String(value));

exports.product = () =>
	values.map((a) => [0, 1, 2, 5, 13, 40, 2.5].map((b) => show(product(a, b))));
exports.turned = () => values.map((a) => show(turned(a)));
exports.edges = () =>
	values.map((a) => values.map((b) => show(edges(a, b))).join());
exports.hash = () =>
	["", "a", "webpack".repeat(9), "\u0416", "\u00e9", 7].map(hash);
exports.nextSpace = () =>
	["", "a b", "\u0416 "].map((text) =>
		values
			// Any other starts too far before it.
			.filter((from) => !(from < -1))
			.map((from) => show(nextSpace(text, from)))
	);
exports.unitsBeforeSpace = () => ["", "a", "a b"].map(unitsBeforeSpace);
exports.wrong = () => values.map(wrong);
exports.sum = () => [sum([1, 2.5]), sum([, 1]), sum("12")];
