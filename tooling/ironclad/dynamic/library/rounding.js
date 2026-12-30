/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The rounding modes `Temporal` and `Intl` share.
 */

const CEIL = 0;
const FLOOR = 1;
const EXPAND = 2;
const TRUNCATE = 3;
// Those that round to the nearest are four further, by what they do with a tie.
const HALF_CEIL = 4;
const HALF_FLOOR = 5;
const HALF_EXPAND = 6;
const HALF_EVEN = 8;
// Their names, by the numbers above.
const MODES = [
	"ceil",
	"floor",
	"expand",
	"trunc",
	"halfCeil",
	"halfFloor",
	"halfExpand",
	"halfTrunc",
	"halfEven"
];

/**
 * @param {number} mode a rounding mode
 * @param {boolean} isNegative whether what is rounded is below zero
 * @param {number} half below, at or above `0` as what is left is less than, just or more than half
 * @param {boolean} isOdd whether the multiple nearer to zero is an odd one
 * @returns {boolean} whether to round away from zero, when something is left
 */
const roundsAway = (mode, isNegative, half, isOdd) => {
	if (mode >= HALF_CEIL && half !== 0) return half > 0;
	if (mode === HALF_EVEN) return isOdd;
	const way = mode % 4;
	return way === CEIL
		? !isNegative
		: way === FLOOR
			? isNegative
			: way === EXPAND;
};

/**
 * @param {number} mode a rounding mode
 * @returns {number} the one that does to a negated number what it does to that number
 */
const negateMode = (mode) =>
	mode === CEIL || mode === HALF_CEIL
		? mode + 1
		: mode === FLOOR || mode === HALF_FLOOR
			? mode - 1
			: mode;

module.exports = {
	HALF_EXPAND,
	MODES,
	TRUNCATE,
	negateMode,
	roundsAway
};
