/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/*
	Ported from terser (https://github.com/terser/terser), under its license:

	Copyright 2012-2018 (c) Mihai Bazon <mihai.bazon@gmail.com>

	Redistribution and use in source and binary forms, with or without
	modification, are permitted provided that the following conditions
	are met:

	    * Redistributions of source code must retain the above
	      copyright notice, this list of conditions and the following
	      disclaimer.

	    * Redistributions in binary form must reproduce the above
	      copyright notice, this list of conditions and the following
	      disclaimer in the documentation and/or other materials
	      provided with the distribution.

	THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDER "AS IS" AND ANY
	EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
	IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
	PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER BE
	LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY,
	OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
	PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
	PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
	THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR
	TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF
	THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF
	SUCH DAMAGE.
*/

"use strict";

// cspell:ignore Mihai Bazon Mihai, defun, defuns, fnames, funarg, classnames, mangleable, unmangleable, NOINLINE, propmangle, domprops, cname

const {
	DECLARES_CATCH,
	DECLARES_CLASS,
	DECLARES_CONST,
	DECLARES_DEFUN,
	DECLARES_DEF_CLASS,
	DECLARES_FUNARG,
	DECLARES_LAMBDA,
	DECLARES_LET,
	DECLARES_VAR,
	EXPORT_KEEP_NAME,
	isMinifierVariable,
	readTreeScopes,
	writeNames
} = require("./ScopeAnalyzer");
const { getChildFields } = require("./syntax-core");
const {
	A,
	Field,
	Flag,
	NodeType,
	Part,
	readParsedTree
} = require("./syntax-parser");
const { printedNumber } = require("./syntax-printer");
const { domProperties, parserTables } = require("./syntax-printer-data");
const { defaults, hasOwn } = require("./terser-option-names");

/** @import { MinifierScope, MinifierScopeAnalysis, MinifierVariable, TreeDefinition } from "./ScopeAnalyzer.js" */
/** @import { DriverMangleOptions, GivenPropertyMangleOptions, IdentifierSource, MinifyPlugin, MinifyPluginOptions, NameCacheEntry, ParsedTree, PropertyMangleOptions, PropertyNames, SyntaxTree, TokenTable, TreeNames, TreeTokens } from "./syntax-printer.js" */

const CHILD_FIELDS = getChildFields();
const ALL_RESERVED_WORDS = new Set(
	/** @type {string[]} */ (parserTables().ALL_RESERVED_WORDS)
);

/**
 * the original's mangle options, as `formatMangleOptions` defaults them; a key it
 * does not default is read as given.
 * @internal
 * @typedef {object} MangleOptions
 * @property {boolean} eval whether names a scope reading `eval` sees are mangled
 * @property {IdentifierSource} nthIdentifier where mangled names come from
 * @property {boolean} ie8 whether the output works around that engine
 * @property {boolean | RegExp} keepClassnames which class names survive
 * @property {boolean | RegExp} keepFnames which function names survive
 * @property {boolean} module whether the source is a module
 * @property {Set<string>} reserved the names never given
 * @property {boolean} toplevel whether top-level names are mangled
 * @property {boolean=} safari10 whether the output works around that engine
 * @property {{ props: Map<string, string> }=} cache the property names given so far, where names are cached
 * @property {(boolean | Partial<PropertyMangleOptions>)=} properties whether property names are mangled, and how
 */

/**
 * @template V
 * @param {Record<string, V>} object what `mapToObject` wrote
 * @returns {Map<string, V>} the map it came from
 */
const mapFromObject = (object) => {
	/** @type {Map<string, V>} */
	const map = new Map();
	for (const key in object) {
		if (hasOwn(object, key) && key.charAt(0) === "$") {
			map.set(key.slice(1), object[key]);
		}
	}
	return map;
};

/**
 * @template V
 * @param {Map<string, V>} map a map
 * @returns {Record<string, V>} it as an object, each key after a `$`
 */
const mapToObject = (map) => {
	/** @type {Record<string, V>} */
	const object = Object.create(null);
	for (const [key, value] of map) object[`$${key}`] = value;
	return object;
};

/**
 * @param {boolean | RegExp | undefined} setting a `keep_*` option
 * @param {string} name a name
 * @returns {boolean} whether the option keeps it
 */
const keepName = (setting, name) =>
	setting === true || (setting instanceof RegExp && setting.test(name));

/**
 * `format_mangler_options`: the mangle options, defaulted, their
 * reserved names a set that always holds `arguments`.
 * @param {DriverMangleOptions} given the mangle options given
 * @returns {MangleOptions} the options
 */
const formatMangleOptions = (given) => {
	const options = /** @type {MangleOptions} */ (
		/** @type {Omit<MangleOptions, "reserved"> & { reserved: string[] | Set<string> }} */ (
			defaults(given, {
				eval: false,
				nthIdentifier: base54,
				ie8: false,
				keepClassnames: false,
				keepFnames: false,
				module: false,
				reserved: [],
				toplevel: false
			})
		)
	);
	if (options.module) options.toplevel = true;
	options.reserved = new Set(
		Array.isArray(options.reserved) || options.reserved instanceof Set
			? options.reserved
			: []
	);
	options.reserved.add("arguments");
	return options;
};

// The bytes giving the busiest names the shortest must save before the
// mangler does: below it, renaming costs gzip more than it saves.
const SHORTER_NAMES_MIN_SAVING = 200;

// How many of the most counted characters two-character names open with: the
// fewer distinct characters names bring, the fewer bits gzip codes them in.
const PAIR_FIRST_CHARACTERS = 30;

const KEY = 0b00001000;
const MANGLE_PROP = 0b00010000;

/** @typedef {{ reset: () => void, consider: (chars: string, delta: number) => void, sort: () => void }} CharacterCounter an identifier source that counts the characters printed, as `base54` does */

// The alphabet the original names mangled identifiers from: a name opens with one of
// the first, and continues with those or a digit.
const IDENTIFIER_LEADING =
	"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ$_";
const IDENTIFIER_DIGITS = "0123456789";
// Node.js 10 sorts unstably, so characters counted alike are ordered by this
const IDENTIFIER_ALPHABET = IDENTIFIER_LEADING + IDENTIFIER_DIGITS;

/**
 * webpack's character counter for mangled names. the original keys a `Map` by
 * every character it is shown; this counts ASCII without encoding the text.
 * @returns {{ reset: () => void, consider: (str: string, delta: number) => void, sort: () => void, get: (num: number) => string, rank: (name: string) => number, pairs: (count: number, isFree: (name: string) => boolean) => string[], hold: () => () => void }} the counter
 */
const createFrequency = () => {
	const leading = [...IDENTIFIER_LEADING];
	const digits = [...IDENTIFIER_DIGITS];
	const counts = new Float64Array(128);
	/** @type {string[]} */
	let chars = [];
	/**
	 * @param {string} a a character
	 * @param {string} b another
	 * @returns {number} which is counted more
	 */
	const compare = (a, b) =>
		counts[b.charCodeAt(0)] - counts[a.charCodeAt(0)] ||
		IDENTIFIER_ALPHABET.indexOf(a) - IDENTIFIER_ALPHABET.indexOf(b);
	const frequency = {
		reset() {
			counts.fill(0);
		},
		/**
		 * @param {string} str text a name may be read against
		 * @param {number} delta how much each character counts
		 * @returns {void}
		 */
		consider(str, delta) {
			for (let i = str.length; --i >= 0;) {
				const code = str.charCodeAt(i);
				if (code < 128) counts[code] += delta;
			}
		},
		sort() {
			// Equal counts keep the original alphabet order, including after a recount.
			chars = [...leading].sort(compare);
			chars.push(...[...digits].sort(compare));
		},
		/**
		 * @param {number} num which name
		 * @returns {string} the name
		 */
		get(num) {
			if (num < 54) return chars[num];
			let name = "";
			let base = 54;
			num++;
			do {
				num--;
				name += chars[num % base];
				num = Math.floor(num / base);
				base = 64;
			} while (num > 0);
			return name;
		},
		/**
		 * @param {string} name a name of one character
		 * @returns {number} which name it is
		 */
		rank(name) {
			return chars.indexOf(name);
		},
		/**
		 * Two-character names, opening with as few of the characters counted most
		 * as reach the count, their second character the most counted first.
		 * @param {number} count how many names, no more than are free
		 * @param {(name: string) => boolean} isFree whether a name may be handed out
		 * @returns {string[]} the names
		 */
		pairs(count, isFree) {
			const seconds = [...chars].sort(compare);
			let width = Math.max(
				PAIR_FIRST_CHARACTERS,
				Math.ceil(count / seconds.length)
			);
			// Names not free can leave a width short, which the next one makes up for.
			for (;;) {
				/** @type {string[]} */
				const names = [];
				for (const second of seconds) {
					for (let i = 0; i < width; i++) {
						const name = chars[i] + second;
						if (names.length === count) return names;
						if (isFree(name)) names.push(name);
					}
				}
				if (names.length === count) return names;
				width++;
			}
		},
		/**
		 * @returns {() => void} puts back what is counted now, once other runs counted theirs
		 */
		hold() {
			const heldCounts = [...counts];
			const heldChars = chars;
			return () => {
				counts.set(heldCounts);
				chars = heldChars;
			};
		}
	};
	frequency.reset();
	frequency.sort();
	return frequency;
};

// The mangler's source of names, unless `nthIdentifier` gives another.
const base54 = createFrequency();

/**
 * @param {IdentifierSource} identifiers an identifier source
 * @returns {identifiers is Required<IdentifierSource>} whether it orders its names by the characters counted
 */
const countsFrequency = (identifiers) =>
	Boolean(identifiers.reset && identifiers.consider && identifiers.sort);

/**
 * Tells a generator given as `nthIdentifier` that has no other name to give, as
 * one giving a single name has none once that is taken.
 * @param {IdentifierSource} identifiers a source of names
 * @returns {(name: string) => boolean} given each name turned down, whether more of them repeat than are new
 */
const runsOutOf = (identifiers) => {
	// The own generator repeats none.
	if (identifiers === base54) return () => false;
	/** @type {Set<string>} */
	const refused = new Set();
	let repeats = 0;
	return (name) => {
		if (refused.has(name)) return ++repeats > refused.size;
		refused.add(name);
		return false;
	};
};

const NUMERIC = /^-?[0-9]+(\.[0-9]+)?(e[+-][0-9]+)?$/;

/** @type {Set<string> | undefined} */
let builtins;
/**
 * `find_builtins`: the DOM's property names and every standard
 * global's, which a property keeps unless `builtins` is set.
 * @returns {Set<string>} the names
 */
const builtinNames = () => {
	if (builtins !== undefined) return builtins;
	builtins = new Set(domProperties());
	for (const name of [
		"null",
		"true",
		"false",
		"NaN",
		"Infinity",
		"-Infinity",
		"undefined"
	]) {
		builtins.add(name);
	}
	// A global some engines lack adds no names: the original's empty function adds
	// only `length`, `name`, `prototype` and `constructor`, which `Object` has.
	/**
	 * @template {"Symbol" | "Map" | "Promise" | "Proxy" | "Reflect" | "Set" | "WeakMap" | "WeakSet"} N
	 * @param {N} name a global some engines lack
	 * @returns {(typeof global)[N] | Record<string, never>} the global, or nothing to read names from
	 */
	const optional = (name) => global[name] || {};
	for (const ctor of [
		Object,
		Array,
		Function,
		Number,
		String,
		Boolean,
		Error,
		Math,
		Date,
		RegExp,
		optional("Symbol"),
		ArrayBuffer,
		DataView,
		decodeURI,
		decodeURIComponent,
		encodeURI,
		encodeURIComponent,
		// eslint-disable-next-line no-eval
		eval,
		EvalError,
		Float32Array,
		Float64Array,
		Int8Array,
		Int16Array,
		Int32Array,
		// The same names as the globals: a function's own are `length` and `name`.
		Number.isFinite,
		Number.isNaN,
		JSON,
		optional("Map"),
		Number.parseFloat,
		Number.parseInt,
		optional("Promise"),
		optional("Proxy"),
		RangeError,
		ReferenceError,
		optional("Reflect"),
		optional("Set"),
		SyntaxError,
		TypeError,
		Uint8Array,
		Uint8ClampedArray,
		Uint16Array,
		Uint32Array,
		URIError,
		optional("WeakMap"),
		optional("WeakSet")
	]) {
		for (const name of Object.getOwnPropertyNames(ctor)) builtins.add(name);
		if ("prototype" in ctor && ctor.prototype) {
			for (const name of Object.getOwnPropertyNames(ctor.prototype)) {
				builtins.add(name);
			}
		}
	}
	return builtins;
};

/**
 * Chooses which property names to mangle and what each becomes.
 * @param {GivenPropertyMangleOptions} given the `mangle.properties` options
 * @param {Set<string>} annotatedNames the names marked for mangling
 * @param {Set<string> | null} quoted the reserved names including quoted keys, if collected
 * @returns {PropertyNames} the names
 */
