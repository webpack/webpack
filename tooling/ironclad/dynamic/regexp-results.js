/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What the methods of regular expressions make of the matches: arrays, and
 * texts with parts replaced, for those whose steps the program cannot see.
 */

/** @import { f64, i32, i64 } from "../ironclad.d.ts" */

const {
	load16,
	load32,
	load64,
	load8,
	low32,
	store16,
	store32,
	store64
} = require("../memory");
const { stringLength } = require("../strings");
const {
	EPOCH,
	OBJECT_SHAPE,
	OBJECT_SLOTS,
	SCOPE_SLOTS,
	TAG_INTERNAL,
	TAG_OBJECT,
	copyFew,
	fromBoolean,
	fromInt,
	fromText,
	fromUnit,
	isNumber,
	isObject,
	lengthOf,
	newText,
	nullValue,
	numberOf,
	pack,
	tagOf,
	textOf,
	undefinedValue
} = require("./cells");
const {
	addProperty,
	callHook,
	classOf,
	dataOf,
	extraOf,
	fail,
	foundFlags,
	foundPlace,
	foundValue,
	getOwn,
	getterOf,
	intrinsic,
	newArray,
	newObject,
	newObjectOf,
	push,
	reserveSlot,
	setData,
	setExtra,
	setIntrinsic
} = require("./objects");
const {
	findMatch,
	matchEdge,
	matchGroups,
	matchInput,
	matchText,
	roomFor
} = require("./regexp-matcher");
const {
	RANGES,
	REGEXPS,
	countOf,
	pushWord,
	truncate,
	wordOf
} = require("./regexps");
const { sliceText } = require("./texts");

// Places in the table of intrinsics: see `intrinsics.js`.
const REGEXP_PROTOTYPE = 230;
const REGEXP_SAMPLE = 231;
const REGEXP_METHODS = 232;
const KEY_INDEX = 233;
const KEY_INPUT = 234;
const KEY_GROUPS = 235;
const KEY_INDICES = 236;
const MATCH_SAMPLE = 237;
const NEW_REGEXP = 120;

const CLASS_REGEXP = 60;
const FAIL_STRING_LENGTH = 15;
const MAXIMUM_LENGTH = 536870888;
const PLAIN = 7;
const ACCESSOR = 8;

// `CHARACTERS` of `strings.js`.
const CHARACTERS = 12;

// Fields of the state of `regexps.js`: the values of the array being made, then
// when the prototype was last checked, and where its `exec` is.
const VALUES = 232;
const CHECKED = 240;
const EXEC_PLACE = 244;

// The fields of a pattern's record, and the flags the methods ask for.
const RECORD_FLAGS = 8;
const IS_UNICODE = 96;
const IS_STICKY = 128;
const MOVES = 130;

/**
 * @param {i64} record a pattern's record
 * @param {i32} index a field's place: the source, the flags' bits, the program, the groups' names
 * @returns {i64} what it holds
 */
function patternPart(record, index) {
	return load64(low32(record) + SCOPE_SLOTS + index * 8);
}

/**
 * @param {i64} record a pattern's record
 * @returns {i32} its flags, a bit each
 */
function flagsOfPattern(record) {
	return numberOf(load64(low32(record) + SCOPE_SLOTS + RECORD_FLAGS)) | 0;
}

/**
 * Whether the methods of a value can do without looking its own up: a regular
 * expression with no property but `lastIndex`, whose prototype is as it was.
 * @param {i64} value any value
 * @returns {boolean} whether it is one
 */
function isPlainRegExp(value) {
	if (classOf(value) !== CLASS_REGEXP) return false;
	const sample = intrinsic(REGEXP_SAMPLE);
	if (
		!isObject(sample) ||
		load32(low32(value) + OBJECT_SHAPE) !== load32(low32(sample) + OBJECT_SHAPE)
	) {
		return false;
	}
	const state = load32(REGEXPS);
	// The first method is `exec`, the one the program can set without more ado.
	const methods = load32(low32(intrinsic(REGEXP_METHODS)) + 20);
	const isChecked = load32(state + CHECKED) === load32(EPOCH);
	if (isChecked) {
		return load64(load32(state + EXEC_PLACE)) === load64(methods + 8);
	}
	const count = numberOf(dataOf(intrinsic(REGEXP_METHODS))) | 0;
	const prototype = intrinsic(REGEXP_PROTOTYPE);
	let place = 0;
	for (let i = 0; i < count; i += 2) {
		if (!getOwn(prototype, load64(methods + i * 8))) return false;
		const held = foundValue();
		const isAccessor = (foundFlags() & ACCESSOR) !== 0;
		if (i === 0) place = foundPlace();
		if (isAccessor === (i === 0)) return false;
		if ((isAccessor ? getterOf(held) : held) !== load64(methods + i * 8 + 8)) {
			return false;
		}
	}
	if (place !== 0) {
		store32(state + EXEC_PLACE, place);
		store32(state + CHECKED, load32(EPOCH));
	}
	return true;
}

