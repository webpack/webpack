/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * JSON, read from a string's units and written to a string's: what
 * `library/json.js` needs to be fast. Reading keeps the containers it is in on
 * a stack of its own, so no depth is too deep. Writing takes plain objects and
 * arrays, and leaves whatever would run the program to the library.
 */

/** @import { f64, i32, i64 } from "../numbers.d.ts" */

const { release } = require("../heap");
const {
	copyBytes,
	load16,
	load32,
	load64,
	load8,
	low32,
	store16,
	store32,
	store64,
	store8
} = require("../memory");
const { stringFromNumber, stringToNumber } = require("../numerals");
const { stringLength, stringNew, stringRelease } = require("../strings");
const {
	JSON_STATE,
	OBJECT_CLASS,
	OBJECT_ELEMENTS,
	OBJECT_ELEMENT_COUNT,
	OBJECT_SHAPE,
	OBJECT_SLOTS,
	SHAPE_CHILD,
	SHAPE_COUNT,
	SHAPE_PROTOTYPE,
	STACK_LIMIT,
	STACK_TOP,
	STRING_IS_BARE,
	TAG_BIGINT,
	TAG_BOOLEAN,
	TAG_EMPTY,
	TAG_STRING,
	addFlags,
	flagsOf,
	fromBoolean,
	fromInt,
	fromNumber,
	fromText,
	holeValue,
	internText,
	isNumber,
	isObject,
	isString,
	isSymbol,
	lengthOf,
	newBlock,
	nullValue,
	numberOf,
	tagOf,
	textOf,
	undefinedValue,
	writeText
} = require("./cells");
const {
	CLASS_ARRAY,
	HAS_HOOKS,
	addProperty,
	arrayLength,
	defineData,
	entryAt,
	findEntry,
	intrinsic,
	isCallable,
	newArray,
	newPlain,
	protect,
	reserveSlot,
	toKey,
	unprotect
} = require("./objects");

// `CHARACTERS` of `strings.js`, the class of plain objects, `HAS_HOOKS` with
// `SLOW_ELEMENTS`, and the attributes of a property.
const CHARACTERS = 12;
const CLASS_OBJECT = 0;
const NOT_PLAIN = 48;
const ENUMERABLE = 2;
const PLAIN = 7;
const ACCESSOR = 8;
const WORD_TO_JSON = 250;

// Reading: the place it got to, and why it stopped there, `0` while it did not.
const READ_AT = JSON_STATE;
const READ_FAILURE = JSON_STATE + 4;
// Writing: the string being written, how many units it has room for, their
// width, the text that indents, the last shape seen to be plain, and where the
// objects around this one are.
const TARGET = JSON_STATE;
const ROOM = JSON_STATE + 4;
const WIDTH = JSON_STATE + 8;
const GAP = JSON_STATE + 12;
const PLAIN_SHAPE = JSON_STATE + 16;
const AROUND = JSON_STATE + 20;

// Why reading stopped, which `library/json.js` puts in words.
const UNEXPECTED = 1;
const NOT_THE_END = 2;
const NO_NAME = 3;
const NO_NAME_AFTER_COMMA = 4;
const NO_COLON = 5;
const NO_COMMA_IN_OBJECT = 6;
const NO_COMMA_IN_ARRAY = 7;
const UNTERMINATED = 8;
const BAD_CONTROL = 9;
const BAD_ESCAPE = 10;
const BAD_UNICODE = 11;
const NO_DIGIT = 12;
const NO_FRACTION = 13;
const NO_EXPONENT = 14;

// A container's entry on the stack: the object, or the hole for an array, the
// place of the one around it, and the key of the property being read.
const FRAME = 3;
// Past this many digits, or this power of ten, a double's product may be off.
const EXACT_DIGITS = 15;
const EXACT_POWER = 22;
// How much of the stack each container takes while it is written: a third of
// what the engine's own frames for it do.
const LEVEL = 96;

/**
 * @param {i32} base where a string's units are
 * @param {i32} width how many bytes each one takes
 * @param {i32} at a place among them
 * @returns {i32} the unit there
 */
function unitAt(base, width, at) {
	return width === 1 ? load8(base + at) : load16(base + at * 2);
}

/**
 * @param {i32} base where a string's units are
 * @param {i32} width how many bytes each one takes
 * @param {i32} from a place among them
 * @param {i32} length how many there are
 * @returns {i32} the first place from there that is no white space
 */
function skipSpace(base, width, from, length) {
	let at = from;
	while (at < length) {
		const unit = unitAt(base, width, at);
		if (
			unit > 32 ||
			(unit !== 32 && unit !== 10 && unit !== 13 && unit !== 9)
		) {
			break;
		}
		at++;
	}
	return at;
}

/**
 * @param {i32} failure why reading stops
 * @param {i32} at where
 * @returns {i64} the hole
 */
