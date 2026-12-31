"use strict";

// Sets and maps of doubles spread, `join()` and `padStart(n)` with what they take
// where nothing is written, functions chosen and kept in a `const`, constants divided.

// call: doubles(0.1)
// call: doubles(-7.25)
// call: wide(3)
// call: texts("a")
// call: step(4)
// call: chosen(true)
// call: chosen(false)
// call: half(3)
// call: half(-1)

const HALF = 1 / 2;
const THIRD = 1 / 3;

/**
 * @param {number} n a number
 * @returns {string} the doubles of a set and of a map's keys and values, spread
 */
const doubles = (n) => {
	/** @type {Set<number>} */
	const set = new Set([1.5, n, 1e300, -0.25, n, 2]);
	/** @type {Mutable<Map<number, number>>} */
	const map = new Map();
	map.set(n, 0.5);
	map.set(1.75, n);
	map.set(1e10, 1e-9);
	map.delete(1.75);
	/** @type {number[]} */
	const items = [...set];
	/** @type {number[]} */
	const keys = [...map.keys()];
	/** @type {number[]} */
	const values = [...map.values()];
	let out = "";
	for (const item of items) out += `${item}|`;
	for (const item of keys) out += `${item},`;
	for (const item of values) out += `${item};`;
	return out;
};

/**
 * @param {number} n a number
 * @returns {string} many
 */
const wide = (n) => {
	/** @type {Mutable<Set<number>>} */
	const set = new Set();
	for (let i = 0; i < 40; i++) set.add(i * n + 0.5);
	set.delete(0.5);
	/** @type {number[]} */
	const items = [...set];
	const copy = new Set(items);
	let out = `${copy.size}`;
	for (const item of items) out += `${item},`;
	return out;
};

/**
 * @param {string} s a text
 * @returns {string} many
 */
const texts = (s) => {
	/** @type {Mutable<Map<string, string>>} */
	const map = new Map();
	map.set(s, `${s}${s}`);
	map.set("other", s);
	/** @type {string[]} */
	const all = [...map.keys(), ...map.values()];
	return `${all.join()} ${all.join("").padStart(12)}|${s.padEnd(4)}|`;
};

/**
 * @param {() => number} make what gives a number
 * @returns {number} it kept in a variable
 */
const kept = (make) => {
	const again = make;
	return again() + make();
};

/**
 * @param {number} n a number
 * @returns {number} it, from a closure
 */
const step = (n) => {
	let calls = 0;
	return kept(() => n + ++calls) * 100 + calls;
};

/** @returns {number} one */
const one = () => 1;
/** @returns {number} two */
const two = () => 2;

/**
 * @param {boolean} flag which
 * @returns {number} a number
 */
const chosen = (flag) => kept(flag ? one : two);

/**
 * @param {number} n a number
 * @returns {number} a number
 */
const half = (n) => n * HALF + THIRD + n + Number.EPSILON;

module.exports = { chosen, doubles, half, step, texts, wide };
