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

const CLASS_ARRAY = 1;
const CLASS_ERROR = 3;
const PLAIN = 7;
// From a typed array's class to its prototype's place among the intrinsics.
const VIEW_PROTOTYPES = 159;
const ACCESSOR = 8;
const HAS_HOOKS = 16;

/**
 * @param {object} object an object
 * @param {string} name a property's name
 * @returns {unknown} the property's value, `undefined` when reading it would run code
 */
const peek = (object, name) => {
	const key = runtime.toKey(name);
	let holder = object;
	while (holder !== null && (runtime.objectFlags(holder) & HAS_HOOKS) === 0) {
		if (runtime.getOwn(holder, key)) {
			return (runtime.foundFlags() & ACCESSOR) === 0
				? runtime.foundValue()
				: undefined;
		}
		holder = runtime.getPrototype(holder);
	}
	return undefined;
};

/**
 * @param {Function} value a function
 * @returns {string} its name, without running any code
 */
const nameOf = (value) => {
	const name = peek(value, "name");
	return typeof name === "string" ? name : "";
};

/**
 * @param {unknown} value any value
 * @returns {string} it as an error's message shows it, without running any code
 */
const show = (value) => {
	if (typeof value === "string") return `"${value}"`;
	if (typeof value === "function") {
		return nameOf(value) === "" ? "function" : `function ${nameOf(value)}`;
	}
	if (typeof value === "symbol") {
		const description = runtime.symbolDescription(value);
		return `Symbol(${description === undefined ? "" : description})`;
	}
	if (!runtime.isObject(value)) return `${value}`;
	const kind = runtime.classOf(value);
	if (kind === CLASS_ARRAY) return "[object Array]";
	if (kind === CLASS_ERROR) {
		const name = peek(value, "name");
		const message = peek(value, "message");
		if (typeof name === "string" && typeof message === "string") {
			return message === "" ? name : `${name}: ${message}`;
		}
	}
	if (runtime.isView(value)) {
		// `%TypedArray%`'s tag names what it is, whatever its class is called.
		return `[object ${peek(peek(runtime.intrinsic(kind + VIEW_PROTOTYPES), "constructor"), "name")}]`;
	}
	const constructor = peek(value, "constructor");
	const name =
		typeof constructor === "function" ? peek(constructor, "name") : undefined;
	return `#<${typeof name === "string" && name !== "" ? name : "Object"}>`;
};

/**
 * @param {unknown} value any value
 * @returns {string} it as an error's message shows it, a string without quotes
 */
const showPlain = (value) => (typeof value === "string" ? value : show(value));

/**
 * @param {unknown} value any value
 * @returns {string} its type, as the errors of `call` and `apply` name it
 */
const showType = (value) => {
	const type = typeof value;
	if (value === undefined) return type;
	return `${type === "object" ? "an" : "a"} ${type}`;
};

/**
 * @param {string | symbol} key a property's name
 * @returns {string} it as an error's message shows it
 */
const showKey = (key) =>
	typeof key === "symbol" || runtime.isObject(key) ? show(key) : key;

/**
 * What an error's `stack` starts with; the frames below it are unknown.
 * @param {object} error an error
 * @returns {string} its name and message
 */
const headerOf = (error) => {
	const name = peek(error, "name");
	const message = peek(error, "message");
	const first = typeof name === "string" ? name : "Error";
	if (typeof message !== "string" || message === "") return first;
	return first === "" ? message : `${first}: ${message}`;
};

// The place among the intrinsics of the next class's prototype, from
// `ERROR_PROTOTYPES` on.
let nextPrototype = 310;

/**
 * @param {string} name an error class's name
 * @param {Function | undefined} parent the class it extends
 * @param {number=} leading how many parameters come before the message
 * @param {(error: Error, args: unknown[]) => void=} finish what sets the properties those are for
 * @returns {Function} its constructor
 */