const propertyNames = (given, annotatedNames, quoted) => {
	const options = /** @type {PropertyMangleOptions} */ (
		/** @type {Omit<PropertyMangleOptions, "reserved"> & { reserved: string[] | string | null }} */ (
			defaults(
				given,
				{
					builtins: false,
					cache: null,
					debug: false,
					keepQuoted: false,
					nthIdentifier: base54,
					onlyCache: false,
					regex: null,
					reserved: null,
					undeclared: false,
					onlyAnnotated: false
				},
				true
			)
		)
	);
	const identifiers = options.nthIdentifier;

	const reserved =
		quoted ||
		new Set(
			Array.isArray(options.reserved) ? options.reserved : [options.reserved]
		);
	// Reuse the built-in names across files without adding user names to them.
	const standard = options.builtins ? undefined : builtinNames();
	/**
	 * @param {string} name a property name
	 * @returns {boolean} whether the name must be kept
	 */
	const isReserved = (name) =>
		reserved.has(name) || (standard !== undefined && standard.has(name));
	let counter = -1;
	/** @type {Map<string, string>} */
	const cache = options.cache ? options.cache.props : new Map();
	const onlyAnnotated = options.onlyAnnotated;
	const regex = options.regex && new RegExp(options.regex);
	// `debug` is false, or the suffix a debug name ends in: `true` is none.
	const debug = options.debug !== false;
	const debugSuffix = options.debug === true ? "" : options.debug;
	/** @type {Set<string>} */
	const toMangle = new Set();
	/** @type {Set<string>} */
	const unmangleable = new Set();
	// A name already handed out is not handed out again.
	const handedOut = new Set(cache.values());
	for (const mangled of handedOut) unmangleable.add(mangled);
	const keepQuoted = Boolean(options.keepQuoted);

	/**
	 * @param {string} name a property name
	 * @returns {boolean} whether it may be renamed
	 */
	const canMangle = (name) => {
		if (unmangleable.has(name)) return false;
		if (isReserved(name)) return false;
		if (options.onlyCache) return cache.has(name);
		return !NUMERIC.test(name);
	};
	/**
	 * @param {string} name a property name
	 * @returns {boolean} whether it is renamed
	 */
	const shouldMangle = (name) => {
		if (onlyAnnotated && !annotatedNames.has(name)) return false;
		if (regex && !regex.test(name)) return annotatedNames.has(name);
		if (isReserved(name)) return false;
		return cache.has(name) || toMangle.has(name);
	};
	/**
	 * @param {string} name a property name found
	 * @returns {void}
	 */
	const add = (name) => {
		if (
			canMangle(name) ||
			(handedOut.has(name) && !isReserved(name) && !options.onlyCache)
		) {
			toMangle.add(name);
		}
		if (!shouldMangle(name)) unmangleable.add(name);
	};
	/**
	 * @param {string} name a property name
	 * @returns {string} what it is renamed to
	 */
	const mangle = (name) => {
		if (!shouldMangle(name)) return name;
		let mangled = cache.get(name);
		if (!mangled) {
			if (debug) {
				const debugName = `_$${name}$${debugSuffix}_`;
				if (canMangle(debugName)) mangled = debugName;
			}
			if (!mangled) {
				const runsOut = runsOutOf(identifiers);
				mangled = identifiers.get(++counter);
				while (!canMangle(mangled)) {
					if (runsOut(mangled)) return name;
					mangled = identifiers.get(++counter);
				}
			}
			cache.set(name, mangled);
		}
		return mangled;
	};
	return {
		add,
		mangle,
		keepQuoted,
		undeclared: Boolean(options.undeclared),
		identifiers
	};
};

// A number a radix prefix spells, and one whose digits underscores separate.
const PREFIXED_NUMBER =
	/\b0(?:[xX][\da-fA-F_]+|[oO][0-7_]+|[bB][01_]+)\b(?!n)/g;
const SEPARATED_NUMBER = /\b\d+(?:_\d+)+\b/g;
const ANY_DIGIT = /\d/;
// A decimal number, which `makeNum` may spell otherwise: `3.70` as `3.7`,
// `37e-1` as `3.7`, `1000` as `1e3`. A legacy octal like `010` is left out.
// Skip plain integers below 1000, which printedNumber always keeps.
const DECIMAL_NUMBER =
	/(?:\b(?!0\d)(?=\d{4}|\d{1,3}[.eE])\d+(?:\.\d*)?|\B\.\d+)(?:[eE][+-]?\d+)?\b(?!n)/g;

// A `\xHH` escape of a character a string prints as itself: printable ASCII
// but the delimiters and the backslash. Every other escape matches whole, so
// the `x41` of `\\x41` is read as the text it is.
const PRINTABLE_HEX_ESCAPE =
	/\\(?:x(2[0-13-689a-fA-F]|[3-7][\da-fA-F])|[\s\S])/g;

/**
 * Whether a comment's characters count in its source as they are written:
 * no escape is decoded and no number spelled otherwise among them.
 * @param {string} value the comment's text
 * @returns {boolean} true when they do
 */
const countsAsWritten = (value) => {
	if (value.includes("\\")) return false;
	if (!ANY_DIGIT.test(value)) return true;
	PREFIXED_NUMBER.lastIndex = 0;
	if (PREFIXED_NUMBER.test(value)) return false;
	SEPARATED_NUMBER.lastIndex = 0;
	if (SEPARATED_NUMBER.test(value)) return false;
	DECIMAL_NUMBER.lastIndex = 0;
	/** @type {RegExpExecArray | null} */
	let match;
	while ((match = DECIMAL_NUMBER.exec(value)) !== null) {
		if (printedNumber(match[0]) !== match[0]) return false;
	}
	return true;
};

/**
 * Counts a source's characters with its escapes decoded and its numbers as
 * they print, so writing `0x7` for `7`, `37e-1` for `3.7`, `\u0061` or `\x61`
 * for `a` counts no differently; a number counts as the difference it makes.
 * @param {CharacterCounter} identifiers the counter
 * @param {string} source the source
 * @returns {void}
 */
const considerAsPrinted = (identifiers, source) => {
	const unescaped = source.includes("\\x")
		? source.replace(
				PRINTABLE_HEX_ESCAPE,
				/**
				 * @param {string} written the escape as written
				 * @param {string | undefined} hex the digits of a `\\xHH` it decodes
				 * @returns {string} the character it prints as, or the escape
				 */
				(written, hex) =>
					hex === undefined ||
					hex === "5c" ||
					hex === "5C" ||
					hex === "7f" ||
					hex === "7F"
						? written
						: String.fromCharCode(Number.parseInt(hex, 16))
			)
		: source;
	const text = unescaped.includes("\\u")
		? unescaped.replace(
				/\\u\{([\da-fA-F]+)\}|\\u([\da-fA-F]{4})/g,
				/**
				 * @param {string} written the escape as written
				 * @param {string | undefined} braced the digits of a `\\u{...}` escape
				 * @param {string | undefined} hex the digits of a `\\uXXXX` escape
				 * @returns {string} the character the escape names
				 */
				(written, braced, hex) => {
					// one of the two groups always matches
					const code = Number.parseInt(
						/** @type {string} */ (braced || hex),
						16
					);
					return code <= 0x10ffff ? String.fromCodePoint(code) : written;
				}
			)
		: unescaped;
	identifiers.consider(text, 1);
	if (!ANY_DIGIT.test(text)) return;
	// WHY: neither kind of number reaches into the other, both bounded by a
	// character no word holds, so each is found in the text as written.
	let written = "";
	let printed = "";
	/** @type {RegExpExecArray | null} */
	let match;
	PREFIXED_NUMBER.lastIndex = 0;
	while ((match = PREFIXED_NUMBER.exec(text)) !== null) {
		written += match[0];
		printed += printedNumber(match[0]);
	}
	SEPARATED_NUMBER.lastIndex = 0;
	while ((match = SEPARATED_NUMBER.exec(text)) !== null) {
		written += match[0];
		printed += printedNumber(match[0]);
	}
	DECIMAL_NUMBER.lastIndex = 0;
	while ((match = DECIMAL_NUMBER.exec(text)) !== null) {
		const spelled = printedNumber(match[0]);
		if (spelled === match[0]) continue;
		written += match[0];
		printed += spelled;
	}
	if (written.length === 0) return;
	identifiers.consider(written, -1);
	identifiers.consider(printed, 1);
};

/**
 * Whether a name a `with` body spells keeps it, in a scope whose other names
 * are mangled.
 * @param {MinifierVariable} definition the definition
 * @param {MangleOptions} options the formatted mangle options
 * @returns {boolean} whether it is kept
 */
const keptByWith = (definition, options) => {
	const scope = /** @type {MinifierScope} */ (definition.scope);
	return (
		!options.eval &&
		scope.usesWith &&
		scope.withNames !== null &&
		scope.withNames.has(definition.name)
	);
};

/**
 * `SymbolDef#unmangleable`: whether mangling keeps a name as written.
 * @param {MinifierVariable} definition the definition
 * @param {MangleOptions} options the formatted mangle options
 * @param {Set<MinifierVariable> | null} keptDefinitions the declarators `keepFnames` keeps, while mangling
 * @param {Set<MinifierVariable> | null=} keptClasses the declarators naming an anonymous class `keepClassnames` keeps
 * @returns {boolean} whether its name is kept
 */
const isUnmangleable = (definition, options, keptDefinitions, keptClasses) => {
	const { name } = definition;
	const scope = /** @type {MinifierScope} */ (definition.scope);
	const first = definition.kind;
	if (
		keptDefinitions !== null &&
		keptDefinitions.has(definition) &&
		keepName(options.keepFnames, name)
	) {
		return true;
	}
	if (keptClasses && keptClasses.has(definition)) return true;
	return (
		(definition.global && !options.toplevel) ||
		// A script's `undefined`, `NaN` and `Infinity` stay: the global object
		// holds them read-only, and a lexical binding of one throws.
		(definition.global &&
			!options.module &&
			(name === "undefined" || name === "NaN" || name === "Infinity")) ||
		(definition.export & EXPORT_KEEP_NAME) !== 0 ||
		definition.undeclared ||
		// Renamed, it would let the function it keeps in its block hoist.
		(scope.hoistBlockers !== null && scope.hoistBlockers.has(name)) ||
		(!options.eval &&
			(scope.usesEval ||
				(scope.usesWith && scope.withNames === null) ||
				keptByWith(definition, options))) ||
		((first === DECLARES_LAMBDA ||
			first === DECLARES_DEFUN ||
			// A function's name its body declares again.
			scope.functionName === definition) &&
			keepName(options.keepFnames, name)) ||
		((first === DECLARES_CLASS || first === DECLARES_DEF_CLASS) &&
			keepName(options.keepClassnames, name))
	);
};

/** @typedef {Map<MinifierVariable, Map<string, { saving: number, sites: number }>>} SpelledByDefinition each definition a key or an import or export spells a name beside, what each such name saves it and at how many of its uses */

/**
 * `manglePrivateProperties`: one name for each private name, in
 * the order its transform first meets them.
 * @typedef {object} PrivateNames
 * @property {{ get: (index: number) => string }} identifiers the identifier source
 * @property {number} counter the names handed out, less one
 * @property {Map<string, string>} names each private name's mangled one
 * @property {Set<string> | null} kept the names a direct `eval` reads, which stay
 * @property {SyntaxTree} tree the tree the names are read from
 * @property {string} text the source it was parsed from
 */

/**
 * The definition a catch parameter redefines in the enclosing function
 * scope, which owns the name the two share.
 * @param {MinifierVariable} definition the catch parameter's definition
 * @returns {MinifierVariable | undefined} the definition it redefines
 */
const redefinedCatchDefinition = (definition) => {
	const { scope } = definition;
	return definition.kind === DECLARES_CATCH && scope.variableScope !== scope
		? /** @type {MinifierVariable | undefined} */ (
				scope.variableScope.getBinding(definition.name)
			)
		: undefined;
};

/**
 * The scope whose count of names hands a definition its name: a block's
 * function counts in its function, where `next_mangled` does.
 * @param {MinifierVariable} definition the definition
 * @param {Set<MinifierScope>} blockDefunScopes the function scopes holding a block's function
 * @returns {MinifierScope} the scope
 */
const countingScopeOf = (definition, blockDefunScopes) => {
	const owner = /** @type {MinifierScope} */ (definition.scope);
	return blockDefunScopes.size !== 0 &&
		blockDefunScopes.has(/** @type {MinifierScope} */ (owner.variableScope))
		? /** @type {MinifierScope} */ (owner.variableScope)
		: owner;
};

/**
 * Each definition a key or an import or export spells a name beside, with
 * the characters each name spelled saves it.
 * @param {MinifierScopeAnalysis} analysis the scopes
 * @returns {SpelledByDefinition | null} the definitions, none where nothing spells one
 */
const spelledNamesOf = (analysis) => {
	const names = analysis.spelledNames;
	if (names === null || names.identifiers.length === 0) return null;
	const { identifiers, spellings, savings } = names;
	/** @type {SpelledByDefinition} */
	const byDefinition = new Map();
	for (let i = 0; i < identifiers.length; i++) {
		const definition = identifiers[i].definition;
		if (!isMinifierVariable(definition)) continue;
		let saved = byDefinition.get(definition);
		if (saved === undefined) {
			saved = new Map();
			byDefinition.set(definition, saved);
		}
		const known = saved.get(spellings[i]);
		if (known === undefined) {
			saved.set(spellings[i], { saving: savings[i], sites: 1 });
		} else {
			known.saving += savings[i];
			known.sites++;
		}
	}
	return byDefinition.size === 0 ? null : byDefinition;
};

/**
 * The name spelled beside a definition that saves it the most, where a
 * longer name costs its every use more than the spelling saves.
 * @param {MinifierVariable} definition the definition
 * @param {Map<string, { saving: number, sites: number }> | undefined} saved what each name spelled beside it saves, and at how many uses
 * @param {Map<TreeDefinition, number> | null} readsGone how many reads of each definition print no name
 * @param {boolean} sharesParameters whether the pass aligns sibling parameters
 * @param {boolean} prefersSetterKeys whether unused setter formals may repeat their keys
 * @returns {string | undefined} the preferred spelling, none without an eligible hint
 */
const spelledNameFor = (
	definition,
	saved,
	readsGone,
	sharesParameters,
	prefersSetterKeys
) => {
	if (saved === undefined) return;
	const uses =
		definition.referenceCount -
		((readsGone !== null && readsGone.get(definition)) || 0) +
		1;
	const scope = /** @type {MinifierScope} */ (definition.scope);
	const variables = /** @type {MinifierVariable[]} */ (scope.variables);
	/** @type {string | undefined} */
	let best;
	/** @type {string | undefined} */
	let setterKey;
	// One byte saved gzips worse than the names counted out after it shift.
	let bestSaving = 1;
	for (const [name, { saving, sites }] of saved) {
		// Its every use costs the bytes it writes past a name one long, but
		// where it is spelled, which the saving already counts.
		const net =
			saving - (Buffer.byteLength(name) - 1) * Math.max(uses - sites, 0);
		if (
			prefersSetterKeys &&
			saving === 0 &&
			sites === 1 &&
			saved.size === 1 &&
			name.length === 1 &&
			definition.kind === DECLARES_FUNARG &&
			definition.declarations === 1 << DECLARES_FUNARG &&
			definition.referenceCount === 0 &&
			!definition.global &&
			definition.export === 0 &&
			!definition.written &&
			!definition.referencedInClosure &&
			scope.type === "function" &&
			scope.childScopes.length === 0 &&
			variables.length === 2 &&
			variables[0].name === "arguments" &&
			variables[0].referenceCount === 0 &&
			variables[1] === definition &&
			!scope.isPinned()
		) {
			setterKey = name;
		}
		if (
			net > bestSaving ||
			// Keeping an authored shorthand in a leaf cannot shift another local name.
			(net === 0 &&
				definition.name === name &&
				!sharesParameters &&
				saving === 2 &&
				sites === 1 &&
				saved.size === 1 &&
				definition.kind === DECLARES_FUNARG &&
				definition.declarations === 1 << DECLARES_FUNARG &&
				definition.referenceCount === 1 &&
				uses === 2 &&
				!definition.global &&
				definition.export === 0 &&
				!definition.written &&
				!definition.referencedInClosure &&
				scope.type === "function" &&
				A.fieldCount(Field.params, scope.node) === 1 &&
				A.type(A.field(0, Field.params, scope.node)) === NodeType.Identifier &&
				variables.length === 1 &&
				variables[0] === definition &&
				scope.childScopes.length === 0 &&
				!scope.isPinned())
		) {
			best = name;
			bestSaving = net;
		}
	}
	return best === undefined ? setterKey : best;
};

