/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Buffers and their views. A buffer's object holds a cell with its bytes, a
 * block that the cell owns and may exchange for a larger one. A view, a typed
 * array or a `DataView`, keeps where that cell is after its slots, so an
 * element is a few loads away; the views' own properties are in `objects.js`.
 */

/** @import { f64, i32, i64 } from "../ironclad.d.ts" */

const { allocate, release } = require("../heap");
const {
	copyBytes,
	f64Bits,
	f64FromBits,
	fillBytes,
	load16,
	load32,
	load64,
	load8,
	loadF32,
	low32,
	store16,
	store32,
	store64,
	store8,
	storeF32
} = require("../memory");
const { stringFromNumber, stringToNumber } = require("../numerals");
const { stringLength, stringRelease } = require("../strings");
const {
	bigIntOfInt,
	bigIntOfText,
	bigIntOfWord,
	wordOfBigInt
} = require("./bigints");
const {
	BUFFER_BYTES,
	BUFFER_LENGTH,
	BUFFER_MAXIMUM,
	BUFFER_SIZE,
	JSON_STATE,
	KIND_BUFFER,
	OBJECT_CLASS,
	OBJECT_DATA,
	TAG_BOOLEAN,
	TAG_INTERNAL,
	TAG_STRING,
	VIEW_CELL,
	VIEW_LENGTH,
	VIEW_OFFSET,
	VIEW_SHIFT,
	addFlags,
	countBytes,
	flagsOf,
	fromInt,
	fromNumber,
	isNumber,
	isObject,
	newBlock,
	newCell,
	numberOf,
	pack,
	sameText,
	tagOf,
	textOf,
	touch,
	undefinedValue
} = require("./cells");
const { f16round } = require("./math");
const { dataOf, fail, isTrue, protect, unprotect } = require("./objects");
const {
	isBigInt,
	strictEquals,
	toNumber,
	toPrimitive
} = require("./operators");

// `CHARACTERS` of `strings.js`.
const CHARACTERS = 12;
const HINT_NUMBER = 1;
// The flag `objects.js` gives a typed array.
const IS_VIEW = 16384;
// A buffer's flags; `1` is a detached one's.
const IS_DETACHED = 1;
const IS_IMMUTABLE = 2;
// The most bytes one block of the heap holds.
const MOST_BYTES = 1073741824;

// The classes of the typed arrays, three to a size but for the last two.
const INT8 = 93;
const UINT8 = 94;
const UINT8_CLAMPED = 95;
const INT16 = 96;
const UINT16 = 97;
const FLOAT16 = 98;
const INT32 = 99;
const UINT32 = 100;
const FLOAT32 = 101;
const FLOAT64 = 102;
const BIGINT64 = 103;
// Where an element's bytes are turned around or rounded.
const TEMPORARY = JSON_STATE + 24;

const FAIL_TO_BIGINT = 90;
const FAIL_BIGINT_TEXT = 91;

/**
 * @param {f64} length how many bytes, all zero
 * @param {f64} maximum how many it may grow to, `-1` for a fixed length
 * @returns {i64} a buffer's cell, `undefined` when memory has no room for it
 */
function newBytes(length, maximum) {
	if (length > MOST_BYTES || maximum > 2147483647) return undefinedValue();
	const bytes = length | 0;
	const block = allocate(bytes === 0 ? 1 : bytes);
	if (block === 0) return undefinedValue();
	fillBytes(block, 0, bytes);
	countBytes(bytes);
	const cell = newCell(KIND_BUFFER, BUFFER_SIZE);
	store32(cell + BUFFER_BYTES, block);
	store32(cell + BUFFER_LENGTH, bytes);
	store32(cell + BUFFER_MAXIMUM, maximum | 0);
	return pack(TAG_INTERNAL, cell);
}

/**
 * @param {i64} buffer a buffer
 * @returns {i32} its cell
 */
function cellOf(buffer) {
	return low32(dataOf(buffer));
}

/**
 * @param {i64} buffer a buffer
 * @returns {i32} where its bytes are, until the program goes on
 */
