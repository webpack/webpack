/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Big integers: a cell with a sign and limbs of 32 bits, the lowest first, none
 * of the highest ones zero, so zero has none and no sign. Nothing here calls
 * the program back except `fail`, so a new cell needs no root.
 */

/** @import { f64, i32, i64, u32 } from "../ironclad.d.ts" */

const {
	copyBytes,
	f64Bits,
	f64FromBits,
	load32,
	low32,
	store32
} = require("../memory");
const {
	stringCharCodeAt,
	stringLength,
	stringNew,
	stringRelease,
	stringSetUnit,
	stringSlice,
	stringTrim
} = require("../strings");
const {
	KIND_BIGINT,
	TAG_BIGINT,
	addFlags,
	flagsOf,
	fromText,
	isNumber,
	isString,
	newCell,
	numberOf,
	pack,
	textOf,
	undefinedValue
} = require("./cells");
const { fail } = require("./objects");
const { isBigInt } = require("./operators");

const COUNT = 8;
const LIMBS = 12;
const IS_NEGATIVE = 1;
// As V8 allows: 2^30 bits.
const MOST_LIMBS = 33554432;
/** @type {u32} */
const LIMB_MASK = 4294967295;

const FAIL_DIVISION_BY_ZERO = 60;
const FAIL_TOO_BIG = 61;
const FAIL_NEGATIVE_EXPONENT = 62;
const FAIL_UNSIGNED_SHIFT = 63;

// The operators, as `operators.js` numbers them.
const SUBTRACT = 1;
const MULTIPLY = 2;
const DIVIDE = 3;
const REMAINDER = 4;
const POWER = 5;
const AND = 6;
const OR = 7;
const XOR = 8;
const SHIFT_LEFT = 9;
const SHIFT_RIGHT = 10;
const ADD = 12;

/**
 * @param {i32} count how many limbs, at most `MOST_LIMBS`
 * @returns {i32} a new cell of that many zeros, not yet a value
 */
function newLimbs(count) {
	if (count > MOST_LIMBS) {
		fail(FAIL_TOO_BIG, undefinedValue(), undefinedValue());
	}
	const cell = newCell(KIND_BIGINT, (LIMBS + count * 4 + 7) & -8);
	store32(cell + COUNT, count);
	return cell;
}

/**
 * @param {i32} cell a big integer
 * @returns {i32} how many limbs it has
 */
function countOf(cell) {
	return load32(cell + COUNT);
}

/**
 * @param {i32} cell a big integer
 * @param {i32} index a limb's place
 * @returns {i64} the limb, from `0` to `2^32 - 1`
 */
function limbAt(cell, index) {
	return BigInt(load32(cell + LIMBS + index * 4)) & BigInt(LIMB_MASK);
}

/**
 * @param {i32} cell a big integer
 * @param {i32} index a limb's place
 * @param {i64} limb a word whose low half goes there
 * @returns {void}
 */
function setLimb(cell, index, limb) {
	store32(cell + LIMBS + index * 4, low32(limb));
}

/**
 * @param {i32} cell a big integer
 * @returns {boolean} whether it is below zero
 */
function isNegative(cell) {
	return (flagsOf(cell) & IS_NEGATIVE) !== 0;
}

/**
 * @param {i32} cell a cell of `newLimbs` with its limbs written
 * @param {boolean} negative whether it is below zero
 * @returns {i64} it as a value
 */
function finish(cell, negative) {
	let count = countOf(cell);
	while (count > 0 && load32(cell + LIMBS + (count - 1) * 4) === 0) count--;
	store32(cell + COUNT, count);
	if (negative && count > 0) addFlags(cell, IS_NEGATIVE);
	return pack(TAG_BIGINT, cell);
}

/**
 * @param {i64} word a word
 * @returns {i64} its upper 32 bits, as the lower ones
 */
function upperHalf(word) {
	return (word >> BigInt(32)) & BigInt(LIMB_MASK);
}

/**
 * @param {i32} value an integer
 * @returns {i64} it as a big integer
 */
