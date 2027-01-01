"use strict";

// A function may run again, so it never calls a module-level `FnOnce<F>`: E0507,
// whether or not the top-level code does.

/** @import { Borrowed, i32, Mutable, FnOnce } from "../../../tooling/ironclad/ironclad" */

/** @type {Mutable<i32[]>} */
const seen = [];

/** @type {FnOnce<(by: i32) => i32>} */
const unused = (by) => by * 2;
/** @type {FnOnce<(by: i32) => i32>} */
const used = (by) => by * 3;
/** @type {FnOnce<(by: i32) => i32>} */
const mapped = (by) => by * 4;

seen.push(used(1));

/**
 * @returns {i32} a number
 */
const called = () => unused(1); // refused: E0507

/**
 * @returns {i32} a number
 */
const calledToo = () => used(2); // refused: E0507

/**
 * @param {Borrowed<i32[]>} list numbers
 * @returns {i32} how many
 */
const inCallback = (list) => list.map((by) => mapped(by)).length; // refused: E0507

/**
 * @returns {i32} a number
 */
const run = () => called() + calledToo() + inCallback([1]);

module.exports = { run };