function bytesOf(buffer) {
	return load32(cellOf(buffer) + BUFFER_BYTES);
}

/**
 * @param {i64} buffer a buffer
 * @returns {i32} how many bytes it has, `-1` once detached
 */
function bufferLength(buffer) {
	return load32(cellOf(buffer) + BUFFER_LENGTH);
}

/**
 * @param {i64} buffer a buffer
 * @returns {i32} how many bytes it may grow to, `-1` when its length is fixed
 */
function bufferMaximum(buffer) {
	return load32(cellOf(buffer) + BUFFER_MAXIMUM);
}

/**
 * @param {i64} buffer a buffer
 * @returns {boolean} whether nothing may write to it
 */
function isImmutable(buffer) {
	return (flagsOf(cellOf(buffer)) & IS_IMMUTABLE) !== 0;
}

/**
 * @param {i64} buffer a buffer nothing may write to from now on
 * @returns {void}
 */
function makeImmutable(buffer) {
	addFlags(cellOf(buffer), IS_IMMUTABLE);
}

/**
 * Takes a buffer's bytes away.
 * @param {i64} buffer the buffer
 * @returns {void}
 */
function detach(buffer) {
	const cell = cellOf(buffer);
	release(load32(cell + BUFFER_BYTES));
	store32(cell + BUFFER_BYTES, 0);
	store32(cell + BUFFER_LENGTH, -1);
	addFlags(cell, IS_DETACHED);
}

/**
 * Hands a buffer's bytes over to a new one, which detaches it.
 * @param {i64} buffer the buffer
 * @param {f64} length how many bytes the new one has, more of them zero
 * @param {i32} maximum how many it may grow to, `-1` for a fixed length
 * @returns {i64} the new one's cell, `undefined` when memory has no room for it
 */
function moveBytes(buffer, length, maximum) {
	const cell = cellOf(buffer);
	const block = load32(cell + BUFFER_BYTES);
	if (length === load32(cell + BUFFER_LENGTH)) {
		const moved = newCell(KIND_BUFFER, BUFFER_SIZE);
		store32(moved + BUFFER_BYTES, block);
		store32(moved + BUFFER_LENGTH, length | 0);
		store32(moved + BUFFER_MAXIMUM, maximum);
		store32(cell + BUFFER_BYTES, 0);
		detach(buffer);
		return pack(TAG_INTERNAL, moved);
	}
	const made = newBytes(length, maximum);
	if (made === undefinedValue()) return made;
	const old = load32(cell + BUFFER_LENGTH);
	const kept = old < length ? old : length | 0;
	copyBytes(load32(low32(made) + BUFFER_BYTES), block, kept);
	detach(buffer);
	return made;
}

/**
 * @param {i64} buffer a buffer that may change its length
 * @param {f64} length its new length, not past its maximum
 * @returns {boolean} whether memory had room for it
 */
function resizeBytes(buffer, length) {
	const cell = cellOf(buffer);
	const old = load32(cell + BUFFER_LENGTH);
	if (length > old) {
		if (length > MOST_BYTES) return false;
		const next = length | 0;
		const block = allocate(next);
		if (block === 0) return false;
		countBytes(next);
		const before = load32(cell + BUFFER_BYTES);
		copyBytes(block, before, old);
		fillBytes(block + old, 0, next - old);
		release(before);
		store32(cell + BUFFER_BYTES, block);
	}
	store32(cell + BUFFER_LENGTH, length | 0);
	return true;
}

/**
 * Copies bytes from one buffer to another, or within one.
 * @param {i64} target where they go
 * @param {f64} to the first one's place there
 * @param {i64} source where they are
 * @param {f64} from the first one's place there
 * @param {f64} count how many, both buffers having as many
 * @returns {void}
 */
function copyBuffer(target, to, source, from, count) {
	copyBytes(
		bytesOf(target) + (to | 0),
		bytesOf(source) + (from | 0),
		count | 0
	);
}

