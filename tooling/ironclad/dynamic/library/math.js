/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Math`.
 */

const {
	CONFIGURABLE,
	defineGlobal,
	defineMethods,
	defineValue
} = require("./define");
const { TypeError, showPlain } = require("./errors");

const INFINITY = 1 / 0;
// The least number above zero is two to this power: every number is an integer times it.
const UNIT = -1074;
const MOST_EXACT = 9007199254740992n;

/**
 * @param {number} number a finite number
 * @returns {bigint} how many times the least one above zero it is
 */
const inUnits = (number) => {
	const place = runtime.lastPlaceOf(number);
	const integer = runtime.bigIntOfNumber(runtime.scaleBy(number, -place));
	return integer << runtime.bigIntOfNumber(place - UNIT);
};

/**
 * @param {bigint} sum how many times the least number above zero
 * @returns {number} the closest number, a tie going to the even one
 */
const fromUnits = (sum) => {
	const magnitude = sum < 0n ? -sum : sum;
	let shift = 0;
	let kept = magnitude;
	// Leaves more bits than a number has, and below them whether any was set.
	for (let step = 1024; step >= 64; step /= 2) {
		const by = runtime.bigIntOfNumber(step);
		const rest = kept >> by;
		if (rest > MOST_EXACT * 4n) {
			const isExact = rest << by === kept;
			kept = isExact ? rest : rest | 1n;
			shift += step;
		}
	}
	while (kept >= MOST_EXACT * 8n && shift < 2098) {
		const rest = kept >> 1n;
		kept = rest << 1n === kept ? rest : rest | 1n;
		shift++;
	}
	const number = runtime.scaleBy(runtime.numberOfBigInt(kept), shift + UNIT);
	return sum < 0n ? -number : number;
};

/**
 * @param {number} first a number
 * @param {number} second another
 * @returns {number} the greater, `0` above `-0`, `NaN` when either is
 */
const greater = (first, second) => {
	if (first > second || first !== first) return first;
	if (first === 0 && second === 0) return 1 / first > 0 ? first : second;
	return second;
};

/**
 * @param {number} first a number
 * @param {number} second another
 * @returns {number} the lesser, `-0` below `0`, `NaN` when either is
 */
const lesser = (first, second) => {
	if (first < second || first !== first) return first;
	if (first === 0 && second === 0) return 1 / first < 0 ? first : second;
	return second;
};

const math = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
defineMethods(math, {
	abs(x) {
		const number = runtime.toNumber(x);
		return number <= 0 ? 0 - number : number;
	},
	acos(x) {
		return runtime.acos(runtime.toNumber(x));
	},
	acosh(x) {
		return runtime.acosh(runtime.toNumber(x));
	},
	asin(x) {
		return runtime.asin(runtime.toNumber(x));
	},
	asinh(x) {
		return runtime.asinh(runtime.toNumber(x));
	},
	atan(x) {
		return runtime.atan(runtime.toNumber(x));
	},
	atan2(y, x) {
		const height = runtime.toNumber(y);
		return runtime.atan2(height, runtime.toNumber(x));
	},
	atanh(x) {
		return runtime.atanh(runtime.toNumber(x));
	},
	cbrt(x) {
		return runtime.cbrt(runtime.toNumber(x));
	},
	ceil(x) {
		return runtime.ceil(runtime.toNumber(x));
	},
	clz32(x) {
		return runtime.clz32(runtime.toNumber(x) | 0);
	},
	cos(x) {
		return runtime.cos(runtime.toNumber(x));
	},
	cosh(x) {
		return runtime.cosh(runtime.toNumber(x));
	},
	exp(x) {
		return runtime.exp(runtime.toNumber(x));
	},
	expm1(x) {
		return runtime.expm1(runtime.toNumber(x));
	},
	f16round(x) {
		return runtime.f16round(runtime.toNumber(x));
	},
	floor(x) {
		return runtime.floor(runtime.toNumber(x));
	},
	fround(x) {
		return runtime.fround(runtime.toNumber(x));
	},
	hypot(_first, _second) {
		const values = runtime.argumentList(0);
		let most = 0;
		let isNaN = false;
		for (let i = 0; i < values.length; i++) {
			const number = runtime.toNumber(values[i]);
			const magnitude = number < 0 ? -number : number;
			values[i] = magnitude;
			if (magnitude !== magnitude) isNaN = true;
			else if (magnitude > most) most = magnitude;
		}
		if (most === INFINITY) return INFINITY;
		if (isNaN) return runtime.toNumber(undefined);
		if (most === 0) return 0;
		// Kahan's sum, as V8 adds the squares.
		let sum = 0;
		let compensation = 0;
		for (let i = 0; i < values.length; i++) {
			const ratio = values[i] / most;
			const summand = ratio * ratio - compensation;
			const next = sum + summand;
			compensation = next - sum - summand;
			sum = next;
		}
		return runtime.sqrt(sum) * most;
	},
	imul(x, y) {
		const first = runtime.toNumber(x) | 0;
		return runtime.imul(first, runtime.toNumber(y) | 0);
	},
	log(x) {
		return runtime.log(runtime.toNumber(x));
	},
	log10(x) {
		return runtime.log10(runtime.toNumber(x));
	},
	log1p(x) {
		return runtime.log1p(runtime.toNumber(x));
	},
	log2(x) {
		return runtime.log2(runtime.toNumber(x));
	},
	max(first, second) {
		const count = runtime.argumentCount();
		if (
			count === 2 &&
			typeof first === "number" &&
			typeof second === "number"
		) {
			return greater(first, second);
		}
		const values = runtime.argumentList(0);
		let found = -INFINITY;
		for (let i = 0; i < count; i++) {
			found = greater(found, runtime.toNumber(values[i]));
		}
		return found;
	},
	min(first, second) {
		const count = runtime.argumentCount();
		if (
			count === 2 &&
			typeof first === "number" &&
			typeof second === "number"
		) {
			return lesser(first, second);
		}
		const values = runtime.argumentList(0);
		let found = INFINITY;
		for (let i = 0; i < count; i++) {
			found = lesser(found, runtime.toNumber(values[i]));
		}
		return found;
	},
	pow(x, y) {
		const base = runtime.toNumber(x);
		return runtime.pow(base, runtime.toNumber(y));
	},
	random() {
		return runtime.random();
	},
	round(x) {
		return runtime.round(runtime.toNumber(x));
	},
	sign(x) {
		const number = runtime.toNumber(x);
		return number > 0 ? 1 : number < 0 ? -1 : number;
	},
	sin(x) {
		return runtime.sin(runtime.toNumber(x));
	},
	sinh(x) {
		return runtime.sinh(runtime.toNumber(x));
	},
	sqrt(x) {
		return runtime.sqrt(runtime.toNumber(x));
	},
	sumPrecise(items) {
		if (items === undefined || items === null) {
			throw new TypeError(`${items} is not iterable`);
		}
		// Negative zero only while nothing else was added.
		let isZero = true;
		let sum = 0n;
		let special = 0;
		for (const item of items) {
			if (typeof item !== "number") {
				throw new TypeError(`${showPlain(item)} is not a number`);
			}
			if (!(item < INFINITY && item > -INFINITY)) {
				special += item;
				isZero = false;
			} else if (item !== 0 || 1 / item > 0) {
				isZero = false;
				if (item !== 0) sum += inUnits(item);
			}
		}
		if (special !== 0) return special;
		return isZero ? -0 : fromUnits(sum);
	},
	tan(x) {
		return runtime.tan(runtime.toNumber(x));
	},
	tanh(x) {
		return runtime.tanh(runtime.toNumber(x));
	},
	trunc(x) {
		return runtime.trunc(runtime.toNumber(x));
	}
});
defineValue(math, "E", 2.718281828459045, 0);
defineValue(math, "LN10", 2.302585092994046, 0);
defineValue(math, "LN2", 0.6931471805599453, 0);
defineValue(math, "LOG10E", 0.4342944819032518, 0);
defineValue(math, "LOG2E", 1.4426950408889634, 0);
defineValue(math, "PI", 3.141592653589793, 0);
defineValue(math, "SQRT1_2", 0.7071067811865476, 0);
defineValue(math, "SQRT2", 1.4142135623730951, 0);
defineValue(math, runtime.SYMBOL_TO_STRING_TAG(), "Math", CONFIGURABLE);
defineGlobal("Math", math);
runtime.MATH_FLOOR(math.floor);
runtime.MATH_ABS(math.abs);
runtime.MATH_IMUL(math.imul);
runtime.MATH_SQRT(math.sqrt);
runtime.MATH_MIN(math.min);
runtime.MATH_MAX(math.max);