/**
 * @param {MinifierScope["childScopes"]} siblings the outermost scopes
 * @param {MinifierVariable} global the first short name, unavailable where read
 * @returns {number} how many leading parameters can share names across a shadowing boundary
 */
const sharedParameters = (siblings, global) => {
	if (siblings.length < 2) return 0;
	const first = /** @type {MinifierVariable[]} */ (siblings[0].variables);
	const start = first.length !== 0 && first[0].name === "arguments" ? 1 : 0;
	let end = start;
	while (end < first.length && first[end].kind === DECLARES_FUNARG) end++;
	if (end === start || end - start >= IDENTIFIER_LEADING.length) return 0;
	let readers = 0;
	for (let i = 0; i < siblings.length; i++) {
		const sibling = /** @type {MinifierScope} */ (siblings[i]);
		if (sibling.enclosed.includes(global)) readers++;
		const variables = /** @type {MinifierVariable[]} */ (sibling.variables);
		if (variables.length < end) return 0;
		for (let j = 0; j < end; j++) {
			if (
				variables[j].kind !== DECLARES_FUNARG ||
				variables[j].name !== first[j].name
			) {
				return 0;
			}
		}
	}
	return readers === 0 || readers === siblings.length ? 0 : end - start;
};

// WHY: a name many functions read shifts the names each of them hands out,
// so their parameters repeat less. Measured on 118 bundles: from 8 letters
// left to what the functions declare, and from 5 readers, gzip gains flatten.
const CAPTURED_NAMES_FROM = 8;
const CAPTURED_MIN_READERS = 5;

/**
 * @param {MinifierScope} toplevel the outermost scope
 * @returns {Map<TreeDefinition, number>} by definition, how many scopes inside its own read it
 */
const capturingScopes = (toplevel) => {
	/** @type {Map<TreeDefinition, number>} */
	const readers = new Map();
	const pending = [toplevel];
	while (pending.length !== 0) {
		const scope = /** @type {MinifierScope} */ (pending.pop());
		for (const definition of scope.enclosed) {
			if (definition.scope !== scope) {
				readers.set(definition, (readers.get(definition) || 0) + 1);
			}
		}
		for (const child of scope.childScopes) {
			pending.push(/** @type {MinifierScope} */ (child));
		}
	}
	return readers;
};

/**
 * @param {MinifierVariable} parameter a parameter of a method
 * @returns {string | undefined} the key of a method with one simple parameter
 */
const methodKeyOfParameter = (parameter) => {
	const scope = /** @type {MinifierScope} */ (parameter.scope);
	if (
		scope.variables.length !== 2 ||
		scope.variables[0].name !== "arguments" ||
		scope.variables[1] !== parameter ||
		A.type(scope.node) !== NodeType.FunctionExpression ||
		A.fieldCount(Field.params, scope.node) !== 1 ||
		A.type(A.field(0, Field.params, scope.node)) !== NodeType.Identifier
	) {
		return;
	}
	// The parser normally allocates the property just after its value.
	// Edits can break that ordering, so verify the edge before sharing.
	const property = scope.node + 1;
	if (A.type(property) !== NodeType.Property) return;
	const key = A.field(0, Field.key, property);
	if (
		A.field(0, Field.value, property) === scope.node &&
		!A.flag(Flag.computed, property) &&
		A.type(key) === NodeType.Identifier
	) {
		return A.name(key);
	}
};

/**
 * Finds captures whose every crossing reference prints no identifier,
 * allocating entries only for pairs reached by a absent reference.
 * @param {MinifierScopeAnalysis} analysis the bindings and private captured references
 * @param {Uint8Array} absent the collector's per-node read flags
 * @param {number} mask the flag proving a reference prints no name
 * @param {Set<MinifierScope> | null} barriers scopes with synthetic enclosure edges
 * @returns {Map<MinifierScope, Set<MinifierVariable>> | null} captures proved dead, or none
 */
const deadCapturePairs = (analysis, absent, mask, barriers) => {
	const captured = analysis.capturedReferences;
	if (captured === null) return null;
	const { nodes, scopes } = captured;
	/** @type {Map<MinifierScope, Set<MinifierVariable>> | null} */
	let dead = null;
	for (let i = 0; i < nodes.length; i++) {
		if ((absent[nodes[i]] & mask) === 0) continue;
		const definition = analysis.definitions[nodes[i]];
		if (!isMinifierVariable(definition)) continue;
		for (
			let scope = /** @type {MinifierScope | null} */ (scopes[i]);
			scope !== null && scope !== definition.scope;
			scope = /** @type {MinifierScope | null} */ (scope.upper)
		) {
			if (barriers !== null && barriers.has(scope)) continue;
			if (dead === null) dead = new Map();
			let definitions = dead.get(scope);
			if (definitions === undefined) {
				definitions = new Set();
				dead.set(scope, definitions);
			}
			definitions.add(definition);
		}
	}
	if (dead === null) return null;
	for (let i = 0; i < nodes.length; i++) {
		if ((absent[nodes[i]] & mask) !== 0) continue;
		const definition = analysis.definitions[nodes[i]];
		if (!isMinifierVariable(definition)) continue;
		for (
			let scope = /** @type {MinifierScope | null} */ (scopes[i]);
			scope !== null && scope !== definition.scope;
			scope = /** @type {MinifierScope | null} */ (scope.upper)
		) {
			const definitions = dead.get(scope);
			if (definitions === undefined) continue;
			definitions.delete(definition);
			if (definitions.size === 0) dead.delete(scope);
		}
		if (dead.size === 0) return null;
	}
	return dead;
};

/**
 * `mangle_names` over an analysis: names each label, then each
 * definition it may rename, setting their `mangledName`.
 * @param {MinifierScopeAnalysis} analysis the scopes, as `analyzeMinifierScope` read them
 * @param {MangleOptions} options the formatted mangle options
 * @param {Set<MinifierVariable> | null=} unprinted definitions no name of which prints, which take no name
 * @param {Map<TreeDefinition, number> | null=} readsGone how many reads of each definition print no name, which ranking names by reads leaves out
 * @param {Set<string> | null=} keptGlobals names of a script's global object properties the code reads, whose top-level definitions keep their names
 * @param {Map<MinifierVariable, MinifierScope> | null=} placements committed destination scopes of definitions printed in place
 * @param {Uint8Array | null=} absent the collector's per-node read flags
 * @param {number=} absenceMask the flag proving a reference prints no name
 * @param {Set<MinifierScope> | null=} captureBarriers scopes with synthetic enclosure edges
 * @returns {void}
 */