/**
 * Makes the regular expression a literal is each time it is evaluated.
 * @param {i64} source its pattern
 * @param {i64} flags its flags
 * @param {i64} record the pattern's record, or the number of its error
 * @returns {i64} it
 */
function newRegExp(source, flags, record) {
	const sample = intrinsic(REGEXP_SAMPLE);
	if (tagOf(record) !== TAG_INTERNAL || !isObject(sample)) {
		return callHook(NEW_REGEXP, 3, source, flags, record, undefinedValue());
	}
	const object = newObjectOf(
		load32(low32(sample) + OBJECT_SHAPE),
		CLASS_REGEXP
	);
	const regexp = pack(TAG_OBJECT, object);
	store64(load32(object + OBJECT_SLOTS), fromInt(0));
	setData(regexp, record);
	setExtra(regexp, fromBoolean(true));
	return regexp;
}

/**
 * `RegExpBuiltinExec` up to its result, for a regular expression whose
 * `lastIndex` nothing sees being read and set.
 * @param {i64} value any value
 * @param {i64} input the text
 * @param {boolean} isMethod whether the prototype has to be as it was, too
 * @returns {i32} whether it matches, `2` when that has to be found step by step
 */
function findPlain(value, input, isMethod) {
	if (isMethod ? !isPlainRegExp(value) : classOf(value) !== CLASS_REGEXP) {
		return 2;
	}
	const object = low32(value);
	const sample = intrinsic(REGEXP_SAMPLE);
	const slot = load32(object + OBJECT_SLOTS);
	if (
		load32(object + OBJECT_SHAPE) !== load32(low32(sample) + OBJECT_SHAPE) ||
		extraOf(value) !== fromBoolean(true) ||
		!isNumber(load64(slot))
	) {
		return 2;
	}
	const record = dataOf(value);
	const bits = flagsOfPattern(record);
	if ((bits & MOVES) === 0) return findMatch(record, input, 0, false) ? 1 : 0;
	const last = numberOf(load64(slot));
	const from = last | 0;
	if (from !== last || from < 0) return 2;
	const isFound =
		from <= lengthOf(input) &&
		findMatch(record, input, from, (bits & IS_STICKY) !== 0);
	store64(slot, fromInt(isFound ? matchEdge(1) : 0));
	return isFound ? 1 : 0;
}

/**
 * @param {i32} index a position in a text
 * @param {i64} input the text
 * @param {boolean} isUnicode whether a surrogate pair is one
 * @returns {i32} the next position
 */
function nextIndex(index, input, isUnicode) {
	if (!isUnicode || index + 1 >= lengthOf(input)) return index + 1;
	const text = textOf(input);
	if (load8(text + 8) === 1) return index + 1;
	const at = text + CHARACTERS + index * 2;
	return (load16(at) & 0xfc00) === 0xd800 &&
		(load16(at + 2) & 0xfc00) === 0xdc00
		? index + 2
		: index + 1;
}

/**
 * @param {i32} group a group's number
 * @returns {i64} an array of where it starts and ends, `undefined` when it took no part
 */
function edgesOf(group) {
	const from = matchEdge(group * 2);
	if (from === -1) return undefinedValue();
	const edges = newArray(2, 0);
	const elements = load32(low32(edges) + 20);
	store64(elements, fromInt(from));
	store64(elements + 8, fromInt(matchEdge(group * 2 + 1)));
	return edges;
}

/**
 * @param {i64} values an array of what each group took, or where
 * @param {i64} names the groups' names and numbers in turn, `undefined` for none
 * @returns {i64} an object of those by name, `undefined` for none
 */
