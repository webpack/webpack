/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore fnames, classnames

/** @import { CompressOptions, GivenCompressOptions, MinifyOptions, NamedDefinition } from "./syntax-printer.js" */
/** @import { JavascriptPlugin } from "./JavascriptSourceProcessor.js" */
/** @import { JavascriptProcessOptions } from "./syntax-parser.js" */

/**
 * terser's option names that webpack spells in camelCase, by option group.
 * Each is read as an alias of its camelCase name, so a terser configuration
 * minifies unchanged; where a group names both, the camelCase one wins.
 */
const TERSER_ALIASES = {
	minify: ["keep_classnames", "keep_fnames"],
	compress: [
		"builtins_ecma",
		"computed_props",
		"dead_code",
		"drop_console",
		"drop_debugger",
		"global_defs",
		"join_vars",
		"keep_classnames",
		"keep_fargs",
		"keep_fnames",
		"keep_infinity",
		"negate_iife",
		"pure_conversions",
		"pure_funcs",
		"pure_getters",
		"side_effects",
		"top_retain",
		"unsafe_arrows",
		"unsafe_regexp",
		"unsafe_symbols"
	],
	mangle: ["keep_classnames", "keep_fnames", "nth_identifier"],
	properties: ["keep_quoted", "nth_identifier", "only_annotated", "only_cache"],
	format: [
		"ascii_only",
		"indent_level",
		"indent_start",
		"inline_script",
		"keep_numbers",
		"keep_quoted_props",
		"max_line_len",
		"preserve_annotations",
		"quote_keys",
		"quote_style",
		"wrap_func_args",
		"wrap_iife"
	],
	parse: ["bare_returns", "html5_comments"]
};

/** @type {Mutable<Map<string, string>>} each alias's camelCase name, as `camelCaseOf` wrote it */
const camelCaseNames = new Map();

/**
 * @param {string} name a snake_case name
 * @returns {string} the same name in camelCase
 */
const camelCaseOf = (name) => {
	let camelCase = camelCaseNames.get(name);
	if (camelCase === undefined) {
		camelCase = toCamelCase(name);
		camelCaseNames.set(name, camelCase);
	}
	return camelCase;
};

/**
 * @param {string} name a snake_case name
 * @returns {string} the same name in camelCase
 */
const toCamelCase = (name) =>
	name.replace(
		/_([a-z\d])/g,
		/**
		 * @param {string} _match an underscore and the character after it
		 * @param {string} character the character after it
		 * @returns {string} the character, upper case
		 */
		(_match, character) => character.toUpperCase()
	);

/**
 * An option group with each name it holds in one spelling written in the
 * other; the camelCase one wins where the group holds both.
 * @template {Record<string, unknown>} T
 * @param {T} group the options, as given
 * @param {string[]} aliases terser's names the group may hold
 * @param {boolean} toTerser true to write terser's names, false to read them as camelCase
 * @returns {T} the group, copied where it held one
 */
const renameGroup = (group, aliases, toTerser) => {
	const given = /** @type {Record<string, T[keyof T]>} */ (group);
	const { hasOwnProperty } = Object.prototype;
	let renamed = given;
	for (const alias of aliases) {
		const name = camelCaseOf(alias);
		const from = toTerser ? name : alias;
		const to = toTerser ? alias : name;
		if (!hasOwnProperty.call(given, from)) continue;
		if (renamed === given) renamed = { ...given };
		if (toTerser || !hasOwnProperty.call(given, to)) {
			renamed[to] = given[from];
		}
		delete renamed[from];
	}
	return /** @type {T} */ (renamed);
};

/**
 * An option group with each of terser's names it holds read as its camelCase
 * name, which wins where the group holds both.
 * @template {Record<string, unknown>} T
 * @param {T} group the options, as given
 * @param {string[]} aliases terser's names the group may hold
 * @returns {T} the group, copied where it held one
 */
const withTerserAliases = (group, aliases) =>
	renameGroup(group, aliases, false);

/**
 * Minify options with every group renamed, nested ones included.
 * @param {MinifyOptions} options the options, as given
 * @param {boolean} toTerser true to write terser's names, false to read them as camelCase
 * @returns {MinifyOptions} the options, copied where one was renamed
 */