const mangleManglingScopes = (
	analysis,
	options,
	unprinted = null,
	readsGone = null,
	keptGlobals = null,
	placements = null,
	absent = null,
	absenceMask = 0,
	captureBarriers = null
) => {
	const identifiers = options.nthIdentifier;
	const { reserved, cache } = options;
	const { labels, blockDefunScopes, catchParameters } = analysis;
	const planned =
		placements !== null &&
		placements.size !== 0 &&
		identifiers === base54 &&
		!cache &&
		!options.ie8 &&
		!options.safari10 &&
		!options.keepFnames &&
		!options.keepClassnames &&
		!options.eval
			? placements
			: null;
	/** @type {Map<MinifierScope, MinifierVariable[]> | null} */
	let placedIn = null;
	if (planned !== null) {
		placedIn = new Map();
		for (const [definition, owner] of planned) {
			const definitions = placedIn.get(owner);
			if (definitions === undefined) placedIn.set(owner, [definition]);
			else definitions.push(definition);
		}
	}
	/** @type {Set<MinifierVariable> | null} */
	let keptDefinitions = null;
	const { functionDeclarators, classDeclarators } = analysis;
	if (functionDeclarators !== null) {
		keptDefinitions = new Set();
		for (let i = 0; i < functionDeclarators.length; i++) {
			const identifier = functionDeclarators[i];
			if (keepName(options.keepFnames, identifier.name)) {
				keptDefinitions.add(
					/** @type {MinifierVariable} */ (identifier.definition)
				);
			}
		}
	}
	/** @type {Set<MinifierVariable> | null} */
	let keptClasses = null;
	if (classDeclarators !== null) {
		keptClasses = new Set();
		for (let i = 0; i < classDeclarators.length; i++) {
			const identifier = classDeclarators[i];
			if (keepName(options.keepClassnames, identifier.name)) {
				keptClasses.add(
					/** @type {MinifierVariable} */ (identifier.definition)
				);
			}
		}
	}
	for (let i = 0; i < labels.length; i++) {
		const label = labels[i];
		let counter = label.parent === null ? -1 : label.parent.counter;
		const runsOut = runsOutOf(identifiers);
		let name = identifiers.get(++counter);
		while (ALL_RESERVED_WORDS.has(name)) {
			if (runsOut(name)) {
				({ name } = label);
				break;
			}
			name = identifiers.get(++counter);
		}
		label.counter = counter;
		label.mangledName = name;
	}

	/** @type {MinifierVariable[]} */
	const toMangle = [];
	// An export's own name, which no scope hands out even where it is unseen.
	/** @type {Set<string>} */
	const unmangleableNames = new Set();
	/**
	 * @param {MinifierVariable} definition a definition in some scope
	 * @param {boolean=} placed whether its destination scope collects a placed definition
	 * @returns {void}
	 */
	const collect = (definition, placed = false) => {
		if (!placed && planned !== null && planned.has(definition)) return;
		if (unprinted !== null && unprinted.has(definition)) return;
		if (
			definition.export & EXPORT_KEEP_NAME ||
			(definition.global &&
				keptGlobals !== null &&
				keptGlobals.has(definition.name) &&
				// Only `eval` reaches a lexical one by name, which `eval: true` renames.
				!(
					options.eval &&
					(definition.kind === DECLARES_LET ||
						definition.kind === DECLARES_CONST ||
						definition.kind === DECLARES_CLASS ||
						definition.kind === DECLARES_DEF_CLASS)
				))
		) {
			unmangleableNames.add(definition.name);
		} else if (!reserved.has(definition.name)) {
			toMangle.push(definition);
			// Kept beside names mangled in its own scope, which no other may take.
			if (keptByWith(definition, options)) {
				unmangleableNames.add(definition.name);
			}
		}
	};
	if (cache) {
		for (const definition of analysis.globals.values()) collect(definition);
	}
	const legacyCatch = options.ie8 || options.safari10;
	// WHY: a switch's block scope opens before the function scopes of its
	// discriminant, so the order catch parameters were met in is not this
	// walk's, which would name one before the function around it.
	/** @type {Map<MinifierScope, MinifierVariable[]> | null} */
	let catchParametersByScope = null;
	if (!legacyCatch && catchParameters.length !== 0) {
		catchParametersByScope = new Map();
		for (let i = 0; i < catchParameters.length; i++) {
			const definition = /** @type {MinifierVariable} */ (
				catchParameters[i].definition
			);
			const scope = /** @type {MinifierScope} */ (definition.scope);
			const list = catchParametersByScope.get(scope);
			if (list === undefined) catchParametersByScope.set(scope, [definition]);
			else list.push(definition);
		}
	}
	const preferPeers =
		identifiers === base54 &&
		!cache &&
		!legacyCatch &&
		!options.keepFnames &&
		!options.keepClassnames &&
		!options.eval &&
		!analysis.toplevel.isPinned() &&
		(placements === null || placements.size === 0);
	/** @type {MinifierScope | null} */
	let loopOwner = null;
	/** @type {MinifierVariable | null} */
	let loopIterator = null;
	/** @type {MinifierVariable | null} */
	let loopPeer = null;
	let loopType = 0;
	let loopAwaits = false;
	/** @type {Map<MinifierVariable, MinifierVariable> | null} */
	let loopPeers = null;
	// The scopes in the order opened: a scope's children, the first on top.
	/** @type {MinifierScope[]} */
	const pending = [analysis.toplevel];
	while (pending.length !== 0) {
		const scope = /** @type {MinifierScope} */ (pending.pop());
		const { variables, childScopes } = scope;
		if (preferPeers && scope.type === "for" && !scope.isPinned()) {
			const node = scope.node;
			const type = A.type(node);
			if (
				type === NodeType.ForInStatement ||
				type === NodeType.ForOfStatement
			) {
				const head = A.field(0, Field.left, node);
				const body = A.field(0, Field.body, node);
				const right = A.field(0, Field.right, node);
				const variableScope = /** @type {MinifierScope} */ (
					scope.variableScope
				);
				if (
					A.type(head) === NodeType.VariableDeclaration &&
					A.fieldCount(Field.declarations, head) === 1 &&
					A.type(right) === NodeType.Identifier &&
					(A.type(body) === NodeType.EmptyStatement ||
						(A.type(body) === NodeType.BlockStatement &&
							A.fieldCount(Field.body, body) === 0)) &&
					!variableScope.isPinned()
				) {
					const declarator = A.field(0, Field.declarations, head);
					const id = A.field(0, Field.id, declarator);
					const definition = analysis.definitions[id];
					const iterator = analysis.definitions[right];
					if (
						A.type(id) === NodeType.Identifier &&
						A.field(0, Field.init, declarator) === 0 &&
						isMinifierVariable(definition) &&
						isMinifierVariable(iterator) &&
						!definition.global &&
						definition.export === 0 &&
						!definition.written &&
						definition.referenceCount === 0 &&
						(unprinted === null || !unprinted.has(definition))
					) {
						const kind = A.textOf(Part.kind, head);
						const awaits = A.flag(Flag.await, node);
						if (
							kind === "var" &&
							definition.declarations === 1 << DECLARES_VAR &&
							definition.scope === variableScope &&
							variableScope !== analysis.toplevel
						) {
							loopOwner = /** @type {MinifierScope | null} */ (scope.upper);
							loopIterator = iterator;
							loopPeer = definition;
							loopType = type;
							loopAwaits = awaits;
						} else if (
							(kind === "let" || kind === "const") &&
							definition.declarations ===
								1 << (kind === "let" ? DECLARES_LET : DECLARES_CONST) &&
							definition.scope === scope &&
							variables.length === 1 &&
							loopPeer !== null &&
							scope.upper === loopOwner &&
							iterator === loopIterator &&
							type === loopType &&
							awaits === loopAwaits
						) {
							if (loopPeers === null) loopPeers = new Map();
							loopPeers.set(definition, loopPeer);
						}
					}
				}
			}
		}
		for (let j = childScopes.length; --j >= 0;) {
			pending.push(/** @type {MinifierScope} */ (childScopes[j]));
		}
		for (let j = 0; j < variables.length; j++) {
			collect(/** @type {MinifierVariable} */ (variables[j]));
		}
		const placed = placedIn === null ? undefined : placedIn.get(scope);
		if (placed !== undefined) {
			for (const definition of placed) collect(definition, true);
		}
		// A catch parameter is named where the walk meets it, reserved or not.
		if (catchParametersByScope === null || scope.type !== "catch") {
			continue;
		}
		const parameters = catchParametersByScope.get(scope);
		if (parameters !== undefined) {
			for (let j = 0; j < parameters.length; j++) {
				toMangle.push(parameters[j]);
			}
		}
	}

	if (
		cache ||
		legacyCatch ||
		options.keepFnames ||
		options.keepClassnames ||
		identifiers !== base54
	) {
		mangleEveryOption(
			toMangle,
			options,
			keptDefinitions,
			unmangleableNames,
			blockDefunScopes,
			keptClasses,
			unprinted
		);
		return;
	}

	// A global read in only one sibling would shift its whole parameter
	// list. Try that name after their shared parameters, still available to locals.
	const firstGlobal = analysis.globals.get(identifiers.get(0));
	const shared =
		firstGlobal === undefined
			? 0
			: sharedParameters(analysis.toplevel.childScopes, firstGlobal);

	const deadCaptures =
		absent !== null &&
		absenceMask !== 0 &&
		!options.eval &&
		!analysis.toplevel.usesEval &&
		!analysis.toplevel.usesWith &&
		(placements === null || placements.size === 0)
			? deadCapturePairs(analysis, absent, absenceMask, captureBarriers)
			: null;
	/** @type {Map<MinifierScope, Set<string>>} */
	const takenByScope = new Map();
	// A catch appends its definition to enclosed before adding the name.
	/** @type {Set<string>} */
	const noCaptures = new Set();
	// WHY: the names a scope may not reuse are the ones its enclosed
	// definitions carry, and the original rereads that list for every candidate it
	// tries - quadratic in a bundle's one big scope. Reading it once is safe
	// because an enclosed definition belongs to an outer scope, and outer
	// scopes are mangled before inner ones, so the answer no longer moves
	// by the time a scope first asks.
	/**
	 * @param {MinifierScope} owner the scope handing out a name
	 * @returns {Set<string>} the names it may not hand out
	 */
	const takenIn = (owner) => {
		if (owner.enclosed.length === 0) return noCaptures;
		const known = takenByScope.get(owner);
		if (known !== undefined) return known;
		/** @type {Set<string>} */
		const taken = new Set();
		const { enclosed } = owner;
		const dead = deadCaptures === null ? undefined : deadCaptures.get(owner);
		for (let i = 0; i < enclosed.length; i++) {
			const definition = enclosed[i];
			if (dead !== undefined && dead.has(definition)) continue;
			const name =
				definition.mangledName ||
				(isUnmangleable(definition, options, null) && definition.name);
			if (name) taken.add(name);
		}
		takenByScope.set(owner, taken);
		return taken;
	};

	/** @type {MinifierVariable[]} */
	const renamed = [];
	// Where each name handed out stands in the order `identifiers` gives them.
	/** @type {Map<string, number>} */
	const nameIndexes = new Map();
	const spellings = spelledNamesOf(analysis);
	// A spelling with a raw saving takes precedence over a grammar preference.
	/** @type {Map<MinifierVariable, string>} */
	const wanted = new Map();
	if (spellings !== null) {
		for (const [definition, saved] of spellings) {
			const spelling = spelledNameFor(
				definition,
				saved,
				readsGone,
				shared !== 0,
				!options.eval &&
					!options.properties &&
					!options.ie8 &&
					!options.safari10 &&
					(placements === null || placements.size === 0)
			);
			if (spelling !== undefined) wanted.set(definition, spelling);
		}
	}
	const classHeritageNames = analysis.classHeritageNames;
	if (classHeritageNames !== null && !options.eval) {
		const spelling = "extends".charAt(0);
		if (
			!ALL_RESERVED_WORDS.has(spelling) &&
			!reserved.has(spelling) &&
			!unmangleableNames.has(spelling)
		) {
			for (const [definition, nested] of classHeritageNames) {
				const scope = /** @type {MinifierScope} */ (definition.scope);
				if (
					wanted.has(definition) ||
					definition.mangledName !== null ||
					reserved.has(definition.name) ||
					(unprinted !== null && unprinted.has(definition)) ||
					isUnmangleable(definition, options, null) ||
					definition.kind !== DECLARES_CLASS ||
					definition.declarations !== 1 << DECLARES_CLASS ||
					definition.global ||
					definition.export !== 0 ||
					definition.written ||
					definition.identifiers.length > 1 ||
					definition.referenceCount !== 1 ||
					((readsGone !== null && readsGone.get(definition)) || 0) !== 0 ||
					scope.isPinned() ||
					(planned !== null && planned.has(definition)) ||
					(nested !== null && (unprinted === null || !unprinted.has(nested)))
				) {
					continue;
				}
				// `class e` repeats the prefix of the nested `class extends`.
				// This adds no raw spelling saving to SpelledNames.
				wanted.set(definition, spelling);
			}
		}
	}
	// Each scope that counts out names a definition may take spelled, and
	// the names given in it, by counting or spelled, which neither repeats.
	/** @type {Map<MinifierScope, Set<string>> | null} */
	let givenIn = null;
	/** @type {Set<string>} */
	const spelled = new Set();
	// The names a scope's definitions want spelled, which counting skips there.
	/** @type {Map<MinifierScope, Set<string>> | null} */
	let wantedIn = null;
	if (wanted.size !== 0) {
		givenIn = new Map();
		wantedIn = new Map();
		for (const [definition, spelling] of wanted) {
			const counting = countingScopeOf(definition, blockDefunScopes);
			const names = wantedIn.get(counting);
			if (names === undefined) {
				givenIn.set(counting, new Set());
				wantedIn.set(counting, new Set([spelling]));
			} else {
				names.add(spelling);
			}
		}
	}
	/** @type {Map<TreeDefinition, number> | null} */
	let readers = null;
	// By scope of more names than letters, the places past its first letters
	// that its captured names took.
	/** @type {Map<MinifierScope, Set<number>>} */
	const passed = new Map();
	for (let i = 0; i < toMangle.length; i++) {
		const definition = toMangle[i];
		// The name one placed took is taken around its call too.
		if (planned !== null && i !== 0 && planned.has(toMangle[i - 1])) {
			takenByScope.clear();
		}
		if (definition.mangledName || isUnmangleable(definition, options, null)) {
			continue;
		}
		const redefinition = redefinedCatchDefinition(definition);
		// A dropped definition gave its name up, which another may now carry.
		if (redefinition && (unprinted === null || !unprinted.has(redefinition))) {
			definition.mangledName = redefinition.mangledName || redefinition.name;
			renamed.push(definition);
			continue;
		}
		const owner = /** @type {MinifierScope} */ (definition.scope);
		// Safari reads `(function x(x) {})` in strict mode as a syntax error.
		/** @type {string | null} */
		let shadowed = null;
		const named = owner.functionName;
		if (
			named !== null &&
			// One spelled alike shares the definition, taking the name with it.
			named !== definition &&
			definition.kind === DECLARES_FUNARG
		) {
			shadowed = named.mangledName || named.name;
		}
		// The `var` still redeclaring it there declares its name in the function.
		const counting = countingScopeOf(
			redefinition || definition,
			blockDefunScopes
		);
		// One placed is named where it lands, after the scopes its own scope
		// now encloses named theirs: what that scope took before is stale.
		if (planned !== null && planned.has(definition)) {
			takenByScope.delete(counting);
		}
		const taken = takenIn(counting);
		// The catch gave names since its own were cached, which this may not repeat.
		if (redefinition) takenByScope.delete(owner);
		// What the catch reads, from it to the function, it hides there too, as
		// a block's name counted in the function hides what the block reads.
		const hidden = redefinition || counting !== owner ? takenIn(owner) : null;
		const given = givenIn === null ? undefined : givenIn.get(counting);
		const wantedHere = wantedIn === null ? undefined : wantedIn.get(counting);
		if (given !== undefined) {
			const spelling = wanted.get(definition);
			if (
				spelling !== undefined &&
				!ALL_RESERVED_WORDS.has(spelling) &&
				!reserved.has(spelling) &&
				!unmangleableNames.has(spelling) &&
				!taken.has(spelling) &&
				(hidden === null || !hidden.has(spelling)) &&
				!given.has(spelling) &&
				shadowed !== spelling
			) {
				definition.mangledName = spelling;
				given.add(spelling);
				spelled.add(spelling);
				continue;
			}
		}
		let peer = loopPeers === null ? undefined : loopPeers.get(definition);
		if (
			definition.kind === DECLARES_FUNARG &&
			definition.referenceCount === 0 &&
			preferPeers &&
			renamed.length !== 0
		) {
			const previous = renamed[renamed.length - 1];
			if (previous.kind === DECLARES_FUNARG) {
				const key = methodKeyOfParameter(definition);
				if (key !== undefined && key === methodKeyOfParameter(previous)) {
					peer = previous;
				}
			}
		}
		const peerName = peer === undefined ? null : peer.mangledName;
		if (
			peer !== undefined &&
			peerName !== null &&
			peerName.length === 1 &&
			!wanted.has(definition) &&
			!isUnmangleable(peer, options, null) &&
			!ALL_RESERVED_WORDS.has(peerName) &&
			!reserved.has(peerName) &&
			!unmangleableNames.has(peerName) &&
			!taken.has(peerName) &&
			(hidden === null || !hidden.has(peerName)) &&
			(given === undefined || !given.has(peerName)) &&
			(wantedHere === undefined || !wantedHere.has(peerName)) &&
			shadowed !== peerName
		) {
			// WHY: Repeated loop heads and method signatures compress together.
			definition.mangledName = peerName;
			if (given !== undefined) given.add(peerName);
			spelled.add(peerName);
			continue;
		}
		let captured = false;
		if (
			shared === 0 &&
			counting.cname < CAPTURED_NAMES_FROM - 1 &&
			counting.variables.length > IDENTIFIER_LEADING.length &&
			counting.childScopes.length >= CAPTURED_MIN_READERS
		) {
			if (readers === null) readers = capturingScopes(analysis.toplevel);
			captured = (readers.get(definition) || 0) >= CAPTURED_MIN_READERS;
		}
		let places = passed.size === 0 ? undefined : passed.get(counting);
		if (captured && places === undefined) {
			places = new Set();
			passed.set(counting, places);
		}
		let next = CAPTURED_NAMES_FROM - 1;
		/** @type {string} */
		let name;
		/** @type {number} */
		let place;
		for (;;) {
			place = captured ? ++next : ++counting.cname;
			if (places !== undefined && places.has(place)) continue;
			let index = place;
			if (
				shared !== 0 &&
				index <= shared &&
				counting.upper === analysis.toplevel
			) {
				index = index === shared ? 0 : index + 1;
			}
			name = identifiers.get(index);
			if (ALL_RESERVED_WORDS.has(name)) continue;
			if (reserved.has(name)) continue;
			if (unmangleableNames.has(name)) continue;
			if (taken.has(name)) continue;
			if (hidden !== null && hidden.has(name)) continue;
			if (shadowed !== null && shadowed === name) continue;
			if (given !== undefined && given.has(name)) continue;
			if (wantedHere !== undefined && wantedHere.has(name)) continue;
			break;
		}
		if (captured) /** @type {Set<number>} */ (places).add(place);
		if (given !== undefined) given.add(name);
		definition.mangledName = name;
		if (redefinition) {
			// Counted elsewhere, it is taken beside what the catch declares.
			owner.enclosed.push(definition);
			takenIn(owner).add(name);
		}
		renamed.push(definition);
		nameIndexes.set(name, place);
	}
	const keptNames = [unmangleableNames, reserved, spelled];
	if (!cache) {
		narrowPairs(toMangle, renamed, nameIndexes, analysis, keptNames);
	}
	shortenBusiestNames(
		toMangle,
		renamed,
		nameIndexes,
		analysis,
		keptNames,
		readsGone
	);
};

/**
 * Whether a name handed out may be exchanged for another, everywhere at once.
 * @param {MinifierVariable[]} toMangle the definitions the mangler considered
 * @param {MinifierScopeAnalysis} analysis the scopes
 * @param {Set<string>[]} keptNames names written as they are, which no name may become
 * @returns {(name: string) => boolean} whether nothing else is written with a name
 */
const exchangeable = (toMangle, analysis, keptNames) => {
	/** @type {Set<string>} */
	const kept = new Set();
	for (let i = 0; i < toMangle.length; i++) {
		if (toMangle[i].mangledName === null) kept.add(toMangle[i].name);
	}
	return (name) =>
		!kept.has(name) &&
		!analysis.globals.has(name) &&
		keptNames.every((set) => !set.has(name));
};

/**
 * Exchanges the two-character names for ones opening with fewer characters,
 * in the order they were handed out, which leaves every length as it was.
 * @param {MinifierVariable[]} toMangle the definitions the mangler considered
 * @param {MinifierVariable[]} named the definitions it named, each once
 * @param {Map<string, number>} nameIndexes each name handed out, by its place in the order names are handed out, updated to the new ones
 * @param {MinifierScopeAnalysis} analysis the scopes
 * @param {Set<string>[]} keptNames names written as they are, which no name may become
 * @returns {void}
 */
