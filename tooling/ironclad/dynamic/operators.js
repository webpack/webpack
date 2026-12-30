/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The operators of the dynamic mode, by the kinds of their operands. Compiled
 * code handles two numbers itself and calls here for the rest. An operand is
 * kept alive (`protect`) only while another one calls the program back.
 */

/** @import { f64, i32, i64 } from "../ironclad.d.ts" */

const { f64Bits, f64FromBits, load64, low32, store64 } = require("../memory");
const { stringToNumber } = require("../numerals");
const { stringCompare } = require("../strings");
const {
	bigIntArithmetic,
	bigIntText,
	bigIntUnary,
	compareBigInt,
	isBigIntTrue
} = require("./bigints");
const { isView, setViewAt, viewAt } = require("./buffers");
const {
	TAG_BIGINT,
	TAG_BOOLEAN,
	concat,
	flagsOf,
	fromBoolean,
	fromNumber,
	intern,
	isNullish,
	isNumber,
	isObject,
	isString,
	isSymbol,
	lengthOf,
	nullValue,
	numberOf,
	pack,
	sameText,
	tagOf,
	textOf,
	textOfNumber,
	undefinedValue
} = require("./cells");
const { pow } = require("./math");
const {
	callWith,
	chargeStack,
	dataOf,
	elementPlace,
	extraOf,
	fail,
	get,
	getCached,
	getPrototype,
	getPrototypeAt,
	has,
	intrinsic,
	isCallable,
	isFast,
	isTrue,
	protect,
	push,
	set,
	toKey,
	touchPlace,
	unprotect
} = require("./objects");

// The words the language writes: `library/` puts them in the table of intrinsics.
const WORD_UNDEFINED = 64;
const WORD_NULL = 65;
const WORD_TRUE = 66;
const WORD_FALSE = 67;
const WORD_NUMBER = 68;
const WORD_STRING = 69;
const WORD_BOOLEAN = 70;
const WORD_OBJECT = 71;
const WORD_FUNCTION = 72;
const WORD_SYMBOL = 73;
const WORD_BIGINT = 74;
const WORD_DEFAULT = 75;
const WORD_VALUE_OF = 76;
const WORD_TO_STRING = 77;
const KEY_PROTOTYPE = 14;
// Whether a string is the one that names properties: see `cells.js`.
const IS_ATOM = 1;
// A function's flag, beside those of `objects.js`: it is what `bind` returned,
// whose second internal slot is what it calls.
const IS_BOUND = 512;
// The well-known symbols the operators read.
const SYMBOL_TO_PRIMITIVE = 96;
const SYMBOL_HAS_INSTANCE = 97;
// Which hint `ToPrimitive` gives.
const HINT_DEFAULT = 0;
const HINT_NUMBER = 1;
const HINT_STRING = 2;
// What `chargeStack` counts for `toPrimitive` and what it calls.
const PRIMITIVE_CHARGE = 144;

const FAIL_NOT_FUNCTION = 1;
const FAIL_GET_OF_NULLISH = 2;
const FAIL_SET_OF_NULLISH = 3;
const FAIL_READONLY = 4;
const FAIL_SYMBOL_TO_STRING = 11;
const FAIL_SYMBOL_TO_NUMBER = 12;
const FAIL_NO_PRIMITIVE = 13;
const FAIL_STRING_LENGTH = 15;
const FAIL_IN = 20;
const FAIL_INSTANCEOF = 21;
const FAIL_MIXED_BIGINT = 23;
const FAIL_BIGINT_TO_NUMBER = 24;
const FAIL_INSTANCEOF_PROTOTYPE = 25;

// The arithmetic operators.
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
const SHIFT_RIGHT_ZERO = 11;
const ADD = 12;

/**
 * @param {i64} value a value
 * @returns {boolean} whether it is a big integer
 */
function isBigInt(value) {
	return tagOf(value) === TAG_BIGINT;
}

