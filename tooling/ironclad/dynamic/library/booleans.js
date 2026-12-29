/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Boolean`.
 */

const { defineConstructor, defineMethods } = require("./define");
const { TypeError } = require("./errors");

const BOOLEAN_PROTOTYPE = 5;
const CLASS_BOOLEAN = 4;

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), CLASS_BOOLEAN);
runtime.setData(prototype, false);
runtime.BOOLEAN_PROTOTYPE(prototype);

/**
 * @param {unknown} value `this` of a method
 * @param {string} name the method's name
 * @returns {boolean} the boolean it is, or wraps
 */
const booleanOf = (value, name) => {
	if (typeof value === "boolean") return value;
	if (runtime.classOf(value) !== CLASS_BOOLEAN) {
		throw new TypeError(
			`Boolean.prototype.${name} requires that 'this' be a Boolean`
		);
	}
	return runtime.dataOf(value);
};

defineConstructor(
	"Boolean",
	1,
	function (value) {
		const is = runtime.toBoolean(value);
		if (new.target === undefined) return is;
		const object = runtime.createFrom(
			new.target,
			BOOLEAN_PROTOTYPE,
			CLASS_BOOLEAN
		);
		runtime.setData(object, is);
		return object;
	},
	prototype
);

defineMethods(prototype, {
	toString() {
		return booleanOf(this, "toString") ? "true" : "false";
	},
	valueOf() {
		return booleanOf(this, "valueOf");
	}
});