const narrowPairs = (toMangle, named, nameIndexes, analysis, keptNames) => {
	/** @type {string[]} */
	const pairs = [];
	for (const name of nameIndexes.keys()) {
		if (name.length === 2) pairs.push(name);
	}
	if (pairs.length === 0) return;
	const isFree = exchangeable(toMangle, analysis, keptNames);
	const old = pairs
		.filter(isFree)
		.sort(
			(a, b) =>
				/** @type {number} */ (nameIndexes.get(a)) -
				/** @type {number} */ (nameIndexes.get(b))
		);
	const narrow = base54.pairs(
		old.length,
		(name) => !ALL_RESERVED_WORDS.has(name) && isFree(name)
	);
	/** @type {Map<string, string>} */
	const renames = new Map();
	const indexes = old.map(
		(name) => /** @type {number} */ (nameIndexes.get(name))
	);
	for (const name of old) nameIndexes.delete(name);
	for (let i = 0; i < old.length; i++) {
		renames.set(old[i], narrow[i]);
		nameIndexes.set(narrow[i], indexes[i]);
	}
	for (let i = 0; i < named.length; i++) {
		const definition = named[i];
		const name = renames.get(/** @type {string} */ (definition.mangledName));
		if (name !== undefined) definition.mangledName = name;
	}
};

/**
 * Hands the names of the shortest length to the names referenced most,
 * keeping each length's names in the order they were handed out.
 * Done only where it saves enough bytes to outweigh what reordering costs gzip.
 * @param {MinifierVariable[]} toMangle the definitions the mangler considered
 * @param {MinifierVariable[]} named the definitions it named, each once
 * @param {Map<string, number>} nameIndexes each name handed out, by its place in the order names are handed out
 * @param {MinifierScopeAnalysis} analysis the scopes
 * @param {Set<string>[]} keptNames names written as they are, which no name may become
 * @param {Map<TreeDefinition, number> | null} readsGone how many reads of each definition print no name
 * @returns {void}
 */
const shortenBusiestNames = (
	toMangle,
	named,
	nameIndexes,
	analysis,
	keptNames,
	readsGone
) => {
	let longer = false;
	for (const name of nameIndexes.keys()) {
		if (name.length > 1) {
			longer = true;
			break;
		}
	}
	// Every name one character long: there is no shorter name to hand out.
	if (!longer) return;
	/** @type {Map<string, number>} */
	const references = new Map();
	for (let i = 0; i < named.length; i++) {
		const definition = named[i];
		const name = /** @type {string} */ (definition.mangledName);
		references.set(
			name,
			(references.get(name) || 0) +
				definition.referenceCount -
				((readsGone !== null && readsGone.get(definition)) || 0)
		);
	}
	const names = [...nameIndexes.keys()].filter(
		exchangeable(toMangle, analysis, keptNames)
	);
	/**
	 * @param {string} a a name
	 * @param {string} b another
	 * @returns {number} which is handed out first
	 */
	const byIndex = (a, b) =>
		/** @type {number} */ (nameIndexes.get(a)) -
		/** @type {number} */ (nameIndexes.get(b));
	names.sort(byIndex);
	const busiest = [...names].sort(
		(a, b) =>
			/** @type {number} */ (references.get(b)) -
				/** @type {number} */ (references.get(a)) || byIndex(a, b)
	);
	// Sorting a group of equally long names cannot affect its saving.
	let saved = 0;
	for (let i = 0; i < names.length; i++) {
		const name = busiest[i];
		const difference = name.length - names[i].length;
		if (difference !== 0) {
			saved += difference * /** @type {number} */ (references.get(name));
		}
	}
	if (saved < SHORTER_NAMES_MIN_SAVING) return;
	/** @type {Map<string, string>} */
	const renames = new Map();
	for (let start = 0; start < names.length;) {
		const { length } = names[start];
		let end = start;
		while (end < names.length && names[end].length === length) end++;
		const chosen = busiest.slice(start, end).sort(byIndex);
		for (let i = 0; i < chosen.length; i++) {
			renames.set(chosen[i], names[start + i]);
		}
		start = end;
	}
	for (let i = 0; i < named.length; i++) {
		const definition = named[i];
		const shorter = renames.get(/** @type {string} */ (definition.mangledName));
		if (shorter !== undefined) definition.mangledName = shorter;
	}
};

/**
 * `mangle_names` as written, for the options the fast path leaves
 * out: each definition asks its scope for a name, whose enclosed definitions
 * it rescans.
 * @param {MinifierVariable[]} toMangle the definitions, in the order named
 * @param {MangleOptions} options the formatted mangle options
 * @param {Set<MinifierVariable> | null} keptDefinitions the declarators `keepFnames` keeps
 * @param {Set<string>} unmangleableNames names no definition may take
 * @param {Set<MinifierScope>} blockDefunScopes the function scopes holding a block's function
 * @param {Set<MinifierVariable> | null} keptClasses the declarators naming an anonymous class `keepClassnames` keeps
 * @param {Set<MinifierVariable> | null} unprinted definitions no name of which prints, which take no name
 * @returns {void}
 */
const mangleEveryOption = (
	toMangle,
	options,
	keptDefinitions,
	unmangleableNames,
	blockDefunScopes,
	keptClasses,
	unprinted
) => {
	const identifiers = options.nthIdentifier;
	const { reserved } = options;
	const cache = options.cache && options.cache.props;
	// The toplevel skips the names the cache hands out too.
	/** @type {Set<string>} */
	const mangledNames = new Set();
	if (cache) {
		for (const mangled of cache.values()) mangledNames.add(mangled);
	}
	// A short name kept as written may collide with one handed out.
	if (options.keepFnames || options.keepClassnames) {
		for (let i = 0; i < toMangle.length; i++) {
			const definition = toMangle[i];
			if (
				definition.name.length < 6 &&
				isUnmangleable(definition, options, keptDefinitions, keptClasses)
			) {
				unmangleableNames.add(definition.name);
			}
		}
	}

	/**
	 * `next_mangled`: the next name a scope hands out that shadows
	 * nothing it or a scope inside it reads.
	 * @param {MinifierScope} from the scope handing out a name
	 * @param {(name: string) => boolean} runsOut whether the names turned down leave none to give
	 * @returns {string | null} the name, null where the generator has none
	 */
	const nextMangled = (from, runsOut) => {
		let scope = from;
		if (
			blockDefunScopes.size !== 0 &&
			blockDefunScopes.has(/** @type {MinifierScope} */ (scope.variableScope))
		) {
			scope = /** @type {MinifierScope} */ (scope.variableScope);
		}
		const enclosed =
			scope === from ? scope.enclosed : [...scope.enclosed, ...from.enclosed];
		outer: for (;;) {
			const name = identifiers.get(++scope.cname);
			if (
				ALL_RESERVED_WORDS.has(name) ||
				reserved.has(name) ||
				unmangleableNames.has(name)
			) {
				if (runsOut(name)) return null;
				continue;
			}
			for (let i = enclosed.length; --i >= 0;) {
				const definition = enclosed[i];
				if (
					name ===
					(definition.mangledName ||
						(isUnmangleable(
							definition,
							options,
							keptDefinitions,
							keptClasses
						) &&
							definition.name))
				) {
					if (runsOut(name)) return null;
					continue outer;
				}
			}
			return name;
		}
	};

	for (let i = 0; i < toMangle.length; i++) {
		const definition = toMangle[i];
		// A module's globals cannot refer to another module's local bindings.
		if (
			definition.global &&
			!(definition.undeclared && options.module) &&
			cache &&
			cache.has(definition.name)
		) {
			definition.mangledName = /** @type {string} */ (
				cache.get(definition.name)
			);
			continue;
		}
		if (
			definition.mangledName ||
			isUnmangleable(definition, options, keptDefinitions, keptClasses)
		) {
			continue;
		}
		let owner = /** @type {MinifierScope} */ (definition.scope);
		if (
			options.ie8 &&
			(definition.kind === DECLARES_LAMBDA || owner.functionName === definition)
		) {
			owner = /** @type {MinifierScope} */ (owner.upper);
		}
		const redefinition = redefinedCatchDefinition(definition);
		const runsOut = runsOutOf(identifiers);
		/** @type {string | null} */
		let name;
		if (redefinition && (unprinted === null || !unprinted.has(redefinition))) {
			name = redefinition.mangledName || redefinition.name;
		} else if (redefinition) {
			// The `var` still redeclaring it there declares its name in the
			// function, where it hides what the catch reads too.
			const { enclosed } = owner;
			for (;;) {
				name = nextMangled(
					/** @type {MinifierScope} */ (redefinition.scope),
					runsOut
				);
				if (name === null) break;
				let hides = false;
				for (let j = enclosed.length; --j >= 0;) {
					const read = enclosed[j];
					if ((read.mangledName || read.name) === name) {
						hides = true;
						break;
					}
				}
				if (!hides) break;
				if (runsOut(name)) {
					name = null;
					break;
				}
			}
			// Counted elsewhere, it is taken beside what the catch declares.
			enclosed.push(definition);
		} else if (owner.upper === null) {
			name = nextMangled(owner, runsOut);
			while (name !== null && mangledNames.has(name)) {
				name = runsOut(name) ? null : nextMangled(owner, runsOut);
			}
		} else {
			const named = owner.functionName;
			const shadowed =
				named !== null && definition.kind === DECLARES_FUNARG
					? named.mangledName || named.name
					: null;
			name = nextMangled(owner, runsOut);
			while (name !== null && shadowed === name) {
				name = runsOut(name) ? null : nextMangled(owner, runsOut);
			}
		}
		if (name === null) {
			unmangleableNames.add(definition.name);
			continue;
		}
		definition.mangledName = name;
		if (definition.global && cache) cache.set(definition.name, name);
	}
};

/**
 * The private names a class declares where a direct `eval` in it can read
 * them: from a string, which renaming cannot reach.
 * @param {MinifierScopeAnalysis} analysis the scopes
 * @param {(node: number) => string[]} declaredBy the private names a class scope's node declares
 * @returns {Set<string> | null} the names, or null where no `eval` can read one
 */
const privateNamesReadByEval = (analysis, declaredBy) => {
	/** @type {Set<string> | null} */
	let names = null;
	// `usesEval` marks every scope around an `eval`, so a scope without it
	// holds none.
	const pending = [analysis.toplevel];
	while (pending.length > 0) {
		const scope = /** @type {MinifierScope} */ (pending.pop());
		if (!scope.usesEval) continue;
		for (const child of scope.childScopes) {
			pending.push(/** @type {MinifierScope} */ (child));
		}
		if (scope.type !== "class") continue;
		const declared = declaredBy(scope.node);
		for (let i = 0; i < declared.length; i++) {
			if (names === null) names = new Set();
			names.add(declared[i]);
		}
	}
	return names;
};

/**
 * The private names a class declares, read off the tree being mangled.
 * @param {number} node a class
 * @returns {string[]} the names
 */
const privateNamesDeclaredIn = (node) => {
	/** @type {string[]} */
	const names = [];
	const body = A.field(0, Field.body, node);
	const count = A.fieldCount(Field.body, body);
	for (let i = 0; i < count; i++) {
		const member = A.field(i, Field.body, body);
		const type = A.type(member);
		const key = A.field(0, Field.key, member);
		if (
			(type === NodeType.PropertyDefinition ||
				type === NodeType.MethodDefinition) &&
			A.type(key) === NodeType.PrivateIdentifier
		) {
			names.push(A.name(key));
		}
	}
	return names;
};

/**
 * `manglePrivateProperties` over the tree: a name for each private
 * name, handed out in the order the original's walk meets them.
 * @param {number} node a node
 * @param {PrivateNames} state the names handed out
 * @returns {void}
 */
const renamePrivateNames = (node, state) => {
	const type = A.type(node);
	/** @type {number} */
	let renamed = 0;
	if (
		type === NodeType.MethodDefinition ||
		type === NodeType.PropertyDefinition
	) {
		renamed = A.field(0, Field.key, node);
	} else if (type === NodeType.MemberExpression) {
		renamed = A.field(0, Field.property, node);
	} else if (
		type === NodeType.BinaryExpression &&
		A.textOf(Part.operator, node) === "in"
	) {
		renamed = A.field(0, Field.left, node);
	}
	if (renamed !== 0 && A.type(renamed) === NodeType.PrivateIdentifier) {
		const name = A.name(renamed);
		const { kept, names } = state;
		if ((kept === null || !kept.has(name)) && !names.has(name)) {
			let mangled = state.identifiers.get(++state.counter);
			if (kept !== null) {
				const runsOut = runsOutOf(state.identifiers);
				while (kept.has(mangled)) {
					if (runsOut(mangled)) {
						mangled = name;
						break;
					}
					mangled = state.identifiers.get(++state.counter);
				}
			}
			names.set(name, mangled);
			// A parse the source starts moves `A` off this tree
			if (A._tree !== state.tree) readParsedTree(state.tree, state.text);
		}
	}
	const fields =
		type === NodeType.SwitchCase ? SWITCH_CASE_WALK : CHILD_FIELDS[type];
	for (let f = 0; f < fields.length; f++) {
		const count = A.fieldCount(fields[f], node);
		for (let i = 0; i < count; i++) {
			const child = A.field(i, fields[f], node);
			if (child !== 0) renamePrivateNames(child, state);
		}
	}
};
// A case's test, walked before its statements as the original's walk does.
const SWITCH_CASE_WALK = [Field.test, Field.consequent];

/**
 * Counts a source's characters as `considerAsPrinted` does, less its
 * comments: the original counts few of them before the one pass.
 * @param {ParsedTree} parsed the parsed source
 * @param {string} text the source
 * @param {CharacterCounter} identifiers the counter
 * @returns {void}
 */
const considerUncommented = (parsed, text, identifiers) => {
	const table = /** @type {TokenTable} */ (parsed.tables.last);
	let from = 0;
	table.forEachCommentGap((gap, list) => {
		const comments = table.members(list);
		for (let i = 0; i < comments.length; i++) {
			const comment = comments[i];
			const value = table.commentValue(comment);
			const start = table.commentStart(comment);
			// WHY: left out of the text, a comment counts as counted and taken
			// back; one whose characters count otherwise in the source, or one
			// already passed, is taken back from what the source counts.
			if (start >= from && countsAsWritten(value)) {
				// Counts add up, and no escape or number reaches past a comment:
				// each stretch counts alone, the source never copied without them.
				considerAsPrinted(identifiers, text.slice(from, start));
				from = table.commentEnd(comment);
			} else {
				identifiers.consider(value, -1);
			}
		}
	});
	considerAsPrinted(identifiers, from === 0 ? text : text.slice(from));
};

/**
 * Writes the name mangling gives each property on the key, member name or
 * string naming it.
 * @param {ParsedTree["tree"]} tree the tree
 * @param {TreeNames} names its names, which keep how the source spells each one renamed
 * @returns {void}
 */