/**
 * @param {i64} value a value
 * @returns {boolean} whether a condition takes it as true
 */
function toBoolean(value) {
	if (isNumber(value)) {
		const number = numberOf(value);
		return number < 0 || number > 0;
	}
	if (tagOf(value) === TAG_BOOLEAN) return isTrue(value);
	if (isString(value)) return lengthOf(value) !== 0;
	if (isNullish(value)) return false;
	return !isBigInt(value) || isBigIntTrue(value);
}

/**
 * @param {i64} value a value
 * @returns {i64} what `typeof` says of it
 */
function typeOf(value) {
	if (isNumber(value)) return intrinsic(WORD_NUMBER);
	if (isString(value)) return intrinsic(WORD_STRING);
	if (isCallable(value)) return intrinsic(WORD_FUNCTION);
	if (isObject(value) || value === nullValue()) return intrinsic(WORD_OBJECT);
	if (tagOf(value) === TAG_BOOLEAN) return intrinsic(WORD_BOOLEAN);
	if (isSymbol(value)) return intrinsic(WORD_SYMBOL);
	if (isBigInt(value)) return intrinsic(WORD_BIGINT);
	return intrinsic(WORD_UNDEFINED);
}

/**
 * @param {i64} value a value
 * @param {i32} hint what is asked for, one of `HINT_*`
 * @returns {i64} it as a primitive value
 */
function toPrimitive(value, hint) {
	if (!isObject(value)) return value;
	const top = chargeStack(PRIMITIVE_CHARGE);
	protect(value);
	const method = get(value, intrinsic(SYMBOL_TO_PRIMITIVE));
	if (!isNullish(method)) {
		if (!isCallable(method)) {
			fail(FAIL_NOT_FUNCTION, undefinedValue(), method);
		}
		const result = callWith(
			method,
			value,
			1,
			intrinsic(
				hint === HINT_DEFAULT
					? WORD_DEFAULT
					: hint === HINT_NUMBER
						? WORD_NUMBER
						: WORD_STRING
			),
			undefinedValue(),
			undefinedValue(),
			undefinedValue()
		);
		if (isObject(result)) fail(FAIL_NO_PRIMITIVE, value, undefinedValue());
		unprotect(top);
		return result;
	}
	const result = ordinaryToPrimitive(value, hint);
	unprotect(top);
	return result;
}

/**
 * @param {i64} value an object
 * @param {i32} hint what is asked for, one of `HINT_*`
 * @returns {i64} what its `valueOf` or its `toString` gives
 */
function ordinaryToPrimitive(value, hint) {
	const top = protect(value);
	for (let i = 0; i < 2; i++) {
		const isText = (hint === HINT_STRING) === (i === 0);
		const convert = get(
			value,
			intrinsic(isText ? WORD_TO_STRING : WORD_VALUE_OF)
		);
		if (isCallable(convert)) {
			const result = callWith(
				convert,
				value,
				0,
				undefinedValue(),
				undefinedValue(),
				undefinedValue(),
				undefinedValue()
			);
			if (!isObject(result)) {
				unprotect(top);
				return result;
			}
		}
	}
	fail(FAIL_NO_PRIMITIVE, value, undefinedValue());
	return value;
}

/**
 * @param {i64} value a primitive value
 * @returns {i64} it as a string
 */
function primitiveText(value) {
	if (isString(value)) return value;
	if (isNumber(value)) return textOfNumber(numberOf(value));
	if (tagOf(value) === TAG_BOOLEAN) {
		return intrinsic(isTrue(value) ? WORD_TRUE : WORD_FALSE);
	}
	if (value === undefinedValue()) return intrinsic(WORD_UNDEFINED);
	if (value === nullValue()) return intrinsic(WORD_NULL);
	if (isBigInt(value)) {
		return bigIntText(value, 10);
	}
	fail(FAIL_SYMBOL_TO_STRING, value, undefinedValue());
	return value;
}

/**
 * `ToString`.
 * @param {i64} value a value
 * @returns {i64} it as a string
 */
