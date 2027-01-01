/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What a checker type's text says of how its values are held: shared by the
 * checker, the compiler and `instantiate.js`, which runs without the two.
 */

// A number or boolean union with one string, `f64 | "latest"` or `bool | "never"`.
const LITERAL_UNION = /^(f64|bool) \| "([^"\\]*)"$/;

// A number, a string and perhaps one record or class: one NaN-boxed double.
const BOXED = /^f64 \| string(?: \| (bool))?(?: \| ([^|()]+))?$/;

// How a `T | undefined` marks `undefined` where `T` is no pointer: a number
// outside an integer's range, a NaN no arithmetic makes, `2` for a boolean. A
// `NonZeroI32` is left out: like a pointer, it keeps `0` for it.
const OPTIONAL_INTEGERS = new Set(["i8", "i16", "i32", "u8", "u16", "u32"]);

const ABSENT_INTEGER = BigInt(4294967296);

const ABSENT_FLOAT_BITS = BigInt("0x7ff4000000000001");

// A boxed value's string and record: a pointer in a NaN of its own, as an
// engine boxes a JavaScript value; its number is the double itself.
const BOXED_BOOL = 0x7ff3;

const BOXED_STRING = 0x7ff6;

const BOXED_POINTER = 0x7ff7;

const ABSENT_BOOL = 2;

// What `Math` computes that WebAssembly has no instruction for, imported from the host's.
const HOST_MATH = new Set([
	"acos",
	"acosh",
	"asin",
	"asinh",
	"atan",
	"atan2",
	"atanh",
	"cbrt",
	"cos",
	"cosh",
	"exp",
	"expm1",
	"hypot",
	"log",
	"log10",
	"log1p",
	"log2",
	"pow",
	"sin",
	"sinh",
	"tan",
	"tanh"
]);

// The handle of an empty object a host gives no property of: a parameter's `= {}`
// where a call leaves it out.
const EMPTY_HANDLE = -1;

/**
 * @param {string | null} type a type
 * @returns {string | null} its element type when it is an `Array<T>`, else `null`
 */
const listElement = (type) =>
	type !== null && type.startsWith("Array<") && type.endsWith(">")
		? type.slice(6, -1)
		: null;

/**
 * @param {string} type a type
 * @returns {string | null} the string of a number or boolean union with one, `"latest"` of `f64 | "latest"`, kept apart by a value of its own, else `null`
 */
const unionLiteralOf = (type) => {
	const found = LITERAL_UNION.exec(type);
	return found === null ? null : found[2];
};

/**
 * @param {string} type a type
 * @returns {string | null} the string of a number union with one, `f64 | "latest"`, kept apart by its own NaN, else `null`
 */
const floatLiteralOf = (type) => {
	const found = LITERAL_UNION.exec(type);
	return found === null || found[1] !== "f64" ? null : found[2];
};

/**
 * @param {string | null} type a type
 * @returns {{ bool: boolean, pointer: string | null } | null} whether `f64 | string | bool | R` may hold a boolean and the record or class it may hold, as JavaScript's own values are held, else `null`
 */
const boxedOf = (type) => {
	if (type === null) return null;
	const found = BOXED.exec(type);
	if (found === null || found[2] === "undefined" || found[2] === "null") {
		return null;
	}
	return { bool: found[1] !== undefined, pointer: found[2] || null };
};

/**
 * @param {string} type a type
 * @returns {string[]} the record or class of each value of several types in it, `Array<f64 | string | R>`
 */
