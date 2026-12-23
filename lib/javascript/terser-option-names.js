/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore fnames, classnames

/** @import { MinifyOptions } from "./syntax-printer.js" */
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

/** @type {Map<string, string>} each alias's camelCase name, as `camelCaseOf` wrote it */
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
 * `mangle` options without the caches a print fills.
 * @param {JavascriptProcessOptions["mangle"]} mangle the `mangle` option
 * @returns {JavascriptProcessOptions["mangle"]} it, its `cache` and `properties.cache` left out
 */
const withoutCaches = (mangle) => {
	if (!mangle || typeof mangle !== "object") return mangle;
	const { properties } = mangle;
	return {
		...mangle,
		cache: undefined,
		properties:
			properties && typeof properties === "object"
				? { ...properties, cache: undefined }
				: properties
	};
};

/**
 * The options a kept tree's read depends on, as one string two prints compare.
 * `nameCache` and the mangle caches are left out: a print fills them, not reads them.
 * @param {JavascriptProcessOptions} options the process options
 * @returns {string} the options the one-pass minify reads, written out
 */
const minifyOptionsKey = (options) =>
	JSON.stringify(
		MINIFY_OPTION_NAMES.map((name) =>
			name === "nameCache"
				? undefined
				: name === "mangle"
					? withoutCaches(options.mangle)
					: /** @type {MinifyOptions} */ (options)[name]
		),
		// Every text is tagged with its kind, so `1n`, "1n" and an object holding either differ.
		(key, value) =>
			typeof value === "string"
				? `s${value}`
				: value instanceof RegExp
					? `r${value}`
					: typeof value === "function"
						? `f${value}`
						: typeof value === "bigint"
							? `n${value}`
							: value
	);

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
 * and `mangle` off where neither is named. `wrap` and `enclose` stay for the
 * kept tree's key, `wrapperOf` having read them.
 * @param {JavascriptProcessOptions} options the process options, as given
 * @returns {JavascriptProcessOptions} the options, copied
 */
const readMinifyOptions = (options) => {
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
	// Named neither, the source is only printed, as a print without options is.
	if (given.compress === undefined && given.mangle === undefined) {
		given.compress = false;
		given.mangle = false;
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
	/** @type {Record<string, unknown>} */
	const read = { ...options };
	for (const name of MINIFY_OPTION_NAMES) delete read[name];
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

module.exports = {
	MINIFY_OPTION_NAMES,
	TERSER_ALIASES,
	fromTerserNames,
	minifyOptionsKey,
	readMinifyOptions,
	readsMinifyOptions,
	toTerserNames,
	withTerserAliases,
	wrapSource,
	wrapperOf
};
