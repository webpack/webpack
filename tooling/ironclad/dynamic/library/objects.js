/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Object` and its prototype.
 */

const { defineConstructor, defineMethods } = require("./define");
const { TypeError } = require("./errors");

const prototype = runtime.OBJECT_PROTOTYPE();

const ObjectClass = defineConstructor(
	"Object",
	1,
	function (value) {
		if (new.target !== undefined && new.target !== ObjectClass) {
			return runtime.createFrom(new.target, 0, 0);
		}
		return value === undefined || value === null ? {} : runtime.toObject(value);
	},
	prototype
);

defineMethods(prototype, {
	hasOwnProperty(name) {
		const key = runtime.toPropertyKey(name);
		return runtime.getOwn(runtime.toObject(this), key);
	},
	valueOf() {
		return runtime.toObject(this);
	},
	toString() {
		if (this === undefined) return "[object Undefined]";
		if (this === null) return "[object Null]";
		return "[object Object]";
	}
});

defineMethods(ObjectClass, {
	keys(value) {
		const object = runtime.toObject(value);
		const names = runtime.ownKeys(object);
		const kept = [];
		for (let i = 0; i < names.length; i++) {
			if (typeof names[i] === "symbol") continue;
			if (
				runtime.getOwn(object, runtime.toKey(names[i])) &&
				(runtime.foundFlags() & 2) !== 0
			) {
				runtime.push(kept, names[i]);
			}
		}
		return kept;
	},
	create(parent) {
		if (parent !== null && !runtime.isObject(parent)) {
			throw new TypeError("Object prototype may only be an Object or null");
		}
		return runtime.newObject(parent, 0);
	},
	getPrototypeOf(value) {
		return runtime.getPrototype(runtime.toObject(value));
	}
});
