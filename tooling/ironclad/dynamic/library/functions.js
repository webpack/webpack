/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Function.prototype`.
 */

const { CONFIGURABLE, defineMethods, defineValue } = require("./define");
const { TypeError } = require("./errors");

const prototype = runtime.FUNCTION_PROTOTYPE();

/**
 * @param {unknown} value any value
 * @returns {unknown[]} an array of what an array-like object holds
 */
const listOf = (value) => {
	const list = [];
	if (value === undefined || value === null) return list;
	if (!runtime.isObject(value)) {
		throw new TypeError("CreateListFromArrayLike called on non-object");
	}
	const length = runtime.toInteger(value.length);
	for (let i = 0; i < length; i++) runtime.push(list, value[i]);
	return list;
};

defineMethods(prototype, {
	call(receiver, ...args) {
		if (typeof this !== "function") {
			throw new TypeError(
				"Function.prototype.call was called on a non-function"
			);
		}
		return runtime.callArray(this, receiver, args);
	},
	apply(receiver, args) {
		if (typeof this !== "function") {
			throw new TypeError(
				"Function.prototype.apply was called on a non-function"
			);
		}
		return runtime.callArray(this, receiver, listOf(args));
	},
	bind(receiver, ...first) {
		const target = this;
		if (typeof target !== "function") {
			throw new TypeError("Bind must be called on a function");
		}
		const joined = (rest) => {
			const args = [];
			for (let i = 0; i < first.length; i++) runtime.push(args, first[i]);
			for (let i = 0; i < rest.length; i++) runtime.push(args, rest[i]);
			return args;
		};
		let bound;
		if (runtime.isConstructor(target)) {
			bound = function (...rest) {
				return new.target === undefined
					? runtime.callArray(target, receiver, joined(rest))
					: runtime.constructArray(
							target,
							new.target === bound ? target : new.target,
							joined(rest)
						);
			};
			runtime.setObjectFlags(bound, runtime.objectFlags(bound) | 256);
			runtime.removePrototype(bound);
		} else {
			bound = (...rest) => runtime.callArray(target, receiver, joined(rest));
		}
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
	},
	toString() {
		if (typeof this !== "function") {
			throw new TypeError(
				"Function.prototype.toString requires that 'this' be a Function"
			);
		}
		return `function ${this.name}() { [native code] }`;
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
defineValue(prototype, "length", 0, CONFIGURABLE);
defineValue(prototype, "name", "", CONFIGURABLE);

module.exports = { listOf };
