/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore dgimsuvy

/**
 * Regular expressions of the dynamic mode, compiled as the program runs. A
 * pattern is read into a tree, each part of which learns the units it can start
 * with and those that can come after it; the tree becomes a program of `i32`
 * words, which `regexp-matcher.js` runs. What is made on the way is kept in
 * lists of words that the next pattern uses again.
 */

/** @import { i32, i64 } from "../ironclad.d.ts" */

const { allocate, release } = require("../heap");
const {
	copyBytes,
	load16,
	load32,
	load8,
	store16,
	store32,
	store64,
	store8,
	trap
} = require("../memory");
const { stringLength } = require("../strings");
const {
	KIND_PROGRAM,
	SCOPE_SLOTS,
	STACK_LIMIT,
	STACK_TOP,
	TAG_INTERNAL,
	fromInt,
	fromText,
	intern,
	lengthOf,
	newCell,
	newScope,
	newText,
	pack,
	textOf,
	undefinedValue
} = require("./cells");
const { newArray, push } = require("./objects");
const {
	CATEGORIES,
	CATEGORY_MASKS,
	CATEGORY_NAMES,
	FOLDS,
	PROPERTIES,
	PROPERTY_NAMES,
	SCRIPTS,
	SCRIPT_NAMES,
	SEQUENCES,
	SHARED_SCRIPTS,
	STRING_PROPERTY_NAMES
} = require("./regexp-data");
const { newTable, readRuns, runOf, upperTable } = require("./unicode");

// `CHARACTERS` of `strings.js`, and where `cells.js` keeps where the state is.
const CHARACTERS = 12;
const REGEXPS = 488;

// The state's fields: the pattern being read, where, in which mode.
const PATTERN = 0;
const PATTERN_LENGTH = 4;
const AT = 8;
const IS_UNICODE = 12;
const HAS_SETS = 16;
const MODIFIERS = 20;
const ERROR = 24;
const GROUP_COUNT = 28;
// How many groups the whole pattern has, `-1` until it matters, and whether one is named.
const ALL_GROUPS = 32;
const HAS_NAMES = 36;
const DEPTH = 40;
// The alternative being read, a chain up to the pattern's, and how many disjunctions there are.
const BRANCH = 44;
const DISJUNCTIONS = 48;
const IS_BACKWARD = 52;
// What a function here gives beside what it returns.
const MINIMUM = 56;
const MAXIMUM = 60;
const CAN_REPEAT = 64;
const FOUND_POINT = 68;
const FOUND_STRINGS = 72;
const CURSOR = 76;
const REGISTERS = 80;
const FOLD_TABLE = 84;
// The sets every pattern shares: no unit, any unit or none, no more units.
const NOTHING = 88;
const ANYTHING = 92;
const ONLY_END = 96;
// The lists of words: where each is, how much it holds, its room.
const NODES = 100;
const DATA = 112;
const RANGES = 124;
const STRINGS = 136;
const TABLES = 148;
const CODE = 160;
const NAMES = 172;
const REFERENCES = 184;
const LAST_LIST = 184;
// What follows belongs to `regexp-matcher.js`.
const STATE_BYTES = 256;
// A list with more room than this is let go once a pattern is compiled.
const KEPT_WORDS = 16384;

// Modifiers.
const IGNORES_CASE = 1;
const IS_MULTILINE = 2;
const DOT_ALL = 4;

// Flags, a bit each, in the order `flags` lists them: `dgimsuvy`.
const FLAG_IGNORE_CASE = 4;
const FLAG_MULTILINE = 8;
const FLAG_DOT_ALL = 16;
const FLAG_UNICODE = 32;
const FLAG_SETS = 64;

// What `CAN_REPEAT` holds of a lookaround whose quantifier is an error.
const NEVER = 2;

const LAST_UNIT = 0xffff;
const LAST_POINT = 0x10ffff;
const INFINITE = 0x7fffffff;
const MOST_GROUPS = 32767;
// How much of the stack each group in another one stands for, whose reading
// takes twice as much of the engine's own.
const GROUP_BYTES = 128;
const NO_UNIT = -1;

// Errors, by their place in the messages of `library/regexps.js`.
const FAIL_FLAGS = 1;
const FAIL_TOO_LARGE = 2;
const FAIL_GROUP_OPEN = 3;
const FAIL_GROUP_CLOSED = 4;
const FAIL_ESCAPE_AT_END = 5;
const FAIL_PROPERTY = 6;
const FAIL_ESCAPE = 7;
const FAIL_DECIMAL = 8;
const FAIL_UNICODE = 9;
const FAIL_NOTHING_TO_REPEAT = 10;
const FAIL_LONE_BRACKET = 11;
const FAIL_RANGE = 12;
const FAIL_INCOMPLETE = 13;
const FAIL_QUANTIFIER = 14;
const FAIL_GROUP = 15;
const FAIL_DASHES = 16;
const FAIL_REPEATED = 17;
const FAIL_FLAG_GROUP = 18;
const FAIL_TOO_MANY = 19;
const FAIL_NAME = 20;
const FAIL_DUPLICATE = 21;
const FAIL_NAMED_REFERENCE = 22;
const FAIL_UNKNOWN_NAME = 23;
const FAIL_CLASS_ESCAPE = 24;
const FAIL_CLASS_PROPERTY = 25;
const FAIL_CLASS = 26;
const FAIL_CLASS_OPEN = 27;
const FAIL_CLASS_ORDER = 28;
const FAIL_SET_OPERATION = 29;
const FAIL_SET_CHARACTER = 30;
const FAIL_NEGATED_STRINGS = 32;

// A node of the tree, its fields in words; what they hold depends on its type.
const TYPE = 0;
const NEXT = 1;
const PREVIOUS = 2;
const CHILD = 3;
const LAST = 4;
const MIN = 4;
const MAX = 5;
const FLAG = 6;
const FIRST_GROUP = 7;
const LAST_GROUP = 8;
// The units it can start with, whether it can match nothing, what comes after it.
const HEAD = 9;
const CAN_BE_EMPTY = 10;
const AFTER = 11;
// For an alternative, what those after it start with.
const REST = 12;
const NODE_WORDS = 13;

const NODE_EMPTY = 0;
const NODE_CHARACTER = 1;
const NODE_CLASS = 2;
const NODE_SEQUENCE = 3;
const NODE_CHOICE = 4;
const NODE_GROUP = 5;
const NODE_QUANTIFIER = 6;
const NODE_START = 7;
const NODE_END = 8;
const NODE_LINE_START = 9;
const NODE_LINE_END = 10;
const NODE_BOUNDARY = 11;
const NODE_REFERENCE = 12;
const NODE_LOOK = 13;

const LOOKS_BEHIND = 1;
const IS_NEGATIVE = 2;

// What two sets make: a bit for what is in neither, the first, the second, both.
const UNION = 14;
const INTERSECTION = 8;
const SUBTRACTION = 2;
const DIFFERENCE = 6;

// A set of units a part starts with: 256 bits, whether any unit past them, whether none.
const WIDE_WORD = 8;
const END_WORD = 9;
const HEAD_WORDS = 10;

// A table of a program: 256 bits, how many ranges past them (`-1` for every
// unit), whether the text may end; then, a byte each, its units when they are
// three or fewer, or those it lacks.
const TABLE_COUNT = 8;
const TABLE_HAS = 10;
const TABLE_LACKS = 11;
const TABLE_WORDS = 12;
const TOO_MANY = -1;
const LACKS_NONE = -2;

// A program's header, in words, and how a match is looked for.
const HEADER_SLOTS = 0;
const HEADER_FRAME = 1;
const HEADER_CODE = 2;
const HEADER_UNICODE = 3;
const HEADER_SCAN = 4;
const HEADER_FIRST = 5;
const HEADER_SECOND = 6;
const HEADER_WORDS = 8;
const SCAN_ALL = 0;
const SCAN_SET = 1;
const SCAN_PAIR = 2;
const SCAN_START = 3;
const SCAN_LINE = 4;

// The instructions, which `regexp-matcher.js` tells.
const OP_MATCH = 0;
const OP_CHARACTER = 1;
const OP_CHARACTERS = 2;
const OP_CLASS = 3;
const OP_POINT = 4;
const OP_CHARACTER_BACK = 5;
const OP_CLASS_BACK = 6;
const OP_POINT_BACK = 7;
const OP_SPLIT = 8;
const OP_JUMP = 9;
const OP_BRANCH = 10;
const OP_SAVE = 11;
const OP_CLEAR = 12;
const OP_START = 13;
const OP_END = 14;
const OP_LINE_START = 15;
const OP_LINE_END = 16;
const OP_BOUNDARY = 17;
const OP_REFERENCE = 18;
const OP_LOOP = 19;
const OP_LOOP_HEAD = 20;
const OP_LOOP_ENTER = 21;
const OP_LOOP_END = 22;
const OP_LOOK = 23;
const OP_LOOK_END = 24;
const OP_NOT = 25;
const OP_NOT_END = 26;
const OP_REPEAT = 27;
const OP_REPEAT_LAZY = 28;
const OP_FAIL = 29;

const REFERS_BACK = 1;
const REFERS_FOLDED = 2;
const REFERS_UNICODE = 4;

const TONE = 0x1f3fb;
const TONES = 5;
const ANY_TONE = 0xf0000;
const OTHER_TONE = 0xf0001;
const PAIRS = 30;
const LONG_S = 0x17f;
const KELVIN = 0x212a;

/**
 * @param {i32} field a field of the state
 * @returns {i32} what it holds
 */
function stateOf(field) {
	return load32(load32(REGEXPS) + field);
}

/**
 * @param {i32} field a field of the state
 * @param {i32} value what it holds from now on
 * @returns {void}
 */
function setState(field, value) {
	store32(load32(REGEXPS) + field, value);
}

/**
 * @param {i32} list a list of the state
 * @returns {i32} how many words it holds
 */
function countOf(list) {
	return load32(load32(REGEXPS) + list + 4);
}

/**
 * @param {i32} list a list of the state
 * @param {i32} count how many of its words stay
 * @returns {void}
 */
function truncate(list, count) {
	store32(load32(REGEXPS) + list + 4, count);
}

/**
 * @param {i32} list a list of the state
 * @param {i32} index a word's place
 * @returns {i32} the word
 */
function wordOf(list, index) {
	return load32(load32(load32(REGEXPS) + list) + index * 4);
}

/**
 * @param {i32} list a list of the state
 * @param {i32} index a word's place
 * @param {i32} value the word
 * @returns {void}
 */
function setWord(list, index, value) {
	store32(load32(load32(REGEXPS) + list) + index * 4, value);
}

/**
 * @param {i32} list a list of the state
 * @returns {void}
 */
function growList(list) {
	const at = load32(REGEXPS) + list;
	const capacity = load32(at + 8);
	const block = allocate(capacity * 8);
	if (block === 0) trap();
	copyBytes(block, load32(at), capacity * 4);
	release(load32(at));
	store32(at, block);
	store32(at + 8, capacity * 2);
}

/**
 * @param {i32} list a list of the state
 * @param {i32} value a word to add
 * @returns {i32} its place
 */
function pushWord(list, value) {
	const at = load32(REGEXPS) + list;
	const count = load32(at + 4);
	if (count === load32(at + 8)) growList(list);
	store32(load32(at) + count * 4, value);
	store32(at + 4, count + 1);
	return count;
}

/**
 * Makes the state the first time, and empties its lists.
 * @returns {void}
 */
function startPattern() {
	if (load32(REGEXPS) === 0) {
		const state = newTable(STATE_BYTES);
		store32(REGEXPS, state);
	}
	for (let list = NODES; list <= LAST_LIST; list += 12) {
		const at = load32(REGEXPS) + list;
		if (load32(at) !== 0 && load32(at + 8) > KEPT_WORDS) {
			release(load32(at));
			store32(at, 0);
		}
		if (load32(at) === 0) {
			const block = allocate(256 * 4);
			if (block === 0) trap();
			store32(at, block);
			store32(at + 8, 256);
		}
		store32(at + 4, 0);
	}
	setState(ERROR, 0);
	setState(AT, 0);
	setState(GROUP_COUNT, 0);
	setState(ALL_GROUPS, -1);
	setState(HAS_NAMES, 0);
	setState(DEPTH, 0);
	setState(BRANCH, 0);
	setState(DISJUNCTIONS, 0);
	setState(IS_BACKWARD, 0);
	setState(REGISTERS, 0);
	// Place `0` of a list means none.
	pushWord(DATA, 0);
	newNode(NODE_EMPTY);
	setState(NOTHING, newHead(0, 0));
	setState(ANYTHING, newHead(-1, 1));
	setState(ONLY_END, newHead(0, 1));
}

/**
 * Stops reading the pattern: only the first error counts.
 * @param {i32} error which one
 * @returns {i32} no node
 */
function refuse(error) {
	if (stateOf(ERROR) === 0) setState(ERROR, error);
	setState(AT, stateOf(PATTERN_LENGTH));
	return 0;
}

/**
 * @returns {boolean} whether the pattern is refused
 */
function isRefused() {
	return stateOf(ERROR) !== 0;
}

/**
 * @param {i32} index a position in the pattern
 * @returns {i32} the unit there, `-1` past the end
 */
function unitOf(index) {
	if (index >= stateOf(PATTERN_LENGTH)) return NO_UNIT;
	const text = stateOf(PATTERN);
	return load8(text + 8) === 1
		? load8(text + CHARACTERS + index)
		: load16(text + CHARACTERS + index * 2);
}

/**
 * @param {i32} ahead how many units past the current one
 * @returns {i32} the unit there, `-1` past the end
 */
function peek(ahead) {
	return unitOf(stateOf(AT) + ahead);
}

/**
 * @param {i32} count how many units to step over
 * @returns {void}
 */
function advance(count) {
	setState(AT, stateOf(AT) + count);
}

/**
 * @param {boolean} isWhole whether a surrogate pair is one
 * @returns {i32} the code point or unit read, `-1` past the end
 */
