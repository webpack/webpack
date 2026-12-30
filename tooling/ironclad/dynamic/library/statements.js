/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What compiled statements call: a script's global names, `for…in`, `with`,
 * templates, `arguments` and the names computed for functions.
 */

const { HIDDEN, defineValue } = require("./define");
const { ReferenceError, SyntaxError, TypeError } = require("./errors");

const PLAIN = 7;
const WRITABLE_ENUMERABLE = 3;
const ENUMERABLE = 2;
const CONFIGURABLE = 4;
const IS_ACCESSOR = 8;
const CLASS_ARGUMENTS = 9;
// Of a function written outside strict mode.
const IS_SLOPPY = 1024;

const lexicals = runtime.newObject(null, 0);
runtime.GLOBAL_LEXICALS(lexicals);
// The global constants, by name.
const constants = runtime.newObject(null, 0);

/**
 * Refuses a global name that clashes with one there.
 * @param {string} name a name a script or evaluated code declares
 * @param {number} kind `0` a `var`, `1` a function, `2` a `let` or class, `3` a `const`; `8` more for one that evaluated code declares
 * @returns {void}
 */
const checkGlobal = (name, kind) => {
	const global = runtime.GLOBAL_OBJECT();
	const key = runtime.toKey(name);
	const isLexical = kind === 2 || kind === 3;
	const isKnown = runtime.getOwn(global, key);
	const flags = isKnown ? runtime.foundFlags() : 0;
	if (
		runtime.getOwn(lexicals, key) ||
		(isLexical && isKnown && (flags & CONFIGURABLE) === 0)
	) {
		throw new SyntaxError(`Identifier '${name}' has already been declared`);
	}
	if (isLexical) return;
	const isFunction = (kind & 1) !== 0;
	if (
		isKnown
			? isFunction &&
				(flags & CONFIGURABLE) === 0 &&
				((flags & IS_ACCESSOR) !== 0 ||
					(flags & WRITABLE_ENUMERABLE) !== WRITABLE_ENUMERABLE)
			: !runtime.isExtensible(global)
	) {
		throw new TypeError(`Cannot declare global '${name}'`);
	}
};
runtime.CHECK_GLOBAL(checkGlobal);

runtime.DECLARE_GLOBAL((name, kind) => {
	checkGlobal(name, kind);
	const global = runtime.GLOBAL_OBJECT();
	const key = runtime.toKey(name);
	if (kind === 2 || kind === 3) {
		runtime.defineData(lexicals, key, runtime.hole(), PLAIN);
		if (kind === 3) runtime.defineData(constants, key, true, PLAIN);
		return;
	}
	const isKnown = runtime.getOwn(global, key);
	if (
		!isKnown ||
		((kind & 1) !== 0 && (runtime.foundFlags() & CONFIGURABLE) !== 0)
	) {
		runtime.defineData(
			global,
			key,
			undefined,
			kind >= 8 ? PLAIN : WRITABLE_ENUMERABLE
		);
	}
});

runtime.HAS_GLOBAL((name) => {
	const key = runtime.toKey(name);
	return (
		runtime.getOwn(lexicals, key) || runtime.has(runtime.GLOBAL_OBJECT(), key)
	);
});

runtime.SET_GLOBAL((name, value, isStrict, isInitial, wasThere) => {
	const key = runtime.toKey(name);
	if (runtime.getOwn(lexicals, key)) {
		if (!isInitial) {
			if (runtime.isHole(runtime.foundValue())) {
				throw new ReferenceError(
					`Cannot access '${name}' before initialization`
				);
			}
			if (runtime.getOwn(constants, key)) {
				throw new TypeError("Assignment to constant variable.");
			}
		}
		runtime.defineData(lexicals, key, value, PLAIN);
		return;
	}
	const global = runtime.GLOBAL_OBJECT();
	if (isStrict && (!wasThere || !runtime.has(global, key))) {
		throw new ReferenceError(`${name} is not defined`);
	}
	runtime.set(global, key, value, isStrict ? 1 : 0);
});