/**
 * Makes a new view show a buffer.
 * @param {i64} view the view
 * @param {i64} buffer the buffer
 * @param {f64} offset its first byte there
 * @param {f64} length how many elements it has, a `DataView` bytes; `-1` for all there are, as the buffer changes
 * @returns {void}
 */
function setView(view, buffer, offset, length) {
	const object = low32(view);
	// Making the buffer may have collected.
	touch(object);
	store64(object + OBJECT_DATA, buffer);
	store32(object + VIEW_CELL, cellOf(buffer));
	store32(object + VIEW_OFFSET, offset | 0);
	store32(object + VIEW_LENGTH, length | 0);
	const kind = load32(object + OBJECT_CLASS);
	store32(
		object + VIEW_SHIFT,
		kind < INT16 ? 0 : kind < INT32 ? 1 : kind < FLOAT64 ? 2 : 3
	);
}

/**
 * @param {i32} object a view
 * @returns {i32} how many elements it has now, `-1` when its buffer lost some of them
 */
function countView(object) {
	const bytes = load32(load32(object + VIEW_CELL) + BUFFER_LENGTH);
	const offset = load32(object + VIEW_OFFSET);
	const length = load32(object + VIEW_LENGTH);
	const shift = load32(object + VIEW_SHIFT);
	if (length >= 0) return offset + (length << shift) <= bytes ? length : -1;
	return offset <= bytes ? (bytes - offset) >> shift : -1;
}

/**
 * @param {i64} view a typed array or a `DataView`
 * @returns {i32} how many elements it has now, `-1` when its buffer lost some of them
 */
function viewLength(view) {
	return countView(low32(view));
}

/**
 * @param {i64} view a typed array or a `DataView`
 * @returns {i32} its first byte's place in its buffer
 */
function viewOffset(view) {
	return load32(low32(view) + VIEW_OFFSET);
}

/**
 * @param {i64} view a typed array or a `DataView`
 * @returns {boolean} whether it has all its buffer has, as that changes
 */
function isTracking(view) {
	return load32(low32(view) + VIEW_LENGTH) === -1;
}

/**
 * `IsTypedArrayFixedLength`.
 * @param {i64} view a typed array
 * @returns {boolean} whether it can neither gain nor lose elements but by being detached
 */
function hasFixedLength(view) {
	return !isTracking(view) && bufferMaximum(dataOf(view)) === -1;
}

/**
 * @param {i64} value any value
 * @returns {boolean} whether it is a typed array
 */
function isView(value) {
	return isObject(value) && (flagsOf(low32(value)) & IS_VIEW) !== 0;
}

/**
 * @param {i32} object a typed array
 * @param {f64} index a number
 * @returns {i32} where the element it names is, `0` for none
 */
function placeIn(object, index) {
	const at = index | 0;
	if (at !== index || at < 0 || at >= countView(object)) return 0;
	return (
		load32(load32(object + VIEW_CELL) + BUFFER_BYTES) +
		load32(object + VIEW_OFFSET) +
		(at << load32(object + VIEW_SHIFT))
	);
}

/**
 * @param {i32} half the bits of a 16-bit float
 * @returns {f64} the number
 */
function fromHalf(half) {
	const exponent = (half >> 10) & 31;
	const fraction = half & 1023;
	/** @type {f64} */
	let magnitude = 0;
	if (exponent === 0) {
		magnitude = fraction * 5.960464477539063e-8;
	} else if (exponent === 31) {
		magnitude = fraction === 0 ? Infinity : NaN;
	} else {
		magnitude = f64FromBits(
			(BigInt(exponent + 1008) << BigInt(52)) | (BigInt(fraction) << BigInt(42))
		);
	}
	return (half & 32768) === 0 ? magnitude : -magnitude;
}

/**
 * @param {f64} value a number
 * @returns {i32} the bits of the closest 16-bit float
 */
