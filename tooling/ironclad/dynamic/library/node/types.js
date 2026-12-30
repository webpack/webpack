/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `util.types`: what a value is, by its class rather than what it inherits.
 */

const FIRST_TYPED_ARRAY = 93;
const LAST_TYPED_ARRAY = 104;
// The runtime's flags of a function: see `objects.js`.
const IS_GENERATOR = 4096;
const IS_ASYNC = 8192;

/**
 * @param {...number} classes some classes of objects
 * @returns {(value: unknown) => boolean} whether a value is of one of them
 */
const isOf =
	(...classes) =>
	(value) =>
		classes.includes(classOf(value));

/**
 * @param {unknown} value any value
 * @returns {number} its class, `-1` for a primitive one
 */
const classOf = (value) =>
	(typeof value === "object" && value !== null) || typeof value === "function"
		? runtime.classOf(value)
		: -1;

/**
 * @param {number} flag one of the flags above
 * @returns {(value: unknown) => boolean} whether a value is a function that has it
 */
const hasFlag = (flag) => (value) =>
	classOf(value) === 2 && (runtime.objectFlags(value) & flag) !== 0;

/** @type {Record<string, (value: unknown) => boolean>} */
const types = {
	isExternal: () => false,
	isArgumentsObject: isOf(9),
	isArrayBuffer: isOf(90),
	isAsyncFunction: hasFlag(IS_ASYNC),
	isBigIntObject: isOf(8),
	isBooleanObject: isOf(4),
	isDataView: isOf(92),
	isDate: isOf(105),
	isGeneratorFunction: hasFlag(IS_GENERATOR),
	isGeneratorObject: isOf(30, 73),
	isMap: isOf(52),
	isMapIterator: isOf(54),
	isModuleNamespaceObject: isOf(71),
	isNativeError: isOf(3),
	isNumberObject: isOf(5),
	isPromise: isOf(70),
	isProxy: isOf(40),
	isRegExp: isOf(60),
	isSet: isOf(53),
	isSetIterator: isOf(55),
	isSharedArrayBuffer: isOf(91),
	isStringObject: isOf(6),
	isSymbolObject: isOf(7),
	isWeakMap: isOf(56),
	isWeakSet: isOf(57),
	isAnyArrayBuffer: isOf(90, 91),
	isBoxedPrimitive: isOf(4, 5, 6, 7, 8),
	isArrayBufferView: (value) => ArrayBuffer.isView(value),
	isTypedArray: (value) => {
		const kind = classOf(value);
		return kind >= FIRST_TYPED_ARRAY && kind <= LAST_TYPED_ARRAY;
	}
};
for (const [i, name] of [
	"Int8Array",
	"Uint8Array",
	"Uint8ClampedArray",
	"Int16Array",
	"Uint16Array",
	"Float16Array",
	"Int32Array",
	"Uint32Array",
	"Float32Array",
	"Float64Array",
	"BigInt64Array",
	"BigUint64Array"
].entries()) {
	types[`is${name}`] = isOf(FIRST_TYPED_ARRAY + i);
}

module.exports = types;
