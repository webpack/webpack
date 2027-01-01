"use strict";

// A local `FnOnce<F>` given a function that exists already: calling or handing it
// on moves it, and what it was given stays as it was.

// call: run(2)
// call: run(5)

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
 * @param {i32} by a number
 * @returns {i32} what it answered
 */
const finish = (done, by) => done(by);

/**
 * @param {(by: i32) => i32} each may be called again
 * @param {i32} by a number
 * @returns {i32} a number
 */
const ofParameter = (each, by) => {
	/** @type {FnOnce<(by: i32) => i32>} */
	const once = each;
	return once(by) + each(by) + finish(each, by) + each(1);
};

/**
 * @param {i32} by a number
 * @returns {i32} a number
 */
const ofNames = (by) => {
	/** @type {FnOnce<(by: i32) => i32>} */
	const last = next;
	/**
	 * @param {i32} n a number
	 * @returns {i32} it and the other
	 */
	const add = (n) => n + by;
	/** @type {FnOnce<(by: i32) => i32>} */
	const added = add;
	const cast = /** @type {FnOnce<(by: i32) => i32>} */ (next);
	return last(by) * 100 + finish(added, by) + add(3) + cast(by);
};

/**
 * @param {i32} by a number
 * @returns {i32} a number
 */
const ofField = (by) => {
	/** @type {Mutable<Listener>} */
	const listener = new Listener();
	const length = String(by).length;
	listener.run = (n) => n * length;
	/** @type {FnOnce<(by: i32) => i32>} */
	const run = listener.run;
	listener.run = null;
	return run(by);
};

/**
 * @param {(by: i32) => i32} each may be called again
 * @param {i32} by a number
 * @returns {i32} a number
 */
const givenAgain = (each, by) => {
	/** @type {FnOnce<(by: i32) => i32>} */
	let once = each;
	let sum = 0;
	for (let i = 0; i < 3; i++) {
		sum += once(i);
		once = i === 1 ? next : each;
	}
	/** @type {FnOnce<(by: i32) => i32> | undefined} */
	let last;
	if (by > 3) last = each;
	return last === undefined ? sum : sum * 10 + last(by);
};

/**
 * @param {FnOnce<(by: i32) => i32>=} done perhaps nothing
 * @returns {i32} a number
 */
const moved = (done) => {
	const held = done;
	return held === undefined ? 7 : held(2);
};

/**
 * @param {i32} by a number
 * @returns {i32} each answer
 */
const run = (by) =>
	ofParameter((n) => n * 2, by) +
	ofNames(by) +
	ofField(by) +
	givenAgain((n) => n + by, by) +
	moved() +
	moved((n) => n + by);

module.exports = { run };