function toHalf(value) {
	const rounded = f16round(value);
	if (rounded !== rounded) return 32256;
	const bits = f64Bits(rounded);
	const sign = bits < BigInt(0) ? 32768 : 0;
	const magnitude = Math.abs(rounded);
	if (magnitude === Infinity) return sign | 31744;
	if (magnitude < 0.00006103515625) return sign | (magnitude * 16777216);
	const exponent = (low32(bits >> BigInt(52)) & 2047) - 1008;
	return sign | (exponent << 10) | (low32(bits >> BigInt(42)) & 1023);
}

/**
 * @param {f64} value a number
 * @returns {i32} it from 0 to 255, a tie going to the even one
 */
function clamp(value) {
	if (!(value > 0)) return 0;
	if (value >= 255) return 255;
	const whole = value | 0;
	const rest = value - whole;
	if (rest < 0.5) return whole;
	return rest > 0.5 ? whole + 1 : whole + (whole & 1);
}

/**
 * @param {i32} place where an element is
 * @param {i32} kind the class of the array it is of
 * @returns {i64} it as a value
 */
function readElement(place, kind) {
	switch (kind) {
		case INT8:
			return fromInt((load8(place) << 24) >> 24);
		case UINT8:
		case UINT8_CLAMPED:
			return fromInt(load8(place));
		case INT16:
			return fromInt((load16(place) << 16) >> 16);
		case UINT16:
			return fromInt(load16(place));
		case FLOAT16:
			return fromNumber(fromHalf(load16(place)));
		case INT32:
			return fromInt(load32(place));
		case UINT32:
			return f64Bits(load32(place) >>> 0);
		case FLOAT32:
			return fromNumber(loadF32(place));
		case FLOAT64:
			return fromNumber(f64FromBits(load64(place)));
		default:
			return bigIntOfWord(load64(place), kind === BIGINT64);
	}
}

/**
 * @param {i32} place where an element goes
 * @param {i32} kind the class of the array it is of
 * @param {i64} held a number, or a big integer where the array has those
 * @returns {void}
 */
function writeElement(place, kind, held) {
	switch (kind) {
		case INT8:
		case UINT8:
			store8(place, numberOf(held) | 0);
			break;
		case UINT8_CLAMPED:
			store8(place, clamp(numberOf(held)));
			break;
		case INT16:
		case UINT16:
			store16(place, numberOf(held) | 0);
			break;
		case FLOAT16:
			store16(place, toHalf(numberOf(held)));
			break;
		case INT32:
		case UINT32:
			store32(place, numberOf(held) | 0);
			break;
		case FLOAT32:
			storeF32(place, numberOf(held));
			break;
		case FLOAT64:
			store64(place, held);
			break;
		default:
			store64(place, wordOfBigInt(held));
	}
}

/**
 * `ToBigInt`.
 * @param {i64} value any value
 * @returns {i64} it as a big integer
 */
function toBigInt(value) {
	const primitive = toPrimitive(value, HINT_NUMBER);
	if (isBigInt(primitive)) return primitive;
	if (tagOf(primitive) === TAG_BOOLEAN) {
		return bigIntOfInt(isTrue(primitive) ? 1 : 0);
	}
	if (tagOf(primitive) !== TAG_STRING) {
		fail(FAIL_TO_BIGINT, primitive, undefinedValue());
	}
	const integer = bigIntOfText(primitive);
	if (integer === undefinedValue()) {
		fail(FAIL_BIGINT_TEXT, primitive, undefinedValue());
	}
	return integer;
}

/**
 * @param {i32} kind the class of a typed array
 * @param {i64} value any value
 * @returns {i64} it as what such an array's elements are, a number or a big integer
 */
function toElement(kind, value) {
	if (kind >= BIGINT64) return toBigInt(value);
	return isNumber(value) ? value : fromNumber(toNumber(value));
}

/**
 * `TypedArrayGetElement`.
 * @param {i64} view a typed array
 * @param {f64} index a number
 * @returns {i64} the element it names, `undefined` for none
 */
function viewAt(view, index) {
	const object = low32(view);
	const place = placeIn(object, index);
	if (place === 0) return undefinedValue();
	return readElement(place, load32(object + OBJECT_CLASS));
}