const writePropertyNames = (
	tree,
	{ properties, propertyStrings, sourceNames }
) => {
	const { keepQuoted, mangle } = /** @type {PropertyNames} */ (properties);
	const strings = /** @type {Set<number>} */ (propertyStrings);
	/**
	 * @param {number} node a name or a literal
	 * @returns {void}
	 */
	const write = (node) => {
		// Two members an edit made may share a key.
		if (sourceNames.has(node)) return;
		const type = tree.type(node);
		const literal = type === NodeType.Literal;
		if (!literal && type !== NodeType.Identifier) return;
		const name = literal ? String(tree.value(node)) : tree.name(node);
		const mangled = mangle(name);
		if (mangled === name) return;
		sourceNames.set(node, name);
		tree.set(node, literal ? "value" : "name", mangled);
	};
	for (const literal of strings) write(literal);
	for (let node = 1; node <= tree.size; node++) {
		/** @type {number} */
		let field = Field.key;
		switch (tree.type(node)) {
			case NodeType.MemberExpression:
				field = Field.property;
				break;
			case NodeType.Property:
			case NodeType.MethodDefinition:
			case NodeType.PropertyDefinition:
				break;
			default:
				continue;
		}
		if (tree.flag(Flag.computed, node)) continue;
		const key = tree.field(0, field, node);
		if (
			keepQuoted &&
			tree.type(key) === NodeType.Literal &&
			typeof tree.value(key) === "string"
		) {
			continue;
		}
		write(key);
	}
};

/**
 * The keys of an object literal whose values say nothing of the keys, by name.
 * @param {number} object an object literal
 * @returns {Map<string, number> | null} each key's node, or null where a key is not plain or a function takes its name from one
 */
const plainKeysOf = (object) => {
	const count = A.fieldCount(Field.properties, object);
	/** @type {Map<string, number>} */
	const keys = new Map();
	for (let i = 0; i < count; i++) {
		const property = A.field(i, Field.properties, object);
		if (
			A.type(property) !== NodeType.Property ||
			A.flag(Flag.computed, property) ||
			A.flag(Flag.method, property) ||
			A.flag(Flag.shorthand, property) ||
			A.textOf(Part.kind, property) !== "init"
		) {
			return null;
		}
		const key = A.field(0, Field.key, property);
		if (A.type(key) !== NodeType.Identifier) return null;
		const name = A.name(key);
		if (name === "__proto__" || keys.has(name)) return null;
		let value = A.field(0, Field.value, property);
		while (A.type(value) === NodeType.ParenthesizedExpression) {
			value = A.field(0, Field.expression, value);
		}
		switch (A.type(value)) {
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression:
			case NodeType.ClassExpression:
				return null;
		}
		keys.set(name, key);
	}
	return keys;
};

/** @typedef {Map<TreeDefinition, { keys: Map<string, number>, members: number[] }>} PrivateRecords */

/**
 * Notes an object literal a declarator sets, where its keys could be shortened.
 * @param {number} declarator a declarator set to an object literal
 * @param {TreeNames["definitions"]} definitions the definitions, by node
 * @param {PrivateRecords | null} records the objects noted so far
 * @returns {PrivateRecords | null} the objects noted, null where none is
 */
const notePrivateRecord = (declarator, definitions, records) => {
	const definition = definitions[A.field(0, Field.id, declarator)];
	if (
		!isMinifierVariable(definition) ||
		// A `using` one is also handed to its disposer.
		(definition.kind !== DECLARES_VAR &&
			definition.kind !== DECLARES_LET &&
			definition.kind !== DECLARES_CONST) ||
		definition.global ||
		definition.written ||
		definition.export !== 0 ||
		definition.declarations !== 1 << definition.kind ||
		definition.referenceCount === 0 ||
		/** @type {MinifierScope} */ (definition.scope).isPinned()
	) {
		return records;
	}
	const keys = plainKeysOf(A.field(0, Field.init, declarator));
	if (keys === null) return records;
	for (const key of keys.keys()) {
		if (key.length > 1) {
			if (records === null) records = new Map();
			records.set(definition, { keys, members: [] });
			break;
		}
	}
	return records;
};

/**
 * The object literals whose keys could be shortened. Kept small, as it alone
 * runs over the nodes of a source without one.
 * @param {ParsedTree["tree"]} tree the tree, which `A` reads
 * @param {TreeNames["definitions"]} definitions the definitions, by node
 * @returns {PrivateRecords | null} the objects, null where there is none
 */
const privateRecordsOf = (tree, definitions) => {
	/** @type {PrivateRecords | null} */
	let records = null;
	for (let node = 1; node <= tree.size; node++) {
		if (A.type(node) !== NodeType.VariableDeclarator) continue;
		const object = A.field(0, Field.init, node);
		if (object !== 0 && A.type(object) === NodeType.ObjectExpression) {
			records = notePrivateRecord(node, definitions, records);
		}
	}
	return records;
};

/**
 * Shortens the keys of each object literal only its variable holds and only
 * `variable.key` reads or writes, which nothing else can tell apart.
 * @param {ParsedTree["tree"]} tree the tree, which `A` reads
 * @param {TreeNames} names its names, which keep how the source spells each key renamed
 * @param {PrivateRecords} records the object literals whose keys could be shortened
 * @returns {void}
 */
const shortenPrivateKeys = (
	tree,
	{ definitions, goneReads, sourceNames },
	records
) => {
	/**
	 * @param {number} node an expression whose object is told its keys, or handed to a call
	 * @returns {void}
	 */
	const keep = (node) => {
		while (
			A.type(node) === NodeType.ParenthesizedExpression ||
			A.type(node) === NodeType.ChainExpression
		) {
			node = A.field(0, Field.expression, node);
		}
		if (A.type(node) !== NodeType.MemberExpression) return;
		const definition = definitions[A.field(0, Field.object, node)];
		if (definition) records.delete(definition);
	};
	for (let node = 1; node <= tree.size; node++) {
		switch (A.type(node)) {
			case NodeType.MemberExpression: {
				const object = A.field(0, Field.object, node);
				const definition = definitions[object];
				const record = definition ? records.get(definition) : undefined;
				if (
					record === undefined ||
					A.flag(Flag.computed, node) ||
					(goneReads !== null && goneReads.has(object))
				) {
					break;
				}
				const property = A.field(0, Field.property, node);
				if (
					A.type(property) === NodeType.Identifier &&
					record.keys.has(A.name(property))
				) {
					record.members.push(property);
				}
				break;
			}
			// The function called is handed the object as `this`.
			case NodeType.CallExpression:
				keep(A.field(0, Field.callee, node));
				break;
			case NodeType.TaggedTemplateExpression:
				keep(A.field(0, Field.tag, node));
				break;
			// `for (var a = {} in b)` sets the name again, which no write counts.
			case NodeType.ForInStatement: {
				const left = A.field(0, Field.left, node);
				if (A.type(left) !== NodeType.VariableDeclaration) break;
				const definition =
					definitions[
						A.field(0, Field.id, A.field(0, Field.declarations, left))
					];
				if (definition) records.delete(definition);
				break;
			}
			case NodeType.UnaryExpression:
				if (A.textOf(Part.operator, node) === "delete") {
					keep(A.field(0, Field.argument, node));
				}
				break;
		}
	}
	for (const [definition, { keys, members }] of records) {
		// Any other use could tell the keys apart.
		if (
			members.length !==
			/** @type {MinifierVariable} */ (definition).referenceCount
		) {
			continue;
		}
		/** @type {Map<string, number>} */
		const uses = new Map();
		for (const key of keys.keys()) uses.set(key, 0);
		for (const member of members) {
			const key = A.name(member);
			uses.set(key, /** @type {number} */ (uses.get(key)) + 1);
		}
		const order = [...uses].map(([key, count], index) => ({
			key,
			count,
			index
		}));
		order.sort((a, b) => b.count - a.count || a.index - b.index);
		/** @type {Map<string, string>} */
		const short = new Map();
		for (let i = 0; i < order.length; i++) {
			short.set(order[i].key, base54.get(i));
		}
		for (const node of [...keys.values(), ...members]) {
			const name = A.name(node);
			sourceNames.set(node, name);
			tree.set(node, "name", /** @type {string} */ (short.get(name)));
		}
	}
};

/**
 * @param {ParsedTree["tree"]} tree a script
 * @param {TreeNames} names its names
 * @returns {Set<string> | null} the names it reads off the global object, null where none of its own could be one
 */
const readGlobalNames = (tree, names) => {
	if (!names.needsGlobalNames) return null;

	const { noteScriptThisNames, scriptThisNames } = require("./script-names");

	noteScriptThisNames(tree, names.definitions);
	return scriptThisNames;
};

const ASCII_IDENTIFIER = /^[A-Za-z_$][\w$]*$/;

/**
 * What `forgetName` reads of the names being ranked.
 * @typedef {object} RankedNames
 * @property {(TreeDefinition)[]} definitions each name's definition, by node
 * @property {MangleOptions} options the formatted mangle options
 * @property {string} text the source
 * @property {Set<MinifierVariable>} spelled the definitions a key or an import or export spells a name beside
 * @property {Map<MinifierVariable, { spelling: string, count: number }> | null} hinted of those, the ones whose reads are counted, with each count
 * @property {Map<string, boolean>} ranked by name, whether mangling may replace it: each is read many times over
 */

/**
 * @param {string} name a declared name
 * @param {MangleOptions} options the formatted mangle options
 * @returns {boolean} whether its characters may leave the ranking
 */
const isRanked = (name, options) =>
	ASCII_IDENTIFIER.test(name) &&
	name !== "__proto__" &&
	name !== "eval" &&
	name !== "await" &&
	name !== "yield" &&
	!ALL_RESERVED_WORDS.has(name) &&
	!options.reserved.has(name);

/**
 * Counts a read of a name a key may spell, or stops counting its definition.
 * @param {number} node an identifier
 * @param {MinifierVariable} definition its definition
 * @param {{ spelling: string, count: number }} entry the definition's count
 * @param {RankedNames} state the names being ranked
 * @returns {void}
 */
const countHintedName = (node, definition, entry, state) => {
	const name = A.name(node);
	if (
		name === definition.name &&
		A.end(node) - A.start(node) === name.length &&
		state.text.startsWith(name, A.start(node))
	) {
		entry.count++;
	} else if (state.hinted !== null) {
		state.hinted.delete(definition);
	}
};

/**
 * Takes the characters of a name mangling replaces out of the ranking.
 * @param {number} node an identifier
 * @param {RankedNames} state the names being ranked
 * @returns {void}
 */
const forgetName = (node, state) => {
	const definition = state.definitions[node];
	if (!isMinifierVariable(definition)) return;
	const { name } = definition;
	const { hinted, options, ranked } = state;
	let ranks = ranked.get(name);
	if (ranks === undefined) {
		ranks = isRanked(name, options);
		ranked.set(name, ranks);
	}
	if (!ranks) return;
	const entry = hinted === null ? undefined : hinted.get(definition);
	if (
		(entry === undefined && state.spelled.has(definition)) ||
		isUnmangleable(definition, options, null)
	) {
		return;
	}
	if (entry !== undefined) {
		countHintedName(node, definition, entry, state);
	} else if (A.name(node) === name) {
		// Aliases can retain a different source spelling.
		base54.consider(name, -1);
	}
};

/**
 * Takes the characters of every name mangling replaces out of the ranking.
 * @param {RankedNames} state the names being ranked
 * @param {boolean} privateNames whether private names are renamed too
 * @param {Set<string> | null} kept the private names kept as written
 * @returns {void}
 */
const forgetNames = (state, privateNames, kept) => {
	const { length } = state.definitions;
	for (let node = 1; node < length; node++) {
		const type = A.type(node);
		if (type === NodeType.Identifier) {
			forgetName(node, state);
		} else if (privateNames && type === NodeType.PrivateIdentifier) {
			const name = A.name(node);
			if (ASCII_IDENTIFIER.test(name) && (kept === null || !kept.has(name))) {
				base54.consider(name, -1);
			}
		}
	}
};

/**
 * Takes the keywords a large bundle repeats out of the ranking.
 * @param {number} count how many nodes the tree holds, one more
 * @param {string} text the source
 * @returns {void}
 */
const forgetKeywords = (count, text) => {
	let functions = 0;
	let returns = 0;
	for (let node = 1; node < count; node++) {
		switch (A.type(node)) {
			case NodeType.FunctionDeclaration:
			case NodeType.FunctionExpression:
				// Methods have a function node without a keyword.
				if (text.startsWith("function", A.start(node))) functions++;
				break;
			case NodeType.ReturnStatement:
				returns++;
				break;
			case NodeType.VariableDeclaration:
				base54.consider(/** @type {string} */ (A.textOf(Part.kind, node)), -1);
				break;
		}
	}
	if (functions !== 0) base54.consider("function", -functions);
	if (returns !== 0) base54.consider("return", -returns);
};

// cspell:ignore BVHUWG etnriaoscludfpmhg JYXZQ MNPFIL nertiaosc ortneiasc rtneiaosc tenriaosc tnreiosac vybx
// Each character a name opens with, those most code holds most first.
const COMMON_LETTERS = "etnriaoscludfpmhg_vybxSCwTEDOkAjMNPFILRzBVHUWGKqJYXZQ$";

// The first characters of the orders a short program's one-character names are
// tried in: the letters most code holds most, and others repeating with keywords.
const LETTER_ORDERS = [
	COMMON_LETTERS,
	IDENTIFIER_LEADING,
	"tenriaosc",
	"nertiaosc",
	"rtneiaosc",
	"ortneiasc",
	"tnreiosac"
].map(
	(first) =>
		first + [...COMMON_LETTERS].filter((char) => !first.includes(char)).join("")
);

// The longest text whose names trade letters one at a time, how many letters
// each is offered, and how many times over: each offer measures the text again.
const TRADED_LENGTH = 400;
const TRADED_LETTERS = 16;
const TRADING_ROUNDS = 2;

const IDENTIFIER_CHARACTER = /[\w$]/;

/**
 * @param {string} text a printed program
 * @param {Map<number, string>} places by place, each one-character name mangling gave there
 * @param {Set<string>} held the characters the program names something else, filled with each one standing where no name given is known to
 * @returns {void}
 */
