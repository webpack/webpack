/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What `library/strings.js` and `library/numbers.js` ask of `strings.js` and
 * `numerals.js`, taking and giving values. A position is one the library has
 * already brought within the string.
 */

/** @import { f64, i32, i64 } from "../ironclad.d.ts" */

const {
	copy16,
	copyBytes,
	f64Bits,
	f64FromBits,
	load16,
	load32,
	load64,
	load8,
	low32,
	store16,
	store32
} = require("../memory");
const {
	parseDecimal,
	parseInteger,
	stringFixed,
	stringFromNumber,
	stringPrecision
} = require("../numerals");
const {
	stringCodePointAt,
	stringCompare,
	stringEndsWith,
	stringFromCodePoint,
	stringIndexOf,
	stringLastIndexOf,
	stringNew,
	stringRelease,
	stringRepeat,
	stringSetUnit,
	stringSlice,
	stringStartsWith,
	stringTrim
} = require("../strings");
const {
	OBJECT_ELEMENTS,
	fromText,
	fromUnit,
	lengthOf,
	newText,
	numberOf,
	textOf
} = require("./cells");
const { dataOf, newArray, push } = require("./objects");
const { remainder } = require("./operators");

// `CHARACTERS` of `strings.js`.
const CHARACTERS = 12;

/**
 * @param {i32} text a string of `strings.js`
 * @param {i32} index a position in it
 * @returns {i32} the unit there
 */
function unitIn(text, index) {
	if (load8(text + 8) === 1) return load8(text + CHARACTERS + index);
	return load16(text + CHARACTERS + index * 2);
}

/**
 * @param {i64} value a string
 * @param {i32} index a position in it
 * @returns {f64} the unit there
 */
function unitAt(value, index) {
	return unitIn(textOf(value), index);
}

/**
 * @param {i64} value a string
 * @param {i32} index a position in it
 * @returns {f64} the code point there, a surrogate pair read whole
 */
function pointAt(value, index) {
	return stringCodePointAt(textOf(value), index);
}

/**
 * @param {i64} value a string
 * @param {i32} index a position in it
 * @returns {i64} the unit there, as a string
 */
function unitTextAt(value, index) {
	return fromUnit(unitIn(textOf(value), index));
}

/**
 * @param {i32} text a string of `strings.js`
 * @param {i32} from a position in it
 * @param {i32} to another, not before it
 * @returns {i32} what is between them, for `fromText`
 */
function sliceUnits(text, from, to) {
	const width = load8(text + 8);
	const slice = newText(to - from, width);
	const source = text + CHARACTERS + from * width;
	const target = slice + CHARACTERS;
	const bytes = (to - from) * width;
	// What a cell holds takes a multiple of 16 bytes, and one may read past a text.
	if (bytes <= 4) {
		store32(target, load32(source));
	} else if (bytes > 256) {
		copyBytes(target, source, bytes);
	} else {
		for (let i = 0; i < bytes - 16; i += 16) copy16(target + i, source + i);
		// The last 16 overlap those before.
		const last = bytes > 16 ? bytes - 16 : 0;
		copy16(target + last, source + last);
	}
	return slice;
}

/**
 * @param {i64} value a string
 * @param {i32} from a position in it
 * @param {i32} to another, not before it
 * @returns {i64} what is between them
 */
function sliceText(value, from, to) {
	const count = to - from;
	if (count === lengthOf(value)) return value;
	if (count === 1) return unitTextAt(value, from);
	return fromText(sliceUnits(textOf(value), from, to));
}

/**
 * @param {i64} value a string
 * @param {i64} search what to find
 * @param {i32} from where to start
 * @returns {f64} where it first is, `-1` when nowhere
 */
function findText(value, search, from) {
	return stringIndexOf(textOf(value), textOf(search), from);
}

/**
 * @param {i64} value a string
 * @param {i64} search what to find
 * @param {i32} from the last place to try
 * @returns {f64} where it last is, `-1` when nowhere
 */
function findLastText(value, search, from) {
	return stringLastIndexOf(textOf(value), textOf(search), from);
}

/**
 * @param {i64} value a string
 * @param {i64} search what may be in it
 * @param {i32} position where
 * @returns {boolean} whether it is there
 */