function stopAt(failure, at) {
	store32(READ_FAILURE, failure);
	store32(READ_AT, at);
	return holeValue();
}

/**
 * @param {i32} unit a unit
 * @returns {i32} the hexadecimal digit it is, `-1` for none
 */
function hexadecimalOf(unit) {
	if (unit >= 48 && unit <= 57) return unit - 48;
	const letter = unit | 32;
	return letter >= 97 && letter <= 102 ? letter - 87 : -1;
}

/**
 * @param {i32} unit what follows a backslash, no `u`
 * @returns {i32} the unit both stand for, `-1` for none
 */
function escapedUnit(unit) {
	if (unit === 34 || unit === 92 || unit === 47) return unit;
	if (unit === 98) return 8;
	if (unit === 102) return 12;
	if (unit === 110) return 10;
	if (unit === 114) return 13;
	return unit === 116 ? 9 : -1;
}

/**
 * @param {i64} word eight units of one byte
 * @param {i32} unit a unit, eight of which as one word hold no carry
 * @returns {i64} a word that is not zero when it may be one of them
 */
function holdsUnit(word, unit) {
	const half = BigInt(Math.imul(unit, 0x01010101));
	const ones = BigInt(0x01010101);
	const different = word ^ (half | (half << BigInt(32)));
	return (different - (ones | (ones << BigInt(32)))) & (different ^ BigInt(-1));
}

/**
 * @param {i32} base where a string's units of one byte are
 * @param {i32} from a place among them
 * @param {i32} length how many there are
 * @returns {i32} a place not past the first one from there that JSON escapes, fewer than eight before it or the end
 */
function skipBare(base, from, length) {
	const high = BigInt(-2139062144);
	const signs = (high << BigInt(32)) | (high & BigInt(4294967295));
	const spaces = BigInt(0x20202020);
	const controls = spaces | (spaces << BigInt(32));
	let at = from;
	while (at + 8 <= length) {
		const word = load64(base + at);
		const isSpecial =
			(((word - controls) & (word ^ BigInt(-1))) |
				holdsUnit(word, 34) |
				holdsUnit(word, 92)) &
			signs;
		if (isSpecial !== BigInt(0)) break;
		at += 8;
	}
	return at;
}

/**
 * Reads a string whose first unit is at a place.
 * @param {i32} base where the text's units are
 * @param {i32} width how many bytes each one takes
 * @param {i32} from the place after its quote
 * @param {i32} length how many units the text has
 * @param {boolean} isKey whether it names a property
 * @returns {i64} the string, an atom for a name; the hole when it is wrong
 */
function readString(base, width, from, length, isKey) {
	let at = from;
	let count = 0;
	let every = 0;
	let run = from;
	for (;;) {
		if (width === 1) at = skipBare(base, at, length);
		let unit = 32;
		while (at < length) {
			unit = unitAt(base, width, at);
			if (unit === 34 || unit === 92 || unit < 32) break;
			every |= unit;
			at++;
		}
		if (at >= length) return stopAt(UNTERMINATED, length);
		if (unit === 34) break;
		if (unit !== 92) return stopAt(BAD_CONTROL, at);
		count += at - run + 1;
		at++;
		if (at >= length) return stopAt(UNEXPECTED, length);
		const escaped = unitAt(base, width, at);
		if (escaped === 117) {
			let code = 0;
			for (let i = 1; i <= 4; i++) {
				if (at + i >= length) return stopAt(BAD_UNICODE, length);
				const digit = hexadecimalOf(unitAt(base, width, at + i));
				if (digit === -1) return stopAt(BAD_UNICODE, at + i);
				code = (code << 4) | digit;
			}
			every |= code;
			at += 4;
		} else if (escapedUnit(escaped) === -1) {
			return stopAt(BAD_ESCAPE, at);
		}
		at++;
		run = at;
	}
	const isBare = count === 0;
	count += at - run;
	const wide = every > 255 ? 2 : 1;
	const text = stringNew(count, wide);
	const target = text + CHARACTERS;
	if (isBare && width === wide) {
		copyFew(target, base + from * width, count * width);
	} else {
		let next = from;
		for (let i = 0; i < count; i++) {
			let unit = unitAt(base, width, next++);
			if (unit === 92) {
				unit = unitAt(base, width, next++);
				if (unit === 117) {
					unit = 0;
					for (let j = 0; j < 4; j++) {
						unit = (unit << 4) | hexadecimalOf(unitAt(base, width, next++));
					}
				} else {
					unit = escapedUnit(unit);
				}
			}
			if (wide === 1) store8(target + i, unit);
			else store16(target + i * 2, unit);
		}
	}
	store32(READ_AT, at + 1);
	const value = isKey ? internText(text) : fromText(text);
	// A lone surrogate is escaped as it is written, so only bytes are bare.
	if (isBare && wide === 1) addFlags(low32(value), STRING_IS_BARE);
	return value;
}

