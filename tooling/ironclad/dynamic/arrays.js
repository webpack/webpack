/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What `library/arrays.js` needs of the runtime to be fast: work on an array
 * whose elements are all in its vector, where no step is seen by the program,
 * and the reads and writes of any array-like object.
 */

/** @import { f64, i32, i64 } from "../numbers.d.ts" */

const {
	copyBytes,
	f64Bits,
	load32,
	load64,
	load8,
	low32,
	store32,
	store64
} = require("../memory");
const { stringCompare, stringNew } = require("../strings");
const {
	OBJECT_CLASS,
	OBJECT_DATA,
	OBJECT_ELEMENTS,
	OBJECT_ELEMENT_COUNT,
	TAG_BIGINT,
	flagsOf,
	fromInt,
	fromNumber,
	fromText,
	holeValue,
	intern,
	isNullish,
	isNumber,
	isObject,
	isString,
	isSymbol,
	lengthOf,
	numberOf,
	tagOf,
	textOf,
	touch,
	undefinedValue,
	writeText
} = require("./cells");
const {
	CLASS_ARRAY,
	HAS_HOOKS,
	arrayLength,
	callWith,
	defineData,
	elementPlace,
	fail,
	foundFlags,
	foundValue,
	get,
	getOwn,
	getPrototype,
	getterOf,
	has,
	intrinsic,
	keyValue,
	newArray,
	protect,
	push,
	reserveElements,
	sameValue,
	setData,
	toKey,
	unprotect
} = require("./objects");
const {
	primitiveText,
	strictEquals,
	toInteger,
	toNumber
} = require("./operators");

// `NOT_EXTENSIBLE`, `HAS_HOOKS`, `SLOW_ELEMENTS` and `LENGTH_READONLY` of `objects.js`.
const NOT_FAST = 113;
const ACCESSOR = 8;
const PLAIN = 7;

// Places in the table of intrinsics: see `intrinsics.js`.
const ARRAY_PROTOTYPE = 2;
const KEY_LENGTH = 12;
const KEY_CONSTRUCTOR = 15;
const SYMBOL_SPECIES = 101;
const ARRAY_CONSTRUCTOR = 170;
const SPECIES_GETTER = 171;

const FAIL_STRING_LENGTH = 15;
const FAIL_REDEFINE = 18;
const MAXIMUM_STRING = 536870888;
// `new Array(n)` lays out this many elements at once, any more once written.
const LAID_OUT = 1048576;

/**
 * @param {i64} array an array
 * @returns {boolean} whether `ArraySpeciesCreate` makes an array for it, as nothing was changed
 */
function hasPlainSpecies(array) {
	if (
		(flagsOf(low32(array)) & HAS_HOOKS) !== 0 ||
		getPrototype(array) !== intrinsic(ARRAY_PROTOTYPE) ||
		getOwn(array, intrinsic(KEY_CONSTRUCTOR))
	) {
		return false;
	}
	const constructor = intrinsic(ARRAY_CONSTRUCTOR);
	return (
		getOwn(intrinsic(ARRAY_PROTOTYPE), intrinsic(KEY_CONSTRUCTOR)) &&
		foundValue() === constructor &&
		getOwn(constructor, intrinsic(SYMBOL_SPECIES)) &&
		(foundFlags() & ACCESSOR) !== 0 &&
		getterOf(foundValue()) === intrinsic(SPECIES_GETTER)
	);
}

/**
 * @param {i64} array an array with its elements in its vector
 * @returns {i32} where they are
 */
function elementsOf(array) {
	return load32(low32(array) + OBJECT_ELEMENTS);
}

/**
 * @param {i64} array an array with its elements in its vector
 * @returns {i32} how many there are
 */
function countOf(array) {
	return load32(low32(array) + OBJECT_ELEMENT_COUNT);
}

/**
 * @param {i64} array a fast array with room for them
 * @param {i32} count how many elements it has from now on
 * @returns {void}
 */
function setCount(array, count) {
	store32(low32(array) + OBJECT_ELEMENT_COUNT, count);
	store64(low32(array) + OBJECT_DATA, fromInt(count));
}

/**
 * `LengthOfArrayLike`.
 * @param {i64} value an object
 * @returns {f64} its length
 */
