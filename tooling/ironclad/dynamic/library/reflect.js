/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Reflect`.
 */

const {
	CONFIGURABLE,
	defineGlobal,
	defineMethods,
	defineValue
} = require("./define");
const { TypeError, showPlain, showType } = require("./errors");
const { listOf } = require("./functions");
const { checkPrototype, describe, toDescriptor } = require("./objects");

const reflect = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);

/**
 * @param {unknown} value what a method was given
 * @param {string} name the method's name
 * @returns {void}
 */
const checkTarget = (value, name) => {
	if (!runtime.isObject(value)) {
		throw new TypeError(`Reflect.${name} called on non-object`);
	}
};

defineMethods(reflect, {
	defineProperty(target, name, attributes) {
		checkTarget(target, "defineProperty");
		const key = runtime.toPropertyKey(name);
		const { flags, first, second } = toDescriptor(attributes);
		return runtime.define(target, key, flags, first, second);
	},
	deleteProperty(target, name) {
		checkTarget(target, "deleteProperty");
		return runtime.remove(target, runtime.toPropertyKey(name));
	},
	apply(target, receiver, args) {
		if (typeof target !== "function") {
			throw new TypeError(
				`Function.prototype.apply was called on ${showPlain(target)}, which is ${showType(target)} and not a function`
			);
		}
		return runtime.callArray(target, receiver, listOf(args));
	},
	construct(target, args, ...rest) {
		const newTarget = rest.length === 0 ? target : rest[0];
		if (!runtime.isConstructor(target)) {
			throw new TypeError(`${showPlain(target)} is not a constructor`);
		}
		if (!runtime.isConstructor(newTarget)) {
			throw new TypeError(`${showPlain(newTarget)} is not a constructor`);
		}
		return runtime.constructArray(target, newTarget, listOf(args));
	},
	get(target, name, ...rest) {
		checkTarget(target, "get");
		return runtime.getFrom(
			target,
			runtime.toPropertyKey(name),
			rest.length === 0 ? target : rest[0]
		);
	},
	getOwnPropertyDescriptor(target, name) {
		checkTarget(target, "getOwnPropertyDescriptor");
		return describe(target, runtime.toPropertyKey(name));
	},
	getPrototypeOf(target) {
		checkTarget(target, "getPrototypeOf");
		return runtime.getPrototype(target);
	},
	has(target, name) {
		checkTarget(target, "has");
		return runtime.has(target, runtime.toPropertyKey(name));
	},
	isExtensible(target) {
		checkTarget(target, "isExtensible");
		return runtime.isExtensible(target);
	},
	ownKeys(target) {
		checkTarget(target, "ownKeys");
		return runtime.ownKeys(target);
	},
	preventExtensions(target) {
		checkTarget(target, "preventExtensions");
		return runtime.preventExtensions(target);
	},
	set(target, name, value, ...rest) {
		checkTarget(target, "set");
		return runtime.setFrom(
			target,
			runtime.toPropertyKey(name),
			value,
			rest.length === 0 ? target : rest[0]
		);
	},
	setPrototypeOf(target, parent) {
		checkTarget(target, "setPrototypeOf");
		checkPrototype(parent);
		return runtime.setPrototype(target, parent);
	}
});
defineValue(reflect, runtime.SYMBOL_TO_STRING_TAG(), "Reflect", CONFIGURABLE);
defineGlobal("Reflect", reflect);