function bigIntOfInt(value) {
	const cell = newLimbs(1);
	const wide = BigInt(value);
	setLimb(cell, 0, wide < BigInt(0) ? -wide : wide);
	return finish(cell, value < 0);
}

/**
 * @param {i64} word the bits of a 64-bit integer
 * @param {boolean} isSigned whether the highest one is a sign
 * @returns {i64} it as a big integer
 */
function bigIntOfWord(word, isSigned) {
	const negative = isSigned && word < BigInt(0);
	const magnitude = negative ? -word : word;
	const cell = newLimbs(2);
	setLimb(cell, 0, magnitude);
	setLimb(cell, 1, upperHalf(magnitude));
	return finish(cell, negative);
}

/**
 * @param {i64} value a big integer
 * @returns {i64} its lowest 64 bits
 */
function wordOfBigInt(value) {
	const cell = low32(value);
	const count = countOf(cell);
	const high = count > 1 ? limbAt(cell, 1) : BigInt(0);
	const magnitude =
		(high << BigInt(32)) | (count > 0 ? limbAt(cell, 0) : BigInt(0));
	return isNegative(cell) ? -magnitude : magnitude;
}

/**
 * @param {f64} value a number without a fraction, finite
 * @returns {i64} it as a big integer
 */
function bigIntOfNumber(value) {
	const magnitude = Math.abs(value);
	if (magnitude < 2147483648) return bigIntOfInt(value | 0);
	const bits = f64Bits(magnitude);
	const significand =
		(bits & BigInt(4503599627370495)) | BigInt(4503599627370496);
	const shift = low32(bits >> BigInt(52)) - 1075;
	if (shift < 0) {
		const cell = newLimbs(2);
		const integer = significand >> BigInt(-shift);
		setLimb(cell, 0, integer);
		setLimb(cell, 1, upperHalf(integer));
		return finish(cell, value < 0);
	}
	const skipped = shift >> 5;
	const within = BigInt(shift & 31);
	const cell = newLimbs(skipped + 3);
	const low = (significand & BigInt(LIMB_MASK)) << within;
	const high = (upperHalf(significand) << within) + upperHalf(low);
	setLimb(cell, skipped, low);
	setLimb(cell, skipped + 1, high);
	setLimb(cell, skipped + 2, upperHalf(high));
	return finish(cell, value < 0);
}

/**
 * @param {i32} cell a big integer above zero
 * @returns {i32} how many bits it has
 */
function bitLength(cell) {
	const count = countOf(cell);
	return count * 32 - Math.clz32(load32(cell + LIMBS + (count - 1) * 4));
}

/**
 * @param {i64} value a big integer
 * @returns {f64} the closest number, a tie going to the even one
 */
function numberOfBigInt(value) {
	const cell = low32(value);
	const count = countOf(cell);
	if (count === 0) return 0;
	const length = bitLength(cell);
	/** @type {f64} */
	const sign = isNegative(cell) ? -1 : 1;
	if (length > 1024) return sign * Infinity;
	if (length <= 53) {
		const high = count > 1 ? limbAt(cell, 1) : BigInt(0);
		const integer = (high << BigInt(32)) | limbAt(cell, 0);
		return sign * Number(integer);
	}
	// The highest 54 bits, the last one for rounding, then whether any is below.
	const shift = length - 54;
	const place = shift >> 5;
	const within = shift & 31;
	let bits = BigInt(0);
	for (let i = 2; i >= 0; i--) {
		if (place + i >= count) continue;
		const limb = limbAt(cell, place + i);
		const by = i * 32 - within;
		bits |= by < 0 ? limb >> BigInt(-by) : limb << BigInt(by);
	}
	bits &= (BigInt(1) << BigInt(54)) - BigInt(1);
	let isAbove =
		(limbAt(cell, place) & ((BigInt(1) << BigInt(within)) - BigInt(1))) !==
		BigInt(0);
	for (let i = 0; i < place && !isAbove; i++) {
		isAbove = load32(cell + LIMBS + i * 4) !== 0;
	}
	const isUp =
		(bits & BigInt(1)) !== BigInt(0) &&
		(isAbove || (bits & BigInt(2)) !== BigInt(0));
	bits = (bits >> BigInt(1)) + BigInt(isUp ? 1 : 0);
	// Rounding up may carry into the exponent, past the last one an infinity.
	return (
		sign *
		f64FromBits(
			(BigInt(length + 1022) << BigInt(52)) + (bits - BigInt(4503599627370496))
		)
	);
}