const holdOtherNames = (text, places, held) => {
	for (let i = 0; i < text.length; i++) {
		if (!IDENTIFIER_CHARACTER.test(text[i])) continue;
		const start = i;
		while (i + 1 < text.length && IDENTIFIER_CHARACTER.test(text[i + 1])) i++;
		if (
			i === start &&
			!places.has(start) &&
			// A member's or a key's name is no variable's, but in a spread.
			(text[start - 1] !== "." || text[start - 2] === ".") &&
			text[start - 1] !== "#" &&
			text[start + 1] !== ":"
		) {
			held.add(text[start]);
		}
	}
};

/**
 * @param {string} text a printed program
 * @param {number} place where a one-character name stands
 * @param {string} letter another name for it
 * @returns {boolean} whether the key, import or export beside it has that name
 */
const namesAlike = (text, place, letter) => {
	const before =
		text[place - 1] === ":"
			? place - 2
			: text.startsWith(" as ", place - 4)
				? place - 5
				: -1;
	return (
		(before >= 0 &&
			text[before] === letter &&
			!IDENTIFIER_CHARACTER.test(text[before - 1] || "")) ||
		(text.startsWith(` as ${letter}`, place + 1) &&
			!IDENTIFIER_CHARACTER.test(text[place + 6] || ""))
	);
};

/**
 * The letters of a short program's names as gzip codes them smallest: no order
 * is best for every program, so each is tried and the smallest text kept.
 * @param {string} text the printed program
 * @param {Map<number, string>} places by place, each one-character name mangling gave there
 * @param {Set<string>} held the characters no name may take or give up
 * @returns {string} the program, of the same length
 */
const settleLetters = (text, places, held) => {
	holdOtherNames(text, places, held);
	const given = [...new Set(places.values())]
		.filter((name) => !held.has(name))
		.sort((a, b) => base54.rank(a) - base54.rank(b));
	if (given.length === 0) return text;

	const deflatedSize = require("./deflated-size");

	let best = text;
	let size = deflatedSize(text);
	/** @type {Map<string, string>} */
	let chosen = new Map(given.map((name) => [name, name]));
	/**
	 * @param {Map<string, string>} letters by name given, the letter it takes
	 * @returns {boolean} whether that makes the program smaller
	 */
	const tries = (letters) => {
		const chars = text.split("");
		for (const [place, name] of places) {
			const letter = letters.get(name);
			if (letter === undefined) continue;
			// `{a:a}` and `{a as a}` would print as `{a}`, a shorter text.
			if (namesAlike(text, place, letter)) return false;
			chars[place] = letter;
		}
		const tried = chars.join("");
		const triedSize = deflatedSize(tried);
		if (triedSize >= size) return false;
		best = tried;
		size = triedSize;
		chosen = letters;
		return true;
	};
	for (const order of LETTER_ORDERS) {
		const free = [...order].filter((char) => !held.has(char));
		tries(new Map(given.map((name, i) => [name, free[i]])));
	}
	// Then one name at a time, each trading letters with the one holding it.
	const common = [...COMMON_LETTERS]
		.filter((char) => !held.has(char))
		.slice(0, TRADED_LETTERS);
	let smaller = text.length <= TRADED_LENGTH;
	for (let round = 0; smaller && round < TRADING_ROUNDS; round++) {
		smaller = false;
		for (const name of given) {
			for (const letter of common) {
				const before = /** @type {string} */ (chosen.get(name));
				if (letter === before) continue;
				const letters = new Map(chosen);
				for (const [other, taken] of chosen) {
					if (taken === letter) letters.set(other, before);
				}
				letters.set(name, letter);
				if (tries(letters)) smaller = true;
			}
		}
	}
	return best;
};

/**
 * `mangle_names` over a parsed tree: ranks the names by the source's
 * characters, for the print to hand out once it found what prints, and names
 * the private members.
 * @param {ParsedTree} parsed the parsed source
 * @param {boolean} shorthand whether properties print in shorthand
 * @param {MangleOptions} options the formatted mangle options
 * @returns {TreeNames} the names
 */
const mangleNames = (parsed, shorthand, options) => {
	const { scopeOptions, text } = parsed;
	const mayNamePrivate = text.includes("#");
	const analysis = readTreeScopes(parsed, {
		...options,
		movesSelfFunctions: false,
		renamesFunction: (name) =>
			!options.reserved.has(name) && !keepName(options.keepFnames, name),
		renamesLocals:
			!options.cache &&
			!options.keepFnames &&
			!options.keepClassnames &&
			!options.ie8 &&
			!options.safari10
				? (binding) =>
						!binding.global &&
						!binding.written &&
						(binding.kind === DECLARES_VAR ||
							binding.kind === DECLARES_LET ||
							binding.kind === DECLARES_CONST) &&
						binding.declarations === 1 << binding.kind &&
						!options.reserved.has(binding.name) &&
						!isUnmangleable(binding, options, null)
				: undefined,
		liveCaptures:
			scopeOptions !== null &&
			options.nthIdentifier === base54 &&
			!options.cache &&
			!options.ie8 &&
			!options.safari10 &&
			!options.keepFnames &&
			!scopeOptions.keepsFunctionNames &&
			!options.keepClassnames &&
			!options.eval,
		// Pattern-only preferences require private script top-level names.
		spelledNames: shorthand
			? 2
			: !options.module &&
				  options.toplevel &&
				  options.nthIdentifier === base54 &&
				  !options.cache
				? 3
				: 1
	});
	const names = /** @type {TreeNames} */ (parsed.names);
	names.renames = true;
	names.renamesTop = Boolean(options.toplevel);
	names.coalescesEmptyParams =
		options.nthIdentifier === base54 &&
		!options.cache &&
		!options.keepFnames &&
		(scopeOptions === null || !scopeOptions.keepsFunctionNames) &&
		!options.keepClassnames &&
		!options.eval &&
		!options.ie8 &&
		!options.safari10 &&
		!options.properties;
	names.singleCharacterNameCount =
		names.coalescesEmptyParams &&
		(analysis.spelledNames === null ||
			analysis.spelledNames.identifiers.length === 0)
			? IDENTIFIER_LEADING.length
			: 0;
	names.reserved = options.reserved;
	if (options.cache) names.needsGlobalNames = true;
	if (A._tree !== parsed.tree) readParsedTree(parsed.tree, text);
	const kept = mayNamePrivate
		? privateNamesReadByEval(
				analysis,
				/** @type {(node: number) => string[]} */ (
					/** @type {(node: number) => string[]} */ (privateNamesDeclaredIn)
				)
			)
		: null;
	/** @type {IdentifierSource} */
	const identifiers = options.nthIdentifier;
	/** @type {Map<MinifierVariable, { spelling: string, count: number }> | null} */
	let explicitHintCounts = null;
	if (countsFrequency(identifiers)) {
		identifiers.reset();
		considerUncommented(
			parsed,
			text,
			/** @type {CharacterCounter} */ (identifiers)
		);
		const wideParameters =
			!shorthand &&
			analysis.toplevel.childScopes.some(
				(scope) =>
					scope.variables.length > IDENTIFIER_LEADING.length &&
					scope.variables.every(
						(definition) =>
							isMinifierVariable(definition) &&
							definition.kind === DECLARES_FUNARG &&
							definition.declarations === 1 << DECLARES_FUNARG
					)
			);
		if (
			identifiers === base54 &&
			(shorthand || wideParameters) &&
			!options.keepFnames &&
			!options.keepClassnames &&
			!options.cache
		) {
			// WHY: wide parameter-only scopes outgrow single-letter names;
			// their discarded spellings should not rank the output's letters.
			// Large bundles exhaust the single-letter names. Repeated keywords
			// compress as whole strings, so rank letters by the remaining text.
			const wideScope =
				shorthand &&
				(analysis.toplevel.variables.length > IDENTIFIER_LEADING.length ||
					analysis.toplevel.childScopes.some(
						(scope) => scope.variables.length > IDENTIFIER_LEADING.length
					));
			/** @type {Set<MinifierVariable>} */
			const spelled = new Set();
			if (analysis.spelledNames !== null) {
				const hints = analysis.spelledNames;
				const countsExplicit =
					shorthand &&
					!mayNamePrivate &&
					!options.properties &&
					!options.eval &&
					!options.ie8 &&
					!options.safari10 &&
					scopeOptions !== null &&
					!scopeOptions.keepsFunctionNames &&
					!analysis.toplevel.isPinned() &&
					(!analysis.aliases || analysis.aliases.length === 0);
				for (let i = 0; i < hints.identifiers.length; i++) {
					const definition = hints.identifiers[i].definition;
					if (!isMinifierVariable(definition)) continue;
					if (
						countsExplicit &&
						!spelled.has(definition) &&
						hints.explicitObjects !== undefined &&
						hints.explicitObjects[i] === true &&
						hints.savings[i] === 2 &&
						hints.spellings[i].length >= 3
					) {
						if (explicitHintCounts === null) explicitHintCounts = new Map();
						explicitHintCounts.set(definition, {
							spelling: hints.spellings[i],
							count: 0
						});
					} else if (explicitHintCounts !== null) {
						explicitHintCounts.delete(definition);
					}
					spelled.add(definition);
				}
			}
			if (A._tree !== parsed.tree) readParsedTree(parsed.tree, text);
			if (wideScope) forgetKeywords(analysis.definitions.length, text);
			forgetNames(
				{
					definitions: analysis.definitions,
					options,
					text,
					spelled,
					hinted: explicitHintCounts,
					ranked: new Map()
				},
				mayNamePrivate && analysis.namesPrivate,
				kept
			);
		}
		identifiers.sort();
		if (
			scopeOptions !== null &&
			scopeOptions.dropsUnusedFunctions &&
			identifiers === base54 &&
			shorthand &&
			!mayNamePrivate &&
			!options.properties &&
			!options.cache &&
			!options.keepFnames &&
			!options.keepClassnames &&
			!options.eval &&
			!options.ie8 &&
			!options.safari10 &&
			!analysis.toplevel.isPinned()
		) {
			/**
			 * @param {number} count shortened declaration keywords
			 * @returns {void}
			 */
			names.countConstLets = (count) => {
				if (count === 0) return;
				base54.consider("const", -count);
				base54.consider("let", count);
				base54.sort();
			};
		}
		// A parse the counter starts moves `A` off this tree
		readParsedTree(parsed.tree, text);
	}
	if (
		options.nthIdentifier === base54 &&
		!options.cache &&
		!options.eval &&
		!options.ie8 &&
		!options.safari10 &&
		!options.properties
	) {
		names.settleLetters = (printed, places, others) =>
			settleLetters(
				printed,
				places,
				new Set([
					...others,
					...options.reserved,
					...(options.module ? [] : readGlobalNames(parsed.tree, names) || [])
				])
			);
	}
	// The one pass names them once it has found what prints.
	names.nameDefinitions = (
		unprinted = null,
		readsGone = null,
		keptGlobals = options.module ? null : readGlobalNames(parsed.tree, names),
		placements = null,
		absent = null,
		absenceMask = 0,
		captureBarriers = null
	) => {
		// Consume once: a reused naming callback must not subtract the same source twice.
		const counts = explicitHintCounts;
		explicitHintCounts = null;
		if (
			counts !== null &&
			unprinted !== null &&
			readsGone !== null &&
			(placements === null || placements === undefined || placements.size === 0)
		) {
			let changed = false;
			for (const [definition, entry] of counts) {
				const scope = /** @type {MinifierScope} */ (definition.scope);
				if (
					entry.count === 0 ||
					definition.referenceCount === 0 ||
					unprinted.has(definition) ||
					definition.mangledName !== null ||
					definition.global ||
					definition.export !== 0 ||
					definition.written ||
					scope.isPinned() ||
					!(
						definition.kind === DECLARES_VAR ||
						definition.kind === DECLARES_LET ||
						definition.kind === DECLARES_CONST ||
						definition.kind === DECLARES_DEFUN ||
						definition.kind === DECLARES_FUNARG
					) ||
					// Exclude every possible sole-leaf-formal fallback, independent of the new sort.
					(definition.kind === DECLARES_FUNARG && scope.variables.length === 1)
				) {
					continue;
				}
				const remaining =
					definition.referenceCount - (readsGone.get(definition) || 0);
				const net =
					2 - (Buffer.byteLength(entry.spelling) - 1) * Math.max(remaining, 0);
				if (net > 1) continue;
				base54.consider(definition.name, -entry.count);
				changed = true;
			}
			if (changed) base54.sort();
		}
		mangleManglingScopes(
			analysis,
			options,
			unprinted,
			readsGone,
			keptGlobals,
			placements,
			absent,
			absenceMask,
			captureBarriers
		);
		if (
			options.nthIdentifier === base54 &&
			!options.properties &&
			!options.cache &&
			!options.keepFnames &&
			!options.keepClassnames &&
			!options.eval &&
			!options.ie8 &&
			!options.safari10
		) {
			if (A._tree !== parsed.tree) readParsedTree(parsed.tree, text);
			const records = privateRecordsOf(parsed.tree, names.definitions);
			if (records !== null) shortenPrivateKeys(parsed.tree, names, records);
		}
		writeNames(parsed.tree, names);
		if (names.properties !== null) writePropertyNames(parsed.tree, names);
	};
	if (!mayNamePrivate) return names;
	// A private method's `name` is its private name, which `keepFnames`
	// keeps as it keeps the other functions' names.
	if (analysis.namesPrivate && options.keepFnames !== true) {
		/** @type {PrivateNames} */
		const state = {
			identifiers: options.nthIdentifier,
			counter: -1,
			names: new Map(),
			kept,
			tree: parsed.tree,
			text
		};
		renamePrivateNames(parsed.program, state);
		names.privateNames = state.names;
	}
	return names;
};