function isTextAt(value, search, position) {
	return stringStartsWith(textOf(value), textOf(search), position);
}

/**
 * @param {i64} value a string
 * @param {i64} search what may be in it
 * @param {i32} end where it ends
 * @returns {boolean} whether it ends there
 */
function isTextBefore(value, search, end) {
	return stringEndsWith(textOf(value), textOf(search), end);
}

/**
 * @param {i64} value a string
 * @param {i32} sides `1` for its start, `2` for its end, `3` for both
 * @returns {i64} it without the white space there
 */
function trimText(value, sides) {
	const trimmed = stringTrim(
		textOf(value),
		(sides & 1) !== 0,
		(sides & 2) !== 0
	);
	return fromText(trimmed);
}

/**
 * @param {i64} value a string
 * @param {i32} count how many times, the result no longer than a string can be
 * @returns {i64} it that many times
 */
function repeatText(value, count) {
	return count === 1 ? value : fromText(stringRepeat(textOf(value), count));
}

/**
 * @param {i64} first a string
 * @param {i64} second another
 * @returns {f64} below, at or above `0` as the first comes before, is the same or comes after, unit by unit
 */
function compareText(first, second) {
	return stringCompare(textOf(first), textOf(second));
}

/**
 * @param {i32} point a code point
 * @returns {i64} a string of it
 */
function textOfPoint(point) {
	return point < 256 ? fromUnit(point) : fromText(stringFromCodePoint(point));
}

/**
 * @param {i64} units an array of numbers the program cannot reach
 * @returns {i64} a string of them, each wrapped to 16 bits
 */
function textOfUnits(units) {
	const count = numberOf(dataOf(units)) | 0;
	const elements = load32(low32(units) + OBJECT_ELEMENTS);
	if (count === 1) {
		return fromUnit((numberOf(load64(elements)) | 0) & 0xffff);
	}
	let every = 0;
	for (let i = 0; i < count; i++) {
		every |= (numberOf(load64(elements + i * 8)) | 0) & 0xffff;
	}
	const width = every > 255 ? 2 : 1;
	const text = newText(count, width);
	for (let i = 0; i < count; i++) {
		const unit = (numberOf(load64(elements + i * 8)) | 0) & 0xffff;
		if (width === 1) stringSetUnit(text, i, unit);
		else store16(text + CHARACTERS + i * 2, unit);
	}
	return fromText(text);
}

/**
 * @param {i64} value a string
 * @param {i64} separator what separates its parts
 * @param {f64} limit the most parts wanted, above zero
 * @returns {i64} an array of them; between two units each when it is empty
 */
function splitText(value, separator, limit) {
	const parts = newArray(0, 0);
	const length = lengthOf(value);
	const step = lengthOf(separator);
	const text = textOf(value);
	/** @type {f64} */
	let count = 0;
	if (step === 0) {
		for (let i = 0; i < length && count < limit; i++) {
			push(parts, fromUnit(unitIn(text, i)));
			count++;
		}
		return parts;
	}
	const search = textOf(separator);
	let from = 0;
	while (count < limit) {
		const at = stringIndexOf(text, search, from);
		push(parts, sliceText(value, from, at < 0 ? length : at));
		count++;
		if (at < 0) break;
		from = at + step;
	}
	return parts;
}

/**
 * @param {i64} value a string
 * @param {i32} from where to look from
 * @returns {f64} where the first surrogate without its other half is, `-1` when nowhere
 */
function findLoneSurrogate(value, from) {
	const text = textOf(value);
	if (load8(text + 8) === 1) return -1;
	const length = lengthOf(value);
	let i = from;
	while (i < length) {
		const unit = unitIn(text, i);
		if ((unit & 0xf800) !== 0xd800) {
			i++;
		} else if (
			unit < 0xdc00 &&
			i + 1 < length &&
			(unitIn(text, i + 1) & 0xfc00) === 0xdc00
		) {
			i += 2;
		} else {
			return i;
		}
	}
	return -1;
}

/**
 * @param {i64} value a string
 * @param {i32} from where some digits may be
 * @param {i32} count how many, at most four
 * @returns {f64} the number they write in hexadecimal, `-1` when they are not all there
 */