/**
 * @param {i32} first a big integer
 * @param {i32} second another
 * @returns {i32} below, at or above `0` as the first is less, the same or more, without their signs
 */
function compareMagnitudes(first, second) {
	const count = countOf(first);
	if (count !== countOf(second)) return count - countOf(second);
	for (let i = count - 1; i >= 0; i--) {
		const left = limbAt(first, i);
		const right = limbAt(second, i);
		if (left !== right) return left < right ? -1 : 1;
	}
	return 0;
}

/**
 * @param {i32} first a big integer
 * @param {i32} second another
 * @param {boolean} negative the sum's sign
 * @returns {i64} the sum of both without their signs
 */
function addMagnitudes(first, second, negative) {
	const longer = countOf(first) < countOf(second) ? second : first;
	const shorter = longer === first ? second : first;
	const count = countOf(longer);
	const shorterCount = countOf(shorter);
	const sum = newLimbs(count + 1);
	let carry = BigInt(0);
	for (let i = 0; i < count; i++) {
		carry += limbAt(longer, i);
		if (i < shorterCount) carry += limbAt(shorter, i);
		setLimb(sum, i, carry);
		carry >>= BigInt(32);
	}
	setLimb(sum, count, carry);
	return finish(sum, negative);
}

/**
 * @param {i32} first a big integer
 * @param {i32} second another, no greater without its sign
 * @param {boolean} negative the difference's sign
 * @returns {i64} the difference of both without their signs
 */
function subtractMagnitudes(first, second, negative) {
	const count = countOf(first);
	const secondCount = countOf(second);
	const difference = newLimbs(count);
	let borrow = BigInt(0);
	for (let i = 0; i < count; i++) {
		borrow += limbAt(first, i);
		if (i < secondCount) borrow -= limbAt(second, i);
		setLimb(difference, i, borrow);
		borrow >>= BigInt(32);
	}
	return finish(difference, negative);
}

/**
 * @param {i32} first a big integer
 * @param {i32} second another
 * @param {boolean} isDifference whether the second is taken off
 * @returns {i64} their sum, or their difference
 */
function addSigned(first, second, isDifference) {
	const negative = isNegative(first);
	if (negative === (isNegative(second) !== isDifference)) {
		return addMagnitudes(first, second, negative);
	}
	return compareMagnitudes(first, second) < 0
		? subtractMagnitudes(second, first, !negative)
		: subtractMagnitudes(first, second, negative);
}

/**
 * @param {i32} first a big integer
 * @param {i32} second another
 * @returns {i64} their product
 */
function multiply(first, second) {
	const firstCount = countOf(first);
	const secondCount = countOf(second);
	const product = newLimbs(firstCount + secondCount);
	for (let i = 0; i < firstCount; i++) {
		const factor = limbAt(first, i);
		if (factor === BigInt(0)) continue;
		let carry = BigInt(0);
		for (let j = 0; j < secondCount; j++) {
			// At most 2^64 - 1: it wraps, and its halves are read without a sign.
			carry += factor * limbAt(second, j) + limbAt(product, i + j);
			setLimb(product, i + j, carry);
			carry = upperHalf(carry);
		}
		setLimb(product, i + secondCount, carry);
	}
	return finish(product, isNegative(first) !== isNegative(second));
}

/**
 * @param {i64} word a word read without a sign
 * @param {i64} divisor another
 * @returns {i64} their quotient
 */
function divideWords(word, divisor) {
	return BigInt.asIntN(
		64,
		BigInt.asUintN(64, word) / BigInt.asUintN(64, divisor)
	);
}

/**
 * Divides limbs in place by one limb.
 * @param {i32} cell the limbs
 * @param {i32} count how many
 * @param {i64} divisor the limb, not zero
 * @returns {i64} the remainder
 */
