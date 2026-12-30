/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `BigInt`.
 */

const {
	CONFIGURABLE,
	defineConstructor,
	defineMethods,
	defineValue
} = require("./define");
const {
	RangeError,
	SyntaxError,
	TypeError,
	show,
	showDigits
} = require("./errors");
const { isIntegral } = require("./numbers");

const CLASS_BIGINT = 8;
const HINT_NUMBER = 1;
const MAXIMUM_SAFE = 9007199254740991;

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.BIGINT_PROTOTYPE(prototype);

/**
 * `ToBigInt`, of a primitive value.
 * @param {unknown} value a primitive value
 * @returns {bigint} it as a big integer
 */
const primitiveBigInt = (value) => {
	if (typeof value === "bigint") return value;
	if (typeof value === "boolean") return value ? 1n : 0n;
	if (typeof value === "string") {
		const integer = runtime.bigIntOfText(value);
		if (integer === undefined) {
			throw new SyntaxError(`Cannot convert ${showDigits(value)} to a BigInt`);
		}
		return integer;
	}
	throw new TypeError(
		`Cannot convert ${typeof value === "symbol" ? show(value) : value} to a BigInt`
	);
};

/**
 * `ToBigInt`.
 * @param {unknown} value any value
 * @returns {bigint} it as a big integer
 */
const toBigInt = (value) =>
	primitiveBigInt(runtime.toPrimitive(value, HINT_NUMBER));

const BigIntClass = defineConstructor(
	"BigInt",
	1,
	function (value) {
		if (new.target !== undefined) {
			throw new TypeError("BigInt is not a constructor");
		}
		const primitive = runtime.toPrimitive(value, HINT_NUMBER);
		if (typeof primitive !== "number") return primitiveBigInt(primitive);
		if (!isIntegral(primitive)) {
			throw new RangeError(
				`The number ${primitive} cannot be converted to a BigInt because it is not an integer`
			);
		}
		return runtime.bigIntOfNumber(primitive);
	},
	prototype
);

/**
 * `ToIndex`.
 * @param {unknown} value how many bits
 * @returns {number} it as an integer
 */
const toIndex = (value) => {
	const index = runtime.toInteger(value);
	if (index < 0 || index > MAXIMUM_SAFE) {
		throw new RangeError("Invalid value: not (convertible to) a safe integer");
	}
	return index;
};

defineMethods(BigIntClass, {
	asIntN(bits, bigint) {
		const width = toIndex(bits);
		return runtime.wrapBigInt(toBigInt(bigint), width, true);
	},
	asUintN(bits, bigint) {
		const width = toIndex(bits);
		return runtime.wrapBigInt(toBigInt(bigint), width, false);
	}
});

/**
 * @param {unknown} value `this` of a method
 * @param {string} name the method's name
 * @returns {bigint} the big integer it is, or wraps
 */
const bigIntOf = (value, name) => {
	if (typeof value === "bigint") return value;
	if (runtime.classOf(value) !== CLASS_BIGINT) {
		throw new TypeError(
			`BigInt.prototype.${name} requires that 'this' be a BigInt`
		);
	}
	return runtime.dataOf(value);
};

defineMethods(prototype, {
	toLocaleString() {
		const text = runtime.bigIntText(bigIntOf(this, "toLocaleString"), 10);
		const { length } = text;
		const start = runtime.unitAt(text, 0) === 45 ? 1 : 0;
		let grouped = "";
		for (let i = 0; i < length; i++) {
			if (i > start && (length - i) % 3 === 0) grouped += ",";
			grouped += runtime.unitTextAt(text, i);
		}
		return grouped;
	},
	toString() {
		const integer = bigIntOf(this, "toString");
		const given = runtime.argumentList(0)[0];
		const radix = given === undefined ? 10 : runtime.toInteger(given);
		if (radix < 2 || radix > 36) {
			throw new RangeError(
				"toString() radix argument must be between 2 and 36"
			);
		}
		return runtime.bigIntText(integer, radix);
	},
	valueOf() {
		return bigIntOf(this, "valueOf");
	}
});
defineValue(prototype, runtime.SYMBOL_TO_STRING_TAG(), "BigInt", CONFIGURABLE);

module.exports = { BigIntClass, bigIntOf, prototype, toBigInt };
