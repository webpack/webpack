/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Array` and its prototype.
 */

const { HIDDEN, defineMethods, defineValue } = require("./define");
const { newArrayIterator } = require("./iterators");

const prototype = runtime.ARRAY_PROTOTYPE();

defineMethods(prototype, {
	push(...items) {
		for (let i = 0; i < items.length; i++) runtime.push(this, items[i]);
		return this.length;
	},
	join(separator) {
		const between = separator === undefined ? "," : `${separator}`;
		let text = "";
		for (let i = 0; i < this.length; i++) {
			if (i > 0) text += between;
			const item = this[i];
			if (item !== undefined && item !== null) text += `${item}`;
		}
		return text;
	},
	toString() {
		return this.join();
	},
	values() {
		return newArrayIterator(runtime.toObject(this));
	}
});
runtime.ARRAY_VALUES(prototype.values);
defineValue(
	prototype,
	runtime.SYMBOL_ITERATOR(),
	runtime.ARRAY_VALUES(),
	HIDDEN
);
