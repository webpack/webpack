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
const { headerOf, peek } = require("./headers");

const CLASS_ARRAY = 1;
const CLASS_ERROR = 3;
const CLASS_FUNCTION = 2;
const PLAIN = 7;
// From a typed array's class to its prototype's place among the intrinsics.
const VIEW_PROTOTYPES = 159;
const HAS_HOOKS = 16;
// The flag of a private name's symbol.
const IS_PRIVATE = 1;
const FAIL_STACK = 14;
const FAIL_BIGINT_TEXT = 91;
const FAIL_COLLECTION_SIZE = 46;
// How much of a text that is no `BigInt` the error of that shows.
const MOST_DIGITS = 1000;

/**
 * @param {Function} value a function
 * @returns {string} its name, without running any code
 */
const nameOf = (value) => {
	const name = peek(value, "name");
	return typeof name === "string" ? name : "";
};

// The longest text of a function or a symbol a message shows whole.
const LONGEST_SHOWN = 128;

/**
 * @param {string} text what a message shows
 * @param {number} head how much of its start stays when it is too long
 * @param {number} tail how much of its end
 * @returns {string} it, as short as V8 makes it
 */
const elide = (text, head, tail) =>
	text.length > LONGEST_SHOWN
		? `${runtime.sliceText(text, 0, head)}...<omitted>...${runtime.sliceText(text, text.length - tail, text.length)}`
		: text;

// The errors being shown, one of which may be its own name.
let showing;

/**
 * @param {unknown} value any value
 * @returns {string} it as an error's message shows it, without running any code
 */
const show = (value) => {
	if (typeof value === "string") return `"${value}"`;
	if (typeof value === "function") {
		const readSource = runtime.FUNCTION_SOURCE();
		const source =
			readSource === undefined || runtime.classOf(value) !== CLASS_FUNCTION
				? undefined
				: readSource(value);
		if (source !== undefined) return elide(source, 111, 2);
		return nameOf(value) === "" ? "function" : `function ${nameOf(value)}`;
	}
	if (typeof value === "symbol") {
		const description = runtime.symbolDescription(value);
		return `Symbol(${description === undefined ? "" : elide(description, 56, 56)})`;
	}
	if (!runtime.isObject(value)) return `${value}`;
	const kind = runtime.classOf(value);
	if (kind === CLASS_ARRAY) return "[object Array]";
	if (kind === CLASS_ERROR) {
		const name = peek(value, "name");
		const message = peek(value, "message");
		if (name === value || showing === value) return "";
		if (runtime.isObject(name) && typeof message === "string") {
			showing = value;
			const first = show(name);
			showing = undefined;
			return message === "" ? first : `${first}: ${message}`;
		}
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
	if (value === null) return "null";
	const type = typeof value;
	return `${type === "object" ? "an" : "a"} ${type}`;
};

/**
 * @param {unknown} value what is called, or is to be, and cannot be
 * @returns {string} it as the error of a built-in function names it
 */
const showCalled = (value) => {
	const type = typeof value;
	if (type === "string") return `string "${value}"`;
	return value === null || type === "number" || type === "boolean"
		? `${type} ${value}`
		: type;
};

/**
 * @param {string} name the method of functions called
 * @param {unknown} value what it was called on, no function
 * @returns {string} the message of the error that is
 */
const describeApply = (name, value) =>
	`Function.prototype.${name} was called on ${showPlain(value)}, which is ${showType(value)} and not a function`;

/**
 * @param {symbol} key a private name's key
 * @param {boolean} isBrand whether what an error asks for instead is wanted
 * @returns {string} the name, or that: `""` for a field, whose error names it
 */
const readPrivate = (key, isBrand) => {
	const text = runtime.symbolDescription(key);
	const at = runtime.findText(text, "\n", 0);
	if (!isBrand) return at === -1 ? text : runtime.sliceText(text, 0, at);
	return at === -1 ? "" : runtime.sliceText(text, at + 1, text.length);
};

/**
 * @param {string | symbol} key a property's name
 * @returns {string} it as an error's message shows it
 */
const showKey = (key) =>
	typeof key === "symbol" || runtime.isObject(key) ? show(key) : key;

// The place among the intrinsics of the next class's prototype, from
// `ERROR_PROTOTYPES` on.
let nextPrototype = 310;

// Whether the error being made says that a call found no room for its frame.
let isOverflow = false;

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
		// `SuppressedError` takes none.
		if (leading < 2 && args.length > leading + 1) {
			const options = args[leading + 1];
			if (runtime.isObject(options) && "cause" in options) {
				defineValue(error, "cause", options.cause, HIDDEN);
			}
		}
		const trace = runtime.traceHook();
		if (trace !== undefined) {
			runtime.setExtra(
				error,
				trace(
					ErrorClass,
					new.target === undefined ? constructor : new.target,
					isOverflow
				)
			);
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
				`Method Error.prototype.toString called on incompatible receiver ${showPlain(this)}`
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
				`Method get Error.prototype.stack called on incompatible receiver ${showPlain(this)}`
			);
		}
		const read = runtime.stackHook();
		if (read !== undefined) return read(this, undefined, ErrorClass);
		return runtime.classOf(this) === CLASS_ERROR ? headerOf(this) : undefined;
	},
	set stack(value) {
		if (!runtime.isObject(this) || this === ErrorClass.prototype) {
			throw new TypeErrorClass(
				`Method set Error.prototype.stack called on incompatible receiver ${showPlain(this)}`
			);
		}
		// Any value, as Node.js lets a program set one that is no string.
		const key = runtime.toKey("stack");
		if (runtime.getOwn(this, key)) {
			runtime.set(this, key, value, 1);
		} else if (!runtime.defineData(this, key, value, PLAIN)) {
			throw new TypeErrorClass("Cannot define property stack");
		}
	}
});

