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

/** @import { f64, i32, i64 } from "../ironclad.d.ts" */

const {
	load16,
	load32,
	load64,
	load8,
	low32,
	store32,
	store64
} = require("../memory");
const { countOf, popElement } = require("./arrays");
const {
	OBJECT_CLASS,
	OBJECT_DATA,
	OBJECT_ELEMENTS,
	OBJECT_ELEMENT_CAPACITY,
	OBJECT_ELEMENT_COUNT,
	fromBoolean,
	fromInt,
	holeValue,
	isNumber,
	isObject,
	isString,
	lengthOf,
	numberOf,
	textOf,
	touch,
	undefinedValue
} = require("./cells");
const { getHeld, hasHeld, setHeld } = require("./collections");
const { isFast, reserveElements } = require("./objects");
const { getValue } = require("./operators");
const { findText, isTextAt, sliceText, unitTextAt } = require("./texts");

// Where a string's units start: see `strings.js`.
const CHARACTERS = 12;
// The classes `library/maps.js` gives its collections.
const CLASS_MAP = 52;
const CLASS_SET = 53;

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

/**
 * @param {i64} value any value
 * @param {i32} kind the class of a collection
 * @returns {boolean} whether it is one of that class
 */
function isCollection(value, kind) {
	return isObject(value) && load32(low32(value) + OBJECT_CLASS) === kind;
}

/**
 * @param {i64} map what `get` is called on
 * @param {i64} key its argument
 * @returns {i64} what a `Map` holds for it, the hole for anything but a `Map`
 */
function quickMapGet(map, key) {
	if (!isCollection(map, CLASS_MAP)) return holeValue();
	const held = getHeld(load64(low32(map) + OBJECT_DATA), key);
	return held === holeValue() ? undefinedValue() : held;
}

/**
 * @param {i64} map what `has` is called on
 * @param {i64} key its argument
 * @returns {i64} whether a `Map` has it, the hole for anything but a `Map`
 */
function quickMapHas(map, key) {
	if (!isCollection(map, CLASS_MAP)) return holeValue();
	return fromBoolean(hasHeld(load64(low32(map) + OBJECT_DATA), key));
}

/**
 * @param {i64} map what `set` is called on
 * @param {i64} key its first argument
 * @param {i64} value its second
 * @returns {i64} the `Map`, the hole for anything but one
 */
function quickMapSet(map, key, value) {
	if (!isCollection(map, CLASS_MAP)) return holeValue();
	setHeld(load64(low32(map) + OBJECT_DATA), key, value);
	return map;
}

/**
 * @param {i64} set what `has` is called on
 * @param {i64} key its argument
 * @returns {i64} whether a `Set` has it, the hole for anything but a `Set`
 */
function quickSetHas(set, key) {
	if (!isCollection(set, CLASS_SET)) return holeValue();
	return fromBoolean(hasHeld(load64(low32(set) + OBJECT_DATA), key));
}

/**
 * @param {i64} set what `add` is called on
 * @param {i64} key its argument
 * @returns {i64} the `Set`, the hole for anything but one
 */
function quickSetAdd(set, key) {
	if (!isCollection(set, CLASS_SET)) return holeValue();
	// `-0` is held as `0`.
	const kept = isNumber(key) && numberOf(key) === 0 ? fromInt(0) : key;
	setHeld(load64(low32(set) + OBJECT_DATA), kept, kept);
	return set;
}

/**
 * @param {i64} text a string something is looked for in
 * @param {i64} position the place given to start from
 * @returns {i32} it, `-1` unless it is one there or `undefined`
 */
function placeFrom(text, position) {
	if (position === undefinedValue()) return 0;
	if (!isNumber(position)) return -1;
	const at = numberOf(position) | 0;
	return at === numberOf(position) && at <= lengthOf(text) ? at : -1;
}

/**
 * @param {i64} math what `imul` is called on, which it takes no notice of
 * @param {i64} first its first argument
 * @param {i64} second its second
 * @returns {i64} the low 32 bits of their product, the hole unless both are numbers
 */
function quickImul(math, first, second) {
	if (!isNumber(first) || !isNumber(second)) return holeValue();
	return fromInt(Math.imul(numberOf(first) | 0, numberOf(second) | 0));
}

/**
 * @param {i64} text what `indexOf` is called on
 * @param {i64} search its first argument
 * @param {i64} position its second
 * @returns {i64} where a string first has another, the hole for anything else
 */
function quickIndexOf(text, search, position) {
	if (!isString(text) || !isString(search)) return holeValue();
	const from = placeFrom(text, position);
	return from < 0 ? holeValue() : fromInt(findText(text, search, from) | 0);
}

/**
 * @param {i64} text what `includes` is called on
 * @param {i64} search its first argument
 * @param {i64} position its second
 * @returns {i64} whether a string has another, the hole for anything else
 */
function quickIncludes(text, search, position) {
	if (!isString(text) || !isString(search)) return holeValue();
	const from = placeFrom(text, position);
	return from < 0
		? holeValue()
		: fromBoolean(findText(text, search, from) !== -1);
}

/**
 * @param {i64} text what `startsWith` is called on
 * @param {i64} search its first argument
 * @param {i64} position its second
 * @returns {i64} whether a string has another there, the hole for anything else
 */
function quickStartsWith(text, search, position) {
	if (!isString(text) || !isString(search)) return holeValue();
	const from = placeFrom(text, position);
	return from < 0 ? holeValue() : fromBoolean(isTextAt(text, search, from));
}

/**
 * @param {i64} text what `charAt` is called on
 * @param {i64} position its argument
 * @returns {i64} a string's unit there, the hole unless there is one
 */
function quickCharAt(text, position) {
	if (!isString(text) || !isNumber(position)) return holeValue();
	const at = numberOf(position) | 0;
	return at === numberOf(position) && at >= 0 && at < lengthOf(text)
		? unitTextAt(text, at)
		: holeValue();
}

/**
 * An element of what is likely an array, one past its end or a hole too.
 * @param {i64} value any value
 * @param {i64} index any value
 * @returns {i64} what `value[index]` gives
 */
function quickElement(value, index) {
	if (!isNumber(index) || !isFast(value)) return getValue(value, index);
	const at = numberOf(index) | 0;
	if (at !== numberOf(index) || at < 0) return getValue(value, index);
	const object = low32(value);
	if (at >= load32(object + OBJECT_ELEMENT_COUNT)) return undefinedValue();
	const held = load64(load32(object + OBJECT_ELEMENTS) + at * 8);
	return held === holeValue() ? undefinedValue() : held;
}

module.exports = {
	quickCharAt,
	quickCodeAt,
	quickElement,
	quickImul,
	quickIncludes,
	quickIndexOf,
	quickMapGet,
	quickMapHas,
	quickMapSet,
	quickPop,
	quickPush,
	quickSetAdd,
	quickSetHas,
	quickSlice,
	quickStartsWith
};
