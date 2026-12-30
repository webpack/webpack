/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Case mapping and normalization by Unicode's tables, which are read into
 * memory the first time a string needs them. A string is worked on as code
 * points, one a word, a mark's rank in the bits above them.
 */

/** @import { i32, i64 } from "../ironclad.d.ts" */

const { allocate, allocatePermanent, release } = require("../heap");
const {
	copyBytes,
	load16,
	load32,
	load8,
	store16,
	store32,
	trap
} = require("../memory");
const {
	stringLength,
	stringNew,
	stringSetUnit,
	stringToLowerCase,
	stringToUpperCase
} = require("../strings");
const {
	MAXIMUM_LENGTH,
	SCRATCH,
	fromText,
	textOf,
	undefinedValue
} = require("./cells");
const { fail } = require("./objects");
const {
	CANONICAL,
	CASED,
	CASE_IGNORABLE,
	COMPATIBLE,
	LOWER,
	LOWER_SPECIAL,
	MARKS,
	UPPER,
	UPPER_SPECIAL
} = require("./unicode-data");

// `CHARACTERS` of `strings.js`.
const CHARACTERS = 12;
const FAIL_STRING_LENGTH = 15;

// The slots past those of `math.js` in the runtime's scratch memory: where each
// table read is, `0` before, then the string of code points being made.
const CASES_AT = 744;
const FORMS_AT = 748;
const POINTS_AT = 752;
const POINT_COUNT = 756;
const POINT_CAPACITY = 760;
// Where the next number of the table being read starts.
const CURSOR = 764;

// A case table: how many runs, then for each its first and last code point, its
// step and its distance; one that maps to several has its place in the data.
const RUN_BYTES = 16;
const MOST_RUNS = 400;
const SEVERAL = 0;

// What normalizing keeps: the entries by code point, the pairs by a hash of
// both, and a byte a code point for the marks' ranks up to `LAST_RANKED`.
const ENTRY_SLOTS = 8192;
const PAIR_SLOTS = 2048;
const FIRST_RANKED = 0x300;
const LAST_RANKED = 0x1ffff;
const IS_COMPATIBLE = 0x200000;

const LAST_POINT = 0x1fffff;
const RANK_SHIFT = 21;

const HANGUL = 0xac00;
const HANGUL_COUNT = 11172;
const LEADING = 0x1100;
const VOWEL = 0x1161;
const TRAILING = 0x11a7;

/**
 * @param {i32} slot one of the slots above
 * @returns {i32} what it holds
 */
function slotOf(slot) {
	return load32(load32(SCRATCH) + slot);
}

/**
 * @param {i32} slot one of the slots above
 * @param {i32} value what it holds from now on
 * @returns {void}
 */
function setSlot(slot, value) {
	store32(load32(SCRATCH) + slot, value);
}

/**
 * @param {string} table a table of `unicode-data.js`
 * @returns {i32} its next number
 */
function readNumber(table) {
	let at = slotOf(CURSOR);
	let shift = 0;
	let value = 0;
	for (;;) {
		const byte = table.charCodeAt(at);
		at++;
		value |= (byte & 127) << shift;
		if (byte < 128) break;
		shift += 7;
	}
	setSlot(CURSOR, at);
	return value;
}

/**
 * @param {string} table a table of `unicode-data.js`
 * @returns {i32} its next number, whose lowest bit is its sign
 */
function readSigned(table) {
	const value = readNumber(table);
	return (value & 1) === 0 ? value >> 1 : -((value + 1) >> 1);
}

/**
 * @param {i32} bytes how many bytes
 * @returns {i32} a block that is never freed, all zero
 */
function newTable(bytes) {
	const table = allocatePermanent(bytes);
	if (table === 0) trap();
	for (let at = 0; at < bytes; at += 4) store32(table + at, 0);
	return table;
}

/**
 * @param {i32} into where the runs go, after their count
 * @param {string} runs a table of runs
 * @param {string} special the table of what maps to several
 * @returns {void}
 */
