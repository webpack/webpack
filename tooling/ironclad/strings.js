/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Strings for compiled programs, written in ironclad's subset over linear
 * memory. A string is immutable and reference counted: its count, length and
 * width (1 byte per character when every one fits, else 2), then its characters.
 */

/** @import { i32 } from "./ironclad.d.ts" */

const {
	allocate,
	allocateInRegion,
	allocatePermanent,
	blockSize,
	release
} = require("./heap");
const {
	copy16,
	copyBytes,
	differing16,
	find16,
	find8,
	findPair16,
	findPair8,
	load16,
	load32,
	load8,
	store16,
	store32,
	store8,
	trap
} = require("./memory");

// The header's fields, by offset; a literal's count is `-1`, never freed.
const LENGTH = 4;
// The width is the low byte; the others hold the hash, `0` until a table asks.
const WIDTH = 8;
const CHARACTERS = 12;
const LITERAL = -1;
// The word after the heap's free lists: the table of one-unit strings.
const STRING_TABLE = 344;
// What `slice` gets for an end left out: past any string's end.
const TO_END = 2147483647;
// A slice longer than this comes from the heap's region. Shorter ones are
// left out: a program may cache them, and one cached block keeps its chunk.
const REGION_SLICE = 12;
// Up to this many bytes, `copyUnits` copies words itself.
const LONG_COPY = 256;

/**
 * @param {i32} length how many characters
 * @param {i32} width bytes per character, 1 or 2
 * @returns {i32} a new string with a count of one, its characters not yet written
 */
function stringNew(length, width) {
	const text = allocate(CHARACTERS + length * width);
	if (text === 0) trap();
	store32(text, 1);
	store32(text + LENGTH, length);
	store32(text + WIDTH, width);
	return text;
}

/**
 * `stringNew` in the heap's region, for a string likely released with the
 * others made near it, as a parse's tokens are.
 * @param {i32} length how many characters
 * @param {i32} width bytes per character, 1 or 2
 * @returns {i32} a new string with a count of one, its characters not yet written
 */
function stringInRegion(length, width) {
	const text = allocateInRegion(CHARACTERS + length * width);
	if (text === 0) trap();
	store32(text, 1);
	store32(text + LENGTH, length);
	store32(text + WIDTH, width);
	return text;
}

/**
 * A one-byte unit as a string made once and never freed, as V8 keeps a table
 * of them: `"a"` sliced from a name costs no allocation.
 * @param {i32} unit a unit below 256
 * @returns {i32} its string, counted as a literal
 */
function stringOfByte(unit) {
	let table = load32(STRING_TABLE);
	if (table === 0) {
		table = allocatePermanent(256 * 4);
		if (table === 0) trap();
		for (let i = 0; i < 256; i++) store32(table + i * 4, 0);
		store32(STRING_TABLE, table);
	}
	let single = load32(table + unit * 4);
	if (single === 0) {
		single = allocatePermanent(CHARACTERS + 1);
		if (single === 0) trap();
		store32(single, LITERAL);
		store32(single + LENGTH, 1);
		store32(single + WIDTH, 1);
		store8(single + CHARACTERS, unit);
		store32(table + unit * 4, single);
	}
	return single;
}

/**
 * Writes a unit of a new one-byte string, before anything reads it.
 * @param {i32} text a string `stringNew` made one byte a unit
 * @param {i32} index where
 * @param {i32} code the unit, below 256
 * @returns {void}
 */
function stringSetUnit(text, index, code) {
	store8(text + CHARACTERS + index, code);
}

/**
 * Takes one more reference; an absent string, `0`, has none to count.
 * @param {i32} text a string, or `0` for none
 * @returns {void}
 */
function stringRetain(text) {
	if (text === 0) return;
	const count = load32(text);
	if (count > 0) store32(text, count + 1);
}

/**
 * Lets go of one reference; the last one frees the string.
 * @param {i32} text a string, or `0` for none
 * @returns {void}
 */
function stringRelease(text) {
	if (text === 0) return;
	const count = load32(text);
	if (count === 1) {
		release(text);
	} else if (count > 1) {
		store32(text, count - 1);
	}
}

/**
 * @param {i32} text a string
 * @returns {i32} how many characters it has
 */
