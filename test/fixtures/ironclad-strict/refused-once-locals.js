"use strict";

// A local `FnOnce<F>` given a function that exists already, called or handed on
// where it may have run, or kept where it may be called again.

/** @import { i32, Mutable, FnOnce } from "../../../tooling/ironclad/ironclad" */

class Listener {
	constructor() {
		/** @type {((by: i32) => i32) | null} */
		this.run = null;
	}
}

/**
 * @param {i32} by a number
 * @returns {i32} the next
 */
const next = (by) => by + 1;

/**
 * @param {FnOnce<(by: i32) => i32>} done called once
 * @returns {i32} what it answered
 */
const finish = (done) => done(1);

/**
 * @param {(by: i32) => i32} each may be called again
 * @returns {i32} a number
 */
const twice = (each) => {
	/** @type {FnOnce<(by: i32) => i32>} */
	const once = each;
	return once(1) + once(2); // refused: error[E0382]: use of moved value: `once`
};

/**
 * @returns {i32} a number
 */
const ofFunction = () => {
	const once = /** @type {FnOnce<(by: i32) => i32>} */ (next);
	return finish(once) + finish(once); // refused: E0382
};

/**
 * @param {FnOnce<(by: i32) => i32>} done called once
 * @returns {i32} a number
 */
const renamed = (done) => {
	const held = done;
	return held(1) + done(2); // refused: E0382
};

/**
 * @param {FnOnce<(by: i32) => i32>} done called once
 * @param {(by: i32) => i32} each may be called again
 * @returns {i32} a number
 */
const chosen = (done, each) => {
	const held = each(1) > 1 ? done : each;
	return held(1) + held(2); // refused: E0382
};

/**
 * @param {(by: i32) => i32} each may be called again
 * @returns {i32} a number
 */
const looped = (each) => {
	/** @type {FnOnce<(by: i32) => i32>} */
	const once = each;
	let sum = 0;
	for (let i = 0; i < 2; i++) sum += once(i); // refused: E0382
	return sum;
};

/**
 * @param {(by: i32) => i32} each may be called again
 * @returns {i32} a number
 */
const caught = (each) => {
	/** @type {FnOnce<(by: i32) => i32>} */
	const once = each;
	try {
		if (once(1) > 0) throw new Error("ran");
	} catch (_err) {
		return once(2); // refused: E0382
	}
	return 0;
};

/**
 * @param {(by: i32) => i32} each may be called again
 * @returns {i32} a number
 */
const inClosure = (each) => {
	/** @type {FnOnce<(by: i32) => i32>} */
	const once = each;
	/** @returns {i32} what it answered */
	const again = () => once(1);
	return again() + again(); // refused: E0382
};

/**
 * @param {FnOnce<(by: i32) => i32>} done called once
 * @returns {i32} a number
 */
const unwrapped = (done) => {
	/** @type {(by: i32) => i32} */
	const each = done; // refused: E0525
	return each(1) + each(2);
};

/**
 * @param {FnOnce<(by: i32) => i32>} done called once
 * @returns {i32} a number
 */
const stored = (done) => {
	/** @type {Mutable<Listener>} */
	const listener = new Listener();
	listener.run = done; // refused: E0525
	return listener.run === null ? 0 : listener.run(1) + listener.run(2);
};

/**
 * @param {FnOnce<(by: i32) => i32>} done called once
 * @returns {(by: i32) => i32} it, as one called again
 */
const returned = (done) => done; // refused: E0525

/**
 * @param {((by: i32) => i32)[]} list some functions
 * @returns {i32} a number
 */
const ofItems = (list) => {
	let sum = 0;
	for (/** @type {FnOnce<(by: i32) => i32>} */ const once of list) {
		sum += once(1) + once(2); // refused: E0382
	}
	return sum;
};

/**
 * @returns {i32} a number
 */
const run = () => {
	const kept = returned((n) => n);
	return (
		twice((n) => n) +
		ofFunction() +
		renamed((n) => n) +
		chosen(
			(n) => n,
			(n) => n
		) +
		looped((n) => n) +
		caught((n) => n) +
		inClosure((n) => n) +
		unwrapped((n) => n) +
		stored((n) => n) +
		kept(1) +
		ofItems([(n) => n])
	);
};

module.exports = { run };
