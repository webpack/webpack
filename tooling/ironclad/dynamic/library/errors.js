/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The errors, and the messages of those the runtime throws.
 */

const {
	HIDDEN,
	defineConstructor,
	defineMethods,
	defineValue
} = require("./define");

const CLASS_ERROR = 3;

/**
 * @param {string} name an error class's name
 * @param {Function | undefined} parent the class it extends
 * @returns {Function} its constructor
 */
const makeErrorClass = (name, parent) => {
	const prototype = runtime.newObject(
		parent === undefined ? runtime.OBJECT_PROTOTYPE() : parent.prototype,
		0
	);
	/**
	 * @param {unknown} message what went wrong
	 * @param {unknown} options its `cause`
	 * @returns {Error} a new error
	 */
	const constructor = function (message, options) {
		const target = new.target === undefined ? constructor : new.target;
		const own = target.prototype;
		const error = runtime.newObject(
			runtime.isObject(own) ? own : prototype,
			CLASS_ERROR
		);
		if (message !== undefined) {
			defineValue(error, "message", `${message}`, HIDDEN);
		}
		if (runtime.isObject(options) && "cause" in options) {
			defineValue(error, "cause", options.cause, HIDDEN);
		}
		return error;
	};
	defineConstructor(name, 1, constructor, prototype);
	defineValue(prototype, "name", name, HIDDEN);
	defineValue(prototype, "message", "", HIDDEN);
	if (parent !== undefined) runtime.setPrototype(constructor, parent);
	return constructor;
};

const ErrorClass = makeErrorClass("Error", undefined);
const TypeErrorClass = makeErrorClass("TypeError", ErrorClass);
const RangeErrorClass = makeErrorClass("RangeError", ErrorClass);
const ReferenceErrorClass = makeErrorClass("ReferenceError", ErrorClass);
const SyntaxErrorClass = makeErrorClass("SyntaxError", ErrorClass);
const EvalErrorClass = makeErrorClass("EvalError", ErrorClass);
const URIErrorClass = makeErrorClass("URIError", ErrorClass);

defineMethods(ErrorClass.prototype, {
	toString() {
		if (!runtime.isObject(this)) {
			throw new TypeErrorClass("Error.prototype.toString requires an object");
		}
		const { name, message } = this;
		const first = name === undefined ? "Error" : `${name}`;
		const second = message === undefined ? "" : `${message}`;
		if (first === "") return second;
		return second === "" ? first : `${first}: ${second}`;
	}
});

/**
 * @param {unknown} value any value
 * @returns {string} it as an error's message shows it
 */
const show = (value) => {
	if (typeof value === "string") return `"${value}"`;
	if (typeof value === "function") {
		return value.name === "" ? "function" : `function ${value.name}`;
	}
	if (typeof value === "symbol") {
		const description = runtime.symbolDescription(value);
		return `Symbol(${description === undefined ? "" : description})`;
	}
	if (!runtime.isObject(value)) return `${value}`;
	return runtime.classOf(value) === 1 ? "[object Array]" : "#<Object>";
};

/**
 * @param {string | symbol} key a property's name
 * @returns {string} it as an error's message shows it
 */
const showKey = (key) => (typeof key === "symbol" ? show(key) : key);