function stringLength(text) {
	return load32(text + LENGTH);
}

/**
 * @param {i32} text a string
 * @param {i32} index a position, in range
 * @returns {i32} the UTF-16 unit there
 */
function unitAt(text, index) {
	if (load8(text + WIDTH) === 1) return load8(text + CHARACTERS + index);
	return load16(text + CHARACTERS + index * 2);
}

/**
 * @param {i32} text a string
 * @param {i32} index a position
 * @returns {i32} the UTF-16 unit there, `0` at the length, where a scan
 * stops; further out of range stops the program
 */
function stringCharCodeAt(text, index) {
	const length = load32(text + LENGTH);
	// In range first: one compare for nearly every read.
	if (index >>> 0 < length >>> 0) return unitAt(text, index);
	if (index !== length) trap();
	return 0;
}

/**
 * Kept small enough to inline: most comparisons end at the address or the length.
 * @param {i32} first a string
 * @param {i32} second another
 * @returns {boolean} whether they have the same characters
 */
function stringEquals(first, second) {
	if (first === second) return true;
	if (load32(first + LENGTH) !== load32(second + LENGTH)) return false;
	return sameUnits(first, second);
}

/**
 * @param {i32} first a string
 * @param {i32} second another of its length
 * @returns {boolean} whether they have the same characters
 */
function sameUnits(first, second) {
	const length = load32(first + LENGTH);
	const width = load8(first + WIDTH);
	if (width !== load8(second + WIDTH)) {
		for (let i = 0; i < length; i++) {
			if (unitAt(first, i) !== unitAt(second, i)) return false;
		}
		return true;
	}
	return sameBytes(first + CHARACTERS, second + CHARACTERS, length * width);
}

/**
 * @param {i32} left where some bytes start
 * @param {i32} right where others do
 * @param {i32} count how many
 * @returns {boolean} whether they are the same
 */
function sameBytes(left, right, count) {
	// A vector read past the end stays in the memory, and its bits are cut off.
	return count <= 16
		? (differing16(left, right) & ((1 << count) - 1)) === 0
		: sameLongBytes(left, right, count);
}

/**
 * @param {i32} left where some bytes start
 * @param {i32} right where others do
 * @param {i32} count how many, past 16
 * @returns {boolean} whether they are the same
 */
function sameLongBytes(left, right, count) {
	for (let i = 0; i < count - 16; i += 16) {
		if (differing16(left + i, right + i) !== 0) return false;
	}
	// The last 16 overlap those before.
	return differing16(left + count - 16, right + count - 16) === 0;
}

/**
 * Orders two strings as JavaScript's `<` does: unit by unit, a prefix first.
 * @param {i32} first a string
 * @param {i32} second another
 * @returns {i32} below 0 when `first` comes first, 0 when they are equal, above 0 when it comes after
 */
function stringCompare(first, second) {
	const firstLength = load32(first + LENGTH);
	const secondLength = load32(second + LENGTH);
	const shorter = firstLength < secondLength ? firstLength : secondLength;
	for (let i = 0; i < shorter; i++) {
		const difference = unitAt(first, i) - unitAt(second, i);
		if (difference !== 0) return difference;
	}
	return firstLength - secondLength;
}

/**
 * @param {i32} text a string
 * @param {i32} index a position, in range
 * @returns {i32} how many units the code point there takes: 2 for a surrogate pair, else 1
 */
function stringPointLength(text, index) {
	const unit = unitAt(text, index);
	if (unit < 0xd800 || unit > 0xdbff || index + 1 >= load32(text + LENGTH)) {
		return 1;
	}
	const next = unitAt(text, index + 1);
	return next >= 0xdc00 && next <= 0xdfff ? 2 : 1;
}

/**
 * Four units at a time, so equal strings hash alike whatever their width.
 * @param {i32} text a string
 * @returns {i32} a hash of its units
 */
