"use strict";

const LIMIT = 1000;

/**
 * @param {number} count how many
 * @returns {number} a sum
 */
function sumTo(count) {
	let total = 0;
	for (let i = 0; i < count; i++) total += i * 0.5;
	return total;
}

/**
 * @param {string} text a text
 * @returns {number} its hash
 */
function hash(text) {
	let value = 0;
	for (let i = 0; i < text.length; i++) {
		value = (value * 31 + text.charCodeAt(i)) | 0;
	}
	return value;
}

/**
 * @param {number} base a number
 * @param {number} power how often
 * @returns {number} their power, past 2 ** 31
 */
const power = (base, power) => {
	let result = 1;
	for (let i = 0; i < power && i < LIMIT; i++) result *= base;
	return result;
};

/** @typedef {number} i32 */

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
 * @param {string} text a text
 * @returns {string} it, the other way round
 */
function reversed(text) {
	let result = "";
	for (let i = text.length - 1; i >= 0; i--) result += text.charAt(i);
	return result;
}

/**
 * @param {string} text a text
 * @returns {number} where a space is, `-1` for none
 */
function spaceIn(text) {
	let i = 0;
	while (text.charCodeAt(i) !== 32) {
		if (text.charCodeAt(i) !== text.charCodeAt(i)) return -1;
		i++;
	}
	return i;
}

const values = [
	0,
	-0,
	1,
	1.5,
	-3,
	7,
	40,
	2 ** 31,
	NaN,
	Infinity,
	undefined,
	null,
	"4",
	"",
	"a b",
	"\u0416x y",
	true,
	{},
	[3]
];

const show = (value) =>
	Object.is(value, -0)
		? "-0"
		: typeof value === "string"
			? JSON.stringify(value)
			: String(value);

const each = (run) =>
	values.map((value) => {
		try {
			return show(run(value));
		} catch (err) {
			return `${err.name}: ${err.message}`;
		}
	});

exports.sumTo = () => each((v) => sumTo(v === Infinity || v > 1e6 ? 3 : v));
exports.hash = () => each(hash);
exports.power = () => values.map((v) => each((w) => power(v, w)).join());
exports.product = () =>
	values.map((v) => each((w) => product(v, w > 100 ? 100 : w)).join());
exports.reversed = () => each(reversed);
exports.spaceIn = () => each((v) => (typeof v === "string" ? spaceIn(v) : 0));
exports.shape = () => [sumTo.name, sumTo.length, power.name];
