/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The library's first file: names the words the runtime writes, and keeps the
 * files of the library and the program until something requires them. The
 * library is plain JavaScript in dynamic mode; `runtime.name(…)` calls the
 * runtime's function `name`, and `runtime.NAME(value)` sets an intrinsic, which
 * `runtime.NAME()` reads.
 */

runtime.WORD_UNDEFINED("undefined");
runtime.WORD_NULL("null");
runtime.WORD_TRUE("true");
runtime.WORD_FALSE("false");
runtime.WORD_NUMBER("number");
runtime.WORD_STRING("string");
runtime.WORD_BOOLEAN("boolean");
runtime.WORD_OBJECT("object");
runtime.WORD_FUNCTION("function");
runtime.WORD_SYMBOL("symbol");
runtime.WORD_BIGINT("bigint");
runtime.WORD_DEFAULT("default");
runtime.WORD_VALUE_OF("valueOf");
runtime.WORD_TO_STRING("toString");
runtime.WORD_NEXT("next");
runtime.WORD_DONE("done");
runtime.WORD_VALUE("value");
runtime.WORD_RETURN("return");

/**
 * Makes the symbols of the language, which every realm shares.
 * @returns {void}
 */
const makeSymbols = () => {
	runtime.SYMBOL_TO_PRIMITIVE(runtime.newSymbol("Symbol.toPrimitive"));
	runtime.SYMBOL_HAS_INSTANCE(runtime.newSymbol("Symbol.hasInstance"));
	runtime.SYMBOL_ITERATOR(runtime.newSymbol("Symbol.iterator"));
	runtime.SYMBOL_ASYNC_ITERATOR(runtime.newSymbol("Symbol.asyncIterator"));
	runtime.SYMBOL_TO_STRING_TAG(runtime.newSymbol("Symbol.toStringTag"));
	runtime.SYMBOL_SPECIES(runtime.newSymbol("Symbol.species"));
	runtime.SYMBOL_IS_CONCAT_SPREADABLE(
		runtime.newSymbol("Symbol.isConcatSpreadable")
	);
	runtime.SYMBOL_UNSCOPABLES(runtime.newSymbol("Symbol.unscopables"));
	runtime.SYMBOL_MATCH(runtime.newSymbol("Symbol.match"));
	runtime.SYMBOL_MATCH_ALL(runtime.newSymbol("Symbol.matchAll"));
	runtime.SYMBOL_REPLACE(runtime.newSymbol("Symbol.replace"));
	runtime.SYMBOL_SEARCH(runtime.newSymbol("Symbol.search"));
	runtime.SYMBOL_SPLIT(runtime.newSymbol("Symbol.split"));
	runtime.SYMBOL_DISPOSE(runtime.newSymbol("Symbol.dispose"));
	runtime.SYMBOL_ASYNC_DISPOSE(runtime.newSymbol("Symbol.asyncDispose"));
};
if (runtime.SYMBOL_ITERATOR() === undefined) makeSymbols();

// `promises.js` puts the loop that runs the jobs here, `timers.js` its own.
runtime.RUN_JOBS(() => {});
runtime.RUN_TIMERS(() => -1);

const files = [];

/**
 * `require` of a name the compiler did not know, or could not find.
 * @param {string} name the name
 * @returns {void}
 */
const requireUnknown = (name) => {
	throw new (require("./errors").Error)(`Cannot find module '${name}'`);
};

runtime.REGISTER((place, run) => {
	files[place] = { run, module: undefined };
});

runtime.REQUIRE((place) => {
	const file = files[place];
	if (file.module === undefined) {
		const module = { exports: {} };
		file.module = module;
		runtime.call(
			file.run,
			module.exports,
			module.exports,
			requireUnknown,
			module,
			"",
			""
		);
	}
	return file.module.exports;
});