function divideInPlace(cell, count, divisor) {
	let rest = BigInt(0);
	for (let i = count - 1; i >= 0; i--) {
		const word = (rest << BigInt(32)) | limbAt(cell, i);
		const quotient = divideWords(word, divisor);
		setLimb(cell, i, quotient);
		rest = word - quotient * divisor;
	}
	return rest;
}

/**
 * @param {i32} from a big integer
 * @param {i32} shift how many bits to shift it left, below 32
 * @returns {i32} its limbs shifted, one more than it has
 */
function shiftedLimbs(from, shift) {
	const count = countOf(from);
	const to = newLimbs(count + 1);
	let carry = BigInt(0);
	for (let i = 0; i < count; i++) {
		carry |= limbAt(from, i) << BigInt(shift);
		setLimb(to, i, carry);
		carry = upperHalf(carry);
	}
	setLimb(to, count, carry);
	return to;
}

/**
 * Knuth's algorithm D.
 * @param {i32} first a big integer
 * @param {i32} second another, not zero
 * @param {boolean} isRemainder whether the remainder is asked for
 * @returns {i64} the quotient, cut to an integer, or the remainder, with the sign of the first
 */
function divide(first, second, isRemainder) {
	const negative = isNegative(first) !== isNegative(second);
	const count = countOf(second);
	const extra = countOf(first) - count;
	if (compareMagnitudes(first, second) < 0) {
		return isRemainder ? pack(TAG_BIGINT, first) : bigIntOfInt(0);
	}
	if (count === 1) {
		const quotient = shiftedLimbs(first, 0);
		const rest = divideInPlace(quotient, countOf(quotient), limbAt(second, 0));
		if (!isRemainder) return finish(quotient, negative);
		const remainder = newLimbs(1);
		setLimb(remainder, 0, rest);
		return finish(remainder, isNegative(first));
	}
	// Shifted so that the divisor's highest bit is set.
	const shift = Math.clz32(load32(second + LIMBS + (count - 1) * 4));
	const divisor = shiftedLimbs(second, shift);
	const rest = shiftedLimbs(first, shift);
	const quotient = newLimbs(extra + 1);
	const highest = limbAt(divisor, count - 1);
	const next = limbAt(divisor, count - 2);
	for (let i = extra; i >= 0; i--) {
		const word =
			(limbAt(rest, i + count) << BigInt(32)) | limbAt(rest, i + count - 1);
		let guess = divideWords(word, highest);
		let left = word - guess * highest;
		// Too high by two at most.
		while (
			left <= BigInt(LIMB_MASK) &&
			left >= BigInt(0) &&
			(guess > BigInt(LIMB_MASK) ||
				isMore(
					guess * next,
					(left << BigInt(32)) | limbAt(rest, i + count - 2)
				))
		) {
			guess -= BigInt(1);
			left += highest;
		}
		let borrow = BigInt(0);
		let carry = BigInt(0);
		for (let j = 0; j < count; j++) {
			carry += guess * limbAt(divisor, j);
			borrow += limbAt(rest, i + j) - (carry & BigInt(LIMB_MASK));
			setLimb(rest, i + j, borrow);
			borrow >>= BigInt(32);
			carry = upperHalf(carry);
		}
		borrow += limbAt(rest, i + count) - carry;
		setLimb(rest, i + count, borrow);
		if (borrow < BigInt(0)) {
			guess -= BigInt(1);
			carry = BigInt(0);
			for (let j = 0; j < count; j++) {
				carry += limbAt(rest, i + j) + limbAt(divisor, j);
				setLimb(rest, i + j, carry);
				carry >>= BigInt(32);
			}
			setLimb(rest, i + count, limbAt(rest, i + count) + carry);
		}
		setLimb(quotient, i, guess);
	}
	if (!isRemainder) return finish(quotient, negative);
	for (let i = 0; i < count; i++) {
		const word = (limbAt(rest, i + 1) << BigInt(32)) | limbAt(rest, i);
		setLimb(
			rest,
			i,
			shift === 0 ? word : (word >> BigInt(shift)) & BigInt(LIMB_MASK)
		);
	}
	for (let i = count; i < countOf(rest); i++) setLimb(rest, i, BigInt(0));
	return finish(rest, isNegative(first));
}

