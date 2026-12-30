/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Strings as bytes and back, for `library/node/`: UTF-8, UTF-16 and one byte a
 * unit. The library has already brought every place within its view.
 */

/** @import { f64, i32, i64 } from "../ironclad.d.ts" */

const { copyBytes, load16, load8, store16, store8 } = require("../memory");
const { stringNew } = require("../strings");
const { bytesOf, viewOffset } = require("./buffers");
const { fromText, lengthOf, textOf, undefinedValue } = require("./cells");
const { dataOf } = require("./objects");

// `CHARACTERS` of `strings.js`.
const CHARACTERS = 12;
const REPLACEMENT = 0xfffd;
// What a sequence of UTF-8 that stands for nothing decodes to.
const BROKEN = -1;

/**
 * @param {i64} view a typed array
 * @returns {i32} where its bytes are, until the program goes on
 */
function viewBytes(view) {
	return bytesOf(dataOf(view)) + viewOffset(view);
}

/**
 * @param {i32} text a string of `strings.js`
 * @param {i32} index a position in it
 * @param {i32} length how long it is
 * @returns {i32} the code point there, `0xfffd` for half of a pair
 */
function scalarAt(text, index, length) {
	if (load8(text + 8) === 1) return load8(text + CHARACTERS + index);
	const unit = load16(text + CHARACTERS + index * 2);
	if ((unit & 0xf800) !== 0xd800) return unit;
	if (unit < 0xdc00 && index + 1 < length) {
		const next = load16(text + CHARACTERS + index * 2 + 2);
		if ((next & 0xfc00) === 0xdc00) {
			return 0x10000 + ((unit - 0xd800) << 10) + (next - 0xdc00);
		}
	}
	return REPLACEMENT;
}

/**
 * @param {i32} point a code point
 * @returns {i32} how many bytes of UTF-8 it takes
 */
function sizeOfPoint(point) {
	if (point < 0x80) return 1;
	if (point < 0x800) return 2;
	return point < 0x10000 ? 3 : 4;
}

/**
 * @param {i64} value a string
 * @returns {f64} how many bytes of UTF-8 it takes
 */
function utf8Length(value) {
	const text = textOf(value);
	const length = lengthOf(value);
	/** @type {f64} */
	let bytes = 0;
	for (let i = 0; i < length; i++) {
		const point = scalarAt(text, i, length);
		bytes += sizeOfPoint(point);
		if (point > 0xffff) i++;
	}
	return bytes;
}

/**
 * Writes a string's first characters as UTF-8, each one whole.
 * @param {i64} value the string
 * @param {i64} view a typed array of bytes
 * @param {i32} offset where in it
 * @param {i32} count how many bytes there is room for
 * @returns {f64} how many bytes were written
 */
function writeUtf8(value, view, offset, count) {
	const text = textOf(value);
	const length = lengthOf(value);
	const start = viewBytes(view) + offset;
	let at = start;
	const end = start + count;
	for (let i = 0; i < length; i++) {
		const point = scalarAt(text, i, length);
		const size = sizeOfPoint(point);
		if (size > end - at) break;
		if (size === 1) {
			store8(at, point);
		} else if (size === 2) {
			store8(at, 0xc0 | (point >> 6));
			store8(at + 1, 0x80 | (point & 63));
		} else if (size === 3) {
			store8(at, 0xe0 | (point >> 12));
			store8(at + 1, 0x80 | ((point >> 6) & 63));
			store8(at + 2, 0x80 | (point & 63));
		} else {
			store8(at, 0xf0 | (point >> 18));
			store8(at + 1, 0x80 | ((point >> 12) & 63));
			store8(at + 2, 0x80 | ((point >> 6) & 63));
			store8(at + 3, 0x80 | (point & 63));
			i++;
		}
		at += size;
	}
	return at - start;
}

/**
 * @param {i32} at where a sequence of UTF-8 starts
 * @param {i32} end where the bytes end
 * @returns {i32} how many bytes belong together there: a character, or what is replaced at once
 */
function sequenceLength(at, end) {
	const first = load8(at);
	const needed =
		first < 0xc2
			? 1
			: first < 0xe0
				? 2
				: first < 0xf0
					? 3
					: first < 0xf5
						? 4
						: 1;
	for (let i = 1; i < needed; i++) {
		if (at + i >= end) return i;
		const byte = load8(at + i);
		// The second byte rules out what is too long, a surrogate or past the last point.
		const least =
			i > 1 ? 0x80 : first === 0xe0 ? 0xa0 : first === 0xf0 ? 0x90 : 0x80;
		const most =
			i > 1 ? 0xbf : first === 0xed ? 0x9f : first === 0xf4 ? 0x8f : 0xbf;
		if (byte < least || byte > most) return i;
	}
	return needed;
}