function readPoint(isWhole) {
	const unit = peek(0);
	if (unit === NO_UNIT) return NO_UNIT;
	advance(1);
	if (isWhole && (unit & 0xfc00) === 0xd800) {
		const next = peek(0);
		if ((next & 0xfffffc00) === 0xdc00) {
			advance(1);
			return ((unit - 0xd800) << 10) + next - 0xdc00 + 0x10000;
		}
	}
	return unit;
}

/**
 * @param {i32} type its type
 * @returns {i32} a new node, its other fields `0`
 */
function newNode(type) {
	const node = pushWord(NODES, type);
	for (let i = 1; i < NODE_WORDS; i++) pushWord(NODES, 0);
	return node;
}

/**
 * @param {i32} node a node
 * @param {i32} field one of its fields
 * @returns {i32} what it holds
 */
function fieldOf(node, field) {
	return wordOf(NODES, node + field);
}

/**
 * @param {i32} node a node
 * @param {i32} field one of its fields
 * @param {i32} value what it holds from now on
 * @returns {void}
 */
function setField(node, field, value) {
	setWord(NODES, node + field, value);
}

/**
 * @param {i32} parent a sequence or a choice
 * @param {i32} child its next part
 * @returns {void}
 */
function appendNode(parent, child) {
	const last = fieldOf(parent, LAST);
	setField(child, PREVIOUS, last);
	setField(child, NEXT, 0);
	if (last === 0) setField(parent, CHILD, child);
	else setField(last, NEXT, child);
	setField(parent, LAST, child);
}

/**
 * @param {i32} wide what each word of its bits is, and whether it holds the units past them
 * @param {i32} atEnd `1` when the text may end there
 * @returns {i32} a new set of what a part starts with
 */
function newHead(wide, atEnd) {
	const head = countOf(DATA);
	for (let i = 0; i < WIDE_WORD; i++) pushWord(DATA, wide);
	pushWord(DATA, wide === 0 ? 0 : 1);
	pushWord(DATA, atEnd);
	return head;
}

/**
 * @param {i32} first a head
 * @param {i32} second another
 * @returns {i32} what is in either, one of them when it holds the other
 */
function joinHeads(first, second) {
	if (first === second) return first;
	let isFirst = true;
	let isSecond = true;
	for (let i = 0; i < HEAD_WORDS; i++) {
		const one = wordOf(DATA, first + i);
		const other = wordOf(DATA, second + i);
		if ((one | other) !== one) isFirst = false;
		if ((one | other) !== other) isSecond = false;
	}
	if (isFirst) return first;
	if (isSecond) return second;
	const joined = countOf(DATA);
	for (let i = 0; i < HEAD_WORDS; i++) {
		pushWord(DATA, wordOf(DATA, first + i) | wordOf(DATA, second + i));
	}
	return joined;
}

/**
 * @param {i32} first a head
 * @param {i32} second another
 * @returns {boolean} whether a unit is in both, or the text may end in both
 */
function doHeadsMeet(first, second) {
	for (let i = 0; i < HEAD_WORDS; i++) {
		if ((wordOf(DATA, first + i) & wordOf(DATA, second + i)) !== 0) return true;
	}
	return false;
}

/**
 * @param {i32} low the first code point of a range to add to the set being made
 * @param {i32} high its last
 * @returns {void}
 */
function addRange(low, high) {
	pushWord(RANGES, low);
	pushWord(RANGES, high);
}

/**
 * Adds a set to the one being made.
 * @param {i32} set the set
 * @returns {void}
 */
function addSet(set) {
	const count = wordOf(DATA, set);
	for (let i = 0; i < count; i++) {
		addRange(wordOf(DATA, set + 1 + i * 2), wordOf(DATA, set + 2 + i * 2));
	}
}

/**
 * Sorts the ranges from a place on, by their first code point.
 * @param {i32} from the place
 * @param {i32} count how many ranges there are
 * @returns {void}
 */
function sortRanges(from, count) {
	let isSorted = true;
	for (let i = 1; i < count && isSorted; i++) {
		isSorted = wordOf(RANGES, from + i * 2 - 2) <= wordOf(RANGES, from + i * 2);
	}
	if (isSorted) return;
	let gap = 1;
	while (gap < count / 3) gap = gap * 3 + 1;
	while (gap > 0) {
		for (let i = gap; i < count; i++) {
			const low = wordOf(RANGES, from + i * 2);
			const high = wordOf(RANGES, from + i * 2 + 1);
			let to = i;
			while (to >= gap && wordOf(RANGES, from + (to - gap) * 2) > low) {
				setWord(RANGES, from + to * 2, wordOf(RANGES, from + (to - gap) * 2));
				setWord(
					RANGES,
					from + to * 2 + 1,
					wordOf(RANGES, from + (to - gap) * 2 + 1)
				);
				to -= gap;
			}
			setWord(RANGES, from + to * 2, low);
			setWord(RANGES, from + to * 2 + 1, high);
		}
		gap = (gap / 3) | 0;
	}
}

/**
 * Makes a set of the ranges added since a place.
 * @param {i32} from the place, how many words the ranges took before
 * @returns {i32} the set: how many ranges, then each one's ends, sorted and apart
 */
function finishSet(from) {
	const count = (countOf(RANGES) - from) >> 1;
	sortRanges(from, count);
	const set = pushWord(DATA, 0);
	let kept = 0;
	let end = -2;
	for (let i = 0; i < count; i++) {
		const low = wordOf(RANGES, from + i * 2);
		const high = wordOf(RANGES, from + i * 2 + 1);
		if (low <= end + 1) {
			if (high > end) {
				end = high;
				setWord(DATA, set + kept * 2, high);
			}
		} else {
			pushWord(DATA, low);
			pushWord(DATA, high);
			end = high;
			kept++;
		}
	}
	setWord(DATA, set, kept);
	truncate(RANGES, from);
	return set;
}

/**
 * @param {i32} low a code point
 * @param {i32} high another, not before it
 * @returns {i32} the set from one to the other
 */
function newRange(low, high) {
	const set = pushWord(DATA, 1);
	pushWord(DATA, low);
	pushWord(DATA, high);
	return set;
}

/**
 * @returns {i32} the last code point or unit of the pattern's mode
 */
function lastPoint() {
	return stateOf(IS_UNICODE) === 0 ? LAST_UNIT : LAST_POINT;
}

/**
 * @param {i32} set a set
 * @param {i32} edge one of its edges, by place
 * @returns {i32} where it is: a range's start, or what follows its end
 */
function edgeOf(set, edge) {
	if (edge >= wordOf(DATA, set) * 2) return INFINITE;
	return wordOf(DATA, set + 1 + edge) + (edge & 1);
}

/**
 * @param {i32} first a set
 * @param {i32} second another
 * @param {i32} operation what they make
 * @returns {i32} that set
 */
function combineSets(first, second, operation) {
	const from = countOf(RANGES);
	let one = 0;
	let other = 0;
	let start = -1;
	for (;;) {
		const left = edgeOf(first, one);
		const right = edgeOf(second, other);
		const at = Math.min(left, right);
		if (at === INFINITE) break;
		if (left === at) one++;
		if (right === at) other++;
		const isIn = ((operation >> ((one & 1) + (other & 1) * 2)) & 1) === 1;
		if (isIn && start === -1) {
			start = at;
		} else if (!isIn && start !== -1) {
			addRange(start, at - 1);
			start = -1;
		}
	}
	return finishSet(from);
}

/**
 * @param {i32} set a set
 * @returns {i32} every other code point or unit of the pattern's mode
 */
function complementOf(set) {
	return combineSets(newRange(0, lastPoint()), set, SUBTRACTION);
}

/**
 * @param {i32} set a set
 * @param {i32} point a code point
 * @returns {boolean} whether it is in the set
 */
function isInSet(set, point) {
	let low = 0;
	let high = wordOf(DATA, set) - 1;
	while (low <= high) {
		const middle = (low + high) >> 1;
		if (point < wordOf(DATA, set + 1 + middle * 2)) high = middle - 1;
		else if (point > wordOf(DATA, set + 2 + middle * 2)) low = middle + 1;
		else return true;
	}
	return false;
}

/**
 * @param {boolean} isUnicode whether by the `u` flag's rules
 * @returns {i32} the runs of what the `i` flag maps
 */
function foldRuns(isUnicode) {
	if (!isUnicode) return upperTable();
	let table = stateOf(FOLD_TABLE);
	if (table === 0) {
		table = newTable(4 + 401 * 16);
		readRuns(table, FOLDS, "");
		setState(FOLD_TABLE, table);
	}
	return table;
}

/**
 * `Canonicalize`, or a letter that stands for the same ones.
 * @param {i32} point a code point
 * @param {boolean} isUnicode whether by the `u` flag's rules
 * @returns {i32} what the `i` flag compares it as
 */
function foldPoint(point, isUnicode) {
	if (point < 128) {
		if (isUnicode) return point >= 65 && point <= 90 ? point + 32 : point;
		return point >= 97 && point <= 122 ? point - 32 : point;
	}
	const run = runOf(foldRuns(isUnicode), point);
	if (run === 0) return point;
	const step = load32(run + 8);
	if (step === 0 || (step === 2 && ((point - load32(run)) & 1) !== 0)) {
		return point;
	}
	const folded = point + load32(run + 12);
	return !isUnicode && folded < 128 ? point : folded;
}

/**
 * @param {i32} set a set
 * @returns {i32} it with every code point the `i` flag takes for one of its
 */
function closeOverCase(set) {
	const isUnicode = stateOf(IS_UNICODE) !== 0;
	const from = countOf(RANGES);
	const count = wordOf(DATA, set);
	if (count === 0) return set;
	addSet(set);
	for (let i = 0; i < count; i++) {
		const low = wordOf(DATA, set + 1 + i * 2);
		const high = wordOf(DATA, set + 2 + i * 2);
		if (low <= 90 && high >= 65) {
			addRange(Math.max(low, 65) + 32, Math.min(high, 90) + 32);
		}
		if (low <= 122 && high >= 97) {
			addRange(Math.max(low, 97) - 32, Math.min(high, 122) - 32);
		}
	}
	if (wordOf(DATA, set + count * 2) < 128) {
		if (isUnicode) {
			if (isInSet(set, 83) || isInSet(set, 115)) addRange(LONG_S, LONG_S);
			if (isInSet(set, 75) || isInSet(set, 107)) addRange(KELVIN, KELVIN);
		}
		return finishSet(from);
	}
	// First what its letters map to, then every letter that maps to one of those.
	const runs = foldRuns(isUnicode);
	const last = load32(runs);
	for (let pass = 0; pass < 2; pass++) {
		let known = set;
		if (pass === 1) {
			known = finishSet(from);
			addSet(known);
		}
		for (let i = 0; i < last; i++) {
			const run = runs + 4 + i * 16;
			const step = load32(run + 8);
			if (step === 0) continue;
			const end = load32(run + 4);
			const distance = load32(run + 12);
			for (let point = load32(run); point <= end; point += step) {
				const folded = point + distance;
				if (!isUnicode && point >= 128 && folded < 128) continue;
				if (pass === 0 && isInSet(known, point)) addRange(folded, folded);
				if (pass === 1 && isInSet(known, folded)) addRange(point, point);
			}
		}
	}
	return finishSet(from);
}

/**
 * @param {string} table a table of `regexp-data.js`
 * @returns {i32} its next number
 */
function readNumber(table) {
	let at = stateOf(CURSOR);
	let shift = 0;
	let value = 0;
	for (;;) {
		const byte = table.charCodeAt(at);
		at++;
		value |= (byte & 127) << shift;
		if (byte < 128) break;
		shift += 7;
	}
	setState(CURSOR, at);
	return value;
}

/**
 * @param {string} names a table of names
 * @param {i32} from where a name starts in the pattern
 * @param {i32} length how long it is
 * @returns {i32} which entry has that name, `-1` for none
 */
function findName(names, from, length) {
	let entry = 0;
	let at = 0;
	while (at < names.length) {
		let same = 0;
		while (
			same < length &&
			at + same < names.length &&
			names.charCodeAt(at + same) === unitOf(from + same)
		) {
			same++;
		}
		at += same;
		const end = names.charCodeAt(at);
		if (same === length && (end === 44 || end === 59)) return entry;
		while (names.charCodeAt(at) !== 44 && names.charCodeAt(at) !== 59) at++;
		if (names.charCodeAt(at) === 59) entry++;
		at++;
	}
	return -1;
}

/**
 * Adds the code points of some general categories to the set being made.
 * @param {i32} mask a bit for each category
 * @returns {void}
 */
function addCategories(mask) {
	let point = 0;
	setState(CURSOR, 0);
	while (stateOf(CURSOR) < CATEGORIES.length) {
		const at = stateOf(CURSOR);
		const byte = CATEGORIES.charCodeAt(at);
		setState(CURSOR, at + 1);
		const category = byte >> 3;
		/** @type {i32} */
		let length = (byte & 7) + 1;
		if (length === 8) length += readNumber(CATEGORIES);
		if (category === PAIRS) {
			if ((mask & 3) === 3) {
				addRange(point, point + length * 2 - 1);
			} else if ((mask & 3) !== 0) {
				const first = point + (mask & 3) - 1;
				for (let i = 0; i < length; i++) {
					addRange(first + i * 2, first + i * 2);
				}
			}
			point += length * 2;
		} else {
			if (((mask >> category) & 1) === 1) addRange(point, point + length - 1);
			point += length;
		}
	}
}

/**
 * @param {i32} index a binary property's place
 * @returns {i32} the set of its code points
 */