function computeHash(text) {
	const length = load32(text + LENGTH);
	const narrow = load8(text + WIDTH) === 1;
	let hash = length;
	let i = 0;
	for (; i + 4 <= length; i += 4) {
		const word = narrow
			? load32(text + CHARACTERS + i)
			: unitAt(text, i) ^
				(unitAt(text, i + 1) << 8) ^
				(unitAt(text, i + 2) << 16) ^
				(unitAt(text, i + 3) << 24);
		hash = Math.imul(hash ^ word, -1640531535);
		// The high bits, which every unit reaches, into the low ones a bucket uses.
		hash ^= hash >>> 15;
	}
	let rest = 0;
	for (; i < length; i++) rest = (rest << 8) ^ unitAt(text, i);
	hash = Math.imul(hash ^ rest, -1640531535);
	return hash ^ (hash >>> 15);
}

/**
 * @param {i32} text a string whose hash is not kept yet
 * @returns {i32} it, kept beside the width: 24 bits and never `0`
 */
function keepHash(text) {
	const computed = computeHash(text) >>> 8;
	const hash = computed === 0 ? 1 : computed;
	store32(text + WIDTH, (hash << 8) | load8(text + WIDTH));
	return hash;
}

/**
 * Its hash, computed once: a name is looked up many times.
 * @param {i32} text a string
 * @returns {i32} its hash, 24 bits and never `0`
 */
function stringHash(text) {
	const hash = load32(text + WIDTH) >>> 8;
	return hash === 0 ? keepHash(text) : hash;
}

/**
 * @param {i32} from a string to copy from
 * @param {i32} start its first character to copy
 * @param {i32} count how many characters
 * @param {i32} to a new string to write into
 * @param {i32} at where in it
 * @returns {void}
 */
function copyUnits(from, start, count, to, at) {
	const width = load8(to + WIDTH);
	if (width !== load8(from + WIDTH)) {
		// Only a wider string takes in one of another width.
		for (let i = 0; i < count; i++) {
			store16(to + CHARACTERS + (at + i) * 2, unitAt(from, start + i));
		}
		return;
	}
	const bytes = count * width;
	const source = from + CHARACTERS + start * width;
	const target = to + CHARACTERS + at * width;
	// A short run costs less than calling the engine's copy.
	if (bytes > LONG_COPY) {
		copyBytes(target, source, bytes);
	} else if (bytes >= 16) {
		for (let i = 0; i < bytes - 16; i += 16) copy16(target + i, source + i);
		// The last 16 overlap those before.
		copy16(target + bytes - 16, source + bytes - 16);
	} else if (bytes < 4) {
		for (let i = 0; i < bytes; i++) store8(target + i, load8(source + i));
	} else {
		for (let i = 0; i < bytes - 4; i += 4) {
			store32(target + i, load32(source + i));
		}
		// The last word overlaps the one before it.
		store32(target + bytes - 4, load32(source + bytes - 4));
	}
}

/**
 * @param {i32} first a string
 * @param {i32} second another
 * @returns {i32} a reference to a string, the two one after the other, as wide as the wider
 */
function stringConcat(first, second) {
	const firstLength = load32(first + LENGTH);
	const secondLength = load32(second + LENGTH);
	// With nothing to join, the other string is the result, one more reference to it.
	if (firstLength === 0 || secondLength === 0) {
		const whole = firstLength === 0 ? second : first;
		stringRetain(whole);
		return whole;
	}
	const firstWidth = load8(first + WIDTH);
	const secondWidth = load8(second + WIDTH);
	const width = firstWidth > secondWidth ? firstWidth : secondWidth;
	const text = stringNew(firstLength + secondLength, width);
	copyUnits(first, 0, firstLength, text, 0);
	copyUnits(second, 0, secondLength, text, firstLength);
	return text;
}

/**
 * `first += second`: the reference to `first` is given up for the result. Held
 * alone, with room left in its block, `first` grows in place, as Rust's
 * `String::push_str` does; a block's size class doubles past 1024 bytes.
 * @param {i32} first a string, its reference given up
 * @param {i32} second another
 * @returns {i32} a string, the two one after the other
 */
function stringAppend(first, second) {
	const firstLength = load32(first + LENGTH);
	const secondLength = load32(second + LENGTH);
	const width = load8(first + WIDTH);
	if (
		load32(first) === 1 &&
		width >= load8(second + WIDTH) &&
		CHARACTERS + (firstLength + secondLength) * width <= blockSize(first)
	) {
		copyUnits(second, 0, secondLength, first, firstLength);
		store32(first + LENGTH, firstLength + secondLength);
		// Its hash was the shorter string's.
		store32(first + WIDTH, width);
		return first;
	}
	const text = stringConcat(first, second);
	stringRelease(first);
	return text;
}