function lengthOfObject(value) {
	const object = low32(value);
	if (
		load32(object + OBJECT_CLASS) === CLASS_ARRAY &&
		(flagsOf(object) & HAS_HOOKS) === 0
	) {
		return arrayLength(object);
	}
	const length = toInteger(get(value, intrinsic(KEY_LENGTH)));
	if (length <= 0) return 0;
	return length > 9007199254740991 ? 9007199254740991 : length;
}

/**
 * `HasProperty`, then `Get`.
 * @param {i64} value an object
 * @param {f64} index an element's index
 * @returns {i64} the element, the hole when there is none
 */
function elementAt(value, index) {
	const name = f64Bits(index);
	const place = elementPlace(value, name);
	if (place !== 0) return load64(place);
	const top = protect(value);
	const key = toKey(name);
	protect(key);
	const held = has(value, key) ? get(value, key) : holeValue();
	unprotect(top);
	return held;
}

/**
 * `CreateDataPropertyOrThrow`.
 * @param {i64} target an object
 * @param {f64} index an element's index
 * @param {i64} held its value
 * @returns {void}
 */
function defineElement(target, index, held) {
	const object = low32(target);
	if (
		load32(object + OBJECT_CLASS) === CLASS_ARRAY &&
		(flagsOf(object) & NOT_FAST) === 0
	) {
		const count = load32(object + OBJECT_ELEMENT_COUNT);
		if (index < count) {
			touch(object);
			store64(load32(object + OBJECT_ELEMENTS) + (index | 0) * 8, held);
			return;
		}
		if (index === count && arrayLength(object) === index) {
			push(target, held);
			return;
		}
	}
	const top = protect(target);
	const key = toKey(f64Bits(index));
	protect(key);
	if (!defineData(target, key, held, PLAIN)) {
		fail(FAIL_REDEFINE, keyValue(key), target);
	}
	unprotect(top);
}

/**
 * `ArrayCreate`.
 * @param {f64} length its length, less than 2^32
 * @returns {i64} a new array of holes
 */
function newArrayOf(length) {
	if (length <= LAID_OUT) return newArray(length | 0, 0);
	const array = newArray(0, 0);
	setData(array, fromNumber(length));
	return array;
}

/**
 * @param {i64} array a fast array
 * @param {i32} count how many values to add at its end
 * @param {i32} from where they are
 * @returns {i32} its new length
 */
function pushAll(array, count, from) {
	const old = countOf(array);
	reserveElements(low32(array), old + count);
	touch(low32(array));
	copyBytes(elementsOf(array) + old * 8, from, count * 8);
	setCount(array, old + count);
	return old + count;
}

/**
 * @param {i64} value what an array holds at some place
 * @returns {i64} it, `undefined` for a hole
 */
function heldOf(value) {
	return value === holeValue() ? undefinedValue() : value;
}

/**
 * @param {i64} array a fast array
 * @returns {i64} its last element, taken off it
 */
function popElement(array) {
	const count = countOf(array);
	if (count === 0) return undefinedValue();
	const value = load64(elementsOf(array) + (count - 1) * 8);
	setCount(array, count - 1);
	return heldOf(value);
}

/**
 * @param {i64} array a fast array
 * @returns {i64} its first element, taken off it
 */
function shiftElement(array) {
	const count = countOf(array);
	if (count === 0) return undefinedValue();
	const elements = elementsOf(array);
	const value = load64(elements);
	copyBytes(elements, elements + 8, (count - 1) * 8);
	setCount(array, count - 1);
	return heldOf(value);
}

/**
 * @param {i64} array a fast array
 * @param {i32} from the first element to copy
 * @param {i32} to the one after the last
 * @returns {i64} a new array of them
 */
function sliceElements(array, from, to) {
	return to > from
		? newArray(to - from, elementsOf(array) + from * 8)
		: newArray(0, 0);
}

/**
 * @param {i64} array a fast array
 * @param {i32} at where to change it
 * @param {i32} removed how many elements to take off there
 * @param {i32} count how many values to put there
 * @param {i32} from where they are
 * @returns {void}
 */