/**
 * @param {i64} first a word read without a sign
 * @param {i64} second another
 * @returns {boolean} whether the first is more
 */
function isMore(first, second) {
	return BigInt.asUintN(64, first) > BigInt.asUintN(64, second);
}

/**
 * @param {i32} base a big integer
 * @param {i32} exponent another
 * @returns {i64} the power
 */
function raise(base, exponent) {
	if (isNegative(exponent)) {
		fail(FAIL_NEGATIVE_EXPONENT, undefinedValue(), undefinedValue());
	}
	const count = countOf(exponent);
	if (count === 0) return bigIntOfInt(1);
	const low = load32(exponent + LIMBS);
	if (countOf(base) === 0) return pack(TAG_BIGINT, base);
	if (countOf(base) === 1 && load32(base + LIMBS) === 1) {
		return bigIntOfInt(isNegative(base) && (low & 1) !== 0 ? -1 : 1);
	}
	if (count > 1 || low < 0 || low > MOST_LIMBS * 32) {
		fail(FAIL_TOO_BIG, undefinedValue(), undefinedValue());
	}
	if (countOf(base) === 1 && load32(base + LIMBS) === 2) {
		const power = newLimbs((low >> 5) + 1);
		store32(power + LIMBS + (low >> 5) * 4, 1 << (low & 31));
		return finish(power, isNegative(base) && (low & 1) !== 0);
	}
	let left = low;
	let square = base;
	let result = 0;
	for (;;) {
		if ((left & 1) !== 0) {
			result = result === 0 ? square : low32(multiply(result, square));
		}
		left >>= 1;
		if (left === 0) return pack(TAG_BIGINT, result);
		square = low32(multiply(square, square));
	}
}

/**
 * A bitwise operator, on the integers as endless words of two's complement.
 * @param {i32} operator `AND`, `OR` or `XOR`
 * @param {i32} first a big integer
 * @param {i32} second another
 * @returns {i64} the result
 */
function combine(operator, first, second) {
	const firstCount = countOf(first);
	const secondCount = countOf(second);
	const count = (firstCount > secondCount ? firstCount : secondCount) + 1;
	const result = newLimbs(count);
	const firstMask = isNegative(first) ? BigInt(LIMB_MASK) : BigInt(0);
	const secondMask = isNegative(second) ? BigInt(LIMB_MASK) : BigInt(0);
	// `-x` is `~x + 1`: each carry starts as that one.
	let firstCarry = firstMask & BigInt(1);
	let secondCarry = secondMask & BigInt(1);
	const mask = combineWords(operator, firstMask, secondMask);
	let carry = mask & BigInt(1);
	for (let i = 0; i < count; i++) {
		firstCarry += (i < firstCount ? limbAt(first, i) : BigInt(0)) ^ firstMask;
		secondCarry +=
			(i < secondCount ? limbAt(second, i) : BigInt(0)) ^ secondMask;
		const word = combineWords(operator, firstCarry, secondCarry);
		carry += (word & BigInt(LIMB_MASK)) ^ mask;
		setLimb(result, i, carry);
		firstCarry >>= BigInt(32);
		secondCarry >>= BigInt(32);
		carry >>= BigInt(32);
	}
	return finish(result, mask !== BigInt(0));
}

/**
 * @param {i32} operator `AND`, `OR` or `XOR`
 * @param {i64} first a word
 * @param {i64} second another
 * @returns {i64} the operator's result
 */
function combineWords(operator, first, second) {
	if (operator === AND) return first & second;
	return operator === OR ? first | second : first ^ second;
}

/**
 * @param {i32} cell a big integer
 * @param {i32} by another, how many bits
 * @param {boolean} isLeft which way
 * @returns {i64} it shifted, down to the next integer
 */