function toText(value) {
	return primitiveText(toPrimitive(value, HINT_STRING));
}

/**
 * @param {i64} value a primitive value, no big integer
 * @returns {f64} it as a number
 */
function primitiveNumber(value) {
	if (isNumber(value)) return numberOf(value);
	if (isString(value)) return stringToNumber(textOf(value));
	if (tagOf(value) === TAG_BOOLEAN) return isTrue(value) ? 1 : 0;
	if (value === nullValue()) return 0;
	if (isSymbol(value)) fail(FAIL_SYMBOL_TO_NUMBER, value, undefinedValue());
	if (isBigInt(value)) fail(FAIL_BIGINT_TO_NUMBER, value, undefinedValue());
	return NaN;
}

/**
 * `ToNumber`.
 * @param {i64} value a value
 * @returns {f64} it as a number
 */
function toNumber(value) {
	return primitiveNumber(toPrimitive(value, HINT_NUMBER));
}

/**
 * `ToNumeric`.
 * @param {i64} value a value
 * @returns {i64} it as a number or a big integer
 */
function toNumeric(value) {
	if (isNumber(value)) return value;
	const primitive = toPrimitive(value, HINT_NUMBER);
	return isBigInt(primitive)
		? primitive
		: fromNumber(primitiveNumber(primitive));
}

/**
 * `ToInt32`, whatever the number: the bits WebAssembly's own conversion loses
 * past 2^63 are the double's shifted into place.
 * @param {f64} value a number
 * @returns {i32} its low 32 bits as an integer
 */
function toInt32(value) {
	const direct = value | 0;
	return direct;
}

/**
 * `ToIntegerOrInfinity`.
 * @param {i64} value a value
 * @returns {f64} it as an integer or an infinity
 */
function toInteger(value) {
	const number = toNumber(value);
	if (number !== number) return 0;
	return (number < 0 ? Math.ceil(number) : Math.floor(number)) + 0;
}

/**
 * `ToPropertyKey`.
 * @param {i64} value a value
 * @returns {i64} the key it names
 */
function toPropertyKey(value) {
	const primitive = toPrimitive(value, HINT_STRING);
	return toKey(
		isNumber(primitive) || isSymbol(primitive)
			? primitive
			: primitiveText(primitive)
	);
}

/**
 * C's `fmod`, the remainder `%` gives, exact as no division is.
 * @param {f64} left a number
 * @param {f64} right another
 * @returns {f64} the remainder, its sign that of `left`
 */
function remainder(left, right) {
	if (left !== left || right !== right || right === 0 || left - left !== 0) {
		return NaN;
	}
	const divisor = Math.abs(right);
	let rest = Math.abs(left);
	if (rest < divisor) return left;
	if (rest < 2147483648 && divisor < 2147483648) {
		const whole = rest | 0;
		const by = divisor | 0;
		if (whole === rest && by === divisor) {
			return copySign(whole % by, left);
		}
	}
	while (rest >= divisor) {
		// The divisor times the greatest power of two that still fits: exact.
		const shift =
			(low32(f64Bits(rest) >> BigInt(52)) & 2047) -
			(low32(f64Bits(divisor) >> BigInt(52)) & 2047);
		let step = divisor;
		if (shift > 0 && divisor >= 2.2250738585072014e-308) {
			step = f64FromBits(f64Bits(divisor) + (BigInt(shift) << BigInt(52)));
			if (step > rest) step /= 2;
		} else {
			while (step + step <= rest) step += step;
		}
		rest -= step;
	}
	return copySign(rest, left);
}

/**
 * @param {f64} value a number, not negative
 * @param {f64} sign another
 * @returns {f64} it with the other's sign
 */
function copySign(value, sign) {
	return f64Bits(sign) < BigInt(0) ? -value : value;
}

/**
 * `+` of any two values.
 * @param {i64} left a value
 * @param {i64} right another
 * @returns {i64} their sum, or both joined as strings
 */
