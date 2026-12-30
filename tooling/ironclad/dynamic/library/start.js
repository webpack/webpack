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
// The places of the modules of Node.js the program is linked with, by name.
let nodePlaces;

// What Node.js has and the dynamic mode has not, for the message.
const MISSING =
	" async_hooks child_process cluster dgram dns domain http http2 https inspector module net punycode querystring readline repl sea sqlite stream test tls trace_events v8 vm wasi worker_threads zlib ";

/**
 * `require` as a value: of a module of Node.js, or of a name the compiler did
 * not know, or could not find, which throws.
 * @param {string} name the name
 * @returns {unknown} what the module exports
 */
const requireUnknown = (name) => {
	const text = `${name}`;
	const bare =
		text.length > 5 && runtime.isTextAt(text, "node:", 0)
			? runtime.sliceText(text, 5, text.length)
			: text;
	if (nodePlaces !== undefined) {
		const key = runtime.toKey(bare);
		if (runtime.getOwn(nodePlaces, key)) return requireFile(nodePlaces[key]);
	}
	const error = new (require("./errors").Error)(
		runtime.findText(MISSING, ` ${bare} `, 0) === -1
			? `Cannot find module '${text}'`
			: `Cannot find module '${text}': the dynamic mode does not have this module of Node.js`
	);
	error.code = "MODULE_NOT_FOUND";
	throw error;
};
requireUnknown.resolve = requireUnknown;
requireUnknown.main = undefined;
requireUnknown.cache = {};

/**
 * @param {string} file a file's absolute path
 * @returns {string} the directory it is in
 */
const directoryOf = (file) => {
	let end = file.length;
	while (end > 0) {
		const unit = runtime.unitAt(file, --end);
		if (unit === 47 || unit === 92) break;
	}
	return runtime.sliceText(file, 0, end === 0 ? 1 : end);
};

runtime.REGISTER((place, run, name) => {
	if (typeof name === "string" && runtime.isTextAt(name, "node:", 0)) {
		if (nodePlaces === undefined) nodePlaces = runtime.newObject(null, 0);
		nodePlaces[runtime.sliceText(name, 5, name.length)] = place;
	}
	files[place] = {
		run,
		name: name === undefined ? "" : name,
		module: undefined
	};
});

/**
 * @param {number} place a file's place
 * @param {boolean=} isMain whether it is the program's first
 * @returns {unknown} what it exports, once it has run
 */
const requireFile = (place, isMain = false) => {
	const file = files[place];
	// An ES module, which keeps what it exports itself.
	if (file.name === null) return runtime.call(file.run, undefined);
	if (file.module === undefined) {
		const { name } = file;
		const directory = name === "" ? "" : directoryOf(name);
		const module = {
			id: isMain ? "." : name,
			path: directory,
			exports: {},
			filename: name,
			loaded: false,
			children: [],
			paths: []
		};
		file.module = module;
		if (isMain) requireUnknown.main = module;
		try {
			runtime.call(
				file.run,
				module.exports,
				module.exports,
				requireUnknown,
				module,
				name,
				directory
			);
		} catch (error) {
			// The next one to require it runs it again.
			file.module = undefined;
			throw error;
		}
		module.loaded = true;
	}
	return file.module.exports;
};
runtime.REQUIRE(requireFile);
