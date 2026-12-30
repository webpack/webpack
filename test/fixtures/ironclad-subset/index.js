"use strict";

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} a typed
 * @returns {i32} typed
 */
function clean(a) {
	return a;
}

function untyped(b) {
	return b;
}

/**
 * @param {object} object anything
 * @param {string} code source
 * @returns {void}
 */
function excluded(object, code) {
	var count = 0;
	if (count == 1 || count != 2) count++;
	for (const key in object) count++;
	delete object.key;
	count += arguments.length + object.arguments;
	eval(code);
	new Function(code);
	new Proxy(object, {});
	this.count = count;
}

const accessors = {
	get size() {
		return 1;
	}
};

class Counter {
	/**
	 * @returns {i32} its count
	 */
	read() {
		return this.count;
	}

	static set value(value) {}
}

module.exports = { Counter, accessors, clean, excluded, untyped };
