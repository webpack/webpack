/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Function` and its prototype.
 */

const {
	CONFIGURABLE,
	HIDDEN,
	defineMethods,
	defineValue
} = require("./define");
const { TypeError, describeApply } = require("./errors");

const CLASS_FUNCTION = 2;
const IS_CONSTRUCTOR = 4;
const MAKES_THIS = 256;
const IS_BOUND = 512;
const IS_SLOPPY = 1024;
// The fields of an accessor property neither listed nor fixed.
const HIDDEN_ACCESSOR = 0x360 | CONFIGURABLE;

const prototype = runtime.FUNCTION_PROTOTYPE();
// It can be called itself, and does nothing.
runtime.copyCode(prototype, () => {});
defineValue(prototype, "length", 0, CONFIGURABLE);
defineValue(prototype, "name", "", CONFIGURABLE);

const { thrower } = {
	thrower() {
		// A function outside strict mode may tell nothing instead, as engines let it.
		if (
			typeof this === "function" &&
			(runtime.objectFlags(this) & IS_SLOPPY) !== 0
		) {
			return undefined;
		}
		throw new TypeError(
			"'caller', 'callee', and 'arguments' properties may not be accessed on strict mode functions or the arguments objects for calls to them"
		);
	}
};
defineValue(thrower, "length", 0, 0);
defineValue(thrower, "name", "", 0);
runtime.preventExtensions(thrower);
runtime.THROW_TYPE_ERROR(thrower);
runtime.define(
	prototype,
	runtime.toKey("caller"),
	HIDDEN_ACCESSOR,
	thrower,
	thrower
);
runtime.define(
	prototype,
	runtime.toKey("arguments"),
	HIDDEN_ACCESSOR,
	thrower,
	thrower
);

/**
 * `CreateListFromArrayLike`.
 * @param {unknown} value any value
 * @returns {unknown[]} an array of what an array-like object holds
 */
const listOf = (value) => {
	if (!runtime.isObject(value)) {
		throw new TypeError("CreateListFromArrayLike called on non-object");
	}
	const list = [];
	const length = runtime.toInteger(value.length);
	for (let i = 0; i < length; i++) runtime.push(list, value[i]);
	return list;
};

/**
 * @param {string} unit a character
 * @returns {boolean} whether a name written in a source may have it anywhere, as far as ASCII goes
 */
const isNameUnit = (unit) =>
	(unit >= "a" && unit <= "z") ||
	(unit >= "A" && unit <= "Z") ||
	unit === "$" ||
	unit === "_" ||
	unit > "\u007F";

/**
 * @param {unknown} name a function's name
 * @returns {string} it when a source could write it there, else nothing
 */
const writtenName = (name) => {
	if (typeof name !== "string") return "";
	// `get size` and `[Symbol.iterator]` are written so too.
	let at = 0;
	let end = name.length;
	if (end > 4 && name[3] === " " && name[1] === "e" && name[2] === "t") {
		if (name[0] !== "g" && name[0] !== "s") return "";
		at = 4;
	}
	const isSymbol = name[at] === "[" && name[end - 1] === "]";
	if (isSymbol) {
		at++;
		end--;
	}
	for (let i = at; i < end; i++) {
		const unit = name[i];
		const isDigit = unit >= "0" && unit <= "9";
		if (
			!isNameUnit(unit) &&
			!((isDigit || (isSymbol && unit === ".")) && i > at)
		) {
			return "";
		}
	}
	return at === end ? "" : name;
};

// Where each program that keeps its functions' sources has them: the place of
// its first function, how many there are, its files' texts, and for each
// function its file and where it starts and ends there.
const kept = [];
runtime.KEEP_SOURCES((first, count, texts, places) => {
	runtime.push(kept, {
		first: runtime.functionPlace(first),
		count,
		texts,
		places,
		numbers: undefined
	});
});

/**
 * @param {string} text integers with a space between two
 * @returns {number[]} them
 */
const integersOf = (text) => {
	const numbers = [];
	let number = 0;
	for (let i = 0; i <= text.length; i++) {
		const unit = i === text.length ? 32 : runtime.unitAt(text, i);
		if (unit === 32) {
			runtime.push(numbers, number);
			number = 0;
		} else {
			number = number * 10 + unit - 48;
		}
	}
	return numbers;
};

/**
 * @param {Function} value a function
 * @returns {string | undefined} its source, when it has one
 */
const sourceOf = (value) => {
	const code = runtime.interpretedCode(value);
	if (code !== undefined) {
		return runtime.sliceText(
			runtime.sourceOfCode(code),
			runtime.edgeOfCode(code, false),
			runtime.edgeOfCode(code, true)
		);
	}
	const place = runtime.functionPlace(value);
	for (let i = 0; i < kept.length; i++) {
		const program = kept[i];
		const at = (place - program.first) * 3;
		if (at < 0 || at >= program.count * 3) continue;
		if (program.numbers === undefined) {
			program.numbers = integersOf(program.places);
		}
		const { numbers, texts } = program;
		return runtime.sliceText(
			texts[numbers[at]],
			numbers[at + 1],
			numbers[at + 2]
		);
	}
	return undefined;
};

/**
 * What takes the place of `sourceOf` in a program that keeps no sources.
 * @returns {undefined} no source
 */
const noSource = () => undefined;
runtime.FUNCTION_SOURCE(sourceOf);

/**
 * @param {unknown[]} first an array the program cannot reach
 * @param {unknown[]} rest another
 * @returns {unknown[]} an array of what both hold
 */
const joined = (first, rest) => {
	const args = [];
	for (let i = 0; i < first.length; i++) runtime.push(args, first[i]);
	for (let i = 0; i < rest.length; i++) runtime.push(args, rest[i]);
	return args;
};

// What a bound function keeps: its target, its `this` and its first arguments.
const BINDING = runtime.newPrivate("");

defineMethods(prototype, {
	apply(receiver, args) {
		if (typeof this !== "function") {
			throw new TypeError(describeApply("apply", this));
		}
		return runtime.callArray(
			this,
			receiver,
			args === undefined || args === null ? [] : listOf(args)
		);
	},
	bind(receiver, ...first) {
		const target = this;
		if (typeof target !== "function") {
			throw new TypeError("Bind must be called on a function");
		}
		const hasArguments = first.length > 0;
		// A method, as it has no `prototype` of its own.
		const { bound } = {
			bound(...rest) {
				let args = hasArguments ? joined(first, rest) : rest;
				let callee = target;
				let given = receiver;
				let made = new.target === bound ? target : new.target;
				// Not one inside another: they may be bound thousands of times.
				while ((runtime.objectFlags(callee) & IS_BOUND) !== 0) {
					const record = runtime.getPrivate(callee, BINDING);
					if (made === callee) [made] = record;
					if (record[2].length > 0) args = joined(record[2], args);
					given = record[1];
					callee = record[0];
				}
				return made === undefined
					? runtime.callArray(callee, given, args)
					: runtime.constructArray(callee, made, args);
			}
		};
		runtime.addPrivate(bound, BINDING, [target, receiver, first], 0);
		runtime.setObjectFlags(
			bound,
			runtime.objectFlags(bound) |
				IS_BOUND |
				MAKES_THIS |
				(runtime.isConstructor(target) ? IS_CONSTRUCTOR : 0)
		);
		runtime.setExtra(bound, target);
		runtime.setPrototype(bound, runtime.getPrototype(target));
		let length = 0;
		if (runtime.getOwn(target, runtime.toKey("length"))) {
			const own = target.length;
			if (typeof own === "number") {
				length = runtime.toInteger(own) - first.length;
				if (length < 0) length = 0;
			}
		}
		const { name } = target;
		defineValue(bound, "length", length, CONFIGURABLE);
		defineValue(
			bound,
			"name",
			`bound ${typeof name === "string" ? name : ""}`,
			CONFIGURABLE
		);
		return bound;
	}
});

/**
 * Calls `call` by itself, as often as its arguments say so, on one frame.
 * @param {unknown} receiver what `call` was called on
 * @param {unknown[]} args what it was called with
 * @returns {unknown} what the function they come to returned
 */
const callItself = (receiver, args) => {
	let callee = receiver;
	let next = 0;
	while (callee === callFunction && next < args.length) callee = args[next++];
	const rest = [];
	for (let i = next + 1; i < args.length; i++) runtime.push(rest, args[i]);
	if (typeof callee !== "function") {
		throw new TypeError(describeApply("call", callee));
	}
	return runtime.callArray(callee, args[next], rest);
};

const { call: callFunction } = {
	call(receiver, ...args) {
		if (typeof this !== "function") {
			throw new TypeError(describeApply("call", this));
		}
		if (typeof receiver === "function" && this === callFunction) {
			return callItself(receiver, args);
		}
		return runtime.callArray(this, receiver, args);
	}
};
defineValue(prototype, "call", callFunction, HIDDEN);

defineMethods(prototype, {
	toString() {
		if (typeof this !== "function") {
			throw new TypeError(
				"Function.prototype.toString requires that 'this' be a Function"
			);
		}
		const isPlain =
			runtime.classOf(this) === CLASS_FUNCTION &&
			(runtime.objectFlags(this) & IS_BOUND) === 0;
		const source = isPlain ? sourceOf(this) : undefined;
		if (source !== undefined) return source;
		const name =
			isPlain &&
			runtime.getOwn(this, runtime.toKey("name")) &&
			(runtime.foundFlags() & 8) === 0
				? writtenName(runtime.foundValue())
				: "";
		return `function ${name}() { [native code] }`;
	}
});
defineValue(
	prototype,
	runtime.SYMBOL_HAS_INSTANCE(),
	{
		[runtime.SYMBOL_HAS_INSTANCE()](value) {
			return runtime.ordinaryHasInstance(this, value);
		}
	}[runtime.SYMBOL_HAS_INSTANCE()],
	0
);

module.exports = { listOf, noSource };