function propertySet(index) {
	setState(CURSOR, 0);
	for (let i = 0; i < index; i++) {
		const length = readNumber(PROPERTIES);
		setState(CURSOR, stateOf(CURSOR) + length);
	}
	const end = readNumber(PROPERTIES) + stateOf(CURSOR);
	const mask = readNumber(PROPERTIES);
	const base = readNumber(PROPERTIES);
	const from = countOf(RANGES);
	let edge = 0;
	let start = -1;
	while (stateOf(CURSOR) < end) {
		edge += readNumber(PROPERTIES);
		if (start === -1) {
			start = edge;
		} else {
			addRange(start, edge - 1);
			start = -1;
		}
	}
	if (start !== -1) addRange(start, LAST_POINT);
	let set = finishSet(from);
	if (mask !== 0) {
		addCategories(mask);
		set = combineSets(set, finishSet(from), DIFFERENCE);
	}
	return base === 0 ? set : combineSets(set, propertySet(base - 1), DIFFERENCE);
}

/**
 * @param {i32} script a script's place
 * @returns {i32} the set of its code points
 */
function scriptSet(script) {
	const from = countOf(RANGES);
	let point = 0;
	setState(CURSOR, 0);
	while (stateOf(CURSOR) < SCRIPTS.length) {
		const own = readNumber(SCRIPTS);
		const last = point + readNumber(SCRIPTS);
		if (own === script) addRange(point, last);
		point = last + 1;
	}
	return finishSet(from);
}

/**
 * @param {i32} script a script's place
 * @returns {i32} the set of the code points used in it
 */
function sharedScriptSet(script) {
	const own = scriptSet(script);
	const from = countOf(RANGES);
	// Whether each list has the script, for as long as the places are read.
	const lists = countOf(STRINGS);
	setState(CURSOR, 0);
	const count = readNumber(SHARED_SCRIPTS);
	for (let i = 0; i < count; i++) {
		let isIn = 0;
		for (let left = readNumber(SHARED_SCRIPTS); left > 0; left--) {
			if (readNumber(SHARED_SCRIPTS) === script) isIn = 1;
		}
		pushWord(STRINGS, isIn);
	}
	const places = stateOf(CURSOR);
	let set = own;
	for (let pass = 0; pass < 2; pass++) {
		let point = 0;
		setState(CURSOR, places);
		while (stateOf(CURSOR) < SHARED_SCRIPTS.length) {
			const first = point + readNumber(SHARED_SCRIPTS);
			point = first + readNumber(SHARED_SCRIPTS);
			const isIn = wordOf(STRINGS, lists + readNumber(SHARED_SCRIPTS));
			if (isIn === pass) addRange(first, point);
		}
		set = combineSets(set, finishSet(from), pass === 0 ? SUBTRACTION : UNION);
	}
	truncate(STRINGS, lists);
	return set;
}

/**
 * Adds a string to the ones being made, from the code points on the list of ranges.
 * @param {i32} from where they start there; they are taken off
 * @returns {void}
 */
function addString(from) {
	const string = pushWord(DATA, countOf(RANGES) - from);
	const count = countOf(RANGES);
	const ignoresCase = (stateOf(MODIFIERS) & IGNORES_CASE) !== 0;
	for (let i = from; i < count; i++) {
		const point = wordOf(RANGES, i);
		pushWord(DATA, ignoresCase ? foldPoint(point, true) : point);
	}
	truncate(RANGES, from);
	pushWord(STRINGS, string);
}

/**
 * Adds the sequences of a property of strings to the strings being made.
 * @param {i32} property its place
 * @returns {void}
 */
function addSequences(property) {
	setState(CURSOR, 0);
	const letters = countOf(RANGES);
	const count = readNumber(SEQUENCES);
	let point = 0;
	for (let i = 0; i < count; i++) {
		point += readNumber(SEQUENCES);
		pushWord(RANGES, point);
	}
	// The template read last, then room for a string of it.
	const template = countOf(RANGES);
	for (let i = 0; i < 16; i++) pushWord(RANGES, 0);
	for (let index = 0; index <= property; index++) {
		let last = 0;
		for (let left = readNumber(SEQUENCES); left > 0; left--) {
			const size = readNumber(SEQUENCES);
			const length = (size >> 4) + (size & 15);
			for (let i = size >> 4; i < length; i++) {
				const letter = readNumber(SEQUENCES);
				if ((letter & 1) === 0) {
					point = wordOf(RANGES, letters + (letter >> 1));
				} else {
					const distance = letter >> 1;
					last += (distance & 1) === 0 ? distance >> 1 : -((distance + 1) >> 1);
					point = last;
				}
				setWord(RANGES, template + i, point);
			}
			if (index === property) addTemplate(template, length);
		}
	}
	truncate(RANGES, letters);
}

/**
 * Adds every string of a template.
 * @param {i32} template where it is on the list of ranges
 * @param {i32} length how many code points it has
 * @returns {void}
 */
function addTemplate(template, length) {
	let marks = 0;
	let isOther = false;
	for (let i = 0; i < length; i++) {
		const point = wordOf(RANGES, template + i);
		if (point === ANY_TONE || point === OTHER_TONE) marks++;
		if (point === OTHER_TONE) isOther = true;
	}
	const firsts = marks > 0 ? TONES : 1;
	const seconds = marks > 1 ? TONES : 1;
	for (let first = 0; first < firsts; first++) {
		for (let second = 0; second < seconds; second++) {
			if (isOther && first === second) continue;
			const from = countOf(RANGES);
			let seen = 0;
			for (let i = 0; i < length; i++) {
				const point = wordOf(RANGES, template + i);
				if (point === ANY_TONE || point === OTHER_TONE) {
					pushWord(RANGES, TONE + (seen === 0 ? first : second));
					seen++;
				} else {
					pushWord(RANGES, point);
				}
			}
			addString(from);
		}
	}
}

/**
 * @param {i32} first a string
 * @param {i32} second another
 * @returns {i32} below, at or above `0` as the first sorts before, with or after
 */
function compareStrings(first, second) {
	const one = wordOf(DATA, first);
	const other = wordOf(DATA, second);
	for (let i = 1; i <= one && i <= other; i++) {
		const order = wordOf(DATA, first + i) - wordOf(DATA, second + i);
		if (order !== 0) return order;
	}
	return one - other;
}

/**
 * Makes a sorted list of the strings added since a place.
 * @param {i32} from the place
 * @returns {i32} the list: how many, then each; `0` for none
 */
function finishStrings(from) {
	const count = countOf(STRINGS) - from;
	if (count === 0) return 0;
	let gap = 1;
	while (gap < count / 3) gap = gap * 3 + 1;
	while (gap > 0) {
		for (let i = gap; i < count; i++) {
			const string = wordOf(STRINGS, from + i);
			let to = i;
			while (
				to >= gap &&
				compareStrings(wordOf(STRINGS, from + to - gap), string) > 0
			) {
				setWord(STRINGS, from + to, wordOf(STRINGS, from + to - gap));
				to -= gap;
			}
			setWord(STRINGS, from + to, string);
		}
		gap = (gap / 3) | 0;
	}
	const list = pushWord(DATA, 0);
	let kept = 0;
	for (let i = 0; i < count; i++) {
		const string = wordOf(STRINGS, from + i);
		if (kept > 0 && compareStrings(wordOf(DATA, list + kept), string) === 0) {
			continue;
		}
		pushWord(DATA, string);
		kept++;
	}
	setWord(DATA, list, kept);
	truncate(STRINGS, from);
	return list;
}

/**
 * @param {i32} first a list of strings, `0` for none
 * @param {i32} second another
 * @param {i32} operation what they make: `INTERSECTION` or `SUBTRACTION`
 * @returns {i32} that list
 */
function combineStrings(first, second, operation) {
	if (first === 0) return 0;
	const from = countOf(STRINGS);
	const count = wordOf(DATA, first);
	const others = second === 0 ? 0 : wordOf(DATA, second);
	let other = 0;
	for (let i = 1; i <= count; i++) {
		const string = wordOf(DATA, first + i);
		while (
			other < others &&
			compareStrings(wordOf(DATA, second + 1 + other), string) < 0
		) {
			other++;
		}
		const isBoth =
			other < others &&
			compareStrings(wordOf(DATA, second + 1 + other), string) === 0;
		if (isBoth === (operation === INTERSECTION)) pushWord(STRINGS, string);
	}
	return finishStrings(from);
}

/**
 * Adds a list of strings to the ones being made.
 * @param {i32} list the list, `0` for none
 * @returns {void}
 */
function addStrings(list) {
	if (list === 0) return;
	const count = wordOf(DATA, list);
	for (let i = 1; i <= count; i++) pushWord(STRINGS, wordOf(DATA, list + i));
}

/**
 * @param {i32} set a set
 * @returns {i32} a node that matches one of it
 */
function nodeOfSet(set) {
	if (
		wordOf(DATA, set) === 1 &&
		wordOf(DATA, set + 1) === wordOf(DATA, set + 2)
	) {
		const node = newNode(NODE_CHARACTER);
		setField(node, CHILD, wordOf(DATA, set + 1));
		return node;
	}
	const node = newNode(NODE_CLASS);
	setField(node, CHILD, set);
	return node;
}

/**
 * @param {i32} point a code point
 * @returns {i32} a node that matches it, in either case under the `i` flag
 */
function nodeOfPoint(point) {
	if ((stateOf(MODIFIERS) & IGNORES_CASE) !== 0) {
		const set = newRange(point, point);
		return nodeOfSet(closeOverCase(set));
	}
	const node = newNode(NODE_CHARACTER);
	setField(node, CHILD, point);
	return node;
}

/**
 * A choice of a class's strings, the longest first: those that start alike share
 * that start, so what stops early comes after what goes on.
 * @param {i32} list a sorted list of strings
 * @param {i32} from the first one meant
 * @param {i32} to the one after the last
 * @param {i32} depth how many code points they share
 * @returns {i32} the node
 */
function nodeOfStrings(list, from, to, depth) {
	const choice = newNode(NODE_CHOICE);
	const letters = countOf(RANGES);
	let at = from;
	let canEnd = false;
	while (at < to) {
		const string = wordOf(DATA, list + 1 + at);
		if (wordOf(DATA, string) === depth) {
			canEnd = true;
			at++;
			continue;
		}
		const point = wordOf(DATA, string + 1 + depth);
		let end = at + 1;
		while (
			end < to &&
			wordOf(DATA, wordOf(DATA, list + 1 + end) + 1 + depth) === point
		) {
			end++;
		}
		if (end === at + 1 && wordOf(DATA, string) === depth + 1) {
			addRange(point, point);
		} else {
			const sequence = newNode(NODE_SEQUENCE);
			const rest = nodeOfStrings(list, at, end, depth + 1);
			const first = nodeOfPoint(point);
			const isBackward = stateOf(IS_BACKWARD) !== 0;
			appendNode(sequence, isBackward ? rest : first);
			appendNode(sequence, isBackward ? first : rest);
			appendNode(choice, sequence);
		}
		at = end;
	}
	if (countOf(RANGES) !== letters) {
		const set = finishSet(letters);
		appendNode(
			choice,
			nodeOfSet(
				(stateOf(MODIFIERS) & IGNORES_CASE) === 0 ? set : closeOverCase(set)
			)
		);
	}
	if (canEnd) appendNode(choice, newNode(NODE_EMPTY));
	return choice;
}

/**
 * @param {i32} list a sorted list of strings
 * @returns {i32} the list of each one written backward
 */
function reverseStrings(list) {
	const from = countOf(STRINGS);
	const count = wordOf(DATA, list);
	for (let i = 1; i <= count; i++) {
		const string = wordOf(DATA, list + i);
		const length = wordOf(DATA, string);
		const reversed = pushWord(DATA, length);
		for (let at = length; at > 0; at--) {
			pushWord(DATA, wordOf(DATA, string + at));
		}
		pushWord(STRINGS, reversed);
	}
	return finishStrings(from);
}

/**
 * @param {i32} set a class's code points
 * @param {i32} strings its longer strings and the empty one, `0` for none
 * @returns {i32} a node that matches one, the longest first
 */
function nodeOfClass(set, strings) {
	if (strings === 0) return nodeOfSet(set);
	const list = stateOf(IS_BACKWARD) === 0 ? strings : reverseStrings(strings);
	const hasEmpty = wordOf(DATA, wordOf(DATA, list + 1)) === 0;
	const choice = nodeOfStrings(list, hasEmpty ? 1 : 0, wordOf(DATA, list), 0);
	appendNode(choice, nodeOfSet(set));
	if (hasEmpty) appendNode(choice, newNode(NODE_EMPTY));
	return choice;
}

/**
 * @param {i32} letter `d`, `s` or `w`
 * @returns {i32} the set `\d`, `\s` or `\w` matches
 */
function escapeSet(letter) {
	const from = countOf(RANGES);
	if (letter === 115) {
		addRange(9, 13);
		addRange(32, 32);
		addRange(0xa0, 0xa0);
		addRange(0x1680, 0x1680);
		addRange(0x2000, 0x200a);
		addRange(0x2028, 0x2029);
		addRange(0x202f, 0x202f);
		addRange(0x205f, 0x205f);
		addRange(0x3000, 0x3000);
		addRange(0xfeff, 0xfeff);
	} else {
		addRange(48, 57);
		if (letter === 119) {
			addRange(65, 90);
			addRange(95, 95);
			addRange(97, 122);
			if (
				stateOf(IS_UNICODE) !== 0 &&
				(stateOf(MODIFIERS) & IGNORES_CASE) !== 0
			) {
				addRange(LONG_S, LONG_S);
				addRange(KELVIN, KELVIN);
			}
		}
	}
	return finishSet(from);
}

/**
 * @param {i32} unit a unit
 * @returns {boolean} whether it may be in a property's name
 */
function isNameUnit(unit) {
	return (
		(unit >= 97 && unit <= 122) ||
		(unit >= 65 && unit <= 90) ||
		(unit >= 48 && unit <= 57) ||
		unit === 95
	);
}

/**
 * @param {i32} from where some text starts in the pattern
 * @param {i32} length how long it is
 * @param {string} text what it may be
 * @returns {boolean} whether it is that
 */
function isText(from, length, text) {
	if (length !== text.length) return false;
	for (let i = 0; i < length; i++) {
		if (unitOf(from + i) !== text.charCodeAt(i)) return false;
	}
	return true;
}

