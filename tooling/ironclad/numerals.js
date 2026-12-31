/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Numbers as text for compiled programs, written in ironclad's subset over
 * linear memory: `String(n)`, `toFixed` and `toPrecision`, digit for digit
 * as V8 writes them, and `parseInt`. A double's digits come from exact
 * arithmetic on big integers, as V8's fallback, double-conversion's bignum
 * dtoa, computes them. Strings are `i32` pointers, as in `strings.js`.
 */

/** @import { f64, i32, i64 } from "./ironclad.d.ts" */

const { f64Bits, f64FromBits, trap } = require("./memory");
const {
	stringCharCodeAt,
	stringLength,
	stringNew,
	stringSetUnit
} = require("./strings");

/**
 * @param {i32} value an integer above `-2^31`
 * @returns {i32} it in decimal, a new string
 */
function stringFromWord(value) {
	const negative = value < 0;
	const magnitude = negative ? -value : value;
	const first = negative ? 1 : 0;
	let count = first;
	let rest = magnitude;
	do {
		count++;
		rest = (rest / 10) | 0;
	} while (rest !== 0);
	const text = stringNew(count, 1);
	if (negative) stringSetUnit(text, 0, 45);
	rest = magnitude;
	for (let at = count - 1; at >= first; at--) {
		const next = (rest / 10) | 0;
		stringSetUnit(text, at, 48 + rest - next * 10);
		rest = next;
	}
	return text;
}

/**
 * @param {f64} value an integer
 * @param {i32} radix from 2 to 36, any other stopping the program as JavaScript throws
 * @returns {i32} it in that radix, a new string, as `toString(radix)` gives; a fraction stops the program
 */
function stringInRadix(value, radix) {
	const negative = value < 0;
	const magnitude = negative ? -value : value;
	if (
		radix < 2 ||
		radix > 36 ||
		magnitude > 9007199254740991 ||
		Math.floor(magnitude) !== magnitude
	) {
		trap();
	}
	let count = negative ? 1 : 0;
	let rest = magnitude;
	do {
		count++;
		rest = Math.floor(rest / radix);
	} while (rest !== 0);
	const text = stringNew(count, 1);
	if (negative) stringSetUnit(text, 0, 45);
	rest = magnitude;
	const first = negative ? 1 : 0;
	for (let at = count - 1; at >= first; at--) {
		const next = Math.floor(rest / radix);
		const digit = (rest - next * radix) | 0;
		stringSetUnit(text, at, digit + (digit < 10 ? 48 : 87));
		rest = next;
	}
	return text;
}

/**
 * @param {i64} value an integer
 * @returns {i32} it in decimal, a new string
 */
function stringFromInteger(value) {
	if (value > BigInt(-2147483648) && value < BigInt(2147483648)) {
		return stringFromWord(Number(value) | 0);
	}
	const negative = value < BigInt(0);
	// Counted on the negative side, where the smallest `i64` still fits.
	const magnitude = negative ? value : -value;
	let count = negative ? 1 : 0;
	let rest = magnitude;
	do {
		count++;
		rest /= BigInt(10);
	} while (rest !== BigInt(0));
	const text = stringNew(count, 1);
	if (negative) stringSetUnit(text, 0, 45);
	rest = magnitude;
	for (let at = count - 1; at >= (negative ? 1 : 0); at--) {
		stringSetUnit(text, at, 48 - (Number(rest % BigInt(10)) | 0));
		rest /= BigInt(10);
	}
	return text;
}

/**
 * @param {i32} code a code unit
 * @returns {boolean} whether `parseInt` skips it before the digits: JavaScript's white space and line terminators
 */
function isSpace(code) {
	return (
		(code >= 9 && code <= 13) ||
		code === 32 ||
		code === 160 ||
		code === 5760 ||
		(code >= 8192 && code <= 8202) ||
		code === 8232 ||
		code === 8233 ||
		code === 8239 ||
		code === 8287 ||
		code === 12288 ||
		code === 65279
	);
}

/**
 * @param {i32} code a code unit
 * @returns {i32} the digit it is in any radix up to 36, `99` for none
 */
function digitOf(code) {
	if (code >= 48 && code <= 57) return code - 48;
	const lower = code | 32;
	if (lower >= 97 && lower <= 122) return lower - 87;
	return 99;
}

/**
 * An integer in a power-of-two radix, rounded as V8 rounds one past 2^53: the
 * bits dropped decide, a tie going to the even significand.
 * @param {i32} text a string
 * @param {i32} at where its digits start, past leading zeros
 * @param {i32} end where the text ends
 * @param {i32} shift how many bits a digit holds
 * @param {MutablyBorrowed<Int32Array>} read where the digits end, set
 * @returns {f64} the integer
 */
function powerOfTwoInteger(text, at, end, shift, read) {
	const radix = 1 << shift;
	let number = BigInt(0);
	let exponent = 0;
	let next = at;
	while (next < end) {
		const digit = digitOf(stringCharCodeAt(text, next));
		if (digit >= radix) break;
		number = number * BigInt(radix) + BigInt(digit);
		next++;
		const overflow = number >> BigInt(53);
		if (overflow === BigInt(0)) continue;
		let dropped = 1;
		for (let rest = overflow; rest > BigInt(1); rest >>= BigInt(1)) dropped++;
		const mask = (BigInt(1) << BigInt(dropped)) - BigInt(1);
		const bits = number & mask;
		number >>= BigInt(dropped);
		exponent = dropped;
		let zeroTail = true;
		while (next < end && digitOf(stringCharCodeAt(text, next)) < radix) {
			if (stringCharCodeAt(text, next) !== 48) zeroTail = false;
			exponent += shift;
			next++;
		}
		const middle = BigInt(1) << BigInt(dropped - 1);
		if (
			bits > middle ||
			(bits === middle && ((number & BigInt(1)) === BigInt(1) || !zeroTail))
		) {
			number++;
		}
		if ((number & BigInt(9007199254740992)) !== BigInt(0)) {
			exponent++;
			number >>= BigInt(1);
		}
		break;
	}
	read[END] = next;
	/** @type {f64} */
	let value = Number(number);
	for (let i = 0; i < exponent; i++) value *= 2;
	return value;
}