function add(left, right) {
	if (isString(left) && isString(right)) return join(left, right);
	const top = protect(right);
	const first = toPrimitive(left, HINT_DEFAULT);
	protect(first);
	const second = toPrimitive(right, HINT_DEFAULT);
	unprotect(top);
	if (isString(first) || isString(second)) {
		return join(primitiveText(first), primitiveText(second));
	}
	return arithmetic(ADD, first, second);
}

/**
 * @param {i64} left a string
 * @param {i64} right another
 * @returns {i64} both joined
 */
function join(left, right) {
	const joined = concat(left, right);
	if (joined === undefinedValue()) {
		fail(FAIL_STRING_LENGTH, joined, undefinedValue());
	}
	return joined;
}

/**
 * An arithmetic operator on any two values.
 * @param {i32} operator which one
 * @param {i64} left a value
 * @param {i64} right another
 * @returns {i64} the result
 */
function arithmetic(operator, left, right) {
	const top = protect(right);
	const first = toNumeric(left);
	protect(first);
	const second = toNumeric(right);
	unprotect(top);
	if (isBigInt(first) || isBigInt(second)) {
		if (!isBigInt(first) || !isBigInt(second)) {
			fail(FAIL_MIXED_BIGINT, first, second);
		}
		return bigIntArithmetic(operator, first, second);
	}
	return fromNumber(compute(operator, numberOf(first), numberOf(second)));
}

/**
 * @param {i32} operator an arithmetic operator
 * @param {f64} left a number
 * @param {f64} right another
 * @returns {f64} the result
 */
function compute(operator, left, right) {
	if (operator === ADD) return left + right;
	if (operator === SUBTRACT) return left - right;
	if (operator === MULTIPLY) return left * right;
	if (operator === DIVIDE) return left / right;
	if (operator === REMAINDER) return remainder(left, right);
	if (operator === POWER) return pow(left, right);
	const first = toInt32(left);
	const second = toInt32(right);
	if (operator === AND) return first & second;
	if (operator === OR) return first | second;
	if (operator === XOR) return first ^ second;
	if (operator === SHIFT_LEFT) return first << second;
	if (operator === SHIFT_RIGHT) return first >> second;
	if (operator === SHIFT_RIGHT_ZERO) return first >>> second;
	return NaN;
}

/**
 * `-`, `~`, `++` and `--` of a big integer.
 * @param {i32} operator `1` to negate, `2` for `~`, `3` for `++`, `4` for `--`
 * @param {i64} value a value of `toNumeric`
 * @returns {i64} the result
 */
function unary(operator, value) {
	if (isBigInt(value)) {
		return bigIntUnary(operator, value);
	}
	const number = numberOf(value);
	return fromNumber(
		operator === 1
			? -number
			: operator === 2
				? ~toInt32(number)
				: operator === 3
					? number + 1
					: number - 1
	);
}

/**
 * `===`.
 * @param {i64} left a value
 * @param {i64} right another
 * @returns {boolean} whether they are equal
 */
function strictEquals(left, right) {
	if (isNumber(left)) return numberOf(left) === numberOf(right);
	if (left === right) return true;
	if (isString(left)) return isString(right) && hasText(left, right);
	return isBigInt(left) && isBigInt(right) && compareBigInt(left, right) === 0;
}

/**
 * @param {i64} first a string
 * @param {i64} second another
 * @returns {boolean} whether they have the same units
 */
function hasText(first, second) {
	return (
		lengthOf(first) === lengthOf(second) &&
		sameText(textOf(first), textOf(second))
	);
}

/**
 * @param {i64} value any value
 * @param {i64} text an atom
 * @returns {boolean} whether they are the same string
 */
function isAtom(value, text) {
	return (
		isString(value) &&
		(flagsOf(low32(value)) & IS_ATOM) === 0 &&
		hasText(value, text)
	);
}