/**
 * @param {i32} base where the text's units are
 * @param {i32} width how many bytes each one takes
 * @param {i32} from a place among them
 * @param {i32} length how many there are
 * @returns {i32} the first place from there that is no digit
 */
function skipDigits(base, width, from, length) {
	let at = from;
	while (at < length) {
		const unit = unitAt(base, width, at);
		if (unit < 48 || unit > 57) break;
		at++;
	}
	return at;
}

/**
 * Reads a number whose first unit is a digit or a minus sign.
 * @param {i32} base where the text's units are
 * @param {i32} width how many bytes each one takes
 * @param {i32} from its first unit's place
 * @param {i32} length how many units the text has
 * @returns {i64} the number, the hole when it is wrong
 */
function readNumber(base, width, from, length) {
	let at = from;
	const isNegative = unitAt(base, width, at) === 45;
	if (isNegative) at++;
	const first = at;
	/** @type {f64} */
	let digits = 0;
	while (at < length) {
		const unit = unitAt(base, width, at);
		if (unit < 48 || unit > 57) break;
		digits = digits * 10 + (unit - 48);
		at++;
	}
	let count = at - first;
	if (count === 0) return stopAt(NO_DIGIT, at);
	if (count > 1 && unitAt(base, width, first) === 48) {
		return stopAt(UNEXPECTED, first + 1);
	}
	let power = 0;
	if (at < length && unitAt(base, width, at) === 46) {
		at++;
		const point = at;
		while (at < length) {
			const unit = unitAt(base, width, at);
			if (unit < 48 || unit > 57) break;
			digits = digits * 10 + (unit - 48);
			at++;
		}
		if (at === point) return stopAt(NO_FRACTION, at);
		count += at - point;
		power = point - at;
	}
	if (at < length && (unitAt(base, width, at) | 32) === 101) {
		at++;
		let isBelow = false;
		if (at < length) {
			const sign = unitAt(base, width, at);
			isBelow = sign === 45;
			if (isBelow || sign === 43) at++;
		}
		const start = at;
		at = skipDigits(base, width, at, length);
		if (at === start) return stopAt(NO_EXPONENT, at);
		let exponent = 0;
		for (let i = start; i < at && exponent < 100000; i++) {
			exponent = exponent * 10 + unitAt(base, width, i) - 48;
		}
		power += isBelow ? -exponent : exponent;
	}
	store32(READ_AT, at);
	if (count > EXACT_DIGITS || power > EXACT_POWER || power < -EXACT_POWER) {
		const text = stringNew(at - from, 1);
		for (let i = from; i < at; i++) {
			store8(text + CHARACTERS + i - from, unitAt(base, width, i));
		}
		const number = stringToNumber(text);
		stringRelease(text);
		return fromNumber(number);
	}
	/** @type {f64} */
	let scale = 1;
	for (let i = power < 0 ? -power : power; i > 0; i--) scale *= 10;
	digits = power < 0 ? digits / scale : digits * scale;
	return fromNumber(isNegative ? -digits : digits);
}

/**
 * Reads `true`, `false` or `null`.
 * @param {i32} base where the text's units are
 * @param {i32} width how many bytes each one takes
 * @param {i32} from its first unit's place
 * @param {i32} length how many units the text has
 * @param {i32} word its next three units, the first the lowest
 * @param {i32} last the fifth, `0` for none
 * @param {i64} value what it stands for
 * @returns {i64} that, the hole when it is wrong
 */
function readWord(base, width, from, length, word, last, value) {
	for (let i = 0; i < 3; i++) {
		const at = from + 1 + i;
		if (at >= length || unitAt(base, width, at) !== ((word >> (i * 8)) & 255)) {
			return stopAt(UNEXPECTED, at);
		}
	}
	let end = from + 4;
	if (last !== 0) {
		if (end >= length || unitAt(base, width, end) !== last) {
			return stopAt(UNEXPECTED, end);
		}
		end++;
	}
	store32(READ_AT, end);
	return value;
}

/**
 * The property that the first object of this shape to go on had next, which
 * most lists of alike objects have again.
 * @param {i32} object the object being read
 * @returns {i32} its entry in the shape, `0` for none
 */
function likelyEntry(object) {
	const shape = load32(object + OBJECT_SHAPE);
	const child = load32(shape + SHAPE_CHILD);
	if (child === 0) return 0;
	const entry = entryAt(child, load32(shape + SHAPE_COUNT));
	return load32(entry + 8) === PLAIN ? entry : 0;
}

