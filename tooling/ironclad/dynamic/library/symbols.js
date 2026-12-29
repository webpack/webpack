/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Symbol`.
 */

const {
	CONFIGURABLE,
	defineConstructor,
	defineMethods,
	defineValue
} = require("./define");
const { TypeError } = require("./errors");

const CLASS_SYMBOL = 7;

const prototype = runtime.newObject(runtime.OBJECT_PROTOTYPE(), 0);
runtime.SYMBOL_PROTOTYPE(prototype);

const SymbolClass = defineConstructor(
	"Symbol",
	0,
	function (description) {
		if (new.target !== undefined) {
			throw new TypeError("Symbol is not a constructor");
		}
		return runtime.newSymbol(
			description === undefined ? undefined : `${description}`
		);
	},
	prototype
);

for (const [name, symbol] of [
	["asyncDispose", runtime.SYMBOL_ASYNC_DISPOSE()],
	["asyncIterator", runtime.SYMBOL_ASYNC_ITERATOR()],
	["dispose", runtime.SYMBOL_DISPOSE()],
	["hasInstance", runtime.SYMBOL_HAS_INSTANCE()],
	["isConcatSpreadable", runtime.SYMBOL_IS_CONCAT_SPREADABLE()],
	["iterator", runtime.SYMBOL_ITERATOR()],
	["match", runtime.SYMBOL_MATCH()],
	["matchAll", runtime.SYMBOL_MATCH_ALL()],
	["replace", runtime.SYMBOL_REPLACE()],
	["search", runtime.SYMBOL_SEARCH()],
	["species", runtime.SYMBOL_SPECIES()],
	["split", runtime.SYMBOL_SPLIT()],
	["toPrimitive", runtime.SYMBOL_TO_PRIMITIVE()],
	["toStringTag", runtime.SYMBOL_TO_STRING_TAG()],
	["unscopables", runtime.SYMBOL_UNSCOPABLES()]
]) {
	defineValue(SymbolClass, name, symbol, 0);
}

// The symbols of `Symbol.for`, by their keys.
const registry = runtime.newObject(null, 0);
const keys = runtime.newObject(null, 0);

defineMethods(SymbolClass, {
	for(key) {
		const name = runtime.toKey(`${key}`);
		if (runtime.getOwn(registry, name)) return runtime.foundValue();
		const symbol = runtime.newSymbol(`${key}`);
		runtime.defineData(registry, name, symbol, 7);
		runtime.defineData(keys, symbol, `${key}`, 7);
		return symbol;
	},
	keyFor(symbol) {
		if (typeof symbol !== "symbol") {
			throw new TypeError(`${typeof symbol} is not a symbol`);
		}
		return runtime.getOwn(keys, symbol) ? runtime.foundValue() : undefined;
	}
});

/**
 * @param {unknown} value `this` of a method
 * @returns {symbol} the symbol it is, or wraps
 */
const symbolOf = (value) => {
	if (typeof value === "symbol") return value;
	if (runtime.classOf(value) !== CLASS_SYMBOL) {
		throw new TypeError("not a symbol");
	}
	return runtime.dataOf(value);
};

defineMethods(prototype, {
	toString() {
		const description = runtime.symbolDescription(symbolOf(this));
		return `Symbol(${description === undefined ? "" : description})`;
	},
	valueOf() {
		return symbolOf(this);
	},
	get description() {
		return runtime.symbolDescription(symbolOf(this));
	}
});
const methods = {
	[runtime.SYMBOL_TO_PRIMITIVE()](_hint) {
		return symbolOf(this);
	}
};
defineValue(
	prototype,
	runtime.SYMBOL_TO_PRIMITIVE(),
	methods[runtime.SYMBOL_TO_PRIMITIVE()],
	CONFIGURABLE
);
defineValue(prototype, runtime.SYMBOL_TO_STRING_TAG(), "Symbol", CONFIGURABLE);