const renameOptions = (options, toTerser) => {
	const renamed = renameGroup(options, TERSER_ALIASES.minify, toTerser);
	const result = renamed === options ? { ...options } : renamed;
	const { compress, parse, mangle } = result;
	if (compress && typeof compress === "object") {
		result.compress = renameGroup(compress, TERSER_ALIASES.compress, toTerser);
	}
	if (parse && typeof parse === "object") {
		result.parse = renameGroup(parse, TERSER_ALIASES.parse, toTerser);
	}
	// `output` is terser's older name for `format`.
	if (result.format && typeof result.format === "object") {
		result.format = renameGroup(result.format, TERSER_ALIASES.format, toTerser);
	}
	if (result.output && typeof result.output === "object") {
		result.output = renameGroup(result.output, TERSER_ALIASES.format, toTerser);
	}
	if (mangle && typeof mangle === "object") {
		const named = renameGroup(mangle, TERSER_ALIASES.mangle, toTerser);
		const { properties } = named;
		result.mangle =
			properties && typeof properties === "object"
				? {
						...named,
						properties: renameGroup(
							properties,
							TERSER_ALIASES.properties,
							toTerser
						)
					}
				: named;
	}
	return result;
};

/**
 * Minify options with terser's names read as their camelCase ones, as
 * webpack's minifier reads them.
 * @param {MinifyOptions} options the options, as given
 * @returns {MinifyOptions} the options, copied
 */
const fromTerserNames = (options) => renameOptions(options, false);

/**
 * Minify options with camelCase names written as terser's, for the terser
 * package, which knows only its own spelling.
 * @param {MinifyOptions} options the options, as given
 * @returns {MinifyOptions} the options, copied
 */
const toTerserNames = (options) => renameOptions(options, true);

// What a JavaScript `SourceProcessor` run reads as `minify` options.
const MINIFY_OPTION_NAMES = /** @type {const} */ ([
	"compress",
	"ecma",
	"enclose",
	"format",
	"ie8",
	"keepClassnames",
	"keepFnames",
	"keep_classnames",
	"keep_fnames",
	"mangle",
	"module",
	"nameCache",
	"output",
	"parse",
	"safari10",
	"sourceType",
	"toplevel",
	"wrap"
]);

/**
 * Whether a JavaScript `SourceProcessor` print names an option the one-pass
 * minify reads, which then prints it; `sourceType` alone the plain print reads.
 * @param {JavascriptProcessOptions} options the process options
 * @returns {boolean} true where one other than `sourceType` is given
 */
const readsMinifyOptions = (options) => {
	for (const name of MINIFY_OPTION_NAMES) {
		if (
			name !== "sourceType" &&
			/** @type {MinifyOptions} */ (options)[name] !== undefined
		) {
			return true;
		}
	}
	return false;
};

/**
 * Makes a `keepFnames` or `keepClassnames` pattern a copy without `g` or
 * `y`, so the names it keeps do not hang on how often it was asked before.
 * @param {{ keepFnames?: boolean | RegExp, keepClassnames?: boolean | RegExp }} group an option group
 * @returns {void}
 */
const keepsNamesOnce = (group) => {
	for (const name of /** @type {const} */ (["keepFnames", "keepClassnames"])) {
		const pattern = group[name];
		if (pattern instanceof RegExp && (pattern.global || pattern.sticky)) {
			group[name] = new RegExp(
				pattern.source,
				pattern.flags.replace(/[gy]/g, "")
			);
		}
	}
};

/**
 * The process options a minify hands the parser, its `minify` options read as
 * the printer takes them: terser's names, `output` as `format`, and `compress`
 * and `mangle` off where their plugin is not applied. `wrap` and `enclose`
 * stay, for `wrapperOf` to read.
 * @param {JavascriptProcessOptions} options the process options, as given
 * @param {JavascriptPlugin[]} plugins the plugins `use` applied
 * @returns {JavascriptProcessOptions} the options, copied
 */
