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
const CLASS_ARGUMENTS = 9;

const lexicals = runtime.newObject(null, 0);
runtime.GLOBAL_LEXICALS(lexicals);
// The global constants, by name.
const constants = runtime.newObject(null, 0);

/**
 * @param {string} name a name a script declares
 * @param {number} kind `0` a `var`, `1` a function, `2` a `let` or class, `3` a `const`
 * @returns {void}
 */
runtime.DECLARE_GLOBAL((name, kind) => {
	const global = runtime.GLOBAL_OBJECT();
	const key = runtime.toKey(name);
	if (runtime.getOwn(lexicals, key)) {
		throw new SyntaxError(`Identifier '${name}' has already been declared`);
	}
	if (kind >= 2) {
		if (runtime.getOwn(global, key) && (runtime.foundFlags() & 4) === 0) {
			throw new SyntaxError(`Identifier '${name}' has already been declared`);
		}
		runtime.defineData(lexicals, key, runtime.hole(), PLAIN);
		if (kind === 3) runtime.defineData(constants, key, true, PLAIN);
		return;
	}
	if (runtime.getOwn(global, key)) {
		if (kind === 1 && (runtime.foundFlags() & 4) !== 0) {
			runtime.defineData(global, key, undefined, WRITABLE_ENUMERABLE);
		}
		return;
	}
	if (!runtime.isExtensible(global)) {
		throw new TypeError(`Cannot declare global '${name}'`);
	}
	runtime.defineData(global, key, undefined, WRITABLE_ENUMERABLE);
});

runtime.SET_GLOBAL((name, value, isStrict, isInitial) => {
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
	if (isStrict && !runtime.has(global, key)) {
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
	let seen;
	while (object !== null) {
		const own = runtime.ownKeys(object);
		const above = isAlone ? null : runtime.getPrototype(object);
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

runtime.NEW_ARGUMENTS((values, callee) => {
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
});

runtime.SET_FUNCTION_NAME((key, prefix) => {
	const name = runtime.keyValue(key);
	if (typeof name !== "symbol") return prefix + name;
	const description = runtime.symbolDescription(name);
	return prefix + (description === undefined ? "" : `[${description}]`);
});
