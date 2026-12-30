/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Number`, its prototype and the global functions and constants of numbers.
 */

const {
	HIDDEN,
	defineConstructor,
	defineGlobal,
	defineMethods,
	defineValue
} = require("./define");
const { RangeError, TypeError } = require("./errors");

const NUMBER_PROTOTYPE = 4;
const CLASS_NUMBER = 5;
const INFINITY = 1 / 0;
const NOT_A_NUMBER = runtime.toNumber(undefined);
const MAXIMUM_SAFE = 9007199254740991;
// From here on, `toFixed` and `toString` write an exponent.
const MOST_PLAIN = 1e21;

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), CLASS_NUMBER);
runtime.setData(prototype, 0);
runtime.NUMBER_PROTOTYPE(prototype);

/**
 * @param {unknown} value `this` of a method
 * @param {string} name the method's name
 * @returns {number} the number it is, or wraps
 */
const numberOf = (value, name) => {
	if (typeof value === "number") return value;
	if (runtime.classOf(value) !== CLASS_NUMBER) {
		throw new TypeError(
			`Number.prototype.${name} requires that 'this' be a Number`
		);
	}
	return runtime.dataOf(value);
};

const NumberClass = defineConstructor(
	"Number",
	1,
	function (value) {
		let number = 0;
		if (runtime.argumentCount() > 0) {
			const numeric = runtime.toNumeric(value);
			number =
				typeof numeric === "bigint" ? runtime.numberOfBigInt(numeric) : numeric;
		}
		if (new.target === undefined) return number;
		const object = runtime.createFrom(
			new.target,
			NUMBER_PROTOTYPE,
			CLASS_NUMBER
		);
		runtime.setData(object, number);
		return object;
	},
	prototype
);

defineValue(NumberClass, "MAX_SAFE_INTEGER", MAXIMUM_SAFE, 0);
defineValue(NumberClass, "MIN_SAFE_INTEGER", -MAXIMUM_SAFE, 0);
defineValue(NumberClass, "MAX_VALUE", 1.7976931348623157e308, 0);
defineValue(NumberClass, "MIN_VALUE", 5e-324, 0);
defineValue(NumberClass, "EPSILON", 2.220446049250313e-16, 0);
defineValue(NumberClass, "POSITIVE_INFINITY", INFINITY, 0);
defineValue(NumberClass, "NEGATIVE_INFINITY", -INFINITY, 0);
defineValue(NumberClass, "NaN", NOT_A_NUMBER, 0);

/**
 * @param {unknown} value any value
 * @returns {boolean} whether it is a finite number
 */
const isFiniteNumber = (value) =>
	typeof value === "number" && value < INFINITY && value > -INFINITY;

/**
 * @param {unknown} value any value
 * @returns {boolean} whether it is a number without a fraction
 */
const isIntegral = (value) =>
	isFiniteNumber(value) && runtime.toInteger(value) === value;

defineMethods(NumberClass, {
	isFinite(number) {
		return isFiniteNumber(number);
	},
	isInteger(number) {
		return isIntegral(number);
	},
	isNaN(number) {
		return typeof number === "number" && number !== number;
	},
	isSafeInteger(number) {
		return (
			isIntegral(number) && number <= MAXIMUM_SAFE && number >= -MAXIMUM_SAFE
		);
	}
});

const functions = {
	isFinite(number) {
		return isFiniteNumber(runtime.toNumber(number));
	},
	isNaN(number) {
		const value = runtime.toNumber(number);
		return value !== value;
	},
	parseFloat(string) {
		return typeof string === "number" && string !== 0
			? string
			: runtime.parseDecimalText(runtime.toText(string));
	},
	parseInt(string, radix) {
		const text = runtime.toText(string);
		return runtime.parseIntegerText(text, runtime.toNumber(radix) | 0);
	}
};
defineMethods(runtime.GLOBAL_OBJECT(), functions);
defineValue(NumberClass, "parseFloat", functions.parseFloat, HIDDEN);
defineValue(NumberClass, "parseInt", functions.parseInt, HIDDEN);

/**
 * @param {string} written what `toString` or `toPrecision` writes of a finite number above zero
 * @returns {{ digits: string, point: number }} its digits from the first above zero, and how many of them are before the point
 */
const decimalOf = (written) => {
	const length = written.length;
	let digits = "";
	let point = 0;
	let isPast = false;
	for (let at = 0; at < length; at++) {
		const unit = runtime.unitAt(written, at);
		if (unit === 46) {
			isPast = true;
		} else if (unit === 101) {
			point += runtime.toNumber(runtime.sliceText(written, at + 1, length));
			break;
		} else if (unit !== 48 || digits !== "") {
			digits += runtime.unitTextAt(written, at);
			if (!isPast) point++;
		} else if (isPast) {
			point--;
		}
	}
	return { digits, point };
};

/**
 * @param {string} text some digits
 * @returns {number} how many are left without the zeros at their end
 */
const lengthWithoutZeros = (text) => {
	let length = text.length;
	while (length > 0 && runtime.unitAt(text, length - 1) === 48) length--;
	return length;
};

/**
 * @param {number} number a finite number
 * @param {number} digits how many digits after the point, below zero for the fewest that tell it apart
 * @returns {string} it with an exponent, whatever its size
 */
const exponentialText = (number, digits) => {
	const magnitude = number < 0 ? -number : number;
	let significant;
	let exponent = 0;
	if (number === 0) {
		significant = runtime.repeatText("0", digits < 0 ? 1 : digits + 1);
	} else {
		const decimal = decimalOf(
			digits < 0 ? `${magnitude}` : runtime.precisionText(magnitude, digits + 1)
		);
		significant = decimal.digits;
		exponent = decimal.point - 1;
		if (digits < 0) {
			significant = runtime.sliceText(
				significant,
				0,
				lengthWithoutZeros(significant)
			);
		}
	}
	const count = significant.length;
	const first = runtime.unitTextAt(significant, 0);
	const rest = count > 1 ? `.${runtime.sliceText(significant, 1, count)}` : "";
	const sign = exponent < 0 ? "-" : "+";
	const size = exponent < 0 ? -exponent : exponent;
	return `${number < 0 ? "-" : ""}${first}${rest}e${sign}${size}`;
};

/**
 * As the `en-US` locale writes numbers: groups of three digits, and three
 * digits at most after the point, half a unit there going up.
 * @param {number} number a finite number
 * @returns {string} it in that form
 */
const groupedText = (number) => {
	const sign = number < 0 || 1 / number < 0 ? "-" : "";
	const magnitude = number < 0 ? -number : number;
	// Below this it is written `0`, and its digits are of no use.
	const decimal =
		magnitude < 0.0005 ? { digits: "", point: 0 } : decimalOf(`${magnitude}`);
	let { digits, point } = decimal;
	if (digits.length > point + 3) {
		// Round the digits as an integer of thousandths.
		const isUp = runtime.unitAt(digits, point + 3) >= 53;
		const kept = runtime.toNumber(
			`0${runtime.sliceText(digits, 0, point + 3)}`
		);
		digits = `${isUp ? kept + 1 : kept}`;
		point = digits.length - 3;
	}
	if (point < 0) digits = runtime.repeatText("0", -point) + digits;
	const integral = point > 0 ? point : 0;
	if (digits.length < integral) {
		digits += runtime.repeatText("0", integral - digits.length);
	}
	let text = integral === 0 ? "0" : "";
	for (let i = 0; i < integral; i++) {
		if (i > 0 && (integral - i) % 3 === 0) text += ",";
		text += runtime.unitTextAt(digits, i);
	}
	const end = lengthWithoutZeros(digits);
	const rest =
		end > integral ? `.${runtime.sliceText(digits, integral, end)}` : "";
	return `${sign}${text}${rest}`;
};

defineMethods(prototype, {
	toExponential(fractionDigits) {
		const number = numberOf(this, "toExponential");
		const digits = runtime.toInteger(fractionDigits);
		if (!isFiniteNumber(number)) return `${number}`;
		if (digits < 0 || digits > 100) {
			throw new RangeError(
				"toExponential() argument must be between 0 and 100"
			);
		}
		return exponentialText(number, fractionDigits === undefined ? -1 : digits);
	},
	toFixed(digits) {
		const number = numberOf(this, "toFixed");
		const count = runtime.toInteger(digits);
		if (count < 0 || count > 100) {
			throw new RangeError(
				"toFixed() digits argument must be between 0 and 100"
			);
		}
		return number < MOST_PLAIN && number > -MOST_PLAIN
			? runtime.fixedText(number, count)
			: `${number}`;
	},
	toPrecision(precision) {
		const number = numberOf(this, "toPrecision");
		if (precision === undefined) return `${number}`;
		const digits = runtime.toInteger(precision);
		if (!isFiniteNumber(number)) return `${number}`;
		if (digits < 1 || digits > 100) {
			throw new RangeError("toPrecision() argument must be between 1 and 100");
		}
		return runtime.precisionText(number, digits);
	},
	toString(radix) {
		const number = numberOf(this, "toString");
		const base = radix === undefined ? 10 : runtime.toInteger(radix);
		if (base < 2 || base > 36) {
			throw new RangeError(
				"toString() radix argument must be between 2 and 36"
			);
		}
		return base === 10 ? `${number}` : runtime.radixText(number, base);
	},
	toLocaleString() {
		const number = numberOf(this, "toLocaleString");
		if (number !== number) return "NaN";
		if (!isFiniteNumber(number)) return number < 0 ? "-∞" : "∞";
		return groupedText(number);
	},
	valueOf() {
		return numberOf(this, "valueOf");
	}
});
const global = runtime.GLOBAL_OBJECT();
defineValue(global, "NaN", NOT_A_NUMBER, 0);
defineValue(global, "Infinity", INFINITY, 0);
defineValue(global, "undefined", undefined, 0);
defineGlobal("globalThis", global);

module.exports = { isFiniteNumber, isIntegral, numberOf, prototype };