function shift(cell, by, isLeft) {
	const count = countOf(cell);
	if (countOf(by) === 0 || count === 0) return pack(TAG_BIGINT, cell);
	const bits = load32(by + LIMBS);
	const isFar = countOf(by) > 1 || bits < 0 || bits > MOST_LIMBS * 32;
	if (isLeft !== isNegative(by)) {
		if (isFar) fail(FAIL_TOO_BIG, undefinedValue(), undefinedValue());
		return shiftUp(cell, bits);
	}
	return isFar ? bigIntOfInt(isNegative(cell) ? -1 : 0) : shiftDown(cell, bits);
}

/**
 * @param {i32} cell a big integer
 * @param {i32} bits how many bits
 * @returns {i64} it times two to that power
 */
function shiftUp(cell, bits) {
	const count = countOf(cell);
	const skipped = bits >> 5;
	const within = BigInt(bits & 31);
	const result = newLimbs(count + skipped + 1);
	let carry = BigInt(0);
	for (let i = 0; i < count; i++) {
		carry |= limbAt(cell, i) << within;
		setLimb(result, i + skipped, carry);
		carry = upperHalf(carry);
	}
	setLimb(result, count + skipped, carry);
	return finish(result, isNegative(cell));
}

/**
 * @param {i32} cell a big integer
 * @param {i32} bits how many bits
 * @returns {i64} it divided by two to that power, down to the next integer
 */
function shiftDown(cell, bits) {
	const count = countOf(cell);
	const skipped = bits >> 5;
	const within = BigInt(bits & 31);
	const negative = isNegative(cell);
	if (skipped >= count) return bigIntOfInt(negative ? -1 : 0);
	const result = newLimbs(count - skipped + 1);
	let isInexact =
		(limbAt(cell, skipped) & ((BigInt(1) << within) - BigInt(1))) !== BigInt(0);
	for (let i = 0; i < skipped && !isInexact; i++) {
		isInexact = load32(cell + LIMBS + i * 4) !== 0;
	}
	let carry = BigInt(negative && isInexact ? 1 : 0);
	for (let i = skipped; i < count; i++) {
		const above = i + 1 < count ? limbAt(cell, i + 1) : BigInt(0);
		const word = ((above << BigInt(32)) | limbAt(cell, i)) >> within;
		carry += word & BigInt(LIMB_MASK);
		setLimb(result, i - skipped, carry);
		carry >>= BigInt(32);
	}
	setLimb(result, count - skipped, carry);
	return finish(result, negative);
}

/**
 * An arithmetic operator on two big integers.
 * @param {i32} operator which one, as `operators.js` numbers them
 * @param {i64} left a big integer
 * @param {i64} right another
 * @returns {i64} the result
 */
function bigIntArithmetic(operator, left, right) {
	const first = low32(left);
	const second = low32(right);
	if (operator === ADD) return addSigned(first, second, false);
	if (operator === SUBTRACT) return addSigned(first, second, true);
	if (operator === MULTIPLY) return multiply(first, second);
	if (operator === DIVIDE || operator === REMAINDER) {
		if (countOf(second) === 0) {
			fail(FAIL_DIVISION_BY_ZERO, undefinedValue(), undefinedValue());
		}
		return divide(first, second, operator === REMAINDER);
	}
	if (operator === POWER) return raise(first, second);
	if (operator === AND || operator === OR || operator === XOR) {
		return combine(operator, first, second);
	}
	if (operator === SHIFT_LEFT) return shift(first, second, true);
	if (operator === SHIFT_RIGHT) return shift(first, second, false);
	fail(FAIL_UNSIGNED_SHIFT, undefinedValue(), undefinedValue());
	return left;
}

/**
 * `-`, `~`, `++` and `--` of a big integer.
 * @param {i32} operator `1` to negate, `2` for `~`, `3` for `++`, `4` for `--`
 * @param {i64} value a big integer
 * @returns {i64} the result
 */
function bigIntUnary(operator, value) {
	const cell = low32(value);
	if (operator === 1) return negated(cell);
	const one = low32(bigIntOfInt(1));
	if (operator === 3) return addSigned(cell, one, false);
	if (operator === 4) return addSigned(cell, one, true);
	// `~x` is `-x - 1`.
	return addSigned(low32(negated(cell)), one, true);
}

/**
 * @param {i32} cell a big integer
 * @returns {i64} it with the other sign
 */