const boxedPointersIn = (type) =>
	Array.from(
		type.matchAll(/f64 \| string(?: \| bool)? \| ([\w$#.]+)/g),
		([, held]) => held
	).filter(
		(held) => held !== "bool" && held !== "undefined" && held !== "null"
	);

/**
 * @param {string | null} type a type
 * @returns {{ list: string, fn: string } | null} the array and the function of `Array<T> | (F)`, as `onToken` takes either, else `null`
 */
const arrayOrFunctionOf = (type) => {
	if (type === null || !type.startsWith("Array<") || !type.endsWith(")")) {
		return null;
	}
	let depth = 0;
	for (let i = 0; i < type.length; i++) {
		if (type[i] === "<") {
			depth++;
		} else if (type[i] === ">" && --depth === 0) {
			return type.startsWith(" | (", i + 1)
				? { list: type.slice(0, i + 1), fn: type.slice(i + 5, -1) }
				: null;
		}
	}
	return null;
};

/**
 * @param {string | null} type a type
 * @returns {string | null} the class of `bool | C`, one pointer whose spare values are `undefined`, `true` and `false`, else `null`
 */
const boolClassOf = (type) => {
	const found =
		type === null ? null : /^bool \| ([A-Za-z_$][\w$]*)$/.exec(type);
	// `bool | undefined` is a boolean that may be absent, no class
	return found === null || found[1] === "undefined" || found[1] === "null"
		? null
		: found[1];
};

/**
 * @param {string} type a type
 * @returns {boolean} whether it is a function type, whose `| undefined` belongs to what it returns, as TypeScript reads it
 */
const isFunctionText = (type) => {
	if (type[0] !== "(") return false;
	let depth = 0;
	for (let i = 0; i < type.length; i++) {
		if (type[i] === "(") {
			depth++;
		} else if (type[i] === ")" && --depth === 0) {
			return type.startsWith(" =>", i + 1);
		}
	}
	return false;
};

/**
 * @param {string} type a type
 * @param {string=} absent what it may be too, written after it
 * @returns {string} it, or absent: a function type goes in parentheses
 */
const optionalOf = (type, absent = " | undefined") =>
	isFunctionText(type) ? `(${type})${absent}` : `${type}${absent}`;

/**
 * @param {string} type a map's value type
 * @returns {string} what a key's value is where the map may have none
 */
const entryOf = (type) =>
	type.endsWith(" | undefined") ? type : optionalOf(type);

/**
 * @param {string} type an array's item type
 * @returns {boolean} whether an array of it is copied to and from a host's
 */
const isLentItem = (type) =>
	/^(?:NonZeroI32|bool|f64|i16|i32|i8|string|u16|u32|u8)$/.test(type);

/**
 * @param {string | null} type a type
 * @returns {string | null} what it holds when it is `T | undefined` or `T | null`, else `null`
 */
const optionalBase = (type) =>
	type === null || isFunctionText(type)
		? null
		: unionLiteralOf(type) !== null
			? /** @type {RegExpExecArray} */ (LITERAL_UNION.exec(type))[1]
			: type.endsWith(" | null | undefined")
				? withoutParentheses(type.slice(0, -19))
				: type.endsWith(" | undefined")
					? withoutParentheses(type.slice(0, -12))
					: type.endsWith(" | null")
						? withoutParentheses(type.slice(0, -7))
						: null;

/**
 * @param {string | null} type a type
 * @returns {string | null} it, or what it holds when it is `T | undefined`
 */
const unwrapped = (type) => {
	const base = optionalBase(type);
	return base === null ? type : base;
};

/**
 * @param {string} type a type
 * @returns {boolean} whether one pair of parentheses holds all of it
 */
const wrapped = (type) => {
	let depth = 0;
	for (let i = 0; i < type.length - 1; i++) {
		if (type[i] === "(") depth++;
		else if (type[i] === ")") depth--;
		if (depth === 0) return false;
	}
	return depth === 1 && type.endsWith(")");
};

/**
 * @param {string} type a type
 * @returns {string} it without the parentheses around it, as a function type takes in a union
 */
const withoutParentheses = (type) => (wrapped(type) ? type.slice(1, -1) : type);

/**
 * @param {string} element an array's element type
 * @returns {number} the bytes each item takes: 8 for 64-bit values, 4 for the rest
 */
const slotOf = (element) => {
	// A `T | undefined` of a number takes eight bytes, an `i64` or `f64`.
	const base = optionalBase(element);
	if (base !== null) {
		return isFloatHeld(base) ||
			OPTIONAL_INTEGERS.has(base) ||
			arrayOrFunctionOf(base) !== null ||
			base.startsWith("(")
			? 8
			: 4;
	}
	// A function value, an `i64`, takes eight too, as a function or an array does.
	return element.endsWith("64") ||
		(element !== "f32" && isFloatHeld(element)) ||
		element.startsWith("(") ||
		arrayOrFunctionOf(element) !== null
		? 8
		: 4;
};

/**
 * @param {string} text the string of a number union, `"latest"` of `f64 | "latest"`
 * @returns {bigint} the NaN that stands for it: no arithmetic makes one, nor `undefined`'s
 */
const literalFloatBits = (text) => {
	let hash = 2166136261;
	for (let i = 0; i < text.length; i++) {
		hash = Math.imul(hash ^ text.charCodeAt(i), 16777619) >>> 0;
	}
	return BigInt("0x7ff5000000000000") + BigInt(hash);
};

/**
 * @param {string} type a type
 * @returns {boolean} whether it is held in an `f64`: a float, a number union with a string, or either that may be `undefined`
 */
const isFloatHeld = (type) =>
	type === "f64" ||
	type === "f32" ||
	boxedOf(type) !== null ||
	boxedOf(optionalBase(type)) !== null ||
	floatLiteralOf(type) !== null ||
	(optionalBase(type) !== null &&
		floatLiteralOf(/** @type {string} */ (optionalBase(type))) !== null);

/**
 * @param {string} type a type a host gives
 * @returns {boolean} whether it crosses as an `f64`'s bits: a NaN of its own may not survive JavaScript
 */
const isBitsAcross = (type) => {
	if (type === "f64" || type === "f32") return false;
	const base = optionalBase(type);
	return isFloatHeld(type) || base === "f64" || base === "f32";
};

/**
 * @param {string} type a type
 * @returns {boolean} whether it is a boolean union with a string, or that may be `undefined`
 */
const isBoolLiteral = (type) => {
	const base = optionalBase(type);
	return /^bool \| "/.test(type) || (base !== null && /^bool \| "/.test(base));
};

module.exports = {
	ABSENT_BOOL,
	ABSENT_FLOAT_BITS,
	ABSENT_INTEGER,
	BOXED_BOOL,
	BOXED_POINTER,
	BOXED_STRING,
	EMPTY_HANDLE,
	HOST_MATH,
	OPTIONAL_INTEGERS,
	arrayOrFunctionOf,
	boolClassOf,
	boxedOf,
	boxedPointersIn,
	entryOf,
	floatLiteralOf,
	isBitsAcross,
	isBoolLiteral,
	isFloatHeld,
	isLentItem,
	listElement,
	literalFloatBits,
	optionalBase,
	optionalOf,
	slotOf,
	unionLiteralOf,
	unwrapped,
	wrapped
};
