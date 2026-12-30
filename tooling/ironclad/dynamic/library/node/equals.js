/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `util.isDeepStrictEqual`, and the loose comparison of `assert.deepEqual`.
 */

const types = require("./types");

// Kept, as a program may replace them.
const { getOwnPropertySymbols, getPrototypeOf, keys: namesOf } = Object;
const { hasOwnProperty, propertyIsEnumerable, toString } = Object.prototype;

/**
 * @param {object} value an object
 * @returns {symbol[]} its enumerable symbols
 */
const symbolsOf = (value) =>
	getOwnPropertySymbols(value).filter((key) =>
		propertyIsEnumerable.call(value, key)
	);

/**
 * @param {unknown} first any value
 * @param {unknown} second another
 * @param {boolean} isStrict whether types and prototypes count
 * @param {Map<object, object>} seen the pairs compared around these
 * @returns {boolean} whether both have the same content
 */
const compare = (first, second, isStrict, seen) => {
	if (first === second) {
		return first !== 0 || !isStrict || Object.is(first, second);
	}
	if (isStrict) {
		if (typeof first !== "object") {
			return (
				typeof first === "number" && Number.isNaN(first) && Number.isNaN(second)
			);
		}
		if (typeof second !== "object" || first === null || second === null) {
			return false;
		}
		if (getPrototypeOf(first) !== getPrototypeOf(second)) {
			return false;
		}
	} else {
		if (first === null || typeof first !== "object") {
			return second === null || typeof second !== "object"
				? // eslint-disable-next-line eqeqeq
					first == second || (Number.isNaN(first) && Number.isNaN(second))
				: false;
		}
		if (second === null || typeof second !== "object") return false;
	}
	const tag = toString.call(first);
	if (tag !== toString.call(second)) return false;
	if (Array.isArray(first)) {
		if (!Array.isArray(second) || first.length !== second.length) return false;
	} else if (tag === "[object Object]" && !isStrict) {
		// Nothing more to tell them apart by.
	} else if (types.isDate(first)) {
		if (!types.isDate(second)) return false;
		if (!Object.is(first.getTime(), second.getTime())) return false;
	} else if (types.isRegExp(first)) {
		if (
			!types.isRegExp(second) ||
			String(first) !== String(second) ||
			first.lastIndex !== second.lastIndex
		) {
			return false;
		}
	} else if (types.isNativeError(first) || first instanceof Error) {
		if (first.message !== second.message || first.name !== second.name) {
			return false;
		}
		if (!compare(first.cause, second.cause, isStrict, seen)) return false;
		if (!compare(first.errors, second.errors, isStrict, seen)) return false;
	} else if (types.isArrayBufferView(first)) {
		if (first.byteLength !== second.byteLength) return false;
		for (let i = 0; i < first.length; i++) {
			if (first[i] === second[i]) {
				if (isStrict && !Object.is(first[i], second[i])) return false;
			} else if (!(Number.isNaN(first[i]) && Number.isNaN(second[i]))) {
				return false;
			}
		}
	} else if (types.isAnyArrayBuffer(first)) {
		if (
			!types.isAnyArrayBuffer(second) ||
			!compare(new Uint8Array(first), new Uint8Array(second), true, seen)
		) {
			return false;
		}
	} else if (types.isBoxedPrimitive(first)) {
		if (
			!types.isBoxedPrimitive(second) ||
			!Object.is(first.valueOf(), second.valueOf())
		) {
			return false;
		}
	} else if (
		types.isWeakMap(first) ||
		types.isWeakSet(first) ||
		types.isPromise(first)
	) {
		return false;
	}
	const isList = Array.isArray(first) || types.isTypedArray(first);
	const keys = namesOf(first);
	const count = namesOf(second).length;
	if (keys.length !== count) return false;
	for (const key of keys) {
		if (!hasOwnProperty.call(second, key)) return false;
	}
	if (isStrict) {
		const symbols = symbolsOf(first);
		if (symbols.length !== symbolsOf(second).length) return false;
		for (const symbol of symbols) {
			if (!propertyIsEnumerable.call(second, symbol)) return false;
			keys.push(symbol);
		}
	}
	const known = seen.get(first);
	if (known !== undefined) return known === second;
	seen.set(first, second);
	const isSame =
		compareItems(first, second, isStrict, seen) &&
		(types.isTypedArray(first) && isList
			? true
			: keys.every((key) => compare(first[key], second[key], isStrict, seen)));
	seen.delete(first);
	return isSame;
};

/**
 * @param {object} first an object
 * @param {object} second another of the same kind
 * @param {boolean} isStrict whether types and prototypes count
 * @param {Map<object, object>} seen the pairs compared around these
 * @returns {boolean} whether they hold the same items, when they are sets or maps
 */
const compareItems = (first, second, isStrict, seen) => {
	const isMap = types.isMap(first);
	if (!isMap && !types.isSet(first)) return true;
	if (isMap ? !types.isMap(second) : !types.isSet(second)) return false;
	if (first.size !== second.size) return false;
	const matches = (/** @type {unknown} */ key, /** @type {unknown} */ other) =>
		compare(key, other, isStrict, seen) &&
		(!isMap || compare(first.get(key), second.get(other), isStrict, seen));
	/** @type {unknown[]} */
	const left = [];
	for (const key of first.keys()) {
		if (!second.has(key)) {
			if (isStrict && (typeof key !== "object" || key === null)) return false;
			left.push(key);
		} else if (
			isMap &&
			!compare(first.get(key), second.get(key), isStrict, seen)
		) {
			if (isStrict || typeof key === "object") return false;
			left.push(key);
		}
	}
	if (left.length === 0) return true;
	const others = [...second.keys()].filter((key) => !first.has(key));
	return left.every((key) => {
		const at = others.findIndex((other) => matches(key, other));
		if (at === -1) return false;
		others.splice(at, 1);
		return true;
	});
};

module.exports = {
	isDeepEqual: (/** @type {unknown} */ first, /** @type {unknown} */ second) =>
		compare(first, second, false, new Map()),
	isDeepStrictEqual: (
		/** @type {unknown} */ first,
		/** @type {unknown} */ second
	) => compare(first, second, true, new Map())
};