/**
 * Reads a property's name, and its colon.
 * @param {i32} base where the text's units are
 * @param {i32} width how many bytes each one takes
 * @param {i32} from the place of its quote
 * @param {i32} length how many units the text has
 * @param {i64} object the object it is of
 * @returns {i64} its key, the hole when it is wrong
 */
function readKey(base, width, from, length, object) {
	const start = from + 1;
	let end = -1;
	let key = holeValue();
	const entry = likelyEntry(low32(object));
	if (entry !== 0) {
		const likely = load64(entry);
		if (
			isString(likely) &&
			(flagsOf(low32(likely)) & STRING_IS_BARE) !== 0 &&
			start + lengthOf(likely) < length
		) {
			const units = textOf(likely) + CHARACTERS;
			const count = lengthOf(likely);
			let i = 0;
			if (width === 1) {
				while (
					i + 4 <= count &&
					load32(base + start + i) === load32(units + i)
				) {
					i += 4;
				}
			}
			while (i < count && unitAt(base, width, start + i) === load8(units + i)) {
				i++;
			}
			if (i === count && unitAt(base, width, start + i) === 34) {
				key = likely;
				end = start + i + 1;
			}
		}
	}
	if (end === -1) {
		const name = readString(base, width, start, length, true);
		if (name === holeValue()) return name;
		key = toKey(name);
		end = load32(READ_AT);
	}
	const at = skipSpace(base, width, end, length);
	if (at >= length || unitAt(base, width, at) !== 58) {
		return stopAt(NO_COLON, at);
	}
	store32(READ_AT, at + 1);
	return key;
}

/**
 * Gives an object being read a property, or an earlier one of that name a new value.
 * @param {i64} value the object
 * @param {i64} key the property's key
 * @param {i64} held its value
 * @returns {void}
 */
function setRead(value, key, held) {
	const object = low32(value);
	if (isNumber(key)) {
		defineData(value, key, held, PLAIN);
		return;
	}
	const shape = load32(object + OBJECT_SHAPE);
	const entry = likelyEntry(object);
	if (entry !== 0 && load64(entry) === key) {
		const count = load32(shape + SHAPE_COUNT);
		reserveSlot(object, count);
		store64(load32(object + OBJECT_SLOTS) + count * 8, held);
		store32(object + OBJECT_SHAPE, load32(shape + SHAPE_CHILD));
		return;
	}
	const index = findEntry(shape, key);
	if (index === -1) addProperty(object, key, PLAIN, held);
	else store64(load32(object + OBJECT_SLOTS) + index * 8, held);
}

/**
 * @param {i64} value a value just read
 * @param {i64} source its text, or what its elements or properties were read from
 * @returns {i64} both, which a reviver may be told
 */
function recordOf(value, source) {
	const pair = newArray(2, 0);
	const places = load32(low32(pair) + OBJECT_ELEMENTS);
	store64(places, value);
	store64(places + 8, source);
	return pair;
}

/**
 * `JSON.parse` without a reviver.
 * @param {i64} value the text
 * @param {boolean} hasRecords whether to give each value with what it was read from
 * @returns {i64} the value, or its record; the hole when the text is wrong, which `jsonPlace` and `jsonFailure` tell
 */