/**
 * @param {i32} index an index as `slice` takes it, negative from the end
 * @param {i32} length the string's length
 * @returns {i32} the index, within the string
 */
function relativeIndex(index, length) {
	if (index < 0) return index + length < 0 ? 0 : index + length;
	return index > length ? length : index;
}

/**
 * @param {i32} text a string
 * @param {i32} start where the slice starts
 * @param {i32} end where it ends, `TO_END` for the string's end
 * @returns {i32} a string, as `String.prototype.slice` gives: one unit below 256 the shared `stringOfByte`
 */
function stringSlice(text, start, end) {
	const length = load32(text + LENGTH);
	const from = relativeIndex(start, length);
	const to = relativeIndex(end, length);
	const count = to > from ? to - from : 0;
	if (count === 1 && unitAt(text, from) < 256) {
		return stringOfByte(unitAt(text, from));
	}
	const width = load8(text + WIDTH);
	const slice =
		count > REGION_SLICE
			? stringInRegion(count, width)
			: stringNew(count, width);
	const source = text + CHARACTERS + from * width;
	const bytes = count * width;
	// A block holds at least 16 bytes, and 32 past that, and one may read past a
	// string's end: a short slice is one load and store of a word or a vector.
	if (bytes <= 4) store32(slice + CHARACTERS, load32(source));
	else if (bytes <= 16) copy16(slice + CHARACTERS, source);
	else copyUnits(text, from, count, slice, 0);
	return slice;
}

/**
 * `stringIndexOf` of one unit, as a scan to the next `<` or `&` looks for.
 * @param {i32} text a string
 * @param {i32} unit the unit to find
 * @param {i32} from where to start
 * @returns {i32} where it first is, at `from` or after, `-1` when nowhere
 */
function stringIndexOfUnit(text, unit, from) {
	const length = load32(text + LENGTH);
	const start = from < 0 ? 0 : from;
	if (start >= length) return -1;
	let found = -1;
	if (load8(text + WIDTH) !== 1) {
		found = find16(text + CHARACTERS + start * 2, length - start, unit);
	} else if (unit <= 0xff) {
		// A unit past one byte is in no one-byte string; the vector compares bytes.
		found = find8(text + CHARACTERS + start, length - start, unit);
	}
	return found < 0 ? -1 : start + found;
}

/**
 * @param {i32} text a string
 * @param {i32} search what to find
 * @param {i32} from where to start
 * @returns {i32} where `search` first starts, at `from` or after, `-1` when nowhere
 */
function stringIndexOf(text, search, from) {
	const length = load32(text + LENGTH);
	const searchLength = load32(search + LENGTH);
	if (searchLength === 1) {
		return stringIndexOfUnit(text, unitAt(search, 0), from);
	}
	const start = from < 0 ? 0 : from;
	if (searchLength === 0) return start <= length ? start : -1;
	// The first two units by a vector scan, then the rest where both are.
	const first = unitAt(search, 0);
	const second = unitAt(search, 1);
	const narrow = load8(text + WIDTH) === 1;
	if (narrow && (first > 0xff || second > 0xff)) return -1;
	const places = length - searchLength + 1;
	let at = start;
	while (at < places) {
		const found = narrow
			? findPair8(text + CHARACTERS + at, places - at, first, second)
			: findPair16(text + CHARACTERS + at * 2, places - at, first, second);
		if (found < 0) return -1;
		at += found;
		let matched = 2;
		while (
			matched < searchLength &&
			unitAt(text, at + matched) === unitAt(search, matched)
		) {
			matched++;
		}
		if (matched === searchLength) return at;
		at++;
	}
	return -1;
}

/**
 * @param {i32} text a string
 * @param {i32} search what it may start with
 * @param {i32} position where to look, clamped to the string
 * @returns {boolean} whether `search` is there, as `String.prototype.startsWith` gives
 */