function readRuns(into, runs, special) {
	let count = 0;
	let last = 0;
	let run = into + 4;
	setSlot(CURSOR, 0);
	while (slotOf(CURSOR) < runs.length) {
		const skipped = readNumber(runs);
		store32(run, last + (skipped >> 1));
		last = load32(run) + readNumber(runs);
		store32(run + 4, last);
		store32(run + 8, (skipped & 1) + 1);
		store32(run + 12, readSigned(runs));
		run += RUN_BYTES;
		count++;
	}
	last = 0;
	setSlot(CURSOR, 0);
	while (slotOf(CURSOR) < special.length) {
		last += readNumber(special);
		const place = slotOf(CURSOR);
		for (let left = readNumber(special); left > 0; left--) readNumber(special);
		// Put in its place among the runs, as they are looked up by halves.
		let to = into + 4 + count * RUN_BYTES;
		while (to > into + 4 && load32(to - RUN_BYTES) > last) {
			copyBytes(to, to - RUN_BYTES, RUN_BYTES);
			to -= RUN_BYTES;
		}
		store32(to, last);
		store32(to + 4, last);
		store32(to + 8, SEVERAL);
		store32(to + 12, place);
		count++;
	}
	if (count > MOST_RUNS) trap();
	store32(into, count);
}

/**
 * @param {i32} table a table of runs
 * @param {i32} point a code point
 * @returns {i32} its run, `0` for none
 */
function runOf(table, point) {
	let low = 0;
	let high = load32(table) - 1;
	while (low <= high) {
		const middle = (low + high) >> 1;
		const run = table + 4 + middle * RUN_BYTES;
		if (point < load32(run)) {
			high = middle - 1;
		} else if (point > load32(run + 4)) {
			low = middle + 1;
		} else {
			return run;
		}
	}
	return 0;
}

/**
 * @param {string} table a table of a property
 * @param {i32} point a code point
 * @returns {boolean} whether it has that property
 */
function hasProperty(table, point) {
	let from = 0;
	let has = false;
	setSlot(CURSOR, 0);
	while (slotOf(CURSOR) < table.length) {
		from += readNumber(table);
		if (point < from) return has;
		has = !has;
	}
	return has;
}

/**
 * @param {i32} capacity how many code points there is room for
 * @returns {void}
 */
function startPoints(capacity) {
	const block = allocate(capacity * 4);
	if (block === 0) failLength();
	setSlot(POINTS_AT, block);
	setSlot(POINT_COUNT, 0);
	setSlot(POINT_CAPACITY, capacity);
}

/**
 * Throws as no string is long enough.
 * @returns {void}
 */
function failLength() {
	fail(FAIL_STRING_LENGTH, undefinedValue(), undefinedValue());
}

/**
 * @param {i32} point a code point, with its rank
 * @returns {void}
 */
function addPoint(point) {
	const count = slotOf(POINT_COUNT);
	const capacity = slotOf(POINT_CAPACITY);
	let block = slotOf(POINTS_AT);
	if (count === capacity) {
		const grown = allocate(capacity * 8);
		if (grown === 0) {
			release(block);
			failLength();
		}
		copyBytes(grown, block, count * 4);
		release(block);
		block = grown;
		setSlot(POINTS_AT, grown);
		setSlot(POINT_CAPACITY, capacity * 2);
	}
	store32(block + count * 4, point);
	setSlot(POINT_COUNT, count + 1);
}

/**
 * @returns {i64} a string of the code points made, which are let go
 */
function finishPoints() {
	const count = slotOf(POINT_COUNT);
	const block = slotOf(POINTS_AT);
	let length = count;
	let every = 0;
	for (let i = 0; i < count; i++) {
		const point = load32(block + i * 4) & LAST_POINT;
		every |= point;
		if (point > 0xffff) length++;
	}
	if (length > MAXIMUM_LENGTH) {
		release(block);
		failLength();
	}
	const isWide = every > 0xff;
	const text = stringNew(length, isWide ? 2 : 1);
	let at = 0;
	for (let i = 0; i < count; i++) {
		const point = load32(block + i * 4) & LAST_POINT;
		if (!isWide) {
			stringSetUnit(text, at++, point);
		} else if (point > 0xffff) {
			const offset = point - 0x10000;
			store16(text + CHARACTERS + at * 2, 0xd800 + (offset >> 10));
			store16(text + CHARACTERS + at * 2 + 2, 0xdc00 + (offset & 0x3ff));
			at += 2;
		} else {
			store16(text + CHARACTERS + at * 2, point);
			at++;
		}
	}
	release(block);
	return fromText(text);
}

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
 * @param {i32} text a string of `strings.js`
 * @param {i32} index a position in it
 * @returns {i32} the code point that starts there
 */