const readMinifyOptions = (options, plugins) => {
	/** @type {MinifyOptions} */
	let given = {};
	for (const name of MINIFY_OPTION_NAMES) {
		const value = /** @type {MinifyOptions} */ (options)[name];
		if (value !== undefined) {
			/** @type {Record<keyof MinifyOptions, MinifyOptions[keyof MinifyOptions]>} */ (
				given
			)[name] = value;
		}
	}
	// They configure a plugin `use` applied: without it, the source only prints.
	for (const name of /** @type {const} */ (["compress", "mangle"])) {
		if (plugins.every((plugin) => plugin.option !== name)) given[name] = false;
	}
	given = fromTerserNames(given);
	// terser's older name for `format`, which it refuses beside it.
	if (given.output !== undefined) {
		if (given.format !== undefined) {
			throw new Error(
				"javascript syntax: `output` is the older name of `format`, so only one of them may be given"
			);
		}
		given.format = given.output;
		delete given.output;
	}
	const { parse, format } = given;
	if (
		(parse && parse.spidermonkey) ||
		(format &&
			(format.ast ||
				format.spidermonkey ||
				(Object.prototype.hasOwnProperty.call(format, "code") && !format.code)))
	) {
		throw new Error(
			"javascript syntax: the one-pass minify reads one source text and prints code: `parse.spidermonkey`, `format.ast`, `format.spidermonkey` and `format.code: false` are not supported"
		);
	}
	keepsNamesOnce(given);
	if (given.mangle && typeof given.mangle === "object") {
		given.mangle = { ...given.mangle };
		keepsNamesOnce(given.mangle);
		const { properties } = given.mangle;
		// The read sets `reserved` and `cache` on it; the caller's stays as given.
		if (properties && typeof properties === "object") {
			const { reserved } = properties;
			given.mangle.properties = Array.isArray(reserved)
				? { ...properties, reserved: [...reserved] }
				: { ...properties };
		}
	}
	if (given.compress && typeof given.compress === "object") {
		given.compress = { ...given.compress };
		keepsNamesOnce(given.compress);
	}
	const read = { ...options };
	for (const name of MINIFY_OPTION_NAMES) {
		delete (/** @type {MinifyOptions} */ (read)[name]);
	}
	return /** @type {JavascriptProcessOptions} */ ({
		...read,
		...given,
		wrap: options.wrap,
		enclose: options.enclose
	});
};

/**
 * The text `wrap` and `enclose` put around a minified source, on lines of
 * their own; `enclose` goes around `wrap`, as terser applies it after.
 * @param {JavascriptProcessOptions} options the process options
 * @returns {{ prefix: string, suffix: string }} the text before and after the source, empty for none
 */
const wrapperOf = (options) => {
	let prefix = "";
	let suffix = "";
	const { wrap, enclose } = options;
	if (wrap) {
		prefix = "(function(exports){\n";
		suffix = `\n})(typeof ${wrap}=='undefined'?(${wrap}={}):${wrap});`;
	}
	if (enclose) {
		const names = typeof enclose === "string" ? enclose : "";
		const colon = names.includes(":") ? names.indexOf(":") : names.length;
		prefix = `(function(${names.slice(0, colon)}){\n${prefix}`;
		suffix = `${suffix}\n})(${names.slice(colon + 1)})`;
	}
	return { prefix, suffix };
};

/**
 * A source inside the text `wrapperOf` gives. A wrapped hashbang is no longer
 * first, and terser drops it: blanked, it leaves every offset after it where
 * the source has it.
 * @param {string} text the source
 * @param {{ prefix: string, suffix: string }} wrapper the text around it
 * @returns {string} the source, wrapped
 */
const wrapSource = (text, wrapper) => {
	if (text.startsWith("#!")) {
		const end = text.search(/[\n\r\u2028\u2029]/);
		const length = end === -1 ? text.length : end;
		text = " ".repeat(length) + text.slice(length);
	}
	return wrapper.prefix + text + wrapper.suffix;
};

/**
 * `DefaultsError`, what `defaults` throws for an option it does not know.
 * @template {Record<string, unknown>} T
 */
class DefaultsError extends Error {
	/**
	 * @param {string} message what went wrong
	 * @param {T} defs the options known
	 */
	constructor(message, defs) {
		super();
		this.name = "DefaultsError";
		this.message = message;
		this.defs = defs;
	}
}