/**
 * @param {i32} radix a radix from 2 to 36
 * @returns {i32} how many bits a digit holds when it is a power of two, else `0`
 */
function bitsOf(radix) {
	if ((radix & (radix - 1)) !== 0) return 0;
	let bits = 0;
	while (1 << bits < radix) bits++;
	return bits;
}

/**
 * `parseInt(text, radix)`: white space, a sign, a `0x` prefix where the radix
 * allows one, then the digits up to the first that is not one, read as V8
 * reads them: decimal digits exactly, a power-of-two radix's rounded to even,
 * any other's 32 bits at a time in doubles.
 * @param {i32} text a string
 * @param {i32} radix the radix, `0` when left out
 * @returns {f64} the integer, `NaN` without a digit
 */
function parseInteger(text, radix) {
	const length = stringLength(text);
	let at = 0;
	while (at < length && isSpace(stringCharCodeAt(text, at))) at++;
	/** @type {f64} */
	let sign = 1;
	if (at < length && stringCharCodeAt(text, at) === 45) {
		sign = -1;
		at++;
	} else if (at < length && stringCharCodeAt(text, at) === 43) {
		at++;
	}
	let base = radix === 0 ? 10 : radix;
	if (base < 2 || base > 36) return NaN;
	if (
		(radix === 0 || radix === 16) &&
		at + 1 < length &&
		stringCharCodeAt(text, at) === 48 &&
		(stringCharCodeAt(text, at + 1) | 32) === 120
	) {
		at += 2;
		base = 16;
		if (at === length) return NaN;
	}
	let zeros = false;
	while (at < length && stringCharCodeAt(text, at) === 48) {
		zeros = true;
		at++;
	}
	if (at === length || digitOf(stringCharCodeAt(text, at)) >= base) {
		if (!zeros) return NaN;
		// Only zeros: a zero of the sign read.
		return sign < 0 ? -0 : 0;
	}
	const shift = bitsOf(base);
	if (shift !== 0) {
		/**
		 * @type {Mutable<Int32Array>}
		 */
		const read = new Int32Array(4);
		return sign * powerOfTwoInteger(text, at, length, shift, read);
	}
	if (base === 10) {
		// Decimal digits are read exactly, as V8 reads them with `strtod`.
		/**
		 * @type {Mutable<Int32Array>}
		 */
		const significant = new Int32Array(MOST_PARSED_DIGITS);
		let count = 0;
		let exponent = 0;
		while (at < length && digitOf(stringCharCodeAt(text, at)) < 10) {
			const digit = digitOf(stringCharCodeAt(text, at));
			if (count < MOST_PARSED_DIGITS) {
				significant[count++] = digit;
			} else {
				exponent++;
				if (digit !== 0) significant[MOST_PARSED_DIGITS - 1] = 1;
			}
			at++;
		}
		while (count > 0 && significant[count - 1] === 0) {
			count--;
			exponent++;
		}
		return sign * strtod(significant, count, exponent);
	}
	// Each part as long as its multiplier keeps within 32 bits, as V8 reads them.
	/** @type {f64} */
	let value = 0;
	let done = false;
	while (!done) {
		/** @type {f64} */
		let part = 0;
		/** @type {f64} */
		let multiplier = 1;
		for (;;) {
			const digit = at < length ? digitOf(stringCharCodeAt(text, at)) : 99;
			if (digit >= base) {
				done = true;
				break;
			}
			const next = multiplier * Number(base);
			if (next > 119304647) break;
			part = part * Number(base) + Number(digit);
			multiplier = next;
			at++;
		}
		value = value * multiplier + part;
	}
	return sign * value;
}

// A big integer: little-endian limbs of 15 bits, products of two fitting an
// `i32`; 84 of them hold the 1,260 bits the largest scaled double needs.
const LIMB_BITS = 15;
const LIMB_MASK = 32767;
const LIMBS = 84;
// The most digits a conversion writes: `toFixed(100)` of a number below 1e21.
const MOST_DIGITS = 128;

/**
 * @param {MutablyBorrowed<Int32Array>} big a big integer
 * @param {i32} value what it becomes, below 2^30
 * @returns {void}
 */
function bigSet(big, value) {
	for (let i = 0; i < big.length; i++) big[i] = 0;
	big[0] = value & LIMB_MASK;
	big[1] = value >> LIMB_BITS;
}

/**
 * @param {MutablyBorrowed<Int32Array>} big a big integer
 * @param {i64} value what it becomes, below 2^60
 * @returns {void}
 */
function bigSetWide(big, value) {
	for (let i = 0; i < big.length; i++) big[i] = 0;
	let rest = value;
	for (let i = 0; i < 4; i++) {
		big[i] = Number(rest & BigInt(32767)) | 0;
		rest >>= BigInt(15);
	}
}

/**
 * @param {MutablyBorrowed<Int32Array>} big a big integer
 * @param {i32} factor what to multiply it by, at most 32767
 * @returns {void}
 */
function bigMultiply(big, factor) {
	// Past the last limb set, only the carry has anything to add.
	let used = big.length;
	while (used > 0 && big[used - 1] === 0) used--;
	let carry = 0;
	for (let i = 0; i < big.length && (i < used || carry !== 0); i++) {
		const product = big[i] * factor + carry;
		big[i] = product & LIMB_MASK;
		carry = product >> LIMB_BITS;
	}
}

/**
 * @param {MutablyBorrowed<Int32Array>} big a big integer
 * @param {i32} value what to add, below 2^15
 * @returns {void}
 */
function bigAdd(big, value) {
	let carry = value;
	for (let i = 0; i < big.length && carry !== 0; i++) {
		const sum = big[i] + carry;
		big[i] = sum & LIMB_MASK;
		carry = sum >> LIMB_BITS;
	}
}

/**
 * @param {MutablyBorrowed<Int32Array>} big a big integer
 * @param {i32} power what power of ten to multiply it by
 * @returns {void}
 */