function stringStartsWith(text, search, position) {
	const length = load32(text + LENGTH);
	const searchLength = load32(search + LENGTH);
	const start = position < 0 ? 0 : position > length ? length : position;
	if (start + searchLength > length) return false;
	const width = load8(text + WIDTH);
	if (width === load8(search + WIDTH)) {
		return sameBytes(
			text + CHARACTERS + start * width,
			search + CHARACTERS,
			searchLength * width
		);
	}
	for (let i = 0; i < searchLength; i++) {
		if (unitAt(text, start + i) !== unitAt(search, i)) return false;
	}
	return true;
}

/**
 * Lowercases ASCII letters; a unit past ASCII gives `0`, for the host to map
 * by Unicode's tables as `String.prototype.toLowerCase` does.
 * @param {i32} text a string
 * @returns {i32} a new string, ASCII lowercased, or `0` past ASCII
 */
function stringToLowerCase(text) {
	const length = load32(text + LENGTH);
	const lowered = stringNew(length, 1);
	for (let i = 0; i < length; i++) {
		const unit = unitAt(text, i);
		if (unit > 127) {
			release(lowered);
			return 0;
		}
		store8(
			lowered + CHARACTERS + i,
			unit >= 0x41 && unit <= 0x5a ? unit + 0x20 : unit
		);
	}
	return lowered;
}

/**
 * @param {i32} code a UTF-16 unit, wrapped to 16 bits as `String.fromCharCode` does
 * @returns {i32} a string of that one unit, the shared `stringOfByte` below 256
 */
function stringFromCharCode(code) {
	const unit = code & 0xffff;
	if (unit < 256) return stringOfByte(unit);
	const single = stringNew(1, 2);
	store16(single + CHARACTERS, unit);
	return single;
}

/**
 * @param {i32} point a code point; past `0x10ffff` or below zero stops the program, where JavaScript throws a `RangeError`
 * @returns {i32} a new string of it: one unit, or a surrogate pair
 */
function stringFromCodePoint(point) {
	if (point >>> 0 > 0x10ffff) trap();
	if (point < 0x10000) return stringFromCharCode(point);
	const text = stringNew(2, 2);
	const offset = point - 0x10000;
	store16(text + CHARACTERS, 0xd800 + (offset >> 10));
	store16(text + CHARACTERS + 2, 0xdc00 + (offset & 0x3ff));
	return text;
}

/**
 * @param {i32} text a string
 * @param {i32} index a position
 * @returns {i32} the code point there, a pair read whole; `-1` out of range, where JavaScript gives `undefined`
 */
function stringCodePointAt(text, index) {
	if (index >>> 0 >= load32(text + LENGTH) >>> 0) return -1;
	const unit = unitAt(text, index);
	if (stringPointLength(text, index) === 1) return unit;
	return ((unit - 0xd800) << 10) + (unitAt(text, index + 1) - 0xdc00) + 0x10000;
}

/**
 * Uppercases ASCII letters; a unit past ASCII gives `0`, for the host to map
 * by Unicode's tables as `String.prototype.toUpperCase` does.
 * @param {i32} text a string
 * @returns {i32} a new string, ASCII uppercased, or `0` past ASCII
 */
function stringToUpperCase(text) {
	const length = load32(text + LENGTH);
	const raised = stringNew(length, 1);
	for (let i = 0; i < length; i++) {
		const unit = unitAt(text, i);
		if (unit > 127) {
			release(raised);
			return 0;
		}
		store8(
			raised + CHARACTERS + i,
			unit >= 0x61 && unit <= 0x7a ? unit - 0x20 : unit
		);
	}
	return raised;
}

/**
 * @param {i32} text a string
 * @param {i32} index a position
 * @returns {i32} a string of the unit there, the shared `stringOfByte` below 256, empty out of range, as `String.prototype.charAt` gives
 */
function stringCharAt(text, index) {
	if (index >>> 0 >= load32(text + LENGTH) >>> 0) return stringNew(0, 1);
	const unit = unitAt(text, index);
	if (unit < 256) return stringOfByte(unit);
	const single = stringNew(1, 2);
	store16(single + CHARACTERS, unit);
	return single;
}

/**
 * @param {i32} text a string
 * @param {i32} search what it may end with
 * @param {i32} position where the string ends for the test, clamped to it
 * @returns {boolean} whether `search` ends there, as `String.prototype.endsWith` gives
 */