function replaceElements(array, at, removed, count, from) {
	const old = countOf(array);
	const grown = old - removed + count;
	reserveElements(low32(array), grown);
	const place = elementsOf(array) + at * 8;
	if (count !== removed) {
		copyBytes(place + count * 8, place + removed * 8, (old - at - removed) * 8);
	}
	touch(low32(array));
	copyBytes(place, from, count * 8);
	setCount(array, grown);
}

/**
 * @param {i64} array a fast array
 * @param {i64} other another, or the same
 * @returns {void}
 */
function appendElements(array, other) {
	const count = countOf(other);
	reserveElements(low32(array), countOf(array) + count);
	pushAll(array, count, elementsOf(other));
}

/**
 * @param {i64} array a fast array
 * @param {i32} from the first index to look at
 * @returns {void}
 */
function fillHoles(array, from) {
	const elements = elementsOf(array);
	const count = countOf(array);
	for (let i = from; i < count; i++) {
		if (load64(elements + i * 8) === holeValue()) {
			store64(elements + i * 8, undefinedValue());
		}
	}
}

/**
 * @param {i64} array a fast array
 * @param {i64} value what is looked for
 * @param {f64} from the first index to look at
 * @returns {i32} the first index whose element is `===` to it, `-1` for none
 */
function findForward(array, value, from) {
	const count = countOf(array);
	if (from >= count) return -1;
	const elements = elementsOf(array);
	if (isNumber(value)) {
		const number = numberOf(value);
		for (let i = from | 0; i < count; i++) {
			// Every other kind of value is a NaN, which equals no number.
			if (numberOf(load64(elements + i * 8)) === number) return i;
		}
		return -1;
	}
	if (isString(value)) {
		const length = lengthOf(value);
		const atom = intern(value);
		for (let i = from | 0; i < count; i++) {
			const element = load64(elements + i * 8);
			if (
				element === atom ||
				(isString(element) &&
					lengthOf(element) === length &&
					intern(element) === atom)
			) {
				return i;
			}
		}
		return -1;
	}
	for (let i = from | 0; i < count; i++) {
		const element = load64(elements + i * 8);
		if (
			element === value ||
			(tagOf(value) === TAG_BIGINT && strictEquals(element, value))
		) {
			return i;
		}
	}
	return -1;
}

/**
 * `SameValueZero`.
 * @param {i64} first a value
 * @param {i64} second another
 * @returns {boolean} whether `includes` and `Map` say they are the same
 */
function sameValueZero(first, second) {
	return isNumber(first) && isNumber(second)
		? numberOf(first) === numberOf(second) || sameValue(first, second)
		: strictEquals(first, second);
}

/**
 * @param {i64} array a fast array
 * @returns {void}
 */
function reverseElements(array) {
	const elements = elementsOf(array);
	let first = 0;
	let last = countOf(array) - 1;
	while (first < last) {
		const value = load64(elements + first * 8);
		store64(elements + first * 8, load64(elements + last * 8));
		store64(elements + last * 8, value);
		first++;
		last--;
	}
}

/**
 * `join` of a fast array whose elements are no objects.
 * @param {i64} array the array
 * @param {i64} separator what goes between two of them, a string
 * @returns {i64} the string, the hole when an element is an object or a symbol
 */
function joinElements(array, separator) {
	const count = countOf(array);
	const elements = elementsOf(array);
	const texts = newArray(count, 0);
	const top = protect(texts);
	const places = elementsOf(texts);
	const between = textOf(separator);
	let isWide = load8(between + 8) === 2;
	/** @type {f64} */
	let length = 0;
	if (count > 1) length = lengthOf(separator) * (count - 1);
	for (let i = 0; i < count; i++) {
		const value = load64(elements + i * 8);
		if (value === holeValue() || isNullish(value)) continue;
		if (isObject(value) || isSymbol(value)) {
			unprotect(top);
			return holeValue();
		}
		const text = isString(value) ? value : primitiveText(value);
		store64(places + i * 8, text);
		length += lengthOf(text);
		if (load8(textOf(text) + 8) === 2) isWide = true;
	}
	if (length > MAXIMUM_STRING) {
		fail(FAIL_STRING_LENGTH, undefinedValue(), undefinedValue());
	}
	unprotect(top);
	const joined = stringNew(length | 0, isWide ? 2 : 1);
	const step = lengthOf(separator);
	let at = 0;
	for (let i = 0; i < count; i++) {
		if (i > 0 && step > 0) {
			writeText(joined, at, between);
			at += step;
		}
		const text = load64(places + i * 8);
		if (text === holeValue()) continue;
		writeText(joined, at, textOf(text));
		at += lengthOf(text);
	}
	return fromText(joined);
}

