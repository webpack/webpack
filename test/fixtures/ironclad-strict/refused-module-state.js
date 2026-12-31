"use strict";

// Module state given another value while what it held is borrowed: refused with
// rustc's codes, as the old one is freed there.

/** @import { i32 } from "../../../tooling/ironclad/ironclad.d.ts" */

/** @type {number[]} */
let numbers = [];
/** @type {string[]} */
let words = [];
/** @type {number[]} */
let kept = [];
/** @type {number[]} */
let shown = [];

/**
 * @returns {void}
 */
const renew = () => {
	numbers = [1, 2];
};

/**
 * @returns {void}
 */
const again = () => {
	renew();
};

/**
 * @returns {Borrowed<number[]>} the numbers
 */
const all = () => numbers;

/**
 * @returns {number} the old length
 */
const assigned = () => {
	const before = numbers;
	numbers = [3]; // refused: E0506
	return before.length;
};

/**
 * @returns {number} the old length
 */
const called = () => {
	const before = numbers;
	again(); // refused: E0506
	return before.length;
};

/**
 * @returns {number} the old length
 */
const lentBack = () => {
	const before = all();
	renew(); // refused: E0506
	return before.length;
};

/**
 * @returns {number} the numbers' sum
 */
const looped = () => {
	let sum = 0;
	for (const value of numbers) {
		sum += value;
		if (sum > 3) renew(); // refused: E0506
	}
	return sum;
};

/**
 * @returns {number} what a closure reads of the old one
 */
const captured = () => {
	const before = numbers;
	/** @returns {number} its length */
	const read = () => before.length;
	numbers = [4, 5]; // refused: E0506
	return read();
};

/**
 * @param {Borrowed<number[]>} list numbers
 * @returns {number} how many there are once they are replaced
 */
const measure = (list) => {
	renew();
	return list.length;
};

/**
 * @returns {number} a length
 */
const passed = () => measure(numbers); // refused: E0506

/**
 * @returns {number} how many words the last loop's turn saw
 */
const turned = () => {
	let seen = words;
	let count = 0;
	for (let i = 0; i < 3; i++) {
		count += seen.length;
		words = ["a"]; // refused: E0506
	}
	return count;
};

/**
 * @returns {number} the first of what is shown
 */
const show = () => {
	shown = kept; // refused: E0506
	kept = [6];
	return shown.length;
};

/**
 * @returns {number} a number
 */
const run = () =>
	assigned() +
	called() +
	lentBack() +
	looped() +
	captured() +
	passed() +
	turned() +
	show();

module.exports = { run };
