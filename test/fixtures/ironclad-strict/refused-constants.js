"use strict";

// A constant its type does not hold: refused, where Node.js would keep the fraction.

/** @import { i32 } from "../../../tooling/ironclad/ironclad.d.ts" */

const LENGTH = 7;
/** @type {i32} */
const HALF = LENGTH / 2;
/** @type {i32} */
const PAST = 2147483647 + 1;
/** @type {i32} */
const EVEN = 6 / 2;

/**
 * @returns {i32} a fraction
 */
const half = () => HALF; // refused: mismatched-types: 3.5 is no `i32`

/**
 * @returns {i32} a number past 32 bits
 */
const past = () => PAST; // refused: mismatched-types: 2147483648 is no `i32`

/**
 * @returns {i32} a number
 */
const run = () => half() + past() + EVEN;

module.exports = { run };
