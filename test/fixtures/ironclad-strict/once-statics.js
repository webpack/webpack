"use strict";

// A module-level `FnOnce<F>` is Rust's `static`: the top-level code, its `main`,
// calls it or hands it on once on each path, and no function does.

/** @import { i32, Mutable, FnOnce } from "../../../tooling/ironclad/ironclad" */

/** @type {Mutable<i32[]>} */
const seen = [];

/**
 * @param {i32} by a number
 * @returns {i32} the next
 */
const next = (by) => by + 1;

/**
 * @param {FnOnce<(by: i32) => i32>} done called once
 * @returns {i32} what it answered
 */
const finish = (done) => done(4);

/** @type {FnOnce<(by: i32) => i32>} */
const written = (by) => by * 2;
/** @type {FnOnce<(by: i32) => i32>} */
const named = next;
const cast = /** @type {FnOnce<(by: i32) => i32>} */ (next);
/** @type {FnOnce<(by: i32) => i32>} */
const chosen = (by) => by * 3;
/** @type {FnOnce<(by: i32) => i32>} */
const looped = (by) => by * 4;
/** @type {FnOnce<(by: i32) => i32>} */
const first = (by) => by * 5;
const renamed = first;

seen.push(written(1));
seen.push(finish(named));
seen.push(finish(cast));
if (seen.length > 2) {
	seen.push(chosen(1));
} else {
	seen.push(chosen(2));
}
for (let i = 0; i < 3; i++) {
	if (i === 1) {
		seen.push(looped(i));
		break;
	}
}
seen.push(renamed(1));

/**
 * @param {(by: i32) => i32} written another, no module-level one
 * @returns {i32} a number
 */
const twice = (written) => written(1) + written(2);

// call: sum()
// call: hidden()
// leaks
/**
 * @returns {i32} the sum of what was seen
 */
const sum = () => {
	let total = 0;
	for (const each of seen) total = total * 10 + each;
	return total;
};

/**
 * @returns {i32} a number
 */
const hidden = () => twice(next);

module.exports = { hidden, sum };