function bigMultiplyPow10(big, power) {
	let left = power;
	while (left >= 4) {
		bigMultiply(big, 10000);
		left -= 4;
	}
	while (left > 0) {
		bigMultiply(big, 10);
		left--;
	}
}

/**
 * @param {MutablyBorrowed<Int32Array>} big a big integer
 * @param {i32} bits how far to shift it left
 * @returns {void}
 */
function bigShift(big, bits) {
	const limbs = (bits / LIMB_BITS) | 0;
	const rest = bits - limbs * LIMB_BITS;
	for (let i = big.length - 1; i >= 0; i--) {
		const from = i - limbs;
		const high = from >= 0 ? big[from] << rest : 0;
		const low = from > 0 && rest > 0 ? big[from - 1] >> (LIMB_BITS - rest) : 0;
		big[i] = (high | low) & LIMB_MASK;
	}
}

/**
 * @param {Borrowed<Int32Array>} first a big integer
 * @param {Borrowed<Int32Array>} second another
 * @returns {i32} `-1`, `0` or `1` as the first is less, equal or greater
 */
function bigCompare(first, second) {
	for (let i = first.length - 1; i >= 0; i--) {
		if (first[i] !== second[i]) return first[i] < second[i] ? -1 : 1;
	}
	return 0;
}

/**
 * @param {Borrowed<Int32Array>} first a big integer
 * @param {Borrowed<Int32Array>} second another
 * @param {Borrowed<Int32Array>} third a third
 * @returns {i32} `-1`, `0` or `1` as the first two's sum is less, equal or greater than the third
 */
function bigPlusCompare(first, second, third) {
	// Limb by limb from the top, carrying what the limbs below may add.
	let borrow = 0;
	for (let i = first.length - 1; i >= 0; i--) {
		borrow = borrow * 32768 + first[i] + second[i] - third[i];
		if (borrow > 1) return 1;
		if (borrow < -1) return -1;
	}
	// What the limbs below could add is less than one of this limb.
	return borrow;
}

/**
 * Divides a big integer below ten times another by it, keeping the remainder.
 * @param {MutablyBorrowed<Int32Array>} numerator the dividend, then the remainder
 * @param {Borrowed<Int32Array>} denominator the divisor
 * @returns {i32} the quotient, a digit
 */
function bigDigit(numerator, denominator) {
	let digit = 0;
	while (bigCompare(numerator, denominator) >= 0) {
		let borrow = 0;
		for (let i = 0; i < numerator.length; i++) {
			const difference = numerator[i] - denominator[i] - borrow;
			borrow = difference < 0 ? 1 : 0;
			numerator[i] = difference & LIMB_MASK;
		}
		digit++;
	}
	return digit;
}

// What scaling a double leaves beside its big integers: the decimal point's
// place, and whether its significand is even, which makes ties read back.
const POINT = 0;
const EVEN = 1;

/**
 * A double as `numerator / denominator`, scaled by a power of ten so that the
 * quotient is in `[1, 10)`, with the distances to the halfway points between
 * it and its neighbors, as double-conversion's bignum dtoa starts.
 * @param {f64} value a finite number above zero
 * @param {boolean} shortest whether the shortest digits follow, which need the neighbors' distances
 * @param {MutablyBorrowed<Int32Array>} numerator the scaled value's numerator, set
 * @param {MutablyBorrowed<Int32Array>} denominator its denominator, set
 * @param {MutablyBorrowed<Int32Array>} minus the distance down to the lower halfway point, set
 * @param {MutablyBorrowed<Int32Array>} plus the distance up to the upper halfway point, set
 * @param {MutablyBorrowed<Int32Array>} state the point's place and whether the significand is even, set
 * @returns {void}
 */
function scale(value, shortest, numerator, denominator, minus, plus, state) {
	const bits = f64Bits(value);
	const field = Number((bits >> BigInt(52)) & BigInt(2047)) | 0;
	const fraction = bits & BigInt(4503599627370495);
	const significand =
		field === 0 ? fraction : fraction | BigInt(4503599627370496);
	const exponent = field === 0 ? -1074 : field - 1075;
	const even = (significand & BigInt(1)) === BigInt(0);
	state[EVEN] = even ? 1 : 0;
	// The lower neighbor is half as far where the significand starts a binade.
	const closer = field > 1 && fraction === BigInt(0);
	let normalized = exponent;
	for (
		let top = significand;
		top < BigInt(4503599627370496);
		top <<= BigInt(1)
	) {
		normalized--;
	}
	// A power of ten the value is below, or one too high: double-conversion's estimate.
	const estimate =
		Math.ceil(Number(normalized + 52) * 0.30102999566398114 - 1e-10) | 0;
	bigSetWide(numerator, significand);
	bigShift(numerator, 2);
	bigSet(denominator, 4);
	// Counted digits round the value alone, as double-conversion's do.
	bigSet(plus, shortest ? 2 : 0);
	bigSet(minus, shortest ? (closer ? 1 : 2) : 0);
	if (exponent >= 0) {
		bigShift(numerator, exponent);
		bigShift(plus, exponent);
		bigShift(minus, exponent);
	} else {
		bigShift(denominator, -exponent);
	}
	if (estimate >= 0) {
		bigMultiplyPow10(denominator, estimate);
	} else {
		bigMultiplyPow10(numerator, -estimate);
		bigMultiplyPow10(plus, -estimate);
		bigMultiplyPow10(minus, -estimate);
	}
	const inRange = bigPlusCompare(numerator, plus, denominator);
	if (even ? inRange >= 0 : inRange > 0) {
		state[POINT] = estimate + 1;
	} else {
		state[POINT] = estimate;
		bigMultiply(numerator, 10);
		bigMultiply(plus, 10);
		bigMultiply(minus, 10);
	}
}