function parseJson(value, hasRecords) {
	const text = textOf(value);
	const length = stringLength(text);
	const width = load8(text + 8);
	const base = text + CHARACTERS;
	// Two stacks of the same size: the values, then their records.
	let room = 64;
	let stack = newBlock(room * 16);
	let count = 0;
	let frame = -1;
	let result = holeValue();
	let at = skipSpace(base, width, 0, length);
	let isDone = false;
	while (!isDone) {
		if (count + FRAME + 1 > room) {
			const grown = newBlock(room * 32);
			copyBytes(grown, stack, count * 8);
			if (hasRecords) {
				copyBytes(grown + room * 16, stack + room * 8, count * 8);
			}
			release(stack);
			stack = grown;
			room *= 2;
		}
		let held = holeValue();
		let record = undefinedValue();
		const unit = at < length ? unitAt(base, width, at) : -1;
		if (unit === 123 || unit === 91) {
			const isObjectNext = unit === 123;
			const place = stack + count * 8;
			at = skipSpace(base, width, at + 1, length);
			const next = at < length ? unitAt(base, width, at) : -1;
			if (isObjectNext) {
				const made = newPlain();
				if (hasRecords) store64(place + room * 8, newPlain());
				if (next === 125) {
					at++;
					held = made;
					if (hasRecords) {
						record = recordOf(made, load64(place + room * 8));
					}
				} else {
					store64(place, made);
					store64(place + 8, fromInt(frame));
					frame = count;
					count += FRAME;
					if (next !== 34) {
						stopAt(NO_NAME, at);
						break;
					}
					const key = readKey(base, width, at, length, made);
					if (key === holeValue()) break;
					store64(place + 16, key);
					at = skipSpace(base, width, load32(READ_AT), length);
					continue;
				}
			} else if (next === 93) {
				at++;
				held = newArray(0, 0);
				if (hasRecords) record = recordOf(held, newArray(0, 0));
			} else {
				store64(place, holeValue());
				store64(place + 8, fromInt(frame));
				frame = count;
				count += FRAME;
				continue;
			}
		} else {
			const from = at;
			if (unit === 34) {
				held = readString(base, width, at + 1, length, false);
			} else if (unit === 45 || (unit >= 48 && unit <= 57)) {
				held = readNumber(base, width, at, length);
			} else if (unit === 116) {
				held = readWord(base, width, at, length, 6649202, 0, fromBoolean(true));
			} else if (unit === 102) {
				held = readWord(
					base,
					width,
					at,
					length,
					7564385,
					101,
					fromBoolean(false)
				);
			} else if (unit === 110) {
				held = readWord(base, width, at, length, 7105653, 0, nullValue());
			} else {
				stopAt(UNEXPECTED, at);
			}
			if (held === holeValue()) break;
			at = load32(READ_AT);
			if (hasRecords) {
				const source = stringNew(at - from, width);
				copyBytes(
					source + CHARACTERS,
					base + from * width,
					(at - from) * width
				);
				record = recordOf(held, fromText(source));
			}
		}
		// The value goes to its container, and that one to its own when it ends.
		for (;;) {
			at = skipSpace(base, width, at, length);
			if (frame === -1) {
				if (at < length) stopAt(NOT_THE_END, at);
				else result = hasRecords ? record : held;
				isDone = true;
				break;
			}
			const place = stack + frame * 8;
			const container = load64(place);
			const next = at < length ? unitAt(base, width, at) : -1;
			if (container === holeValue()) {
				store64(stack + count * 8, held);
				if (hasRecords) store64(stack + (room + count) * 8, record);
				count++;
				if (next === 44) {
					at = skipSpace(base, width, at + 1, length);
					break;
				}
				if (next !== 93) {
					stopAt(NO_COMMA_IN_ARRAY, at);
					isDone = true;
					break;
				}
				const first = place + FRAME * 8;
				const size = count - frame - FRAME;
				held = newArray(size, first);
				if (hasRecords) {
					record = recordOf(held, newArray(size, first + room * 8));
				}
			} else {
				const key = load64(place + 16);
				setRead(container, key, held);
				if (hasRecords) setRead(load64(place + room * 8), key, record);
				if (next === 44) {
					at = skipSpace(base, width, at + 1, length);
					if (at >= length || unitAt(base, width, at) !== 34) {
						stopAt(NO_NAME_AFTER_COMMA, at);
						isDone = true;
						break;
					}
					const following = readKey(base, width, at, length, container);
					if (following === holeValue()) {
						isDone = true;
						break;
					}
					store64(place + 16, following);
					at = skipSpace(base, width, load32(READ_AT), length);
					break;
				}
				if (next !== 125) {
					stopAt(NO_COMMA_IN_OBJECT, at);
					isDone = true;
					break;
				}
				held = container;
				if (hasRecords) {
					record = recordOf(held, load64(place + room * 8));
				}
			}
			at++;
			count = frame;
			frame = numberOf(load64(place + 8)) | 0;
		}
	}
	release(stack);
	return result;
}

/**
 * @returns {i32} the place `parseJson` stopped at
 */
function jsonPlace() {
	return load32(READ_AT);
}

/**
 * @returns {i32} why `parseJson` stopped there
 */
function jsonFailure() {
	return load32(READ_FAILURE);
}

/**
 * Copies units of one byte, words at a time as most are few.
 * @param {i32} to where they go
 * @param {i32} from where they are
 * @param {i32} count how many
 * @returns {void}
 */
function copyFew(to, from, count) {
	if (count < 8) {
		for (let i = 0; i < count; i++) store8(to + i, load8(from + i));
		return;
	}
	if (count > 256) {
		copyBytes(to, from, count);
		return;
	}
	const last = count - 8;
	for (let i = 0; i < last; i += 8) store64(to + i, load64(from + i));
	store64(to + last, load64(from + last));
}

/**
 * Starts a string to write into.
 * @param {i32} room how many units it has room for
 * @returns {void}
 */
function startWriting(room) {
	store32(TARGET, stringNew(room, 1));
	store32(ROOM, room);
	store32(WIDTH, 1);
}

/**
 * Makes room for some more units.
 * @param {i32} at how many are written
 * @param {i32} count how many more there will be, at least
 * @param {i32} width how many bytes one of them needs
 * @returns {void}
 */