function namedOf(values, names) {
	if (!isObject(names)) return undefinedValue();
	const groups = newObject(nullValue(), 0);
	const count = numberOf(dataOf(names)) | 0;
	const pairs = load32(low32(names) + 20);
	const elements = load32(low32(values) + 20);
	for (let i = 0; i < count; i += 2) {
		const name = load64(pairs + i * 8);
		const group = numberOf(load64(pairs + i * 8 + 8)) | 0;
		const value = load64(elements + group * 8);
		if (getOwn(groups, name)) {
			const place = foundPlace();
			if (value !== undefinedValue() && place !== 0) store64(place, value);
		} else {
			addProperty(low32(groups), name, PLAIN, value);
		}
	}
	return groups;
}

/**
 * @param {boolean} isPlaces whether where each group is, not what it took
 * @returns {i64} an array of the last match's groups
 */
function newGroups(isPlaces) {
	const count = matchGroups();
	const values = roomFor(VALUES, count * 8);
	for (let i = 0; i < count; i++) {
		store64(values + i * 8, isPlaces ? edgesOf(i) : matchText(i));
	}
	return newArray(count, values);
}

/**
 * Makes the array `exec` returns of the last match.
 * @param {i64} record the pattern's record
 * @returns {i64} the array
 */
function newMatch(record) {
	const match = newGroups(false);
	const names = patternPart(record, 3);
	const object = low32(match);
	let sample = intrinsic(MATCH_SAMPLE);
	if (!isObject(sample)) {
		// Each match has the shape of this one, whose properties it gets at once.
		sample = newArray(0, 0);
		const first = low32(sample);
		addProperty(first, intrinsic(KEY_INDEX), PLAIN, undefinedValue());
		addProperty(first, intrinsic(KEY_INPUT), PLAIN, undefinedValue());
		addProperty(first, intrinsic(KEY_GROUPS), PLAIN, undefinedValue());
		setIntrinsic(MATCH_SAMPLE, sample);
	}
	reserveSlot(object, 2);
	const slots = load32(object + OBJECT_SLOTS);
	store64(slots, fromInt(matchEdge(0)));
	store64(slots + 8, matchInput());
	store64(slots + 16, namedOf(match, names));
	store32(object + OBJECT_SHAPE, load32(low32(sample) + OBJECT_SHAPE));
	if ((flagsOfPattern(record) & 1) !== 0) {
		const indices = newGroups(true);
		addProperty(
			low32(indices),
			intrinsic(KEY_GROUPS),
			PLAIN,
			namedOf(indices, names)
		);
		addProperty(object, intrinsic(KEY_INDICES), PLAIN, indices);
	}
	return match;
}

/**
 * Keeps where the last match is, for when others follow it.
 * @param {i64} edges an array the edges of the match and of its groups are added to
 * @returns {i32} how many those are
 */
function pushEdges(edges) {
	const count = matchGroups() * 2;
	for (let i = 0; i < count; i++) push(edges, fromInt(matchEdge(i)));
	return count;
}

/**
 * Every match of a pattern.
 * @param {i64} record its record
 * @param {i64} input the text
 * @param {boolean} isSticky whether each one starts where the last one ended
 * @returns {i64} an array of what they are, empty for none
 */
function matchAllTexts(record, input, isSticky) {
	const found = newArray(0, 0);
	const isUnicode = (flagsOfPattern(record) & IS_UNICODE) !== 0;
	const length = lengthOf(input);
	let from = 0;
	while (from <= length && findMatch(record, input, from, isSticky)) {
		push(found, matchText(0));
		const end = matchEdge(1);
		from = end === matchEdge(0) ? nextIndex(end, input, isUnicode) : end;
	}
	return found;
}

/**
 * The parts of a text between a pattern's matches, each followed by what the
 * match's groups took.
 * @param {i64} record the pattern's record
 * @param {i64} input the text
 * @param {f64} limit how many parts at most
 * @returns {i64} an array of them
 */