/**
 * `==`.
 * @param {i64} left a value
 * @param {i64} right another
 * @returns {boolean} whether they are equal once converted
 */
function looseEquals(left, right) {
	if (isNullish(left)) return isNullish(right);
	if (isNullish(right)) return false;
	if (isObject(left) && isObject(right)) return left === right;
	const top = protect(right);
	const first = toPrimitive(left, HINT_DEFAULT);
	protect(first);
	const second = toPrimitive(right, HINT_DEFAULT);
	unprotect(top);
	if (isNumber(first) && isNumber(second)) {
		return numberOf(first) === numberOf(second);
	}
	if (tagOf(first) === tagOf(second)) return strictEquals(first, second);
	if (isNullish(first) || isNullish(second)) return false;
	if (isSymbol(first) || isSymbol(second)) return false;
	if (isBigInt(first) || isBigInt(second)) {
		return (
			compareBigInt(
				tagOf(first) === TAG_BOOLEAN
					? fromNumber(primitiveNumber(first))
					: first,
				tagOf(second) === TAG_BOOLEAN
					? fromNumber(primitiveNumber(second))
					: second
			) === 0
		);
	}
	return primitiveNumber(first) === primitiveNumber(second);
}

/**
 * `<`, `<=`, `>` and `>=`.
 * @param {i32} operator `1`, `2`, `3` or `4`, in that order
 * @param {i64} left a value
 * @param {i64} right another
 * @returns {boolean} whether it holds
 */
function compare(operator, left, right) {
	const top = protect(right);
	const first = toPrimitive(left, HINT_NUMBER);
	protect(first);
	const second = toPrimitive(right, HINT_NUMBER);
	unprotect(top);
	/** @type {f64} */
	let order = 0;
	if (isString(first) && isString(second)) {
		order = stringCompare(textOf(first), textOf(second));
	} else if (isBigInt(first) || isBigInt(second)) {
		const isText = isString(first) || isString(second);
		order = compareBigInt(
			isText || isBigInt(first) ? first : fromNumber(primitiveNumber(first)),
			isText || isBigInt(second) ? second : fromNumber(primitiveNumber(second))
		);
		if (order === 2) return false;
	} else {
		const firstNumber = primitiveNumber(first);
		const secondNumber = primitiveNumber(second);
		if (firstNumber !== firstNumber || secondNumber !== secondNumber) {
			return false;
		}
		order =
			firstNumber < secondNumber ? -1 : firstNumber > secondNumber ? 1 : 0;
	}
	if (operator === 1) return order < 0;
	if (operator === 2) return order <= 0;
	if (operator === 3) return order > 0;
	return order >= 0;
}

/**
 * @param {i64} value any value
 * @param {i64} target what follows `instanceof`
 * @returns {boolean} whether it is an instance
 */
function instanceOf(value, target) {
	if (!isObject(target)) fail(FAIL_INSTANCEOF, target, undefinedValue());
	const top = protect(value);
	protect(target);
	const method = get(target, intrinsic(SYMBOL_HAS_INSTANCE));
	let is = false;
	if (isNullish(method)) {
		if (!isCallable(target)) fail(FAIL_INSTANCEOF, target, undefinedValue());
		is = ordinaryHasInstance(target, value);
	} else {
		if (!isCallable(method)) {
			fail(FAIL_NOT_FUNCTION, undefinedValue(), method);
		}
		is = toBoolean(
			callWith(
				method,
				target,
				1,
				value,
				undefinedValue(),
				undefinedValue(),
				undefinedValue()
			)
		);
	}
	unprotect(top);
	return is;
}

/**
 * @param {i64} target a value, a constructor or not
 * @param {i64} value another
 * @returns {boolean} whether its prototypes include the constructor's
 */