/**
 * The fewest digits that read back as the scaled double, the closest of
 * them, a halfway last digit made even.
 * @param {MutablyBorrowed<Int32Array>} digits where to write them
 * @param {MutablyBorrowed<Int32Array>} numerator the scaled value's numerator
 * @param {Borrowed<Int32Array>} denominator its denominator
 * @param {MutablyBorrowed<Int32Array>} minus the distance down to the lower halfway point
 * @param {MutablyBorrowed<Int32Array>} plus the distance up to the upper halfway point
 * @param {MutablyBorrowed<Int32Array>} state what `scale` set
 * @returns {i32} how many
 */
function shortestDigits(digits, numerator, denominator, minus, plus, state) {
	const even = state[EVEN] === 1;
	let count = 0;
	for (;;) {
		digits[count] = bigDigit(numerator, denominator);
		count++;
		const below = bigCompare(numerator, minus);
		const above = bigPlusCompare(numerator, plus, denominator);
		const low = even ? below <= 0 : below < 0;
		const high = even ? above >= 0 : above > 0;
		if (!low && !high) {
			bigMultiply(numerator, 10);
			bigMultiply(minus, 10);
			bigMultiply(plus, 10);
			continue;
		}
		if (low && high) {
			const half = bigPlusCompare(numerator, numerator, denominator);
			if (half > 0 || (half === 0 && (digits[count - 1] & 1) === 1)) {
				digits[count - 1]++;
			}
		} else if (high) {
			digits[count - 1]++;
		}
		return count;
	}
}

/**
 * Exactly `count` digits of the scaled double, the last rounded half up, a
 * carry past the first moving the point.
 * @param {MutablyBorrowed<Int32Array>} digits where to write them
 * @param {i32} count how many
 * @param {MutablyBorrowed<Int32Array>} numerator the scaled value's numerator
 * @param {Borrowed<Int32Array>} denominator its denominator
 * @param {MutablyBorrowed<Int32Array>} state what `scale` set, its point moved by a carry
 * @returns {void}
 */
function countedDigits(digits, count, numerator, denominator, state) {
	for (let i = 0; i < count - 1; i++) {
		digits[i] = bigDigit(numerator, denominator);
		bigMultiply(numerator, 10);
	}
	let last = bigDigit(numerator, denominator);
	if (bigPlusCompare(numerator, numerator, denominator) >= 0) last++;
	digits[count - 1] = last;
	for (let i = count - 1; i > 0; i--) {
		if (digits[i] !== 10) break;
		digits[i] = 0;
		digits[i - 1]++;
	}
	if (digits[0] === 10) {
		digits[0] = 1;
		state[POINT]++;
	}
}

/**
 * @param {Borrowed<Int32Array>} units code units
 * @param {i32} count how many
 * @returns {i32} a new string of them
 */
function stringOfUnits(units, count) {
	const text = stringNew(count, 1);
	for (let i = 0; i < count; i++) stringSetUnit(text, i, units[i]);
	return text;
}

/**
 * @param {f64} value a number
 * @returns {i32} what `String` writes for `NaN`, an infinity or a zero, else `0`
 */
function special(value) {
	if (Number.isNaN(value)) return stringOfWord(78, 97, 78, 0);
	if (!Number.isFinite(value)) {
		/**
		 * @type {Mutable<Int32Array>}
		 */
		const units = new Int32Array(9);
		let at = 0;
		if (value < 0) units[at++] = 45;
		// "Infinity", written unit by unit: a runtime file holds no literal.
		units[at++] = 73;
		units[at++] = 110;
		units[at++] = 102;
		units[at++] = 105;
		units[at++] = 110;
		units[at++] = 105;
		units[at++] = 116;
		units[at++] = 121;
		return stringOfUnits(units, at);
	}
	if (value === 0) return stringOfWord(48, 0, 0, 0);
	return 0;
}

/**
 * @param {i32} first a code unit
 * @param {i32} second the next, `0` for none
 * @param {i32} third the next, `0` for none
 * @param {i32} fourth the next, `0` for none
 * @returns {i32} a new string of them
 */
function stringOfWord(first, second, third, fourth) {
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const units = new Int32Array(4);
	units[0] = first;
	units[1] = second;
	units[2] = third;
	units[3] = fourth;
	let count = 1;
	while (count < 4 && units[count] !== 0) count++;
	return stringOfUnits(units, count);
}

/**
 * @param {MutablyBorrowed<Int32Array>} units where to write
 * @param {i32} at from where
 * @param {i32} exponent a decimal exponent
 * @returns {i32} where the written `e±n` ends
 */
function writeExponent(units, at, exponent) {
	let next = at;
	units[next++] = 101;
	units[next++] = exponent < 0 ? 45 : 43;
	const magnitude = exponent < 0 ? -exponent : exponent;
	if (magnitude >= 100) units[next++] = 48 + ((magnitude / 100) | 0);
	if (magnitude >= 10) units[next++] = 48 + (((magnitude / 10) | 0) % 10);
	units[next++] = 48 + (magnitude % 10);
	return next;
}

/**
 * The fewest digits that read back as a double, by big integers.
 * @param {f64} magnitude a finite number above zero
 * @param {MutablyBorrowed<Int32Array>} digits where to write them
 * @param {MutablyBorrowed<Int32Array>} state the point's place, set
 * @returns {i32} how many
 */
function exactDigits(magnitude, digits, state) {
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const numerator = new Int32Array(LIMBS);
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const denominator = new Int32Array(LIMBS);
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const minus = new Int32Array(LIMBS);
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const plus = new Int32Array(LIMBS);
	scale(magnitude, true, numerator, denominator, minus, plus, state);
	return shortestDigits(digits, numerator, denominator, minus, plus, state);
}

/**
 * The same where a product with a power of ten is exact as the sum of two
 * doubles, which needs no big integer.
 * @param {f64} magnitude a number of `[1e-6, 1e17)`
 * @param {MutablyBorrowed<Int32Array>} digits where to write them
 * @param {MutablyBorrowed<Int32Array>} state the point's place, set
 * @returns {i32} how many, `0` when only `exactDigits` tells
 */