/**
 * `TypedArraySetElement`.
 * @param {i64} view a typed array
 * @param {f64} index a number
 * @param {i64} held any value
 * @returns {boolean} whether its buffer may be written
 */
function setViewAt(view, index, held) {
	const object = low32(view);
	if ((flagsOf(load32(object + VIEW_CELL)) & IS_IMMUTABLE) !== 0) return false;
	const kind = load32(object + OBJECT_CLASS);
	const top = protect(view);
	const element = toElement(kind, held);
	unprotect(top);
	const place = placeIn(object, index);
	if (place !== 0) writeElement(place, kind, element);
	return true;
}

/**
 * `viewAt`, as compiled code calls it.
 * @param {i32} object a typed array
 * @param {i32} at an integer
 * @returns {i64} the element it names, `undefined` for none
 */
function viewGet(object, at) {
	if (at >= countView(object) || at < 0) return undefinedValue();
	const place =
		load32(load32(object + VIEW_CELL) + BUFFER_BYTES) +
		load32(object + VIEW_OFFSET) +
		(at << load32(object + VIEW_SHIFT));
	return readElement(place, load32(object + OBJECT_CLASS));
}

/**
 * Writes an element of a typed array when that takes no conversion.
 * @param {i32} object the array
 * @param {i32} at an integer
 * @param {i64} held any value
 * @returns {boolean} whether it did, or there is no such element; `setViewAt` does the rest
 */
function viewSet(object, at, held) {
	const kind = load32(object + OBJECT_CLASS);
	const cell = load32(object + VIEW_CELL);
	if (
		kind >= BIGINT64 ||
		!isNumber(held) ||
		(flagsOf(cell) & IS_IMMUTABLE) !== 0
	) {
		return false;
	}
	if (at >= countView(object) || at < 0) return true;
	const place =
		load32(cell + BUFFER_BYTES) +
		load32(object + VIEW_OFFSET) +
		(at << load32(object + VIEW_SHIFT));
	writeElement(place, kind, held);
	return true;
}

/**
 * `CanonicalNumericIndexString`.
 * @param {i64} key a key
 * @returns {f64} the number it writes, `-1` when no element can have it, and a NaN when it is a name
 */
function indexOfKey(key) {
	if (isNumber(key)) return numberOf(key);
	if (tagOf(key) !== TAG_STRING) return NaN;
	const text = textOf(key);
	const length = stringLength(text);
	if (length === 0 || length > 25 || load8(text + 8) !== 1) return NaN;
	const first = load8(text + CHARACTERS);
	// A digit, `-`, or the first letter of `Infinity` and `NaN`.
	if (
		(first < 48 || first > 57) &&
		first !== 45 &&
		first !== 73 &&
		first !== 78
	) {
		return NaN;
	}
	if (first === 45 && length === 2 && load8(text + CHARACTERS + 1) === 48) {
		return -1;
	}
	const written = stringFromNumber(stringToNumber(text));
	const isNumeric = sameText(written, text);
	stringRelease(written);
	return isNumeric ? -1 : NaN;
}

/**
 * @param {i64} view a typed array
 * @returns {i32} where its first element is, until the program goes on
 */
function startOf(view) {
	const object = low32(view);
	return (
		load32(load32(object + VIEW_CELL) + BUFFER_BYTES) +
		load32(object + VIEW_OFFSET)
	);
}

/**
 * @param {i64} view a typed array
 * @param {i64} held what its elements are, a number or a big integer
 * @param {i32} from the first one to write
 * @param {i32} to the one after the last, not past its end
 * @returns {void}
 */
function fillView(view, held, from, to) {
	if (from >= to) return;
	const object = low32(view);
	const shift = load32(object + VIEW_SHIFT);
	const start = startOf(view) + (from << shift);
	const end = startOf(view) + (to << shift);
	writeElement(start, load32(object + OBJECT_CLASS), held);
	if (shift === 0) {
		fillBytes(start, load8(start), end - start);
		return;
	}
	const step = 1 << shift;
	if (shift === 1) {
		for (let at = start + step; at < end; at += step) {
			store16(at, load16(start));
		}
	} else if (shift === 2) {
		for (let at = start + step; at < end; at += step) {
			store32(at, load32(start));
		}
	} else {
		for (let at = start + step; at < end; at += step) {
			store64(at, load64(start));
		}
	}
}

