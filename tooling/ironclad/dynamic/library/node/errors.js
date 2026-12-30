/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The errors of Node.js's own modules: a class of the language with a `code`,
 * worded as Node.js words them.
 */

/**
 * @param {string} text a text
 * @returns {string} what an error shows of it, cut short
 */
const quote = (text) => {
	const cut = text.length > 28 ? `${text.slice(0, 25)}...` : text;
	return cut.includes("'") ? JSON.stringify(cut) : `'${cut}'`;
};

/**
 * @param {unknown} value any value
 * @returns {string} what an error says it received
 */
const received = (value) => {
	if (value === null || value === undefined) return ` Received ${value}`;
	if (typeof value === "function") return ` Received function ${value.name}`;
	if (typeof value === "object") {
		const { constructor } = value;
		if (constructor !== undefined && constructor.name) {
			return ` Received an instance of ${constructor.name}`;
		}
		return ` Received ${require("./util").inspect(value, { depth: -1 })}`;
	}
	const shown =
		typeof value === "string"
			? quote(value)
			: typeof value === "bigint"
				? `${value}n`
				: String(value);
	return ` Received type ${typeof value} (${shown})`;
};

/**
 * @template {Error} T
 * @param {new (message: string) => T} Class its class
 * @param {string} code its code
 * @param {string} message its message
 * @returns {T & { code: string }} the error
 */
const makeError = (Class, code, message) => {
	const error = new Class(message);
	error.code = code;
	return error;
};

const PRIMITIVES = [
	"string",
	"function",
	"number",
	"object",
	"boolean",
	"bigint",
	"symbol"
];

/**
 * @param {string[]} items some words
 * @returns {string} them as a list ending in `or`
 */
const alternatives = (items) =>
	items.length < 3
		? items.join(" or ")
		: `${items.slice(0, -1).join(", ")}, or ${items[items.length - 1]}`;

/**
 * @param {string} name the argument
 * @param {string | string[]} expected the types or classes it may have
 * @param {unknown} value what it is
 * @returns {TypeError} the error saying so
 */
const wrongType = (name, expected, value) => {
	const all = Array.isArray(expected) ? expected : [expected];
	const types = all.filter((item) => PRIMITIVES.includes(item));
	const isClass = (/** @type {string} */ item) =>
		/^[A-Z][A-Za-z0-9]*$/.test(item);
	const classes = all.filter(
		(item) => !PRIMITIVES.includes(item) && isClass(item)
	);
	const others = all.filter(
		(item) => !PRIMITIVES.includes(item) && !isClass(item)
	);
	const parts = [];
	if (types.length > 0) {
		parts.push(
			`${types.length > 1 ? "one of type" : "of type"} ${alternatives(types)}`
		);
	}
	if (classes.length > 0) {
		parts.push(`an instance of ${alternatives(classes)}`);
	}
	if (others.length > 0) {
		parts.push(
			others.length > 1
				? `one of ${alternatives(others)}`
				: `${others[0].toLowerCase() === others[0] ? "" : "an "}${others[0]}`
		);
	}
	const what = name.endsWith(" argument")
		? `The ${name}`
		: `The "${name}" ${name.includes(".") ? "property" : "argument"}`;
	return makeError(
		TypeError,
		"ERR_INVALID_ARG_TYPE",
		`${what} must be ${parts.join(" or ")}.${received(value)}`
	);
};

/**
 * @param {number | bigint} value a number
 * @returns {string} it with a `_` between each three digits
 */
const separated = (value) => {
	const text = String(value);
	let result = "";
	let end = text.length;
	const start = text[0] === "-" ? 1 : 0;
	for (; end >= start + 4; end -= 3) {
		result = `_${text.slice(end - 3, end)}${result}`;
	}
	return `${text.slice(0, end)}${result}`;
};

/**
 * @param {string} name the argument
 * @param {string} range what it may be
 * @param {unknown} value what it is
 * @returns {RangeError} the error saying so
 */
const outOfRange = (name, range, value) => {
	const shown =
		Number.isInteger(value) && Math.abs(value) > 2 ** 32
			? separated(value)
			: typeof value === "bigint"
				? `${value > 2n ** 32n || value < -(2n ** 32n) ? separated(value) : value}n`
				: String(value);
	return makeError(
		RangeError,
		"ERR_OUT_OF_RANGE",
		`The value of "${name}" is out of range. It must be ${range}. Received ${shown}`
	);
};

/**
 * @param {unknown} value an argument
 * @param {string} name its name
 * @returns {void}
 */
const checkString = (value, name) => {
	if (typeof value !== "string") throw wrongType(name, "string", value);
};

/**
 * @param {unknown} value an argument
 * @param {string} name its name
 * @returns {void}
 */
const checkFunction = (value, name) => {
	if (typeof value !== "function") throw wrongType(name, "function", value);
};

/**
 * @param {unknown} value an argument
 * @param {string} name its name
 * @returns {void}
 */
const checkObject = (value, name) => {
	if (value === null || typeof value !== "object" || Array.isArray(value)) {
		throw wrongType(name, "object", value);
	}
};

/**
 * @param {string} name the argument
 * @param {unknown} value what it is
 * @param {string=} reason why it may not be that
 * @returns {TypeError} the error saying so
 */
const invalidValue = (name, value, reason = "is invalid") =>
	makeError(
		TypeError,
		"ERR_INVALID_ARG_VALUE",
		`The ${name.includes(".") ? "property" : "argument"} '${name}' ${reason}. Received ${require("./util").inspect(value)}`
	);

/**
 * @param {unknown=} cause why something was given up
 * @returns {Error} the error saying that it was
 */
const abortError = (cause) => {
	const error = makeError(Error, "ABORT_ERR", "The operation was aborted");
	if (cause !== undefined) {
		Object.defineProperty(error, "cause", {
			value: cause,
			configurable: true,
			enumerable: false,
			writable: true
		});
	}
	error.name = "AbortError";
	return error;
};

/**
 * What Node.js has and the dynamic mode does not, said once it is called.
 * @param {string} name the function or the option
 * @returns {Error} the error saying so
 */
const notSupported = (name) =>
	makeError(
		Error,
		"ERR_FEATURE_UNAVAILABLE_ON_PLATFORM",
		`${name}: the dynamic mode does not have this part of Node.js`
	);

module.exports = {
	abortError,
	checkFunction,
	checkObject,
	checkString,
	invalidValue,
	makeError,
	notSupported,
	outOfRange,
	received,
	wrongType
};