function nearDigits(magnitude, digits, state) {
	const bits = f64Bits(magnitude);
	// The lower neighbor is half as far where the significand starts a binade.
	if ((bits & BigInt(4503599627370495)) === BigInt(0)) return 0;
	const exponent = (Number(bits >> BigInt(52)) | 0) - 1023;
	// The power of ten that gives 17 digits before the point, or one too low.
	let power = 17 - (Math.ceil((exponent + 1) * 0.30102999566398114) | 0);
	if (power < 0) power = 0;
	let factor = exactPow10(power);
	let high = magnitude * factor;
	if (high < 1e16 && power < 22) {
		power++;
		factor *= 10;
		high = magnitude * factor;
	}
	if (high < 1e16 || high >= 1e17) return 0;
	const low = productError(magnitude, factor, high);
	const whole = Math.floor(low);
	const highBits = f64Bits(high);
	const integer =
		(((highBits & BigInt(4503599627370495)) | BigInt(4503599627370496)) <<
			((highBits >> BigInt(52)) - BigInt(1075))) +
		BigInt(whole | 0);
	const fraction = low - whole;
	const distance =
		f64FromBits(BigInt(exponent - 53 + 1023) << BigInt(52)) * factor;
	// The closest multiple of the greatest power of ten that has one near enough.
	let step = BigInt(1);
	let zeros = 0;
	let found = BigInt(0);
	let dropped = 0;
	while (zeros < 17) {
		const rest = integer % step;
		const above = Number(step - rest) - fraction;
		const below = Number(rest) + fraction;
		const offset = below < above ? below : above;
		// Too close to tell where a sum is rounded: these are for `exactDigits`.
		if (Math.abs(offset - distance) < 1e-9 || Math.abs(below - above) < 1e-9) {
			return 0;
		}
		if (offset >= distance) break;
		found = below < above ? integer - rest : integer - rest + step;
		dropped = zeros;
		step *= BigInt(10);
		zeros++;
	}
	if (zeros === 0) return 0;
	for (let i = 0; i < dropped; i++) found /= BigInt(10);
	let count = 17 - dropped;
	// Rounding up may give one digit more, a power of ten.
	if (found === tenTo(count)) {
		digits[0] = 1;
		state[POINT] = 18 - power;
		return 1;
	}
	for (let i = count - 1; i >= 0; i--) {
		digits[i] = Number(found % BigInt(10)) | 0;
		found /= BigInt(10);
	}
	while (count > 1 && digits[count - 1] === 0) count--;
	state[POINT] = 17 - power;
	return count;
}

/**
 * @param {i32} power a power of ten, 0 to 17
 * @returns {i64} it
 */
function tenTo(power) {
	let value = BigInt(1);
	for (let i = 0; i < power; i++) value *= BigInt(10);
	return value;
}

/**
 * `String` of a number with few digits, most of those a program writes: the
 * first power of ten that makes it an integer which, divided again, reads back
 * as it. No other decimal of up to 15 digits does, so these are the fewest.
 * @param {f64} value a number, not an integer
 * @returns {i32} a new string, `0` for a number with more digits or an exponent
 */
function stringOfShort(value) {
	const magnitude = value < 0 ? -value : value;
	if (magnitude < 0.000001 || magnitude > 1000000000000) return 0;
	/** @type {f64} */
	let power = 1;
	for (let places = 1; places < 16; places++) {
		power *= 10;
		const scaled = Math.floor(magnitude * power + 0.5);
		if (scaled >= 1000000000000000) return 0;
		if (scaled / power !== magnitude) continue;
		let rest = scaled;
		let count = 0;
		while (rest >= 1) {
			rest = Math.floor(rest / 10);
			count++;
		}
		if (count <= places) count = places + 1;
		const first = value < 0 ? 1 : 0;
		const text = stringNew(first + count + 1, 1);
		if (value < 0) stringSetUnit(text, 0, 45);
		rest = scaled;
		for (let at = first + count; at >= first; at--) {
			if (at === first + count - places) {
				stringSetUnit(text, at, 46);
				continue;
			}
			const next = Math.floor(rest / 10);
			stringSetUnit(text, at, 48 + ((rest - next * 10) | 0));
			rest = next;
		}
		return text;
	}
	return 0;
}

/**
 * `String(value)` of a double: the fewest digits that read back as it, as
 * `Number.prototype.toString` writes them.
 * @param {f64} value a number
 * @returns {i32} a new string
 */
function stringFromNumber(value) {
	const word = special(value);
	if (word !== 0) return word;
	// An integer below 2^53 needs each of its digits, so no big integer finds them.
	const magnitude = value < 0 ? -value : value;
	if (magnitude >= 1 && magnitude < 9007199254740992) {
		const bits = f64Bits(magnitude);
		// How many bits of the significand are past the point, 0 to 52.
		const past = BigInt(1075) - (bits >> BigInt(52));
		const significand =
			(bits & BigInt(4503599627370495)) | BigInt(4503599627370496);
		const integer = significand >> past;
		if (integer << past === significand) {
			return stringFromInteger(value < 0 ? -integer : integer);
		}
	}
	const short = stringOfShort(value);
	if (short !== 0) return short;
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const digits = new Int32Array(MOST_DIGITS);
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const state = new Int32Array(2);
	let count = 0;
	if (magnitude >= 1e-6 && magnitude < 1e17) {
		count = nearDigits(magnitude, digits, state);
	}
	if (count === 0) count = exactDigits(magnitude, digits, state);
	const point = state[POINT];
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const units = new Int32Array(MOST_DIGITS);
	let at = 0;
	if (value < 0) units[at++] = 45;
	if (count <= point && point <= 21) {
		for (let i = 0; i < point; i++) {
			units[at++] = i < count ? 48 + digits[i] : 48;
		}
	} else if (point > 0 && point <= 21) {
		for (let i = 0; i < count; i++) {
			if (i === point) units[at++] = 46;
			units[at++] = 48 + digits[i];
		}
	} else if (point > -6 && point <= 0) {
		units[at++] = 48;
		units[at++] = 46;
		for (let i = point; i < 0; i++) units[at++] = 48;
		for (let i = 0; i < count; i++) units[at++] = 48 + digits[i];
	} else {
		units[at++] = 48 + digits[0];
		if (count > 1) units[at++] = 46;
		for (let i = 1; i < count; i++) units[at++] = 48 + digits[i];
		at = writeExponent(units, at, point - 1);
	}
	return stringOfUnits(units, at);
}