defineMethods(ErrorClass, {
	captureStackTrace(object, until) {
		if (!runtime.isObject(object)) {
			throw new TypeErrorClass("Invalid object passed to captureStackTrace");
		}
		const trace = runtime.traceHook();
		let stack;
		if (trace === undefined) {
			stack = headerOf(object);
		} else {
			const frames = trace(
				ErrorClass,
				typeof until === "function" ? until : undefined,
				false
			);
			const read = runtime.stackHook();
			if (frames !== undefined) stack = read(object, frames, ErrorClass);
		}
		if (!runtime.defineData(object, runtime.toKey("stack"), stack, HIDDEN)) {
			throw new TypeErrorClass(
				"Cannot define property stack, object is not extensible"
			);
		}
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

/**
 * @param {unknown} value a primitive value
 * @param {string | symbol} key a property's name
 * @returns {boolean} whether it is a string that has that property itself
 */
const hasOwnText = (value, key) => {
	if (typeof value !== "string") return false;
	if (key === "length") return true;
	const index = typeof key === "symbol" ? -1 : runtime.toNumber(key);
	return index >= 0 && index < value.length && index % 1 === 0;
};

/**
 * The messages by the numbers of `FAIL_*` in the runtime's files, each after
 * the letter of its error's class. `$`, `&` (without quotes), `@`, `#` and `%` put a value, a
 * property's name, a private one's and a plain text there: the first value the
 * error tells of with `0` after them, the second with `1`. An empty message is
 * one of `describeFailure`.
 */
const MESSAGES = {
	1: "",
	2: "TCannot read properties of %0 (reading '@1')",
	3: "TCannot set properties of %0 (setting '@1')",
	4: "",
	5: "TCannot add property @0, object is not extensible",
	6: "TCannot set property @0 of $1 which has only a getter",
	7: "",
	8: "FCannot access '%0' before initialization",
	9: "F%0 is not defined",
	10: "TAssignment to constant variable.",
	11: "TCannot convert a Symbol value to a string",
	12: "TCannot convert a Symbol value to a number",
	13: "TCannot convert object to primitive value",
	14: "RMaximum call stack size exceeded",
	15: "RInvalid string length",
	16: "",
	17: "",
	18: "TCannot redefine property: @0",
	19: "RInvalid array length",
	20: "",
	21: "",
	23: "TCannot mix BigInt and other types, use explicit conversions",
	24: "TCannot convert a BigInt value to a number",
	25: "TFunction has non-object prototype '$0' in instanceof check",
	26: "T$0 is not iterable",
	27: "TIterator result &0 is not an object",
	28: "TResult of the Symbol.iterator method is not an object",
	29: "TCannot convert undefined or null to object",
	30: "TClass extends value &0 is not a constructor or null",
	31: "TClass extends value does not have valid prototype property $0",
	32: "",
	33: "TCannot initialize #0 twice on the same object",
	34: "TPrivate method '#0' is not writable",
	35: "FSuper constructor may only be called once",
	36: "FMust call super constructor in derived class before accessing 'this' or returning from derived constructor",
	37: "TDerived constructors may only return object or undefined",
	38: "",
	39: "FInvalid left-hand side in assignment",
	40: "",
	41: "TCannot define private member #0, object is not extensible",
	42: "",
	43: "T'#0' was defined without a getter",
	44: "T'#0' was defined without a setter",
	45: "TCallSite method %0 expects CallSite as receiver",
	46: "R%0 maximum size exceeded",
	60: "RDivision by zero",
	61: "RMaximum BigInt size exceeded",
	62: "RExponent must be non-negative",
	63: "TBigInts have no unsigned right shift, use >> instead",
	90: "TCannot convert $0 to a BigInt",
	91: "SCannot convert %0 to a BigInt",
	92: "TCannot perform %ArrayIteratorPrototype%.next on a detached ArrayBuffer"
};

/**
 * @param {string} message one of `MESSAGES`
 * @param {unknown} first the first value it tells of
 * @param {unknown} second the second
 * @returns {string} its text
 */
const fillMessage = (message, first, second) => {
	let text = "";
	let from = 1;
	for (let i = 1; i < message.length - 1; i++) {
		const digit = message[i + 1];
		if (digit !== "0" && digit !== "1") continue;
		const value = digit === "0" ? first : second;
		const mark = message[i];
		text += `${runtime.sliceText(message, from, i)}${
			mark === "$"
				? show(value)
				: mark === "&"
					? showPlain(value)
					: mark === "@"
						? showKey(value)
						: mark === "#"
							? readPrivate(value, false)
							: value
		}`;
		from = i + 2;
	}
	return text + runtime.sliceText(message, from, message.length);
};

/**
 * The messages whose words depend on what the values are.
 * @param {number} what the number of the failure
 * @param {unknown} first the first value it tells of
 * @param {unknown} second the second
 * @returns {string} its text
 */
const describeFailure = (what, first, second) => {
	switch (what) {
		case 1:
			if (first === null) return describeApply("apply", second);
			return `${first === "" || typeof first !== "string" ? showCalled(second) : first} is not a function`;
		case 4:
			if (hasHooks(second)) {
				return `'set' on proxy: trap returned falsish for property '${showKey(first)}'`;
			}
			if (runtime.isObject(second)) {
				return `Cannot assign to read only property '${showKey(first)}' of object '${show(second)}'`;
			}
			return hasOwnText(second, first)
				? `Cannot assign to read only property '${showKey(first)}' of string '${second}'`
				: `Cannot create property '${showKey(first)}' on ${typeof second} '${showPlain(second)}'`;
		case 7:
			return hasHooks(second)
				? `'deleteProperty' on proxy: trap returned falsish for property '${showKey(first)}'`
				: `Cannot delete property '${showKey(first)}' of ${show(second)}`;
		case 16:
			if (typeof second === "string" && second !== "") {
				return `${second} is not a constructor`;
			}
			return `${typeof first === "function" ? nameOf(first) || "(intermediate value)" : showPlain(first)} is not a constructor`;
		case 17:
			return nameOf(first) === ""
				? "Class constructors cannot be invoked without 'new'"
				: `Class constructor ${nameOf(first)} cannot be invoked without 'new'`;
		case 20:
			return `Cannot use 'in' operator to search for '${typeof first === "symbol" && (runtime.objectFlags(first) & IS_PRIVATE) !== 0 ? readPrivate(first, false) : showKey(first)}' in ${showPlain(second)}`;
		case 21:
			return `Right-hand side of 'instanceof' is not ${runtime.isObject(first) ? "callable" : "an object"}`;
		case 32:
		case 42: {
			const brand = readPrivate(first, true);
			const name = readPrivate(first, false);
			const isRead = what === 32;
			if (second === undefined || second === null) {
				return `Cannot ${isRead ? "read" : "set"} properties of ${second} (${isRead ? "reading" : "setting"} '${name}')`;
			}
			if (brand !== "") return `Receiver must be ${brand}`;
			return isRead
				? `Cannot read private member ${name} from an object whose class did not declare it`
				: `Cannot write private member ${name} to an object whose class did not declare it`;
		}
		case 38: {
			// What is said of it ends with a space when its value belongs there.
			const text = second === undefined ? "" : second;
			const isNamed =
				text !== "" && !runtime.isTextBefore(text, " ", text.length);
			return `Cannot destructure ${text}${isNamed ? "" : `'${first}'`} as it is ${first}.`;
		}
		case 170:
			return `Cannot delete or redefine property '${showKey(first)}' of ${show(second)}, a field of a strict class`;
		default:
			// What strict code has says so itself: see `lockObject`.
			if (typeof second === "string") return second;
			return `Cannot perform '${first === 0 ? "IsArray" : "get"}' on a proxy that has been revoked`;
	}
};

/**
 * @param {string} text what is no `BigInt`
 * @returns {string} it as the error of that shows it
 */
const showDigits = (text) =>
	text.length > MOST_DIGITS
		? `${runtime.sliceText(text, 0, MOST_DIGITS)}…`
		: text;

/**
 * @param {number} what the number of a failure
 * @param {unknown} first the first value it tells of
 * @param {unknown} second the second
 * @returns {string} its message, as V8 has one that no string has room for
 */
const messageOf = (what, first, second) => {
	const message = MESSAGES[what];
	try {
		return message === "" || message === undefined
			? describeFailure(what, first, second)
			: fillMessage(
					message,
					what === FAIL_BIGINT_TEXT
						? showDigits(first)
						: what === FAIL_COLLECTION_SIZE
							? first
								? "Set"
								: "Map"
							: first,
					second
				);
	} catch (error) {
		if (peek(error, "message") !== "Invalid string length") throw error;
		return "<error>";
	}
};

/**
 * @param {number} what the number of a failure
 * @returns {string} the letter of its error's class
 */
const letterOf = (what) => {
	const message = MESSAGES[what];
	return message === "" || message === undefined ? "T" : message[0];
};

// What takes the place of those above in a program with short messages: see
// `SHORT_MESSAGES` of `reach.js`.

/**
 * @param {number} what the number of a failure
 * @returns {string} its message
 */
const shortMessageOf = (what) => `Failure ${what}`;

/**
 * @param {number} what the number of a failure
 * @returns {string} what `letterOf` gives
 */
const shortLetterOf = (what) => {
	switch (what) {
		case 8:
		case 9:
		case 35:
		case 36:
		case 39:
			return "F";
		case 14:
		case 15:
		case 19:
		case 46:
		case 60:
		case 61:
		case 62:
			return "R";
		case 91:
			return "S";
		default:
			return "T";
	}
};

/**
 * @param {unknown} value any value
 * @returns {string} what says in short which one it is
 */
const shortShow = (value) => (typeof value === "string" ? value : typeof value);

/**
 * @param {string} name the method of functions called on what is none
 * @returns {string} the message of that error
 */
const shortApply = (name) => name;

runtime.HOOK_FAIL((what, first, second) => {
	const text = messageOf(what, first, second);
	switch (letterOf(what)) {
		case "F":
			return new ReferenceErrorClass(text);
		case "R": {
			isOverflow = what === FAIL_STACK;
			const error = new RangeErrorClass(text);
			isOverflow = false;
			return error;
		}
		case "S":
			return new SyntaxErrorClass(text);
		default:
			return new TypeErrorClass(text);
	}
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
	describeApply,
	letterOf,
	makeErrorClass,
	messageOf,
	shortApply,
	shortLetterOf,
	shortMessageOf,
	shortShow,
	show,
	showCalled,
	showDigits,
	showKey,
	showPlain
};