function ordinaryHasInstance(target, value) {
	if (!isCallable(target)) return false;
	if ((flagsOf(low32(target)) & IS_BOUND) !== 0) {
		return instanceOf(value, extraOf(target));
	}
	if (!isObject(value)) return false;
	const top = protect(value);
	const prototype = get(target, intrinsic(KEY_PROTOTYPE));
	if (!isObject(prototype)) {
		fail(FAIL_INSTANCEOF_PROTOTYPE, prototype, undefinedValue());
	}
	protect(prototype);
	let above = getPrototype(value);
	for (let steps = 1; isObject(above); steps++) {
		if (above === prototype) {
			unprotect(top);
			return true;
		}
		above = getPrototypeAt(above, steps);
	}
	unprotect(top);
	return false;
}

/**
 * `in`.
 * @param {i64} name a property's name
 * @param {i64} value what may have it
 * @returns {boolean} whether it does
 */
function isIn(name, value) {
	if (!isObject(value)) fail(FAIL_IN, name, value);
	const top = protect(value);
	const key = toPropertyKey(name);
	const does = has(value, key);
	unprotect(top);
	return does;
}

/**
 * @param {i64} value any value
 * @param {i64} name a property's name
 * @returns {i64} its value
 */
function getValue(value, name) {
	if (isNumber(name) && isView(value)) return viewAt(value, numberOf(name));
	const place = elementPlace(value, name);
	if (place !== 0) return load64(place);
	if (isNullish(value)) fail(FAIL_GET_OF_NULLISH, value, name);
	if (isString(name)) {
		const key = toKey(name);
		return isNumber(key) ? get(value, key) : getCached(value, key, 0);
	}
	if (isNumber(name)) return get(value, toKey(name));
	const top = protect(value);
	const key = toPropertyKey(name);
	protect(key);
	const held = get(value, key);
	unprotect(top);
	return held;
}

/**
 * @param {i64} value any value
 * @param {i64} name a property's name
 * @param {i64} held its new value
 * @param {i32} strict `1` when failing throws
 * @returns {void}
 */
function setValue(value, name, held, strict) {
	const place = elementPlace(value, name);
	if (place !== 0) {
		touchPlace(low32(value));
		store64(place, held);
		return;
	}
	if (isNumber(name) && isView(value)) {
		if (!setViewAt(value, numberOf(name), held) && strict !== 0) {
			fail(FAIL_READONLY, name, value);
		}
		return;
	}
	if (
		isNumber(name) &&
		isFast(value) &&
		numberOf(dataOf(value)) === numberOf(name)
	) {
		push(value, held);
		return;
	}
	if (isNumber(name) || isString(name)) {
		set(value, toKey(name), held, strict);
		return;
	}
	if (isNullish(value)) fail(FAIL_SET_OF_NULLISH, value, name);
	const top = protect(value);
	protect(held);
	const key = toPropertyKey(name);
	unprotect(top);
	set(value, key, held, strict);
}

/**
 * @param {i64} value a string or a value to intern
 * @returns {i64} the atom with its units
 */
function atomOf(value) {
	return intern(value);
}

/**
 * @param {boolean} value a boolean
 * @returns {i64} it as a value
 */
function booleanValue(value) {
	return fromBoolean(value);
}

/**
 * @param {i64} value a value
 * @returns {i64} its internal tag, for `library/`
 */
function internal(value) {
	return pack(0x7ff1, low32(value));
}

/**
 * @param {i64} method a method
 * @returns {i64} the prototype of its home object, where `super` looks
 */
function superOf(method) {
	return getPrototype(extraOf(method));
}

module.exports = {
	add,
	arithmetic,
	atomOf,
	booleanValue,
	compare,
	getValue,
	instanceOf,
	internal,
	isAtom,
	isBigInt,
	isIn,
	join,
	looseEquals,
	ordinaryHasInstance,
	ordinaryToPrimitive,
	primitiveNumber,
	primitiveText,
	remainder,
	setValue,
	strictEquals,
	superOf,
	toBoolean,
	toInt32,
	toInteger,
	toNumber,
	toNumeric,
	toPrimitive,
	toPropertyKey,
	toText,
	typeOf,
	unary
};