function stringEndsWith(text, search, position) {
	const length = load32(text + LENGTH);
	const searchLength = load32(search + LENGTH);
	const end = position < 0 ? 0 : position > length ? length : position;
	const start = end - searchLength;
	if (start < 0) return false;
	for (let i = 0; i < searchLength; i++) {
		if (unitAt(text, start + i) !== unitAt(search, i)) return false;
	}
	return true;
}

/**
 * @param {i32} text a string
 * @param {i32} search what to find
 * @param {i32} from the last start to try, clamped to the string
 * @returns {i32} where `search` last starts, at `from` or before, `-1` when nowhere
 */
function stringLastIndexOf(text, search, from) {
	const length = load32(text + LENGTH);
	const searchLength = load32(search + LENGTH);
	const last = length - searchLength;
	let i = from < 0 ? 0 : from > last ? last : from;
	for (; i >= 0; i--) {
		let matched = true;
		for (let j = 0; j < searchLength; j++) {
			if (unitAt(text, i + j) !== unitAt(search, j)) {
				matched = false;
				break;
			}
		}
		if (matched) return i;
	}
	return -1;
}

/**
 * @param {i32} unit a UTF-16 unit
 * @returns {boolean} whether `trim` drops it: ECMAScript's white space and line terminators
 */
function isTrimmed(unit) {
	if (unit <= 0x20) return unit === 0x20 || (unit >= 0x09 && unit <= 0x0d);
	if (unit < 0xa0) return false;
	return (
		unit === 0xa0 ||
		unit === 0x1680 ||
		(unit >= 0x2000 && unit <= 0x200a) ||
		unit === 0x2028 ||
		unit === 0x2029 ||
		unit === 0x202f ||
		unit === 0x205f ||
		unit === 0x3000 ||
		unit === 0xfeff
	);
}

/**
 * @param {i32} text a string
 * @param {boolean} start whether to drop white space at its start
 * @param {boolean} end whether to drop white space at its end
 * @returns {i32} a new string, as `trim`, `trimStart` or `trimEnd` gives
 */
function stringTrim(text, start, end) {
	let to = load32(text + LENGTH);
	let from = 0;
	if (start) {
		while (from < to && isTrimmed(unitAt(text, from))) from++;
	}
	if (end) {
		while (to > from && isTrimmed(unitAt(text, to - 1))) to--;
	}
	return stringSlice(text, from, to);
}

/**
 * @param {i32} text a string
 * @param {i32} count how many times, a negative one stopping the program as JavaScript throws
 * @returns {i32} a new string, the string that many times
 */
function stringRepeat(text, count) {
	if (count < 0) trap();
	const length = load32(text + LENGTH);
	const width = load8(text + WIDTH);
	const repeated = stringNew(length * count, width);
	for (let i = 0; i < count; i++) {
		copyUnits(text, 0, length, repeated, i * length);
	}
	return repeated;
}

/**
 * @param {i32} text a string
 * @param {i32} length how long to make it, at least
 * @param {i32} fill what to fill it with, over and over
 * @param {boolean} before whether that goes before it
 * @returns {i32} a new string, as `padStart` or `padEnd` gives
 */
function stringPad(text, length, fill, before) {
	const own = load32(text + LENGTH);
	const unit = load32(fill + LENGTH);
	const added = unit === 0 || length <= own ? 0 : length - own;
	const ownWidth = load8(text + WIDTH);
	const fillWidth = load8(fill + WIDTH);
	const padded = stringNew(
		own + added,
		added === 0 || ownWidth > fillWidth ? ownWidth : fillWidth
	);
	copyUnits(text, 0, own, padded, before ? added : 0);
	const from = before ? 0 : own;
	for (let i = 0; i < added; i += unit) {
		const left = added - i;
		copyUnits(fill, 0, left < unit ? left : unit, padded, from + i);
	}
	return padded;
}

/**
 * @param {i32} items where an array's strings are, a word each, `0` for an absent one
 * @param {i32} count how many
 * @param {i32} separator what goes between each two
 * @returns {i32} a new string, as `join` gives
 */