function negated(cell) {
	const count = countOf(cell);
	const copy = newLimbs(count);
	copyBytes(copy + LIMBS, cell + LIMBS, count * 4);
	return finish(copy, !isNegative(cell));
}

/**
 * @param {i64} value a big integer
 * @returns {boolean} whether it is not zero
 */
function isBigIntTrue(value) {
	return countOf(low32(value)) !== 0;
}

/**
 * @param {i64} left a big integer, a number or a string
 * @param {i64} right another, one of them a big integer
 * @returns {i32} below, at or above `0` as the first is less, equal or greater; `2` when neither
 */
function compareBigInt(left, right) {
	if (!isBigInt(left)) {
		const order = compareBigInt(right, left);
		return order === 2 ? 2 : -order;
	}
	if (isNumber(right)) return compareWithNumber(low32(left), numberOf(right));
	const other = isString(right) ? bigIntOfText(right) : right;
	if (!isBigInt(other)) return 2;
	const first = low32(left);
	const second = low32(other);
	const negative = isNegative(first);
	if (negative !== isNegative(second)) return negative ? -1 : 1;
	const order = compareMagnitudes(first, second);
	const sign = order < 0 ? -1 : order > 0 ? 1 : 0;
	return negative ? -sign : sign;
}

/**
 * @param {i32} cell a big integer
 * @param {f64} number a number
 * @returns {i32} `-1`, `0` or `1` as the integer is less, equal or greater; `2` for `NaN`
 */
function compareWithNumber(cell, number) {
	if (number !== number) return 2;
	if (number === Infinity) return -1;
	if (number === -Infinity) return 1;
	const whole = Math.floor(number);
	const order = compareBigInt(pack(TAG_BIGINT, cell), bigIntOfNumber(whole));
	return order === 0 && whole < number ? -1 : order;
}

/**
 * `BigInt.asUintN`, or `BigInt.asIntN`.
 * @param {i64} value a big integer
 * @param {f64} bits how many bits, an integer
 * @param {boolean} isSigned whether the highest one is a sign
 * @returns {i64} the integer those lowest bits are
 */
function wrapBigInt(value, bits, isSigned) {
	const cell = low32(value);
	const count = countOf(cell);
	const negative = isNegative(cell);
	if (bits === 0 || count === 0) return bigIntOfInt(0);
	if (bits > count * 32 && (!negative || isSigned)) return value;
	if (bits > MOST_LIMBS * 32) {
		fail(FAIL_TOO_BIG, undefinedValue(), undefinedValue());
	}
	const width = bits | 0;
	const kept = (width + 31) >> 5;
	const result = newLimbs(kept);
	const mask = BigInt(negative ? LIMB_MASK : 0);
	let carry = mask & BigInt(1);
	for (let i = 0; i < kept; i++) {
		carry += (i < count ? limbAt(cell, i) : BigInt(0)) ^ mask;
		setLimb(result, i, carry);
		carry >>= BigInt(32);
	}
	const last = kept - 1;
	const unused = (32 - (width & 31)) & 31;
	const top = load32(result + LIMBS + last * 4) << unused;
	store32(result + LIMBS + last * 4, (top >>> unused) | 0);
	if (!isSigned || top >= 0) return finish(result, false);
	// Its sign bit is set: what it lacks to two to the power of its width.
	carry = BigInt(1);
	for (let i = 0; i < kept; i++) {
		carry += limbAt(result, i) ^ BigInt(LIMB_MASK);
		setLimb(result, i, carry);
		carry >>= BigInt(32);
	}
	const rest = load32(result + LIMBS + last * 4) << unused;
	store32(result + LIMBS + last * 4, (rest >>> unused) | 0);
	return finish(result, true);
}

/**
 * @param {i64} value a big integer
 * @param {i32} radix a radix from 2 to 36
 * @returns {i64} it as a string
 */