/**
 * @param {i64} view a typed array
 * @param {i64} value what is looked for
 * @param {i32} from the first index to look at
 * @param {i32} to the one after the last
 * @param {boolean} hasNan whether a NaN is found too
 * @returns {i32} the first index whose element is equal to it, `-1` for none
 */
function findInView(view, value, from, to, hasNan) {
	const object = low32(view);
	const count = countView(object);
	const end = to < count ? to : count;
	const kind = load32(object + OBJECT_CLASS);
	const shift = load32(object + VIEW_SHIFT);
	const start = startOf(view);
	if (kind >= BIGINT64) {
		if (!isBigInt(value)) return -1;
		for (let i = from; i < end; i++) {
			if (strictEquals(readElement(start + (i << shift), kind), value)) {
				return i;
			}
		}
		return -1;
	}
	if (!isNumber(value)) return -1;
	const number = numberOf(value);
	const isNan = number !== number;
	if (isNan && !hasNan) return -1;
	for (let i = from; i < end; i++) {
		const element = numberOf(readElement(start + (i << shift), kind));
		if (element === number || (isNan && element !== element)) return i;
	}
	return -1;
}

/**
 * Copies elements of one typed array to another, converted, right even where
 * both show the same bytes.
 * @param {i64} target where they go
 * @param {i32} to the first one's index there
 * @param {i64} source where they are, numbers or big integers as the target's
 * @param {i32} from the first one's index there
 * @param {i32} count how many, both having as many
 * @returns {void}
 */
function copyView(target, to, source, from, count) {
	if (count <= 0) return;
	const targetKind = load32(low32(target) + OBJECT_CLASS);
	const sourceKind = load32(low32(source) + OBJECT_CLASS);
	const targetShift = load32(low32(target) + VIEW_SHIFT);
	const sourceShift = load32(low32(source) + VIEW_SHIFT);
	const place = startOf(target) + (to << targetShift);
	let at = startOf(source) + (from << sourceShift);
	const bytes = count << sourceShift;
	if (
		targetKind === sourceKind ||
		(targetKind >= BIGINT64 && sourceKind >= BIGINT64) ||
		(sourceShift === 0 && targetShift === 0 && targetKind !== UINT8_CLAMPED)
	) {
		copyBytes(place, at, bytes);
		return;
	}
	let copy = 0;
	if (at < place + (count << targetShift) && place < at + bytes) {
		copy = newBlock(bytes);
		copyBytes(copy, at, bytes);
		at = copy;
	}
	for (let i = 0; i < count; i++) {
		writeElement(
			place + (i << targetShift),
			targetKind,
			readElement(at + (i << sourceShift), sourceKind)
		);
	}
	release(copy);
}

/**
 * @param {i64} bits a double's bits
 * @returns {i64} an integer in the order of the doubles, `-0` before `0` and a NaN last; the same again gives them back
 */
function ordered(bits) {
	return bits < BigInt(0)
		? bits ^ ((BigInt(2147483647) << BigInt(32)) | BigInt(4294967295))
		: bits;
}

/**
 * Sorts a typed array by its elements' order as numbers.
 * @param {i64} view the array
 * @returns {void}
 */
function sortView(view) {
	const object = low32(view);
	const count = countView(object);
	if (count < 2) return;
	const kind = load32(object + OBJECT_CLASS);
	const shift = load32(object + VIEW_SHIFT);
	const start = startOf(view);
	const isBig = kind >= BIGINT64;
	// An unsigned word's order is that of a signed one with its first bit turned.
	const turned =
		kind > BIGINT64 ? BigInt(-2147483648) << BigInt(32) : BigInt(0);
	const words = newBlock(count * 16);
	for (let i = 0; i < count; i++) {
		const place = start + (i << shift);
		store64(
			words + i * 8,
			isBig
				? load64(place) ^ turned
				: ordered(f64Bits(numberOf(readElement(place, kind))))
		);
	}
	const sorted = sortWords(words, words + count * 8, count);
	for (let i = 0; i < count; i++) {
		const word = load64(sorted + i * 8);
		const place = start + (i << shift);
		if (isBig) store64(place, word ^ turned);
		else writeElement(place, kind, ordered(word));
	}
	release(words);
}