function stringsJoin(items, count, separator) {
	const between = load32(separator + LENGTH);
	let length = count > 1 ? (count - 1) * between : 0;
	/** @type {i32} */
	let width = 1;
	if (count > 1 && between !== 0) width = load8(separator + WIDTH);
	for (let i = 0; i < count; i++) {
		const item = load32(items + i * 4);
		if (item === 0) continue;
		length += load32(item + LENGTH);
		if (load8(item + WIDTH) > width) width = load8(item + WIDTH);
	}
	const joined = stringNew(length, width);
	let at = 0;
	for (let i = 0; i < count; i++) {
		if (i !== 0) {
			copyUnits(separator, 0, between, joined, at);
			at += between;
		}
		const item = load32(items + i * 4);
		if (item === 0) continue;
		copyUnits(item, 0, load32(item + LENGTH), joined, at);
		at += load32(item + LENGTH);
	}
	return joined;
}

/**
 * Takes one more reference to each string an array copied from another holds.
 * @param {i32} items where they are, a word each, `0` for an absent one
 * @param {i32} count how many
 * @returns {void}
 */
function stringsRetain(items, count) {
	for (let i = 0; i < count; i++) stringRetain(load32(items + i * 4));
}

/**
 * Sinks a string to its place in a heap of them, the last in order on top.
 * @param {i32} items where the strings are, a word each
 * @param {i32} top which one
 * @param {i32} count how many the heap holds
 * @returns {void}
 */
function sink(items, top, count) {
	const text = load32(items + top * 4);
	let at = top;
	for (;;) {
		let child = at * 2 + 1;
		if (child >= count) break;
		if (
			child + 1 < count &&
			stringCompare(load32(items + child * 4 + 4), load32(items + child * 4)) >
				0
		) {
			child++;
		}
		if (stringCompare(load32(items + child * 4), text) <= 0) break;
		store32(items + at * 4, load32(items + child * 4));
		at = child;
	}
	store32(items + at * 4, text);
}

/**
 * Sorts an array's strings by their units, as `sort()` does; equal ones are
 * alike, so their order cannot be told.
 * @param {i32} items where they are, a word each
 * @param {i32} count how many
 * @returns {void}
 */
function stringsSort(items, count) {
	for (let i = (count >> 1) - 1; i >= 0; i--) sink(items, i, count);
	for (let last = count - 1; last > 0; last--) {
		const greatest = load32(items);
		store32(items, load32(items + last * 4));
		store32(items + last * 4, greatest);
		sink(items, 0, last);
	}
}

/**
 * Scans for the first unit whose membership in a class is `stop`: a class of
 * ASCII units as four 32-bit words of bits, and whether units past ASCII are in it.
 * @param {i32} text a string
 * @param {i32} from where to start
 * @param {i32} bits0 units 0 to 31
 * @param {i32} bits1 units 32 to 63
 * @param {i32} bits2 units 64 to 95
 * @param {i32} bits3 units 96 to 127
 * @param {boolean} beyond whether units from 128 on are in the class
 * @param {boolean} stop the membership to stop at
 * @returns {i32} where it stops, the string's length when nowhere
 */
function stringScanClass(text, from, bits0, bits1, bits2, bits3, beyond, stop) {
	const length = load32(text + LENGTH);
	const narrow = load8(text + WIDTH) === 1;
	const units = text + CHARACTERS;
	for (let i = from; i < length; i++) {
		const unit = narrow ? load8(units + i) : load16(units + i * 2);
		let member = beyond;
		if (unit < 128) {
			const word =
				unit < 32 ? bits0 : unit < 64 ? bits1 : unit < 96 ? bits2 : bits3;
			member = ((word >> (unit & 31)) & 1) === 1;
		}
		if (member === stop) return i;
	}
	return length;
}

module.exports = {
	CHARACTERS,
	LITERAL,
	TO_END,
	stringAppend,
	stringCharAt,
	stringCharCodeAt,
	stringCodePointAt,
	stringCompare,
	stringConcat,
	stringEndsWith,
	stringEquals,
	stringFromCharCode,
	stringFromCodePoint,
	stringHash,
	stringIndexOf,
	stringIndexOfUnit,
	stringLastIndexOf,
	stringLength,
	stringNew,
	stringPad,
	stringPointLength,
	stringRelease,
	stringRepeat,
	stringRetain,
	stringScanClass,
	stringSetUnit,
	stringSlice,
	stringStartsWith,
	stringToLowerCase,
	stringToUpperCase,
	stringTrim,
	stringsJoin,
	stringsRetain,
	stringsSort
};