function pointFrom(text, index) {
	const unit = unitIn(text, index);
	if ((unit & 0xfc00) !== 0xd800 || index + 1 >= stringLength(text)) {
		return unit;
	}
	const next = unitIn(text, index + 1);
	if ((next & 0xfc00) !== 0xdc00) return unit;
	return ((unit - 0xd800) << 10) + next - 0xdc00 + 0x10000;
}

/**
 * Whether a sigma ends a word: a letter with a case before it, none after.
 * @param {i32} text a string of `strings.js`
 * @param {i32} index where the sigma is
 * @returns {boolean} whether it is final
 */
function isFinalSigma(text, index) {
	let before = index;
	let point = 0;
	do {
		if (before === 0) return false;
		before--;
		if (
			before > 0 &&
			(unitIn(text, before) & 0xfc00) === 0xdc00 &&
			(unitIn(text, before - 1) & 0xfc00) === 0xd800
		) {
			before--;
		}
		point = pointFrom(text, before);
	} while (hasProperty(CASE_IGNORABLE, point));
	if (!hasProperty(CASED, point)) return false;
	const length = stringLength(text);
	let after = index + 1;
	while (after < length) {
		point = pointFrom(text, after);
		if (!hasProperty(CASE_IGNORABLE, point)) return !hasProperty(CASED, point);
		after += point > 0xffff ? 2 : 1;
	}
	return true;
}

/**
 * @returns {i32} the table of runs to lower case, the one to upper case after it
 */
function caseTables() {
	let tables = slotOf(CASES_AT);
	if (tables === 0) {
		const bytes = 4 + (MOST_RUNS + 1) * RUN_BYTES;
		tables = newTable(bytes * 2);
		readRuns(tables, LOWER, LOWER_SPECIAL);
		readRuns(tables + bytes, UPPER, UPPER_SPECIAL);
		setSlot(CASES_AT, tables);
	}
	return tables;
}

/**
 * @returns {i32} the table of runs to upper case
 */
function upperTable() {
	return caseTables() + 4 + (MOST_RUNS + 1) * RUN_BYTES;
}

/**
 * @param {i64} value a string with a unit past ASCII
 * @param {boolean} isUpper whether to upper case
 * @returns {i64} it in that case, itself when that changes nothing
 */
function mapCase(value, isUpper) {
	const text = textOf(value);
	const length = stringLength(text);
	const tables = caseTables();
	const table = isUpper ? tables + 4 + (MOST_RUNS + 1) * RUN_BYTES : tables;
	let isChanged = false;
	startPoints(length + 8);
	for (let i = 0; i < length; i++) {
		const point = pointFrom(text, i);
		if (point > 0xffff) i++;
		if (point < 128) {
			const letter = isUpper ? point - 32 : point + 32;
			const isMapped = isUpper
				? point >= 97 && point <= 122
				: point >= 65 && point <= 90;
			isChanged = isChanged || isMapped;
			addPoint(isMapped ? letter : point);
			continue;
		}
		const run = runOf(table, point);
		if (run === 0) {
			addPoint(point);
			continue;
		}
		const step = load32(run + 8);
		if (step === SEVERAL) {
			isChanged = true;
			setSlot(CURSOR, load32(run + 12));
			const several = isUpper ? UPPER_SPECIAL : LOWER_SPECIAL;
			for (let left = readNumber(several); left > 0; left--) {
				addPoint(readNumber(several));
			}
		} else if (step === 2 && ((point - load32(run)) & 1) !== 0) {
			addPoint(point);
		} else {
			isChanged = true;
			const isFinal = !isUpper && point === 0x3a3 && isFinalSigma(text, i);
			addPoint(isFinal ? 0x3c2 : point + load32(run + 12));
		}
	}
	if (!isChanged) {
		release(slotOf(POINTS_AT));
		return value;
	}
	return finishPoints();
}

/**
 * @param {i64} value a string
 * @returns {i64} it in lower case
 */
function lowerText(value) {
	const lowered = stringToLowerCase(textOf(value));
	return lowered === 0 ? mapCase(value, false) : fromText(lowered);
}

/**
 * @param {i64} value a string
 * @returns {i64} it in upper case
 */
function upperText(value) {
	const raised = stringToUpperCase(textOf(value));
	return raised === 0 ? mapCase(value, true) : fromText(raised);
}

