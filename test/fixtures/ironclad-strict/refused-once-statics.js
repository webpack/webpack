"use strict";

// A module-level `FnOnce<F>` called twice by the top-level code, or by a function,
// which may run again: Rust's `static`, which nothing moves out of.

/** @import { i32, Mutable, FnOnce } from "../../../tooling/ironclad/ironclad" */

/** @type {Mutable<i32[]>} */
const seen = [];

/**
 * @param {i32} by a number
 * @returns {i32} the next
 */
const next = (by) => by + 1;

/**
 * @param {(by: i32) => i32} each may be called again
 * @returns {i32} a number
 */
const twice = (each) => each(1) + each(2);

/** @type {FnOnce<(by: i32) => i32>} */
const again = (by) => by * 2;
/** @type {FnOnce<(by: i32) => i32>} */
const looped = next;
/** @type {FnOnce<(by: i32) => i32>} */
const moved = (by) => by * 3;
/** @type {FnOnce<(by: i32) => i32>} */
const passed = (by) => by * 4;
/** @type {FnOnce<(by: i32) => i32>} */
const kept = (by) => by * 5;
/** @type {FnOnce<(by: i32) => i32>} */
const plain = (by) => by * 6;

seen.push(again(1));
seen.push(again(2)); // refused: E0382
for (let i = 0; i < 2; i++) seen.push(looped(i)); // refused: E0382
const other = moved;
seen.push(other(1));
seen.push(moved(1)); // refused: E0382
seen.push(twice(passed)); // refused: E0525
/** @type {(by: i32) => i32} */
const unwrapped = plain; // refused: E0525
seen.push(unwrapped(1));

/**
 * @returns {i32} how many
 */
const run = () => seen.length;

module.exports = {
	kept, // refused: E0507
	run
};
