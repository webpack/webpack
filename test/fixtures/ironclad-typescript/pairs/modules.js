"use strict";

/** @import { i32, f64, Mutable } from "../../../../tooling/ironclad/ironclad" */
/** @import { Color as ColorType, Word as WordType, Pair } from "./files/library.js" */

const {
	Box,
	Color,
	Limits,
	SIZE,
	default: half,
	less: minusOne,
	valueOf
} = require("./files/library.js");

/**
 * @param {ColorType} color a color
 * @returns {i32} a number
 */
const pick = (color) => (color === Color.Green ? 1 : color);
/**
 * @param {WordType} word a word
 * @returns {i32} a number
 */
const say = (word) => (word === "yes" ? word.length : 0);
/**
 * @param {Pair<i32>} pairs two
 * @returns {i32} a number
 */
const both = (pairs) => pairs.first * pairs.second;
/**
 * @param {i32} limit a number
 * @returns {i32} it in its limits
 */
const least = (limit) =>
	limit < Limits.low ? Limits.low : limit > Limits.high ? Limits.high : limit;
/**
 * @returns {f64} a sum
 */
const main = () => {
	/** @type {Mutable<Box>} */
	const box = new Box(SIZE);
	const other = new Box(1);
	return (
		half(3) +
		box.grown(1) +
		valueOf(other) +
		minusOne(5) +
		minusOne(2) +
		pick(Color.Green) +
		pick(Color.All) +
		say("yes") +
		both({ first: 3, second: 4 }) +
		least(100)
	);
};

module.exports = { main };