/**
 * The tables to normalize with, one after the other: the entries' keys and
 * places in the data, the pairs that compose, then the marks' ranks.
 * @returns {i32} where they start
 */
function formTables() {
	let tables = slotOf(FORMS_AT);
	if (tables !== 0) return tables;
	tables = newTable(
		ENTRY_SLOTS * 8 + PAIR_SLOTS * 12 + LAST_RANKED + 1 - FIRST_RANKED + 4
	);
	readEntries(tables, CANONICAL, 0);
	readEntries(tables, COMPATIBLE, IS_COMPATIBLE);
	const ranks = tables + ENTRY_SLOTS * 8 + PAIR_SLOTS * 12;
	let last = 0;
	setSlot(CURSOR, 0);
	while (slotOf(CURSOR) < MARKS.length) {
		const first = last + readNumber(MARKS);
		last = first + readNumber(MARKS);
		const rank = readNumber(MARKS);
		for (let point = first; point <= last; point++) {
			const at = ranks + point - FIRST_RANKED;
			store32(at & -4, load32(at & -4) | (rank << ((at & 3) * 8)));
		}
	}
	setSlot(FORMS_AT, tables);
	return tables;
}

/**
 * @param {i32} key an entry's code point and kind
 * @returns {i32} where the search for it starts
 */
function hashEntry(key) {
	return (Math.imul(key, -1640531535) >>> 19) & (ENTRY_SLOTS - 1);
}

/**
 * @param {i32} first a code point
 * @param {i32} second another
 * @returns {i32} where the search for the pair starts
 */
function hashPair(first, second) {
	return (
		(Math.imul(Math.imul(first, 31) + second, -1640531535) >>> 21) &
		(PAIR_SLOTS - 1)
	);
}

/**
 * @param {i32} tables the tables to normalize with
 * @param {string} table the decompositions
 * @param {i32} kind `IS_COMPATIBLE` for the compatible ones, else `0`
 * @returns {void}
 */
function readEntries(tables, table, kind) {
	const pairs = tables + ENTRY_SLOTS * 8;
	let point = 0;
	let first = 0;
	setSlot(CURSOR, 0);
	while (slotOf(CURSOR) < table.length) {
		point += readNumber(table);
		const key = point | kind;
		let slot = hashEntry(key);
		while (load32(tables + slot * 8) !== 0) {
			slot = (slot + 1) & (ENTRY_SLOTS - 1);
		}
		const entry = tables + slot * 8;
		store32(entry, key);
		const header = readNumber(table);
		const count = header >> 1;
		// The parts are laid out decoded, their number first.
		const parts = newTable(4 + count * 4);
		store32(entry + 4, parts);
		store32(parts, count);
		let part = first;
		for (let i = 0; i < count; i++) {
			if (i === 1 && kind === 0) part = FIRST_RANKED;
			part += readSigned(table);
			store32(parts + 4 + i * 4, part);
		}
		first = load32(parts + 4);
		if ((header & 1) !== 0) {
			let place = hashPair(first, part);
			while (load32(pairs + place * 12) !== 0) {
				place = (place + 1) & (PAIR_SLOTS - 1);
			}
			store32(pairs + place * 12, first);
			store32(pairs + place * 12 + 4, part);
			store32(pairs + place * 12 + 8, point);
		}
	}
}

/**
 * @param {i32} tables the tables to normalize with
 * @param {i32} key a code point and a kind
 * @returns {i32} its parts, `0` for none
 */
function partsOf(tables, key) {
	let slot = hashEntry(key);
	for (;;) {
		const known = load32(tables + slot * 8);
		if (known === 0) return 0;
		if (known === key) return load32(tables + slot * 8 + 4);
		slot = (slot + 1) & (ENTRY_SLOTS - 1);
	}
}

/**
 * @param {i32} tables the tables to normalize with
 * @param {i32} first a code point
 * @param {i32} second the one after it
 * @returns {i32} the one both compose to, `0` for none
 */
function composedOf(tables, first, second) {
	const vowel = second - VOWEL;
	if (first >= LEADING && first < LEADING + 19 && vowel >= 0 && vowel < 21) {
		return HANGUL + ((first - LEADING) * 21 + vowel) * 28;
	}
	const syllable = first - HANGUL;
	if (
		syllable >= 0 &&
		syllable < HANGUL_COUNT &&
		syllable % 28 === 0 &&
		second > TRAILING &&
		second < TRAILING + 28
	) {
		return first + second - TRAILING;
	}
	const pairs = tables + ENTRY_SLOTS * 8;
	let place = hashPair(first, second);
	for (;;) {
		const pair = pairs + place * 12;
		if (load32(pair) === 0) return 0;
		if (load32(pair) === first && load32(pair + 4) === second) {
			return load32(pair + 8);
		}
		place = (place + 1) & (PAIR_SLOTS - 1);
	}
}