/**
 * Reads what follows `\p` or `\P`.
 * @param {boolean} isNegated whether every other code point is meant
 * @returns {i32} its set, `0` when it names no property; its strings are in `FOUND_STRINGS`
 */
function parseProperty(isNegated) {
	if (peek(0) !== 123) return 0;
	advance(1);
	const name = stateOf(AT);
	while (isNameUnit(peek(0))) advance(1);
	const nameLength = stateOf(AT) - name;
	let value = 0;
	let valueLength = 0;
	const hasValue = peek(0) === 61;
	if (hasValue) {
		advance(1);
		value = stateOf(AT);
		while (isNameUnit(peek(0))) advance(1);
		valueLength = stateOf(AT) - value;
	}
	if (peek(0) !== 125 || nameLength === 0) return 0;
	advance(1);
	let set = 0;
	if (hasValue) {
		const isCategory =
			isText(name, nameLength, "General_Category") ||
			isText(name, nameLength, "gc");
		if (isCategory) {
			set = categorySet(findName(CATEGORY_NAMES, value, valueLength));
		} else {
			const isScript =
				isText(name, nameLength, "Script") || isText(name, nameLength, "sc");
			const isShared =
				isText(name, nameLength, "Script_Extensions") ||
				isText(name, nameLength, "scx");
			if (!isScript && !isShared) return 0;
			const script = findName(SCRIPT_NAMES, value, valueLength);
			if (script === -1) return 0;
			set = isScript ? scriptSet(script) : sharedScriptSet(script);
		}
	} else {
		set = categorySet(findName(CATEGORY_NAMES, name, nameLength));
		if (set === 0) {
			const property = findName(PROPERTY_NAMES, name, nameLength);
			if (property !== -1) set = propertySet(property);
		}
		if (set === 0 && stateOf(HAS_SETS) !== 0 && !isNegated) {
			return parseStringProperty(name, nameLength);
		}
	}
	if (set === 0) return 0;
	const hasSets = stateOf(HAS_SETS) !== 0;
	if (hasSets && (stateOf(MODIFIERS) & IGNORES_CASE) !== 0) {
		set = closeOverCase(set);
	}
	return isNegated ? complementOf(set) : set;
}

/**
 * @param {i32} name where a property's name starts
 * @param {i32} length how long it is
 * @returns {i32} its code points, `0` when it names no property of strings; its strings are in `FOUND_STRINGS`
 */
function parseStringProperty(name, length) {
	const property = isText(name, length, "RGI_Emoji")
		? 6
		: findName(STRING_PROPERTY_NAMES, name, length);
	if (property === -1) return 0;
	const from = countOf(STRINGS);
	if (property === 6) {
		for (let i = 0; i < 6; i++) addSequences(i);
	} else {
		addSequences(property);
	}
	const strings = finishStrings(from);
	const start = countOf(RANGES);
	let set = finishSet(start);
	if (property === 4 || property === 6) {
		// The emoji of one code point, which flags are not.
		set = combineSets(
			propertySet(emojiProperty("Emoji_Presentation,")),
			propertySet(emojiProperty("Regional_Indicator,")),
			SUBTRACTION
		);
	}
	setState(FOUND_STRINGS, strings);
	return set;
}

/**
 * @param {string} name a binary property's first name, and what follows it in the table
 * @returns {i32} its place
 */
function emojiProperty(name) {
	let entry = 0;
	let same = 0;
	for (let at = 0; at < PROPERTY_NAMES.length; at++) {
		const unit = PROPERTY_NAMES.charCodeAt(at);
		if (same >= 0 && unit === name.charCodeAt(same)) {
			same++;
			if (same === name.length) return entry;
		} else {
			same = -1;
		}
		if (unit === 59) {
			entry++;
			same = 0;
		}
	}
	trap();
	return -1;
}

/**
 * @param {i32} category a name's place in `CATEGORY_NAMES`, `-1` for none
 * @returns {i32} the set of its code points, `0` for none
 */
function categorySet(category) {
	if (category === -1) return 0;
	setState(CURSOR, 0);
	let mask = 0;
	for (let i = 0; i <= category; i++) mask = readNumber(CATEGORY_MASKS);
	const from = countOf(RANGES);
	addCategories(mask);
	return finishSet(from);
}

/**
 * Reads `\d`, `\s`, `\w`, `\p{…}` or one of their opposites.
 * @param {boolean} isInClass whether it is in a class
 * @returns {i32} its set, `0` when it is another escape or refused
 */
function parseClassEscape(isInClass) {
	const letter = peek(1);
	setState(FOUND_STRINGS, 0);
	const small = letter | 32;
	if (letter < 65) return 0;
	if (small === 100 || small === 115 || small === 119) {
		advance(2);
		const set = escapeSet(small);
		return letter === small ? set : complementOf(set);
	}
	if (small === 112 && stateOf(IS_UNICODE) !== 0) {
		advance(2);
		const set = parseProperty(letter === 80);
		if (set === 0) refuse(isInClass ? FAIL_CLASS_PROPERTY : FAIL_PROPERTY);
		return set;
	}
	return 0;
}

/**
 * @param {i32} unit a unit
 * @returns {i32} what it is as a hexadecimal digit, `-1` for none
 */
function hexOf(unit) {
	if (unit >= 48 && unit <= 57) return unit - 48;
	const small = unit | 32;
	return small >= 97 && small <= 102 ? small - 87 : -1;
}

/**
 * @param {i32} count how many hexadecimal digits to read
 * @returns {i32} their number, `-1`, nothing being read, when there are fewer
 */
function parseHex(count) {
	let value = 0;
	for (let i = 0; i < count; i++) {
		const digit = hexOf(peek(i));
		if (digit === -1) return -1;
		value = value * 16 + digit;
	}
	advance(count);
	return value;
}

/**
 * Reads what follows `\u`.
 * @param {boolean} isUnicode whether by the `u` flag's rules, as a group's name always is
 * @returns {i32} its code point, `-1`, nothing being read, when it is none
 */
function parseUnicodeEscape(isUnicode) {
	const start = stateOf(AT);
	if (peek(0) === 123 && isUnicode) {
		advance(1);
		let value = 0;
		let digit = hexOf(peek(0));
		if (digit !== -1) {
			while (digit !== -1 && value <= LAST_POINT) {
				value = value * 16 + digit;
				advance(1);
				digit = hexOf(peek(0));
			}
			if (value <= LAST_POINT && peek(0) === 125) {
				advance(1);
				return value;
			}
		}
		setState(AT, start);
		return -1;
	}
	const value = parseHex(4);
	if (
		isUnicode &&
		value >= 0xd800 &&
		value <= 0xdbff &&
		peek(0) === 92 &&
		peek(1) === 117
	) {
		const between = stateOf(AT);
		advance(2);
		const next = parseHex(4);
		if (next >= 0xdc00 && next <= 0xdfff) {
			return ((value - 0xd800) << 10) + next - 0xdc00 + 0x10000;
		}
		setState(AT, between);
	}
	return value;
}

/**
 * @param {i32} unit a unit
 * @returns {boolean} whether it is one the grammar gives a meaning
 */
function isSyntaxUnit(unit) {
	return (
		(unit >= 36 &&
			unit <= 47 &&
			unit !== 37 &&
			unit !== 38 &&
			unit !== 39 &&
			unit !== 44 &&
			unit !== 45) ||
		unit === 63 ||
		(unit >= 91 && unit <= 94) ||
		(unit >= 123 && unit <= 125)
	);
}

/**
 * Reads up to three octal digits.
 * @returns {i32} their number, 255 at most
 */
function parseOctal() {
	let value = 0;
	let count = 0;
	while (count < 3 && peek(0) >= 48 && peek(0) <= 55) {
		const next = value * 8 + peek(0) - 48;
		if (next > 255) break;
		value = next;
		count++;
		advance(1);
	}
	return value;
}

/**
 * Reads a character's escape, its backslash the current unit.
 * @param {boolean} isInClass whether it is in a class
 * @returns {i32} the character
 */
function parseCharacterEscape(isInClass) {
	const isUnicode = stateOf(IS_UNICODE) !== 0;
	advance(1);
	const letter = readPoint(isUnicode);
	switch (letter) {
		case 102:
			return 12;
		case 110:
			return 10;
		case 114:
			return 13;
		case 116:
			return 9;
		case 118:
			return 11;
		case 99: {
			const control = peek(0);
			const small = control | 32;
			if (control !== NO_UNIT && small >= 97 && small <= 122) {
				advance(1);
				return control & 31;
			}
			if (isUnicode) return refuse(FAIL_UNICODE);
			if (isInClass && ((control >= 48 && control <= 57) || control === 95)) {
				advance(1);
				return control & 31;
			}
			// The backslash stands for itself.
			advance(-1);
			return 92;
		}
		case 48:
			if (peek(0) < 48 || peek(0) > 57) return 0;
			if (isUnicode) {
				return refuse(isInClass ? FAIL_CLASS_ESCAPE : FAIL_DECIMAL);
			}
			advance(-1);
			return parseOctal();
		case 120: {
			const value = parseHex(2);
			if (value !== -1) return value;
			return isUnicode ? refuse(FAIL_ESCAPE) : letter;
		}
		case 117: {
			const value = parseUnicodeEscape(isUnicode);
			if (value !== -1) return value;
			return isUnicode ? refuse(FAIL_UNICODE) : letter;
		}
		default:
			if (letter >= 49 && letter <= 55 && !isUnicode) {
				advance(-1);
				return parseOctal();
			}
			if (isUnicode) {
				if (isSyntaxUnit(letter) || (isInClass && letter === 45)) {
					return letter;
				}
				return refuse(
					isInClass && letter >= 49 && letter <= 55
						? FAIL_CLASS_ESCAPE
						: FAIL_ESCAPE
				);
			}
			return letter === 107 && hasNamedGroups() ? refuse(FAIL_ESCAPE) : letter;
	}
}

/**
 * Counts every group of the pattern, and finds whether one is named.
 * @returns {void}
 */
function scanGroups() {
	if (stateOf(ALL_GROUPS) !== -1) return;
	const length = stateOf(PATTERN_LENGTH);
	const hasSets = stateOf(HAS_SETS) !== 0;
	let count = 0;
	let depth = 0;
	for (let at = 0; at < length; at++) {
		const unit = unitOf(at);
		if (unit === 92) {
			at++;
		} else if (unit === 91) {
			if (depth === 0 || hasSets) depth++;
		} else if (unit === 93) {
			if (depth > 0) depth--;
		} else if (unit === 40 && depth === 0) {
			if (unitOf(at + 1) !== 63) {
				count++;
			} else if (
				unitOf(at + 2) === 60 &&
				unitOf(at + 3) !== 61 &&
				unitOf(at + 3) !== 33
			) {
				count++;
				setState(HAS_NAMES, 1);
			}
		}
	}
	setState(ALL_GROUPS, count);
}

/**
 * @returns {boolean} whether the pattern has a named group
 */
function hasNamedGroups() {
	scanGroups();
	return stateOf(HAS_NAMES) !== 0;
}

/**
 * Reads one member of a class without the `v` flag.
 * @returns {i32} the set an escape names, `0` for a character, which is in `FOUND_POINT`
 */
function parseClassAtom() {
	const isUnicode = stateOf(IS_UNICODE) !== 0;
	if (peek(0) !== 92) {
		setState(FOUND_POINT, readPoint(isUnicode));
		return 0;
	}
	const next = peek(1);
	if (next === NO_UNIT) return refuse(FAIL_ESCAPE_AT_END);
	if (next === 98 || (next === 45 && isUnicode)) {
		advance(2);
		setState(FOUND_POINT, next === 98 ? 8 : 45);
		return 0;
	}
	const set = parseClassEscape(true);
	if (set !== 0 || isRefused()) return set;
	setState(FOUND_POINT, parseCharacterEscape(true));
	return 0;
}

/**
 * Reads a class without the `v` flag, past its bracket and `^`.
 * @returns {i32} its set
 */
function parseClassRanges() {
	const from = countOf(RANGES);
	const isUnicode = stateOf(IS_UNICODE) !== 0;
	while (peek(0) !== NO_UNIT && peek(0) !== 93) {
		const first = parseClassAtom();
		const low = stateOf(FOUND_POINT);
		if (first !== 0) addSet(first);
		if (isRefused()) return 0;
		if (peek(0) !== 45) {
			if (first === 0) addRange(low, low);
			continue;
		}
		advance(1);
		if (peek(0) === NO_UNIT) break;
		if (peek(0) === 93) {
			if (first === 0) addRange(low, low);
			addRange(45, 45);
			break;
		}
		const second = parseClassAtom();
		const high = stateOf(FOUND_POINT);
		if (isRefused()) return 0;
		if (second !== 0) addSet(second);
		if (first !== 0 || second !== 0) {
			if (isUnicode) return refuse(FAIL_CLASS);
			if (first === 0) addRange(low, low);
			addRange(45, 45);
			if (second === 0) addRange(high, high);
			continue;
		}
		if (low > high) return refuse(FAIL_CLASS_ORDER);
		addRange(low, high);
	}
	if (peek(0) === NO_UNIT) return refuse(FAIL_CLASS_OPEN);
	return finishSet(from);
}

/**
 * @param {i32} unit a unit
 * @returns {boolean} whether two of it in a row are kept for later in a class with the `v` flag
 */
function isReservedDouble(unit) {
	return (
		unit === 33 ||
		(unit >= 35 && unit <= 38) ||
		(unit >= 42 && unit <= 44) ||
		unit === 46 ||
		(unit >= 58 && unit <= 64) ||
		unit === 94 ||
		unit === 96 ||
		unit === 126
	);
}

/**
 * @param {i32} unit a unit
 * @returns {boolean} whether a class with the `v` flag may escape it
 */
function isReservedPunctuator(unit) {
	return (
		unit === 33 ||
		unit === 35 ||
		unit === 37 ||
		unit === 38 ||
		unit === 44 ||
		unit === 45 ||
		(unit >= 58 && unit <= 62) ||
		unit === 64 ||
		unit === 96 ||
		unit === 126
	);
}