function splitByPattern(record, input, limit) {
	const parts = newArray(0, 0);
	if (limit === 0) return parts;
	const isUnicode = (flagsOfPattern(record) & IS_UNICODE) !== 0;
	const length = lengthOf(input);
	if (length === 0) {
		if (!findMatch(record, input, 0, true)) push(parts, input);
		return parts;
	}
	let start = 0;
	let from = 0;
	let count = 0;
	while (from < length && findMatch(record, input, from, false)) {
		const at = matchEdge(0);
		const end = matchEdge(1);
		if (at >= length) break;
		if (end === start) {
			from = nextIndex(Math.max(at, from), input, isUnicode);
			continue;
		}
		push(parts, sliceText(input, start, at));
		count++;
		if (count === limit) return parts;
		start = end;
		from = end;
		const groups = matchGroups();
		for (let i = 1; i < groups; i++) {
			push(parts, matchText(i));
			count++;
			if (count === limit) return parts;
		}
	}
	push(parts, sliceText(input, start, length));
	return parts;
}

/**
 * Adds a part of a text to those being joined.
 * @param {i32} text a string of `strings.js`
 * @param {i32} from where the part starts
 * @param {i32} to where it ends
 * @returns {void}
 */
function addPart(text, from, to) {
	if (from >= to) return;
	pushWord(RANGES, text);
	pushWord(RANGES, from);
	pushWord(RANGES, to - from);
}

/**
 * @param {i32} text a string of `strings.js`
 * @param {i32} at a position in it
 * @returns {i32} the unit there, `-1` past its end
 */
function unitIn(text, at) {
	if (at >= stringLength(text)) return -1;
	return load8(text + 8) === 1
		? load8(text + CHARACTERS + at)
		: load16(text + CHARACTERS + at * 2);
}

/**
 * Adds what a replacement stands for, its `$` read.
 * @param {i32} template the replacement
 * @param {i32} text the text matched
 * @param {i64} names the groups' names and numbers in turn, `undefined` for none
 * @returns {void}
 */
function addReplacement(template, text, names) {
	const length = stringLength(template);
	const groups = matchGroups();
	let from = 0;
	let at = 0;
	while (at + 1 < length) {
		if (unitIn(template, at) !== 36) {
			at++;
			continue;
		}
		const unit = unitIn(template, at + 1);
		let end = at + 2;
		let group = -1;
		if (unit === 36) {
			addPart(template, from, at + 1);
			from = end;
			at = end;
			continue;
		}
		if (unit === 38) {
			group = 0;
		} else if (unit === 96 || unit === 39) {
			addPart(template, from, at);
			if (unit === 96) addPart(text, 0, matchEdge(0));
			else addPart(text, matchEdge(1), stringLength(text));
			from = end;
			at = end;
			continue;
		} else if (unit >= 48 && unit <= 57) {
			const one = unit - 48;
			const next = unitIn(template, end) - 48;
			const both = next >= 0 && next <= 9 ? one * 10 + next : 0;
			if (both > 0 && both < groups) {
				group = both;
				end++;
			} else if (one > 0 && one < groups) {
				group = one;
			}
		} else if (unit === 60 && isObject(names)) {
			let close = end;
			while (close < length && unitIn(template, close) !== 62) close++;
			if (close < length) {
				addPart(template, from, at);
				addNamed(template, end, close, text, names);
				from = close + 1;
				at = from;
				continue;
			}
		}
		if (group !== -1) {
			addPart(template, from, at);
			addPart(text, matchEdge(group * 2), matchEdge(group * 2 + 1));
			from = end;
		}
		at = end;
	}
	addPart(template, from, length);
}

/**
 * Adds what a named group took.
 * @param {i32} template the replacement that names it
 * @param {i32} from where the name starts in it
 * @param {i32} to where it ends
 * @param {i32} text the text matched
 * @param {i64} names the groups' names and numbers in turn
 * @returns {void}
 */
function addNamed(template, from, to, text, names) {
	const count = numberOf(dataOf(names)) | 0;
	const pairs = load32(low32(names) + 20);
	for (let i = 0; i < count; i += 2) {
		const name = textOf(load64(pairs + i * 8));
		const group = numberOf(load64(pairs + i * 8 + 8)) | 0;
		if (stringLength(name) !== to - from || matchEdge(group * 2) === -1) {
			continue;
		}
		let same = 0;
		while (
			same < to - from &&
			unitIn(name, same) === unitIn(template, from + same)
		) {
			same++;
		}
		if (same === to - from) {
			addPart(text, matchEdge(group * 2), matchEdge(group * 2 + 1));
			return;
		}
	}
}

/**
 * @returns {i64} the parts added, joined
 */
