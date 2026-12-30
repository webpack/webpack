/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `structuredClone`: a copy of data, with its cycles.
 */

const { makeError } = require("./errors");
const { DOMException } = require("./event-target");
const types = require("./types");

const ERRORS = {
	EvalError,
	RangeError,
	ReferenceError,
	SyntaxError,
	TypeError,
	URIError
};

/**
 * @param {unknown} value what cannot be copied
 * @returns {DOMException} the error saying so
 */
const refused = (value) => {
	const shown =
		typeof value === "symbol" || typeof value === "function"
			? String(value)
			: `#<${value.constructor ? value.constructor.name : "Object"}>`;
	return new DOMException(`${shown} could not be cloned.`, "DataCloneError");
};

/**
 * @param {unknown} value a value
 * @param {Map<object, object>} seen the copies made so far
 * @returns {unknown} a copy of it
 */
const copyOf = (value, seen) => {
	if (typeof value === "symbol" || typeof value === "function") {
		throw refused(value);
	}
	if (value === null || typeof value !== "object") return value;
	const known = seen.get(value);
	if (known !== undefined) return known;
	const keep = (/** @type {object} */ copy) => {
		seen.set(value, copy);
		return copy;
	};
	if (types.isBoxedPrimitive(value)) {
		if (types.isSymbolObject(value)) throw refused(value);
		return keep(new Object(value.valueOf()));
	}
	if (types.isDate(value)) return keep(new Date(value));
	if (types.isRegExp(value)) return keep(new RegExp(value.source, value.flags));
	if (types.isSharedArrayBuffer(value)) return keep(value);
	if (types.isArrayBuffer(value)) {
		return keep(ArrayBuffer.prototype.slice.call(value, 0));
	}
	if (ArrayBuffer.isView(value)) {
		const buffer = copyOf(value.buffer, seen);
		const { constructor } = types.isDataView(value)
			? DataView.prototype
			: // A `Buffer` comes back as the plain class.
				globalThis[value[Symbol.toStringTag]].prototype;
		return keep(
			new constructor(
				buffer,
				value.byteOffset,
				types.isDataView(value) ? value.byteLength : value.length
			)
		);
	}
	if (types.isMap(value)) {
		const copy = keep(new Map());
		for (const [key, item] of value) {
			copy.set(copyOf(key, seen), copyOf(item, seen));
		}
		return copy;
	}
	if (types.isSet(value)) {
		const copy = keep(new Set());
		for (const item of value) copy.add(copyOf(item, seen));
		return copy;
	}
	if (types.isNativeError(value)) {
		const Class = ERRORS[value.name] || Error;
		const made = keep(new Class(`${value.message}`));
		if (typeof value.stack === "string") made.stack = value.stack;
		if ("cause" in value) {
			Object.defineProperty(made, "cause", {
				value: copyOf(value.cause, seen),
				configurable: true,
				writable: true
			});
		}
		return made;
	}
	if (
		types.isPromise(value) ||
		types.isProxy(value) ||
		types.isWeakMap(value) ||
		types.isWeakSet(value) ||
		types.isGeneratorObject(value)
	) {
		throw refused(value);
	}
	const copy = keep(
		Array.isArray(value) ? Object.assign([], { length: value.length }) : {}
	);
	for (const key of Object.keys(value)) {
		Object.defineProperty(copy, key, {
			value: copyOf(value[key], seen),
			configurable: true,
			enumerable: true,
			writable: true
		});
	}
	return copy;
};

/**
 * @param {unknown} value a value
 * @param {{ transfer?: ArrayBuffer[] }=} options the buffers that move to the copy
 * @returns {unknown} a copy of it
 */
const structuredClone = function (value, options) {
	if (arguments.length === 0) {
		throw makeError(
			TypeError,
			"ERR_MISSING_ARGS",
			'The "value" argument must be specified'
		);
	}
	const { transfer = [] } = options || {};
	const copy = copyOf(value, new Map());
	for (const buffer of transfer) {
		if (!types.isArrayBuffer(buffer)) throw refused(buffer);
		buffer.transfer();
	}
	return copy;
};

module.exports = { structuredClone };