/**
 * Reads one character of a class with the `v` flag.
 * @returns {i32} it
 */
function parseSetCharacter() {
	const unit = peek(0);
	const next = peek(1);
	if (unit === 92) {
		if (next === NO_UNIT) return refuse(FAIL_ESCAPE_AT_END);
		if (next === 98 || isReservedPunctuator(next)) {
			advance(2);
			return next === 98 ? 8 : next;
		}
		return parseCharacterEscape(true);
	}
	if (
		unit === 40 ||
		unit === 41 ||
		unit === 45 ||
		unit === 47 ||
		(unit >= 91 && unit <= 93) ||
		(unit >= 123 && unit <= 125)
	) {
		return refuse(FAIL_SET_CHARACTER);
	}
	if (unit === next && isReservedDouble(unit)) {
		return refuse(FAIL_SET_OPERATION);
	}
	return readPoint(true);
}

/**
 * Reads `\q{…}`.
 * @returns {i32} its strings of one code point as a set; the others are in `FOUND_STRINGS`
 */
function parseStrings() {
	advance(2);
	if (peek(0) !== 123) return refuse(FAIL_ESCAPE);
	advance(1);
	const singles = countOf(RANGES);
	const strings = countOf(STRINGS);
	let set = finishSet(singles);
	for (;;) {
		const from = countOf(RANGES);
		while (peek(0) !== NO_UNIT && peek(0) !== 125 && peek(0) !== 124) {
			pushWord(RANGES, parseSetCharacter());
			if (isRefused()) return 0;
		}
		if (countOf(RANGES) === from + 1) {
			const point = wordOf(RANGES, from);
			truncate(RANGES, from);
			set = combineSets(set, newRange(point, point), UNION);
		} else {
			addString(from);
		}
		if (peek(0) !== 124) break;
		advance(1);
	}
	if (peek(0) === NO_UNIT) return refuse(FAIL_CLASS_OPEN);
	advance(1);
	setState(FOUND_STRINGS, finishStrings(strings));
	return (stateOf(MODIFIERS) & IGNORES_CASE) === 0 ? set : closeOverCase(set);
}

/**
 * Reads one operand of a class with the `v` flag.
 * @returns {i32} its set, `0` for a character, which is in `FOUND_POINT`; its strings are in `FOUND_STRINGS`
 */
function parseSetOperand() {
	setState(FOUND_STRINGS, 0);
	if (peek(0) === 92) {
		if (peek(1) === 113) return parseStrings();
		const set = parseClassEscape(true);
		if (set !== 0 || isRefused()) return set;
	}
	if (peek(0) === 91) return parseClassSet();
	setState(FOUND_POINT, parseSetCharacter());
	return 0;
}

/**
 * @param {i32} low a character
 * @param {i32} high another, or the same
 * @returns {i32} the set from one to the other, in either case under the `i` flag
 */
function operandRange(low, high) {
	const set = newRange(low, high);
	return (stateOf(MODIFIERS) & IGNORES_CASE) === 0 ? set : closeOverCase(set);
}

/**
 * @param {i32} depth how many groups or sets are open
 * @returns {boolean} whether the stack may have no room for them
 */
function isTooDeep(depth) {
	return load32(STACK_TOP) + depth * GROUP_BYTES > load32(STACK_LIMIT);
}

/**
 * Reads a class with the `v` flag, its bracket the current unit.
 * @returns {i32} its set; its strings are in `FOUND_STRINGS`
 */
function parseClassSet() {
	const depth = stateOf(DEPTH) + 1;
	if (isTooDeep(depth)) return refuse(FAIL_TOO_LARGE);
	setState(DEPTH, depth);
	advance(1);
	const isNegated = peek(0) === 94;
	if (isNegated) advance(1);
	const ranges = countOf(RANGES);
	const from = countOf(STRINGS);
	let set = finishSet(ranges);
	let strings = 0;
	let hasStrings = false;
	if (peek(0) !== 93 && peek(0) !== NO_UNIT) {
		set = parseSetOperand();
		strings = stateOf(FOUND_STRINGS);
		const low = stateOf(FOUND_POINT);
		if (isRefused()) return 0;
		const operator = peek(0);
		if ((operator === 45 || operator === 38) && peek(1) === operator) {
			const isBoth = operator === 38;
			if (set === 0) set = operandRange(low, low);
			hasStrings = strings !== 0;
			while (peek(0) !== NO_UNIT && peek(0) !== 93) {
				if (peek(0) !== operator || peek(1) !== operator) {
					return refuse(FAIL_SET_OPERATION);
				}
				advance(2);
				if (isBoth && peek(0) === 38) return refuse(FAIL_SET_CHARACTER);
				let other = parseSetOperand();
				if (isRefused()) return 0;
				if (other === 0) {
					const point = stateOf(FOUND_POINT);
					other = operandRange(point, point);
				}
				const others = stateOf(FOUND_STRINGS);
				if (others === 0 && isBoth) hasStrings = false;
				const operation = isBoth ? INTERSECTION : SUBTRACTION;
				set = combineSets(set, other, operation);
				strings = combineStrings(strings, others, operation);
			}
		} else {
			parseClassUnion(set, strings, low);
			if (isRefused()) return 0;
			set = finishSet(ranges);
			strings = finishStrings(from);
			hasStrings = strings !== 0;
		}
	}
	if (peek(0) === NO_UNIT) return refuse(FAIL_CLASS_OPEN);
	if (isNegated && hasStrings) return refuse(FAIL_NEGATED_STRINGS);
	advance(1);
	setState(DEPTH, depth - 1);
	if (isNegated) set = complementOf(set);
	setState(
		FOUND_STRINGS,
		strings !== 0 && wordOf(DATA, strings) === 0 ? 0 : strings
	);
	return set;
}

/**
 * Reads the rest of a union in a class with the `v` flag, and adds all of it
 * to the set and the strings being made.
 * @param {i32} first the set of its first operand, `0` for a character
 * @param {i32} strings the strings of that operand
 * @param {i32} point that character
 * @returns {void}
 */
function parseClassUnion(first, strings, point) {
	let set = first;
	let low = point;
	addStrings(strings);
	let isRange = false;
	for (;;) {
		if (set !== 0) addSet(set);
		const unit = peek(0);
		if (unit === 45) {
			if (peek(1) === 45) {
				refuse(FAIL_SET_OPERATION);
				return;
			}
			if (set !== 0 || isRange) {
				refuse(FAIL_CLASS);
				return;
			}
			advance(1);
			set = parseSetOperand();
			if (isRefused()) return;
			if (set !== 0) {
				refuse(FAIL_CLASS);
				return;
			}
			const high = stateOf(FOUND_POINT);
			if (low > high) {
				refuse(FAIL_CLASS_ORDER);
				return;
			}
			addSet(operandRange(low, high));
			isRange = true;
			continue;
		}
		if (set === 0 && !isRange) addSet(operandRange(low, low));
		if (unit === NO_UNIT || unit === 93) return;
		isRange = false;
		set = parseSetOperand();
		if (isRefused()) return;
		low = stateOf(FOUND_POINT);
		addStrings(stateOf(FOUND_STRINGS));
	}
}

/**
 * Reads a class, its bracket the current unit.
 * @returns {i32} its node
 */
function parseClass() {
	if (stateOf(HAS_SETS) !== 0) {
		const set = parseClassSet();
		if (isRefused()) return 0;
		return nodeOfClass(set, stateOf(FOUND_STRINGS));
	}
	advance(1);
	const isNegated = peek(0) === 94;
	if (isNegated) advance(1);
	let set = parseClassRanges();
	if (isRefused()) return 0;
	advance(1);
	if ((stateOf(MODIFIERS) & IGNORES_CASE) !== 0) set = closeOverCase(set);
	return nodeOfSet(isNegated ? complementOf(set) : set);
}

/**
 * Reads the digits of a quantifier.
 * @returns {i32} their number, `INFINITE` for one past it, `-1` for none
 */
function parseDigits() {
	if (peek(0) < 48 || peek(0) > 57) return -1;
	let value = 0;
	while (peek(0) >= 48 && peek(0) <= 57) {
		const digit = peek(0) - 48;
		value = value > (INFINITE - digit) / 10 ? INFINITE : value * 10 + digit;
		advance(1);
	}
	return value;
}

/**
 * Reads `{n}`, `{n,}` or `{n,m}` into `MINIMUM` and `MAXIMUM`.
 * @returns {boolean} whether it is there; nothing is read when it is not
 */
function parseInterval() {
	const start = stateOf(AT);
	advance(1);
	const minimum = parseDigits();
	let maximum = minimum;
	if (minimum !== -1 && peek(0) === 44) {
		advance(1);
		maximum = parseDigits();
		if (maximum === -1) maximum = INFINITE;
	}
	if (minimum === -1 || peek(0) !== 125) {
		setState(AT, start);
		return false;
	}
	advance(1);
	setState(MINIMUM, minimum);
	setState(MAXIMUM, maximum);
	return true;
}

/**
 * @param {i32} point a code point
 * @param {boolean} isFirst whether a name starts with it
 * @returns {boolean} whether it may be there in a group's name
 */
function isIdentifierPoint(point, isFirst) {
	if (point < 128) {
		return (
			point === 36 ||
			(isNameUnit(point) && !(isFirst && point >= 48 && point <= 57))
		);
	}
	if (!isFirst && (point === 0x200c || point === 0x200d)) return true;
	return isInSet(
		propertySet(emojiProperty(isFirst ? "ID_Start," : "ID_Continue,")),
		point
	);
}

/**
 * Reads a group's name and the `>` after it.
 * @returns {i32} the name as a string of the state, `0` when it is refused
 */
function parseName() {
	const from = countOf(RANGES);
	for (;;) {
		const start = stateOf(AT);
		let point = readPoint(true);
		if (point === 62 && countOf(RANGES) !== from) break;
		if (point === 92 && peek(0) === 117) {
			advance(1);
			point = parseUnicodeEscape(true);
			if (point === -1) return refuse(FAIL_UNICODE);
		} else if (point === 92 || start === stateOf(AT)) {
			return refuse(FAIL_NAME);
		}
		if (!isIdentifierPoint(point, countOf(RANGES) === from)) {
			return refuse(FAIL_NAME);
		}
		pushWord(RANGES, point);
	}
	const count = countOf(RANGES);
	const name = pushWord(DATA, count - from);
	for (let i = from; i < count; i++) pushWord(DATA, wordOf(RANGES, i));
	truncate(RANGES, from);
	return name;
}

/**
 * @param {i32} first a chain of alternatives
 * @param {i32} second another
 * @returns {boolean} whether both can take part in one match
 */
function doBranchesMeet(first, second) {
	let one = first;
	while (one !== 0) {
		let other = second;
		while (other !== 0) {
			if (
				wordOf(DATA, one + 1) === wordOf(DATA, other + 1) &&
				wordOf(DATA, one + 2) !== wordOf(DATA, other + 2)
			) {
				return false;
			}
			other = wordOf(DATA, other);
		}
		one = wordOf(DATA, one);
	}
	return true;
}

/**
 * Names a group, unless one it can meet has that name.
 * @param {i32} name the name
 * @param {i32} group the group's number
 * @returns {void}
 */
function nameGroup(name, group) {
	const count = countOf(NAMES);
	const branch = stateOf(BRANCH);
	for (let i = 0; i < count; i += 3) {
		if (
			compareStrings(wordOf(NAMES, i), name) === 0 &&
			doBranchesMeet(wordOf(NAMES, i + 2), branch)
		) {
			refuse(FAIL_DUPLICATE);
			return;
		}
	}
	pushWord(NAMES, name);
	pushWord(NAMES, group);
	pushWord(NAMES, branch);
}

/**
 * Reads the modifiers of a group, past its `(?`, up to the colon.
 * @returns {i32} the modifiers in it, `-1` when they are refused
 */
function parseModifiers() {
	let added = 0;
	let removed = 0;
	let isRemoving = false;
	for (;;) {
		const unit = peek(0);
		if (unit === 58) break;
		if (unit === 45) {
			if (isRemoving) {
				refuse(FAIL_DASHES);
				return -1;
			}
			isRemoving = true;
		} else {
			const flag =
				unit === 105
					? IGNORES_CASE
					: unit === 109
						? IS_MULTILINE
						: unit === 115
							? DOT_ALL
							: 0;
			if (flag === 0) {
				refuse(FAIL_GROUP);
				return -1;
			}
			if (((added | removed) & flag) !== 0) {
				refuse(FAIL_REPEATED);
				return -1;
			}
			if (isRemoving) removed |= flag;
			else added |= flag;
		}
		advance(1);
	}
	advance(1);
	if ((added | removed) === 0) {
		refuse(FAIL_FLAG_GROUP);
		return -1;
	}
	return (stateOf(MODIFIERS) | added) & ~removed;
}

/**
 * Reads the disjunction of a group and the parenthesis after it.
 * @returns {i32} its node
 */
function parseGroupBody() {
	const node = parseDisjunction();
	if (isRefused()) return 0;
	if (peek(0) !== 41) return refuse(FAIL_GROUP_OPEN);
	advance(1);
	return node;
}

/**
 * Reads a group or a lookaround, its parenthesis the current unit.
 * @returns {i32} its node
 */