/**
 * `value.toFixed(fraction)`: the integer closest to `value × 10^fraction`, a
 * tie going up, with `fraction` digits after the point.
 * @param {f64} value a number
 * @param {i32} fraction how many digits after the point, 0 to 100
 * @returns {i32} a new string
 */
function stringFixed(value, fraction) {
	const magnitude = value < 0 ? -value : value;
	if (Number.isNaN(value) || magnitude >= 1e21) return stringFromNumber(value);
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const digits = new Int32Array(MOST_DIGITS);
	let count = 0;
	let point = 0;
	if (magnitude !== 0) {
		/**
		 * @type {Mutable<Int32Array>}
		 */
		const numerator = new Int32Array(LIMBS);
		/**
		 * @type {Mutable<Int32Array>}
		 */
		const denominator = new Int32Array(LIMBS);
		/**
		 * @type {Mutable<Int32Array>}
		 */
		const minus = new Int32Array(LIMBS);
		/**
		 * @type {Mutable<Int32Array>}
		 */
		const plus = new Int32Array(LIMBS);
		/**
		 * @type {Mutable<Int32Array>}
		 */
		const state = new Int32Array(2);
		scale(magnitude, false, numerator, denominator, minus, plus, state);
		if (-state[POINT] > fraction) {
			point = -fraction;
		} else if (-state[POINT] === fraction) {
			// Below the last place: it rounds to one unit there, or to nothing.
			bigMultiply(denominator, 10);
			if (bigPlusCompare(numerator, numerator, denominator) >= 0) {
				digits[0] = 1;
				count = 1;
			}
			point = state[POINT] + count;
		} else {
			count = state[POINT] + fraction;
			countedDigits(digits, count, numerator, denominator, state);
			point = state[POINT];
		}
	}
	// Zeros before the digits up to the point, and after them to the fraction's end.
	const prefix = point <= 0 ? 1 - point : 0;
	const integral = point <= 0 ? 1 : point;
	const total = integral + fraction;
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const units = new Int32Array(MOST_DIGITS + 4);
	let at = 0;
	if (value < 0) units[at++] = 45;
	for (let i = 0; i < total; i++) {
		if (i === integral) units[at++] = 46;
		const index = i - prefix;
		units[at++] = index >= 0 && index < count ? 48 + digits[index] : 48;
	}
	return stringOfUnits(units, at);
}

/**
 * `value.toPrecision(precision)`: the integer of `precision` digits closest
 * to `value` scaled, a tie going up, then written plainly or with an exponent.
 * @param {f64} value a number
 * @param {i32} precision how many significant digits, 1 to 100
 * @returns {i32} a new string
 */
function stringPrecision(value, precision) {
	const magnitude = value < 0 ? -value : value;
	if (!Number.isFinite(value)) {
		return stringFromNumber(value);
	}
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const digits = new Int32Array(MOST_DIGITS);
	let exponent = 0;
	if (magnitude !== 0) {
		/**
		 * @type {Mutable<Int32Array>}
		 */
		const numerator = new Int32Array(LIMBS);
		/**
		 * @type {Mutable<Int32Array>}
		 */
		const denominator = new Int32Array(LIMBS);
		/**
		 * @type {Mutable<Int32Array>}
		 */
		const minus = new Int32Array(LIMBS);
		/**
		 * @type {Mutable<Int32Array>}
		 */
		const plus = new Int32Array(LIMBS);
		/**
		 * @type {Mutable<Int32Array>}
		 */
		const state = new Int32Array(2);
		scale(magnitude, false, numerator, denominator, minus, plus, state);
		countedDigits(digits, precision, numerator, denominator, state);
		exponent = state[POINT] - 1;
	}
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const units = new Int32Array(MOST_DIGITS + 12);
	let at = 0;
	if (value < 0) units[at++] = 45;
	if (exponent < -6 || exponent >= precision) {
		units[at++] = 48 + digits[0];
		if (precision > 1) units[at++] = 46;
		for (let i = 1; i < precision; i++) units[at++] = 48 + digits[i];
		at = writeExponent(units, at, exponent);
	} else if (exponent >= 0) {
		for (let i = 0; i < precision; i++) {
			if (i === exponent + 1) units[at++] = 46;
			units[at++] = 48 + digits[i];
		}
	} else {
		units[at++] = 48;
		units[at++] = 46;
		for (let i = exponent + 1; i < 0; i++) units[at++] = 48;
		for (let i = 0; i < precision; i++) units[at++] = 48 + digits[i];
	}
	return stringOfUnits(units, at);
}

// Parsing keeps this many significant digits, a `1` past them standing for
// the rest, as V8's `strtod` keeps 780; its big integers hold 3,900 bits.
const MOST_PARSED_DIGITS = 780;
const PARSE_LIMBS = 260;
// What `readDecimal` reports, by slot.
const COUNT = 0;
const EXPONENT = 1;
const SAW_DIGIT = 2;
const END = 3;

/**
 * Reads `digits[.digits][e±digits]` from `at`: its significant digits, no
 * leading or trailing zero, and the power of ten of the last one.
 * @param {i32} text a string
 * @param {i32} at where the number starts
 * @param {MutablyBorrowed<Int32Array>} digits where the significant digits go
 * @param {MutablyBorrowed<Int32Array>} read the count, the exponent, whether a digit was seen, and where the number ends
 * @returns {void}
 */
