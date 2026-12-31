/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const ConstDependency = require("../dependencies/core/ConstDependency");
const StaticExportsDependency = require("../dependencies/core/StaticExportsDependency");
const CssIcssExportDependency = require("../dependencies/css/CssIcssExportDependency");
const CssIcssImportDependency = require("../dependencies/css/CssIcssImportDependency");
const CssIcssSymbolDependency = require("../dependencies/css/CssIcssSymbolDependency");
const CssImportDependency = require("../dependencies/css/CssImportDependency");
const CssUrlDependency = require("../dependencies/css/CssUrlDependency");
const { CSS_MODULE_TYPE_AUTO } = require("../module/ModuleTypeConstants");
const NormalModule = require("../module/NormalModule");
const Parser = require("../module/Parser");
const ResourceHintPlugin = require("../prefetch/ResourceHintPlugin");
const LocConverter = require("../util/LocConverter");
const { isPathRelativeUrl, parseResource } = require("../util/identifier");
const {
	createMagicCommentContext,
	parseCommentOptionsInRange
} = require("../util/magicComment");
const memoize = require("../util/memoize");
const { path } = require("../util/path");
const { MARKER_PREFIX } = require("../util/publicPathPlaceholder");
const {
	CSS_MODULES_KEYWORD_OPTIONS,
	getCssModulesKeywords
} = require("./data");
const { SourceProcessor } = require("./syntax");
const {
	A,
	Field,
	Flag,
	NodeType,
	Part,
	closeAtEof,
	closePreludeAtEof,
	asciiCaseInsensitiveMatch,
	buildSkipSet,
	isAsciiWhitespace,
	isDashedIdentifier,
	isHexDigit,
	isSimpleIdentifier,
	normalizeUrl,
	rangeAsciiCaseInsensitiveMatch,
	rangeEquals,
	skipEscape,
	toLowerCaseIfNeeded,
	unescapeIdentifier
} = require("./syntax").parser;
const topologicalSort = require("./topologicalSort");

const getUnsupportedFeatureWarning = memoize(() =>
	require("../errors/UnsupportedFeatureWarning")
);

const getModuleDependencyWarning = memoize(() =>
	require("../errors/ModuleDependencyWarning")
);

const getModuleDependencyError = memoize(() =>
	require("../errors/ModuleDependencyError")
);

const getCommentCompilationWarning = memoize(() =>
	require("../errors/CommentCompilationWarning")
);

const getCssParseError = memoize(() => require("../errors/CssParseError"));
const getCssParseWarning = memoize(() => require("../errors/CssParseWarning"));
const getCssValueWarning = memoize(() => require("../errors/CssValueWarning"));
const getCssImportRuleWarning = memoize(() =>
	require("../errors/CssImportRuleWarning")
);
const getCssCompositionWarning = memoize(() =>
	require("../errors/CssCompositionWarning")
);
const getCssCustomMediaWarning = memoize(() =>
	require("../errors/CssCustomMediaWarning")
);
const getCssCustomSelectorWarning = memoize(() =>
	require("../errors/CssCustomSelectorWarning")
);
const getCssScopeSelectorWarning = memoize(() =>
	require("../errors/CssScopeSelectorWarning")
);
const getCssImpureSelectorError = memoize(() =>
	require("../errors/CssImpureSelectorError")
);

const getCssExportConflictWarning = memoize(() =>
	require("../errors/CssExportConflictWarning")
);

// `SourceProcessor` drives the parse and hands already-built AST nodes to the visitors; positions are read from those nodes' ranges rather than re-scanning the source.

/** @import CssModule, { CssNormalModule, Inheritance } from "./CssModule.js" */
/** @import { ParserState, PreparsedAst } from "../module/Parser.js" */
/**
 * @import {
 * 	AtRule,
 * 	Declaration,
 * 	FunctionNode,
 * 	Node as AstNode,
 * 	QualifiedRule,
 * 	Rule,
 * 	SimpleBlock,
 * 	Token,
 * 	VisitorMap, CssPath
 * } from "./syntax-parser.js"
 */
/**
 * @import {
 * 	CssAutoOrModuleParserOptions
 * } from "../../declarations/WebpackOptions.js"
 */
/** @import { MagicCommentOptions } from "../util/magicComment.js" */
/** @import { CssExportEntry, Value, ValueReference, ExportMode, ExportType } from "../dependencies/css/CssIcssExportDependency.js" */
/** @import { DependencyLocation } from "../graph/Dependency.js" */
/** @import WebpackError from "../errors/WebpackError.js" */
/** @typedef {new (message: string, loc: DependencyLocation) => WebpackError} WarningClass */
/** @import { Built } from "../module/Module.js" */

/** @typedef {[number, number]} Range */
/** @typedef {{ line: number, column: number }} Position */
/** @typedef {{ from: string, items: ({ localName: string, importName: string })[] }} ValueAtRuleImport */
/** @typedef {{ localName: string, value: string }} ValueAtRuleValue */
/**
 * What a `@custom-media` name resolves to. `condition` substitutes into any
 * `<media-in-parens>` slot, `type` only at the start of a query, `boolean` is the
 * spec's `true` / `false` (folded into the enclosing query rather than written
 * out - no `<media-in-parens>` is unconditionally true on every engine).
 * @typedef {{ kind: "condition" | "type", text: string } | { kind: "boolean", value: boolean } | { kind: "unsupported" }} CustomMediaValue
 */
/** @typedef {{ node: MediaNode, uses: CustomMediaUse[] }} CustomMediaQuery */
/** @typedef {CustomMediaValue | { kind: "alias", name: string } | { kind: "or", parts: ({ text: string } | { alias: string } | { query: CustomMediaQuery })[] } | ({ kind: "query" } & CustomMediaQuery)} CustomMediaDefinition */
/**
 * One `(--name)` a `@media` prelude or a `@custom-media` value asks for. `slot`
 * is what the condition written there joins: nothing, an `and`, or `not` / `or`.
 * @typedef {{ name: string, start: number, end: number, invalid: boolean, leading: boolean, slot: MediaSlot }} CustomMediaUse
 */
/** @typedef {"alone" | "and" | "or"} MediaSlot */
/**
 * A `@media` prelude captured as its boolean shape, so a `true` / `false`
 * definition found later can be folded into it. Node ids are recycled per
 * top-level rule, so this holds text and offsets rather than AST nodes.
 * @typedef {{ kind: "text", text: string } | { kind: "ref", text: string, use: CustomMediaUse } | { kind: "group", operand: MediaNode } | { kind: "not", operand: MediaNode } | { kind: "chain", isOr: boolean, terms: MediaNode[] } | { kind: "typed", text: string, rest: MediaNode | null }} MediaNode
 */

/** @type {CustomMediaValue} */
const CUSTOM_MEDIA_UNSUPPORTED = { kind: "unsupported" };
// Most text one module writes `@custom-media` / `@custom-selector` names out as,
// since a name reading another twice doubles with each definition.
const CUSTOM_EXPANSION_LIMIT = 1024 * 1024;
/** @type {CustomMediaValue} */
const CUSTOM_MEDIA_TRUE = { kind: "boolean", value: true };
/** @type {CustomMediaValue} */
const CUSTOM_MEDIA_FALSE = { kind: "boolean", value: false };

const CC_COLON = ":".charCodeAt(0);
const CC_FULL_STOP = ".".charCodeAt(0);
const CC_HYPHEN_MINUS = "-".charCodeAt(0);
const CC_SEMICOLON = ";".charCodeAt(0);
const CC_TAB = "\t".charCodeAt(0);
const CC_SPACE = " ".charCodeAt(0);
const CC_LINE_FEED = "\n".charCodeAt(0);
const CC_CARRIAGE_RETURN = "\r".charCodeAt(0);
const CC_FORM_FEED = "\f".charCodeAt(0);
const CC_LEFT_CURLY = "{".charCodeAt(0);
const CC_LOWER_V = "v".charCodeAt(0);
const CC_UPPER_V = "V".charCodeAt(0);
const CC_REVERSE_SOLIDUS = "\\".charCodeAt(0);
const CC_LEFT_PARENTHESIS = "(".charCodeAt(0);
const CC_RIGHT_PARENTHESIS = ")".charCodeAt(0);
const CC_QUOTATION_MARK = '"'.charCodeAt(0);
const CC_APOSTROPHE = "'".charCodeAt(0);
const CC_SOLIDUS = "/".charCodeAt(0);
const CC_ASTERISK = "*".charCodeAt(0);

// Longest text a local `@value` may expand to: a chain of values naming the previous one twice doubles at every step.
const MAX_VALUE_EXPANSION_LENGTH = 65536;

// Text that stays one `url()` token unquoted: no whitespace, quote, parenthesis or backslash.
const URL_TOKEN_TEXT = /^[^\s"'()\\]+$/;

// A media condition's top-level keyword: an ASCII word outside every `(...)`.
const MEDIA_WORD_RE = /[a-z]+/gi;

/**
 * A media condition as it can stand in a slot: in parentheses of its own where
 * the slot joins it to others by an operator it does not share, else as written.
 * @param {string} text the condition
 * @param {MediaSlot} slot what the slot joins it to
 * @returns {string} the condition to write there
 */
const mediaConditionFor = (text, slot) => {
	if (slot === "alone") return text;
	let depth = 0;
	let outside = "";
	let groups = 0;
	for (let i = 0; i < text.length; i++) {
		const code = text.charCodeAt(i);
		if (code === CC_LEFT_PARENTHESIS) {
			if (depth++ === 0) groups++;
		} else if (code === CC_RIGHT_PARENTHESIS) {
			depth--;
		} else if (depth === 0) {
			outside += text[i];
		}
	}
	const words = (outside.match(MEDIA_WORD_RE) || []).map((word) =>
		word.toLowerCase()
	);
	if (groups === 1 && words.length === 0) return text;
	// An `and` chain takes more `and` terms as they are, and nothing else.
	if (slot === "and" && words.every((word) => word === "and")) return text;
	return `(${text})`;
};

/**
 * `text.trim()`, save that whitespace an escape ends in (`\ `) is kept: dropped,
 * the `\` would escape whatever is written after the text instead.
 * @param {string} text the text
 * @returns {string} the trimmed text
 */
const trimKeepingEscape = (text) => {
	const start = text.length - text.trimStart().length;
	let end = start + text.trim().length;
	let backslashes = 0;
	while (
		end - backslashes > start &&
		text.charCodeAt(end - 1 - backslashes) === CC_REVERSE_SOLIDUS
	) {
		backslashes++;
	}
	if (backslashes % 2 === 1 && end < text.length) end++;
	return text.slice(start, end);
};

/**
 * Each `:--name` a selector list asks for, outside strings, comments and escapes
 * and not after a second `:`, as the offsets of the colon and the name's end.
 * @param {string} list the selector list
 * @returns {{ name: string, start: number, end: number }[]} the names, in order
 */
const customSelectorNames = (list) => {
	/** @type {Mutable<{ name: string, start: number, end: number }[]>} */
	const found = [];
	for (let i = 0; i < list.length; i++) {
		const code = list.charCodeAt(i);
		if (code === CC_REVERSE_SOLIDUS) {
			i++;
		} else if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			for (i++; i < list.length && list.charCodeAt(i) !== code; i++) {
				if (list.charCodeAt(i) === CC_REVERSE_SOLIDUS) i++;
			}
		} else if (code === CC_SOLIDUS && list.charCodeAt(i + 1) === CC_ASTERISK) {
			const end = list.indexOf("*/", i + 2);
			i = end === -1 ? list.length : end + 1;
		} else if (
			code === CC_COLON &&
			(i === 0 || list.charCodeAt(i - 1) !== CC_COLON) &&
			list.startsWith("--", i + 1)
		) {
			let end = i + 3;
			while (end < list.length && /[\w\u0080-\uFFFF-]/.test(list[end])) end++;
			found.push({ name: list.slice(i + 1, end), start: i, end });
			i = end - 1;
		}
	}
	return found;
};

// A parsed CSS comment. `loc` is computed on demand - only magic-comment error
// warnings read it, so comment-heavy CSS skips the per-comment line/col work.
// Comments are kept in a flat per-parse `comments` side array (not AST nodes); `loc` is derived lazily via `rangeLoc` only where needed (magic-comment errors).
/** @typedef {{ value: string, range: Range }} Comment */

// Newlines (CSS Syntax 3 §3.3) - listed explicitly since there's no preprocessing stage.
// https://www.w3.org/TR/css-syntax-3/#whitespace
// Pure-mode markers: `cssmodules-pure-ignore` opts a single rule out of the purity check, `cssmodules-pure-no-check` (before the first rule) opts the whole file out.
const PURE_IGNORE_RE = /^\s*cssmodules-pure-ignore(?:\s|$)/;
const PURE_NO_CHECK_RE = /^\s*cssmodules-pure-no-check(?:\s|$)/;
const IMAGE_SET_FUNCTION = /^(?:-\w+-)?image-set$/i;
const OPTIONALLY_VENDOR_PREFIXED_KEYFRAMES_AT_RULE = /^@(?:-\w+-)?keyframes$/;
const VENDOR_PREFIX = /^-\w+-/;
const COMPOSES_PROPERTY = /^(?:composes|compose-with)$/i;
// Functional view-transition pseudo-elements whose `(<name> .class...)` argument names are scoped like `view-transition-name`/`-class` values.
const VIEW_TRANSITION_PART_PSEUDO =
	/^view-transition-(?:group|image-pair|old|new)$/i;
const IS_MODULES = /\.modules?\.[^.]+$/i;

// Which formats get a preload hint is webpack's call; what each one *is* comes
// from `mime-db`, not a second copy of the mapping.
const FONT_EXTENSIONS = new Set(["woff2", "woff", "ttf", "otf", "eot"]);

// mime-db is heavy - only load it once a font src actually needs a `type`.
/**
 * The ranges the module's dependencies already rewrite, by where they start:
 * read once, as an escape the caller adds covers no later occurrence.
 * @param {CssModule} module the module
 * @param {{ range?: Range }[]} entries the CSS export entries
 * @returns {Range[]} the ranges
 */
const rewrittenRanges = (module, entries) => {
	/** @type {Range[]} */
	const ranges = [];
	/**
	 * @param {{ range?: Range }} item item with an optional range
	 */
	const add = (item) => {
		if (item.range !== undefined) ranges.push(item.range);
	};
	for (const dep of module.dependencies) {
		add(/** @type {{ range?: Range }} */ (dep));
	}
	if (module.presentationalDependencies !== undefined) {
		for (const dep of module.presentationalDependencies) {
			add(/** @type {{ range?: Range }} */ (dep));
		}
	}
	for (const entry of entries) add(entry);
	return ranges.sort((x, y) => x[0] - y[0]);
};

// An encoding label, as `@charset` names one
const CHARSET_LABEL_REGEXP = /^[\w.:+-]+$/;

const getMimeTypes = memoize(() => require("../util/mimeTypes"));

/**
 * @param {string} request font url (may carry a query/hash)
 * @returns {string | undefined} preload `type` for a known font extension
 */
const fontMimeType = (request) => {
	// Off the path only: `font?fallback=.woff2` names no font.
	const resourcePath = parseResource(request).path;
	const extension = path.extname(resourcePath).slice(1).toLowerCase();
	if (!FONT_EXTENSIONS.has(extension)) return undefined;
	return getMimeTypes().lookup(resourcePath);
};

// WHY: skip options for a non-CSS-Modules parse. The selector prelude is never
// walked without modules, and the value and function-arg leaves reach nothing -
// the `Ident` visitor no-ops, the `Declaration` visitor returns early, and there
// is no ICSS. `url`, functions, strings, blocks and commas are kept, carrying
// the `url()` rewrites and image-set fences, and at-rule preludes too, since
// `@media` and `@import` are read. A CSS-Modules parse skips nothing: selectors
// are walked, and ICSS `:export { k: v }` captures each value's byte range from
// its first and last node.
const SKIP_NON_MODULES = {
	types: buildSkipSet([
		NodeType.Number,
		NodeType.Dimension,
		NodeType.Percentage,
		NodeType.Ident,
		NodeType.Hash,
		NodeType.Colon,
		NodeType.Delim,
		// Nothing reads value/arg whitespace either - consumers use
		// `nextNonWhitespace` / type checks that tolerate its absence.
		NodeType.Whitespace
	]),
	selectorPrelude: true
};
// Like SKIP_NON_MODULES but keeps selector preludes and the `Colon` / `Ident`
// tokens inside function-arg lists, so `@custom-selector` `:--name` references
// (including nested ones like `:is(:--name)`) survive a non-modules parse.
const SKIP_NON_MODULES_KEEP_SELECTORS = {
	types: buildSkipSet([
		NodeType.Number,
		NodeType.Dimension,
		NodeType.Percentage,
		NodeType.Hash,
		NodeType.Delim,
		NodeType.Whitespace
	]),
	selectorPrelude: false
};
const CSS_COMMENT = /\/\*((?!\*\/)[\s\S]*?)\*\//g;
// `@value` recognizers (postcss-modules-values shape): the import form `<names> from <source>`, and the `<importName> as <localName>` alias inside it.
const VALUE_IMPORT_FORM = /from(\/\*|\s)(?:[\s\S]+)$/i;
// Only a run's first space starts a match, so a long run is not retried per space.
const VALUE_AS_ALIAS = /(?<!\s)\s+as\s+/;
// `@value name value`: end of the name run (first non-space followed by space).
const VALUE_NAME_BOUNDARY = /\S\s/;
const ONLY_WHITESPACE = /^\s+$/;
/**
 * Reads a whole `@value` that is one `url()`, in one pass, as the CSS tokenizer would.
 * @param {string} value the trimmed value
 * @returns {{ quoted: boolean, content: string } | null} the URL, or null when the value is not exactly one valid url()
 */
const readValueUrl = (value) => {
	const last = value.length - 1;
	if (
		last < 4 ||
		value.charCodeAt(last) !== 0x29 /* ) */ ||
		value.slice(0, 4).toLowerCase() !== "url("
	) {
		return null;
	}
	let i = 4;
	while (i < last && isAsciiWhitespace(value.charCodeAt(i))) i++;
	let end = last;
	while (end > i && isAsciiWhitespace(value.charCodeAt(end - 1))) {
		// The whitespace is escaped, and part of the url, after an odd run of backslashes.
		let backslash = end - 2;
		while (backslash >= i && value.charCodeAt(backslash) === 0x5c /* \ */) {
			backslash--;
		}
		if ((end - 2 - backslash) % 2 !== 0) break;
		end--;
	}
	const quote = value.charCodeAt(i);
	if (quote === 0x22 /* " */ || quote === 0x27 /* ' */) {
		let j = i + 1;
		while (j < end && value.charCodeAt(j) !== quote) {
			j += value.charCodeAt(j) === 0x5c /* \ */ ? 2 : 1;
		}
		return j === end - 1
			? { quoted: true, content: value.slice(i + 1, j) }
			: null;
	}
	for (let j = i; j < end; j++) {
		const code = value.charCodeAt(j);
		if (code === 0x5c /* \ */) {
			const next = value.charCodeAt(j + 1);
			// A backslash before a newline, or at the end, makes the url bad.
			if (j + 1 >= end || next === 0x0a || next === 0x0d || next === 0x0c) {
				return null;
			}
			j++;
			// A hex escape takes up to six digits and one whitespace after them.
			if (isHexDigit(next)) {
				let digits = 1;
				while (
					digits < 6 &&
					j + 1 < end &&
					isHexDigit(value.charCodeAt(j + 1))
				) {
					j++;
					digits++;
				}
				if (j + 1 < end && isAsciiWhitespace(value.charCodeAt(j + 1))) j++;
			}
		} else if (
			code === 0x22 /* " */ ||
			code === 0x27 /* ' */ ||
			code === 0x28 /* ( */ ||
			code === 0x29 /* ) */ ||
			isAsciiWhitespace(code)
		) {
			return null;
		}
	}
	return { quoted: false, content: value.slice(i, end) };
};
const URL_TAIL_WHITESPACE = /^[\t\n\f\r ]*$/;
// Relative request prefix (`./` or `../`) - `isSelfReferenceRequest` per `from`.
const RELATIVE_REQUEST = /^\.{1,2}\//;

/**
 * Range-keyed index over a known-properties table: ASCII-case-folded 31-hash
 * of the name bytes -> canonical key(s). Lets the Declaration visitor answer
 * "is this a known property" (and get the canonical lowercase name) without
 * slicing the property name out of the source per declaration.
 * @type {WeakMap<Map<string, Map<string, number>>, Map<number, string | string[]>>}
 */
const KNOWN_PROPERTY_INDEX_CACHE = new WeakMap();

/**
 * Gets (or builds) the hash index for a known-properties table.
 * @param {Map<string, Map<string, number>>} knownProperties known properties table
 * @returns {Map<number, string | string[]>} hash -> canonical name(s)
 */
const getKnownPropertyIndex = (knownProperties) => {
	let index = KNOWN_PROPERTY_INDEX_CACHE.get(knownProperties);
	if (index === undefined) {
		index = new Map();
		for (const name of knownProperties.keys()) {
			let h = name.length;
			for (let i = 0; i < name.length; i++) {
				h = ((h << 5) - h + name.charCodeAt(i)) | 0;
			}
			const hit = index.get(h);
			if (hit === undefined) index.set(h, name);
			else if (typeof hit === "string") index.set(h, [hit, name]);
			else hit.push(name);
		}
		KNOWN_PROPERTY_INDEX_CACHE.set(knownProperties, index);
	}
	return index;
};

/**
 * Canonical known-property name for a source range (ASCII case-insensitive), without slicing.
 * @param {Map<number, string | string[]>} index hash index from `getKnownPropertyIndex`
 * @param {string} input source
 * @param {number} start name start
 * @param {number} end name end (exclusive)
 * @returns {string | undefined} canonical lowercase name, or undefined when unknown
 */
const knownPropertyForRange = (index, input, start, end) => {
	let h = end - start;
	for (let i = start; i < end; i++) {
		let c = input.charCodeAt(i);
		// The table holds no raw-byte spelling, so re-read the unescaped one.
		// Each pass shortens the name, so an escaped `\` cannot recurse forever.
		if (c === CC_REVERSE_SOLIDUS) {
			const name = unescapeIdentifier(input.slice(start, end));
			return knownPropertyForRange(index, name, 0, name.length);
		}
		if (c >= 65 && c <= 90) c |= 0x20;
		h = ((h << 5) - h + c) | 0;
	}
	const hit = index.get(h);
	if (hit === undefined) return undefined;
	if (typeof hit === "string") {
		return rangeAsciiCaseInsensitiveMatch(input, start, end, hit)
			? hit
			: undefined;
	}
	for (let i = 0; i < hit.length; i++) {
		if (rangeAsciiCaseInsensitiveMatch(input, start, end, hit[i])) {
			return hit[i];
		}
	}
	return undefined;
};

/**
 * Comma-separated index of the counter-name argument in a counter-reading function, or `-1` when the name isn't one. The name is matched over the raw byte range like the other function-name probes; only an escaped name (rare) pays the unescaped slice.
 * @param {string} input source
 * @param {number} start name start offset
 * @param {number} end name end offset
 * @param {string=} escapedName unescaped name, when the raw range carries an escape
 * @returns {number} argument index of the counter name, or `-1`
 */
const counterFunctionNameIndex = (input, start, end, escapedName) => {
	// The `target-counter(url, name, style?)` cross-reference forms (Generated Content for Paged Media) name the counter second; print engines read them.
	if (escapedName !== undefined) {
		if (
			asciiCaseInsensitiveMatch(escapedName, "counter") ||
			asciiCaseInsensitiveMatch(escapedName, "counters")
		) {
			return 0;
		}
		if (
			asciiCaseInsensitiveMatch(escapedName, "target-counter") ||
			asciiCaseInsensitiveMatch(escapedName, "target-counters")
		) {
			return 1;
		}
		return -1;
	}
	switch (end - start) {
		case 7:
			return rangeAsciiCaseInsensitiveMatch(input, start, end, "counter")
				? 0
				: -1;
		case 8:
			return rangeAsciiCaseInsensitiveMatch(input, start, end, "counters")
				? 0
				: -1;
		case 14:
			return rangeAsciiCaseInsensitiveMatch(input, start, end, "target-counter")
				? 1
				: -1;
		case 15:
			return rangeAsciiCaseInsensitiveMatch(
				input,
				start,
				end,
				"target-counters"
			)
				? 1
				: -1;
		default:
			return -1;
	}
};

/**
 * Gets the known-properties table for the enabled scoping options: the
 * properties a `css/module` reads a scoped name out of, each with the keywords
 * of its own grammar (see `tooling/generate-css-data.js`).
 * @param {{ animation?: boolean, container?: boolean, customIdents?: boolean, grid?: boolean }=} options options
 * @returns {Map<string, Map<string, number>>} list of known properties
 */
const buildKnownProperties = (options = {}) => {
	/** @type {Map<string, Map<string, number>>} */
	const knownProperties = new Map();
	for (const [property, option] of CSS_MODULES_KEYWORD_OPTIONS) {
		if (
			options[
				/** @type {"animation" | "container" | "customIdents" | "grid"} */
				(option)
			]
		) {
			knownProperties.set(
				property,
				/** @type {Map<string, number>} */
				(getCssModulesKeywords().get(property))
			);
		}
	}
	return knownProperties;
};

/** @type {Mutable<Map<number, Map<string, Map<string, number>>>>} */
const KNOWN_PROPERTIES_CACHE = new Map();

/**
 * Memoized {@link buildKnownProperties}: the table depends only on the four
 * boolean options (<= 16 combinations) and is read-only, while the same parser is
 * reused across modules - so build each combination once and share it instead
 * of rebuilding the Map per parsed module.
 * @param {{ animation?: boolean, container?: boolean, customIdents?: boolean, grid?: boolean }=} options options
 * @returns {Map<string, Map<string, number>>} known properties table
 */
const getKnownProperties = (options = {}) => {
	const key =
		(options.animation ? 1 : 0) |
		(options.container ? 2 : 0) |
		(options.customIdents ? 4 : 0) |
		(options.grid ? 8 : 0);
	/** @type {MutablyBorrowed<Map<string, Map<string, number>> | undefined>} */
	let table = KNOWN_PROPERTIES_CACHE.get(key);
	if (table === undefined) {
		table = buildKnownProperties(options);
		KNOWN_PROPERTIES_CACHE.set(key, table);
	}
	return table;
};

// Byte-level source-cursor scans for computing replacement / strip ranges on raw source after parsing.

/**
 * Skip trailing whitespace + at most one newline (CRLF-aware).
 * @param {string} input source
 * @param {number} pos position
 * @returns {number} position past whitespace + one newline
 */
const skipWhiteLine = (input, pos) => {
	for (;;) {
		const cc = input.charCodeAt(pos);
		if (cc === CC_SPACE || cc === CC_TAB) {
			pos++;
			continue;
		}
		if (
			cc === CC_LINE_FEED ||
			cc === CC_CARRIAGE_RETURN ||
			cc === CC_FORM_FEED
		) {
			pos++;
		}
		// Treat CRLF as one newline: a CR followed by LF advances past the LF.
		if (cc === CC_CARRIAGE_RETURN && input.charCodeAt(pos) === CC_LINE_FEED) {
			pos++;
		}
		break;
	}
	return pos;
};

/**
 * Whether the ident byte-range is a `@container` prelude keyword (`none`/`and`/`or`/`not`, lowercase only) - byte comparison avoids slicing a transient string per prelude ident.
 * @param {string} input source
 * @param {number} start start offset
 * @param {number} end end offset
 * @returns {boolean} true for a container keyword
 */
const isContainerKeyword = (input, start, end) => {
	switch (end - start) {
		case 2:
			return input.startsWith("or", start);
		case 3:
			return input.startsWith("and", start) || input.startsWith("not", start);
		case 4:
			return input.startsWith("none", start);
		default:
			return false;
	}
};

/**
 * Whether the byte range contains a CSS escape (`\`) - function names are short, so this scan replaces a per-name slice.
 * @param {string} input source
 * @param {number} start start offset
 * @param {number} end end offset (exclusive)
 * @returns {boolean} true when the range contains a backslash
 */
const rangeHasEscape = (input, start, end) => {
	for (let i = start; i < end; i++) {
		if (input.charCodeAt(i) === CC_REVERSE_SOLIDUS) return true;
	}
	return false;
};