/**
 * @template {Record<string, unknown>} O
 * @param {O} object an object
 * @param {PropertyKey} property a key
 * @returns {boolean} whether the object has it as its own
 */
const hasOwn = (object, property) =>
	Object.prototype.hasOwnProperty.call(object, property);

/**
 * `defaults`: the options given, each one missing taken from the defaults.
 * @template {Record<string, unknown>} T
 * @template {Record<string, unknown>} G
 * @param {G | boolean | null | undefined} given the options given: an object of them, true for all defaults, or something falsy for none
 * @param {T} defs the defaults
 * @param {boolean=} croak whether an option the defaults lack throws
 * @returns {T} the options
 */
const defaults = (given, defs, croak) => {
	/** @type {Record<string, T[keyof T] | number> | boolean | null | undefined} */
	let args =
		/** @type {Record<string, T[keyof T]> | boolean | null | undefined} */ (
			given
		);
	if (args === true) {
		args = {};
	} else if (args !== null && args !== undefined && typeof args === "object") {
		args = { ...args };
	}
	/** @type {Record<string, T[keyof T] | number>} */
	const options = args || {};
	if (croak) {
		for (const key in options) {
			if (hasOwn(options, key) && !hasOwn(defs, key)) {
				throw new DefaultsError(`\`${key}\` is not a supported option`, defs);
			}
		}
	}
	for (const key in defs) {
		if (!hasOwn(defs, key)) continue;
		if (!args || !hasOwn(args, key)) {
			options[key] = defs[key];
		} else if (key === "ecma" || key === "builtinsEcma") {
			let ecma = /** @type {number} */ (args[key]) | 0;
			if (ecma > 5 && ecma < 2015) ecma += 2009;
			options[key] = ecma;
		} else {
			options[key] = args[key];
		}
	}
	return /** @type {T} */ (options);
};

/**
 * `top_retain`, read into what answers whether it keeps a name: a
 * list of names, one string of them split by commas, a pattern, or a test.
 * @param {CompressOptions["topRetain"] | undefined} setting the option
 * @returns {((definition: NamedDefinition) => boolean) | null} the test, null where it keeps none
 */
const topRetainOf = (setting) => {
	if (!setting) return null;
	if (typeof setting === "function") return setting;
	if (setting instanceof RegExp) {
		return (definition) => {
			setting.lastIndex = 0;
			return setting.test(definition.name);
		};
	}
	const names = new Set(
		typeof setting === "string"
			? setting.split(/,/).map((name) => name.trim())
			: setting
	);
	return (definition) => names.has(definition.name);
};

/**
 * `global_defs`, the globals it replaces with a value, kept where the
 * value is a primitive one a literal prints. Empty function expressions in
 * the `@` form are read separately.
 * @param {CompressOptions["globalDefs"] | undefined} setting the option
 * @returns {Map<string, string | number | boolean | null> | null} the values by name, null where none
 */
const globalDefsOf = (setting) => {
	if (!setting) return null;
	/** @type {Map<string, string | number | boolean | null>} */
	const values = new Map();
	for (const name of Object.keys(setting)) {
		const value = setting[name];
		if (
			name[0] !== "@" &&
			(value === null ||
				typeof value === "string" ||
				typeof value === "number" ||
				typeof value === "boolean")
		) {
			values.set(name, value);
		}
	}
	return values.size === 0 ? null : values;
};

/**
 * @param {GivenCompressOptions} options the compressor options
 * @returns {boolean} whether statements may join into a sequence
 */
const allowsSequences = (options) =>
	options.sequences !== false &&
	options.sequences !== 0 &&
	(options.sequences !== undefined || options.defaults !== false);

module.exports = {
	MINIFY_OPTION_NAMES,
	TERSER_ALIASES,
	allowsSequences,
	defaults,
	fromTerserNames,
	globalDefsOf,
	hasOwn,
	readMinifyOptions,
	readsMinifyOptions,
	toTerserNames,
	topRetainOf,
	withTerserAliases,
	wrapSource,
	wrapperOf
};