function reserve(at, count, width) {
	const room = load32(ROOM);
	const oldWidth = load32(WIDTH);
	if (at + count <= room && width <= oldWidth) return;
	const old = load32(TARGET);
	const next = width > oldWidth ? width : oldWidth;
	const grown = at + count <= room ? room : at + count + room;
	const text = stringNew(grown, next);
	// Its length is that of what is copied, for `writeText`.
	store32(old + 4, at);
	writeText(text, 0, old);
	stringRelease(old);
	store32(TARGET, text);
	store32(ROOM, grown);
	store32(WIDTH, next);
}

/**
 * @param {i32} at a place there is room at
 * @param {i32} unit the unit to write there
 * @returns {i32} the next place
 */
function writeUnit(at, unit) {
	const target = load32(TARGET) + CHARACTERS;
	if (load32(WIDTH) === 1) store8(target + at, unit);
	else store16(target + at * 2, unit);
	return at + 1;
}

/**
 * @param {i32} at where to write
 * @param {i32} text a string of `strings.js`
 * @returns {i32} the place after it
 */
function writeAll(at, text) {
	const length = stringLength(text);
	reserve(at, length, load8(text + 8));
	if (load32(WIDTH) === 1) {
		copyFew(load32(TARGET) + CHARACTERS + at, text + CHARACTERS, length);
	} else {
		writeText(load32(TARGET), at, text);
	}
	return at + length;
}

/**
 * @param {i32} at where to write
 * @param {i32} word four units, the first the lowest
 * @param {i32} last a fifth, `0` for none
 * @returns {i32} the place after them
 */
function writeWord(at, word, last) {
	reserve(at, 5, 1);
	let next = at;
	if (load32(WIDTH) === 1) {
		const target = load32(TARGET) + CHARACTERS + at;
		store32(target, word);
		if (last === 0) return at + 4;
		store8(target + 4, last);
		return at + 5;
	}
	for (let i = 0; i < 32; i += 8) next = writeUnit(next, (word >> i) & 255);
	return last === 0 ? next : writeUnit(next, last);
}

/**
 * @param {i32} text a string of `strings.js`
 * @param {i32} index a unit's place in it
 * @param {i32} unit the unit
 * @returns {boolean} whether it is half a pair without its other half
 */
function isLone(text, index, unit) {
	if ((unit & 0xf800) !== 0xd800) return false;
	const isHigh = unit < 0xdc00;
	const beside = isHigh ? index + 1 : index - 1;
	if (beside < 0 || beside >= stringLength(text)) return true;
	const other = load16(text + CHARACTERS + beside * 2);
	if (isHigh) return (other & 0xfc00) !== 0xdc00;
	return (other & 0xfc00) !== 0xd800;
}

/**
 * @param {i32} at where to write, with room for six units
 * @param {i32} unit a unit JSON escapes
 * @returns {i32} the place after its escape
 */
function writeEscape(at, unit) {
	const next = writeUnit(at, 92);
	if (unit === 34 || unit === 92) return writeUnit(next, unit);
	if (unit === 8) return writeUnit(next, 98);
	if (unit === 9) return writeUnit(next, 116);
	if (unit === 10) return writeUnit(next, 110);
	if (unit === 12) return writeUnit(next, 102);
	if (unit === 13) return writeUnit(next, 114);
	let place = writeUnit(next, 117);
	for (let i = 12; i >= 0; i -= 4) {
		const digit = (unit >> i) & 15;
		place = writeUnit(place, digit < 10 ? 48 + digit : 87 + digit);
	}
	return place;
}

/**
 * `QuoteJSONString`.
 * @param {i32} at where to write
 * @param {i64} value a string
 * @returns {i32} the place after it
 */
function writeQuoted(at, value) {
	const text = textOf(value);
	const length = stringLength(text);
	const width = load8(text + 8);
	const units = text + CHARACTERS;
	reserve(at, length + 3, width);
	if ((flagsOf(low32(value)) & STRING_IS_BARE) !== 0 && load32(WIDTH) === 1) {
		const target = load32(TARGET) + CHARACTERS + at;
		store8(target, 34);
		copyFew(target + 1, units, length);
		store8(target + length + 1, 34);
		return at + length + 2;
	}
	let next = writeUnit(at, 34);
	let isBare = true;
	const first = width === 1 ? skipBare(units, 0, length) : 0;
	if (first > 0) {
		const target = load32(TARGET) + CHARACTERS;
		if (load32(WIDTH) === 1) {
			copyBytes(target + next, units, first);
		} else {
			for (let i = 0; i < first; i++) {
				store16(target + (next + i) * 2, load8(units + i));
			}
		}
		next += first;
	}
	for (let i = first; i < length; i++) {
		const unit = unitAt(units, width, i);
		if (
			unit < 32 ||
			unit === 34 ||
			unit === 92 ||
			(width === 2 && isLone(text, i, unit))
		) {
			isBare = false;
			// Room for this one's escape and, plain, for all that follow.
			reserve(next, length - i + 8, width);
			next = writeEscape(next, unit);
		} else {
			next = writeUnit(next, unit);
		}
	}
	if (isBare && width === 1) addFlags(low32(value), STRING_IS_BARE);
	return writeUnit(next, 34);
}

