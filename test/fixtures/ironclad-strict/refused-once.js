"use strict";

// `FnOnce<F>`, as in Rust, called or handed on where it may have run: refused with rustc's codes.

/**
 * @param {FnOnce<(code: number) => number>} done what finishes
 * @returns {number} what it answered
 */
const twice = (done) => done(1) + done(2); // refused: E0382

/**
 * @param {FnOnce<(code: number) => number>} done what finishes
 * @param {boolean} failed whether it failed
 * @returns {number} what it answered
 */
const fallsThrough = (done, failed) => {
	if (failed) done(1);
	return done(0); // refused: E0382
};

/**
 * @param {FnOnce<(code: number) => number>} done what finishes
 * @returns {number} what it answered
 */
const looped = (done) => {
	let total = 0;
	for (let i = 0; i < 2; i++) total += done(i); // refused: E0382
	return total;
};

/**
 * @param {FnOnce<(code: number) => number>} done what finishes
 * @returns {number} what it answered
 */
const handedOn = (done) => twice(done) + done(3); // refused: E0382

/**
 * @param {number} count a number
 * @returns {number} each answer
 */
const declared = (count) => {
	/** @type {FnOnce<(n: number) => number>} */
	const done = (n) => n + count;
	return done(1) + done(2); // refused: E0382
};

/**
 * @param {FnOnce<(code: number) => number>} done what finishes
 * @returns {number} what it answered
 */
const throughClosure = (done) => {
	/** @returns {number} what it answered */
	const again = () => done(1);
	return again() + again(); // refused: E0382
};

/**
 * @param {FnOnce<(code: number) => number>} done what finishes
 * @returns {number} how many are above one
 */
const eachItem = (done) => {
	/** @type {number[]} */
	const list = [1, 2, 3];
	return list.filter((n) => done(n) > 1).length; // refused: E0507
};

/**
 * @param {(code: number) => number} again what may be called again
 * @returns {number} each answer
 */
const repeat = (again) => again(1) + again(2);

/**
 * @param {FnOnce<(code: number) => number>} done what finishes
 * @returns {number} what it answered
 */
const repeated = (done) => repeat(done); // refused: E0525

/**
 * @param {FnOnce<(code: number) => number>} done what finishes
 * @returns {number} what it answered
 */
const repeatedInside = (done) => repeat((n) => done(n)); // refused: E0525

/**
 * @param {number} count a number
 * @returns {number} what each answered
 */
const run = (count) =>
	twice((n) => n) +
	fallsThrough((n) => n, count > 1) +
	looped((n) => n) +
	handedOn((n) => n) +
	declared(count) +
	throughClosure((n) => n) +
	eachItem((n) => n) +
	repeated((n) => n) +
	repeatedInside((n) => n);

module.exports = { run };