/**
 * Whether a raw ident range names a custom property - `\2d\2d x` is `--x` too,
 * so a name opening with a dash or a backslash pays the unescape.
 * @param {string} input source
 * @param {number} start ident start offset
 * @param {number} end ident end offset (exclusive)
 * @returns {boolean} true when the ident names a custom property
 */
const rangeIsDashedIdentifier = (input, start, end) => {
	// `--x` is the shortest spelling; an escaped one is longer still.
	if (end - start < 3) return false;
	const first = input.charCodeAt(start);
	if (first === CC_HYPHEN_MINUS) {
		if (input.charCodeAt(start + 1) === CC_HYPHEN_MINUS) return true;
		if (input.charCodeAt(start + 1) !== CC_REVERSE_SOLIDUS) return false;
	} else if (first !== CC_REVERSE_SOLIDUS) {
		return false;
	}
	return isDashedIdentifier(unescapeIdentifier(input.slice(start, end)));
};

/**
 * The named cell tokens of a `grid-template-areas` string, in source offsets.
 * A whitespace closing a hex escape does not separate; a `.` run names nothing.
 * @param {string} input source
 * @param {number} start content start offset (inside the quote)
 * @param {number} end content end offset (exclusive)
 * @returns {[number, number][]} one `[start, end]` per named cell
 */
const gridAreaNames = (input, start, end) => {
	/** @type {Mutable<[number, number][]>} */
	const names = [];
	let i = start;
	while (i < end) {
		while (i < end && isAsciiWhitespace(input.charCodeAt(i))) i++;
		if (i >= end) break;
		const nameStart = i;
		let nullCell = true;
		while (i < end) {
			const cc = input.charCodeAt(i);
			if (isAsciiWhitespace(cc)) break;
			if (cc === CC_REVERSE_SOLIDUS) {
				i = Math.min(skipEscape(input, i), end);
				nullCell = false;
				continue;
			}
			if (cc !== CC_FULL_STOP) nullCell = false;
			i++;
		}
		if (!nullCell) names.push([nameStart, i]);
	}
	return names;
};

/**
 * @param {string} input source
 * @param {number} pos position
 * @returns {number} position of the next `{`, or EOF if none
 */
const findLeftCurly = (input, pos) => {
	while (pos < input.length) {
		if (input.charCodeAt(pos) === CC_LEFT_CURLY) return pos;
		pos++;
	}
	return pos;
};

/**
 * Defines the css parser own options type used by this module.
 * @typedef {object} CssParserOwnOptions
 * @property {("pure" | "global" | "local" | "auto")=} defaultMode default mode
 * @property {boolean=} selectorNames keep which names a CSS module declares as something other than a class or an id (a `@keyframes`, a `@counter-style`), which an HTML page's `class` and `id` never name (set when `experiments.html` is on)
 */

/** @typedef {CssAutoOrModuleParserOptions & CssParserOwnOptions} CssParserOptions */

/**
 * Pure-mode at-rules whose prelude is selector-checked, so their body is opaque to the enclosing rule's declaration accounting.
 * @param {string} name at-rule name including the leading `@`, lower-cased
 * @returns {boolean} true for `@keyframes` / `@counter-style` / `@container` / `@scope`
 */
const isPureBodyAtRule = (name) =>
	OPTIONALLY_VENDOR_PREFIXED_KEYFRAMES_AT_RULE.test(name) ||
	name === "@counter-style" ||
	name === "@container" ||
	name === "@scope";

/**
 * A rule's or function's name as written, escapes kept.
 * @param {AstNode} n at-rule, declaration or function
 * @returns {string} the raw name
 */
const rawNameOf = (n) =>
	A.source(A.startOf(Part.name, n), A.endOf(Part.name, n));

/**
 * @param {AstNode} n an ident, string or hash
 * @returns {string} its value, escapes resolved
 */
const stringValue = (n) => /** @type {string} */ (A.value(n));

/**
 * Scan a rule body once: does it hold a direct declaration counted against the enclosing rule (a declaration, or one in a transparent conditional-group at-rule like `@media`/`@supports`/...) and does it hold a nested block (qualified rule or any block-bearing at-rule)?
 * @param {AstNode} rule rule with a block
 * @returns {{ hasDirectDecl: boolean, hasNestedBlock: boolean }} scan result
 */
const scanRuleBody = (rule) => {
	let hasDirectDecl = A.fieldCount(Field.declarations, rule) > 0;
	let hasNestedBlock = false;
	for (let i = 0, count = A.fieldCount(Field.rules, rule); i < count; i++) {
		const child = A.field(i, Field.rules, rule);
		const t = A.type(child);
		if (t === NodeType.QualifiedRule) {
			hasNestedBlock = true;
		} else if (t === NodeType.AtRule) {
			if (A.startOf(Part.block, child) === -1) continue;
			hasNestedBlock = true;
			if (
				!hasDirectDecl &&
				!isPureBodyAtRule(`@${toLowerCaseIfNeeded(rawNameOf(child))}`) &&
				scanRuleBody(child).hasDirectDecl
			) {
				hasDirectDecl = true;
			}
		}
	}
	return { hasDirectDecl, hasNestedBlock };
};

const CSS_WHITESPACE = /[ \t\n\f\r]/;
/**
 * Splits `@value names from source` at its `from` keyword: one delimited by CSS
 * whitespace (` \t\n\f\r`, not JS `\s`, which also matches U+00A0 valid in a
 * name), outside strings and parentheses, and followed by one string or word.
 * A `from` inside a value (`"a from b"`, `format(x from y)`) is not it.
 * @param {string} str the params, comments removed
 * @returns {[string, string] | undefined} the names and the source
 */
const splitValueImport = (str) => {
	let depth = 0;
	/** @type {string | undefined} */
	let quote;
	let fromIndex = -1;
	for (let i = 0; i < str.length; i++) {
		const char = str[i];
		if (quote !== undefined) {
			if (char === "\\") i++;
			else if (char === quote) quote = undefined;
		} else if (char === '"' || char === "'") {
			quote = char;
		} else if (char === "(") {
			depth++;
		} else if (char === ")") {
			depth--;
		} else if (
			depth === 0 &&
			fromIndex === -1 &&
			(char === "f" || char === "F") &&
			str.slice(i, i + 4).toLowerCase() === "from" &&
			i > 0 &&
			CSS_WHITESPACE.test(str[i - 1]) &&
			CSS_WHITESPACE.test(str[i + 4] || "")
		) {
			fromIndex = i;
		}
	}
	if (fromIndex === -1) return;
	const names = str.slice(0, fromIndex).trim();
	const source = str.slice(fromIndex + 4).trim();
	// one string, or one word without whitespace or parentheses
	if (names.length === 0 || !/^(?:"[^"]*"|'[^']*'|[^\s"'()]+)$/.test(source)) {
		return;
	}
	return [names, source];
};

/**
 * The `:` that ends an `@value` name, outside strings, comments and parentheses.
 * @param {string} str value at-rule params
 * @returns {number} its offset, or -1
 */
const valueNameColon = (str) => {
	let depth = 0;
	for (let i = 0; i < str.length; i++) {
		const code = str.charCodeAt(i);
		if (code === CC_REVERSE_SOLIDUS) {
			i++;
		} else if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			for (i++; i < str.length && str.charCodeAt(i) !== code; i++) {
				if (str.charCodeAt(i) === CC_REVERSE_SOLIDUS) i++;
			}
		} else if (code === CC_SOLIDUS && str.charCodeAt(i + 1) === CC_ASTERISK) {
			const end = str.indexOf("*/", i + 2);
			if (end === -1) return -1;
			i = end + 1;
		} else if (code === CC_LEFT_PARENTHESIS) {
			depth++;
		} else if (code === CC_RIGHT_PARENTHESIS) {
			if (depth > 0) depth--;
		} else if (code === CC_COLON && depth === 0) {
			return i;
		}
	}
	return -1;
};

/**
 * Parses value at rule params.
 * @param {string} str value at-rule params
 * @returns {ValueAtRuleImport | ValueAtRuleValue} parsed result
 */