/**
 * @param {i32} at where to write
 * @param {f64} value a number
 * @returns {i32} the place after it
 */
function writeNumber(at, value) {
	const integer = value | 0;
	if (integer !== value) {
		if (value - value !== 0) return writeWord(at, 1819047278, 0);
		const text = stringFromNumber(value);
		const next = writeAll(at, text);
		stringRelease(text);
		return next;
	}
	reserve(at, 12, 1);
	let next = at;
	if (integer < 0) next = writeUnit(next, 45);
	// Counted below zero, where the smallest integer still fits.
	const magnitude = integer < 0 ? integer : -integer;
	let count = 1;
	for (let rest = (magnitude / 10) | 0; rest !== 0; rest = (rest / 10) | 0) {
		count++;
	}
	let rest = magnitude;
	for (let i = count - 1; i >= 0; i--) {
		const tens = (rest / 10) | 0;
		writeUnit(next + i, 48 + tens * 10 - rest);
		rest = tens;
	}
	return next + count;
}

/**
 * Starts a line inside a container, when there is something to indent with.
 * @param {i32} at where to write
 * @param {i32} depth how many containers are around
 * @returns {i32} the place after it
 */
function writeBreak(at, depth) {
	const gap = load32(GAP);
	if (gap === 0) return at;
	reserve(at, 1, 1);
	let next = writeUnit(at, 10);
	for (let i = 0; i < depth; i++) next = writeAll(next, gap);
	return next;
}

/**
 * @param {i32} object an object
 * @returns {boolean} whether neither it nor a prototype has a `toJSON`
 */
function hasNoToJson(object) {
	const shape = load32(object + OBJECT_SHAPE);
	if (load32(PLAIN_SHAPE) === shape) return true;
	const key = intrinsic(WORD_TO_JSON);
	let holder = object;
	while (holder !== 0) {
		const own = load32(holder + OBJECT_SHAPE);
		if ((flagsOf(holder) & HAS_HOOKS) !== 0 || findEntry(own, key) !== -1) {
			return false;
		}
		holder = load32(own + SHAPE_PROTOTYPE);
	}
	store32(PLAIN_SHAPE, shape);
	return true;
}

/**
 * @param {i32} at where to write
 * @param {i32} count how many the container already has
 * @param {i32} depth how many containers are around what follows
 * @returns {i32} the place after what comes before the next one
 */
function writeNext(at, count, depth) {
	let next = at;
	if (count > 0) {
		reserve(at, 1, 1);
		next = writeUnit(at, 44);
	}
	return writeBreak(next, depth);
}

/**
 * Writes a value, if that runs nothing of the program.
 * @param {i32} at where to write
 * @param {i64} value the value
 * @param {i32} depth how many containers are around
 * @returns {i32} the place after it, `at` for one JSON leaves out, `-1` for one the library must write
 */
function writeValue(at, value, depth) {
	if (isNumber(value)) return writeNumber(at, numberOf(value));
	const tag = tagOf(value);
	if (tag === TAG_STRING) return writeQuoted(at, value);
	if (tag === TAG_BOOLEAN) {
		return (low32(value) & 1) !== 0
			? writeWord(at, 1702195828, 0)
			: writeWord(at, 1936482662, 101);
	}
	if (value === nullValue()) return writeWord(at, 1819047278, 0);
	if (tag === TAG_EMPTY || isSymbol(value)) return at;
	if (tag === TAG_BIGINT || !isObject(value)) return -1;
	const object = low32(value);
	if ((flagsOf(object) & NOT_PLAIN) !== 0 || !hasNoToJson(object)) return -1;
	if (isCallable(value)) return at;
	const kind = load32(object + OBJECT_CLASS);
	if (kind !== CLASS_OBJECT && kind !== CLASS_ARRAY) {
		return -1;
	}
	const top = protect(value);
	// Past the limit the library writes, whose calls throw there.
	if (top > load32(STACK_LIMIT)) return -1;
	for (let above = load32(AROUND); above < top; above += LEVEL) {
		if (load64(above) === value) return -1;
	}
	// What is there may no longer be a value.
	for (let at = top + 8; at < top + LEVEL; at += 8) store64(at, BigInt(0));
	store32(STACK_TOP, top + LEVEL);
	const end =
		kind === CLASS_ARRAY
			? writeArray(at, object, depth + 1)
			: writeObject(at, object, depth + 1);
	unprotect(top);
	return end;
}

/**
 * @param {i32} at where to write
 * @param {i32} object an array
 * @param {i32} depth how many containers are around its elements
 * @returns {i32} the place after it, `-1` when the library must write it
 */
