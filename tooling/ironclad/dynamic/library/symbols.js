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
const { TypeError, showPlain } = require("./errors");

const PLAIN = 7;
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
			description === undefined ? undefined : runtime.toText(description)
		);
	},
	prototype
);

defineValue(SymbolClass, "asyncDispose", runtime.SYMBOL_ASYNC_DISPOSE(), 0);
defineValue(SymbolClass, "asyncIterator", runtime.SYMBOL_ASYNC_ITERATOR(), 0);
defineValue(SymbolClass, "dispose", runtime.SYMBOL_DISPOSE(), 0);
defineValue(SymbolClass, "hasInstance", runtime.SYMBOL_HAS_INSTANCE(), 0);
defineValue(
	SymbolClass,
	"isConcatSpreadable",
	runtime.SYMBOL_IS_CONCAT_SPREADABLE(),
	0
);
defineValue(SymbolClass, "iterator", runtime.SYMBOL_ITERATOR(), 0);
defineValue(SymbolClass, "match", runtime.SYMBOL_MATCH(), 0);
defineValue(SymbolClass, "matchAll", runtime.SYMBOL_MATCH_ALL(), 0);
defineValue(SymbolClass, "replace", runtime.SYMBOL_REPLACE(), 0);
defineValue(SymbolClass, "search", runtime.SYMBOL_SEARCH(), 0);
defineValue(SymbolClass, "species", runtime.SYMBOL_SPECIES(), 0);
defineValue(SymbolClass, "split", runtime.SYMBOL_SPLIT(), 0);
defineValue(SymbolClass, "toPrimitive", runtime.SYMBOL_TO_PRIMITIVE(), 0);
defineValue(SymbolClass, "toStringTag", runtime.SYMBOL_TO_STRING_TAG(), 0);
defineValue(SymbolClass, "unscopables", runtime.SYMBOL_UNSCOPABLES(), 0);

// The symbols of `Symbol.for`, by their keys.
if (runtime.SYMBOL_REGISTRY() === undefined) {
	runtime.SYMBOL_REGISTRY([
		runtime.newObject(null, 0),
		runtime.newObject(null, 0)
	]);
}
const registry = runtime.SYMBOL_REGISTRY()[0];
const keys = runtime.SYMBOL_REGISTRY()[1];

defineMethods(SymbolClass, {
	for(key) {
		const text = runtime.toText(key);
		const name = runtime.toKey(text);
		if (runtime.getOwn(registry, name)) return runtime.foundValue();
		const symbol = runtime.newSymbol(text);
		runtime.defineData(registry, name, symbol, PLAIN);
		runtime.defineData(keys, symbol, text, PLAIN);
		return symbol;
	},
	keyFor(symbol) {
		if (typeof symbol !== "symbol") {
			throw new TypeError(`${showPlain(symbol)} is not a symbol`);
		}
		return runtime.getOwn(keys, symbol) ? runtime.foundValue() : undefined;
	}
});

/**
 * @param {unknown} value `this` of a method
 * @param {string} name how an error names the method
 * @returns {symbol} the symbol it is, or wraps
 */
const symbolOf = (value, name) => {
	if (typeof value === "symbol") return value;
	if (runtime.classOf(value) !== CLASS_SYMBOL) {
		throw new TypeError(
			`Symbol.prototype${name} requires that 'this' be a Symbol`
		);
	}
	return runtime.dataOf(value);
};

defineMethods(prototype, {
	toString() {
		const description = runtime.symbolDescription(symbolOf(this, ".toString"));
		return `Symbol(${description === undefined ? "" : description})`;
	},
	valueOf() {
		return symbolOf(this, ".valueOf");
	},
	get description() {
		return runtime.symbolDescription(symbolOf(this, ".description"));
	}
});
const methods = {
	[runtime.SYMBOL_TO_PRIMITIVE()](_hint) {
		return symbolOf(this, " [ @@toPrimitive ]");
	}
};
defineValue(
	prototype,
	runtime.SYMBOL_TO_PRIMITIVE(),
	methods[runtime.SYMBOL_TO_PRIMITIVE()],
	CONFIGURABLE
);
defineValue(prototype, runtime.SYMBOL_TO_STRING_TAG(), "Symbol", CONFIGURABLE);