// The annotations the original's parser reads, in the order it tests a comment.
/** @type {[RegExp, number][]} */
const TREE_ANNOTATIONS = [
	[/[@#]__PURE__/, 0],
	[/[@#]__INLINE__/, 0],
	[/[@#]__NOINLINE__/, 0],
	[/[@#]__KEY__/, KEY],
	[/[@#]__MANGLE_PROP__/, MANGLE_PROP]
];

/**
 * Reserves quoted keys and finds annotations when needed. Collects the
 * property names in traversal order, then assigns names in that same order.
 * @param {ParsedTree} parsed the parsed source, its tokens read
 * @param {TreeNames} treeNames the scopes read, which the names are written into
 * @param {string[] | null} quotedReserved the reserved names a quoted key joins, null where `keepQuoted` is off or `"strict"`
 * @param {GivenPropertyMangleOptions} options property mangling options
 * @returns {void}
 */
const mangleProperties = (parsed, treeNames, quotedReserved, options) => {
	const { definitions } = treeNames;
	const walked = parsed.tree;
	const { tables } = parsed;
	const read = /** @type {TreeTokens} */ (parsed.read);
	const hasAnnotations =
		/** @type {TokenTable} */ (tables.last).commentCount() !== 0;
	const marksProperties =
		hasAnnotations && parsed.text.includes("__MANGLE_PROP__");
	const marksKeys = hasAnnotations && parsed.text.includes("__KEY__");

	/**
	 * @param {number} node a node, 0 for none
	 * @returns {number} the node parentheses around it hold
	 */
	const inner = (node) => {
		while (
			node !== 0 &&
			walked.type(node) === NodeType.ParenthesizedExpression
		) {
			node = walked.field(0, Field.expression, node);
		}
		return node;
	};

	/**
	 * @param {number} node a node
	 * @returns {boolean} whether it is a string literal
	 */
	const isString = (node) =>
		walked.type(node) === NodeType.Literal &&
		typeof walked.value(node) === "string";

	/**
	 * @param {number} member a property, method or class field
	 * @returns {number} its key: a name, a literal or a computed string, 0 for a private name or another computed key
	 */
	const keyOf = (member) => {
		const key = inner(walked.field(0, Field.key, member));
		if (walked.type(key) === NodeType.PrivateIdentifier) return 0;
		if (walked.flag(Flag.computed, member) && !isString(key)) return 0;
		return key;
	};

	/**
	 * @param {number} key a key `keyOf` found
	 * @returns {string} the name it is
	 */
	const keyNameOf = (key) =>
		walked.type(key) === NodeType.Literal
			? String(walked.value(key))
			: walked.name(key);

	/**
	 * A computed string key counts as quoted: `computed_props`
	 * writes it as a quoted key, which the node printer keeps in brackets.
	 * @param {number} member a property, method or class field
	 * @param {number} key its key, as `keyOf` found it
	 * @returns {boolean} whether the key is written quoted
	 */
	const isQuoted = (member, key) =>
		walked.flag(Flag.computed, member) || isString(key);

	/**
	 * `addStrings` and `mangleStrings`: each string a key may be
	 * read from, a sequence's last and a conditional's branches.
	 * @param {number} node where the key is computed
	 * @param {(literal: number) => void} each receives each string
	 * @returns {void}
	 */
	const stringsOf = (node, each) => {
		node = inner(node);
		if (node === 0) return;
		switch (walked.type(node)) {
			case NodeType.SequenceExpression: {
				const count = walked.fieldCount(Field.expressions, node);
				stringsOf(walked.field(count - 1, Field.expressions, node), each);
				return;
			}
			case NodeType.ConditionalExpression:
				stringsOf(walked.field(0, Field.consequent, node), each);
				stringsOf(walked.field(0, Field.alternate, node), each);
				return;
			default:
				if (isString(node)) each(node);
		}
	};

	/**
	 * @param {number} node a node the original's parser annotates
	 * @returns {number} the annotation the nearest marking comment before it gives, 0 for none
	 */
	const annotationOf = (node) => {
		const table = /** @type {TokenTable} */ (tables.last);
		const comments = tables.members(
			tables.commentsOf(read.starts[node], false)
		);
		for (let i = comments.length - 1; i >= 0; i--) {
			const value = table.commentValue(comments[i]);
			if (!/[@#]__/.test(value)) continue;
			for (const [pattern, annotation] of TREE_ANNOTATIONS) {
				if (pattern.test(value)) return annotation;
			}
		}
		return 0;
	};

	/**
	 * Whether a call defines a property, as the original finds it once compressed,
	 * `["defineProperty"]` read as `.defineProperty`; read optionally, which
	 * the original leaves out, it defines one too.
	 * @param {number} node a call or `new`
	 * @returns {boolean} whether it calls `Object.defineProperty`, whose second argument names a property
	 */
	const definesProperty = (node) => {
		const callee = inner(walked.field(0, Field.callee, node));
		if (walked.type(callee) !== NodeType.MemberExpression) return false;
		const property = inner(walked.field(0, Field.property, callee));
		const object = inner(walked.field(0, Field.object, callee));
		if (
			(walked.flag(Flag.computed, callee)
				? !isString(property) || walked.value(property) !== "defineProperty"
				: walked.name(property) !== "defineProperty") ||
			walked.type(object) !== NodeType.Identifier ||
			walked.name(object) !== "Object"
		) {
			return false;
		}
		const definition = definitions[object];
		return (
			!definition || /** @type {MinifierVariable} */ (definition).undeclared
		);
	};

	/**
	 * Whether the expression a member is read off, followed as the original
	 * follows each node's `expression`, ends in an undeclared global.
	 * @param {number} node a member
	 * @returns {boolean} whether its root is undeclared
	 */
	const readsUndeclared = (node) => {
		let root = walked.field(0, Field.object, node);
		for (;;) {
			switch (walked.type(root)) {
				case NodeType.MemberExpression:
					root = walked.field(0, Field.object, root);
					continue;
				case NodeType.CallExpression:
				case NodeType.NewExpression:
					root = walked.field(0, Field.callee, root);
					continue;
				case NodeType.ChainExpression:
				case NodeType.ParenthesizedExpression:
					root = walked.field(0, Field.expression, root);
					continue;
				case NodeType.AwaitExpression:
				case NodeType.UnaryExpression:
				case NodeType.UpdateExpression:
				case NodeType.YieldExpression:
					root = walked.field(0, Field.argument, root);
					if (root === 0) return false;
					continue;
				case NodeType.Identifier: {
					const definition = definitions[root];
					return Boolean(
						definition &&
						/** @type {MinifierVariable} */ (definition).undeclared
					);
				}
				default:
					return false;
			}
		}
	};

	/**
	 * @param {number} node a node
	 * @returns {number} the child a chain of it continues, which starting at its token loses the annotation to it, else 0
	 */
	const chainedOf = (node) => {
		switch (walked.type(node)) {
			case NodeType.MemberExpression:
				return walked.field(0, Field.object, node);
			case NodeType.CallExpression:
			case NodeType.NewExpression:
				return walked.field(0, Field.callee, node);
			case NodeType.TaggedTemplateExpression:
				return walked.field(0, Field.tag, node);
			default:
				return 0;
		}
	};

	/**
	 * Walks a tree in the original's order, visiting each node before its children.
	 * @param {number} node a node
	 * @param {(node: number, cleared: boolean) => void} visit called with each node, and whether the node holding it took its annotation over
	 * @param {boolean} cleared whether the node holding it took its annotation over
	 * @returns {void}
	 */
	const walk = (node, visit, cleared) => {
		visit(node, cleared);
		const type = walked.type(node);
		const chained = marksProperties ? chainedOf(node) : 0;
		const fields =
			type === NodeType.SwitchCase ? SWITCH_CASE_WALK : CHILD_FIELDS[type];
		for (let f = 0; f < fields.length; f++) {
			const count = walked.fieldCount(fields[f], node);
			for (let i = 0; i < count; i++) {
				const child = walked.field(i, fields[f], node);
				if (child === 0) continue;
				walk(
					child,
					visit,
					type === NodeType.ParenthesizedExpression
						? cleared
						: child === chained &&
								read.starts[inner(child)] === read.starts[node]
				);
			}
		}
	};

	/** @type {Set<string>} */
	const annotated = new Set();
	const quoted = quotedReserved === null ? null : new Set(quotedReserved);
	/**
	 * @param {number} key a quoted key or computed string
	 * @returns {void}
	 */
	const reserve = (key) => {
		if (quoted === null || quotedReserved === null) return;
		const name = keyNameOf(key);
		if (quoted.has(name)) return;
		quoted.add(name);
		quotedReserved.push(name);
	};
	if (quoted !== null || marksProperties) {
		walk(
			parsed.program,
			(node, cleared) => {
				switch (walked.type(node)) {
					case NodeType.Property:
					case NodeType.MethodDefinition:
					case NodeType.PropertyDefinition: {
						const key = keyOf(node);
						if (key === 0) return;
						if (quoted !== null && isQuoted(node, key)) reserve(key);
						if (
							marksProperties &&
							!walked.flag(Flag.computed, node) &&
							annotationOf(node) === MANGLE_PROP
						) {
							annotated.add(keyNameOf(key));
						}
						return;
					}
					case NodeType.MemberExpression: {
						const property = inner(walked.field(0, Field.property, node));
						if (walked.flag(Flag.computed, node)) {
							if (quoted !== null) stringsOf(property, reserve);
							if (!isString(property)) return;
						} else if (walked.type(property) !== NodeType.Identifier) {
							return;
						}
						if (
							marksProperties &&
							!cleared &&
							annotationOf(node) === MANGLE_PROP
						) {
							annotated.add(keyNameOf(property));
						}
						break;
					}
					default:
				}
			},
			false
		);
	}

	const names = propertyNames(options, annotated, quoted);
	const { keepQuoted } = names;
	/** @type {Set<number>} */
	const strings = new Set();
	/** @type {string[]} */
	const ordered = [];
	/**
	 * @param {number} literal a string literal naming a property
	 * @returns {void}
	 */
	const addString = (literal) => {
		strings.add(literal);
		const name = /** @type {string} */ (walked.value(literal));
		names.add(name);
		ordered.push(name);
	};
	walk(
		parsed.program,
		(node) => {
			switch (walked.type(node)) {
				case NodeType.Literal:
					if (marksKeys && isString(node) && annotationOf(node) === KEY) {
						addString(node);
					}
					return;
				case NodeType.Property:
				case NodeType.MethodDefinition:
				case NodeType.PropertyDefinition: {
					const key = keyOf(node);
					if (key === 0 || (keepQuoted && isQuoted(node, key))) return;
					if (walked.flag(Flag.computed, node)) strings.add(key);
					const name = keyNameOf(key);
					names.add(name);
					ordered.push(name);
					return;
				}
				case NodeType.MemberExpression: {
					const property = walked.field(0, Field.property, node);
					if (walked.flag(Flag.computed, node)) {
						if (!keepQuoted) stringsOf(property, addString);
					} else if (walked.type(property) === NodeType.Identifier) {
						// An undeclared global may use a name collected elsewhere.
						const name = walked.name(property);
						if (names.undeclared || !readsUndeclared(node)) names.add(name);
						ordered.push(name);
					}
					return;
				}
				case NodeType.CallExpression:
				case NodeType.NewExpression:
					if (definesProperty(node)) {
						stringsOf(walked.field(1, Field.arguments, node), addString);
					}
					return;
				case NodeType.BinaryExpression:
					if (walked.textOf(Part.operator, node) === "in") {
						stringsOf(walked.field(0, Field.left, node), addString);
					}
					break;
				default:
			}
		},
		false
	);
	// Repeated keys matter to stateful regexps and custom name generators.
	for (const name of ordered) names.mangle(name);
	treeNames.properties = names;
	treeNames.propertyStrings = strings;
};

/**
 * A name cache with the names it holds in a map, as mangling reads them.
 * @param {NameCacheEntry | null | undefined} cache a name cache
 * @returns {void}
 */
const initCache = (cache) => {
	if (!cache) return;
	if (!("props" in cache)) {
		cache.props = new Map();
	} else if (!(cache.props instanceof Map)) {
		cache.props = mapFromObject(
			/** @type {Record<string, string>} */ (cache.props)
		);
	}
};

/**
 * The mangle plugin, which `use` applies: names a parsed tree's bindings,
 * private members and, where asked, properties.
 * @experimental exposed as `webpack.javascript.syntax.manglePlugin`; unstable API
 * @implements {MinifyPlugin}
 */
class ManglePlugin {
	constructor() {
		/** @type {"mangle"} */
		this.option = "mangle";
		// After compression, whatever order `use` took them in.
		this.stage = 1;
	}

	/**
	 * Mangles a parsed tree. A binding is named only once the print found which
	 * names it prints, through the `nameDefinitions` left in `parsed.names`.
	 * @param {ParsedTree} parsed the tree, parsed for `minify`
	 * @param {MinifyPluginOptions} options what it mangles by, the `mangle` ones among them
	 * @returns {void}
	 */
	apply(parsed, { mangle: given, nameCache, sourceType, module, shorthand }) {
		/** @type {DriverMangleOptions} */
		const mangle = defaults(
			given,
			{
				cache: nameCache && (nameCache.vars || {}),
				eval: false,
				ie8: false,
				keepClassnames: false,
				keepFnames: false,
				module: false,
				nthIdentifier: base54,
				properties: false,
				reserved: [],
				safari10: false,
				toplevel: false
			},
			true
		);
		/** @type {string[] | undefined} */
		let quotedProperties;
		if (mangle.properties) {
			if (typeof mangle.properties !== "object") mangle.properties = {};
			if (mangle.properties.keepQuoted) {
				quotedProperties = mangle.properties.reserved;
				if (!Array.isArray(quotedProperties)) quotedProperties = [];
				mangle.properties.reserved = quotedProperties;
			}
			if (nameCache && !("cache" in mangle.properties)) {
				mangle.properties.cache = nameCache.props || {};
			}
		}
		if (sourceType !== undefined) mangle.module = module;
		// The names a function body declares are its own to rename.
		if (sourceType === "event-handler" || sourceType === "commonjs") {
			mangle.toplevel = true;
		}
		initCache(mangle.cache);
		initCache(
			/** @type {GivenPropertyMangleOptions} */ (mangle.properties).cache
		);
		// Only a module imports or exports, its top-level names private to it.
		const names = mangleNames(
			parsed,
			shorthand,
			formatMangleOptions(
				parsed.module ? { ...mangle, module: true, toplevel: true } : mangle
			)
		);
		parsed.holdNames = base54.hold;
		const { cache, properties } = mangle;
		if (properties) {
			mangleProperties(
				parsed,
				names,
				quotedProperties && properties.keepQuoted !== "strict"
					? quotedProperties
					: null,
				properties
			);
			// Every property name is chosen once the tree is read, before it prints.
			if (nameCache && properties.cache) {
				nameCache.props = {
					props: mapToObject(
						/** @type {Map<string, string>} */ (properties.cache.props)
					)
				};
			}
		}
		// A print that throws leaves the names it chose out of the cache.
		if (nameCache && cache) {
			parsed.finish = () => {
				nameCache.vars = {
					props: mapToObject(/** @type {Map<string, string>} */ (cache.props))
				};
			};
		}
	}
}

module.exports = ManglePlugin;