function parseGroup() {
	advance(1);
	let isNamed = false;
	if (peek(0) === 63) {
		advance(1);
		const unit = peek(0);
		if (unit === 58) {
			advance(1);
			const node = parseGroupBody();
			setState(CAN_REPEAT, 1);
			return node;
		}
		if (unit === 105 || unit === 109 || unit === 115 || unit === 45) {
			const before = stateOf(MODIFIERS);
			const modifiers = parseModifiers();
			if (isRefused()) return 0;
			setState(MODIFIERS, modifiers);
			const node = parseGroupBody();
			setState(MODIFIERS, before);
			setState(CAN_REPEAT, 1);
			return node;
		}
		let isBehind = false;
		let kind = unit;
		if (unit === 60) {
			const next = peek(1);
			if (next === 61 || next === 33) {
				isBehind = true;
				kind = next;
				advance(1);
			}
		}
		if (kind === 61 || kind === 33) {
			advance(1);
			const before = stateOf(IS_BACKWARD);
			const groups = stateOf(GROUP_COUNT);
			setState(IS_BACKWARD, isBehind ? 1 : 0);
			const body = parseGroupBody();
			setState(IS_BACKWARD, before);
			if (isRefused()) return 0;
			const node = newNode(NODE_LOOK);
			setField(node, CHILD, body);
			setField(
				node,
				FLAG,
				(isBehind ? LOOKS_BEHIND : 0) | (kind === 33 ? IS_NEGATIVE : 0)
			);
			setField(node, FIRST_GROUP, groups + 1);
			setField(node, LAST_GROUP, stateOf(GROUP_COUNT));
			setState(CAN_REPEAT, isBehind || stateOf(IS_UNICODE) !== 0 ? NEVER : 1);
			return node;
		}
		if (unit !== 60) return refuse(FAIL_GROUP);
		advance(1);
		isNamed = true;
	}
	const group = stateOf(GROUP_COUNT) + 1;
	if (group > MOST_GROUPS) return refuse(FAIL_TOO_MANY);
	setState(GROUP_COUNT, group);
	if (isNamed) {
		const name = parseName();
		if (isRefused()) return 0;
		nameGroup(name, group);
		if (isRefused()) return 0;
	}
	const body = parseGroupBody();
	if (isRefused()) return 0;
	const node = newNode(NODE_GROUP);
	setField(node, CHILD, body);
	setField(node, MIN, group);
	setState(CAN_REPEAT, 1);
	return node;
}

/**
 * @param {i32} group a group's number, `0` for one of a name not yet known
 * @returns {i32} a node that matches what it took
 */
function newReference(group) {
	const node = newNode(NODE_REFERENCE);
	const list = pushWord(DATA, 1);
	pushWord(DATA, group);
	setField(node, CHILD, list);
	setField(
		node,
		FLAG,
		((stateOf(MODIFIERS) & IGNORES_CASE) === 0 ? 0 : REFERS_FOLDED) |
			(stateOf(IS_UNICODE) === 0 ? 0 : REFERS_UNICODE)
	);
	return node;
}

/**
 * Reads a decimal escape that names a group.
 * @returns {i32} its node, `0`, nothing being read, when there is no such group
 */
function parseReference() {
	const start = stateOf(AT);
	advance(1);
	let value = 0;
	while (peek(0) >= 48 && peek(0) <= 57 && value <= MOST_GROUPS) {
		value = value * 10 + peek(0) - 48;
		advance(1);
	}
	if (value > stateOf(GROUP_COUNT)) {
		scanGroups();
		if (value > stateOf(ALL_GROUPS)) {
			setState(AT, start);
			return 0;
		}
	}
	return newReference(value);
}

/**
 * Reads an escape outside a class, its backslash the current unit.
 * @returns {i32} its node
 */
function parseEscape() {
	const next = peek(1);
	const isUnicode = stateOf(IS_UNICODE) !== 0;
	if (next === NO_UNIT) return refuse(FAIL_ESCAPE_AT_END);
	if (next === 98 || next === 66) {
		advance(2);
		const node = newNode(NODE_BOUNDARY);
		setField(node, FLAG, next === 66 ? 1 : 0);
		setField(node, CHILD, escapeSet(119));
		setState(CAN_REPEAT, 0);
		return node;
	}
	if (next >= 49 && next <= 57) {
		const reference = parseReference();
		if (reference !== 0) return reference;
		if (isUnicode) return refuse(FAIL_ESCAPE);
		if (next >= 56) {
			advance(2);
			return nodeOfPoint(next);
		}
	}
	if (next === 107 && (isUnicode || hasNamedGroups())) {
		advance(2);
		if (peek(0) !== 60) return refuse(FAIL_NAMED_REFERENCE);
		advance(1);
		const name = parseName();
		if (isRefused()) return 0;
		const node = newReference(0);
		pushWord(REFERENCES, node);
		pushWord(REFERENCES, name);
		return node;
	}
	const set = parseClassEscape(false);
	if (isRefused()) return 0;
	if (set !== 0) {
		const strings = stateOf(FOUND_STRINGS);
		return nodeOfClass(
			(stateOf(MODIFIERS) & IGNORES_CASE) === 0 ? set : closeOverCase(set),
			strings
		);
	}
	const point = parseCharacterEscape(false);
	return isRefused() ? 0 : nodeOfPoint(point);
}

/**
 * Reads one term, without the quantifier after it.
 * @returns {i32} its node; `CAN_REPEAT` tells whether it may have a quantifier
 */
function parseTerm() {
	const unit = peek(0);
	const modifiers = stateOf(MODIFIERS);
	setState(CAN_REPEAT, 1);
	switch (unit) {
		case 94:
			advance(1);
			setState(CAN_REPEAT, 0);
			return newNode(
				(modifiers & IS_MULTILINE) === 0 ? NODE_START : NODE_LINE_START
			);
		case 36:
			advance(1);
			setState(CAN_REPEAT, 0);
			return newNode(
				(modifiers & IS_MULTILINE) === 0 ? NODE_END : NODE_LINE_END
			);
		case 40:
			return parseGroup();
		case 91:
			return parseClass();
		case 92:
			return parseEscape();
		case 46: {
			advance(1);
			const from = countOf(RANGES);
			if ((modifiers & DOT_ALL) === 0) {
				addRange(10, 10);
				addRange(13, 13);
				addRange(0x2028, 0x2029);
			}
			return nodeOfSet(complementOf(finishSet(from)));
		}
		case 42:
		case 43:
		case 63:
			return refuse(FAIL_NOTHING_TO_REPEAT);
		case 123:
			if (parseInterval()) return refuse(FAIL_NOTHING_TO_REPEAT);
			break;
		default:
			break;
	}
	const isUnicode = stateOf(IS_UNICODE) !== 0;
	if (isUnicode && (unit === 123 || unit === 125 || unit === 93)) {
		return refuse(FAIL_LONE_BRACKET);
	}
	return nodeOfPoint(readPoint(isUnicode));
}

/**
 * Reads the quantifier after a term.
 * @param {i32} term the term
 * @param {i32} groups how many groups there were before it
 * @returns {i32} the term with its quantifier, itself without one
 */
function parseQuantifier(term, groups) {
	const unit = peek(0);
	if (unit === 42 || unit === 43 || unit === 63) {
		advance(1);
		setState(MINIMUM, unit === 43 ? 1 : 0);
		setState(MAXIMUM, unit === 63 ? 1 : INFINITE);
	} else if (unit === 123) {
		if (!parseInterval()) {
			return stateOf(IS_UNICODE) === 0 ? term : refuse(FAIL_INCOMPLETE);
		}
		if (stateOf(MAXIMUM) < stateOf(MINIMUM)) return refuse(FAIL_RANGE);
	} else {
		return term;
	}
	if (stateOf(CAN_REPEAT) === NEVER) return refuse(FAIL_QUANTIFIER);
	const isLazy = peek(0) === 63;
	if (isLazy) advance(1);
	const maximum = stateOf(MAXIMUM);
	if (maximum === 0) return newNode(NODE_EMPTY);
	if (maximum === 1 && stateOf(MINIMUM) === 1) return term;
	const node = newNode(NODE_QUANTIFIER);
	setField(node, CHILD, term);
	setField(node, MIN, stateOf(MINIMUM));
	setField(node, MAX, maximum);
	setField(node, FLAG, isLazy ? 1 : 0);
	setField(node, FIRST_GROUP, groups + 1);
	setField(node, LAST_GROUP, stateOf(GROUP_COUNT));
	return node;
}

/**
 * Reads the terms up to a `|`, a `)` or the end.
 * @returns {i32} a node of them all
 */
function parseAlternative() {
	const sequence = newNode(NODE_SEQUENCE);
	while (!isRefused()) {
		const unit = peek(0);
		if (unit === NO_UNIT || unit === 124 || unit === 41) break;
		const groups = stateOf(GROUP_COUNT);
		let term = parseTerm();
		if (isRefused()) break;
		if (stateOf(CAN_REPEAT) !== 0) {
			term = parseQuantifier(term, groups);
			if (isRefused()) break;
		}
		if (fieldOf(term, TYPE) !== NODE_EMPTY) appendNode(sequence, term);
	}
	const only = fieldOf(sequence, CHILD);
	return only !== 0 && fieldOf(only, NEXT) === 0 ? only : sequence;
}

/**
 * Reads alternatives up to a `)` or the end.
 * @returns {i32} a node of them all
 */
function parseDisjunction() {
	const depth = stateOf(DEPTH) + 1;
	if (isTooDeep(depth)) return refuse(FAIL_TOO_LARGE);
	setState(DEPTH, depth);
	const outer = stateOf(BRANCH);
	const disjunction = stateOf(DISJUNCTIONS) + 1;
	setState(DISJUNCTIONS, disjunction);
	let choice = 0;
	let alternative = 0;
	for (let index = 0; !isRefused(); index++) {
		setState(BRANCH, pushWord(DATA, outer));
		pushWord(DATA, disjunction);
		pushWord(DATA, index);
		alternative = parseAlternative();
		if (isRefused()) break;
		const isLast = peek(0) !== 124;
		if (choice === 0 && !isLast) choice = newNode(NODE_CHOICE);
		if (choice !== 0) appendNode(choice, alternative);
		if (isLast) break;
		advance(1);
	}
	setState(BRANCH, outer);
	setState(DEPTH, depth - 1);
	return choice === 0 ? alternative : choice;
}

/**
 * Finds the groups that named references mean.
 * @returns {void}
 */
function resolveReferences() {
	const count = countOf(REFERENCES);
	const names = countOf(NAMES);
	for (let i = 0; i < count; i += 2) {
		const name = wordOf(REFERENCES, i + 1);
		const list = pushWord(DATA, 0);
		let found = 0;
		for (let j = 0; j < names; j += 3) {
			if (compareStrings(wordOf(NAMES, j), name) !== 0) continue;
			pushWord(DATA, wordOf(NAMES, j + 1));
			found++;
		}
		if (found === 0) {
			refuse(FAIL_UNKNOWN_NAME);
			return;
		}
		setWord(DATA, list, found);
		setField(wordOf(REFERENCES, i), CHILD, list);
	}
}

/**
 * @param {i32} set a set
 * @returns {i32} the units its code points start with
 */
function headOfSet(set) {
	const head = newHead(0, 0);
	const count = wordOf(DATA, set);
	for (let i = 0; i < count; i++) {
		const high = wordOf(DATA, set + 2 + i * 2);
		for (
			let point = wordOf(DATA, set + 1 + i * 2);
			point <= high && point < 256;
			point++
		) {
			const word = head + (point >> 5);
			setWord(DATA, word, wordOf(DATA, word) | (1 << (point & 31)));
		}
		if (high > 255) setWord(DATA, head + WIDE_WORD, 1);
	}
	return head;
}

/**
 * Finds what a node and those in it start with, and whether they can match nothing.
 * @param {i32} node the node
 * @returns {void}
 */
function findHeads(node) {
	const type = fieldOf(node, TYPE);
	const child = fieldOf(node, CHILD);
	let head = stateOf(NOTHING);
	let isEmpty = true;
	if (type === NODE_CHARACTER) {
		head = headOfSet(newRange(child, child));
		isEmpty = false;
	} else if (type === NODE_CLASS) {
		head = headOfSet(child);
		isEmpty = false;
	} else if (type === NODE_SEQUENCE) {
		let part = child;
		while (part !== 0) {
			findHeads(part);
			if (isEmpty) {
				head = joinHeads(head, fieldOf(part, HEAD));
				isEmpty = fieldOf(part, CAN_BE_EMPTY) !== 0;
			}
			part = fieldOf(part, NEXT);
		}
	} else if (type === NODE_CHOICE) {
		let part = child;
		isEmpty = false;
		while (part !== 0) {
			findHeads(part);
			head = joinHeads(head, fieldOf(part, HEAD));
			if (fieldOf(part, CAN_BE_EMPTY) !== 0) isEmpty = true;
			part = fieldOf(part, NEXT);
		}
	} else if (type === NODE_GROUP || type === NODE_QUANTIFIER) {
		findHeads(child);
		head = fieldOf(child, HEAD);
		isEmpty =
			fieldOf(child, CAN_BE_EMPTY) !== 0 ||
			(type === NODE_QUANTIFIER && fieldOf(node, MIN) === 0);
	} else if (type === NODE_LOOK) {
		findHeads(child);
	} else if (type === NODE_REFERENCE) {
		head = stateOf(ANYTHING);
	}
	setField(node, HEAD, head);
	setField(node, CAN_BE_EMPTY, isEmpty ? 1 : 0);
}

/**
 * @param {i32} node a node
 * @param {i32} after what can come after it
 * @returns {i32} what the text can go on with where it starts
 */
function headWith(node, after) {
	const head = fieldOf(node, HEAD);
	return fieldOf(node, CAN_BE_EMPTY) === 0 ? head : joinHeads(head, after);
}

/**
 * Finds what can come after a node and each one in it, read forward.
 * @param {i32} node the node
 * @param {i32} after what can come after it
 * @param {boolean} isBackward whether it is read backward, where anything may
 * @returns {void}
 */