/**
 * Sorts words by merging, from runs of eight up.
 * @param {i32} words where they are
 * @param {i32} spare where as many have room
 * @param {i32} count how many there are
 * @returns {i32} where they are now, one of the two
 */
function sortWords(words, spare, count) {
	for (let i = 1; i < count; i++) {
		const word = load64(words + i * 8);
		const first = i & -8;
		let at = i;
		while (at > first && load64(words + (at - 1) * 8) > word) {
			store64(words + at * 8, load64(words + (at - 1) * 8));
			at--;
		}
		store64(words + at * 8, word);
	}
	let from = words;
	let into = spare;
	for (let width = 8; width < count; width *= 2) {
		for (let start = 0; start < count; start += width * 2) {
			const middle = start + width < count ? start + width : count;
			const end = middle + width < count ? middle + width : count;
			let left = start;
			let right = middle;
			for (let at = start; at < end; at++) {
				const isLeft =
					left < middle &&
					(right >= end || load64(from + left * 8) <= load64(from + right * 8));
				store64(into + at * 8, load64(from + (isLeft ? left++ : right++) * 8));
			}
		}
		const sorted = into;
		into = from;
		from = sorted;
	}
	return from;
}

/**
 * Turns an element's bytes around, for one whose first byte is the highest.
 * @param {i32} to where they go
 * @param {i32} from where they are
 * @param {i32} count how many
 * @returns {void}
 */
function turnBytes(to, from, count) {
	for (let i = 0; i < count; i++) store8(to + count - 1 - i, load8(from + i));
}

/**
 * @param {i64} buffer a buffer
 * @param {f64} at an element's first byte there
 * @param {i32} kind the class of the array it is as in
 * @param {i32} size how many bytes it has
 * @param {boolean} isLittle whether the first one is the lowest
 * @returns {i64} the element
 */
function readBytes(buffer, at, kind, size, isLittle) {
	const place = bytesOf(buffer) + (at | 0);
	if (isLittle) return readElement(place, kind);
	turnBytes(TEMPORARY, place, size);
	return readElement(TEMPORARY, kind);
}

/**
 * @param {i64} buffer a buffer
 * @param {f64} at an element's first byte there
 * @param {i32} kind the class of the array it is as in
 * @param {i32} size how many bytes it has
 * @param {boolean} isLittle whether the first one is the lowest
 * @param {i64} held the element, a number or a big integer
 * @returns {void}
 */
function writeBytes(buffer, at, kind, size, isLittle, held) {
	const place = bytesOf(buffer) + (at | 0);
	if (isLittle) {
		writeElement(place, kind, held);
		return;
	}
	writeElement(TEMPORARY, kind, held);
	turnBytes(place, TEMPORARY, size);
}

/**
 * @param {i32} kind the class of a typed array
 * @param {i64} held a number, or a big integer where the array has those
 * @returns {i64} what the array gives back once it is written
 */
function roundElement(kind, held) {
	writeElement(TEMPORARY, kind, held);
	return readElement(TEMPORARY, kind);
}

module.exports = {
	bufferLength,
	bufferMaximum,
	bytesOf,
	copyBuffer,
	copyView,
	countView,
	detach,
	fillView,
	findInView,
	hasFixedLength,
	indexOfKey,
	isImmutable,
	isTracking,
	isView,
	makeImmutable,
	moveBytes,
	newBytes,
	readBytes,
	resizeBytes,
	roundElement,
	setView,
	setViewAt,
	sortView,
	toBigInt,
	toElement,
	viewAt,
	viewGet,
	viewLength,
	viewOffset,
	viewSet,
	writeBytes
};