function readDecimal(text, at, digits, read) {
	const length = stringLength(text);
	let next = at;
	let count = 0;
	let exponent = 0;
	let saw = false;
	// Whether a non-zero digit was dropped past the kept ones.
	let dropped = false;
	let fraction = false;
	while (next < length) {
		const code = stringCharCodeAt(text, next);
		if (code === 46 && !fraction) {
			fraction = true;
			next++;
			continue;
		}
		if (code < 48 || code > 57) break;
		saw = true;
		if (count === 0 && code === 48) {
			if (fraction) exponent--;
		} else if (count < MOST_PARSED_DIGITS) {
			digits[count++] = code - 48;
			if (fraction) exponent--;
		} else {
			if (code !== 48) dropped = true;
			if (!fraction) exponent++;
		}
		next++;
	}
	if (saw && next < length && (stringCharCodeAt(text, next) | 32) === 101) {
		let after = next + 1;
		let negative = false;
		if (after < length && stringCharCodeAt(text, after) === 45) {
			negative = true;
			after++;
		} else if (after < length && stringCharCodeAt(text, after) === 43) {
			after++;
		}
		if (after < length && digitOf(stringCharCodeAt(text, after)) < 10) {
			let written = 0;
			while (after < length && digitOf(stringCharCodeAt(text, after)) < 10) {
				// Past this, the number is zero or infinite whatever the digits.
				if (written < 100000) {
					written = written * 10 + digitOf(stringCharCodeAt(text, after));
				}
				after++;
			}
			exponent += negative ? -written : written;
			next = after;
		}
	}
	if (dropped) digits[MOST_PARSED_DIGITS - 1] = 1;
	while (count > 0 && digits[count - 1] === 0) {
		count--;
		exponent++;
	}
	read[COUNT] = count;
	read[EXPONENT] = exponent;
	read[SAW_DIGIT] = saw ? 1 : 0;
	read[END] = next;
}

/**
 * @param {i32} power a power of ten, 0 to 22
 * @returns {f64} it, exactly
 */
function exactPow10(power) {
	/** @type {f64} */
	let value = 1;
	for (let i = 0; i < power; i++) value *= 10;
	return value;
}

/**
 * Compares `digits × 10^exponent` with a point halfway beside a double.
 * @param {Borrowed<Int32Array>} digits significant digits
 * @param {i32} count how many
 * @param {i32} exponent the power of ten of the last one
 * @param {f64} guess a double above zero
 * @param {boolean} upper whether the halfway point is above it, else below
 * @returns {i32} `-1`, `0` or `1` as the decimal is below, at or above the point
 */
function compareHalfway(digits, count, exponent, guess, upper) {
	const bits = f64Bits(guess);
	const field = Number((bits >> BigInt(52)) & BigInt(2047)) | 0;
	const fraction = bits & BigInt(4503599627370495);
	const significand =
		field === 0 ? fraction : fraction | BigInt(4503599627370496);
	const binary = (field === 0 ? -1074 : field - 1075) - 2;
	// In quarters of the last place: below a binade's first double, the gap halves.
	const halfway = upper
		? significand * BigInt(4) + BigInt(2)
		: field > 1 && fraction === BigInt(0)
			? significand * BigInt(4) - BigInt(1)
			: significand * BigInt(4) - BigInt(2);
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const left = new Int32Array(PARSE_LIMBS);
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const right = new Int32Array(PARSE_LIMBS);
	for (let i = 0; i < count; i++) {
		bigMultiply(left, 10);
		bigAdd(left, digits[i]);
	}
	bigSetWide(right, halfway);
	if (exponent >= 0) {
		bigMultiplyPow10(left, exponent);
	} else {
		bigMultiplyPow10(right, -exponent);
	}
	if (binary >= 0) {
		bigShift(right, binary);
	} else {
		bigShift(left, -binary);
	}
	return bigCompare(left, right);
}

/**
 * @param {f64} first a factor
 * @param {f64} second another
 * @param {f64} product their product, rounded
 * @returns {f64} what the rounding left out, exactly, as Dekker splits the factors
 */
function productError(first, second, product) {
	const firstSplit = first * 134217729;
	const firstHigh = firstSplit - (firstSplit - first);
	const firstLow = first - firstHigh;
	const secondSplit = second * 134217729;
	const secondHigh = secondSplit - (secondSplit - second);
	const secondLow = second - secondHigh;
	return (
		firstLow * secondLow -
		(product -
			firstHigh * secondHigh -
			firstLow * secondHigh -
			firstHigh * secondLow)
	);
}

/**
 * Reads a decimal as the sum of two doubles, about 100 bits, which decides its
 * rounding unless it is next to halfway between two doubles.
 * @param {Borrowed<Int32Array>} digits its digits
 * @param {i32} count how many
 * @param {i32} exponent the power of ten they are scaled by
 * @returns {f64} the nearest double, NaN when this cannot tell
 */
function nearestOf(digits, count, exponent) {
	// Past these the second double has too few digits, or is below the least one.
	if (count > 30 || count + exponent < -270) return Number.NaN;
	const leading = count < 15 ? count : 15;
	/** @type {f64} */
	let high = 0;
	for (let i = 0; i < leading; i++) high = high * 10 + Number(digits[i]);
	/** @type {f64} */
	let low = 0;
	if (count > leading) {
		/** @type {f64} */
		let rest = 0;
		for (let i = leading; i < count; i++) rest = rest * 10 + Number(digits[i]);
		const scaled = exactPow10(count - leading);
		const product = high * scaled;
		const error = productError(high, scaled, product);
		high = product + rest;
		low = error + (rest - (high - product));
	}
	// A large one is read 2^128 times smaller, so that no step overflows.
	const shrunk = count + exponent > 270;
	if (shrunk) {
		high *= 2.938735877055719e-39;
		low *= 2.938735877055719e-39;
	}
	let power = exponent;
	while (power > 0) {
		const step = power > 22 ? 22 : power;
		const factor = exactPow10(step);
		const product = high * factor;
		const error = productError(high, factor, product) + low * factor;
		high = product + error;
		low = error - (high - product);
		power -= step;
	}
	while (power < 0) {
		const step = power < -22 ? 22 : -power;
		const divisor = exactPow10(step);
		const quotient = high / divisor;
		const product = quotient * divisor;
		const left =
			high - product - productError(quotient, divisor, product) + low;
		const error = left / divisor;
		high = quotient + error;
		low = error - (high - quotient);
		power += step;
	}
	// Ziv's test: a little more of the second double still rounds to the first.
	const nearest = high + low;
	if (nearest !== high || high + low * 1.0000001 !== high) return Number.NaN;
	return shrunk ? high * 3.402823669209385e38 : high;
}