// By the numbers of `FAIL_*` in the runtime's files.
const FAILURES = {
	1: (name, value) => [
		TypeErrorClass,
		`${name === "" || typeof name !== "string" ? show(value) : name} is not a function`
	],
	2: (value, key) => [
		TypeErrorClass,
		`Cannot read properties of ${value} (reading '${showKey(key)}')`
	],
	3: (value, key) => [
		TypeErrorClass,
		`Cannot set properties of ${value} (setting '${showKey(key)}')`
	],
	4: (key, value) => [
		TypeErrorClass,
		runtime.isObject(value)
			? `Cannot assign to read only property '${showKey(key)}' of object '${show(value)}'`
			: `Cannot create property '${showKey(key)}' on ${typeof value} '${show(value)}'`
	],
	5: (key) => [
		TypeErrorClass,
		`Cannot add property ${showKey(key)}, object is not extensible`
	],
	6: (key, value) => [
		TypeErrorClass,
		`Cannot set property ${showKey(key)} of ${show(value)} which has only a getter`
	],
	7: (key, value) => [
		TypeErrorClass,
		`Cannot delete property '${showKey(key)}' of ${show(value)}`
	],
	8: (name) => [
		ReferenceErrorClass,
		`Cannot access '${name}' before initialization`
	],
	9: (name) => [ReferenceErrorClass, `${name} is not defined`],
	10: () => [TypeErrorClass, "Assignment to constant variable."],
	11: () => [TypeErrorClass, "Cannot convert a Symbol value to a string"],
	12: () => [TypeErrorClass, "Cannot convert a Symbol value to a number"],
	13: () => [TypeErrorClass, "Cannot convert object to primitive value"],
	14: () => [RangeErrorClass, "Maximum call stack size exceeded"],
	15: () => [RangeErrorClass, "Invalid string length"],
	16: (value) => [
		TypeErrorClass,
		`${typeof value === "function" ? value.name : show(value)} is not a constructor`
	],
	17: (value) => [
		TypeErrorClass,
		`Class constructor ${value.name} cannot be invoked without 'new'`
	],
	18: (key) => [TypeErrorClass, `Cannot redefine property: ${showKey(key)}`],
	19: () => [RangeErrorClass, "Invalid array length"],
	20: (key, value) => [
		TypeErrorClass,
		`Cannot use 'in' operator to search for '${showKey(key)}' in ${show(value)}`
	],
	21: (value) => [
		TypeErrorClass,
		`Right-hand side of 'instanceof' is not ${runtime.isObject(value) ? "callable" : "an object"}`
	],
	23: () => [
		TypeErrorClass,
		"Cannot mix BigInt and other types, use explicit conversions"
	],
	24: () => [TypeErrorClass, "Cannot convert a BigInt value to a number"],
	25: (value) => [
		TypeErrorClass,
		`Function has non-object prototype '${show(value)}' in instanceof check`
	],
	26: (value) => [TypeErrorClass, `${show(value)} is not iterable`],
	27: (value) => [
		TypeErrorClass,
		`Iterator result ${show(value)} is not an object`
	],
	29: () => [TypeErrorClass, "Cannot convert undefined or null to object"],
	30: (value) => [
		TypeErrorClass,
		`Class extends value ${show(value)} is not a constructor or null`
	],
	31: (value) => [
		TypeErrorClass,
		`Class extends value does not have valid prototype property ${show(value)}`
	],
	32: (key) => [
		TypeErrorClass,
		`Cannot read private member ${runtime.symbolDescription(key)} from an object whose class did not declare it`
	],
	33: () => [
		TypeErrorClass,
		"Cannot initialize private methods of a class twice on the same object"
	],
	34: (key) => [
		TypeErrorClass,
		`Private method '${runtime.symbolDescription(key)}' is not writable`
	],
	35: () => [ReferenceErrorClass, "Super constructor may only be called once"],
	36: () => [
		ReferenceErrorClass,
		"Must call super constructor in derived class before accessing 'this' or returning from derived constructor"
	],
	37: () => [
		TypeErrorClass,
		"Derived constructors may only return object or undefined"
	],
	38: (value) => [
		TypeErrorClass,
		`Cannot destructure '${show(value)}' as it is ${value}.`
	],
	39: () => [ReferenceErrorClass, "Invalid left-hand side in assignment"]
};

runtime.HOOK_FAIL((what, first, second) => {
	// Read by index: an array may not iterate yet, or any more.
	const failure = FAILURES[what](first, second);
	return new failure[0](failure[1]);
});

module.exports = {
	Error: ErrorClass,
	EvalError: EvalErrorClass,
	RangeError: RangeErrorClass,
	ReferenceError: ReferenceErrorClass,
	SyntaxError: SyntaxErrorClass,
	TypeError: TypeErrorClass,
	URIError: URIErrorClass,
	makeErrorClass,
	show,
	showKey
};