function findAfter(node, after, isBackward) {
	const type = fieldOf(node, TYPE);
	const child = fieldOf(node, CHILD);
	setField(node, AFTER, after);
	if (type === NODE_SEQUENCE) {
		let next = after;
		let part = fieldOf(node, LAST);
		while (part !== 0) {
			findAfter(part, next, isBackward);
			if (!isBackward) {
				const own = fieldOf(part, TYPE);
				next = own === NODE_END ? stateOf(ONLY_END) : headWith(part, next);
			}
			part = fieldOf(part, PREVIOUS);
		}
	} else if (type === NODE_CHOICE) {
		let rest = stateOf(NOTHING);
		let part = fieldOf(node, LAST);
		while (part !== 0) {
			findAfter(part, after, isBackward);
			setField(part, REST, rest);
			rest = joinHeads(rest, headWith(part, after));
			part = fieldOf(part, PREVIOUS);
		}
	} else if (type === NODE_GROUP) {
		findAfter(child, after, isBackward);
	} else if (type === NODE_QUANTIFIER) {
		findAfter(
			child,
			isBackward || fieldOf(node, MAX) === 1
				? after
				: joinHeads(fieldOf(child, HEAD), after),
			isBackward
		);
	} else if (type === NODE_LOOK) {
		findAfter(
			child,
			stateOf(ANYTHING),
			(fieldOf(node, FLAG) & LOOKS_BEHIND) !== 0
		);
	}
}

/**
 * @param {i32} units up to three units, a byte each
 * @param {i32} unit another one
 * @param {i32} count how many there are
 * @returns {i32} them with it, in the places of the last one there may be
 */
function withUnit(units, unit, count) {
	if (count === 0) return unit | (unit << 8) | (unit << 16);
	if (count === 1) return (units & 0xff) | (unit << 8) | (unit << 16);
	return (units & 0xffff) | (unit << 16);
}

/**
 * Finishes the table at the end of the tables, or finds the same one before it.
 * @param {i32} table where it starts
 * @returns {i32} how many bytes past the program's start it is
 */
function finishTable(table) {
	let count = 0;
	let has = 0;
	let lacks = 0;
	// Fewer than three are written with the last one again.
	for (let unit = 0; unit < 256; unit++) {
		if (((wordOf(TABLES, table + (unit >> 5)) >> (unit & 31)) & 1) === 0) {
			lacks = withUnit(lacks, unit, unit - count);
		} else {
			has = withUnit(has, unit, count);
			count++;
		}
	}
	const wide = wordOf(TABLES, table + TABLE_COUNT);
	setWord(
		TABLES,
		table + TABLE_HAS,
		count > 0 && count < 4 && wide === 0 ? has : TOO_MANY
	);
	setWord(
		TABLES,
		table + TABLE_LACKS,
		wide !== -1 || count < 253 ? TOO_MANY : count === 256 ? LACKS_NONE : lacks
	);
	const words = countOf(TABLES) - table;
	let known = 0;
	while (known < table) {
		const ranges = wordOf(TABLES, known + TABLE_COUNT);
		const size = TABLE_WORDS + (ranges === -1 ? 0 : ranges * 2);
		if (size === words) {
			let i = 0;
			while (
				i < size &&
				wordOf(TABLES, known + i) === wordOf(TABLES, table + i)
			) {
				i++;
			}
			if (i === size) {
				truncate(TABLES, table);
				return (HEADER_WORDS + known) * 4;
			}
		}
		known += size;
	}
	return (HEADER_WORDS + table) * 4;
}

/**
 * @param {i32} head a head
 * @returns {i32} how many bytes past the program's start its table is
 */
function tableOfHead(head) {
	const table = countOf(TABLES);
	for (let i = 0; i < WIDE_WORD; i++) pushWord(TABLES, wordOf(DATA, head + i));
	pushWord(TABLES, wordOf(DATA, head + WIDE_WORD) === 0 ? 0 : -1);
	pushWord(TABLES, wordOf(DATA, head + END_WORD));
	pushWord(TABLES, 0);
	pushWord(TABLES, 0);
	return finishTable(table);
}

/**
 * @param {i32} set a set
 * @returns {i32} how many bytes past the program's start its table is
 */
function tableOfSet(set) {
	const head = headOfSet(set);
	const table = countOf(TABLES);
	for (let i = 0; i < WIDE_WORD; i++) pushWord(TABLES, wordOf(DATA, head + i));
	const count = wordOf(DATA, set);
	let first = 0;
	while (first < count && wordOf(DATA, set + 2 + first * 2) < 256) first++;
	const isEverything =
		first + 1 === count &&
		wordOf(DATA, set + 1 + first * 2) <= 256 &&
		wordOf(DATA, set + 2 + first * 2) >= lastPoint();
	pushWord(TABLES, isEverything ? -1 : count - first);
	pushWord(TABLES, 0);
	pushWord(TABLES, 0);
	pushWord(TABLES, 0);
	if (!isEverything) {
		for (let i = first; i < count; i++) {
			pushWord(TABLES, Math.max(wordOf(DATA, set + 1 + i * 2), 256));
			pushWord(TABLES, wordOf(DATA, set + 2 + i * 2));
		}
	}
	return finishTable(table);
}

/**
 * Points an instruction's operand to the end of the code.
 * @param {i32} at the instruction's place
 * @param {i32} operand the operand's place in it
 * @returns {void}
 */
function patch(at, operand) {
	setWord(CODE, at + operand, (countOf(CODE) - at) * 4);
}

/**
 * @param {i32} to the place to go on at
 * @returns {void}
 */
function emitJump(to) {
	const at = pushWord(CODE, OP_JUMP);
	pushWord(CODE, (to - at) * 4);
}

/**
 * Whether a set's code points are each one unit that is no half of a pair, so
 * that matching units is the same.
 * @param {i32} set a set
 * @returns {boolean} whether they are, always so without the `u` flag
 */
function isOfUnits(set) {
	if (stateOf(IS_UNICODE) === 0) return true;
	const count = wordOf(DATA, set);
	for (let i = 0; i < count; i++) {
		if (
			wordOf(DATA, set + 2 + i * 2) >= 0xd800 &&
			(wordOf(DATA, set + 1 + i * 2) <= 0xdfff ||
				wordOf(DATA, set + 2 + i * 2) > LAST_UNIT)
		) {
			return false;
		}
	}
	return true;
}

/**
 * @param {i32} point a code point
 * @returns {boolean} whether it is one unit to match by itself
 */
function isUnit(point) {
	return (
		point <= LAST_UNIT &&
		(stateOf(IS_UNICODE) === 0 || point < 0xd800 || point > 0xdfff)
	);
}

/**
 * @param {i32} set a set
 * @param {boolean} isBackward whether it is read backward
 * @returns {void}
 */
function emitSet(set, isBackward) {
	if (wordOf(DATA, set) === 0) {
		pushWord(CODE, OP_FAIL);
		return;
	}
	const isUnits = isOfUnits(set);
	const table = tableOfSet(set);
	pushWord(
		CODE,
		isUnits
			? isBackward
				? OP_CLASS_BACK
				: OP_CLASS
			: isBackward
				? OP_POINT_BACK
				: OP_POINT
	);
	pushWord(CODE, table);
}

/**
 * Emits a run of characters.
 * @param {i32} node the first one
 * @returns {i32} the last one
 */
function emitCharacters(node) {
	const at = pushWord(CODE, OP_CHARACTERS);
	pushWord(CODE, 0);
	let last = node;
	let part = node;
	while (part !== 0 && fieldOf(part, TYPE) === NODE_CHARACTER) {
		const point = fieldOf(part, CHILD);
		if (point > LAST_UNIT) {
			pushWord(CODE, 0xd800 + ((point - 0x10000) >> 10));
			pushWord(CODE, 0xdc00 + ((point - 0x10000) & 0x3ff));
		} else if (isUnit(point)) {
			pushWord(CODE, point);
		} else {
			break;
		}
		last = part;
		part = fieldOf(part, NEXT);
	}
	const count = countOf(CODE) - at - 2;
	if (count === 1) {
		setWord(CODE, at, OP_CHARACTER);
		setWord(CODE, at + 1, wordOf(CODE, at + 2));
		truncate(CODE, at + 2);
	} else {
		setWord(CODE, at + 1, count);
	}
	return last;
}

/**
 * Emits a character by itself.
 * @param {i32} point the character
 * @param {boolean} isBackward whether it is read backward
 * @returns {void}
 */
function emitCharacter(point, isBackward) {
	if (point > LAST_UNIT) {
		const high = 0xd800 + ((point - 0x10000) >> 10);
		const low = 0xdc00 + ((point - 0x10000) & 0x3ff);
		const opcode = isBackward ? OP_CHARACTER_BACK : OP_CHARACTER;
		pushWord(CODE, opcode);
		pushWord(CODE, isBackward ? low : high);
		pushWord(CODE, opcode);
		pushWord(CODE, isBackward ? high : low);
		return;
	}
	if (!isUnit(point)) {
		emitSet(newRange(point, point), isBackward);
		return;
	}
	pushWord(CODE, isBackward ? OP_CHARACTER_BACK : OP_CHARACTER);
	pushWord(CODE, point);
}

/**
 * Emits the choice between what comes next, tried first, and another place,
 * without keeping the other when only one of them can go on.
 * @param {i32} head what the next one can start with, `0` when it is not known
 * @param {i32} other what the other place can start with
 * @returns {i32} the instruction, whose second operand is the other place
 */
function emitChoice(head, other) {
	const anything = stateOf(ANYTHING);
	if (head === 0 || head === anything) {
		const at = pushWord(CODE, OP_SPLIT);
		pushWord(CODE, 0);
		pushWord(CODE, 0);
		return at;
	}
	const table = tableOfHead(head);
	const at = pushWord(CODE, OP_BRANCH);
	pushWord(CODE, table);
	pushWord(CODE, 0);
	pushWord(CODE, doHeadsMeet(head, other) ? 1 : 0);
	return at;
}

/**
 * @param {i32} node a choice
 * @param {boolean} isBackward whether it is read backward
 * @returns {void}
 */
function emitAlternatives(node, isBackward) {
	// Each jump to the end keeps the one before it in its operand.
	let jumps = -1;
	let part = fieldOf(node, CHILD);
	while (part !== 0) {
		const next = fieldOf(part, NEXT);
		if (next === 0) {
			emitNode(part, isBackward);
		} else {
			const choice = isBackward
				? emitChoice(0, 0)
				: emitChoice(headWith(part, fieldOf(node, AFTER)), fieldOf(part, REST));
			emitNode(part, isBackward);
			const jump = pushWord(CODE, OP_JUMP);
			pushWord(CODE, jumps);
			jumps = jump;
			patch(choice, 2);
		}
		part = next;
	}
	while (jumps !== -1) {
		const before = wordOf(CODE, jumps + 1);
		patch(jumps, 1);
		jumps = before;
	}
}

/**
 * Emits what forgets the groups inside a loop as an iteration starts.
 * @param {i32} node the loop
 * @returns {void}
 */
function emitClear(node) {
	const first = fieldOf(node, FIRST_GROUP);
	const last = fieldOf(node, LAST_GROUP);
	if (last < first) return;
	pushWord(CODE, OP_CLEAR);
	pushWord(CODE, first * 8);
	pushWord(CODE, last * 8 + 8);
}

/**
 * Emits a loop over one class, which needs no choice for each time.
 * @param {i32} node the quantifier
 * @param {i32} set the class
 * @returns {void}
 */
function emitRepeat(node, set) {
	const after = fieldOf(node, AFTER);
	const head = fieldOf(fieldOf(node, CHILD), HEAD);
	const isLazy = fieldOf(node, FLAG) !== 0;
	const maximum = fieldOf(node, MAX);
	const table = tableOfSet(set);
	const next = tableOfHead(after);
	pushWord(CODE, isLazy ? OP_REPEAT_LAZY : OP_REPEAT);
	pushWord(CODE, table);
	pushWord(CODE, fieldOf(node, MIN));
	pushWord(CODE, maximum === INFINITE ? -1 : maximum);
	pushWord(CODE, next);
	pushWord(
		CODE,
		(!isLazy && !doHeadsMeet(head, after) ? 1 : 0) | (isOfUnits(set) ? 0 : 2)
	);
}

/**
 * Emits a loop that counts, or whose body can match nothing.
 * @param {i32} node the quantifier
 * @param {boolean} isBackward whether it is read backward
 * @returns {void}
 */
function emitCounted(node, isBackward) {
	const register = stateOf(REGISTERS);
	setState(REGISTERS, register + 2);
	const frame = (stateOf(GROUP_COUNT) + 1) * 2 + register;
	const maximum = fieldOf(node, MAX);
	const first = fieldOf(node, FIRST_GROUP);
	const last = fieldOf(node, LAST_GROUP);
	pushWord(CODE, OP_LOOP);
	pushWord(CODE, frame * 4);
	const head = pushWord(CODE, OP_LOOP_HEAD);
	pushWord(CODE, frame * 4);
	pushWord(CODE, fieldOf(node, MIN));
	pushWord(CODE, maximum === INFINITE ? -1 : maximum);
	pushWord(CODE, fieldOf(node, FLAG));
	pushWord(CODE, 0);
	pushWord(CODE, OP_LOOP_ENTER);
	pushWord(CODE, frame * 4);
	pushWord(CODE, last < first ? 0 : first * 8);
	pushWord(CODE, last < first ? 0 : last * 8 + 8);
	emitNode(fieldOf(node, CHILD), isBackward);
	const end = pushWord(CODE, OP_LOOP_END);
	pushWord(CODE, frame * 4);
	pushWord(CODE, fieldOf(node, MIN));
	pushWord(CODE, (head - end) * 4);
	patch(head, 5);
}

/**
 * @param {i32} node a quantifier
 * @param {boolean} isBackward whether it is read backward
 * @returns {void}
 */