/**
 * The double closest to `digits × 10^exponent`, a tie going to the even one:
 * exact in doubles when both fit, else a guess moved a place at a time.
 * @param {Borrowed<Int32Array>} digits significant digits, no leading or trailing zero
 * @param {i32} count how many
 * @param {i32} exponent the power of ten of the last one
 * @returns {f64} the number, not negative
 */
function strtod(digits, count, exponent) {
	if (count === 0 || count + exponent < -324) return 0;
	if (count + exponent > 310) return Infinity;
	const used = count < 17 ? count : 17;
	/** @type {f64} */
	let guess = 0;
	for (let i = 0; i < used; i++) guess = guess * 10 + Number(digits[i]);
	let power = exponent + count - used;
	// Both exact, the one operation rounds correctly, as Clinger's fast path.
	if (count <= 15 && power >= -22 && power <= 22) {
		return power >= 0 ? guess * exactPow10(power) : guess / exactPow10(-power);
	}
	const nearest = nearestOf(digits, count, exponent);
	if (!Number.isNaN(nearest)) return nearest;
	while (power > 0) {
		const step = power > 22 ? 22 : power;
		guess *= exactPow10(step);
		power -= step;
	}
	while (power < 0) {
		const step = power < -22 ? 22 : -power;
		guess /= exactPow10(step);
		power += step;
	}
	if (!Number.isFinite(guess)) guess = 1.7976931348623157e308;
	if (guess === 0) guess = 5e-324;
	for (;;) {
		const bits = f64Bits(guess);
		const odd = (bits & BigInt(1)) === BigInt(1);
		const above = compareHalfway(digits, count, exponent, guess, true);
		if (above > 0 || (above === 0 && odd)) {
			if (guess === 1.7976931348623157e308) return Infinity;
			guess = f64FromBits(bits + BigInt(1));
			continue;
		}
		const below = compareHalfway(digits, count, exponent, guess, false);
		if (below < 0 || (below === 0 && odd)) {
			guess = f64FromBits(bits - BigInt(1));
			if (guess === 0) return 0;
			continue;
		}
		return guess;
	}
}

/**
 * @param {i32} text a string
 * @param {i32} at where to look
 * @returns {boolean} whether `Infinity` is written there
 */
function isInfinityAt(text, at) {
	if (at + 8 > stringLength(text)) return false;
	return (
		stringCharCodeAt(text, at) === 73 &&
		stringCharCodeAt(text, at + 1) === 110 &&
		stringCharCodeAt(text, at + 2) === 102 &&
		stringCharCodeAt(text, at + 3) === 105 &&
		stringCharCodeAt(text, at + 4) === 110 &&
		stringCharCodeAt(text, at + 5) === 105 &&
		stringCharCodeAt(text, at + 6) === 116 &&
		stringCharCodeAt(text, at + 7) === 121
	);
}

/**
 * `parseFloat(text)`: white space, a sign, then the longest decimal or
 * `Infinity` there.
 * @param {i32} text a string
 * @returns {f64} the number, `NaN` without a digit
 */
function parseDecimal(text) {
	const length = stringLength(text);
	let at = 0;
	while (at < length && isSpace(stringCharCodeAt(text, at))) at++;
	/** @type {f64} */
	let sign = 1;
	if (at < length && stringCharCodeAt(text, at) === 45) {
		sign = -1;
		at++;
	} else if (at < length && stringCharCodeAt(text, at) === 43) {
		at++;
	}
	if (isInfinityAt(text, at)) return sign * Infinity;
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const digits = new Int32Array(MOST_PARSED_DIGITS);
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const read = new Int32Array(4);
	readDecimal(text, at, digits, read);
	if (read[SAW_DIGIT] === 0) return NaN;
	return sign * strtod(digits, read[COUNT], read[EXPONENT]);
}

/**
 * `Number(text)`: the whole text, but for white space around it, a decimal,
 * `Infinity`, or a `0x`, `0o` or `0b` integer; empty, it is zero.
 * @param {i32} text a string
 * @returns {f64} the number, `NaN` for anything else
 */
function stringToNumber(text) {
	let start = 0;
	let end = stringLength(text);
	while (start < end && isSpace(stringCharCodeAt(text, start))) start++;
	while (end > start && isSpace(stringCharCodeAt(text, end - 1))) end--;
	if (start === end) return 0;
	if (end - start > 2 && stringCharCodeAt(text, start) === 48) {
		const prefix = stringCharCodeAt(text, start + 1) | 32;
		const shift =
			prefix === 120 ? 4 : prefix === 111 ? 3 : prefix === 98 ? 1 : 0;
		if (shift !== 0) {
			let at = start + 2;
			while (at < end && stringCharCodeAt(text, at) === 48) at++;
			/**
			 * @type {Mutable<Int32Array>}
			 */
			const read = new Int32Array(4);
			read[END] = at;
			const value = powerOfTwoInteger(text, at, end, shift, read);
			return read[END] === end ? value : NaN;
		}
	}
	let at = start;
	/** @type {f64} */
	let sign = 1;
	if (stringCharCodeAt(text, at) === 45) {
		sign = -1;
		at++;
	} else if (stringCharCodeAt(text, at) === 43) {
		at++;
	}
	if (isInfinityAt(text, at) && at + 8 === end) return sign * Infinity;
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const digits = new Int32Array(MOST_PARSED_DIGITS);
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const read = new Int32Array(4);
	readDecimal(text, at, digits, read);
	if (read[SAW_DIGIT] === 0 || read[END] !== end) return NaN;
	return sign * strtod(digits, read[COUNT], read[EXPONENT]);
}

module.exports = {
	parseDecimal,
	parseInteger,
	stringFixed,
	stringFromInteger,
	stringFromNumber,
	stringInRadix,
	stringPrecision,
	stringToNumber
};
