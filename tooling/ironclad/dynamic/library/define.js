/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * How the library defines built-ins: hidden from `for…in`, as the language
 * asks, and named by what they are given to.
 */

const WRITABLE = 1;
const CONFIGURABLE = 4;
const HIDDEN = WRITABLE | CONFIGURABLE;
const HAS_ACCESSOR = 0x360;
const MAKES_THIS = 256;

/**
 * @param {object} target an object
 * @param {string | symbol} name a property's name
 * @param {unknown} value its value
 * @param {number} flags its attributes
 * @returns {void}
 */
const defineValue = (target, name, value, flags) => {
	runtime.defineData(target, runtime.toPropertyKey(name), value, flags);
};

/**
 * Copies the methods and accessors of an object literal, hidden.
 * @param {object} target where they go
 * @param {object} methods the literal
 * @returns {void}
 */
const defineMethods = (target, methods) => {
	const names = runtime.ownKeys(methods);
	for (let i = 0; i < names.length; i++) {
		const key = runtime.toPropertyKey(names[i]);
		runtime.getOwn(methods, key);
		if ((runtime.foundFlags() & 8) !== 0) {
			const accessor = runtime.foundValue();
			runtime.define(
				target,
				key,
				HAS_ACCESSOR | CONFIGURABLE,
				runtime.getterOf(accessor),
				runtime.setterOf(accessor)
			);
		} else {
			runtime.defineData(target, key, runtime.foundValue(), HIDDEN);
		}
	}
};

/**
 * Makes a function a built-in constructor: it makes `this` itself, and its
 * `prototype` cannot change.
 * @param {string} name its name
 * @param {number} length how many parameters it counts
 * @param {Function} constructor the function
 * @param {object} prototype its instances' prototype
 * @returns {Function} it
 */
const makeConstructor = (name, length, constructor, prototype) => {
	runtime.setObjectFlags(
		constructor,
		runtime.objectFlags(constructor) | MAKES_THIS
	);
	defineValue(constructor, "length", length, CONFIGURABLE);
	defineValue(constructor, "name", name, CONFIGURABLE);
	defineValue(constructor, "prototype", prototype, 0);
	defineValue(prototype, "constructor", constructor, HIDDEN);
	return constructor;
};

/**
 * @param {string} name a global's name
 * @param {unknown} value its value
 * @returns {void}
 */
const defineGlobal = (name, value) => {
	defineValue(runtime.GLOBAL_OBJECT(), name, value, HIDDEN);
};

/**
 * `makeConstructor` of a class the global object names.
 * @param {string} name its name
 * @param {number} length how many parameters it counts
 * @param {Function} constructor the function
 * @param {object} prototype its instances' prototype
 * @returns {Function} it
 */
const defineConstructor = (name, length, constructor, prototype) => {
	makeConstructor(name, length, constructor, prototype);
	defineGlobal(name, constructor);
	return constructor;
};

module.exports = {
	CONFIGURABLE,
	HIDDEN,
	defineConstructor,
	defineGlobal,
	defineMethods,
	defineValue,
	makeConstructor
};