function bigIntText(value, radix) {
	const cell = low32(value);
	const count = countOf(cell);
	// As many digits as one division by a limb gives.
	let digits = 1;
	/** @type {f64} */
	let chunk = radix;
	while (chunk * radix < 2147483648) {
		chunk *= radix;
		digits++;
	}
	let bits = 5;
	while (1 << bits > radix) bits--;
	const room = Math.floor((count * 32) / bits) + digits + 2;
	const units = stringNew(room | 0, 1);
	const work = shiftedLimbs(cell, 0);
	let left = count;
	let at = room | 0;
	while (left > 0) {
		let rest = low32(divideInPlace(work, left, BigInt(chunk | 0)));
		while (left > 0 && load32(work + LIMBS + (left - 1) * 4) === 0) left--;
		const isLast = left === 0;
		for (let i = 0; i < digits; i++) {
			if (isLast && rest === 0) break;
			const digit = rest % radix;
			rest = (rest / radix) | 0;
			stringSetUnit(units, --at, digit < 10 ? digit + 48 : digit + 87);
		}
	}
	if (count === 0) stringSetUnit(units, --at, 48);
	if (isNegative(cell)) stringSetUnit(units, --at, 45);
	const text = stringSlice(units, at, room | 0);
	stringRelease(units);
	return fromText(text);
}

/**
 * `StringToBigInt`, and a literal without its `n`.
 * @param {i64} value a string
 * @returns {i64} the integer it writes, `undefined` when it writes none
 */
function bigIntOfText(value) {
	const trimmed = stringTrim(textOf(value), true, true);
	const length = stringLength(trimmed);
	let at = 0;
	let radix = 10;
	let negative = false;
	if (length > 0) {
		const first = stringCharCodeAt(trimmed, 0);
		if (first === 45 || first === 43) {
			negative = first === 45;
			at = 1;
		} else if (first === 48 && length > 1) {
			const prefix = stringCharCodeAt(trimmed, 1) | 32;
			radix = prefix === 120 ? 16 : prefix === 111 ? 8 : prefix === 98 ? 2 : 10;
			if (radix !== 10) at = 2;
		}
	}
	const result =
		at === length && at > 0
			? undefinedValue()
			: readDigits(trimmed, at, length, radix, negative);
	stringRelease(trimmed);
	return result;
}

/**
 * @param {i32} text a string of `strings.js`
 * @param {i32} from where its digits start
 * @param {i32} length where they end
 * @param {i32} radix their radix
 * @param {boolean} negative the integer's sign
 * @returns {i64} the integer, `undefined` when a unit is no digit
 */
function readDigits(text, from, length, radix, negative) {
	const bits = radix === 8 ? 3 : radix === 2 ? 1 : 4;
	const room = Math.ceil(((length - from) * bits) / 32) + 1;
	if (room > MOST_LIMBS) {
		fail(FAIL_TOO_BIG, undefinedValue(), undefinedValue());
	}
	const cell = newLimbs(room | 0);
	let count = 0;
	let at = from;
	while (at < length) {
		// Seven digits at a time, which fit in 28 bits whatever the radix.
		let part = 0;
		let scale = 1;
		const end = at + 7 < length ? at + 7 : length;
		for (; at < end; at++) {
			const digit = digitOf(stringCharCodeAt(text, at));
			if (digit >= radix) return undefinedValue();
			part = part * radix + digit;
			scale *= radix;
		}
		let carry = BigInt(part);
		for (let i = 0; i < count; i++) {
			carry += limbAt(cell, i) * BigInt(scale);
			setLimb(cell, i, carry);
			carry = upperHalf(carry);
		}
		if (carry !== BigInt(0)) setLimb(cell, count++, carry);
	}
	return finish(cell, negative);
}

/**
 * @param {i32} unit a code unit
 * @returns {i32} the digit it is, `99` for none
 */
function digitOf(unit) {
	if (unit >= 48 && unit <= 57) return unit - 48;
	const letter = unit | 32;
	return letter >= 97 && letter <= 122 ? letter - 87 : 99;
}

module.exports = {
	bigIntArithmetic,
	bigIntOfInt,
	bigIntOfNumber,
	bigIntOfText,
	bigIntOfWord,
	bigIntText,
	bigIntUnary,
	compareBigInt,
	isBigIntTrue,
	numberOfBigInt,
	wordOfBigInt,
	wrapBigInt
};
