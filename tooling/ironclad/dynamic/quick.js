/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What compiled code tries before it calls the built-in method it found: the
 * common case of a few of them. Each says so in any other case, most by giving
 * the hole, having changed nothing, and never calls the program back.
 */

/** @import { f64, i32, i64 } from "../numbers.d.ts" */

const { load16, load32, load8, low32, store32, store64 } = require("../memory");
const { countOf, popElement } = require("./arrays");
const {
	OBJECT_DATA,
	OBJECT_ELEMENTS,
	OBJECT_ELEMENT_CAPACITY,
	OBJECT_ELEMENT_COUNT,
	fromInt,
	holeValue,
	isNumber,
	isString,
	lengthOf,
	numberOf,
	textOf,
	touch,
	undefinedValue
} = require("./cells");
const { isFast, reserveElements } = require("./objects");
const { sliceText } = require("./texts");

// Where a string's units start: see `strings.js`.
const CHARACTERS = 12;

/**
 * @param {i64} value a string `charCodeAt` is called on
 * @param {f64} position its argument, a NaN for anything but a number
 * @returns {i32} the unit there, `-1` unless there is one
 */
function quickCodeAt(value, position) {
	const at = position | 0;
	if (at !== position || at < 0 || at >= lengthOf(value)) return -1;
	const text = textOf(value);
	return load8(text + 8) === 1
		? load8(text + CHARACTERS + at)
		: load16(text + CHARACTERS + at * 2);
}

/**
 * @param {i64} value what `slice` is called on
 * @param {i64} start its first argument
 * @param {i64} end its second
 * @returns {i64} that part of a string, the hole unless both are places in it
 */
function quickSlice(value, start, end) {
	if (!isString(value) || !isNumber(start)) return holeValue();
	const length = lengthOf(value);
	const from = numberOf(start);
	if (end !== undefinedValue() && !isNumber(end)) return holeValue();
	const to = isNumber(end) ? numberOf(end) : length;
	if (!(from >= 0 && from < to && to <= length)) return holeValue();
	const first = from | 0;
	const last = to | 0;
	return first < last ? sliceText(value, first, last) : holeValue();
}

/**
 * @param {i64} array what `push` is called on
 * @param {i64} value its only argument
 * @returns {i64} the array's new length, the hole for anything but a plain array
 */
function quickPush(array, value) {
	if (!isFast(array)) return holeValue();
	const object = low32(array);
	const count = load32(object + OBJECT_ELEMENT_COUNT);
	if (count === load32(object + OBJECT_ELEMENT_CAPACITY)) {
		reserveElements(object, count + 1);
	}
	touch(object);
	store64(load32(object + OBJECT_ELEMENTS) + count * 8, value);
	const length = fromInt(count + 1);
	store32(object + OBJECT_ELEMENT_COUNT, count + 1);
	store64(object + OBJECT_DATA, length);
	return length;
}

/**
 * @param {i64} array what `pop` is called on
 * @returns {i64} the last element, now gone, the hole for anything but a plain array that has one
 */
function quickPop(array) {
	return isFast(array) && countOf(array) > 0 ? popElement(array) : holeValue();
}

module.exports = { quickCodeAt, quickPop, quickPush, quickSlice };