/**
 * A stable merge sort of values the program cannot reach.
 * @param {i64} values an array of them, without holes
 * @param {i64} keys an array of the strings they are compared by, or `undefined`
 * @param {i64} comparator what compares two of them, without keys
 * @returns {void}
 */
function sortValues(values, keys, comparator) {
	// Every value was there before, so what the sort moves needs no `touch`.
	const top = protect(values);
	protect(keys);
	protect(comparator);
	const count = countOf(values);
	const spare = newArray(count, 0);
	protect(spare);
	const spareKeys = isObject(keys) ? newArray(count, 0) : undefinedValue();
	protect(spareKeys);
	sortRange(values, keys, comparator, spare, spareKeys, 0, count);
	unprotect(top);
}

/**
 * @param {i64} values the values
 * @param {i64} keys their keys, or `undefined`
 * @param {i64} comparator what compares two of them
 * @param {i64} spare as many places
 * @param {i64} spareKeys as many for the keys, or `undefined`
 * @param {i32} from the first value to sort
 * @param {i32} to the one after the last
 * @returns {void}
 */
function sortRange(values, keys, comparator, spare, spareKeys, from, to) {
	if (to - from < 2) return;
	const middle = (from + to) >> 1;
	sortRange(values, keys, comparator, spare, spareKeys, from, middle);
	sortRange(values, keys, comparator, spare, spareKeys, middle, to);
	const compared = isObject(keys) ? keys : values;
	// Neither array changes its size, so their elements stay where they are.
	const places = elementsOf(values);
	const spares = elementsOf(spare);
	const comparedPlaces = elementsOf(compared);
	if (
		!isBefore(
			load64(comparedPlaces + middle * 8),
			load64(comparedPlaces + (middle - 1) * 8),
			comparator
		)
	) {
		return;
	}
	const bytes = (middle - from) * 8;
	copyBytes(spares + from * 8, places + from * 8, bytes);
	let left = from;
	let right = middle;
	let at = from;
	if (isObject(keys)) {
		const keySpares = elementsOf(spareKeys);
		copyBytes(keySpares + from * 8, comparedPlaces + from * 8, bytes);
		while (left < middle) {
			const isRight =
				right < to &&
				isBefore(
					load64(comparedPlaces + right * 8),
					load64(keySpares + left * 8),
					comparator
				);
			const source = isRight ? right : left;
			store64(
				places + at * 8,
				load64((isRight ? places : spares) + source * 8)
			);
			store64(
				comparedPlaces + at * 8,
				load64((isRight ? comparedPlaces : keySpares) + source * 8)
			);
			if (isRight) right++;
			else left++;
			at++;
		}
		return;
	}
	while (left < middle) {
		const isRight =
			right < to &&
			isBefore(
				load64(places + right * 8),
				load64(spares + left * 8),
				comparator
			);
		store64(
			places + at * 8,
			isRight ? load64(places + right * 8) : load64(spares + left * 8)
		);
		if (isRight) right++;
		else left++;
		at++;
	}
}

/**
 * @param {i64} second a value, a string without a comparator
 * @param {i64} first the one before it
 * @param {i64} comparator what compares them, or `undefined`
 * @returns {boolean} whether the second belongs before the first
 */
function isBefore(second, first, comparator) {
	if (!isObject(comparator)) {
		return stringCompare(textOf(second), textOf(first)) < 0;
	}
	const result = callWith(
		comparator,
		undefinedValue(),
		2,
		first,
		second,
		undefinedValue(),
		undefinedValue()
	);
	return (isNumber(result) ? numberOf(result) : toNumber(result)) > 0;
}

module.exports = {
	appendElements,
	countOf,
	defineElement,
	elementAt,
	fillHoles,
	findForward,
	hasPlainSpecies,
	joinElements,
	lengthOfObject,
	newArrayOf,
	popElement,
	pushAll,
	replaceElements,
	reverseElements,
	sameValueZero,
	shiftElement,
	sliceElements,
	sortValues
};