/**
 * @param {i32} at where a sequence of UTF-8 starts
 * @param {i32} size what `sequenceLength` says of it
 * @returns {i32} the code point it stands for, `BROKEN` for none
 */
function pointOfSequence(at, size) {
	const first = load8(at);
	if (first < 0x80) return first;
	if (first < 0xc2 || first > 0xf4) return BROKEN;
	if (size !== (first < 0xe0 ? 2 : first < 0xf0 ? 3 : 4)) return BROKEN;
	const second = load8(at + 1) & 63;
	if (size === 2) return ((first & 31) << 6) | second;
	const third = load8(at + 2) & 63;
	if (size === 3) return ((first & 15) << 12) | (second << 6) | third;
	return (
		((first & 7) << 18) | (second << 12) | (third << 6) | (load8(at + 3) & 63)
	);
}

/**
 * @param {i64} view a typed array of bytes
 * @param {i32} from a place in it
 * @param {i32} to another, not before it
 * @param {boolean} isFatal whether bytes that are no UTF-8 are refused rather than replaced
 * @returns {i64} what is between them as a string, `undefined` when refused
 */
function readUtf8(view, from, to, isFatal) {
	const start = viewBytes(view) + from;
	const end = viewBytes(view) + to;
	let units = 0;
	let isWide = false;
	let at = start;
	while (at < end) {
		if (load8(at) < 0x80) {
			units++;
			at++;
			continue;
		}
		const size = sequenceLength(at, end);
		const point = pointOfSequence(at, size);
		if (point === BROKEN && isFatal) return undefinedValue();
		if (point === BROKEN || point > 255) isWide = true;
		units += point > 0xffff ? 2 : 1;
		at += size;
	}
	const text = stringNew(units, isWide ? 2 : 1);
	const characters = text + CHARACTERS;
	if (units === to - from && !isWide) {
		copyBytes(characters, start, units);
		return fromText(text);
	}
	let unit = 0;
	at = start;
	while (at < end) {
		const size = load8(at) < 0x80 ? 1 : sequenceLength(at, end);
		let point = pointOfSequence(at, size);
		at += size;
		if (point === BROKEN) point = REPLACEMENT;
		if (!isWide) {
			store8(characters + unit++, point);
		} else if (point > 0xffff) {
			store16(characters + unit * 2, 0xd7c0 + (point >> 10));
			store16(characters + unit * 2 + 2, 0xdc00 | (point & 0x3ff));
			unit += 2;
		} else {
			store16(characters + unit++ * 2, point);
		}
	}
	return fromText(text);
}

/**
 * @param {i64} view a typed array of bytes
 * @param {i32} from a place in it
 * @param {i32} count how many units
 * @param {i32} width how many bytes each takes, `1` or `2`, the low one first
 * @returns {i64} a string of them
 */
function readUnits(view, from, count, width) {
	const start = viewBytes(view) + from;
	let isWide = false;
	if (width === 2) {
		for (let i = 0; i < count && !isWide; i++) {
			if (load8(start + i * 2 + 1) !== 0) isWide = true;
		}
	}
	const text = stringNew(count, isWide ? 2 : 1);
	const characters = text + CHARACTERS;
	if (width === 1 || isWide) {
		copyBytes(characters, start, count * width);
	} else {
		for (let i = 0; i < count; i++) {
			store8(characters + i, load8(start + i * 2));
		}
	}
	return fromText(text);
}

/**
 * @param {i64} value a string
 * @param {i64} view a typed array of bytes
 * @param {i32} offset where in it the string's units go
 * @param {i32} count how many units, no more than the string has
 * @param {i32} width how many bytes of each, `1` or `2`, the low one first
 * @returns {void}
 */
function writeUnits(value, view, offset, count, width) {
	const text = textOf(value);
	const start = viewBytes(view) + offset;
	const isWide = load8(text + 8) === 2;
	for (let i = 0; i < count; i++) {
		const unit = isWide
			? load16(text + CHARACTERS + i * 2)
			: load8(text + CHARACTERS + i);
		store8(start + i * width, unit & 255);
		if (width === 2) store8(start + i * 2 + 1, unit >> 8);
	}
}

module.exports = {
	readUnits,
	readUtf8,
	utf8Length,
	viewBytes,
	writeUnits,
	writeUtf8
};