function writeArray(at, object, depth) {
	const count = load32(object + OBJECT_ELEMENT_COUNT);
	if (arrayLength(object) !== count) return -1;
	reserve(at, 2, 1);
	let next = writeUnit(at, 91);
	for (let i = 0; i < count; i++) {
		const held = load64(load32(object + OBJECT_ELEMENTS) + i * 8);
		// A hole shows what a prototype has.
		if (held === holeValue()) return -1;
		next = writeNext(next, i, depth);
		const end = writeValue(next, held, depth);
		if (end === -1) return -1;
		next = end === next ? writeWord(next, 1819047278, 0) : end;
	}
	if (count > 0) next = writeBreak(next, depth - 1);
	reserve(next, 1, 1);
	return writeUnit(next, 93);
}

/**
 * Writes a property, unless JSON leaves its value out.
 * @param {i32} at where to write
 * @param {i64} key its key
 * @param {i64} held its value
 * @param {i32} count how many the object already has
 * @param {i32} depth how many containers are around it
 * @returns {i32} the place after it, `at` when it is left out, `-1` when the library must write it
 */
function writeProperty(at, key, held, count, depth) {
	let next = writeNext(at, count, depth);
	if (isNumber(key)) {
		reserve(next, 14, 1);
		next = writeUnit(next, 34);
		next = writeNumber(next, numberOf(key));
		reserve(next, 1, 1);
		next = writeUnit(next, 34);
	} else {
		next = writeQuoted(next, key);
	}
	reserve(next, 2, 1);
	next = writeUnit(next, 58);
	if (load32(GAP) !== 0) next = writeUnit(next, 32);
	const end = writeValue(next, held, depth);
	return end === next ? at : end;
}

/**
 * @param {i32} at where to write
 * @param {i32} object an object
 * @param {i32} depth how many containers are around its properties
 * @returns {i32} the place after it, `-1` when the library must write it
 */
function writeObject(at, object, depth) {
	reserve(at, 2, 1);
	let next = writeUnit(at, 123);
	let count = 0;
	const elements = load32(object + OBJECT_ELEMENTS);
	const elementCount = load32(object + OBJECT_ELEMENT_COUNT);
	for (let i = 0; i < elementCount; i++) {
		const held = load64(elements + i * 8);
		if (held === holeValue()) continue;
		const end = writeProperty(next, fromInt(i), held, count, depth);
		if (end === -1) return -1;
		if (end !== next) count++;
		next = end;
	}
	const shape = load32(object + OBJECT_SHAPE);
	const used = load32(shape + SHAPE_COUNT);
	for (let i = 0; i < used; i++) {
		const entry = entryAt(shape, i);
		const key = load64(entry);
		const flags = load32(entry + 8);
		if (!isString(key) || (flags & ENUMERABLE) === 0) continue;
		if ((flags & ACCESSOR) !== 0) return -1;
		const held = load64(load32(object + OBJECT_SLOTS) + i * 8);
		const end = writeProperty(next, key, held, count, depth);
		if (end === -1) return -1;
		if (end !== next) count++;
		next = end;
	}
	if (count > 0) next = writeBreak(next, depth - 1);
	reserve(next, 1, 1);
	return writeUnit(next, 125);
}

/**
 * Ends what `startWriting` started.
 * @param {i32} at how many units are written
 * @returns {i64} the string
 */
function endWriting(at) {
	const written = load32(TARGET);
	const width = load32(WIDTH);
	const text = stringNew(at, width);
	copyBytes(text + CHARACTERS, written + CHARACTERS, at * width);
	stringRelease(written);
	return fromText(text);
}

/**
 * `JSON.stringify` without a replacer, of what runs nothing of the program.
 * @param {i64} value the value
 * @param {i64} gap what indents, an empty string for nothing
 * @returns {i64} its text, `undefined` for a value JSON leaves out, the hole when the library must write it
 */
function writeJson(value, gap) {
	startWriting(256);
	store32(GAP, lengthOf(gap) === 0 ? 0 : textOf(gap));
	store32(PLAIN_SHAPE, 0);
	const top = load32(STACK_TOP);
	store32(AROUND, top);
	const end = writeValue(0, value, 0);
	unprotect(top);
	if (end <= 0) {
		stringRelease(load32(TARGET));
		return end === 0 ? undefinedValue() : holeValue();
	}
	return endWriting(end);
}

/**
 * @param {i64} value a string
 * @returns {i64} it as JSON writes it
 */
function quoteText(value) {
	startWriting(lengthOf(value) + 8);
	return endWriting(writeQuoted(0, value));
}

module.exports = {
	jsonFailure,
	jsonPlace,
	parseJson,
	quoteText,
	writeJson
};