function readHexadecimal(value, from, count) {
	if (from + count > lengthOf(value)) return -1;
	const text = textOf(value);
	let number = 0;
	for (let i = from; i < from + count; i++) {
		const unit = unitIn(text, i);
		const letter = unit | 32;
		if (unit >= 48 && unit <= 57) number = number * 16 + unit - 48;
		else if (letter >= 97 && letter <= 102) number = number * 16 + letter - 87;
		else return -1;
	}
	return number;
}

/**
 * `parseInt` of a string.
 * @param {i64} value a string
 * @param {i32} radix the radix, `0` for none
 * @returns {f64} the integer
 */
function parseIntegerText(value, radix) {
	return parseInteger(textOf(value), radix);
}

/**
 * `parseFloat` of a string.
 * @param {i64} value a string
 * @returns {f64} the number
 */
function parseDecimalText(value) {
	return parseDecimal(textOf(value));
}

/**
 * @param {f64} value a number
 * @param {i32} digits how many digits after the point, 0 to 100
 * @returns {i64} what `toFixed` writes
 */
function fixedText(value, digits) {
	return fromText(stringFixed(value, digits));
}

/**
 * @param {f64} value a number
 * @param {i32} digits how many significant digits, 1 to 100, 101 for `toExponential`
 * @returns {i64} what `toPrecision` writes
 */
function precisionText(value, digits) {
	return fromText(stringPrecision(value, digits));
}

// How `radixText` lays a number out: room for its integer, then its fraction.
const POINT_PLACE = 1100;
const RADIX_UNITS = 2200;

/**
 * @param {i32} digit a digit below 36
 * @returns {i32} its unit
 */
function unitOfDigit(digit) {
	return digit < 10 ? digit + 48 : digit + 87;
}

/**
 * `toString(radix)`, with as many digits after the point as V8 writes: until
 * what is left is less than half the distance to the next double.
 * @param {f64} value a number
 * @param {i32} radix a radix from 2 to 36, not 10
 * @returns {i64} it in that radix
 */
function radixText(value, radix) {
	if (value !== value || Math.abs(value) === Infinity || value === 0) {
		return fromText(stringFromNumber(value));
	}
	const magnitude = Math.abs(value);
	/** @type {f64} */
	const base = radix;
	const units = stringNew(RADIX_UNITS, 1);
	let end = POINT_PLACE;
	let integer = Math.floor(magnitude);
	let fraction = magnitude - integer;
	const above = f64FromBits(f64Bits(magnitude) + BigInt(1));
	let delta = Math.max(0.5 * (above - magnitude), 5e-324);
	if (fraction >= delta) {
		stringSetUnit(units, end++, 46);
		do {
			fraction *= base;
			delta *= base;
			const digit = fraction | 0;
			stringSetUnit(units, end++, unitOfDigit(digit));
			fraction -= digit;
			const isUp = fraction > 0.5 || (fraction === 0.5 && (digit & 1) !== 0);
			if (isUp && fraction + delta > 1) {
				// Round up, carrying over the digits that become zero.
				for (;;) {
					end--;
					if (end === POINT_PLACE) {
						integer += 1;
						break;
					}
					const unit = unitIn(units, end);
					const last = unit > 57 ? unit - 87 : unit - 48;
					if (last + 1 < radix) {
						stringSetUnit(units, end++, unitOfDigit(last + 1));
						break;
					}
				}
				break;
			}
		} while (fraction >= delta);
	}
	let start = POINT_PLACE;
	while (integer / base >= 9007199254740992) {
		integer /= base;
		stringSetUnit(units, --start, 48);
	}
	do {
		const rest = remainder(integer, base);
		stringSetUnit(units, --start, unitOfDigit(rest | 0));
		integer = (integer - rest) / base;
	} while (integer > 0);
	if (value < 0) stringSetUnit(units, --start, 45);
	const text = stringSlice(units, start, end);
	stringRelease(units);
	return fromText(text);
}

module.exports = {
	compareText,
	findLastText,
	findLoneSurrogate,
	findText,
	fixedText,
	isTextAt,
	isTextBefore,
	parseDecimalText,
	parseIntegerText,
	pointAt,
	precisionText,
	radixText,
	readHexadecimal,
	repeatText,
	sliceText,
	splitText,
	textOfPoint,
	textOfUnits,
	trimText,
	unitAt,
	unitTextAt
};