runtime.HAS_IN_WITH((object, name) => {
	if (!runtime.has(object, runtime.toKey(name))) return false;
	const hidden = object[runtime.SYMBOL_UNSCOPABLES()];
	return !(runtime.isObject(hidden) && hidden[name]);
});

runtime.GET_IN_WITH((object, name, isStrict) => {
	const key = runtime.toKey(name);
	if (!runtime.has(object, key)) {
		if (isStrict) throw new ReferenceError(`${name} is not defined`);
		return undefined;
	}
	return runtime.get(object, key);
});

runtime.SET_IN_WITH((object, name, value, isStrict) => {
	const key = runtime.toKey(name);
	if (!runtime.has(object, key) && isStrict) {
		throw new ReferenceError(`${name} is not defined`);
	}
	runtime.set(object, key, value, isStrict ? 1 : 0);
});

runtime.ENUMERATE((value) => {
	const names = [];
	if (value === undefined || value === null) return names;
	let object = runtime.toObject(value);
	const isAlone = runtime.listsAlone(object);
	if (isAlone) {
		const listed = runtime.enumerableNames(object);
		if (listed !== undefined) return listed;
	}
	let seen;
	for (let steps = 0; object !== null; steps++) {
		const own = runtime.ownKeys(object);
		const above = isAlone ? null : runtime.getPrototypeAt(object, steps);
		for (let i = 0; i < own.length; i++) {
			const name = own[i];
			if (typeof name === "symbol") continue;
			const key = runtime.toKey(name);
			if (seen !== undefined && runtime.getOwn(seen, key)) continue;
			if (!runtime.getOwn(object, key)) continue;
			const isEnumerable = (runtime.foundFlags() & ENUMERABLE) !== 0;
			if (above !== null) {
				if (seen === undefined) seen = runtime.newObject(null, 0);
				runtime.defineData(seen, key, true, PLAIN);
			}
			if (isEnumerable) runtime.push(names, name);
		}
		object = above;
	}
	return names;
});

runtime.NEW_TEMPLATE((cooked, raw) => {
	const freeze = (array) => {
		const names = runtime.ownKeys(array);
		runtime.preventExtensions(array);
		for (let i = 0; i < names.length; i++) {
			const key = runtime.toKey(names[i]);
			runtime.define(
				array,
				key,
				names[i] === "length" ? 16 : 0x50,
				undefined,
				undefined
			);
		}
	};
	freeze(raw);
	runtime.defineData(cooked, runtime.toKey("raw"), raw, 0);
	freeze(cooked);
	return cooked;
});

/**
 * @param {unknown[]} values a function's arguments
 * @param {Function | undefined} callee the function, for one outside strict mode
 * @returns {object} its `arguments`
 */
const newArguments = (values, callee) => {
	const object = runtime.newObject(runtime.OBJECT_PROTOTYPE(), CLASS_ARGUMENTS);
	defineValue(object, "length", values.length, HIDDEN);
	runtime.moveElements(object, values);
	defineValue(
		object,
		runtime.SYMBOL_ITERATOR(),
		runtime.ARRAY_VALUES(),
		HIDDEN
	);
	if (callee === undefined) {
		const thrower = runtime.THROW_TYPE_ERROR();
		runtime.define(object, runtime.toKey("callee"), 0x360, thrower, thrower);
	} else {
		defineValue(object, "callee", callee, HIDDEN);
	}
	return object;
};
runtime.NEW_ARGUMENTS(newArguments);

runtime.READ_CALL((value, name) => {
	if (
		typeof value !== "function" ||
		(runtime.objectFlags(value) & IS_SLOPPY) === 0 ||
		runtime.getOwn(value, runtime.toKey(name))
	) {
		return value[name];
	}
	const found = runtime.findCall(value, name === "caller");
	return name === "caller" || found === null
		? found
		: newArguments(found, value);
});

runtime.SET_FUNCTION_NAME((key, prefix) => {
	const name = runtime.keyValue(key);
	if (typeof name !== "symbol") return prefix + name;
	const description = runtime.symbolDescription(name);
	return prefix + (description === undefined ? "" : `[${description}]`);
});