/**
 * @param {i32} tables the tables to normalize with
 * @param {i32} point a code point
 * @returns {i32} its rank among the marks, `0` when it is none
 */
function rankOf(tables, point) {
	if (point < FIRST_RANKED || point > LAST_RANKED) return 0;
	return load8(
		tables + ENTRY_SLOTS * 8 + PAIR_SLOTS * 12 + point - FIRST_RANKED
	);
}

/**
 * Adds what a code point decomposes to, each mark in its order.
 * @param {i32} tables the tables to normalize with
 * @param {i32} point a code point
 * @param {boolean} isCompatible whether by the compatible decompositions too
 * @returns {void}
 */
function addDecomposed(tables, point, isCompatible) {
	const syllable = point - HANGUL;
	if (syllable >= 0 && syllable < HANGUL_COUNT) {
		addPoint(LEADING + ((syllable / 588) | 0));
		addPoint(VOWEL + (((syllable % 588) / 28) | 0));
		if (syllable % 28 !== 0) addPoint(TRAILING + (syllable % 28));
		return;
	}
	let parts = 0;
	if (point >= 0xa0) {
		if (isCompatible) parts = partsOf(tables, point | IS_COMPATIBLE);
		if (parts === 0) parts = partsOf(tables, point);
	}
	if (parts !== 0) {
		const count = load32(parts);
		for (let i = 0; i < count; i++) {
			addDecomposed(tables, load32(parts + 4 + i * 4), isCompatible);
		}
		return;
	}
	const rank = rankOf(tables, point);
	addPoint(point | (rank << RANK_SHIFT));
	if (rank === 0) return;
	const block = slotOf(POINTS_AT);
	let at = slotOf(POINT_COUNT) - 1;
	while (at > 0 && load32(block + (at - 1) * 4) >>> RANK_SHIFT > rank) {
		store32(block + at * 4, load32(block + (at - 1) * 4));
		at--;
	}
	store32(block + at * 4, point | (rank << RANK_SHIFT));
}

/**
 * Composes the decomposed code points in place.
 * @param {i32} tables the tables to normalize with
 * @returns {void}
 */
function composePoints(tables) {
	const block = slotOf(POINTS_AT);
	const count = slotOf(POINT_COUNT);
	let kept = 0;
	let starter = -1;
	let last = 0;
	for (let i = 0; i < count; i++) {
		const word = load32(block + i * 4);
		const point = word & LAST_POINT;
		const rank = word >>> RANK_SHIFT;
		// Blocked by one before it of the same rank or a higher one.
		if (starter >= 0 && (kept === starter + 1 || last < rank)) {
			const composed = composedOf(tables, load32(block + starter * 4), point);
			if (composed !== 0) {
				store32(block + starter * 4, composed);
				continue;
			}
		}
		if (rank === 0) starter = kept;
		last = rank;
		store32(block + kept * 4, word);
		kept++;
	}
	setSlot(POINT_COUNT, kept);
}

/**
 * @param {i64} value a string
 * @param {boolean} isCompatible whether `NFKC` or `NFKD` is asked for
 * @param {boolean} isComposed whether `NFC` or `NFKC` is
 * @returns {i64} it in that form
 */
function normalizeText(value, isCompatible, isComposed) {
	const text = textOf(value);
	const length = stringLength(text);
	const first = isCompatible ? 0xa0 : isComposed ? 0x300 : 0xc0;
	let start = 0;
	while (start < length && unitIn(text, start) < first) start++;
	if (start === length) return value;
	const tables = formTables();
	startPoints(length + 16);
	for (let i = 0; i < length; i++) {
		const point = pointFrom(text, i);
		if (point > 0xffff) i++;
		addDecomposed(tables, point, isCompatible);
	}
	if (isComposed) composePoints(tables);
	return finishPoints();
}

module.exports = {
	lowerText,
	newTable,
	normalizeText,
	readRuns,
	runOf,
	upperTable,
	upperText
};