function joinParts() {
	const count = countOf(RANGES);
	/** @type {f64} */
	let length = 0;
	let isWide = false;
	for (let i = 0; i < count; i += 3) {
		length += wordOf(RANGES, i + 2);
		if (load8(wordOf(RANGES, i) + 8) === 2) isWide = true;
	}
	if (length > MAXIMUM_LENGTH) {
		fail(FAIL_STRING_LENGTH, undefinedValue(), undefinedValue());
	}
	const text = newText(length | 0, isWide ? 2 : 1);
	let at = text + CHARACTERS;
	for (let i = 0; i < count; i += 3) {
		const part = wordOf(RANGES, i);
		const from = wordOf(RANGES, i + 1);
		const units = wordOf(RANGES, i + 2);
		const width = load8(part + 8);
		if (width === 2 || !isWide) {
			copyFew(at, part + CHARACTERS + from * width, units * width);
			at += units * width;
		} else {
			for (let j = 0; j < units; j++) {
				store16(at, load8(part + CHARACTERS + from + j));
				at += 2;
			}
		}
	}
	truncate(RANGES, 0);
	return fromText(text);
}

/**
 * Replaces a pattern's matches by a string.
 * @param {i64} record the pattern's record
 * @param {i64} input the text
 * @param {i64} replacement the string, in which `$` has its meanings
 * @param {i32} from where the first match is looked for
 * @param {boolean} isGlobal whether every match is replaced
 * @param {boolean} isSticky whether each one starts where the last one ended
 * @returns {i64} the text with them replaced, itself when there is none
 */
function replaceByText(record, input, replacement, from, isGlobal, isSticky) {
	if (!findMatch(record, input, from, isSticky)) return input;
	const isUnicode = (flagsOfPattern(record) & IS_UNICODE) !== 0;
	const names = patternPart(record, 3);
	const text = textOf(input);
	const template = textOf(replacement);
	const length = stringLength(text);
	truncate(RANGES, 0);
	let last = 0;
	for (;;) {
		addPart(text, last, matchEdge(0));
		addReplacement(template, text, names);
		last = matchEdge(1);
		if (!isGlobal) break;
		const next =
			last === matchEdge(0) ? nextIndex(last, input, isUnicode) : last;
		if (next > length || !findMatch(record, input, next, isSticky)) break;
	}
	addPart(text, last, length);
	return joinParts();
}

/**
 * The pattern as `source` gives it, which reads as the same one between slashes.
 * @param {i64} pattern a pattern
 * @returns {i64} it with its slashes and line ends escaped
 */
function escapePattern(pattern) {
	const text = textOf(pattern);
	const length = stringLength(text);
	let isInClass = false;
	let from = 0;
	if (load32(REGEXPS) === 0) return pattern;
	truncate(RANGES, 0);
	for (let at = 0; at < length; at++) {
		const unit = unitIn(text, at);
		let isEscaped = false;
		let own = unit;
		if (unit === 92 && at + 1 < length) {
			isEscaped = true;
			at++;
			own = unitIn(text, at);
		}
		if (!isEscaped && own === 91) isInClass = true;
		if (!isEscaped && own === 93) isInClass = false;
		const isSlash = own === 47 && !isEscaped && !isInClass;
		const isLine = own === 10 || own === 13 || own === 0x2028 || own === 0x2029;
		if (!isSlash && !isLine) continue;
		// A line end's own backslash stays, before the letter that stands for it.
		addPart(text, from, at);
		from = at + 1;
		if (!isEscaped) addPart(textOf(fromUnit(92)), 0, 1);
		if (isSlash) {
			addPart(textOf(fromUnit(47)), 0, 1);
		} else if (own < 128) {
			addPart(textOf(fromUnit(own === 10 ? 110 : 114)), 0, 1);
		} else {
			const letters = "u2028";
			for (let i = 0; i < 4; i++) {
				addPart(textOf(fromUnit(letters.charCodeAt(i))), 0, 1);
			}
			addPart(textOf(fromUnit(own === 0x2028 ? 56 : 57)), 0, 1);
		}
	}
	if (from === 0) return pattern;
	addPart(text, from, length);
	return joinParts();
}

module.exports = {
	escapePattern,
	findPlain,
	flagsOfPattern,
	isPlainRegExp,
	matchAllTexts,
	newMatch,
	newRegExp,
	nextIndex,
	patternPart,
	pushEdges,
	replaceByText,
	splitByPattern
};