function emitQuantifier(node, isBackward) {
	const child = fieldOf(node, CHILD);
	const type = fieldOf(child, TYPE);
	const minimum = fieldOf(node, MIN);
	const maximum = fieldOf(node, MAX);
	const isLazy = fieldOf(node, FLAG) !== 0;
	if (!isBackward && (type === NODE_CLASS || type === NODE_CHARACTER)) {
		const value = fieldOf(child, CHILD);
		const set = type === NODE_CLASS ? value : newRange(value, value);
		// Going on lazily over code points, only the end tells where to stop.
		if (!isLazy || maximum === INFINITE || isOfUnits(set)) {
			emitRepeat(node, set);
			return;
		}
	}
	const isSimple =
		fieldOf(child, CAN_BE_EMPTY) === 0 &&
		minimum <= 1 &&
		(maximum === INFINITE || maximum === 1);
	if (!isSimple) {
		emitCounted(node, isBackward);
		return;
	}
	const after = isBackward ? 0 : fieldOf(node, AFTER);
	const head = isBackward ? 0 : fieldOf(child, HEAD);
	const start = countOf(CODE);
	if (minimum === 1) {
		// The body, then whether to go through it once more.
		emitClear(node);
		emitNode(child, isBackward);
		if (isLazy) {
			const choice = emitChoice(after, head);
			const exit = pushWord(CODE, OP_JUMP);
			pushWord(CODE, 0);
			patch(choice, 2);
			emitJump(start);
			patch(exit, 1);
		} else {
			const choice = emitChoice(head, after);
			emitJump(start);
			patch(choice, 2);
		}
		return;
	}
	if (isLazy) {
		const choice = emitChoice(after, head);
		const exit = pushWord(CODE, OP_JUMP);
		pushWord(CODE, 0);
		patch(choice, 2);
		emitClear(node);
		emitNode(child, isBackward);
		if (maximum === INFINITE) emitJump(start);
		patch(exit, 1);
		return;
	}
	const choice = emitChoice(head, after);
	emitClear(node);
	emitNode(child, isBackward);
	if (maximum === INFINITE) emitJump(start);
	patch(choice, 2);
}

/**
 * @param {i32} node a lookaround
 * @returns {void}
 */
function emitLook(node) {
	const flags = fieldOf(node, FLAG);
	const isNegative = (flags & IS_NEGATIVE) !== 0;
	const register = stateOf(REGISTERS);
	setState(REGISTERS, register + 2);
	const frame = ((stateOf(GROUP_COUNT) + 1) * 2 + register) * 4;
	const at = pushWord(CODE, isNegative ? OP_NOT : OP_LOOK);
	pushWord(CODE, frame);
	pushWord(CODE, 0);
	emitNode(fieldOf(node, CHILD), (flags & LOOKS_BEHIND) !== 0);
	pushWord(CODE, isNegative ? OP_NOT_END : OP_LOOK_END);
	pushWord(CODE, frame);
	// Whether what its groups took is to be kept.
	pushWord(
		CODE,
		fieldOf(node, LAST_GROUP) < fieldOf(node, FIRST_GROUP) ? 0 : 1
	);
	if (isNegative) patch(at, 2);
}

/**
 * @param {i32} node a node
 * @param {boolean} isBackward whether it is read backward, in a lookbehind
 * @returns {void}
 */
function emitNode(node, isBackward) {
	const child = fieldOf(node, CHILD);
	switch (fieldOf(node, TYPE)) {
		case NODE_EMPTY:
			return;
		case NODE_CHARACTER:
			emitCharacter(child, isBackward);
			return;
		case NODE_CLASS:
			emitSet(child, isBackward);
			return;
		case NODE_SEQUENCE: {
			let part = isBackward ? fieldOf(node, LAST) : child;
			while (part !== 0) {
				if (
					!isBackward &&
					fieldOf(part, TYPE) === NODE_CHARACTER &&
					(isUnit(fieldOf(part, CHILD)) || fieldOf(part, CHILD) > LAST_UNIT)
				) {
					part = emitCharacters(part);
				} else {
					emitNode(part, isBackward);
				}
				part = fieldOf(part, isBackward ? PREVIOUS : NEXT);
			}
			return;
		}
		case NODE_CHOICE:
			emitAlternatives(node, isBackward);
			return;
		case NODE_GROUP: {
			// Read backward, a group's end comes first.
			const slot = fieldOf(node, MIN) * 8;
			pushWord(CODE, OP_SAVE);
			pushWord(CODE, isBackward ? slot + 4 : slot);
			emitNode(child, isBackward);
			pushWord(CODE, OP_SAVE);
			pushWord(CODE, isBackward ? slot : slot + 4);
			return;
		}
		case NODE_QUANTIFIER:
			emitQuantifier(node, isBackward);
			return;
		case NODE_START:
			pushWord(CODE, OP_START);
			return;
		case NODE_END:
			pushWord(CODE, OP_END);
			return;
		case NODE_LINE_START:
			pushWord(CODE, OP_LINE_START);
			return;
		case NODE_LINE_END:
			pushWord(CODE, OP_LINE_END);
			return;
		case NODE_BOUNDARY: {
			const table = tableOfSet(child);
			pushWord(CODE, OP_BOUNDARY);
			pushWord(CODE, table);
			pushWord(CODE, fieldOf(node, FLAG));
			return;
		}
		case NODE_REFERENCE: {
			const count = wordOf(DATA, child);
			pushWord(CODE, OP_REFERENCE);
			pushWord(CODE, fieldOf(node, FLAG) | (isBackward ? REFERS_BACK : 0));
			pushWord(CODE, count);
			for (let i = 1; i <= count; i++) {
				pushWord(CODE, wordOf(DATA, child + i) * 8);
			}
			return;
		}
		case NODE_LOOK:
			emitLook(node);
			return;
		default:
			trap();
	}
}

/**
 * @param {i32} node a node
 * @param {i32} type `NODE_START` or `NODE_LINE_START`
 * @returns {boolean} whether it can only match where that one does
 */
function startsWith(node, type) {
	const own = fieldOf(node, TYPE);
	const child = fieldOf(node, CHILD);
	if (own === type) return true;
	if (own === NODE_SEQUENCE || own === NODE_GROUP) {
		return child !== 0 && startsWith(child, type);
	}
	if (own !== NODE_CHOICE) return false;
	let part = child;
	while (part !== 0) {
		if (!startsWith(part, type)) return false;
		part = fieldOf(part, NEXT);
	}
	return true;
}

/**
 * Finds how the places a match can start at are looked for.
 * @param {i32} program where the program's header is
 * @param {i32} pattern the pattern's node
 * @returns {void}
 */
function findScan(program, pattern) {
	let scan = SCAN_ALL;
	let first = 0;
	let second = 0;
	const part =
		fieldOf(pattern, TYPE) === NODE_SEQUENCE ? fieldOf(pattern, CHILD) : 0;
	const next = part === 0 ? 0 : fieldOf(part, NEXT);
	if (startsWith(pattern, NODE_START)) {
		scan = SCAN_START;
	} else if (startsWith(pattern, NODE_LINE_START)) {
		scan = SCAN_LINE;
	} else if (
		next !== 0 &&
		fieldOf(part, TYPE) === NODE_CHARACTER &&
		fieldOf(next, TYPE) === NODE_CHARACTER &&
		isUnit(fieldOf(part, CHILD)) &&
		isUnit(fieldOf(next, CHILD))
	) {
		scan = SCAN_PAIR;
		first = fieldOf(part, CHILD);
		second = fieldOf(next, CHILD);
	} else if (
		fieldOf(pattern, CAN_BE_EMPTY) === 0 &&
		fieldOf(pattern, HEAD) !== stateOf(ANYTHING)
	) {
		scan = SCAN_SET;
		first = tableOfHead(fieldOf(pattern, HEAD));
	}
	store32(program + HEADER_SCAN * 4, scan);
	store32(program + HEADER_FIRST * 4, first);
	store32(program + HEADER_SECOND * 4, second);
}

/**
 * Copies the tables and the code to a cell of their own.
 * @param {i32} pattern the pattern's node
 * @returns {i64} the program
 */
function finishProgram(pattern) {
	const slots = (stateOf(GROUP_COUNT) + 1) * 2;
	const words = countOf(CODE);
	const header = pushWord(DATA, 0);
	for (let i = 1; i < HEADER_WORDS; i++) pushWord(DATA, 0);
	const written = load32(load32(REGEXPS) + DATA) + header * 4;
	findScan(written, pattern);
	const tables = countOf(TABLES);
	const bytes = (HEADER_WORDS + tables + words) * 4;
	const cell = newCell(KIND_PROGRAM, (8 + bytes + 7) & -8);
	const program = cell + 8;
	copyBytes(program, written, HEADER_WORDS * 4);
	store32(program + HEADER_SLOTS * 4, slots);
	store32(program + HEADER_FRAME * 4, slots + stateOf(REGISTERS));
	store32(program + HEADER_CODE * 4, (HEADER_WORDS + tables) * 4);
	store32(program + HEADER_UNICODE * 4, stateOf(IS_UNICODE));
	copyBytes(
		program + HEADER_WORDS * 4,
		load32(load32(REGEXPS) + TABLES),
		tables * 4
	);
	copyBytes(
		program + (HEADER_WORDS + tables) * 4,
		load32(load32(REGEXPS) + CODE),
		words * 4
	);
	return pack(TAG_INTERNAL, cell);
}

/**
 * @param {i32} string a string of the state
 * @returns {i64} it as a value, one the runtime knows by its address
 */
function valueOfString(string) {
	const count = wordOf(DATA, string);
	let length = count;
	let every = 0;
	for (let i = 1; i <= count; i++) {
		const point = wordOf(DATA, string + i);
		every |= point;
		if (point > LAST_UNIT) length++;
	}
	const width = every > 255 ? 2 : 1;
	const text = newText(length, width);
	let at = text + CHARACTERS;
	for (let i = 1; i <= count; i++) {
		const point = wordOf(DATA, string + i);
		if (width === 1) {
			store8(at, point);
		} else if (point > LAST_UNIT) {
			store16(at, 0xd800 + ((point - 0x10000) >> 10));
			store16(at + 2, 0xdc00 + ((point - 0x10000) & 0x3ff));
			at += 2;
		} else {
			store16(at, point);
		}
		at += width;
	}
	return intern(fromText(text));
}

/**
 * @returns {i64} an array of each group's name and number in turn, `undefined` when none has one
 */
function finishNames() {
	const count = countOf(NAMES);
	if (count === 0) return undefinedValue();
	const names = newArray(0, 0);
	for (let i = 0; i < count; i += 3) {
		push(names, valueOfString(wordOf(NAMES, i)));
		push(names, fromInt(wordOf(NAMES, i + 1)));
	}
	return names;
}

/**
 * @param {i64} flags a string of flags
 * @returns {i32} a bit for each, `-1` when one is unknown or there twice, or `u` and `v` both are
 */
function flagBits(flags) {
	const text = textOf(flags);
	const length = lengthOf(flags);
	const known = "dgimsuvy";
	if (length > 7) return -1;
	let bits = 0;
	for (let i = 0; i < length; i++) {
		const unit =
			load8(text + 8) === 1
				? load8(text + CHARACTERS + i)
				: load16(text + CHARACTERS + i * 2);
		let bit = 0;
		for (let j = 0; j < known.length; j++) {
			if (known.charCodeAt(j) === unit) bit = 1 << j;
		}
		if (bit === 0 || (bits & bit) !== 0) return -1;
		bits |= bit;
	}
	return (bits & FLAG_UNICODE) !== 0 && (bits & FLAG_SETS) !== 0 ? -1 : bits;
}

/**
 * Compiles a pattern.
 * @param {i64} source the pattern, a string
 * @param {i64} flags its flags, a string
 * @returns {i64} a record of the source, the flags' bits, the program and the
 * groups' names, or the number of the error it has
 */
function compilePattern(source, flags) {
	const bits = flagBits(flags);
	if (bits === -1) return fromInt(FAIL_FLAGS);
	startPattern();
	const text = textOf(source);
	setState(PATTERN, text);
	setState(PATTERN_LENGTH, stringLength(text));
	setState(IS_UNICODE, bits & (FLAG_UNICODE | FLAG_SETS));
	setState(HAS_SETS, bits & FLAG_SETS);
	setState(
		MODIFIERS,
		((bits & FLAG_IGNORE_CASE) === 0 ? 0 : IGNORES_CASE) |
			((bits & FLAG_MULTILINE) === 0 ? 0 : IS_MULTILINE) |
			((bits & FLAG_DOT_ALL) === 0 ? 0 : DOT_ALL)
	);
	const pattern = parseDisjunction();
	if (!isRefused() && peek(0) !== NO_UNIT) refuse(FAIL_GROUP_CLOSED);
	if (!isRefused()) resolveReferences();
	if (isRefused()) return fromInt(stateOf(ERROR));
	findHeads(pattern);
	findAfter(pattern, stateOf(ANYTHING), false);
	emitNode(pattern, false);
	pushWord(CODE, OP_MATCH);
	const record = newScope(0, 4, undefinedValue()) + SCOPE_SLOTS;
	store64(record, source);
	store64(record + 8, fromInt(bits));
	store64(record + 16, finishProgram(pattern));
	store64(record + 24, finishNames());
	return pack(TAG_INTERNAL, record - SCOPE_SLOTS);
}

module.exports = {
	HEADER_CODE,
	HEADER_FIRST,
	HEADER_FRAME,
	HEADER_SCAN,
	HEADER_SECOND,
	HEADER_SLOTS,
	HEADER_UNICODE,
	OP_BOUNDARY,
	OP_BRANCH,
	OP_CHARACTER,
	OP_CHARACTERS,
	OP_CHARACTER_BACK,
	OP_CLASS,
	OP_CLASS_BACK,
	OP_CLEAR,
	OP_END,
	OP_FAIL,
	OP_JUMP,
	OP_LINE_END,
	OP_LINE_START,
	OP_LOOK,
	OP_LOOK_END,
	OP_LOOP,
	OP_LOOP_END,
	OP_LOOP_ENTER,
	OP_LOOP_HEAD,
	OP_MATCH,
	OP_NOT,
	OP_NOT_END,
	OP_POINT,
	OP_POINT_BACK,
	OP_REFERENCE,
	OP_REPEAT,
	OP_REPEAT_LAZY,
	OP_SAVE,
	OP_SPLIT,
	OP_START,
	RANGES,
	REFERS_BACK,
	REFERS_FOLDED,
	REFERS_UNICODE,
	REGEXPS,
	SCAN_LINE,
	SCAN_PAIR,
	SCAN_SET,
	SCAN_START,
	compilePattern,
	countOf,
	foldPoint,
	pushWord,
	truncate,
	wordOf
};