const makeErrorClass = (name, parent, leading = 0, finish = undefined) => {
	const prototype = runtime.newObject(
		parent === undefined ? runtime.OBJECT_PROTOTYPE() : parent.prototype,
		0
	);
	const place = nextPrototype++;
	runtime.setIntrinsic(place, prototype);
	const constructor = function (...args) {
		const error = runtime.createFrom(
			new.target === undefined ? constructor : new.target,
			place,
			CLASS_ERROR
		);
		if (args.length > leading && args[leading] !== undefined) {
			defineValue(error, "message", `${args[leading]}`, HIDDEN);
		}
		if (args.length > leading + 1) {
			const options = args[leading + 1];
			if (runtime.isObject(options) && "cause" in options) {
				defineValue(error, "cause", options.cause, HIDDEN);
			}
		}
		if (finish !== undefined) finish(error, args);
		return error;
	};
	defineConstructor(name, leading + 1, constructor, prototype);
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
const AggregateErrorClass = makeErrorClass(
	"AggregateError",
	ErrorClass,
	1,
	(error, args) => {
		const errors = [];
		for (const item of args.length === 0 ? undefined : args[0]) {
			runtime.push(errors, item);
		}
		defineValue(error, "errors", errors, HIDDEN);
	}
);

defineMethods(ErrorClass.prototype, {
	toString() {
		if (!runtime.isObject(this)) {
			throw new TypeErrorClass(
				`Method Error.prototype.toString called on incompatible receiver ${show(this)}`
			);
		}
		const { name } = this;
		const first = name === undefined ? "Error" : `${name}`;
		const { message } = this;
		const second = message === undefined ? "" : `${message}`;
		if (first === "") return second;
		return second === "" ? first : `${first}: ${second}`;
	},
	get stack() {
		if (!runtime.isObject(this)) {
			throw new TypeErrorClass(
				`Method get Error.prototype.stack called on incompatible receiver ${show(this)}`
			);
		}
		return runtime.classOf(this) === CLASS_ERROR ? headerOf(this) : undefined;
	},
	set stack(value) {
		if (!runtime.isObject(this) || this === ErrorClass.prototype) {
			throw new TypeErrorClass(
				`Method set Error.prototype.stack called on incompatible receiver ${show(this)}`
			);
		}
		if (typeof value !== "string") {
			throw new TypeErrorClass(
				`An error's stack is a string, not ${show(value)}`
			);
		}
		const key = runtime.toKey("stack");
		if (runtime.getOwn(this, key)) {
			runtime.set(this, key, value, 1);
		} else if (!runtime.defineData(this, key, value, PLAIN)) {
			throw new TypeErrorClass("Cannot define property stack");
		}
	}
});

defineMethods(ErrorClass, {
	captureStackTrace(object) {
		if (!runtime.isObject(object)) {
			throw new TypeErrorClass("Invalid object passed to captureStackTrace");
		}
		defineValue(object, "stack", headerOf(object), HIDDEN);
	},
	isError(value) {
		return runtime.classOf(value) === CLASS_ERROR;
	}
});
defineValue(ErrorClass, "stackTraceLimit", 10, PLAIN);

/**
 * @param {unknown} value any value
 * @returns {boolean} whether it is a proxy, or another object the library answers for
 */
const hasHooks = (value) =>
	runtime.isObject(value) && (runtime.objectFlags(value) & HAS_HOOKS) !== 0;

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
		hasHooks(value)
			? `'set' on proxy: trap returned falsish for property '${showKey(key)}'`
			: runtime.isObject(value)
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
		hasHooks(value)
			? `'deleteProperty' on proxy: trap returned falsish for property '${showKey(key)}'`
			: `Cannot delete property '${showKey(key)}' of ${show(value)}`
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
		`${typeof value === "function" ? nameOf(value) || "(intermediate value)" : show(value)} is not a constructor`
	],
	17: (value) => [
		TypeErrorClass,
		nameOf(value) === ""
			? "Class constructors cannot be invoked without 'new'"
			: `Class constructor ${nameOf(value)} cannot be invoked without 'new'`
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
	39: () => [ReferenceErrorClass, "Invalid left-hand side in assignment"],
	60: () => [RangeErrorClass, "Division by zero"],
	61: () => [RangeErrorClass, "Maximum BigInt size exceeded"],
	62: () => [RangeErrorClass, "Exponent must be non-negative"],
	63: () => [
		TypeErrorClass,
		"BigInts have no unsigned right shift, use >> instead"
	],
	40: (what) => [
		TypeErrorClass,
		what === 0
			? "Cannot perform 'IsArray' on a proxy that has been revoked"
			: "Cannot perform 'get' on a proxy that has been revoked"
	],
	41: (key) => [
		TypeErrorClass,
		`Cannot define private member ${runtime.symbolDescription(key)}, object is not extensible`
	],
	90: (value) => [TypeErrorClass, `Cannot convert ${show(value)} to a BigInt`],
	91: (text) => [SyntaxErrorClass, `Cannot convert ${text} to a BigInt`],
	92: () => [
		TypeErrorClass,
		"Cannot perform %ArrayIteratorPrototype%.next on a detached ArrayBuffer"
	]
};

runtime.HOOK_FAIL((what, first, second) => {
	// Read by index: an array may not iterate yet, or any more.
	const failure = FAILURES[what](first, second);
	return new failure[0](failure[1]);
});

module.exports = {
	AggregateError: AggregateErrorClass,
	Error: ErrorClass,
	EvalError: EvalErrorClass,
	RangeError: RangeErrorClass,
	ReferenceError: ReferenceErrorClass,
	SyntaxError: SyntaxErrorClass,
	TypeError: TypeErrorClass,
	URIError: URIErrorClass,
	makeErrorClass,
	show,
	showKey,
	showPlain,
	showType
};