const parseValueAtRuleParams = (str) => {
	const fromMatch = VALUE_IMPORT_FORM.test(str)
		? splitValueImport(str.replace(CSS_COMMENT, " ").trim().replace(/;$/, ""))
		: undefined;
	if (fromMatch !== undefined) {
		const path = fromMatch[1].replace(/['"]/g, "");
		let content = fromMatch[0];

		if (content.startsWith("(") && content.endsWith(")")) {
			content = content.slice(1, -1);
		}

		return {
			from: path,
			items: content.split(",").map((item) => {
				item = item.trim();

				if (item.includes(":")) {
					const [local, remote] = item.split(":", 2);

					return { localName: local.trim(), importName: remote.trim() };
				}

				const asParts = item.split(VALUE_AS_ALIAS);

				if (asParts.length === 2) {
					return {
						localName: asParts[1].trim(),
						importName: asParts[0].trim()
					};
				}

				return { localName: item, importName: item };
			})
		};
	}

	/** @type {string} */
	let localName;
	/** @type {string} */
	let value;

	const idx = valueNameColon(str);

	if (idx !== -1) {
		localName = str.slice(0, idx).replace(CSS_COMMENT, "").trim();
		value = str.slice(idx + 1);
	} else {
		const mask = str.replace(CSS_COMMENT, (m) => " ".repeat(m.length));
		const idx = mask.search(VALUE_NAME_BOUNDARY) + 1;

		localName = str.slice(0, idx).replace(CSS_COMMENT, "").trim();
		value = str.slice(idx + (str[idx] === " " ? 1 : 0));
	}

	if (
		value.length > 0 &&
		!ONLY_WHITESPACE.test(value.replace(CSS_COMMENT, ""))
	) {
		value = value.trim();
	}

	return { localName, value };
};

/**
 * Index of the next non-whitespace child at or after `from`, or `nodes.length`.
 * @param {AstNode[]} nodes node list
 * @param {number} from start index (inclusive)
 * @returns {number} index of the next non-whitespace node
 */
const nextNonWhitespace = (nodes, from) => {
	let i = from;
	while (i < nodes.length && A.type(nodes[i]) === NodeType.Whitespace) i++;
	return i;
};

/** @typedef {{ urlNode: (AstNode | undefined), layerNode: (AstNode | undefined), supportsNode: (FunctionNode | undefined) }} ImportPrelude */

/**
 * Scan an `@import` prelude in spec order - URL -> `layer` / `layer(...)`? -> `supports(...)`? - stopping at the first media-query token (the caller slices the media query out separately).
 * @param {AstNode[]} prelude the at-rule prelude nodes
 * @returns {ImportPrelude} the recognized prefix parts (any may be undefined)
 */
const parseImportPrelude = (prelude) => {
	/** @type {AstNode | undefined} */
	let urlNode;
	/** @type {AstNode | undefined} */
	let layerNode;
	/** @type {FunctionNode | undefined} */
	let supportsNode;

	for (const cv of prelude) {
		const t = A.type(cv);
		if (t === NodeType.Whitespace) continue;

		if (!urlNode) {
			if (t === NodeType.Url || t === NodeType.String) {
				urlNode = cv;
				continue;
			}
			if (
				t === NodeType.Function &&
				asciiCaseInsensitiveMatch(A.name(cv), "url")
			) {
				urlNode = cv;
				continue;
			}
			if (t === NodeType.Ident) {
				// CSS Modules: bare ident is a `@value` reference.
				urlNode = cv;
				continue;
			}
			break;
		}

		if (!layerNode && !supportsNode) {
			if (t === NodeType.Ident) {
				if (asciiCaseInsensitiveMatch(stringValue(cv), "layer")) {
					layerNode = cv;
					continue;
				}
			} else if (
				t === NodeType.Function &&
				asciiCaseInsensitiveMatch(A.name(cv), "layer")
			) {
				layerNode = cv;
				continue;
			}
		}

		if (
			!supportsNode &&
			t === NodeType.Function &&
			asciiCaseInsensitiveMatch(A.name(cv), "supports")
		) {
			supportsNode = cv;
			continue;
		}

		// First media-query token - stop scanning for the prefix.
		break;
	}

	return { urlNode, layerNode, supportsNode };
};

/**
 * Recognize the request of an ICSS `:import("path")` prelude - the `import(...)` function's args, or the spaced `:import (...)` simple block. Pure - the caller emits the "expected string" warning from `errorPos`.
 * @param {AstNode} second the `import(...)` function / first prelude node after the `:`
 * @param {QualifiedRule} rule the `:import` rule
 * @param {string} source full CSS source, for the path slice
 * @returns {{ request: string } | { errorPos: number }} the unquoted request, or the position for the parse warning
 */
const parseIcssImportRequest = (second, rule, source) => {
	/** @type {AstNode[] | undefined} */
	let args;
	if (A.type(second) === NodeType.Function) {
		args = A.children(second);
	} else {
		for (const p of A.children(rule)) {
			if (A.type(p) === NodeType.SimpleBlock && A.value(p) === "(") {
				args = A.children(p);
				break;
			}
		}
	}
	// The first non-whitespace value inside `(...)` must be a string.
	const innerStrToken =
		args && args.find((v) => A.type(v) !== NodeType.Whitespace);
	if (!innerStrToken || A.type(innerStrToken) !== NodeType.String) {
		const errorPos =
			A.type(second) === NodeType.Function
				? A.endOf(Part.name, second) + 1
				: A.end(second);
		return { errorPos };
	}
	return {
		request: source.slice(A.start(innerStrToken) + 1, A.end(innerStrToken) - 1)
	};
};

/**
 * @extends {Parser<CssNormalModule>}
 */
class CssParser extends Parser {
	/**
	 * Creates an instance of CssParser.
	 * @param {CssParserOptions=} options options
	 */
	constructor(options = {}) {
		super();
		this.defaultMode =
			typeof options.defaultMode !== "undefined" ? options.defaultMode : "pure";
		/** @type {boolean} */
		this.selectorNames = options.selectorNames === true;
		this.options = {
			as: "stylesheet",
			url: true,
			import: true,
			namedExports: true,
			animation: true,
			container: true,
			customIdents: true,
			customMedia: true,
			customSelectors: true,
			dashedIdents: true,
			function: true,
			grid: true,
			...options
		};
		this.magicCommentContext = createMagicCommentContext();
	}

	/**
	 * Reports a parse error of the stylesheet as a module error where end of input
	 * cut a token or rule short, and as a module warning otherwise.
	 * @param {ParserState} state parser state
	 * @param {string} code the parse error's code
	 * @param {LocConverter} locConverter location converter
	 * @param {number} start start offset
	 * @param {number} end end offset
	 * @param {boolean} fatal whether end of input cut a token or rule short
	 */
	_emitParseError(state, code, locConverter, start, end, fatal) {
		const { line: sl, column: sc } = locConverter.get(start);
		const { line: el, column: ec } = locConverter.get(end);
		const loc = {
			start: { line: sl, column: sc },
			end: { line: el, column: ec }
		};
		if (fatal) {
			state.current.addError(
				new (getModuleDependencyError())(
					state.module,
					new (getCssParseError())(code),
					loc
				)
			);
		} else {
			state.current.addWarning(
				new (getModuleDependencyWarning())(
					state.module,
					new (getCssParseWarning())(code),
					loc
				)
			);
		}
	}

	/**
	 * Processes the provided state.
	 * @param {ParserState} state parser state
	 * @param {WarningClass} Warning the class of the warning
	 * @param {string} message warning message
	 * @param {LocConverter} locConverter location converter
	 * @param {number} start start offset
	 * @param {number} end end offset
	 */
	_emitWarning(state, Warning, message, locConverter, start, end) {
		const { line: sl, column: sc } = locConverter.get(start);
		const { line: el, column: ec } = locConverter.get(end);

		/** @type {DependencyLocation} */
		const loc = {
			start: { line: sl, column: sc },
			end: { line: el, column: ec }
		};
		state.current.addWarning(
			new (getModuleDependencyWarning())(
				state.module,
				new Warning(message, loc),
				loc
			)
		);
	}

	/**
	 * Emits a build error for the provided range.
	 * @param {ParserState} state parser state
	 * @param {string} message error message
	 * @param {LocConverter} locConverter location converter
	 * @param {number} start start offset
	 * @param {number} end end offset
	 */
	_emitError(state, message, locConverter, start, end) {
		const { line: sl, column: sc } = locConverter.get(start);
		const { line: el, column: ec } = locConverter.get(end);

		const err = new (getCssImpureSelectorError())(message);
		err.module = state.module;
		err.loc = {
			start: { line: sl, column: sc },
			end: { line: el, column: ec }
		};
		state.module.addError(err);
	}

	/**
	 * Arbitrate cross-kind CSS-Modules export collisions collected during
	 * parsing. A class always wins the shared JS export key over the
	 * CSS-only kinds (`@keyframes`, `@counter-style`, `@container`, custom
	 * property, grid identifier) - matching css-loader / lightning css /
	 * postcss-modules; the loser's `EXPORT_MODE` is demoted to `NONE` so
	 * the CSS-side rewrite is preserved but the entry no longer contributes
	 * to `styles.<name>`. Other pairs (`class` <-> `id`,
	 * `class` <-> `:export`, `class` <-> `@value`, kind-vs-kind without a
	 * class present, ...) surface as a warning so the user resolves the name
	 * themselves. Same-kind redeclarations are silent.
	 * @param {ParserState} state parser state
	 * @param {Map<string, { kind: string, entries: number[] }[]>} declaredExports collected declarations grouped by (name, kind)
	 * @param {CssExportEntry[]} cssExportEntries all export entries - losers are demoted in place
	 * @returns {void}
	 */
	_resolveAmbiguousExports(state, declaredExports, cssExportEntries) {
		const NONE = CssIcssExportDependency.EXPORT_MODE.NONE;
		for (const [name, decls] of declaredExports) {
			if (decls.length <= 1) continue;
			// Prefer `class` as the winner (matches css-loader / lightning css / postcss-modules); otherwise the first-declared kind wins de facto.
			let winner;
			for (const d of decls) {
				if (d.kind === "class") {
					winner = d;
					break;
				}
			}
			const reference = winner !== undefined ? winner : decls[0];
			for (const loser of decls) {
				if (loser === reference) continue;
				const anchor = cssExportEntries[loser.entries[0]];
				const first = cssExportEntries[reference.entries[0]];
				const at = `${first.locStartLine}:${first.locStartColumn}`;
				const shadowed =
					winner !== undefined &&
					(loser.kind === "custom property" ||
						loser.kind === "@keyframes" ||
						loser.kind === "@counter-style" ||
						loser.kind === "@container" ||
						loser.kind === "grid identifier");
				if (shadowed) {
					for (const idx of loser.entries) {
						cssExportEntries[idx].exportMode = NONE;
					}
				}
				// Any other collision warns without changing behavior.
				state.current.addWarning(
					new (getModuleDependencyWarning())(
						state.module,
						new (getCssExportConflictWarning())(
							name,
							reference.kind,
							at,
							loser.kind,
							shadowed
						),
						{
							start: {
								line: anchor.locStartLine,
								column: anchor.locStartColumn
							},
							end: {
								line: anchor.locEndLine,
								column: anchor.locEndColumn
							}
						}
					)
				);
			}
		}
	}

	/**
	 * Whether this parser reads its source as text.
	 * @returns {boolean} true, the source is read as text
	 */
	readsText() {
		return true;
	}

	/**
	 * Parses the provided source and updates the parser state.
	 * @param {string | Buffer | PreparsedAst} source the source to parse
	 * @param {ParserState<CssNormalModule>} state the parser state
	 * @returns {ParserState<CssNormalModule>} the parser state
	 */
	parse(source, state) {
		if (Buffer.isBuffer(source)) {
			source = source.toString("utf8");
		} else if (typeof source === "object") {
			throw new Error("webpackAst is unexpected for the CssParser");
		}
		// No BOM is stripped here: `processResult` already took the one a file
		// starts with, and the ranges must index the source the generator edits.

		// Per-parse comment side-array - kept local (like HtmlParser) so nothing is retained on the reused parser instance between modules.
		/** @type {Comment[]} */
		const comments = [];

		const urlHints = this.options.urlHints;
		const fontPreload = this.options.fontPreload;
		/**
		 * Apply `parser.css.urlHints` defaults + `webpackPrefetch` /
		 * `webpackPreload` / `webpackFetchPriority` / `webpackAs` /
		 * `webpackType` / `webpackMedia` magic-comment overrides to a fresh
		 * `CssUrlDependency`. Magic comments win over the project-wide default.
		 * @param {CssUrlDependency} dep dep
		 * @param {string} request asset request
		 * @param {MagicCommentOptions | null | undefined} options parsed comment options
		 * @param {DependencyLocation} loc location for warnings
		 * @returns {void}
		 */
		const applyResourceHintDefaults = (dep, request, options, loc) => {
			// `fontPreload` heuristic: seed `preload`/`as`/`type` for the first url
			// of each `@font-face` (the nearest enclosing at-rule) as the lowest
			// default, so `urlHints` rules and magic comments below still override.
			if (fontPreload && atRuleStateStack.length > 0) {
				const top = atRuleStateStack[atRuleStateStack.length - 1];
				if (top.name === "@font-face" && !top.fontPreloaded) {
					top.fontPreloaded = true;
					dep.preload = true;
					dep.asAttribute = "font";
					const type = fontMimeType(request);
					if (type) dep.typeAttribute = type;
				}
			}
			ResourceHintPlugin.applyResourceHints(
				dep,
				urlHints,
				request,
				options,
				state.module,
				loc
			);
		};

		const module = /** @type {Built<CssModule>} */ (state.module);
		/**
		 * The importing module's layer/supports/media chain, which a module it
		 * imports is wrapped in too.
		 * @returns {Inheritance | undefined} the chain
		 */
		const getInheritance = () => {
			/** @type {Inheritance | undefined} */
			let inheritance;
			if (module.cssLayer !== undefined || module.supports || module.media) {
				inheritance = [
					[
						module.cssLayer,
						module.supports,
						module.media,
						NormalModule.prototype.identifier.call(module)
					]
				];
			}
			if (module.inheritance) {
				if (!inheritance) inheritance = [];
				inheritance.push(...module.inheritance);
			}
			return inheritance;
		};
		/**
		 * Adds a `composes` / `@value` import, whose rules end up where the
		 * importing module's do: in its layer/supports/media, and in its own text.
		 * @param {CssIcssImportDependency} dep the dependency
		 * @param {boolean=} codeGeneration whether code generation needs it
		 */
		const addIcssImportDependency = (dep, codeGeneration) => {
			dep.inheritance = getInheritance();
			module.addDependency(dep);
			// `text` / `css-style-sheet` inline it at build time, as for `@import`
			if (
				module.exportType === "text" ||
				module.exportType === "css-style-sheet"
			) {
				dep.exportType = module.exportType;
				module.addCodeGenerationDependency(dep);
			} else if (codeGeneration) {
				module.addCodeGenerationDependency(dep);
			}
		};

		// Every CSS Modules export declaration is tracked here so `_resolveAmbiguousExports` can arbitrate cross-kind collisions in one pass at end-of-parse: a class silently wins over CSS-scoped kinds (`@keyframes`, `@counter-style`, `@container`, custom property, grid identifier) - matching css-loader / lightning css / postcss-modules - while other pairs (`class` <-> `id`, `class` <-> `:export`, `class` <-> `@value`, ...) surface as a warning so the user can resolve them.
		/** @typedef {{ kind: string, entries: number[] }} DeclarationOfKind */
		/** @type {Map<string, DeclarationOfKind[]>} */
		const declaredExports = new Map();

		/**
		 * Track the export entry just pushed as a declaration site, for later ambiguity resolution. Property-value references (`animation: foo`) are not declarations and skip this hook.
		 * @param {string} kind human-readable declaration kind
		 * @returns {void}
		 */
		const recordDeclaration = (kind) => {
			const index = cssExportEntries.length - 1;
			const { name } = cssExportEntries[index];
			let decls = declaredExports.get(name);
			if (decls === undefined) {
				decls = [];
				declaredExports.set(name, decls);
			}
			let d;
			for (const existing of decls) {
				if (existing.kind === kind) {
					d = existing;
					break;
				}
			}
			if (d === undefined) {
				d = { kind, entries: [] };
				decls.push(d);
			}
			d.entries.push(index);
		};

		// Start offsets of the idents an at-rule's own prelude handler already
		// replaced: two deps over one range concatenate rather than the later winning.
		/** @type {Set<number>} */
		const handledPreludeIdents = new Set();
		// Only a prelude is walked by both a handler and the value visitors, so
		// nothing outside one pays for the bookkeeping.
		let trackingPreludeIdents = false;

		// Start offsets of `@value`-named dashed idents a `var()` handler already
		// scoped; only those are walked twice, so plain dashed idents cost nothing.
		/** @type {Set<number>} */
		const handledDashedValueIdents = new Set();

		// All `:export`-style exports are collected into a single
		// `CssIcssExportDependency` per module (emitted at parse end) instead of one
		// `Dependency` per export - far fewer retained objects on CSS-heavy builds.
		/** @type {CssExportEntry[]} */
		const cssExportEntries = [];
		/**
		 * @param {number} sl start line
		 * @param {number} sc start column
		 * @param {number} el end line
		 * @param {number} ec end column
		 * @param {string} name export name
		 * @param {Value} value value or [localName, importName, request?]
		 * @param {Range=} range source range to replace, when present
		 * @param {boolean=} interpolate whether the value needs interpolation
		 * @param {ExportMode=} exportMode export mode
		 * @param {ExportType=} exportType export type
		 * @returns {void}
		 */
		const addCssExport = (
			sl,
			sc,
			el,
			ec,
			name,
			value,
			range,
			interpolate = false,
			exportMode = CssIcssExportDependency.EXPORT_MODE.REPLACE,
			exportType = CssIcssExportDependency.EXPORT_TYPE.NORMAL
		) => {
			if (trackingPreludeIdents && range) handledPreludeIdents.add(range[0]);
			// Flat location numbers - the nested loc objects were the parser's
			// hottest allocation (3 objects per exported name).
			cssExportEntries.push({
				name,
				value,
				range,
				interpolate,
				exportMode,
				exportType,
				references: undefined,
				locStartLine: sl,
				locStartColumn: sc,
				locEndLine: el,
				locEndColumn: ec,
				// Memoized later; set here so every entry shares one shape.
				_conventionNames: undefined,
				_valueConventionNames: undefined
			});
		};

		const parsedModuleResource = parseResource(
			/** @type {string} */ (module.getResource())
		);

		const mode =
			this.defaultMode === "auto" &&
			module.type === CSS_MODULE_TYPE_AUTO &&
			IS_MODULES.test(parsedModuleResource.path)
				? "local"
				: this.defaultMode;

		const isModules = mode === "global" || mode === "local";

		/** @type {Map<string, boolean>} */
		const selfReferenceCache = new Map();

		/**
		 * Whether a relative `from "<request>"` resolves back to the current module (matching query/fragment too).
		 * Memoized per parse - `composes ... from "./x.css"` repeats the same request many times per file.
		 * @param {string} request request string from `from "<request>"`
		 * @returns {boolean} true if request resolves to the current module
		 */
		const isSelfReferenceRequest = (request) => {
			const cached = selfReferenceCache.get(request);
			if (cached !== undefined) return cached;
			const result = isSelfReferenceRequestUncached(request);
			selfReferenceCache.set(request, result);
			return result;
		};

		/**
		 * Uncached `isSelfReferenceRequest`.
		 * @param {string} request request string from `from "<request>"`
		 * @returns {boolean} true if request resolves to the current module
		 */
		const isSelfReferenceRequestUncached = (request) => {
			if (!RELATIVE_REQUEST.test(request)) return false;
			if (!module.context) return false;
			const parsedRequest = parseResource(request);
			if (parsedRequest.query !== parsedModuleResource.query) return false;
			if (parsedRequest.fragment !== parsedModuleResource.fragment) {
				return false;
			}
			try {
				return (
					path.resolve(module.context, parsedRequest.path) ===
					parsedModuleResource.path
				);
			} catch (_err) {
				return false;
			}
		};

		const knownProperties = getKnownProperties({
			animation: this.options.animation,
			container: this.options.container,
			customIdents: this.options.customIdents,
			grid: this.options.grid
		});
		const knownPropertyIndex = getKnownPropertyIndex(knownProperties);

		module.buildMeta.isCssModule = isModules;
		if (module.exportType === "style") {
			module.buildMeta.needIdInConcatenation = true;
		}

		const locConverter = new LocConverter(source, "css");

		/**
		 * Source location of a byte range. `LocConverter#get` mutates and returns itself, so snapshot between the two calls.
		 * @param {number} start start offset
		 * @param {number} end end offset
		 * @returns {{ start: Position, end: Position }} the source location
		 */
		const rangeLoc = (start, end) => {
			const s = locConverter.get(start);
			const sl = s.line;
			const sc = s.column;
			const e = locConverter.get(end);
			return {
				start: { line: sl, column: sc },
				end: { line: e.line, column: e.column }
			};
		};

		/**
		 * Set a dependency's source location from a byte range.
		 * @param {ConstDependency | CssUrlDependency | CssImportDependency | CssIcssImportDependency | CssIcssSymbolDependency} dep dependency with `setLoc`
		 * @param {number} start start offset
		 * @param {number} end end offset
		 */
		const setDepLoc = (dep, start, end) => {
			const s = locConverter.get(start);
			const sl = s.line;
			const sc = s.column;
			const e = locConverter.get(end);
			dep.setLoc(sl, sc, e.line, e.column);
		};

		/**
		 * Apply the magic comments in `range`: warn on any compilation error, validate `webpackIgnore`, and return both the parsed options (for resource-hint / other magic-comment consumers) and whether the resource is ignored.
		 * @param {Range} range byte range to scan for magic comments
		 * @param {number} warnStart start offset of the loc for an invalid-`webpackIgnore` warning (computed lazily)
		 * @param {number} warnEnd end offset of that loc
		 * @returns {{ ignored: boolean, options: MagicCommentOptions | null }} parsed options and `webpackIgnore` flag
		 */
		const magicCommentsIn = (range, warnStart, warnEnd) => {
			/** @type {{ options: MagicCommentOptions | null, errors: (Error & { comment: Comment })[] | null }} */
			const { options, errors } = parseCommentOptionsInRange(
				/** @type {(Comment & { range: [number, number], value: string })[]} */ (
					comments
				),
				range,
				this.magicCommentContext
			);
			for (const e of errors || []) {
				state.module.addWarning(
					new (getCommentCompilationWarning())(
						`Compilation error while processing magic comment(-s): /*${e.comment.value}*/: ${e.message}`,
						rangeLoc(e.comment.range[0], e.comment.range[1])
					)
				);
			}
			let ignored = false;
			if (options && options.webpackIgnore !== undefined) {
				if (typeof options.webpackIgnore !== "boolean") {
					// Loc is computed lazily here - it's only needed for this rare
					// warning, not on every checked `url()` / `@import`.
					state.module.addWarning(
						new (getUnsupportedFeatureWarning())(
							`\`webpackIgnore\` expected a boolean, but received: ${String(
								options.webpackIgnore
							)}.`,
							rangeLoc(warnStart, warnEnd)
						)
					);
				} else {
					ignored = options.webpackIgnore;
				}
			}
			return { ignored, options };
		};
		/**
		 * Backwards-compatible boolean shortcut of {@link magicCommentsIn} for call sites that only need the ignore flag.
		 * @param {Range} range byte range to scan for magic comments
		 * @param {number} warnStart start offset of the loc for an invalid-`webpackIgnore` warning
		 * @param {number} warnEnd end offset of that loc
		 * @returns {boolean} true when `webpackIgnore: true`
		 */
		const webpackIgnored = (range, warnStart, warnEnd) =>
			magicCommentsIn(range, warnStart, warnEnd).ignored;

		// Closure-scope alias for `source` used by AST-walking helpers for substring extraction.
		const input = source;

		// `@custom-media` / `@custom-selector` are build-time only (no engine ships them), so they're resolved by file-local substitution. The `includes` gates keep files without them at zero overhead; definitions may follow their uses (names are stylesheet-global), so uses are collected during the walk and resolved after it.
		const mayHaveCustomMedia =
			this.options.customMedia && input.includes("@custom-media");
		const mayHaveCustomSelectors =
			this.options.customSelectors && input.includes("@custom-selector");
		/** @type {Map<string, CustomMediaDefinition> | undefined} */
		let customMediaDefs;
		/** @type {Map<string, CustomMediaValue> | undefined} */
		let customMediaValues;
		/** @type {{ queries: MediaNode[], start: number, end: number, uses: CustomMediaUse[] }[] | undefined} */
		let customMediaQueries;
		/** @type {Map<string, string> | undefined} */
		let customSelectorDefs;
		/** @type {Map<string, string | null> | undefined} */
		let customSelectorValues;
		/** @type {{ name: string, start: number, end: number }[] | undefined} */
		let customSelectorUses;
		/** @type {Map<string, [number, number]> | undefined} */
		let customDefinitionRanges;
		let customExpansionLeft = CUSTOM_EXPANSION_LIMIT;
		let customExpansionWarned = false;

		/**
		 * Whether `length` more characters of written-out custom media / selectors
		 * fit in the module's limit; warns once, at the definition, when not.
		 * @param {number} length the text about to be written
		 * @param {string} key `--name` for a custom media, `:--name` for a selector
		 * @returns {boolean} whether it fits
		 */
		const fitsCustomExpansion = (length, key) => {
			if (length <= customExpansionLeft) return true;
			const range = customDefinitionRanges && customDefinitionRanges.get(key);
			if (!customExpansionWarned && range !== undefined) {
				customExpansionWarned = true;
				this._emitWarning(
					state,
					key.startsWith(":")
						? getCssCustomSelectorWarning()
						: getCssCustomMediaWarning(),
					`${
						key.startsWith(":") ? "Custom selector" : "Custom media query"
					} '${key}' expands to more than ${CUSTOM_EXPANSION_LIMIT} characters in this module and was left as written`,
					locConverter,
					range[0],
					range[1]
				);
			}
			return false;
		};

		/**
		 * Take `length` characters from the module's custom media / selector limit.
		 * @param {number} length the text about to be written
		 * @param {string} key `--name` for a custom media, `:--name` for a selector
		 * @returns {boolean} whether it fit, and was taken
		 */
		const takeCustomExpansion = (length, key) => {
			if (!fitsCustomExpansion(length, key)) return false;
			customExpansionLeft -= length;
			return true;
		};

		/**
		 * A `@custom-media` value as written out once more: unsupported past the limit.
		 * @param {string} name the dashed ident
		 * @param {CustomMediaValue} value what the name resolves to
		 * @returns {CustomMediaValue} the value, or unsupported
		 */
		const takeCustomMediaValue = (name, value) =>
			(value.kind === "condition" || value.kind === "type") &&
			!takeCustomExpansion(value.text.length, name)
				? CUSTOM_MEDIA_UNSUPPORTED
				: value;

		/**
		 * Unescape a CSS identifier from a source byte range - for value spans not
		 * backed by a single token (string contents, `--` dashed-ident bodies,
		 * composed names). Token-backed names use `stringValue(node)` instead.
		 * @param {number} start start offset
		 * @param {number} end end offset
		 * @returns {string} the unescaped identifier
		 */
		const unescapeRange = (start, end) =>
			unescapeIdentifier(input.slice(start, end));

		let lastTokenEndForComments = 0;
		/** Generates unique `__ICSS_IMPORT_${n}__` placeholders per ICSS import. */
		const nextIcssImportName = (() => {
			let n = 0;
			return () => `__ICSS_IMPORT_${n++}__`;
		})();

		// All pure-mode state and helpers live on `pure`. When `pure.enabled` is false, the methods are no-ops, so callers can use them unconditionally.
		const pure = {
			enabled: isModules && Boolean(this.options.pure),
			/** Whether the current rule's prelude has so far seen any impure comma-separated selector (set by `finalizeSelector`). */
			ruleImpure: false,
			/** Whether the current comma-separated selector has carried a local class / id (cleared by `finalizeSelector`). */
			segmentLocal: false,
			/** File-level kill switch from a top-of-file `cssmodules-pure-no-check` comment. */
			noCheck: false,
			/** Single-shot ignore from a `cssmodules-pure-ignore` comment - consumed by the next rule frame. */
			ignorePending: false,
			/** Has any top-level rule been processed (locks `noCheck`)? */
			seenTopLevelRule: false,
			/**
			 * Inherited per open block: `ancestorHadLocal` (nested rules inherit purity from a local-bearing ancestor) and `skipChildren` (a check-suppressing ancestor like `@keyframes`).
			 * @type {{ ancestorHadLocal: boolean, skipChildren: boolean }[]}
			 */
			stack: [],
			/**
			 * Whether any ancestor (self inclusive) was pure - for ancestor-inheritance and `&`-resolution.
			 * @returns {boolean} true if any ancestor provided a local
			 */
			ancestorHadLocal() {
				const top = this.stack[this.stack.length - 1];
				return top ? top.ancestorHadLocal : false;
			},
			/**
			 * Record that the current comma-separated selector carries a local class / id (no-op when pure-mode is off).
			 */
			markLocal() {
				if (this.enabled) this.segmentLocal = true;
			},
			/**
			 * Close the current comma-separated selector segment (or whole prelude at `{`): if it had no local and no ancestor compensates, the rule is impure (no-op when pure-mode is off).
			 */
			finalizeSelector() {
				if (!this.enabled) return;
				if (!this.segmentLocal && !this.ancestorHadLocal()) {
					this.ruleImpure = true;
				}
				this.segmentLocal = false;
			},
			/**
			 * Mark that a top-level rule has been processed; locks `noCheck` (no-op when pure-mode is off).
			 */
			markSeenTopLevelRule() {
				if (this.enabled) this.seenTopLevelRule = true;
			},
			/**
			 * Report a pure-mode violation covering the entire rule prelude.
			 * @param {number} start prelude start offset
			 * @param {number} end prelude end offset (`{` position)
			 */
			report: (start, end) => {
				const slice = source.slice(start, end);
				const lead = /** @type {RegExpExecArray} */ (
					/^(?:\s|\/\*[\s\S]*?\*\/)*/.exec(slice)
				)[0].length;
				const trail = /** @type {RegExpExecArray} */ (/\s*$/.exec(slice))[0]
					.length;
				const from = start + lead;
				const to = end - trail;
				if (to <= from) return;
				this._emitError(
					state,
					`Selector "${source.slice(
						from,
						to
					)}" is not pure (pure selectors must contain at least one local class or id)`,
					locConverter,
					from,
					to
				);
			},
			/**
			 * Rule entry: report an impure leaf-ish rule (prelude purity is known, body already parsed), push the inherited-context frame, reset per-rule selector flags.
			 * @param {{ isRulePrelude: boolean, treatAsLeaf: boolean, ownSkip: boolean, rule: AstNode, preludeStart: number, preludeEnd: number }} opts entry options
			 */
			enterBlock(opts) {
				if (!this.enabled) return;
				const {
					isRulePrelude,
					treatAsLeaf,
					ownSkip,
					rule,
					preludeStart,
					preludeEnd
				} = opts;
				const top = this.stack[this.stack.length - 1];
				const skipOwn = top ? top.skipChildren : false;
				const reportable =
					!this.noCheck &&
					!this.ignorePending &&
					!skipOwn &&
					isRulePrelude &&
					this.ruleImpure;
				if (reportable) {
					const hasBody = A.startOf(Part.block, rule) !== -1;
					let leaf = treatAsLeaf || !hasBody;
					if (!leaf && hasBody) {
						const { hasDirectDecl, hasNestedBlock } = scanRuleBody(rule);
						leaf = hasDirectDecl || !hasNestedBlock;
					}
					if (leaf) this.report(preludeStart, preludeEnd);
				}
				this.stack.push({
					ancestorHadLocal:
						this.ancestorHadLocal() || (isRulePrelude && !this.ruleImpure),
					skipChildren: ownSkip || skipOwn
				});
				this.ignorePending = false;
				this.segmentLocal = false;
				this.ruleImpure = false;
			},
			/**
			 * Drop the inherited-context frame (no-op when pure-mode is off).
			 */
			exitBlock() {
				if (this.enabled) this.stack.pop();
			},
			/**
			 * Apply a comment's pure-mode side effect: `ignorePending` for `cssmodules-pure-ignore`, or the file-level `noCheck` for `cssmodules-pure-no-check` before the first top-level rule.
			 * @param {string} value comment body (without the surrounding delimiters)
			 */
			applyComment(value) {
				if (PURE_IGNORE_RE.test(value)) {
					this.ignorePending = true;
				} else if (PURE_NO_CHECK_RE.test(value) && !this.seenTopLevelRule) {
					this.noCheck = true;
				}
			}
		};

		/** @typedef {{ value?: string, importName?: string, localName?: string, request?: string, references?: ValueReference[] }} IcssDefinition */
		/** @type {Map<string, IcssDefinition>} */
		const icssDefinitions = new Map();

		// `composes: ... from "<file>"` load-order graph (postcss-modules-extract-imports#138); topologically sorted at end-of-parse to tag each file's first composes-import with `sourceOrder`.
		/** @type {Map<string, Set<string>>} */
		const composesGraph = new Map();
		/** @type {Map<string, CssIcssImportDependency>} */
		const composesFirstFileImport = new Map();
		// Per-rule CSS-Modules state, saved on the rule's state stack at enter and restored at exit. `composesPrevFile` / `composesFiles` are only meaningful inside qualified rules (composes can't appear in at-rule preludes).
		const currentRule = {
			/** Did this rule's prelude declare a local-mode anchor selector? */
			hasLocalAnchor: false,
			/** Local class / id names in source order (composes reads `[0]` as the anchor). */
			/** @type {string[]} */
			localIdentifiers: [],
			/** Previous `composes: ... from "..."` file in this rule (for the load-order graph edges). */
			/** @type {string | undefined} */
			composesPrevFile: undefined,
			/** All files this rule has composed from (so an edge is added only once per file pair); lazily created - null until the rule's first `composes: ... from`. */
			/** @type {Set<string> | null} */
			composesFiles: null
		};

		/**
		 * Whether the module's default mode is local (callers here have no `:local`/`:global` wrapper in scope, so it reduces to the default mode).
		 * @returns {boolean} true when the module's default mode is `local`
		 */
		const isLocalMode = () => mode === "local";

		/**
		 * Effective local mode: persistent `:local`/`:global` from `modeData` if any, else the module's default.
		 * @returns {boolean} true when the effective mode is local
		 */
		const isEffectivelyLocal = () => (modeData || mode) === "local";

		/**
		 * Comment visitor (`NodeType.Comment`): push every comment (in source order) onto the local `comments`, read back by `advanceCommentCursor` (pure-mode flags) and `parseCommentOptionsInRange` (magic comments).
		 * @param {CssPath} path walk path at the comment node
		 */
		const commentVisitor = (path) => {
			const node = path.node;
			const start = A.start(node);
			const end = A.end(node);
			comments.push({
				value: source.slice(start + 2, end - 2),
				range: [start, end]
			});
		};

		/**
		 * Advance past every comment closing at/before `until` (in source order) and apply its pure-mode side effect: `pure.ignorePending` (next rule) or the file-level `pure.noCheck` (only before the first top-level rule). The cursor is closed over so it isn't visible at parser scope.
		 * @returns {(until: number) => void} the cursor-advance function
		 */
		const advanceCommentCursor = (() => {
			let cursor = 0;
			/** @param {number} until source position to advance the cursor to */
			return (until) => {
				if (!pure.enabled) return;
				while (cursor < comments.length) {
					const c = comments[cursor];
					if (c.range[1] > until) return;
					pure.applyComment(c.value);
					cursor++;
				}
			};
		})();

		// CSS modules stuff

		/**
		 * Returns resolved reexport (localName and importName).
		 * @param {string} value value to resolve
		 * @param {string=} localName override local name
		 * @param {boolean=} isCustomProperty true when it is custom property, otherwise false
		 * @returns {string | [string, string] | [string, string, string]} resolved reexport (`localName`, `importName` and optional `request` of the active `@value` import)
		 */
		const getReexport = (value, localName, isCustomProperty) => {
			// No `@value` / `:import` / composes definitions: skip the `--` key
			// concat + map probe (the common case for plain CSS-Modules files).
			const reexport =
				icssDefinitions.size === 0
					? undefined
					: icssDefinitions.get(isCustomProperty ? `--${value}` : value);

			if (reexport) {
				if (reexport.importName) {
					const resolvedLocalName =
						reexport.localName || (isCustomProperty ? `--${value}` : value);
					return reexport.request
						? [resolvedLocalName, reexport.importName, reexport.request]
						: [resolvedLocalName, reexport.importName];
				}

				if (isCustomProperty) {
					return /** @type {string} */ (reexport.value).slice(2);
				}

				return /** @type {string} */ (reexport.value);
			}

			if (localName) {
				return [localName, value];
			}

			return value;
		};

		/**
		 * Process import or export, reusing the already-parsed rule nodes.
		 * @param {0 | 1} type import or export
		 * @param {AstNode} second the `import(...)` function / `export` ident node from the prelude
		 * @param {QualifiedRule} rule the `:import` / `:export` qualified rule
		 * @returns {number} position after parse
		 */
		const processImportOrExport = (type, second, rule) => {
			/** @type {string | undefined} */
			let request;
			if (type === 0) {
				const parsed = parseIcssImportRequest(second, rule, source);
				if ("errorPos" in parsed) {
					const { errorPos } = parsed;
					this._emitWarning(
						state,
						getCssImportRuleWarning(),
						`Unexpected '${source[errorPos]}' at ${errorPos} during parsing of ':import' (expected string)`,
						locConverter,
						errorPos,
						errorPos
					);
					return errorPos;
				}
				request = parsed.request;
			}

			/**
			 * Creates a dep from the provided name.
			 * @param {string} name name
			 * @param {string} value value
			 * @param {number} start start of position
			 * @param {number} end end of position
			 */
			const createDep = (name, value, start, end) => {
				if (type === 0) {
					const dep = new CssIcssImportDependency(
						/** @type {string} */
						(request),
						[0, 0],
						/** @type {"local" | "global"} */
						(mode),
						value,
						name
					);
					setDepLoc(dep, start, end);
					addIcssImportDependency(dep);

					icssDefinitions.set(name, {
						importName: value,
						request: /** @type {string} */ (request)
					});
				} else if (type === 1) {
					const { line: sl, column: sc } = locConverter.get(start);
					const { line: el, column: ec } = locConverter.get(end);
					addCssExport(sl, sc, el, ec, name, getReexport(value));
					const def =
						icssDefinitions.size === 0 ? undefined : icssDefinitions.get(value);
					if (def !== undefined && def.references !== undefined) {
						cssExportEntries[cssExportEntries.length - 1].references =
							def.references;
					}
					recordDeclaration(":export");
				}
			};

			// Body `{ name: value; ... }` is parsed eagerly (§5.4.4) - emit a dep per declaration.
			if (A.startOf(Part.block, rule) === -1) return A.end(second);
			for (
				let i = 0, count = A.fieldCount(Field.declarations, rule);
				i < count;
				i++
			) {
				const decl = A.field(i, Field.declarations, rule);
				const valueCount = A.childCount(decl);
				if (valueCount === 0) continue;
				const rawStart = A.start(A.child(0, decl));
				const rawEnd = A.end(A.child(valueCount - 1, decl));
				createDep(
					source.slice(A.startOf(Part.name, decl), A.endOf(Part.name, decl)),
					source.slice(rawStart, rawEnd),
					A.endOf(Part.name, decl),
					rawEnd
				);
			}

			return skipWhiteLine(source, A.endOf(Part.block, rule));
		};

		/**
		 * Emit a `CssIcssSymbolDependency` rewrite for an ident resolving to an `@value`-defined ICSS symbol (source-order semantics hold since the walker handles each `@value` before later references). A no-op for an ident an at-rule's own prelude handler already replaced.
		 * @param {string} name ICSS symbol name
		 * @param {number} start start position
		 * @param {number} end end position
		 * @returns {number} `end` of the rewritten ident range
		 */
		const emitICSSSymbol = (name, start, end) => {
			if (handledPreludeIdents.has(start)) return end;
			if (trackingPreludeIdents) handledPreludeIdents.add(start);
			const def =
				/** @type {IcssDefinition} */
				(icssDefinitions.get(name));
			// A local value that is one url() resolves its URL here, where it is used.
			const url =
				def.value !== undefined && urlActive()
					? readValueUrl(def.value.trim())
					: null;
			if (url !== null) {
				const request = normalizeUrl(url.content, url.quoted);
				if (request.length > 0) {
					const dep = new CssUrlDependency(request, [start, end], "url");
					setDepLoc(dep, start, end);
					applyResourceHintDefaults(dep, request, null, rangeLoc(start, end));
					module.addDependency(dep);
					module.addCodeGenerationDependency(dep);
					return end;
				}
			}
			const { line: sl, column: sc } = locConverter.get(start);
			const { line: el, column: ec } = locConverter.get(end);
			const dep = new CssIcssSymbolDependency(
				def.localName || name,
				[start, end],
				def.value,
				def.importName,
				def.request,
				def.importName !== undefined && urlActive(),
				def.references
			);
			dep.setLoc(sl, sc, el, ec);
			module.addDependency(dep);
			return end;
		};

		/**
		 * The `.class` / `#id` a locally defined `@value` stands for, when its whole value is exactly one of those. Undefined for an imported value or any richer selector, which stay a plain textual substitution.
		 * @param {string} name `@value` name used where a selector is expected
		 * @returns {["." | "#", string] | undefined} the selector's prefix and the ident to localize
		 */
		const localizableSelectorValue = (name) => {
			const def = icssDefinitions.get(name);
			if (!def || def.importName || typeof def.value !== "string") {
				return undefined;
			}
			// Only one `.class` / `#id` has a localizable ident knowable without
			// re-parsing the substitution.
			const value = def.value.trim();
			const prefix = value.charAt(0);
			return (prefix === "." || prefix === "#") &&
				isSimpleIdentifier(value.slice(1))
				? [prefix, value.slice(1)]
				: undefined;
		};

		/**
		 * The dashed ident a locally defined `@value` stands for, without its `--` prefix, when its whole value is exactly one. Undefined for an imported value or any richer value, which stay a plain textual substitution.
		 * @param {string} name `@value` name used where a dashed ident is expected
		 * @returns {string | undefined} the name to localize, sans `--`
		 */
		const localizableDashedValue = (name) => {
			if (icssDefinitions.size === 0) return undefined;
			const def = icssDefinitions.get(name);
			if (!def || def.importName || typeof def.value !== "string") {
				return undefined;
			}
			const value = def.value.trim();
			return isDashedIdentifier(value) ? value.slice(2) : undefined;
		};

		/**
		 * Add the entry for an ident naming an imported `@value`, which `CssIcssExportDependency` scopes and names once the import resolves.
		 * @param {string} identifier `@value` name as written
		 * @param {number} start ident start offset
		 * @param {number} end ident end offset
		 * @param {ExportMode} exportMode one of the `RESOLVED_*` modes
		 * @param {Value=} value the reference, when it carries more than `getReexport` gives
		 */
		const addResolvedExport = (
			identifier,
			start,
			end,
			exportMode,
			value = getReexport(identifier)
		) => {
			const { line: sl, column: sc } = locConverter.get(start);
			const { line: el, column: ec } = locConverter.get(end);
			addCssExport(
				sl,
				sc,
				el,
				ec,
				identifier,
				value,
				[start, end],
				true,
				exportMode
			);
		};

		/**
		 * Add the export entry for an ident a declaration site (an at-rule prelude, `local()`) localizes. A `@value` is resolved first: a local one exports under the ident it names, an imported one is left for `CssIcssExportDependency` to name once the import resolves.
		 * @param {string} identifier ident as written in the source
		 * @param {number} start ident start offset
		 * @param {number} end ident end offset
		 * @param {string | undefined} kind export kind for conflict tracking, undefined for a usage
		 * @param {ExportType} exportType export type
		 */
		const addLocalizedExport = (identifier, start, end, kind, exportType) => {
			const def =
				icssDefinitions.size === 0
					? undefined
					: icssDefinitions.get(identifier);
			if (def !== undefined && def.importName) {
				addResolvedExport(
					identifier,
					start,
					end,
					CssIcssExportDependency.EXPORT_MODE.RESOLVED_NAME
				);
				return;
			}
			const { line: sl, column: sc } = locConverter.get(start);
			const { line: el, column: ec } = locConverter.get(end);
			let name = identifier;
			let exportMode = CssIcssExportDependency.EXPORT_MODE.ONCE;
			if (def !== undefined) {
				const value = typeof def.value === "string" ? def.value.trim() : "";
				if (isSimpleIdentifier(value)) {
					name = value;
				} else {
					exportMode = CssIcssExportDependency.EXPORT_MODE.NONE;
					this._emitWarning(
						state,
						getCssValueWarning(),
						CssIcssExportDependency.notSimpleIdentifierMessage(
							identifier,
							value
						),
						locConverter,
						start,
						end
					);
				}
			}
			addCssExport(
				sl,
				sc,
				el,
				ec,
				name,
				getReexport(identifier),
				[start, end],
				true,
				exportMode,
				exportType
			);
			if (
				kind !== undefined &&
				exportMode === CssIcssExportDependency.EXPORT_MODE.ONCE
			) {
				recordDeclaration(kind);
			}
		};

		/**
		 * Process a `local(...)` / `global(...)` pseudo-function: strip the call (and a leading legacy `:`) via a presentational dep, then emit `local()`'s inner top-level idents as ICSS exports.
		 * @param {FunctionNode} fn parsed local/global function node
		 * @param {1 | 2} type 1 = local, 2 = global
		 * @param {string=} declarationKind human-readable export kind to use for conflict tracking when the caller is a declaration site (selector or at-rule prelude). Undefined for property-value references, which are not tracked.
		 */
		const processLocalOrGlobalFunction = (fn, type, declarationKind) => {
			// Replace `local(` / `global(` (and a leading `:` for the `:local(`/`:global(` selector form) with empty.
			const fnStart = A.start(fn);
			// The declaration's own `:` (`a:global(b)`) is not the legacy marker.
			const isColon =
				fnStart - 1 !== currentDeclColon &&
				input.charCodeAt(fnStart - 1) === CC_COLON;
			const openEnd = A.endOf(Part.name, fn) + 1;
			module.addPresentationalDependency(
				new ConstDependency("", [isColon ? fnStart - 1 : fnStart, openEnd])
			);

			if (type === 1) {
				for (const cv of A.children(fn)) {
					if (A.type(cv) !== NodeType.Ident) continue;
					let identifier = stringValue(cv);
					if (!isDashedIdentifier(identifier)) {
						addLocalizedExport(
							identifier,
							A.start(cv),
							A.end(cv),
							declarationKind,
							CssIcssExportDependency.EXPORT_TYPE.NORMAL
						);
						continue;
					}
					// Cursor reads instead of `A.loc` - no location objects allocated.
					const { line: sl, column: sc } = locConverter.get(A.start(cv));
					const { line: el, column: ec } = locConverter.get(A.end(cv));
					identifier = identifier.slice(2);
					addCssExport(
						sl,
						sc,
						el,
						ec,
						identifier,
						getReexport(identifier),
						[A.start(cv), A.end(cv)],
						true,
						CssIcssExportDependency.EXPORT_MODE.ONCE,
						CssIcssExportDependency.EXPORT_TYPE.CUSTOM_VARIABLE
					);
					if (declarationKind !== undefined) {
						recordDeclaration("custom property");
					}
				}
			}

			// Replace the closing `)`.
			module.addPresentationalDependency(
				new ConstDependency("", [A.end(fn) - 1, A.end(fn)])
			);
		};

		/**
		 * Localize the prelude name of `@keyframes` / `@counter-style` / `@container`: `options.string` takes the first string, `options.identifier` the first ident (a `RegExp` skips matching keywords), `:local()`/`:global()` count as found; top-level `var()`/`style()` dashed idents are always ICSS-processed.
		 * @param {AtRule} atRule parsed at-rule
		 * @param {{ string?: boolean, identifier?: boolean | RegExp }} options which prelude value kinds count as the local name
		 * @param {string} kind human-readable export kind for the surrounding at-rule (`"@keyframes"`, `"@counter-style"`, `"@container"`)
		 * @returns {number} position after handling
		 */
		const processLocalAtRule = (atRule, options, kind) => {
			let found = false;
			for (const cv of A.children(atRule)) {
				const cvType = A.type(cv);
				if (cvType === NodeType.Whitespace) continue;

				if (cvType === NodeType.String) {
					if (!found && options.string) {
						const value = stringValue(cv);
						const { line: sl, column: sc } = locConverter.get(A.start(cv));
						const { line: el, column: ec } = locConverter.get(A.end(cv));
						addCssExport(
							sl,
							sc,
							el,
							ec,
							value,
							value,
							[A.start(cv), A.end(cv)],
							true,
							CssIcssExportDependency.EXPORT_MODE.ONCE
						);
						recordDeclaration(kind);
						found = true;
						pure.markLocal();
					}
					continue;
				}

				if (cvType === NodeType.Ident) {
					if (!found && options.identifier) {
						const identifier = stringValue(cv);
						if (
							options.identifier instanceof RegExp &&
							options.identifier.test(identifier)
						) {
							continue;
						}
						addLocalizedExport(
							identifier,
							A.start(cv),
							A.end(cv),
							kind,
							CssIcssExportDependency.EXPORT_TYPE.NORMAL
						);
						found = true;
						pure.markLocal();
					}
					continue;
				}

				if (cvType === NodeType.Function) {
					/** @type {FunctionNode} */
					const fn = cv;
					const fname = A.name(fn);
					const type = asciiCaseInsensitiveMatch(fname, "local")
						? 1
						: asciiCaseInsensitiveMatch(fname, "global")
							? 2
							: undefined;
					if (!found && type) {
						found = true;
						if (type === 1) pure.markLocal();
						processLocalOrGlobalFunction(fn, type, kind);
						continue;
					}
					if (
						this.options.dashedIdents &&
						isLocalMode() &&
						(asciiCaseInsensitiveMatch(fname, "var") ||
							asciiCaseInsensitiveMatch(fname, "style"))
					) {
						processDashedIdentInVarFunction(fn);
					}
				}
			}
			return A.end(atRule);
		};
		/**
		 * The custom property's name, without its `--`. An escaped dash makes the
		 * prefix longer than two bytes, so it comes off the unescaped value.
		 * @param {number} identStart start of the `--<name>` ident
		 * @param {number} identEnd end of the ident
		 * @returns {string} the name after `--`
		 */
		const dashedIdentName = (identStart, identEnd) =>
			source.charCodeAt(identStart) === CC_HYPHEN_MINUS &&
			source.charCodeAt(identStart + 1) === CC_HYPHEN_MINUS
				? unescapeRange(identStart + 2, identEnd)
				: unescapeRange(identStart, identEnd).slice(2);

		/**
		 * Emit the ICSS export declaring this module exports the given custom property, naming it explicitly rather than reading it back from the replaced range. A `@value` standing in for a dashed ident is scoped under the name it resolves to, not the name written at the use site.
		 * @param {string} identifier custom property name, sans `--`
		 * @param {number} identStart start of the replaced ident
		 * @param {number} identEnd end of the ident (exclusive)
		 */
		const emitNamedDashedIdentExport = (identifier, identStart, identEnd) => {
			const { line: sl, column: sc } = locConverter.get(identStart);
			const { line: el, column: ec } = locConverter.get(identEnd);
			addCssExport(
				sl,
				sc,
				el,
				ec,
				identifier,
				getReexport(identifier, undefined, true),
				[identStart, identEnd],
				true,
				CssIcssExportDependency.EXPORT_MODE.ONCE,
				CssIcssExportDependency.EXPORT_TYPE.CUSTOM_VARIABLE
			);
			recordDeclaration("custom property");
		};

		/**
		 * Emit the ICSS export declaring this module exports the given custom property.
		 * @param {number} identStart start of the `--<name>` ident
		 * @param {number} identEnd end of the ident (exclusive)
		 */
		const emitDashedIdentExport = (identStart, identEnd) => {
			emitNamedDashedIdentExport(
				dashedIdentName(identStart, identEnd),
				identStart,
				identEnd
			);
		};

		/**
		 * Emit `--<name> from "<path>"` as an ICSS import + export, stripping ` from "<path>"` so the runtime sees just `--<name>` (dep ranges end at `sourceEnd - 1`, the closing quote).
		 * @param {number} identStart start of the `--<name>` ident
		 * @param {number} identEnd end of the ident
		 * @param {number} fromIdentStart start of the `from` keyword (lower bound of the strip)
		 * @param {number} sourceEnd position past the closing quote of the source string
		 * @param {string} pathContent unquoted path between the source's quotes
		 */
		const emitDashedIdentImport = (
			identStart,
			identEnd,
			fromIdentStart,
			sourceEnd,
			pathContent
		) => {
			const identifier = dashedIdentName(identStart, identEnd);
			const { line: sl, column: sc } = locConverter.get(identStart);
			const { line: el, column: ec } = locConverter.get(sourceEnd - 1);
			const localName = nextIcssImportName();

			const importDep = new CssIcssImportDependency(
				pathContent,
				[identStart, sourceEnd - 1],
				/** @type {"local" | "global"} */ (mode),
				identifier,
				localName
			);
			importDep.setLoc(sl, sc, el, ec);
			addIcssImportDependency(importDep);

			addCssExport(
				sl,
				sc,
				el,
				ec,
				identifier,
				getReexport(identifier, localName, true),
				[identStart, sourceEnd - 1],
				true,
				CssIcssExportDependency.EXPORT_MODE.ONCE,
				CssIcssExportDependency.EXPORT_TYPE.CUSTOM_VARIABLE
			);
			recordDeclaration("custom property");

			module.addPresentationalDependency(
				new ConstDependency("", [fromIdentStart, sourceEnd])
			);
		};

		/**
		 * Strip ` from global` and emit no ICSS export (an explicitly-global custom property isn't a CSS-Modules name).
		 * @param {number} identEnd end of the `--<name>` ident
		 * @param {number} sourceEnd position past the `global` ident
		 */
		const emitDashedIdentFromGlobal = (identEnd, sourceEnd) => {
			module.addPresentationalDependency(
				new ConstDependency("", [identEnd, sourceEnd])
			);
		};

		/**
		 * Scope a dashed-ident inside `var(...)` / `style(...)`: emit the first (dashed) ident and its optional `from <ident|string>` suffix.
		 * @param {FunctionNode} fn parsed `var`/`style` function node
		 */
		// Per-`var()`/`style()` dashed-ident scan + dispatch. Warm path (custom-property-heavy CSS has thousands of these), so it dispatches inline rather than allocating a descriptor per call.
		const processDashedIdentInVarFunction = (fn) => {
			/** @type {Token | undefined} */
			let identNode;
			let identIdx = -1;
			const fv = A.children(fn);
			for (let i = 0; i < fv.length; i++) {
				const cv = fv[i];
				if (A.type(cv) === NodeType.Whitespace) continue;
				if (A.type(cv) === NodeType.Ident) {
					identNode = cv;
					identIdx = i;
				}
				break;
			}
			if (!identNode) return;

			const identStart = A.start(identNode);
			const identEnd = A.end(identNode);
			if (!rangeIsDashedIdentifier(input, identStart, identEnd)) {
				// `var(v)` where `@value v: --foo` names the same property `var(--foo)`
				// does, so it is scoped here rather than substituted verbatim.
				const dashedName = localizableDashedValue(A.source(identNode));
				if (dashedName !== undefined) {
					handledDashedValueIdents.add(identStart);
					emitNamedDashedIdentExport(dashedName, identStart, identEnd);
				}
				return;
			}

			let j = identIdx + 1;
			while (j < fv.length && A.type(fv[j]) === NodeType.Whitespace) {
				j++;
			}

			if (
				j >= fv.length ||
				A.type(fv[j]) !== NodeType.Ident ||
				!rangeAsciiCaseInsensitiveMatch(
					input,
					A.start(fv[j]),
					A.end(fv[j]),
					"from"
				)
			) {
				emitDashedIdentExport(identStart, identEnd);
				return;
			}

			const fromIdent = fv[j];
			j++;
			while (j < fv.length && A.type(fv[j]) === NodeType.Whitespace) {
				j++;
			}
			if (j >= fv.length) return;

			const src = fv[j];
			if (
				A.type(src) === NodeType.Ident &&
				rangeEquals(input, A.start(src), A.end(src), "global")
			) {
				emitDashedIdentFromGlobal(identEnd, A.end(src));
				return;
			}
			if (A.type(src) === NodeType.String) {
				emitDashedIdentImport(
					identStart,
					identEnd,
					A.start(fromIdent),
					A.end(src),
					input.slice(A.start(src) + 1, A.end(src) - 1)
				);
			}
		};

		// `allowImport` mirrors `allowImportAtRule`: true until the first top-level block-bearing rule.
		let allowImport = true;
		// `@layer` statements seen ahead of the next `@import`: start, end and where their names start and end
		/** @type {[number, number, number, number][]} */
		let layerStatements = [];
		// whether every top-level rule so far is a `@layer` statement or `@charset`
		/** @type {boolean | undefined} */
		let layerStatementsOnly;
		// `@layer` rules written, and those moved out as statements ahead of an import
		let layerRules = 0;
		let movedLayerRules = 0;
		// set once a statement stays where it is written, so later ones stay behind it
		let keepLayerStatements = false;
		// CSS-Modules mode set by a bare `:local` / `:global` in a rule's selector, read by that rule's body; saved and restored around every rule.
		/** @type {"local" | "global" | undefined} */
		let modeData;

		// Dashed-ident (custom-property) scoping state - mutated across function nesting (saved/restored via `dashed.stack`).
		const dashed = {
			/** Is dashed-ident scoping active in the current value context? */
			active: false,
			/** Should top-level dashed-ident exports be emitted at this nesting level? */
			emit: false,
			/** Directly inside a `counter()`-family call whose arguments were already rewritten - suppresses the generic ICSS ident rewrite over the same ranges. */
			counterArgs: false,
			/** Inside the arguments of a known property's function (`animation: calc(x)`), where `@value` names are rewritten as in any other property. */
			icssArgs: false,
			/** LIFO save/restore of `active` + `emit` + `counterArgs` + `icssArgs` across function nesting, bit-packed (bit 0 = active, bit 1 = emit, bit 2 = counterArgs, bit 3 = icssArgs) to avoid a per-function-token object allocation. */
			/** @type {number[]} */
			stack: [],
			/** Push the current scope; call before descending into a `Function` body. */
			push() {
				this.stack.push(
					(this.active ? 1 : 0) |
						(this.emit ? 2 : 0) |
						(this.counterArgs ? 4 : 0) |
						(this.icssArgs ? 8 : 0)
				);
			},
			/** Pop the saved scope; call when leaving a `Function` body. */
			pop() {
				const s = /** @type {number} */ (this.stack.pop());
				this.active = (s & 1) !== 0;
				this.emit = (s & 2) !== 0;
				this.counterArgs = (s & 4) !== 0;
				this.icssArgs = (s & 8) !== 0;
			}
		};
		// Nearest enclosing declaration / at-rule / qualified-rule, set by each structural enter; the Url / Function / Ident / Comma visitors read it (via `urlActive` / `localGlobalActive` / `icssActive`) to decide value handling from the node hierarchy instead of carrying precomputed flags.
		/** @type {AstNode | undefined} */
		let currentStructural;
		// Cached on each structural enter and read per value token, so the hot Function / Ident / Url visitors don't re-derive the property / at-rule name on every visit.
		let currentAtRuleName = "";
		// Set by `handleImportAtRule` for a malformed `@import` so its prelude still emits orphan url() deps; read by `urlActive`. Reset per at-rule enter (replaces an ad-hoc property on the node).
		let currentUrlRecovery = false;
		/** Offset of the current Declaration's own `:`. */
		let currentDeclColon = -1;
		/** Whether the current Declaration's property is a localizable known property. */
		let currentDeclIsKnownProperty = false;
		/** Whether the current `composes:` declaration owns the whole value (suppresses value rewrites). */
		let currentDeclComposesSkip = false;
		/** Whether the current declaration is the `src` descriptor of an `@font-face`, where `local()` is the native font function. */
		let currentDeclFontFaceSrc = false;
		/** Whether `counter()`-family arguments are scoped in the current declaration's value. */
		let currentDeclCounterActive = false;
		/** The function whose arguments `emitKnownPropertyExports` walks in the current declaration (`reversed`), or `""`. */
		let currentDeclWalkedFunction = "";
		/** Whether `emitKnownPropertyExports` scopes the `[line-name]` blocks inside the current declaration's functions (`grid-template*`). */
		let currentDeclWalksLineNames = false;

		/**
		 * Per-at-rule scope frames; `exit` reads `hasBlock` to know whether to close the pure-mode block.
		 * @type {{ savedAnchor: boolean, savedLocalIdentifierCount: number, savedModeData: "local" | "global" | undefined, name: string, hasBlock: boolean, fontPreloaded: boolean }[]}
		 */
		const atRuleStateStack = [];

		/**
		 * What to leave in place of a removed span so the text on either side does
		 * not join into a comment opener (`/` before it and `*` after it).
		 * @param {number} start the span's start
		 * @param {number} end the span's end
		 * @returns {string} an empty comment where `/*` would form, else ""
		 */
		const removedSpanText = (start, end) =>
			source.charCodeAt(start - 1) === CC_SOLIDUS &&
			source.charCodeAt(end) === CC_ASTERISK
				? "/**/"
				: "";

		/**
		 * Strip a bare `:local` / `:global` marker (modules only): the marker plus one adjacent whitespace (a comment between ends the run, since comments aren't AST nodes).
		 * @param {AstNode} colon the `:` node
		 * @param {AstNode} ident the `local` / `global` ident node
		 * @param {AstNode} after the node following the ident (may be `undefined` at runtime)
		 * @returns {boolean} whether whitespace follows the marker
		 */
		const stripBareMarker = (colon, ident, after) => {
			const afterIsWhitespace = Boolean(
				after && A.type(after) === NodeType.Whitespace
			);
			const identEnd = A.end(ident);
			const stripEnd =
				afterIsWhitespace && A.start(after) === identEnd
					? A.end(after)
					: identEnd;
			if (isModules) {
				module.addPresentationalDependency(
					new ConstDependency(removedSpanText(A.start(colon), stripEnd), [
						A.start(colon),
						stripEnd
					])
				);
			}
			return afterIsWhitespace;
		};

		/**
		 * Strip a `:local(...)` / `:global(...)` wrapper (modules only) with two source-level deps: the leading `:name(` up to the first arg, and the trailing `)` (`:local` also eats whitespace before it).
		 * @param {AstNode} colon the `:` node
		 * @param {FunctionNode} fn the `local(...)` / `global(...)` function node
		 * @param {boolean} isLocal whether the marker is `:local(`
		 * @returns {void}
		 */
		const stripFunctionMarker = (colon, fn, isLocal) => {
			if (!isModules) return;
			const fnEnd = A.end(fn);
			let stripLeadEnd = fnEnd - 1;
			// Whitespace an escape ends in (`\ `) belongs to the last argument.
			let lastArgEnd = -1;
			for (const arg of A.children(fn)) {
				if (A.type(arg) !== NodeType.Whitespace) {
					if (lastArgEnd === -1) stripLeadEnd = A.start(arg);
					lastArgEnd = A.end(arg);
				}
			}
			module.addPresentationalDependency(
				new ConstDependency(removedSpanText(A.start(colon), stripLeadEnd), [
					A.start(colon),
					stripLeadEnd
				])
			);
			let trailStart = fnEnd - 1; // position of `)`
			if (isLocal) {
				while (
					trailStart > lastArgEnd &&
					trailStart > 0 &&
					isAsciiWhitespace(source.charCodeAt(trailStart - 1))
				) {
					trailStart--;
				}
			}
			module.addPresentationalDependency(
				new ConstDependency(removedSpanText(trailStart, fnEnd), [
					trailStart,
					fnEnd
				])
			);
		};

		/**
		 * Emit the ICSS export for an attribute selector `[class="foo"]` / `[class~="foo"]` (not a composes anchor) by walking the `[...]` block's parsed children. No-op for any other attribute shape.
		 * @param {SimpleBlock} block the `[...]` block
		 * @returns {void}
		 */
		const handleAttributeSelector = (block) => {
			const attrParts = A.children(block);
			let ai = 0;
			while (
				ai < attrParts.length &&
				A.type(attrParts[ai]) === NodeType.Whitespace
			) {
				ai++;
			}
			const attrNameNode = attrParts[ai];
			if (!attrNameNode || A.type(attrNameNode) !== NodeType.Ident) return;
			const attrName = stringValue(attrNameNode);
			if (!asciiCaseInsensitiveMatch(attrName, "class")) return;
			ai++;
			while (
				ai < attrParts.length &&
				A.type(attrParts[ai]) === NodeType.Whitespace
			) {
				ai++;
			}
			// `=` or `~=` (two `Delim` tokens for the latter).
			const op1 = attrParts[ai];
			if (!op1 || A.type(op1) !== NodeType.Delim) return;
			const op1v = A.source(op1);
			if (op1v === "~") {
				ai++;
				const op2 = attrParts[ai];
				if (!op2 || A.type(op2) !== NodeType.Delim || A.source(op2) !== "=") {
					return;
				}
			} else if (op1v !== "=") {
				return;
			}
			ai++;
			while (
				ai < attrParts.length &&
				A.type(attrParts[ai]) === NodeType.Whitespace
			) {
				ai++;
			}
			const attrValueNode = attrParts[ai];
			if (!attrValueNode) return;
			/** @type {number} */
			let classNameStart;
			/** @type {number} */
			let classNameEnd;
			if (A.type(attrValueNode) === NodeType.String) {
				classNameStart = A.start(attrValueNode) + 1;
				classNameEnd = A.end(attrValueNode) - 1;
			} else if (A.type(attrValueNode) === NodeType.Ident) {
				classNameStart = A.start(attrValueNode);
				classNameEnd = A.end(attrValueNode);
			} else {
				return;
			}
			const className = unescapeRange(classNameStart, classNameEnd);
			const { line: sl, column: sc } = locConverter.get(classNameStart);
			const { line: el, column: ec } = locConverter.get(classNameEnd);
			addCssExport(
				sl,
				sc,
				el,
				ec,
				className,
				getReexport(className),
				[classNameStart, classNameEnd],
				true,
				CssIcssExportDependency.EXPORT_MODE.NONE
			);
		};

		/**
		 * Scope a `::view-transition-*()` pseudo-element's `(<pt-name> .<pt-class>...)` argument: each non-dashed custom-ident (the part name and its classes) is localized like a `view-transition-name` value; `*` and dashed idents are left untouched. Keeps the pseudo consistent with the scoped `view-transition-name`/`-class` declarations.
		 * @param {AstNode[]} cvs the pseudo-element's argument component values
		 * @returns {void}
		 */
		const walkViewTransitionPart = (cvs) => {
			// customIdents off: leave the whole `(...)` untouched (both name and classes), consistent with unscoped `view-transition-name`/`-class` declarations.
			if (!this.options.customIdents) return;
			for (const cv of cvs) {
				if (A.type(cv) !== NodeType.Ident) continue;
				const name = stringValue(cv);
				if (isDashedIdentifier(name)) continue;
				const start = A.start(cv);
				const end = A.end(cv);
				const { line: sl, column: sc } = locConverter.get(start);
				const { line: el, column: ec } = locConverter.get(end);
				addCssExport(
					sl,
					sc,
					el,
					ec,
					name,
					getReexport(name),
					[start, end],
					true,
					CssIcssExportDependency.EXPORT_MODE.ONCE
				);
				pure.markLocal();
			}
		};

		/**
		 * Emit the ICSS export for one ident argument of a `counter()`-family call. Dashed names are left to the blanket dashed-ident scanner, and reserved names (UA counters, predefined counter styles, CSS-wide keywords) stay global.
		 * @param {AstNode} node the ident node
		 * @param {string} reservedFrom property whose keywords must not be localized here
		 * @returns {void}
		 */
		const emitCounterIdent = (node, reservedFrom) => {
			const name = stringValue(node);
			if (isDashedIdentifier(name)) return;
			const reserved =
				/** @type {Map<string, number>} */
				(getCssModulesKeywords().get(reservedFrom));
			if (reserved.has(toLowerCaseIfNeeded(name))) return;
			const start = A.start(node);
			const end = A.end(node);
			const { line: sl, column: sc } = locConverter.get(start);
			const { line: el, column: ec } = locConverter.get(end);
			addCssExport(
				sl,
				sc,
				el,
				ec,
				name,
				getReexport(name),
				[start, end],
				true,
				CssIcssExportDependency.EXPORT_MODE.ONCE
			);
		};

		/**
		 * Scope a `counter()` / `counters()` / `target-counter()` / `target-counters()` call: the counter-name argument localizes like a `counter-reset` value and a trailing `<counter-style>` ident like a `list-style-type` value, so both keep naming the scoped `counter-*` declaration / `@counter-style` rule.
		 * @param {AstNode[]} cvs the call's argument component values
		 * @param {number} nameIndex comma-separated index of the counter-name argument
		 * @returns {void}
		 */
		const walkCounterFunction = (cvs, nameIndex) => {
			let group = 0;
			let groupNodes = 0;
			/** Sole ident of the current argument, or undefined when the argument isn't a lone ident. */
			let lastIdent;
			for (const cv of cvs) {
				const type = A.type(cv);
				if (type === NodeType.Whitespace) continue;
				if (type === NodeType.Comma) {
					group++;
					groupNodes = 0;
					lastIdent = undefined;
					continue;
				}
				groupNodes++;
				const loneIdent = groupNodes === 1 && type === NodeType.Ident;
				if (group === nameIndex) {
					if (loneIdent) emitCounterIdent(cv, "counter-reset");
					lastIdent = undefined;
				} else {
					lastIdent = loneIdent ? cv : undefined;
				}
			}
			// The counter style is the last argument when it's a lone ident (`counter(n, style)` / `counters(n, sep, style)`).
			if (lastIdent !== undefined && group > nameIndex) {
				emitCounterIdent(lastIdent, "list-style-type");
			}
		};

		/**
		 * Walk component values as a selector list, emitting ID / attribute deps and recursing into `:not()`/`:is()`/`:local()`/`:global()` wrappers; `localMode` is the sub-tree mode and `topLevel` controls whether commas reset it (only outside parentheses).
		 * @param {AstNode[]} values component values to walk
		 * @param {"local" | "global"} localMode CSS-Modules mode applicable to this sub-tree
		 * @param {boolean=} topLevel whether commas in this list reset to `localMode` (defaults to `true`)
		 * @returns {void}
		 */
		const walkSelectorList = (values, localMode, topLevel = true) => {
			let segmentMode = localMode;
			for (let i = 0; i < values.length; i++) {
				const v = values[i];
				switch (A.type(v)) {
					case NodeType.Whitespace:
						break;
					case NodeType.Comma:
						if (topLevel) {
							// Top-level comma resets the segment + persistent mode and, in pure mode, finalizes the segment's purity.
							segmentMode = localMode;
							modeData = undefined;
							pure.finalizeSelector();
						}
						break;
					case NodeType.Colon: {
						// Look ahead for `:local` / `:global` markers; other pseudos fall through.
						const next = values[i + 1];
						if (!next) break;
						const nextType = A.type(next);
						if (nextType === NodeType.Ident) {
							const raw = A.source(next);
							const isLocal = asciiCaseInsensitiveMatch(raw, "local");
							if (isLocal || asciiCaseInsensitiveMatch(raw, "global")) {
								const id = isLocal ? "local" : "global";
								// Bare `:local` / `:global`: switch the segment (and top-level persistent) mode and strip the marker.
								const afterIsWhitespace = stripBareMarker(
									v,
									next,
									values[i + 2]
								);
								// Bare `:local` / `:global` needs whitespace before the next selector (else `:local.b` is ambiguous) - warn when none follows.
								if (!afterIsWhitespace) {
									this._emitWarning(
										state,
										getCssScopeSelectorWarning(),
										`Missing whitespace after ':${id}' in '${source.slice(
											A.start(v),
											findLeftCurly(source, A.end(next)) + 1
										)}'`,
										locConverter,
										A.start(v),
										A.end(next)
									);
								}
								segmentMode = id;
								if (topLevel) modeData = id;
								// Skip past the colon + ident.
								i += 1;
							}
						} else if (nextType === NodeType.Function) {
							/** @type {FunctionNode} */
							const fn = next;
							const rawName = A.name(fn);
							const isLocal = asciiCaseInsensitiveMatch(rawName, "local");
							if (isLocal || asciiCaseInsensitiveMatch(rawName, "global")) {
								// `:local(...)` / `:global(...)`: scope mode to the args and strip the `:name(` ... `)` wrapper.
								stripFunctionMarker(v, fn, isLocal);
								walkSelectorList(
									A.children(fn),
									isLocal ? "local" : "global",
									false
								);
								// Skip past the colon + function.
								i += 1;
							}
						}
						break;
					}
					case NodeType.Function: {
						// `::view-transition-group(name .class...)` etc.: scope the part name + classes as custom idents (the `v` char guard skips the slice for the common `:is`/`:not`/... functions).
						const fnNameStart = A.startOf(Part.name, v);
						if (
							segmentMode === "local" &&
							(input.charCodeAt(fnNameStart) === CC_LOWER_V ||
								input.charCodeAt(fnNameStart) === CC_UPPER_V) &&
							VIEW_TRANSITION_PART_PSEUDO.test(A.name(v))
						) {
							walkViewTransitionPart(A.children(v));
							break;
						}
						// Any other function (`:not(...)`, `:is(...)`, ...): recurse with the segment mode preserved (only `:local(...)` / `:global(...)`, handled above, switch mode).
						walkSelectorList(A.children(v), segmentMode, false);
						break;
					}
					case NodeType.Hash: {
						if (!A.flag(Flag.id, v) || segmentMode !== "local") {
							break;
						}
						// ID selectors emit the ICSS export but aren't a `composes:` anchor.
						const idValueStart = A.start(v) + 1;
						const idName = stringValue(v);
						const { line: idSl, column: idSc } = locConverter.get(A.start(v));
						const { line: idEl, column: idEc } = locConverter.get(A.end(v));
						addCssExport(
							idSl,
							idSc,
							idEl,
							idEc,
							idName,
							getReexport(idName),
							[idValueStart, A.end(v)],
							true,
							CssIcssExportDependency.EXPORT_MODE.ONCE
						);
						recordDeclaration("id");
						pure.markLocal();
						break;
					}
					case NodeType.SimpleBlock: {
						/** @type {SimpleBlock} */
						const block = v;
						const bt = A.value(block);
						if (bt === "[") {
							// Attribute selectors `[class="foo"]` localize only in local mode.
							if (segmentMode === "local") handleAttributeSelector(block);
						} else if (bt === "(") {
							// `@scope (.foo)` and other parenthesised selector wrappers - recurse into the `(...)` block.
							walkSelectorList(A.children(block), segmentMode, false);
						}
						break;
					}
					case NodeType.Delim: {
						const delim = A.source(v);
						if (delim === "&") {
							// Pure-mode: a nesting `&` inherits a pure ancestor's purity.
							if (topLevel && pure.ancestorHadLocal()) pure.markLocal();
							break;
						}
						if (delim !== ".") break;
						const next = values[i + 1];
						if (!next || A.type(next) !== NodeType.Ident) break;
						if (segmentMode === "local") {
							// `.<ident>` in local mode is a class selector (dep covers the ident bytes only).
							const name = stringValue(next);
							// Cursor reads instead of `A.loc` - this is the hottest export site.
							const { line: sl, column: sc } = locConverter.get(A.start(next));
							const { line: el, column: ec } = locConverter.get(A.end(next));
							addCssExport(
								sl,
								sc,
								el,
								ec,
								name,
								getReexport(name),
								[A.start(next), A.end(next)],
								true,
								CssIcssExportDependency.EXPORT_MODE.ONCE
							);
							recordDeclaration("class");
							currentRule.hasLocalAnchor = true;
							currentRule.localIdentifiers.push(name);
							pure.markLocal();
						} else if (icssDefinitions.size !== 0) {
							// `.<ident>` in global mode: not localized, but the ident may be `@value`-defined and need ICSS rewrite.
							const ident = A.source(next);
							if (!isDashedIdentifier(ident) && icssDefinitions.has(ident)) {
								emitICSSSymbol(ident, A.start(next), A.end(next));
							}
						}
						// Skip the consumed ident.
						i += 1;
						break;
					}
					case NodeType.Ident: {
						// A bare `@value`-defined ident stands in for a selector; only worth the slice when definitions exist.
						if (icssDefinitions.size === 0) break;
						const ident = A.source(v);
						if (isDashedIdentifier(ident) || !icssDefinitions.has(ident)) {
							break;
						}
						const identStart = A.start(v);
						const identEnd = A.end(v);
						// A value naming one class / id is localized like the selector the
						// author would have written; anything else is substituted verbatim.
						const localizable =
							segmentMode === "local"
								? localizableSelectorValue(ident)
								: undefined;
						if (localizable === undefined) {
							if (
								segmentMode === "local" &&
								/** @type {IcssDefinition} */ (icssDefinitions.get(ident))
									.importName
							) {
								addResolvedExport(
									ident,
									identStart,
									identEnd,
									CssIcssExportDependency.EXPORT_MODE.RESOLVED_SELECTOR
								);
								break;
							}
							emitICSSSymbol(ident, identStart, identEnd);
							break;
						}
						const [prefix, localName] = localizable;
						const { line: sl, column: sc } = locConverter.get(identStart);
						const { line: el, column: ec } = locConverter.get(identEnd);
						module.addPresentationalDependency(
							new ConstDependency(prefix, [identStart, identStart])
						);
						addCssExport(
							sl,
							sc,
							el,
							ec,
							localName,
							getReexport(localName),
							[identStart, identEnd],
							true,
							CssIcssExportDependency.EXPORT_MODE.ONCE
						);
						recordDeclaration(prefix === "." ? "class" : "id");
						if (prefix === ".") {
							currentRule.hasLocalAnchor = true;
							currentRule.localIdentifiers.push(localName);
						}
						pure.markLocal();
						break;
					}
					default:
						break;
				}
			}
			// Pure-mode: finalize the trailing comma-separated segment.
			if (topLevel) pure.finalizeSelector();
		};
		/**
		 * Per-qualified-rule scope frames; `{ bailed: true }` for inline-handled `:import` / `:export` pseudo-rules.
		 * @type {({ bailed: true } | { bailed: false, savedAnchor: boolean, savedLocalIdentifierCount: number, savedPrevComposesFile: string | undefined, savedComposesFiles: Set<string> | null, savedModeData: "local" | "global" | undefined })[]}
		 */
		const qualifiedRuleStateStack = [];

		// Whether a url webpack leaves as written resolves against the file
		// (`isPathRelativeUrl`); an inlining page has to rebase it.
		let keepsRelativeUrl = false;
		/**
		 * Whether url() deps are emitted here (from `currentStructural`): off in an `@import`
		 * prelude (the import target, unless recovering) and in `@namespace` (an opaque identifier).
		 * @returns {boolean} true when url() deps should be emitted
		 */
		const urlActive = () => {
			if (!this.options.url || !currentStructural) return false;
			if (A.type(currentStructural) === NodeType.AtRule) {
				// `currentAtRuleName` is cached on at-rule enter - no per-value slice.
				if (currentAtRuleName === "@namespace") return false;
				// A `@value` is removed; its url() is resolved where it is used.
				if (isModules && currentAtRuleName === "@value") return false;
				return currentAtRuleName !== "@import" || currentUrlRecovery;
			}
			return true;
		};

		/**
		 * At-rules with a dedicated CSS-Modules handler, so the generic `local()`/`global()` value rewrite and dashed-ident scoping are off for them.
		 * @param {string} name at-rule name including the leading `@`, lower-cased
		 * @returns {boolean} true for `@import` / `@charset` / `@namespace` / `@value` / `@scope` and the option-gated `@keyframes` / `@counter-style` / `@container`
		 */
		const isLocalHandledAtRule = (name) =>
			name === "@import" ||
			name === "@charset" ||
			name === "@namespace" ||
			name === "@value" ||
			name === "@scope" ||
			(mayHaveCustomMedia && name === "@custom-media") ||
			(mayHaveCustomSelectors && name === "@custom-selector") ||
			(isModules &&
				((this.options.animation &&
					OPTIONALLY_VENDOR_PREFIXED_KEYFRAMES_AT_RULE.test(name)) ||
					(this.options.customIdents && name === "@counter-style") ||
					(this.options.container && name === "@container")));

		/**
		 * Whether `local()` / `global()` value functions are rewritten to ICSS here (from `currentStructural`).
		 * @returns {boolean} true when the rewrite is active
		 */
		const localGlobalActive = () => {
			if (!isModules || !currentStructural) return false;
			const t = A.type(currentStructural);
			if (t === NodeType.AtRule) {
				return !isLocalHandledAtRule(currentAtRuleName);
			}
			if (t === NodeType.Declaration) {
				return !currentDeclComposesSkip;
			}
			return false;
		};

		/**
		 * Whether `@value`-defined idents / function names are ICSS-rewritten here (from `currentStructural`).
		 * @returns {boolean} true when the rewrite is active
		 */
		const icssActive = () => {
			if (!isModules || !currentStructural) return false;
			const t = A.type(currentStructural);
			if (t === NodeType.AtRule) {
				return (
					currentAtRuleName !== "@value" &&
					currentAtRuleName !== "@import" &&
					currentAtRuleName !== "@custom-media" &&
					currentAtRuleName !== "@custom-selector"
				);
			}
			if (t === NodeType.Declaration) {
				return (
					!currentDeclComposesSkip &&
					(!currentDeclIsKnownProperty || dashed.icssArgs)
				);
			}
			return false;
		};

		/**
		 * Post-rule top-level reset shared by AtRule and QualifiedRule exit: lock `@import` (block-bearing only locks for at-rules) and mark seen-top-level for pure-mode.
		 * @param {AstNode} node the rule node
		 * @param {boolean} blockBearing whether to require a body before locking `allowImport` (true for at-rules, ignored for QRs which always have a body)
		 * @returns {void}
		 */
		const finishTopLevelRule = (node, blockBearing) => {
			if (!blockBearing || A.startOf(Part.block, node) !== -1) {
				allowImport = false;
				layerStatementsOnly = false;
			} else if (layerStatementsOnly !== false) {
				const name = toLowerCaseIfNeeded(A.name(node));
				// one left open at the end would swallow what is written after it
				if (name !== "charset") {
					layerStatementsOnly =
						name === "layer" && source.charCodeAt(A.end(node)) === CC_SEMICOLON;
				}
			}
			pure.markSeenTopLevelRule();
		};

		/**
		 * Emit the ICSS export/import deps for one parsed `composes:` group onto `lastLocalIdentifier`: `from "<file>"` imports each name (tracking file load order), `from global` and bare names re-export locally. The caller has already validated and scanned the group.
		 * @param {{ start: number, end: number, isGlobal: boolean }[]} classNames composed names with source ranges
		 * @param {{ kind: "string", path: string } | { kind: "global" } | undefined} fromSource the `from ...` clause, if any
		 * @param {string} lastLocalIdentifier the rule's single local-class anchor
		 * @returns {void}
		 */
		const emitComposesGroup = (classNames, fromSource, lastLocalIdentifier) => {
			if (fromSource && fromSource.kind === "string") {
				const request = fromSource.path;
				const selfReference = isSelfReferenceRequest(request);

				if (!selfReference) {
					let files = currentRule.composesFiles;
					if (!files) {
						files = new Set();
						currentRule.composesFiles = files;
					}
					if (!files.has(request)) {
						files.add(request);
						if (
							currentRule.composesPrevFile !== undefined &&
							currentRule.composesPrevFile !== request
						) {
							let successors = composesGraph.get(currentRule.composesPrevFile);
							if (!successors) {
								successors = new Set();
								composesGraph.set(currentRule.composesPrevFile, successors);
							}
							successors.add(request);
						}
						currentRule.composesPrevFile = request;
					}
				}

				for (const { start, end } of classNames) {
					const identifier = unescapeRange(start, end);
					const { line: sl, column: sc } = locConverter.get(start);
					const { line: el, column: ec } = locConverter.get(end);

					if (selfReference) {
						if (identifier === lastLocalIdentifier) continue;
						addCssExport(
							sl,
							sc,
							el,
							ec,
							lastLocalIdentifier,
							getReexport(identifier),
							[start, end],
							true,
							CssIcssExportDependency.EXPORT_MODE.SELF_REFERENCE,
							CssIcssExportDependency.EXPORT_TYPE.COMPOSES
						);
						continue;
					}

					const localName = nextIcssImportName();

					const importDep = new CssIcssImportDependency(
						request,
						[start, end],
						/** @type {"local" | "global"} */ (mode),
						identifier,
						localName
					);
					importDep.setLoc(sl, sc, el, ec);
					addIcssImportDependency(importDep);
					if (!composesFirstFileImport.has(request)) {
						composesFirstFileImport.set(request, importDep);
					}

					addCssExport(
						sl,
						sc,
						el,
						ec,
						lastLocalIdentifier,
						getReexport(identifier, localName),
						[start, end],
						true,
						CssIcssExportDependency.EXPORT_MODE.APPEND,
						CssIcssExportDependency.EXPORT_TYPE.COMPOSES
					);
				}
			} else {
				// `from global` makes every name global, as `global(...)` makes one.
				const allGlobal =
					fromSource !== undefined && fromSource.kind === "global";
				for (const { start, end, isGlobal } of classNames) {
					const global = allGlobal || isGlobal;
					const identifier = unescapeRange(start, end);
					const { line: sl, column: sc } = locConverter.get(start);
					const { line: el, column: ec } = locConverter.get(end);
					addCssExport(
						sl,
						sc,
						el,
						ec,
						lastLocalIdentifier,
						getReexport(identifier),
						[start, end],
						!global,
						global
							? CssIcssExportDependency.EXPORT_MODE.APPEND
							: CssIcssExportDependency.EXPORT_MODE.SELF_REFERENCE,
						CssIcssExportDependency.EXPORT_TYPE.COMPOSES
					);
				}
			}
		};

		/**
		 * Emit the ICSS deps + presentational strip for a `composes: ...` declaration whose rule has a single local-class anchor (the strip-dep covers the whole declaration).
		 * @param {Declaration} decl the `composes` declaration
		 */
		const emitComposesWithAnchor = (decl) => {
			if (currentRule.localIdentifiers.length > 1) {
				this._emitWarning(
					state,
					getCssCompositionWarning(),
					`Composition is only allowed when selector is single local class name not in "${currentRule.localIdentifiers.join(
						'", "'
					)}"`,
					locConverter,
					A.start(decl),
					A.end(decl)
				);
				return;
			}
			const lastLocalIdentifier = currentRule.localIdentifiers[0];

			// Split the value at top-level commas - each segment is one `<name>+ [from <source>]` group.
			/** @type {AstNode[][]} */
			const groups = [];
			/** @type {AstNode[]} */
			let currentGroup = [];
			for (const cv of A.children(decl)) {
				if (A.type(cv) === NodeType.Comma) {
					groups.push(currentGroup);
					currentGroup = [];
				} else {
					currentGroup.push(cv);
				}
			}
			groups.push(currentGroup);

			// Inline scan + dispatch per group - warm path (composes-heavy modules), so no per-group result object is allocated.
			for (const group of groups) {
				/** @type {{ start: number, end: number, isGlobal: boolean }[]} */
				const classNames = [];
				/** @type {"names" | "expecting-source" | "done"} */
				let phase = "names";
				/** @type {{ kind: "string", path: string } | { kind: "global" } | undefined} */
				let fromSource;
				/** @type {AstNode | undefined} */
				let errorToken;
				let errorMessage = "";

				for (let i = 0; i < group.length; i++) {
					const cv = group[i];
					if (A.type(cv) === NodeType.Whitespace) continue;

					if (phase === "expecting-source") {
						if (A.type(cv) === NodeType.String) {
							fromSource = {
								kind: "string",
								path: source.slice(A.start(cv) + 1, A.end(cv) - 1)
							};
							phase = "done";
							continue;
						}
						if (
							A.type(cv) === NodeType.Ident &&
							asciiCaseInsensitiveMatch(A.source(cv), "global")
						) {
							fromSource = { kind: "global" };
							phase = "done";
							continue;
						}
						errorToken = cv;
						errorMessage =
							"Incorrect composition, expected global keyword or string value";
						break;
					}

					if (phase === "done") {
						continue;
					}

					if (A.type(cv) === NodeType.Ident) {
						const identValue = A.source(cv);
						if (
							asciiCaseInsensitiveMatch(identValue, "from") &&
							classNames.length > 0 &&
							nextNonWhitespace(group, i + 1) < group.length
						) {
							phase = "expecting-source";
							continue;
						}
						classNames.push({
							start: A.start(cv),
							end: A.end(cv),
							isGlobal: false
						});
						continue;
					}

					if (A.type(cv) === NodeType.Function) {
						/** @type {FunctionNode} */
						const fn = cv;
						const isGlobal = asciiCaseInsensitiveMatch(A.name(fn), "global");
						for (const inner of A.children(fn)) {
							if (A.type(inner) === NodeType.Ident) {
								classNames.push({
									start: A.start(inner),
									end: A.end(inner),
									isGlobal
								});
								break;
							}
						}
						continue;
					}

					errorToken = cv;
					errorMessage = "Incorrect composition, expected class named";
					break;
				}

				if (!errorToken && phase === "expecting-source") {
					errorMessage =
						"Incorrect composition, expected global keyword or string value";
					errorToken = /** @type {AstNode | undefined} */ (
						group[group.length - 1]
					);
				}

				if (errorToken) {
					this._emitWarning(
						state,
						getCssCompositionWarning(),
						errorMessage,
						locConverter,
						A.start(errorToken),
						A.end(errorToken)
					);
					return;
				}

				if (classNames.length === 0) continue;

				emitComposesGroup(classNames, fromSource, lastLocalIdentifier);
			}

			// Strip the whole `composes: ...;` (property name included) plus trailing same-line whitespace. The `;` and that whitespace aren't AST nodes (a block's contents drop them), so scan the source here.
			let resumeAt = A.end(decl);
			if (source.charCodeAt(A.end(decl)) === CC_SEMICOLON) {
				resumeAt = A.end(decl) + 1;
				while (isAsciiWhitespace(source.charCodeAt(resumeAt))) resumeAt++;
			}
			module.addPresentationalDependency(
				new ConstDependency("", [A.startOf(Part.name, decl), resumeAt])
			);
		};

		/**
		 * Emit the url() dep for a `url(...)` token.
		 * @param {Token} node the url token
		 * @returns {boolean} true when webpack writes the url, false when it stays as written
		 */
		const emitUrlToken = (node) => {
			const url = node;
			if (!urlActive()) return false;
			// Skip bare url-tokens for a known property in CSS-Modules local mode.
			if (
				currentStructural &&
				A.type(currentStructural) === NodeType.Declaration &&
				isModules &&
				currentDeclIsKnownProperty &&
				isEffectivelyLocal()
			) {
				return false;
			}
			const { ignored, options: urlComments } = magicCommentsIn(
				[lastTokenEndForComments, A.end(node)],
				lastTokenEndForComments,
				A.end(node)
			);
			if (ignored) return false;
			let value = normalizeUrl(
				input.slice(A.startOf(Part.value, url), A.endOf(Part.value, url)),
				false
			);
			// Ignore `url()`, `url('')` and `url("")`, they are valid by spec
			if (value.length === 0) return false;
			if (isModules) {
				const def = icssDefinitions.get(value);
				if (def) {
					if (def.value !== undefined) {
						const raw = def.value.trim();
						value =
							(raw.startsWith('"') && raw.endsWith('"')) ||
							(raw.startsWith("'") && raw.endsWith("'"))
								? normalizeUrl(raw.slice(1, -1), true)
								: normalizeUrl(raw, false);
						if (value.length === 0) return false;
					} else {
						this._emitWarning(
							state,
							getCssValueWarning(),
							`'@value' identifier '${value}' was imported from another module and cannot be used inside 'url()' \u2014 only locally defined values are supported here`,
							locConverter,
							A.start(node),
							A.end(node)
						);
						return false;
					}
				}
			}
			const dep = new CssUrlDependency(
				value,
				[A.start(node), A.end(node)],
				"url"
			);
			setDepLoc(dep, A.start(node), A.end(node));
			applyResourceHintDefaults(
				dep,
				value,
				urlComments,
				rangeLoc(A.start(node), A.end(node))
			);
			module.addDependency(dep);
			module.addCodeGenerationDependency(dep);
			return true;
		};

		/**
		 * Emit url() deps for a `url(...)` / `src(...)` / `image-set(...)` value function.
		 * @param {FunctionNode} fn the function node
		 * @param {string | undefined} escapedName the unescaped function name when it carries an escape, undefined for the raw byte-range path
		 * @returns {boolean} true when webpack writes the `url(...)` / `src(...)` string, false when it stays as written
		 */
		const emitUrlFunction = (fn, escapedName) => {
			const fnNameStart = A.startOf(Part.name, fn);
			const fnNameEnd = A.endOf(Part.name, fn);
			let isUrlOrSrc;
			let isImageSet = false;
			if (escapedName !== undefined) {
				isUrlOrSrc =
					asciiCaseInsensitiveMatch(escapedName, "url") ||
					asciiCaseInsensitiveMatch(escapedName, "src");
				if (!isUrlOrSrc) isImageSet = IMAGE_SET_FUNCTION.test(escapedName);
			} else {
				const nameLength = fnNameEnd - fnNameStart;
				isUrlOrSrc =
					nameLength === 3 &&
					(rangeAsciiCaseInsensitiveMatch(
						input,
						fnNameStart,
						fnNameEnd,
						"url"
					) ||
						rangeAsciiCaseInsensitiveMatch(
							input,
							fnNameStart,
							fnNameEnd,
							"src"
						));
				if (!isUrlOrSrc) {
					// Suffix probe first, so only a vendor-prefixed `...-image-set` pays the slice + regex.
					isImageSet =
						nameLength >= 9 &&
						rangeAsciiCaseInsensitiveMatch(
							input,
							fnNameEnd - 9,
							fnNameEnd,
							"image-set"
						) &&
						(nameLength === 9 ||
							IMAGE_SET_FUNCTION.test(input.slice(fnNameStart, fnNameEnd)));
				}
			}
			if (isUrlOrSrc) {
				// Quoted `url("...")` / `src("...")`: first non-whitespace value must be the string token.
				const first = A.children(fn)[nextNonWhitespace(A.children(fn), 0)];
				if (!first || A.type(first) !== NodeType.String) return false;
				const string = first;
				const { ignored, options } = magicCommentsIn(
					[lastTokenEndForComments, A.start(fn)],
					A.start(string),
					A.end(string)
				);
				if (ignored) return false;
				const value = normalizeUrl(
					input.slice(A.start(string) + 1, A.end(string) - 1),
					true
				);
				// Ignore `url()`, `url('')` and `url("")`, they are valid by spec
				if (value.length === 0) return false;
				// Modifiers or a comment after the URL need it to stay a string.
				const fnEnd = A.end(fn);
				const tail = input.slice(
					A.end(string),
					input.charCodeAt(fnEnd - 1) === CC_RIGHT_PARENTHESIS
						? fnEnd - 1
						: fnEnd
				);
				const dep = new CssUrlDependency(
					value,
					[A.start(string), A.end(string)],
					URL_TAIL_WHITESPACE.test(tail) ? "string" : "quoted"
				);
				setDepLoc(dep, A.start(string), A.end(string));
				applyResourceHintDefaults(
					dep,
					value,
					options,
					rangeLoc(A.start(string), A.end(string))
				);
				module.addDependency(dep);
				module.addCodeGenerationDependency(dep);
				return true;
			} else if (isImageSet) {
				// `image-set(...)`: each comma segment's first string is the URL; advance the magic-comment fence per string.
				lastTokenEndForComments = fnNameEnd + 1;
				let prevStringEnd = A.start(fn);
				let firstInSegment = true;
				for (const cv of A.children(fn)) {
					if (A.type(cv) === NodeType.Comma) {
						firstInSegment = true;
						continue;
					}
					if (A.type(cv) === NodeType.Whitespace) continue;
					const wasFirst = firstInSegment;
					firstInSegment = false;
					if (!wasFirst || A.type(cv) !== NodeType.String) continue;
					/** @type {Token} */
					const string = cv;
					const start = prevStringEnd;
					prevStringEnd = A.end(string);
					const value = normalizeUrl(
						input.slice(A.start(string) + 1, A.end(string) - 1),
						true
					);
					if (value.length === 0) continue;
					const { ignored, options } = magicCommentsIn(
						[start, A.end(string)],
						A.start(string),
						A.end(string)
					);
					if (ignored) continue;
					const dep = new CssUrlDependency(
						value,
						[A.start(string), A.end(string)],
						"url"
					);
					setDepLoc(dep, A.start(string), A.end(string));
					applyResourceHintDefaults(
						dep,
						value,
						options,
						rangeLoc(A.start(string), A.end(string))
					);
					module.addDependency(dep);
					module.addCodeGenerationDependency(dep);
				}
			}
			return false;
		};

		/**
		 * Handle an `@import` at-rule: parse its prelude (url, layer, supports, media), emit the `CssImportDependency`, and warn on malformed forms.
		 * @param {AtRule} at the `@import` at-rule
		 * @param {boolean} topLevel whether the rule is at the stylesheet top level
		 */
		const handleImportAtRule = (at, topLevel) => {
			if (!this.options.import) return;
			if (!topLevel || !allowImport) {
				this._emitWarning(
					state,
					getCssImportRuleWarning(),
					"Any '@import' rules must precede all other rules",
					locConverter,
					A.start(at),
					A.endOf(Part.name, at)
				);
				return;
			}
			const importStart = A.start(at);
			const importNameEnd = A.endOf(Part.name, at);
			// We only accept `;`-terminated @import; block / EOF / `}` ends are silent bails.
			if (source.charCodeAt(A.end(at)) !== CC_SEMICOLON) return;

			// Walk the prelude in spec order (URL -> layer? -> supports? -> media query); anything else joins the media query.
			const { urlNode, layerNode, supportsNode } = parseImportPrelude(
				A.children(at)
			);

			const semi = A.end(at) + 1; // position past `;`

			if (!urlNode || (A.type(urlNode) === NodeType.Ident && !isModules)) {
				this._emitWarning(
					state,
					getCssImportRuleWarning(),
					`Expected URL in '${input.slice(importStart, semi)}'`,
					locConverter,
					importStart,
					semi
				);
				// A malformed `@import` still emits orphan url() deps from its prelude - flag it so the value visitors enable url().
				currentUrlRecovery = true;
				return;
			}

			/** @type {string} */
			let url;
			if (A.type(urlNode) === NodeType.Ident) {
				// URL given as identifier - resolve via CSS Modules `@value`.
				const identName = A.source(urlNode);
				const def = icssDefinitions.get(identName);
				if (!def) {
					this._emitWarning(
						state,
						getCssValueWarning(),
						`Unknown '@value' identifier '${identName}' in '${input.slice(
							importStart,
							semi
						)}'`,
						locConverter,
						importStart,
						semi
					);
					// Drop the whole at-rule so the unresolved identifier isn't substituted into the output.
					const dep = new ConstDependency("", [importStart, semi]);
					module.addPresentationalDependency(dep);
					return;
				}
				if (def.value === undefined) {
					this._emitWarning(
						state,
						getCssValueWarning(),
						`'@value' identifier '${identName}' was imported from another module and cannot be used as the URL of '@import' \u2014 only locally defined values are supported here`,
						locConverter,
						importStart,
						semi
					);
					const dep = new ConstDependency("", [importStart, semi]);
					module.addPresentationalDependency(dep);
					return;
				}
				const raw = def.value.trim();
				url =
					(raw.startsWith('"') && raw.endsWith('"')) ||
					(raw.startsWith("'") && raw.endsWith("'"))
						? normalizeUrl(raw.slice(1, -1), true)
						: normalizeUrl(raw, false);
			} else if (A.type(urlNode) === NodeType.Url) {
				const ut = urlNode;
				url = normalizeUrl(
					input.slice(A.startOf(Part.value, ut), A.endOf(Part.value, ut)),
					false
				);
			} else if (A.type(urlNode) === NodeType.String) {
				url = normalizeUrl(
					input.slice(A.start(urlNode) + 1, A.end(urlNode) - 1),
					true
				);
			} else {
				// url(...) function - first non-whitespace child is the string.
				/** @type {Token | undefined} */
				let string;
				for (const inner of A.children(urlNode)) {
					if (A.type(inner) === NodeType.Whitespace) continue;
					if (A.type(inner) === NodeType.String) {
						string = inner;
					}
					break;
				}
				if (!string) {
					this._emitWarning(
						state,
						getCssImportRuleWarning(),
						`Expected URL in '${input.slice(importStart, semi)}'`,
						locConverter,
						importStart,
						semi
					);
					return;
				}
				url = normalizeUrl(
					input.slice(A.start(string) + 1, A.end(string) - 1),
					true
				);
			}

			const newline = skipWhiteLine(input, semi);
			if (
				webpackIgnored([importNameEnd, A.end(urlNode)], importStart, newline)
			) {
				return;
			}
			if (url.length === 0) {
				const dep = new ConstDependency("", [importStart, newline]);
				module.addPresentationalDependency(dep);
				setDepLoc(dep, importStart, newline);

				return;
			}

			/** @type {undefined | string} */
			let layer;
			if (layerNode) {
				if (A.type(layerNode) === NodeType.Function) {
					// `layer(<ident>)` - extract content between `(` and `)`.
					const fn = layerNode;
					layer = trimKeepingEscape(
						input.slice(A.endOf(Part.name, fn) + 1, A.end(fn) - 1)
					);
				} else {
					// Bare `layer` ident - anonymous layer.
					layer = "";
				}
			}

			/** @type {undefined | string} */
			let supports;
			if (supportsNode) {
				supports = trimKeepingEscape(
					input.slice(
						A.endOf(Part.name, supportsNode) + 1,
						A.end(supportsNode) - 1
					)
				);
			}

			// Media query = whatever sits between the last url/layer/supports part and the closing `;`, trimmed. Start at the next non-whitespace prelude node (skips the gap, comments included).
			const lastPrefixPart = supportsNode || layerNode || urlNode;
			const afterIdx = A.children(at).indexOf(lastPrefixPart) + 1;
			const nextIdx = nextNonWhitespace(A.children(at), afterIdx);
			const mediaStart =
				nextIdx < A.children(at).length
					? A.start(A.children(at)[nextIdx])
					: A.end(at);
			/** @type {undefined | string} */
			let media;
			if (mediaStart !== A.end(at)) {
				media = trimKeepingEscape(input.slice(mediaStart, A.end(at)));
				// A query holding a stray `}` or a bad string / url never matches, and
				// copied into the `@media` wrapper it would close or open a block.
				const children = A.children(at);
				/** @type {string[]} */
				const queries = [];
				let queryStart = mediaStart;
				let invalid = false;
				let anyInvalid = false;
				for (let i = nextIdx; i <= children.length; i++) {
					const child = children[i];
					const type = i < children.length ? A.type(child) : NodeType.Comma;
					if (type === NodeType.Comma) {
						const queryEnd = i < children.length ? A.start(child) : A.end(at);
						const query = trimKeepingEscape(input.slice(queryStart, queryEnd));
						if (invalid) {
							this._emitWarning(
								state,
								getCssImportRuleWarning(),
								`The media query "${query}" of '@import' is invalid and never matches`,
								locConverter,
								queryStart,
								queryEnd
							);
						}
						queries.push(invalid ? "not all" : query);
						if (i < children.length) queryStart = A.end(child);
						anyInvalid = anyInvalid || invalid;
						invalid = false;
					} else if (
						type === NodeType.RightCurlyBracket ||
						type === NodeType.BadString ||
						type === NodeType.BadUrl
					) {
						invalid = true;
					}
				}
				if (anyInvalid) media = trimKeepingEscape(queries.join(", "));
			}

			// Carry the importing module's chain onto the dep so a nested `@import` inherits it.
			const inheritance = getInheritance();
			// an anonymous layer around the stylesheet is a new one per wrapper, so
			// its statements only order its own rules where they are
			if (
				inheritance !== undefined &&
				inheritance.some(([layer]) => layer === "")
			) {
				layerStatements = [];
			}
			const prefix = getLayerPrefix(inheritance);
			// WHY: rules and `splitChunks` tests match the statement as its stylesheet,
			// so it lands in the same chunk.
			const { resource } = module;
			const matchResource =
				layerStatements.length > 0 && resource && !resource.includes("!")
					? `${resource}!=!`
					: "";
			// WHY: an inlined import lands ahead of its importer's own rules, so a
			// layer statement before it is imported too, to keep setting the order.
			for (const [start, end, namesStart, namesEnd] of layerStatements) {
				const names = input.slice(namesStart, namesEnd);
				// a CSS Modules `@value` in it is replaced where it is written
				if (
					keepLayerStatements ||
					(isModules &&
						names.split(/[\s,.]+/).some((name) => icssDefinitions.has(name)))
				) {
					keepLayerStatements = true;
					continue;
				}
				movedLayerRules++;
				// WHY: with only named layers around it, `@layer foo { @layer a; }` is
				// `@layer foo.a;`, a statement that may still go ahead of an `@import`.
				const flatten =
					prefix !== undefined &&
					!names.includes("/*") &&
					!names.includes("\\");
				const statement = flatten
					? `@layer ${names
							.split(",")
							.map((name) => `${prefix}.${name.trim()}`)
							.join(", ")};`
					: input.slice(start, end).trim();
				addImport(
					`${matchResource}data:text/css,${encodeURIComponent(statement).replace(/!/g, "%21")}`,
					[start, end],
					undefined,
					undefined,
					undefined,
					undefined,
					flatten ? undefined : inheritance
				);
			}
			layerStatements = [];
			addImport(
				url,
				[importStart, newline],
				mode === "local" || mode === "global" ? mode : undefined,
				layer,
				supports && supports.length > 0 ? supports : undefined,
				media && media.length > 0 ? media : undefined,
				inheritance
			);
		};

		/**
		 * Join the layers a chain wraps its rules in, outermost first, when it wraps them in named layers only.
		 * @param {Inheritance | undefined} inheritance the chain, innermost first
		 * @returns {string | undefined} the dotted layer name, when the chain is named layers only
		 */
		const getLayerPrefix = (inheritance) => {
			if (inheritance === undefined) return;
			/** @type {string[]} */
			const names = [];
			for (const [layer, supports, media] of inheritance) {
				if (!layer || supports || media) return;
				names.unshift(layer);
			}
			return names.join(".");
		};

		/**
		 * Add a `CssImportDependency` for an `@import` the importing module drops from its own rules.
		 * @param {string} url request
		 * @param {Range} range range the import replaces
		 * @param {"local" | "global" | undefined} importMode mode of the imported module
		 * @param {string | undefined} layer layer
		 * @param {string | undefined} supports supports condition
		 * @param {string | undefined} media media query
		 * @param {Inheritance | undefined} inheritance chain inherited from the importing module
		 */
		const addImport = (
			url,
			range,
			importMode,
			layer,
			supports,
			media,
			inheritance
		) => {
			const { line: sl, column: sc } = locConverter.get(range[0]);
			const { line: el, column: ec } = locConverter.get(range[1]);
			/** @type {CssModule} */
			const parent = module;
			const dep = new CssImportDependency(
				url,
				range,
				importMode,
				layer,
				supports,
				media,
				inheritance,
				parent.exportType
			);
			dep.setLoc(sl, sc, el, ec);
			module.addDependency(dep);
			// `text` / `css-style-sheet` parents inline the import at build time, so order it via a code-generation dependency.
			if (
				parent.exportType === "text" ||
				parent.exportType === "css-style-sheet"
			) {
				module.addCodeGenerationDependency(dep);
			}
		};

		/**
		 * A local `@value`'s text with every earlier local `@value` it names written out, as postcss-modules-values does: after `@value lg: 1000px;`, `@value wide: (min-width: lg);` stores `(min-width: 1000px)`. An imported value stays as written and is recorded as a reference, resolved once its module is built.
		 * @param {AtRule} at the `@value` at-rule
		 * @param {number} valueStart start of `value` in the source
		 * @param {string} value the value as written
		 * @returns {{ value: string, references: ValueReference[] | undefined }} the value with the local values it names substituted, and the imported values it names
		 */
		const substituteLocalValues = (at, valueStart, value) => {
			if (icssDefinitions.size === 0 || value.length === 0) {
				return { value, references: undefined };
			}
			const valueEnd = valueStart + value.length;
			let result = "";
			let last = valueStart;
			/** @type {ValueReference[] | undefined} */
			let references;
			/**
			 * @param {AstNode[]} nodes nodes to scan
			 * @returns {boolean} false when the expansion went over the size limit
			 */
			const walk = (nodes) => {
				/** @type {AstNode | undefined} */
				let prev;
				for (const node of nodes) {
					const previous = prev;
					prev = node;
					const nodeStart = A.start(node);
					if (A.end(node) <= valueStart || nodeStart >= valueEnd) continue;
					const type = A.type(node);
					if (type === NodeType.Ident) {
						// `.name` is a class selector (comments between `.` and the name are not nodes), one word for postcss-modules-values too.
						if (
							nodeStart < valueStart ||
							(previous !== undefined &&
								A.type(previous) === NodeType.Delim &&
								A.end(previous) > valueStart &&
								input.charCodeAt(A.start(previous)) === CC_FULL_STOP)
						) {
							continue;
						}
						const name = A.source(node);
						if (isDashedIdentifier(name)) continue;
						const def = icssDefinitions.get(name);
						if (def === undefined) continue;
						result += input.slice(last, nodeStart);
						last = A.end(node);
						if (def.value === undefined) {
							if (references === undefined) references = [];
							references.push([
								result.length,
								result.length + name.length,
								def.localName || name,
								/** @type {string} */ (def.importName),
								def.request
							]);
							result += name;
							continue;
						}
						if (def.references !== undefined) {
							if (references === undefined) references = [];
							for (const reference of def.references) {
								references.push([
									result.length + reference[0],
									result.length + reference[1],
									reference[2],
									reference[3],
									reference[4]
								]);
							}
						}
						result += def.value;
						if (result.length > MAX_VALUE_EXPANSION_LENGTH) return false;
					} else if (type === NodeType.Url) {
						// `url(name)` names a local value, as it does in a declaration.
						const def = icssDefinitions.get(
							input.slice(
								A.startOf(Part.value, node),
								A.endOf(Part.value, node)
							)
						);
						if (
							def === undefined ||
							def.value === undefined ||
							def.references !== undefined
						) {
							continue;
						}
						const text = def.value.trim();
						const quote = text.charCodeAt(0);
						if (
							quote === CC_QUOTATION_MARK || quote === CC_APOSTROPHE
								? text.indexOf(text[0], 1) !== text.length - 1
								: !URL_TOKEN_TEXT.test(text)
						) {
							continue;
						}
						result += `${input.slice(last, nodeStart)}url(${text})`;
						last = A.end(node);
						if (result.length > MAX_VALUE_EXPANSION_LENGTH) return false;
					} else if (
						(type === NodeType.SimpleBlock ||
							(type === NodeType.Function &&
								!asciiCaseInsensitiveMatch(A.name(node), "url"))) &&
						!walk(A.children(node))
					) {
						return false;
					}
				}
				return true;
			};
			if (
				!walk(A.children(at)) ||
				result.length + (valueEnd - last) > MAX_VALUE_EXPANSION_LENGTH
			) {
				this._emitWarning(
					state,
					getCssValueWarning(),
					`'@value' expands to more than ${MAX_VALUE_EXPANSION_LENGTH} characters, the values it names are left as written: ${input.slice(
						A.start(at),
						A.end(at)
					)}`,
					locConverter,
					A.start(at),
					A.end(at)
				);
				return { value, references: undefined };
			}
			if (last === valueStart) return { value, references: undefined };
			return { value: result + input.slice(last, valueEnd), references };
		};

		/**
		 * Handle a CSS-Modules `@value` at-rule: register the local / imported value(s) in `icssDefinitions`, emit the import + export deps, and strip the rule.
		 * @param {AtRule} at the `@value` at-rule
		 */
		const handleValueAtRule = (at) => {
			const start = A.start(at);
			const nameEnd = A.endOf(Part.name, at);
			const semi = A.end(at);
			const atRuleEnd =
				source.charCodeAt(semi) === CC_SEMICOLON ? semi + 1 : semi;
			const params = input.slice(nameEnd, semi);
			const parsed = parseValueAtRuleParams(params);
			const isImport =
				typeof (/** @type {ValueAtRuleImport} */ (parsed).from) !== "undefined";

			const isBroken =
				(isImport
					? /** @type {ValueAtRuleImport} */ (parsed).from
					: /** @type {ValueAtRuleValue} */ (parsed).localName
				).length === 0;

			if (isBroken) {
				this._emitWarning(
					state,
					getCssValueWarning(),
					`Broken '@value' at-rule: ${input.slice(start, atRuleEnd)}'`,
					locConverter,
					start,
					atRuleEnd
				);
			} else if (isImport) {
				let { from, items } = /** @type {ValueAtRuleImport} */ (parsed);
				const { line: sl, column: sc } = locConverter.get(start);
				const { line: el, column: ec } = locConverter.get(nameEnd);

				for (const { importName, localName } of items) {
					const reexport = icssDefinitions.get(from);

					if (reexport && reexport.value) {
						from = reexport.value.slice(1, -1);
					}

					const dep = new CssIcssImportDependency(
						from,
						[0, 0],
						/** @type {"local" | "global"} */
						(mode),
						importName,
						localName
					);
					setDepLoc(dep, start, nameEnd);
					// A value the other module resolved as a URL is written once its asset is.
					addIcssImportDependency(dep, this.options.url);

					icssDefinitions.set(localName, {
						importName,
						request: from
					});

					addCssExport(
						sl,
						sc,
						el,
						ec,
						localName,
						getReexport(localName),
						undefined,
						false,
						CssIcssExportDependency.EXPORT_MODE.REPLACE
					);
					recordDeclaration("@value");
				}
			} else {
				const { localName } = /** @type {ValueAtRuleValue} */ (parsed);
				let { value } = /** @type {ValueAtRuleValue} */ (parsed);
				/** @type {ValueReference[] | undefined} */
				let references;
				const { line: sl, column: sc } = locConverter.get(start);
				const { line: el, column: ec } = locConverter.get(nameEnd);
				const def = icssDefinitions.get(value);

				if (def !== undefined) {
					def.localName = value;
					references = def.references;
					icssDefinitions.set(localName, def);
				} else if (value.trim() === value) {
					// A trimmed value ends the prelude, so it starts `value.length` before the trimmed end.
					const substituted = substituteLocalValues(
						at,
						nameEnd + params.trimEnd().length - value.length,
						value
					);
					value = substituted.value;
					references = substituted.references;
					icssDefinitions.set(localName, { value, references });
				} else {
					icssDefinitions.set(localName, { value });
				}

				// What the value is here: its own text, or the local value it aliases.
				const resolved = def === undefined ? value : def.value;
				const url =
					this.options.url && resolved !== undefined
						? readValueUrl(resolved.trim())
						: null;
				const request =
					url !== null ? normalizeUrl(url.content, url.quoted) : "";
				// Resolved here, so a module importing the value writes this asset.
				if (request.length > 0) {
					const dep = new CssUrlDependency(request, [start, start], "url");
					dep.valueName = localName;
					setDepLoc(dep, start, atRuleEnd);
					module.addDependency(dep);
					module.addCodeGenerationDependency(dep);
				}

				// With no definition behind it, the export is the (substituted) value itself.
				addCssExport(
					sl,
					sc,
					el,
					ec,
					localName,
					def === undefined ? value : getReexport(value)
				);
				if (references !== undefined) {
					cssExportEntries[cssExportEntries.length - 1].references = references;
				}
				recordDeclaration("@value");
			}

			const dep = new ConstDependency("", [start, atRuleEnd]);
			module.addPresentationalDependency(dep);
		};

		/**
		 * The lone dashed-ident name of a `( ... )` block, or `undefined` - `(--foo)` yields `--foo`, `(--foo: 1px)` / `(min-width: 0)` yield `undefined`. `hasExtra` reports whether any non-whitespace token follows the ident (a boolean-context violation).
		 * @param {SimpleBlock} block parenthesised block node
		 * @param {{ hasExtra: boolean }} out extra-token flag output
		 * @returns {string | undefined} the dashed-ident name, or undefined
		 */
		const loneDashedIdentOfBlock = (block, out) => {
			out.hasExtra = false;
			let ident;
			for (const k of A.children(block)) {
				if (A.type(k) === NodeType.Whitespace) continue;
				if (ident !== undefined) {
					out.hasExtra = true;
					return ident;
				}
				if (A.type(k) !== NodeType.Ident) return undefined;
				const v = A.source(k);
				if (!isDashedIdentifier(v)) return undefined;
				ident = v;
			}
			return ident;
		};

		/**
		 * Collect one `@custom-media --name <value>` definition (last-wins) and drop
		 * the rule. A value naming another custom media is kept as an `alias` - the
		 * name it points at may be defined further down the file, and node ids are
		 * recycled per top-level rule, so nothing AST-shaped can outlive the walk.
		 * @param {AtRule} at the `@custom-media` at-rule
		 */
		const collectCustomMedia = (at) => {
			const start = A.start(at);
			const end = A.end(at);
			const ruleEnd = input.charCodeAt(end) === CC_SEMICOLON ? end + 1 : end;
			module.addPresentationalDependency(
				new ConstDependency("", [start, ruleEnd])
			);

			const prelude = A.children(at);
			let i = 0;
			while (i < prelude.length && A.type(prelude[i]) === NodeType.Whitespace) {
				i++;
			}
			if (i >= prelude.length || A.type(prelude[i]) !== NodeType.Ident) return;
			const name = A.source(prelude[i]);
			if (!isDashedIdentifier(name)) return;
			i++;

			// Value span after the name, trimmed.
			let vs = i;
			let ve = prelude.length;
			while (vs < ve && A.type(prelude[vs]) === NodeType.Whitespace) vs++;
			while (ve > vs && A.type(prelude[ve - 1]) === NodeType.Whitespace) ve--;
			(customMediaDefs || (customMediaDefs = new Map())).set(
				name,
				classifyCustomMedia(prelude, vs, ve)
			);
			(customDefinitionRanges || (customDefinitionRanges = new Map())).set(
				name,
				[start, end]
			);
		};

		/**
		 * Classify one `@custom-media` value against the live AST.
		 * @param {readonly AstNode[]} prelude the defining at-rule's prelude
		 * @param {number} vs first value token
		 * @param {number} ve one past the last value token
		 * @returns {CustomMediaDefinition} what the value is, aliases unresolved
		 */
		const classifyCustomMedia = (prelude, vs, ve) => {
			if (vs >= ve) return CUSTOM_MEDIA_UNSUPPORTED;
			const extra = { hasExtra: false };

			let hasComma = false;
			for (let k = vs; k < ve; k++) {
				if (A.type(prelude[k]) === NodeType.Comma) {
					hasComma = true;
					break;
				}
			}

			if (!hasComma) {
				const first = prelude[vs];
				const valueText = input.slice(A.start(first), A.end(prelude[ve - 1]));
				// A `(--x)` standing alone is this value spelled as another name.
				if (ve - vs === 1 && A.type(first) === NodeType.SimpleBlock) {
					const nested = loneDashedIdentOfBlock(first, extra);
					if (nested !== undefined && !extra.hasExtra) {
						return { kind: "alias", name: nested };
					}
				}
				// A reference anywhere else is captured as a `@media` prelude is, and
				// folded once every name it reads is known.
				if (hasCustomMediaRef(prelude, vs, ve)) {
					/** @type {CustomMediaUse[]} */
					const uses = [];
					const node = captureMediaQuery(prelude, vs, ve, uses);
					for (const use of uses) {
						if (use.invalid) return CUSTOM_MEDIA_UNSUPPORTED;
					}
					return { kind: "query", node, uses };
				}
				if (A.type(first) === NodeType.SimpleBlock) {
					return { kind: "condition", text: valueText };
				}
				if (A.type(first) !== NodeType.Ident) return CUSTOM_MEDIA_UNSUPPORTED;
				const s = A.start(first);
				const e = A.end(first);
				if (ve - vs === 1) {
					if (rangeAsciiCaseInsensitiveMatch(input, s, e, "true")) {
						return CUSTOM_MEDIA_TRUE;
					}
					if (rangeAsciiCaseInsensitiveMatch(input, s, e, "false")) {
						return CUSTOM_MEDIA_FALSE;
					}
				}
				if (rangeAsciiCaseInsensitiveMatch(input, s, e, "not")) {
					// `not (...)` is a media condition (wrap so it stays a media-in-parens);
					// `not <type>` is a media type.
					let j = vs + 1;
					while (j < ve && A.type(prelude[j]) === NodeType.Whitespace) j++;
					if (j < ve && A.type(prelude[j]) === NodeType.SimpleBlock) {
						return { kind: "condition", text: `(${valueText})` };
					}
					return { kind: "type", text: valueText };
				}
				// `screen`, `only screen`, `screen and (...)`, ...
				return { kind: "type", text: valueText };
			}

			// Comma list -> `(seg1 or seg2 ...)`; supported only when every segment is a
			// media-in-parens (or a name standing for one).
			/** @type {({ text: string } | { alias: string } | { query: CustomMediaQuery })[]} */
			const parts = [];
			let ok = true;
			/** @type {AstNode[]} */
			let seg = [];
			const flush = () => {
				let a = 0;
				let b = seg.length;
				while (a < b && A.type(seg[a]) === NodeType.Whitespace) a++;
				while (b > a && A.type(seg[b - 1]) === NodeType.Whitespace) b--;
				if (a >= b) {
					ok = false;
					return;
				}
				const f = seg[a];
				const text = input.slice(A.start(f), A.end(seg[b - 1]));
				if (b - a === 1 && A.type(f) === NodeType.SimpleBlock) {
					const nested = loneDashedIdentOfBlock(f, extra);
					if (extra.hasExtra) ok = false;
					else if (nested === undefined) parts.push({ text });
					else parts.push({ alias: nested });
					return;
				}
				// Any other condition is one group in the `or`; a media type is none.
				if (
					A.type(f) !== NodeType.SimpleBlock &&
					!(
						A.type(f) === NodeType.Ident &&
						rangeAsciiCaseInsensitiveMatch(input, A.start(f), A.end(f), "not")
					)
				) {
					ok = false;
					return;
				}
				if (!hasCustomMediaRef(seg, a, b)) {
					parts.push({ text: `(${text})` });
					return;
				}
				/** @type {CustomMediaUse[]} */
				const uses = [];
				const node = captureMediaCondition(seg, a, b, uses, true);
				if (uses.some((use) => use.invalid)) ok = false;
				else parts.push({ query: { node, uses } });
			};
			for (let k = vs; k < ve; k++) {
				if (A.type(prelude[k]) === NodeType.Comma) {
					flush();
					seg = [];
				} else {
					seg.push(prelude[k]);
				}
			}
			flush();
			return ok ? { kind: "or", parts } : CUSTOM_MEDIA_UNSUPPORTED;
		};

		/**
		 * What a `@custom-media` name resolves to, memoized. An undefined name, a
		 * definition cycle and a value past the module's limit resolve to unsupported
		 * (the use site warns); a read from outside any definition counts as written
		 * unless `check` is set.
		 * @param {string} name the dashed ident
		 * @param {Set<string>} resolving names currently being resolved
		 * @param {boolean=} check only check the value, it is not written out
		 * @returns {CustomMediaValue} what the name resolves to
		 */
		const resolveCustomMediaValue = (name, resolving, check) => {
			const cached = customMediaValues && customMediaValues.get(name);
			if (cached !== undefined) {
				return resolving.size === 0 && !check
					? takeCustomMediaValue(name, cached)
					: cached;
			}
			const def = customMediaDefs && customMediaDefs.get(name);
			if (def === undefined || resolving.has(name)) {
				return CUSTOM_MEDIA_UNSUPPORTED;
			}
			resolving.add(name);
			/** @type {CustomMediaValue} */
			let value;
			if (def.kind === "alias") {
				const inner = resolveCustomMediaValue(def.name, resolving);
				// A media type cannot sit in parens, so a name standing for one is no value.
				value = inner.kind === "type" ? CUSTOM_MEDIA_UNSUPPORTED : inner;
			} else if (def.kind === "or") {
				/** @type {string[]} */
				const texts = [];
				let ok = true;
				let anyTrue = false;
				let length = 0;
				for (const part of def.parts) {
					if ("text" in part) {
						texts.push(part.text);
						continue;
					}
					const inner =
						"alias" in part
							? resolveCustomMediaValue(part.alias, resolving)
							: resolveCustomMediaQuery(
									part.query.node,
									part.query.uses,
									resolving
								);
					// A media query list is an `or`, so a constant segment drops out of it.
					if (inner.kind === "boolean") {
						anyTrue = anyTrue || inner.value;
					} else if (inner.kind === "condition") {
						// Writing the parts out as one condition joins their text, so it has to fit.
						length += inner.text.length;
						if (!fitsCustomExpansion(length, name)) {
							ok = false;
							break;
						}
						texts.push(mediaConditionFor(inner.text, "or"));
					} else {
						ok = false;
					}
				}
				value = !ok
					? CUSTOM_MEDIA_UNSUPPORTED
					: anyTrue
						? CUSTOM_MEDIA_TRUE
						: texts.length === 0
							? CUSTOM_MEDIA_FALSE
							: {
									kind: "condition",
									text:
										texts.length === 1 ? texts[0] : `(${texts.join(" or ")})`
								};
			} else if (def.kind === "query") {
				value = resolveCustomMediaQuery(def.node, def.uses, resolving);
			} else {
				value = def;
			}
			resolving.delete(name);
			if (def.kind !== "condition" && def.kind !== "type") {
				value = takeCustomMediaValue(name, value);
			}
			(customMediaValues || (customMediaValues = new Map())).set(name, value);
			return resolving.size === 0 && !check
				? takeCustomMediaValue(name, value)
				: value;
		};

		/**
		 * What a `@custom-media` value reading other names resolves to: the value
		 * folded once each name resolves, or unsupported where one does not.
		 * @param {MediaNode} node the captured value
		 * @param {CustomMediaUse[]} uses the names it reads
		 * @param {Set<string>} resolving names currently being resolved
		 * @returns {CustomMediaValue} what it resolves to
		 */
		const resolveCustomMediaQuery = (node, uses, resolving) => {
			let length = 0;
			for (const use of uses) {
				const inner = resolveCustomMediaValue(use.name, resolving);
				if (
					inner.kind === "unsupported" ||
					(inner.kind === "type" && !use.leading)
				) {
					return CUSTOM_MEDIA_UNSUPPORTED;
				}
				// Folding writes each name out, so their total has to fit too.
				if ("text" in inner) {
					length += inner.text.length;
					if (!fitsCustomExpansion(length, use.name)) {
						return CUSTOM_MEDIA_UNSUPPORTED;
					}
				}
			}
			const folded = foldMediaNode(node, resolving);
			if (typeof folded === "boolean") {
				return folded ? CUSTOM_MEDIA_TRUE : CUSTOM_MEDIA_FALSE;
			}
			// A query led by a media type stands for a type, as one written out does.
			const condition =
				folded.charCodeAt(0) === CC_LEFT_PARENTHESIS ||
				/^not\s*\(/i.test(folded);
			return { kind: condition ? "condition" : "type", text: folded };
		};

		/**
		 * Whether a node is the media keyword `word` (media queries are ASCII
		 * case-insensitive).
		 * @param {AstNode} node candidate node
		 * @param {string} word lower-case keyword
		 * @returns {boolean} true on a match
		 */
		const isMediaKeyword = (node, word) =>
			A.type(node) === NodeType.Ident &&
			rangeAsciiCaseInsensitiveMatch(input, A.start(node), A.end(node), word);

		/**
		 * First significant index in `tokens[from...to)`.
		 * @param {readonly AstNode[]} tokens token list
		 * @param {number} from first index
		 * @param {number} to one past the last index
		 * @returns {number} the trimmed start
		 */
		const mediaTrimStart = (tokens, from, to) => {
			let a = from;
			while (a < to && A.type(tokens[a]) === NodeType.Whitespace) a++;
			return a;
		};

		/**
		 * One past the last significant index in `tokens[from...to)`.
		 * @param {readonly AstNode[]} tokens token list
		 * @param {number} from first index
		 * @param {number} to one past the last index
		 * @returns {number} the trimmed end
		 */
		const mediaTrimEnd = (tokens, from, to) => {
			let b = to;
			while (b > from && A.type(tokens[b - 1]) === NodeType.Whitespace) b--;
			return b;
		};

		/**
		 * The source text spanned by `tokens[from...to)`.
		 * @param {readonly AstNode[]} tokens token list
		 * @param {number} from first index
		 * @param {number} to one past the last index
		 * @returns {string} the source slice
		 */
		const mediaText = (tokens, from, to) =>
			input.slice(A.start(tokens[from]), A.end(tokens[to - 1]));

		// One flag object for the whole parse: `loneDashedIdentOfBlock` writes it and
		// every caller reads it back before the next call.
		const mediaExtra = { hasExtra: false };

		/**
		 * Whether any `(--name)` reference is reachable inside `node`. `childAt` walks
		 * the children without materializing the list.
		 * @param {AstNode} node a block or function node
		 * @returns {boolean} true when a reference is present
		 */
		const hasCustomMediaRefIn = (node) => {
			const count = A.childCount(node);
			for (let k = 0; k < count; k++) {
				const child = A.child(k, node);
				const type = A.type(child);
				if (type !== NodeType.SimpleBlock && type !== NodeType.Function) {
					continue;
				}
				if (
					type === NodeType.SimpleBlock &&
					loneDashedIdentOfBlock(child, mediaExtra) !== undefined
				) {
					return true;
				}
				if (hasCustomMediaRefIn(child)) return true;
			}
			return false;
		};

		/**
		 * Whether any `(--name)` reference is reachable in `tokens[from...to)`. Cheap
		 * enough to run over every `@media` prelude so one without a reference builds
		 * no tree at all.
		 * @param {readonly AstNode[]} tokens token list
		 * @param {number} from first index
		 * @param {number} to one past the last index
		 * @returns {boolean} true when a reference is present
		 */
		const hasCustomMediaRef = (tokens, from, to) => {
			for (let i = from; i < to; i++) {
				const node = tokens[i];
				const type = A.type(node);
				if (type !== NodeType.SimpleBlock && type !== NodeType.Function) {
					continue;
				}
				if (
					type === NodeType.SimpleBlock &&
					loneDashedIdentOfBlock(node, mediaExtra) !== undefined
				) {
					return true;
				}
				if (hasCustomMediaRefIn(node)) return true;
			}
			return false;
		};

		/**
		 * Capture one `<media-in-parens>` - a reference to a custom media name, a
		 * parenthesised sub-condition, or an opaque feature test.
		 * @param {readonly AstNode[]} tokens token list
		 * @param {number} from first index
		 * @param {number} to one past the last index
		 * @param {boolean} leading whether the term starts a top-level query
		 * @param {CustomMediaUse[]} uses the prelude's use list, appended to
		 * @param {MediaSlot} slot what the term is joined to
		 * @returns {MediaNode} the captured term
		 */
		const captureMediaInParens = (tokens, from, to, leading, uses, slot) => {
			const a = mediaTrimStart(tokens, from, to);
			const b = mediaTrimEnd(tokens, a, to);
			if (a >= b) return { kind: "text", text: "" };
			const text = mediaText(tokens, a, b);
			if (b - a !== 1 || A.type(tokens[a]) !== NodeType.SimpleBlock) {
				return { kind: "text", text };
			}
			const block = tokens[a];
			const name = loneDashedIdentOfBlock(block, mediaExtra);
			if (name !== undefined) {
				const use = {
					name,
					start: A.start(block),
					end: A.end(block),
					invalid: mediaExtra.hasExtra,
					leading,
					slot
				};
				uses.push(use);
				return { kind: "ref", text, use };
			}
			const children = A.children(block);
			const inner = captureMediaCondition(
				children,
				0,
				children.length,
				uses,
				true
			);
			return inner.kind === "text"
				? { kind: "text", text }
				: { kind: "group", operand: inner };
		};

		/**
		 * Capture a `<media-condition>` - `not <in-parens>`, or an `and` / `or` chain
		 * of them (CSS never mixes the two at one level).
		 * @param {readonly AstNode[]} tokens token list
		 * @param {number} from first index
		 * @param {number} to one past the last index
		 * @param {CustomMediaUse[]} uses the prelude's use list, appended to
		 * @param {boolean} alone whether nothing outside joins the condition
		 * @returns {MediaNode} the captured condition
		 */
		const captureMediaCondition = (tokens, from, to, uses, alone) => {
			const a = mediaTrimStart(tokens, from, to);
			const b = mediaTrimEnd(tokens, a, to);
			if (a >= b) return { kind: "text", text: "" };
			if (isMediaKeyword(tokens[a], "not")) {
				return {
					kind: "not",
					operand: captureMediaInParens(tokens, a + 1, b, false, uses, "or")
				};
			}
			let isOr = false;
			let single = true;
			for (let i = a; i < b; i++) {
				if (isMediaKeyword(tokens[i], "or")) isOr = true;
				if (
					isMediaKeyword(tokens[i], "and") ||
					isMediaKeyword(tokens[i], "or")
				) {
					single = false;
				}
			}
			/** @type {MediaSlot} */
			const slot = single && alone ? "alone" : isOr ? "or" : "and";
			/** @type {MediaNode[]} */
			const terms = [];
			let start = a;
			for (let i = a; i <= b; i++) {
				if (
					i !== b &&
					!isMediaKeyword(tokens[i], "and") &&
					!isMediaKeyword(tokens[i], "or")
				) {
					continue;
				}
				terms.push(
					captureMediaInParens(tokens, start, i, start === a, uses, slot)
				);
				start = i + 1;
			}
			if (terms.length === 1) return terms[0];
			return { kind: "chain", isOr, terms };
		};

		/**
		 * Capture one `<media-query>` - a bare condition, or a media type with an
		 * optional `and` chain after it.
		 * @param {readonly AstNode[]} tokens token list
		 * @param {number} from first index
		 * @param {number} to one past the last index
		 * @param {CustomMediaUse[]} uses the prelude's use list, appended to
		 * @returns {MediaNode} the captured query
		 */
		const captureMediaQuery = (tokens, from, to, uses) => {
			const a = mediaTrimStart(tokens, from, to);
			const b = mediaTrimEnd(tokens, a, to);
			if (a >= b) return { kind: "text", text: "" };
			const rest = mediaTrimStart(tokens, a + 1, b);
			const startsWithType =
				A.type(tokens[a]) === NodeType.Ident &&
				(!isMediaKeyword(tokens[a], "not") ||
					rest >= b ||
					A.type(tokens[rest]) !== NodeType.SimpleBlock);
			if (!startsWithType) {
				return captureMediaCondition(tokens, a, b, uses, true);
			}
			// `[not | only]? <type> [and <condition-without-or>]?` - the type itself is
			// never constant, so only the `and` chain after it can fold.
			let split = b;
			for (let i = a; i < b; i++) {
				if (isMediaKeyword(tokens[i], "and")) {
					split = i;
					break;
				}
			}
			return {
				kind: "typed",
				text: mediaText(tokens, a, mediaTrimEnd(tokens, a, split)),
				rest:
					split === b
						? null
						: captureMediaCondition(tokens, split + 1, b, uses, false)
			};
		};

		/**
		 * Record one `@media` prelude, the custom-media references inside it, and the
		 * boolean shape needed to fold it once the references resolve.
		 * @param {AtRule} at the `@media` at-rule
		 */
		const collectMediaQuery = (at) => {
			const prelude = A.children(at);
			const start = mediaTrimStart(prelude, 0, prelude.length);
			const end = mediaTrimEnd(prelude, start, prelude.length);
			if (start >= end || !hasCustomMediaRef(prelude, start, end)) return;
			/** @type {CustomMediaUse[]} */
			const uses = [];
			/** @type {MediaNode[]} */
			const queries = [];
			let queryStart = start;
			for (let i = start; i <= end; i++) {
				if (i !== end && A.type(prelude[i]) !== NodeType.Comma) continue;
				queries.push(captureMediaQuery(prelude, queryStart, i, uses));
				queryStart = i + 1;
			}
			if (uses.length === 0) return;
			(customMediaQueries || (customMediaQueries = [])).push({
				queries,
				start: A.start(prelude[start]),
				end: A.end(prelude[end - 1]),
				uses
			});
		};

		/**
		 * Fold a captured media node against the resolved definitions. A reference the
		 * resolver could not classify keeps its source text, so it prints as authored.
		 * @param {MediaNode} node the captured node
		 * @param {Set<string>} resolving names currently being resolved
		 * @returns {boolean | string} the constant, or the node's text
		 */
		const foldMediaNode = (node, resolving) => {
			switch (node.kind) {
				case "text":
					return node.text;
				case "ref": {
					let value = resolveCustomMediaValue(node.use.name, resolving, true);
					if (node.use.invalid) return node.text;
					if (value.kind === "boolean") return value.value;
					// Only a use written out takes its length from the limit.
					if (value.kind === "type" && !node.use.leading) return node.text;
					if (resolving.size === 0) {
						value = takeCustomMediaValue(node.use.name, value);
					}
					if (value.kind === "condition") {
						return mediaConditionFor(value.text, node.use.slot);
					}
					if (value.kind === "type") return value.text;
					return node.text;
				}
				case "group": {
					const inner = foldMediaNode(node.operand, resolving);
					return typeof inner === "boolean" ? inner : `(${inner})`;
				}
				case "not": {
					const operand = foldMediaNode(node.operand, resolving);
					return typeof operand === "boolean" ? !operand : `not ${operand}`;
				}
				case "chain": {
					/** @type {string[]} */
					const kept = [];
					for (const term of node.terms) {
						const folded = foldMediaNode(term, resolving);
						if (folded === node.isOr) return node.isOr;
						if (typeof folded !== "boolean") kept.push(folded);
					}
					if (kept.length === 0) return !node.isOr;
					if (kept.length === 1) return kept[0];
					return kept.join(node.isOr ? " or " : " and ");
				}
				default: {
					if (node.rest === null) return node.text;
					const rest = foldMediaNode(node.rest, resolving);
					if (rest === false) return false;
					if (rest === true) return node.text;
					return `${node.text} and ${rest}`;
				}
			}
		};

		/**
		 * Fold a whole `@media` prelude. A query that is always false leaves the list;
		 * one that is always true makes the list match everywhere (`all`), and a list
		 * with nothing left matches nowhere (`not all`).
		 * @param {MediaNode[]} queries the prelude's captured queries
		 * @param {Set<string>} resolving names currently being resolved
		 * @returns {string} the folded prelude
		 */
		const foldMediaPrelude = (queries, resolving) => {
			/** @type {string[]} */
			const kept = [];
			for (const query of queries) {
				const folded = foldMediaNode(query, resolving);
				if (folded === true) return "all";
				if (folded !== false && folded !== "") kept.push(folded);
			}
			return kept.length === 0 ? "not all" : kept.join(", ");
		};

		/**
		 * Collect one `@custom-selector :--name <selector-list>` definition (last-wins) and drop the rule.
		 * @param {AtRule} at the `@custom-selector` at-rule
		 */
		const collectCustomSelector = (at) => {
			const start = A.start(at);
			const end = A.end(at);
			const ruleEnd = input.charCodeAt(end) === CC_SEMICOLON ? end + 1 : end;
			module.addPresentationalDependency(
				new ConstDependency("", [start, ruleEnd])
			);

			const prelude = A.children(at);
			let i = 0;
			while (i < prelude.length && A.type(prelude[i]) === NodeType.Whitespace) {
				i++;
			}
			if (i + 1 >= prelude.length || A.type(prelude[i]) !== NodeType.Colon) {
				return;
			}
			const nameNode = prelude[i + 1];
			if (
				A.type(nameNode) !== NodeType.Ident ||
				A.end(prelude[i]) !== A.start(nameNode)
			) {
				return;
			}
			const name = A.source(nameNode);
			if (!isDashedIdentifier(name)) return;
			const list = input.slice(A.end(nameNode), end).trim();
			if (list.length === 0) return;
			(customSelectorDefs || (customSelectorDefs = new Map())).set(name, list);
			(customDefinitionRanges || (customDefinitionRanges = new Map())).set(
				`:${name}`,
				[start, end]
			);
		};

		/**
		 * Record every `:--name` custom-selector reference in a selector prelude (recursing into `:is(...)` etc.) for post-walk expansion. A `:--name` is a colon immediately followed by a dashed ident.
		 * @param {readonly AstNode[]} tokens selector prelude (or nested) tokens
		 */
		const scanCustomSelectorUses = (tokens) => {
			for (let k = 0; k < tokens.length; k++) {
				const t = tokens[k];
				const tt = A.type(t);
				if (tt === NodeType.Colon) {
					const next = tokens[k + 1];
					if (
						next &&
						A.type(next) === NodeType.Ident &&
						A.end(t) === A.start(next) &&
						isDashedIdentifier(A.source(next))
					) {
						(customSelectorUses || (customSelectorUses = [])).push({
							name: A.source(next),
							start: A.start(t),
							end: A.end(next)
						});
					}
				} else if (tt === NodeType.Function || tt === NodeType.SimpleBlock) {
					scanCustomSelectorUses(A.children(t));
				}
			}
		};

		/**
		 * The selector list a `@custom-selector` name stands for, each name it reads
		 * written as `:is(...)` in turn, memoized; undefined when unknown, on a cycle
		 * or past the module's limit. A read from outside any definition counts as written.
		 * @param {string} name the dashed ident
		 * @param {Set<string>} resolving names currently being resolved
		 * @returns {string | undefined} the list
		 */
		const resolveCustomSelector = (name, resolving) => {
			const cached = customSelectorValues && customSelectorValues.get(name);
			if (cached !== undefined) {
				return cached === null ||
					(resolving.size === 0 &&
						!takeCustomExpansion(cached.length, `:${name}`))
					? undefined
					: cached;
			}
			const list = customSelectorDefs && customSelectorDefs.get(name);
			if (list === undefined || resolving.has(name)) return undefined;
			resolving.add(name);
			/** @type {string | null} */
			let written = "";
			let at = 0;
			for (const found of customSelectorNames(list)) {
				if (!customSelectorDefs || !customSelectorDefs.has(found.name)) {
					continue;
				}
				const inner = resolveCustomSelector(found.name, resolving);
				if (
					inner === undefined ||
					!fitsCustomExpansion(written.length + inner.length, `:${name}`)
				) {
					written = null;
					break;
				}
				written += `${list.slice(at, found.start)}:is(${inner})`;
				at = found.end;
			}
			if (written !== null) written += list.slice(at);
			if (
				written !== null &&
				!takeCustomExpansion(written.length, `:${name}`)
			) {
				written = null;
			}
			resolving.delete(name);
			(customSelectorValues || (customSelectorValues = new Map())).set(
				name,
				written
			);
			return written === null ||
				(resolving.size === 0 &&
					!takeCustomExpansion(written.length, `:${name}`))
				? undefined
				: written;
		};

		/**
		 * Rewrite the collected `@custom-media` / `@custom-selector` uses now that all (possibly later-defined) definitions are known; warns on invalid, unknown, or media-type-in-a-non-leading-position custom-media uses.
		 */
		const resolveCustomMediaAndSelectors = () => {
			if (customMediaQueries) {
				/** @type {Set<string>} */
				const resolving = new Set();
				for (const query of customMediaQueries) {
					let hasBoolean = false;
					for (const use of query.uses) {
						if (use.invalid) {
							this._emitWarning(
								state,
								getCssCustomMediaWarning(),
								`Custom media query '${use.name}' must be used in a boolean context`,
								locConverter,
								use.start,
								use.end
							);
							continue;
						}
						// The rewrite below reads it again and takes its length then.
						const value = resolveCustomMediaValue(use.name, resolving, true);
						if (value.kind === "unsupported") {
							this._emitWarning(
								state,
								getCssCustomMediaWarning(),
								customMediaDefs && customMediaDefs.has(use.name)
									? `Custom media query '${use.name}' has a value that cannot be resolved and was left as written`
									: `Unknown custom media query '${use.name}'`,
								locConverter,
								use.start,
								use.end
							);
						} else if (value.kind === "boolean") {
							hasBoolean = true;
						} else if (value.kind === "type" && !use.leading) {
							this._emitWarning(
								state,
								getCssCustomMediaWarning(),
								`Custom media query '${use.name}' resolves to a media type and can only be used at the start of a media query`,
								locConverter,
								use.start,
								use.end
							);
						}
					}
					// `true` / `false` have no `<media-in-parens>` spelling, so a prelude
					// holding one is rewritten whole - every other use in it folds with it.
					if (hasBoolean) {
						module.addPresentationalDependency(
							new ConstDependency(foldMediaPrelude(query.queries, resolving), [
								query.start,
								query.end
							])
						);
						continue;
					}
					for (const use of query.uses) {
						if (use.invalid) continue;
						let value = resolveCustomMediaValue(use.name, resolving, true);
						if (value.kind === "type" && !use.leading) continue;
						value = takeCustomMediaValue(use.name, value);
						if (value.kind === "condition" || value.kind === "type") {
							module.addPresentationalDependency(
								new ConstDependency(
									value.kind === "condition"
										? mediaConditionFor(value.text, use.slot)
										: value.text,
									[use.start, use.end]
								)
							);
						}
					}
				}
			}
			/** @type {Map<string, boolean>} */
			const closedLists = new Map();
			for (const use of customSelectorUses || []) {
				const list = resolveCustomSelector(use.name, new Set());
				if (list === undefined) continue;
				// A list that ends inside a string, comment, block or escape would
				// run past its `:is(...)` into the rules after it.
				let closed = closedLists.get(use.name);
				if (closed === undefined) {
					closed = closeAtEof(list) === list;
					closedLists.set(use.name, closed);
				}
				if (!closed) {
					this._emitWarning(
						state,
						getCssCustomSelectorWarning(),
						`Custom selector '${use.name}' has a value that cannot be resolved and was left as written`,
						locConverter,
						use.start,
						use.end
					);
					continue;
				}
				module.addPresentationalDependency(
					new ConstDependency(`:is(${list})`, [use.start, use.end])
				);
			}
		};

		/**
		 * Export the localizable idents / strings in a known property's value (`animation-name: foo`, grid line-names / template-areas, ...). Top-level only, except `grid-template` recurses into `repeat(...)` and `[line-name]` blocks.
		 * @param {Declaration} decl the declaration
		 * @param {string} declPropertyName the vendor-stripped, lower-cased property name
		 * @returns {void}
		 */
		const emitKnownPropertyExports = (decl, declPropertyName) => {
			/** @type {Record<string, number>} */
			let parsedKeywords = Object.create(null);
			const isGridProperty = declPropertyName.startsWith("grid");
			// Only `view-transition-*` and `counter-*` legitimately take a dashed-ident value; other known properties keep the historical plain-ident handling.
			const isViewTransitionProperty =
				declPropertyName.startsWith("view-transition");
			const isCounterProperty = declPropertyName.startsWith("counter-");
			const isGridTemplate = isGridProperty
				? declPropertyName === "grid" ||
					declPropertyName === "grid-template" ||
					declPropertyName === "grid-template-columns" ||
					declPropertyName === "grid-template-rows"
				: false;
			const keywords =
				/** @type {Map<string, number>} */
				(knownProperties.get(declPropertyName));
			currentDeclWalkedFunction = isCounterProperty ? "reversed" : "";
			currentDeclWalksLineNames = isGridTemplate;
			let afterExclamation = false;
			/**
			 * Emit the ICSS export for one collected name span (a quoted string drops its delimiters). Called inline during the walk so no intermediate `values` array / per-name tuples are allocated.
			 * @param {number} start name start offset
			 * @param {number} end name end offset
			 * @param {boolean=} isString whether the span is a quoted string
			 * @returns {void}
			 */
			const emit = (start, end, isString) => {
				const { line: sl, column: sc } = locConverter.get(start);
				const { line: el, column: ec } = locConverter.get(end);
				const name = unescapeRange(
					isString ? start + 1 : start,
					isString ? end - 1 : end
				);
				// Only grid-line names are declaration sites here; property-value references (`animation: foo`) are usages.
				/** @type {Value} */
				let reexport = getReexport(name);
				// The `-start` / `-end` a local line adds to the import it follows.
				let suffix = "";
				if (isGridProperty && reexport === name && icssDefinitions.size !== 0) {
					// `area-start` is a line of an imported `area`, so it follows that import;
					// shortest suffix first, as `a-start-end` is a line of an imported `a-start`.
					for (let prefix = name; ;) {
						const cut = prefix.endsWith("-start")
							? 6
							: prefix.endsWith("-end")
								? 4
								: 0;
						if (cut === 0 || prefix.length <= cut) break;
						prefix = prefix.slice(0, -cut);
						const areaReexport = getReexport(prefix);
						if (Array.isArray(areaReexport)) {
							reexport = areaReexport;
							suffix = name.slice(prefix.length);
							break;
						}
					}
				}
				if (isGridProperty && Array.isArray(reexport)) {
					// The property rides along: its keywords stay text when inlined.
					reexport = [
						reexport[0],
						reexport[1],
						reexport[2],
						declPropertyName,
						suffix
					];
				}
				addCssExport(
					sl,
					sc,
					el,
					ec,
					name,
					reexport,
					[start, end],
					true,
					CssIcssExportDependency.EXPORT_MODE.ONCE,
					isGridProperty
						? CssIcssExportDependency.EXPORT_TYPE.GRID_CUSTOM_IDENTIFIER
						: CssIcssExportDependency.EXPORT_TYPE.NORMAL
				);
				if (isGridProperty) recordDeclaration("grid identifier");
			};
			// Collect idents/strings to export - top-level only, except grid-template recurses (`[line-name]` blocks live in `repeat(...)`).
			/** @type {(cvs: AstNode[]) => void} */
			const walkExports = (cvs) => {
				for (const cv of cvs) {
					switch (A.type(cv)) {
						case NodeType.Comma:
							parsedKeywords = Object.create(null);
							break;
						case NodeType.Delim:
							afterExclamation = A.source(cv) === "!";
							break;
						case NodeType.Ident: {
							if (isGridTemplate) break;
							if (afterExclamation) {
								afterExclamation = false;
								break;
							}
							const identifier = A.source(cv);
							// `view-transition-name: --foo` / `counter-reset: --foo` - a dashed name scopes as a custom property under `dashedIdents`, not as a plain ident export.
							if (
								(isViewTransitionProperty || isCounterProperty) &&
								isDashedIdentifier(identifier)
							) {
								if (this.options.dashedIdents) {
									emitDashedIdentExport(A.start(cv), A.end(cv));
								}
								break;
							}
							const def =
								icssDefinitions.size === 0
									? undefined
									: icssDefinitions.get(identifier);
							let resolved = identifier;
							if (def !== undefined) {
								if (def.importName && isGridProperty) {
									// The template resolves it, to scope it with its `-<name>` suffix.
									emit(A.start(cv), A.end(cv));
									break;
								}
								if (def.importName) {
									// The property rides along: its keywords stay unscoped.
									const reference = /** @type {string[]} */ (
										getReexport(identifier)
									);
									addResolvedExport(
										identifier,
										A.start(cv),
										A.end(cv),
										CssIcssExportDependency.EXPORT_MODE.RESOLVED_REFERENCE,
										[reference[0], reference[1], reference[2], declPropertyName]
									);
									break;
								}
								// `@value` resolves first: what isn't still a name, or is now a
								// keyword, is substituted as is rather than scoped.
								resolved =
									typeof def.value === "string" ? def.value.trim() : "";
								if (!isSimpleIdentifier(resolved)) {
									emitICSSSymbol(identifier, A.start(cv), A.end(cv));
									break;
								}
							}
							// Values are almost always lowercase already - avoid the copy.
							const keyword = toLowerCaseIfNeeded(resolved);
							parsedKeywords[keyword] =
								typeof parsedKeywords[keyword] !== "undefined"
									? parsedKeywords[keyword] + 1
									: 0;
							const limit = keywords.get(keyword);
							if (limit !== undefined && parsedKeywords[keyword] < limit) {
								if (def !== undefined) {
									emitICSSSymbol(identifier, A.start(cv), A.end(cv));
								}
								break;
							}
							emit(A.start(cv), A.end(cv));
							break;
						}
						case NodeType.String: {
							if (
								declPropertyName === "animation" ||
								declPropertyName === "animation-name"
							) {
								emit(A.start(cv), A.end(cv), true);
							} else if (
								declPropertyName === "grid" ||
								declPropertyName === "grid-template" ||
								declPropertyName === "grid-template-areas"
							) {
								// Raw offsets: a match index into the unescaped text would
								// slide the replaced range past every escape before it.
								const names = gridAreaNames(
									source,
									A.start(cv) + 1,
									A.end(cv) - 1
								);
								for (const [nameStart, nameEnd] of names) {
									emit(nameStart, nameEnd, false);
								}
							}
							break;
						}
						case NodeType.SimpleBlock: {
							/** @type {SimpleBlock} */
							const block = cv;
							if (A.value(block) === "[") {
								// Collect identifiers until the first non-ident token (`<line-names> = '[' <custom-ident>* ']'`).
								for (const inner of A.children(block)) {
									if (A.type(inner) === NodeType.Whitespace) continue;
									if (A.type(inner) !== NodeType.Ident) break;
									emit(A.start(inner), A.end(inner));
								}
							} else if (isGridTemplate) {
								walkExports(A.children(block));
							}
							break;
						}
						case NodeType.Function:
							// `repeat(...)` line names, and the `counter-reset: reversed(name)` wrapper - but not `local()`/`global()`, whose idents the value visitors own.
							if (
								isGridTemplate ||
								(isCounterProperty &&
									asciiCaseInsensitiveMatch(A.name(cv), "reversed"))
							) {
								walkExports(A.children(cv));
							}
							break;
						// Other types carry no ICSS-export information.
					}
				}
			};
			walkExports(A.children(decl));
		};

		/**
		 * Pure-mode: mark the at-rule local when its prelude names a local `@keyframes` / `@counter-style` / `@container` identifier (or a `:local(...)` function), so the rule isn't flagged impure. `@container` ignores the `none`/`and`/`or`/`not` keywords.
		 * @param {AtRule} at the at-rule
		 * @param {boolean} isKeyframes whether it's `@keyframes`
		 * @param {boolean} isCounterStyle whether it's `@counter-style`
		 * @param {boolean} isContainer whether it's `@container`
		 * @returns {void}
		 */
		const markPureFromAtRulePrelude = (
			at,
			isKeyframes,
			isCounterStyle,
			isContainer
		) => {
			const acceptIdent = isKeyframes || isCounterStyle || isContainer;
			const acceptString = isKeyframes;
			for (const cv of A.children(at)) {
				const cvType = A.type(cv);
				if (cvType === NodeType.Whitespace) continue;
				if (cvType === NodeType.String) {
					if (acceptString) pure.markLocal();
					break;
				}
				if (cvType === NodeType.Ident) {
					if (!acceptIdent) break;
					if (
						isContainer &&
						isContainerKeyword(source, A.start(cv), A.end(cv))
					) {
						continue;
					}
					pure.markLocal();
					break;
				}
				if (cvType === NodeType.Function) {
					if (asciiCaseInsensitiveMatch(A.name(cv), "local")) {
						pure.markLocal();
					}
					break;
				}
			}
		};

		// Start of the last top-level rule: only it can run to the end of the
		// input still open, so only it is checked for that.
		let lastTopLevelStart = 0;

		// Drive the walk through SourceProcessor: structural enter / exit map to the `walkAst...Enter` / `...Exit` halves; value visitors handle url / ICSS / local-global.
		/** @type {VisitorMap} */
		const visitors = {
			[NodeType.Comment]: commentVisitor,
			[NodeType.AtRule]: {
				// At-rule enter: scope save, name dispatch, prelude value context, pure-block push.
				enter: (path) => {
					const node = path.node;
					const at = node;
					const topLevel = path.parent === null;
					if (topLevel) lastTopLevelStart = A.start(at);
					currentUrlRecovery = false;
					advanceCommentCursor(A.start(at));
					const savedAnchor = currentRule.hasLocalAnchor;
					// Rollback point: nested walks append to the shared list; the exit
					// truncates back to this length (no per-rule copy).
					const savedLocalIdentifierCount = currentRule.localIdentifiers.length;
					// The body inherits the enclosing rule's mode; a `@scope` prelude may change it.
					const savedModeData = modeData;
					const name = `@${toLowerCaseIfNeeded(A.name(at))}`;
					if (name === "@layer") layerRules++;
					// The dispatch below is the only place a prelude is rewritten ahead
					// of the value visitors, so the marks live exactly as long as it.
					if (handledPreludeIdents.size !== 0) handledPreludeIdents.clear();
					trackingPreludeIdents = true;
					switch (name) {
						case "@namespace": {
							this._emitWarning(
								state,
								getUnsupportedFeatureWarning(),
								"'@namespace' is not supported in bundled CSS",
								locConverter,
								A.start(at),
								A.endOf(Part.name, at)
							);
							break;
						}
						case "@charset": {
							if (/** @type {CssModule} */ (module).exportType !== "style") {
								const atEnd = A.end(at);
								const atRuleEnd =
									source.charCodeAt(atEnd) === CC_SEMICOLON ? atEnd + 1 : atEnd;
								const dep = new ConstDependency("", [A.start(at), atRuleEnd]);
								module.addPresentationalDependency(dep);
								const string = A.children(at).find(
									(v) => A.type(v) !== NodeType.Whitespace
								);
								// only an encoding label is a charset; anything else is ignored
								const label =
									string && A.type(string) === NodeType.String
										? source.slice(A.start(string) + 1, A.end(string) - 1)
										: "";
								// a byte order mark the file starts with wins over the rule
								if (
									CHARSET_LABEL_REGEXP.test(label) &&
									module.buildInfo.charset === undefined
								) {
									module.buildInfo.charset = label.toLowerCase();
								}
							}
							break;
						}
						case "@import": {
							handleImportAtRule(at, topLevel);
							break;
						}
						case "@layer": {
							if (
								topLevel &&
								allowImport &&
								A.startOf(Part.block, at) === -1 &&
								source.charCodeAt(A.end(at)) === CC_SEMICOLON
							) {
								layerStatements.push([
									A.start(at),
									skipWhiteLine(input, A.end(at) + 1),
									A.endOf(Part.name, at),
									A.end(at)
								]);
							}
							break;
						}
						case "@custom-media": {
							if (mayHaveCustomMedia) collectCustomMedia(at);
							break;
						}
						case "@custom-selector": {
							if (mayHaveCustomSelectors) collectCustomSelector(at);
							break;
						}
						case "@media": {
							if (mayHaveCustomMedia) collectMediaQuery(at);
							break;
						}
						default: {
							if (!isModules) break;
							if (name === "@value") {
								handleValueAtRule(at);
								break;
							} else if (
								this.options.animation &&
								OPTIONALLY_VENDOR_PREFIXED_KEYFRAMES_AT_RULE.test(name)
							) {
								processLocalAtRule(
									at,
									{
										string: mode === "local",
										identifier: mode === "local"
									},
									"@keyframes"
								);
							} else if (
								this.options.customIdents &&
								name === "@counter-style"
							) {
								processLocalAtRule(
									at,
									{
										identifier: mode === "local"
									},
									"@counter-style"
								);
							} else if (this.options.container && name === "@container") {
								processLocalAtRule(
									at,
									{
										identifier: mode === "local" ? /^(none|and|or|not)$/ : false
									},
									"@container"
								);
							}
						}
					}

					// `@scope (.x) to (.y)` - walk the prelude as a selector list.
					if (
						isModules &&
						asciiCaseInsensitiveMatch(A.name(at), "scope") &&
						A.children(at).length > 0
					) {
						walkSelectorList(
							A.children(at),
							/** @type {"local" | "global"} */ (
								mode === "local" ? "local" : "global"
							)
						);
					}
					trackingPreludeIdents = false;

					// Prelude value-visitor context; AST-handled at-rules emit their own deps so they're excluded from the local() / global() / ICSS walks.
					const effectiveLocalMode = isEffectivelyLocal();
					const isProcessedByLocalAtRule = isLocalHandledAtRule(name);
					currentStructural = at;
					currentAtRuleName = name;
					currentDeclCounterActive = false;
					dashed.active = false;
					// `@import` url() is the import target - only walk its prelude for url deps on malformed-import recovery.
					if (this.options.url && (name !== "@import" || currentUrlRecovery)) {
						lastTokenEndForComments = A.endOf(Part.name, at);
					}
					// Dashed-ident scoping over the prelude (the Ident / Function visitors emit).
					dashed.active = Boolean(
						this.options.dashedIdents &&
						isModules &&
						!isProcessedByLocalAtRule &&
						effectiveLocalMode &&
						!(mayHaveCustomMedia && name === "@media")
					);
					dashed.emit = dashed.active;

					// Pure-mode: `@keyframes` / `@counter-style` / `@container` bodies are marked skip / treat-as-leaf.
					let atSkipChildren = false;
					let atTreatAsLeaf = false;
					const isKeyframes =
						OPTIONALLY_VENDOR_PREFIXED_KEYFRAMES_AT_RULE.test(name);
					const isCounterStyle = name === "@counter-style";
					const isContainer = name === "@container";
					if (
						pure.enabled &&
						isModules &&
						isLocalMode() &&
						(isKeyframes || isCounterStyle || isContainer)
					) {
						if (isKeyframes || isCounterStyle) {
							atSkipChildren = true;
							atTreatAsLeaf = true;
						}
						markPureFromAtRulePrelude(
							at,
							isKeyframes,
							isCounterStyle,
							isContainer
						);
					}

					// pure.stack push for block-bearing at-rules (pure-off builds skip
					// the frame object - every consumer inside is a no-op then).
					const atBlockStart = A.startOf(Part.block, at);
					const atHasBlock = atBlockStart !== -1;
					if (pure.enabled && atHasBlock) {
						const isAtRulePrelude = isPureBodyAtRule(name);
						if (isAtRulePrelude) pure.finalizeSelector();
						pure.enterBlock({
							isRulePrelude: isAtRulePrelude,
							treatAsLeaf: atTreatAsLeaf,
							ownSkip: atSkipChildren,
							rule: at,
							preludeStart: A.start(at),
							preludeEnd: atBlockStart
						});
					}

					atRuleStateStack.push({
						savedAnchor,
						savedLocalIdentifierCount,
						savedModeData,
						name,
						hasBlock: atHasBlock,
						fontPreloaded: false
					});
				},
				// At-rule exit: pure-frame finalization, scope restore, top-level reset.
				exit: (path) => {
					const node = path.node;
					const state = atRuleStateStack.pop();
					if (!state) return;
					if (state.hasBlock) pure.exitBlock();
					currentRule.hasLocalAnchor = state.savedAnchor;
					currentRule.localIdentifiers.length = state.savedLocalIdentifierCount;
					modeData = state.savedModeData;
					if (path.parent === null) finishTopLevelRule(node, true);
				}
			},
			[NodeType.QualifiedRule]: {
				// Qualified-rule enter: scope setup, selector + prelude context, pure-block push; `:import` / `:export` bail via `path.skipChildren()`.
				enter: (path) => {
					const node = path.node;
					const rule = node;
					const topLevel = path.parent === null;
					if (topLevel) lastTopLevelStart = A.start(rule);
					advanceCommentCursor(A.start(rule));
					// One prelude materialization per rule, shared by the scans below
					// (null in plain mode, which never reads the array).
					const rulePrelude =
						isModules || mayHaveCustomSelectors ? A.children(rule) : null;
					// `:--name` custom-selector references (dashed idents never collide with the `:import`/`:export` ICSS preludes below).
					if (mayHaveCustomSelectors && rulePrelude !== null) {
						scanCustomSelectorUses(rulePrelude);
					}
					// `:import(...) { ... }` / `:export { ... }` ICSS pseudo-rules are processed inline at top level; nested ones bail out.
					if (isModules && rulePrelude !== null) {
						const firstIdx = nextNonWhitespace(rulePrelude, 0);
						if (
							firstIdx + 1 < rulePrelude.length &&
							A.type(rulePrelude[firstIdx]) === NodeType.Colon
						) {
							const second = rulePrelude[firstIdx + 1];
							const secondType = A.type(second);
							const rawName =
								secondType === NodeType.Ident
									? A.source(second)
									: secondType === NodeType.Function
										? rawNameOf(second)
										: "";
							const isImport = asciiCaseInsensitiveMatch(rawName, "import");
							if (isImport || asciiCaseInsensitiveMatch(rawName, "export")) {
								if (topLevel) {
									const startColon = A.start(rulePrelude[firstIdx]);
									const endAfterBody = processImportOrExport(
										isImport ? 0 : 1,
										second,
										rule
									);
									module.addPresentationalDependency(
										new ConstDependency("", [startColon, endAfterBody])
									);
								}
								// Don't recurse into the body - handled inline above.
								path.skipChildren();
								qualifiedRuleStateStack.push({ bailed: true });
								return;
							}
						}
					}
					// Reset the anchor flag for this rule's body; nested `composes:` sees
					// parent + own class names in the shared identifier list, rolled back
					// by length on exit (no per-rule copy).
					const savedAnchor = currentRule.hasLocalAnchor;
					const savedLocalIdentifierCount = currentRule.localIdentifiers.length;
					currentRule.hasLocalAnchor = false;
					// Composes-state reset between rules (saved / restored around this rule); composesFiles is swapped out and re-created lazily only if this rule composes.
					const savedPrevComposesFile = currentRule.composesPrevFile;
					const savedComposesFiles = currentRule.composesFiles;
					currentRule.composesPrevFile = undefined;
					currentRule.composesFiles = null;
					// A bare `:local` / `:global` covers only its own rule, so a nested or sibling rule starts from the default mode.
					const savedModeData = modeData;
					modeData = undefined;
					qualifiedRuleStateStack.push({
						bailed: false,
						savedAnchor,
						savedLocalIdentifierCount,
						savedPrevComposesFile,
						savedComposesFiles,
						savedModeData
					});
					// Selectors are only CSS-Modules-relevant when `isModules` holds.
					if (isModules && rulePrelude !== null) {
						walkSelectorList(
							rulePrelude,
							/** @type {"local" | "global"} */ (
								mode === "local" ? "local" : "global"
							)
						);
					}
					// A malformed declaration can leave orphan `url(...)` in the prelude - let the url visitor pick those up.
					currentStructural = rule;
					currentDeclCounterActive = false;
					dashed.active = false;
					dashed.emit = false;
					if (this.options.url && A.childCount(rule) > 0) {
						lastTokenEndForComments = A.start(A.child(0, rule));
					}
					// Dashed-ident scoping for the deprecated `--foo: { ... }` custom-property-set syntax (prelude starts with a dashed-ident).
					if (
						this.options.dashedIdents &&
						isModules &&
						rulePrelude !== null &&
						rulePrelude.length > 0
					) {
						const first = rulePrelude[nextNonWhitespace(rulePrelude, 0)];
						if (
							first &&
							A.type(first) === NodeType.Ident &&
							rangeIsDashedIdentifier(source, A.start(first), A.end(first))
						) {
							const effectiveLocalMode = isEffectivelyLocal();
							if (effectiveLocalMode) {
								dashed.active = true;
								dashed.emit = true;
							}
						}
					}
					// Pure-mode: report an impure prelude (if leaf-ish) and push the inherited-context frame before walking the body.
					if (!pure.enabled) return;
					const ruleBlockStart = A.startOf(Part.block, rule);
					pure.enterBlock({
						isRulePrelude: true,
						treatAsLeaf: false,
						ownSkip: false,
						rule,
						preludeStart: A.start(rule),
						preludeEnd: ruleBlockStart !== -1 ? ruleBlockStart : A.end(rule)
					});
				},
				// Qualified-rule exit: pure-frame finalization, scope restore, top-level reset; no-op for bailed ICSS.
				exit: (path) => {
					const node = path.node;
					const state = qualifiedRuleStateStack.pop();
					if (!state || state.bailed) return;
					pure.exitBlock();
					currentRule.hasLocalAnchor = state.savedAnchor;
					currentRule.localIdentifiers.length = state.savedLocalIdentifierCount;
					currentRule.composesPrevFile = state.savedPrevComposesFile;
					currentRule.composesFiles = state.savedComposesFiles;
					modeData = state.savedModeData;
					if (path.parent === null) finishTopLevelRule(node, false);
				}
			},
			// Top-level declarations are parse errors (dropped by `parseAStylesheet`), so a declaration's parent is always a block.
			[NodeType.Declaration]: (path) => {
				const node = path.node;
				const decl = node;
				// Reset value-visitor context, read by the value visitors below.
				currentStructural = decl;
				dashed.active = false;
				dashed.emit = false;
				// Position `lastTokenEndForComments` just past the `:` so a magic comment before a url() is found (every mode).
				// Only whitespace and comments come before the `:`; skip a comment's `:`.
				let colonPos = A.endOf(Part.name, decl);
				while (
					colonPos < source.length &&
					source.charCodeAt(colonPos) !== CC_COLON
				) {
					if (
						source.charCodeAt(colonPos) === CC_SOLIDUS &&
						source.charCodeAt(colonPos + 1) === CC_ASTERISK
					) {
						const commentEnd = source.indexOf("*/", colonPos + 2);
						colonPos = commentEnd === -1 ? source.length : commentEnd + 2;
					} else {
						colonPos++;
					}
				}
				lastTokenEndForComments = colonPos + 1;
				currentDeclColon = colonPos;
				currentDeclIsKnownProperty = false;
				currentDeclComposesSkip = false;
				currentDeclFontFaceSrc = false;
				currentDeclCounterActive = false;
				currentDeclWalkedFunction = "";
				currentDeclWalksLineNames = false;
				dashed.counterArgs = false;
				dashed.icssArgs = false;
				// Property-name analysis and value exports are CSS-Modules-only; a plain
				// stylesheet's declarations need no per-decl name slice / known-property lookup.
				if (!isModules) return;
				const nameStart = A.startOf(Part.name, decl);
				const nameEnd = A.endOf(Part.name, decl);
				// Range-based name analysis - the common declaration never
				// slices its name out of the source.
				/** @type {string | undefined} */
				let declName;
				/** @type {string | undefined} */
				let declPropertyName;
				let declIsDashed = false;
				if (
					source.charCodeAt(nameStart) === CC_HYPHEN_MINUS ||
					source.charCodeAt(nameStart) === CC_REVERSE_SOLIDUS
				) {
					if (rangeIsDashedIdentifier(source, nameStart, nameEnd)) {
						// Custom property: never vendor-prefixed / known / composes.
						declIsDashed = true;
					} else {
						// Vendor-prefixed, degenerate short, or an escaped name that is
						// not dashed after all - rare, string path.
						declName = A.name(decl);
						declPropertyName = toLowerCaseIfNeeded(
							declName.replace(VENDOR_PREFIX, "")
						);
						currentDeclIsKnownProperty = knownProperties.has(declPropertyName);
					}
				} else {
					declPropertyName = knownPropertyForRange(
						knownPropertyIndex,
						source,
						nameStart,
						nameEnd
					);
					// Cache the known-property flag so the per-token value visitors don't recompute it.
					currentDeclIsKnownProperty = declPropertyName !== undefined;
				}
				const effectiveLocalMode = isEffectivelyLocal();
				// `composes:` with a local anchor: its strip-dep covers the whole declaration, so suppress the value's local/global/dashed/ICSS rewrites.
				currentDeclComposesSkip =
					currentRule.hasLocalAnchor &&
					(declPropertyName !== undefined
						? COMPOSES_PROPERTY.test(declPropertyName)
						: rangeAsciiCaseInsensitiveMatch(
								source,
								nameStart,
								nameEnd,
								"composes"
							) ||
							rangeAsciiCaseInsensitiveMatch(
								source,
								nameStart,
								nameEnd,
								"compose-with"
							));
				const enclosingAtRule = atRuleStateStack[atRuleStateStack.length - 1];
				currentDeclFontFaceSrc =
					enclosingAtRule !== undefined &&
					enclosingAtRule.name === "@font-face" &&
					asciiCaseInsensitiveMatch(
						rangeHasEscape(source, nameStart, nameEnd)
							? A.name(decl)
							: source.slice(nameStart, nameEnd),
						"src"
					);
				if (currentDeclComposesSkip) emitComposesWithAnchor(decl);
				const skipForComposes = currentDeclComposesSkip;
				// `content: counter(name, style)` can name a scoped counter / `@counter-style` from any property, so this isn't driven by the known-property table.
				currentDeclCounterActive =
					Boolean(this.options.customIdents) &&
					effectiveLocalMode &&
					!skipForComposes;
				// Known-property value localization (`animation-name: foo` exports `foo`).
				if (effectiveLocalMode && currentDeclIsKnownProperty) {
					emitKnownPropertyExports(
						decl,
						/** @type {string} */ (declPropertyName)
					);
				}
				// Dashed-ident (custom-property) export of the property name; the value's dashed idents are scoped by the Ident / Function visitors (top-level only for unknown properties).
				if (
					this.options.dashedIdents &&
					effectiveLocalMode &&
					!skipForComposes
				) {
					// Only the `--`-prefixed path can carry a dashed ident.
					if (declIsDashed) {
						emitDashedIdentExport(nameStart, nameEnd);
					}
					dashed.active = true;
					dashed.emit = !currentDeclIsKnownProperty;
				}
				// ICSS-symbol rewrite (`color: foo` when `foo` is `@value`-defined), skipping known properties, the composes anchor, and dashed idents (handled above). Nothing to rewrite without definitions - don't slice the name.
				if (
					!skipForComposes &&
					!currentDeclIsKnownProperty &&
					icssDefinitions.size !== 0
				) {
					if (declName === undefined) {
						declName = source.slice(nameStart, nameEnd);
					}
					if (
						!(dashed.active && declIsDashed) &&
						icssDefinitions.has(declName)
					) {
						// `themeColor: blue` names the same custom property that
						// `var(themeColor)` resolves to, so scope it under the dashed
						// name the value holds instead of substituting it verbatim.
						const dashedName =
							this.options.dashedIdents && effectiveLocalMode
								? localizableDashedValue(declName)
								: undefined;
						if (dashedName !== undefined) {
							emitNamedDashedIdentExport(dashedName, nameStart, nameEnd);
						} else {
							emitICSSSymbol(declName, nameStart, nameEnd);
						}
					}
				}
			},
			// Value-level visitors decide handling from the enclosing node via `urlActive()` / `localGlobalActive()` / `icssActive()`.
			[NodeType.Url]: (path) => {
				if (emitUrlToken(path.node) || keepsRelativeUrl) return;
				const node = path.node;
				keepsRelativeUrl = isPathRelativeUrl(
					input.slice(A.startOf(Part.value, node), A.endOf(Part.value, node))
				);
			},
			[NodeType.Comma](path) {
				const node = path.node;
				if (urlActive()) lastTokenEndForComments = A.start(node);
			},
			[NodeType.Function]: {
				enter: (path) => {
					const node = path.node;
					const fn = node;
					const fnNameStart = A.startOf(Part.name, fn);
					const fnNameEnd = A.endOf(Part.name, fn);
					const fnNameLength = fnNameEnd - fnNameStart;
					// Functions are the densest value nodes, so the name is matched by raw byte range; only a name carrying an escape (rare) pays the unescaped slice.
					/** @type {string | undefined} */
					let escapedName;
					let isLocalFn = false;
					let isGlobalFn = false;
					if (rangeHasEscape(input, fnNameStart, fnNameEnd)) {
						escapedName = A.name(fn);
						isLocalFn = asciiCaseInsensitiveMatch(escapedName, "local");
						isGlobalFn =
							!isLocalFn && asciiCaseInsensitiveMatch(escapedName, "global");
					} else if (fnNameLength === 5) {
						isLocalFn = rangeAsciiCaseInsensitiveMatch(
							input,
							fnNameStart,
							fnNameEnd,
							"local"
						);
					} else if (fnNameLength === 6) {
						isGlobalFn = rangeAsciiCaseInsensitiveMatch(
							input,
							fnNameStart,
							fnNameEnd,
							"global"
						);
					}
					const emitted = urlActive() && emitUrlFunction(fn, escapedName);
					if (
						!emitted &&
						!keepsRelativeUrl &&
						(escapedName !== undefined
							? asciiCaseInsensitiveMatch(escapedName, "url")
							: fnNameLength === 3 &&
								rangeAsciiCaseInsensitiveMatch(
									input,
									fnNameStart,
									fnNameEnd,
									"url"
								))
					) {
						keepsRelativeUrl = true;
					}
					if (
						localGlobalActive() &&
						(isLocalFn || isGlobalFn) &&
						// `local()` is the native font function in `@font-face { src }`
						!(
							isLocalFn &&
							currentDeclFontFaceSrc &&
							A.type(currentStructural) === NodeType.Declaration
						)
					) {
						processLocalOrGlobalFunction(fn, isLocalFn ? 1 : 2);
					}
					if (
						icssActive() &&
						!isLocalFn &&
						!isGlobalFn &&
						icssDefinitions.size !== 0
					) {
						// Without an escape the raw name equals the unescaped one - only the `@value`-lookup path needs the string at all.
						const fname =
							escapedName === undefined ? rawNameOf(fn) : escapedName;
						if (
							!(dashed.active && isDashedIdentifier(fname)) &&
							icssDefinitions.has(fname)
						) {
							emitICSSSymbol(fname, fnNameStart, fnNameEnd);
						}
					}
					// `counter()` / `counters()` / `target-counter()` / `target-counters()`: rewrite the counter name and any trailing counter-style ident.
					let counterNameIndex = -1;
					if (currentDeclCounterActive && !isLocalFn && !isGlobalFn) {
						counterNameIndex = counterFunctionNameIndex(
							input,
							fnNameStart,
							fnNameEnd,
							escapedName
						);
						if (counterNameIndex !== -1) {
							walkCounterFunction(A.children(fn), counterNameIndex);
						}
					}
					// A known property's `@value` names are rewritten inside its functions, except in the one `emitKnownPropertyExports` walks and in `local()` / `global()`.
					const icssArgs =
						!isLocalFn &&
						!isGlobalFn &&
						(dashed.icssArgs ||
							(currentDeclIsKnownProperty &&
								(currentDeclWalkedFunction === "" ||
									!(escapedName === undefined
										? rangeAsciiCaseInsensitiveMatch(
												input,
												fnNameStart,
												fnNameEnd,
												currentDeclWalkedFunction
											)
										: asciiCaseInsensitiveMatch(
												escapedName,
												currentDeclWalkedFunction
											)))));
					// Dashed-ident scoping: handle this function, then set the child nesting level's state for the walk.
					dashed.push();
					dashed.counterArgs = counterNameIndex !== -1;
					dashed.icssArgs = icssArgs;
					if (dashed.active) {
						if (isLocalFn || isGlobalFn) {
							// `local()` / `global()` dashed args go through the ICSS path above, not here.
							dashed.active = false;
						} else if (
							escapedName === undefined
								? (fnNameLength === 3 &&
										rangeAsciiCaseInsensitiveMatch(
											input,
											fnNameStart,
											fnNameEnd,
											"var"
										)) ||
									(fnNameLength === 5 &&
										rangeAsciiCaseInsensitiveMatch(
											input,
											fnNameStart,
											fnNameEnd,
											"style"
										))
								: asciiCaseInsensitiveMatch(escapedName, "var") ||
									asciiCaseInsensitiveMatch(escapedName, "style")
						) {
							// `var(--foo, ...)` / `style(--foo, ...)`: emit the first ident; the fallback doesn't self-emit.
							processDashedIdentInVarFunction(fn);
							dashed.emit = false;
						} else if (
							dashed.emit &&
							fnNameLength >= 3 &&
							input.charCodeAt(fnNameStart) === CC_HYPHEN_MINUS &&
							input.charCodeAt(fnNameStart + 1) === CC_HYPHEN_MINUS
						) {
							// Custom-function call `--my-func(args)` - the name is the exported dashed-ident (a literal `--` prefix, like the `A.name` string check it replaces).
							emitDashedIdentExport(fnNameStart, fnNameEnd);
						}
					}
				},
				exit: () => {
					dashed.pop();
				}
			},
			[NodeType.Ident](path) {
				const node = path.node;
				// WHY: a fast exit before slicing the ident value. Outside dashed-ident
				// scoping and ICSS context - any non-CSS-Modules stylesheet - a bare
				// ident carries no work, and idents are the most common node, so skipping
				// the per-ident `value` slice matters. With no `@value` or `:import`
				// definitions the ICSS probe can never hit, so it does not warrant the
				// slice either. The dashed probe reads two char codes instead of slicing,
				// and an escaped dash does not match, as in the string form.
				const dashedActive = dashed.active;
				const icss = icssActive() && icssDefinitions.size !== 0;
				if (!dashedActive && !icss) return;
				const identStart = A.start(node);
				const identEnd = A.end(node);
				if (
					dashedActive &&
					rangeIsDashedIdentifier(input, identStart, identEnd)
				) {
					// Dashed idents are scoped here, never `@value` ICSS-rewritten.
					if (!dashed.emit) return;
					// Resolve the `--foo from "./x.css"` / `--foo from global` import suffix via sibling lookahead over the parent's child span (`path.index` avoids materializing the sibling list per dashed ident).
					const parent = path.parent;
					if (parent) {
						const count = A.childCount(parent);
						let j = path.index + 1;
						while (
							j < count &&
							A.type(A.child(j, parent)) === NodeType.Whitespace
						) {
							j++;
						}
						const fromIdent = j < count ? A.child(j, parent) : undefined;
						if (
							fromIdent &&
							A.type(fromIdent) === NodeType.Ident &&
							rangeAsciiCaseInsensitiveMatch(
								input,
								A.start(fromIdent),
								A.end(fromIdent),
								"from"
							)
						) {
							j++;
							while (
								j < count &&
								A.type(A.child(j, parent)) === NodeType.Whitespace
							) {
								j++;
							}
							const sourceNode = j < count ? A.child(j, parent) : undefined;
							if (
								sourceNode &&
								A.type(sourceNode) === NodeType.Ident &&
								rangeEquals(
									input,
									A.start(sourceNode),
									A.end(sourceNode),
									"global"
								)
							) {
								emitDashedIdentFromGlobal(identEnd, A.end(sourceNode));
								return;
							}
							if (sourceNode && A.type(sourceNode) === NodeType.String) {
								emitDashedIdentImport(
									identStart,
									identEnd,
									A.start(fromIdent),
									A.end(sourceNode),
									input.slice(A.start(sourceNode) + 1, A.end(sourceNode) - 1)
								);
								return;
							}
						}
					}
					emitDashedIdentExport(identStart, identEnd);
					return;
				}
				if (!icss) return;
				// Already rewritten as a counter / counter-style name - a second dep would overlap the same range.
				if (dashed.counterArgs) return;
				// Deferred: only the ICSS probe needs the ident's string value.
				const identValue = A.source(node);
				if (!icssDefinitions.has(identValue)) return;
				// A grid template's `[line-name]` idents belong to `emitKnownPropertyExports`, whatever function holds them.
				if (
					currentDeclWalksLineNames &&
					A.type(/** @type {AstNode} */ (currentStructural)) ===
						NodeType.Declaration
				) {
					const parent = path.parent;
					if (
						parent &&
						A.type(parent) === NodeType.SimpleBlock &&
						A.value(parent) === "["
					) {
						return;
					}
				}
				// Already scoped by the enclosing `var()` handler.
				if (
					handledDashedValueIdents.size !== 0 &&
					handledDashedValueIdents.has(identStart)
				) {
					return;
				}
				// A `@value` resolving to a dashed ident sits where `--foo` would be
				// scoped, so it is localized rather than substituted verbatim.
				if (dashedActive && dashed.emit) {
					const dashedName = localizableDashedValue(identValue);
					if (dashedName !== undefined) {
						emitNamedDashedIdentExport(dashedName, identStart, identEnd);
						return;
					}
				}
				emitICSSSymbol(identValue, identStart, identEnd);
			}
		};
		// `as` selects the top-level production of §5.3: a `style` attribute is a
		// block's contents, anything else a full stylesheet. `as` and `skip` are
		// per-parse, so only the per-source `locConverter` reaches `process`.
		new SourceProcessor().use(visitors).process(source, {
			as: /** @type {"stylesheet" | "block-contents"} */ (this.options.as),
			// Non-modules parses skip selector preludes, but `@custom-selector` expansion needs them, so keep them when the file may use one.
			skip: isModules
				? undefined
				: mayHaveCustomSelectors
					? SKIP_NON_MODULES_KEEP_SELECTORS
					: SKIP_NON_MODULES,
			locConverter,
			parseError:
				this.options.parseErrors === true
					? (input, code, start, end, severity) =>
							this._emitParseError(
								state,
								code,
								locConverter,
								start,
								end,
								severity === "error"
							)
					: undefined
		});

		if (customMediaQueries || customSelectorUses) {
			resolveCustomMediaAndSelectors();
		}

		module.buildInfo.strict = true;
		module.buildInfo.cssRelativeUrls = keepsRelativeUrl;

		// A comment, string, block or rule prelude the input ends in must be closed
		// before the next module of the chunk, or that module is read as part of it.
		const lastTopLevel = source.slice(lastTopLevelStart);
		const lastClosed = closeAtEof(lastTopLevel);
		if (lastClosed !== lastTopLevel || closePreludeAtEof(lastClosed) !== "") {
			module.buildInfo.openAtEnd = true;
		}
		const inheritance = getInheritance();
		if (layerStatementsOnly && inheritance === undefined) {
			module.buildInfo.layerStatementsOnly = true;
		}
		if (
			layerRules > movedLayerRules ||
			(inheritance !== undefined &&
				inheritance.some(([layer]) => layer !== undefined))
		) {
			module.buildInfo.declaresLayers = true;
		}

		// Topologically sort the `composes ... from` files and tag each file's first import dep with `sourceOrder` for cascade-correct load order (cycles keep their natural position).
		if (composesFirstFileImport.size > 1) {
			topologicalSort(
				composesGraph,
				[...composesFirstFileImport.keys()],
				(file, i) => {
					/** @type {CssIcssImportDependency} */
					(composesFirstFileImport.get(file)).sourceOrder = i;
				}
			);
		}

		const buildMeta = module.buildMeta;

		buildMeta.exportsType = this.options.namedExports ? "namespace" : "default";
		buildMeta.defaultObject = this.options.namedExports
			? false
			: "redirect-warn";

		// Source text spelling a placeholder or marker is not one: escape its
		// first `_` so no later text search reads it. Text another dependency
		// rewrites is skipped, as two replacements of one range would clash.
		const rewritten =
			source.includes(MARKER_PREFIX) &&
			rewrittenRanges(module, cssExportEntries);
		let nextRange = 0;
		let coveredTo = 0;
		for (
			let idx = source.indexOf(MARKER_PREFIX);
			idx !== -1;
			idx = source.indexOf(MARKER_PREFIX, idx + 1)
		) {
			const ranges = /** @type {Range[]} */ (rewritten);
			while (nextRange < ranges.length && ranges[nextRange][0] <= idx) {
				coveredTo = Math.max(coveredTo, ranges[nextRange++][1]);
			}
			if (coveredTo <= idx) {
				// An odd run of backslashes already escapes it: replace that escape too.
				let slashes = 0;
				while (source.charCodeAt(idx - slashes - 1) === 0x5c) slashes++;
				const from = slashes % 2 === 1 ? idx - 1 : idx;
				module.addPresentationalDependency(
					new ConstDependency("\\5F", [from, idx + 1])
				);
			}
		}

		if (cssExportEntries.length > 0) {
			if (isModules && declaredExports.size > 0) {
				this._resolveAmbiguousExports(state, declaredExports, cssExportEntries);
			}
			/** @type {string[] | undefined} */
			let nonSelectorNames;
			// What an HTML page's `class` and `id` never name: a `@keyframes` or
			// `@counter-style` no class or id shares. Usually none, so kept as such.
			if (this.selectorNames && isModules) {
				for (const [name, decls] of declaredExports) {
					if (decls.every((d) => !(d.kind === "class" || d.kind === "id"))) {
						if (nonSelectorNames === undefined) nonSelectorNames = [];
						nonSelectorNames.push(name);
					}
				}
			}
			module.addDependency(
				new CssIcssExportDependency(cssExportEntries, nonSelectorNames)
			);
		}

		if (
			/** @type {CssModule} */ (module).exportType === "text" ||
			/** @type {CssModule} */ (module).exportType === "css-style-sheet"
		) {
			module.addDependency(new StaticExportsDependency(["default"], true));
		} else {
			module.addDependency(new StaticExportsDependency([], true));
		}

		return state;
	}
}

module.exports = CssParser;
