/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What an error says of itself, read without running any code.
 */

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
 * @param {object} object an object
 * @param {string} name a property's name
 * @returns {string} the property when it is a string, else `""`
 */
const peekText = (object, name) => {
	const text = peek(object, name);
	return typeof text === "string" ? text : "";
};

/**
 * What an error's `stack` starts with.
 * @param {object} error an error
 * @returns {string} its name and message
 */
const headerOf = (error) => {
	const name = peek(error, "name");
	const message = peekText(error, "message");
	const first = typeof name === "string" ? name : "Error";
	if (message === "") return first;
	return first === "" ? message : `${first}: ${message}`;
};

module.exports = { headerOf, peek, peekText };
