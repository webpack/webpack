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

// cspell:ignore yuku binop prec Prec stanceof iget iset sget sset

const {
	closeScratch,
	giveScratch,
	openScratch,
	scratchBytes,
	scratchFloats,
	scratchInts,
	trimScratch
} = require("../util/scratchTables");
const { readTreeScopes } = require("./ScopeAnalyzer");
const {
	ANNOTATION,
	BASIC_IDENTIFIER,
	columnSizeFor,
	makeNum
} = require("./syntax-reader");
const {
	MINIFY_OPTION_NAMES,
	TERSER_ALIASES,
	defaults,
	withTerserAliases
} = require("./terser-option-names");

/** @type {typeof import("../util/printDoc") | undefined} */
let documentTools;

/**
 * Only a beautifying print lays out, so a minifying one never loads `printDoc`.
 * @returns {typeof import("../util/printDoc")} the layout document builders
 */
const getDocumentTools = () => {
	if (documentTools === undefined) documentTools = require("../util/printDoc");
	return documentTools;
};

/**
 * @param {import("./syntax-layout").Piece} piece a printed piece of a literal
 * @returns {import("../util/printDoc").Doc} its document, or its text as written
 */
const pieceText = ({ text, document }) =>
	document === undefined ? text : document;

/**
 * @param {import("./syntax-layout").Piece} piece a printed piece
 * @returns {import("../util/printDoc").Doc} its document, a line break's a hard line
 */
const pieceDocument = ({ text, document }) => {
	if (document !== undefined) return document;
	const { hardline } = getDocumentTools();
	return text === "\n"
		? hardline
		: text === "\n\n"
			? [hardline, hardline]
			: text;
};

/** @type {typeof import("./syntax-layout") | undefined} */
let layoutNodes;

/**
 * Only a beautifying print lays a node out.
 * @returns {typeof import("./syntax-layout")} the node layout
 */
const getLayout = () => {
	if (layoutNodes === undefined) layoutNodes = require("./syntax-layout");
	return layoutNodes;
};

// cspell:ignore Mihai, Bazon, DEFNODE, endpos, endcol, sequencesize, lvalues, binop, loopcontrol, symbolref, funs, jridgewell, DEFMETHOD, Defun, defun, defuns, fnames, funarg, classnames, mangleable, unmangleable, NOINLINE, privatename, argnames, thedef, argname, bcatch, bfinally, MANGLEPROP, nlb, punc, Funarg, propmangle, preferrably, nondeferred, fargs, domprops, noin, Noin, DEFPRINT, defprint, dgimsuyv, nokeyword, etnriaoslucdfmhpgvybkwjxqz, ETNRIAOSLUCDFMHPGVYBKWJXQZ

/**
 * What the one-pass minify is built from, once: the parser and what reads a
 * source.
 * @internal
 * @typedef {object} PrinterModules
 * @property {ParseModule} parse the parser and its tables, and the parse a tree printed directly is read with
 * @property {(text: string, options: MinifyOptions) => MinifiedRead} readMinified reads the one source a minifying JavaScript `SourceProcessor` print runs on
 */
/** @typedef {ReturnType<typeof createParseTables> & { parseTree: <T>(text: string, givenOptions: ParseOptions, readTokens: (tree: SyntaxTree, program: number, tokenAt: (pos: number, ending: boolean, forward?: number) => number | undefined, table: TokenTable) => T) => { tree: SyntaxTree, program: number, tables: TokenTables, read: T, module: boolean } }} ParseModule the parser and its tables, and the parse a tree printed directly is read with */
/**
 * A built-in function `foldedBuiltIns` lists, run on primitives at build time.
 * @typedef {(this: BuiltInReceiver, ...args: (string | number | boolean | null | undefined)[]) => EvaluatedValue} BuiltInFunction
 */
/**
 * What a folded built-in reads as `this`: nothing for a global function, its
 * object for a static, the string or number for a method.
 * @typedef {undefined | string | number | bigint | boolean | Record<string, BuiltInFunction>} BuiltInReceiver
 */
/**
 * A value constant evaluation computes: a primitive, a regular expression,
 * an array or object of such values, or a function standing in for one.
 * @typedef {string | number | bigint | boolean | symbol | null | undefined | RegExp | EvaluatedArray | { [key: string]: EvaluatedValue } | ((...args: EvaluatedValue[]) => EvaluatedValue)} EvaluatedValue
 */
/**
 * An array of evaluated values, apart so that the JSDoc alias can recurse.
 * @typedef {EvaluatedValue[]} EvaluatedArray
 */
/** @typedef {import("./syntax-compression-plugin").Compression} Compression what the compression plugin decides by */
/** @typedef {InstanceType<typeof MinifiedOutput>} PrintStream the stream a print writes to, with its format options */
/** @typedef {GenericSyntaxTree} SyntaxTree a tree as webpack's parser writes one */
/** @typedef {GenericJavascriptSourceType} JavascriptSourceType which production of JavaScript a source is */
/** @typedef {GenericMinifierScope} MinifierScope a scope as the mangler reads it */
/** @typedef {GenericMinifierVariable} MinifierVariable a definition as the mangler reads it */
/** @typedef {{ statements: number[], ends: number[], ordered: boolean, functions: Set<TreeDefinition> | null, firstValues: Map<TreeDefinition, number> | null }} ListStatements a list's statements and their ends, whether they run in order without overlapping, and made on first use the names a `function` statement declares and the first statement setting each name a value */
/** @typedef {{ definition: MinifierVariable, target: MinifierVariable, declarator: number, id: number, at: number, blockEnd: number, reads: number, deleted: number, outside: boolean }} NameAliasCheck what `chooseNameAliases` reads of one alias: the name it reads, its declarator, the declarator's id and end, where its block ends, its reads and folded deletes met and whether one falls outside */
/** @typedef {GenericTreeDefinition} TreeDefinition what a name in a `SyntaxTree` names, as the mangler reads it */
/** @typedef {GenericSideEffectsContext} SideEffectsContext what a side-effects query asks of the printer */
/** @typedef {{ references: number, reads: number[], writes: number[], declared: number, live: boolean, kept: boolean, copiedFrom?: MinifierVariable, copiedValue?: string | number | boolean | null }} StraightEntry what `foldStraightValues` follows of a local: the references it met, the reads it folds, each write with what holds it, how long its declarators print, whether its dead zone is behind, whether all still fold, and a copied binding's source and value */

/**
 * What a source is minified with. The keys the minifier reads are named; the
 * rest are open, so an option a caller passes through is not refused here.
 * @typedef {object} MinifyOptions
 * @property {boolean | GivenCompressOptions=} compress what the compressor does, or false to leave the tree as read
 * @property {boolean | GivenMangleOptions=} mangle which names are renamed, or false to keep them
 * @property {GivenFormatOptions=} format how the output is written
 * @property {GivenFormatOptions=} output the older spelling of `format`, which may not be named beside it
 * @property {(DriverOptions["parse"] & TerserParseAliases)=} parse how the source is read
 * @property {boolean=} module whether the source is a module
 * @property {JavascriptSourceType=} sourceType which production the source is, `module` read from it where given
 * @property {number=} ecma which edition the output may use
 * @property {boolean=} toplevel whether top-level names may be renamed or dropped
 * @property {DriverOptions["nameCache"]=} nameCache names held across assets, which this writes into
 * @property {boolean | RegExp=} keepClassnames which class names survive
 * @property {boolean | RegExp=} keepFnames which function names survive
 * @property {boolean | RegExp=} keep_classnames terser's name for `keepClassnames`, read as it
 * @property {boolean | RegExp=} keep_fnames terser's name for `keepFnames`, read as it
 * @property {boolean=} ie8 whether the output works around that engine
 * @property {boolean=} safari10 whether the output works around that engine
 * @property {string | false=} wrap the global a CommonJS module is wrapped to write its exports to
 * @property {boolean | string=} enclose the function the source is enclosed in, as `parameters:arguments`
 */

/**
 * `compress` options as a caller gives them.
 * @typedef {Partial<CompressOptions> & TerserCompressAliases & TerserOnlyCompressOptions} GivenCompressOptions
 */
/**
 * Additional Terser `compress` spellings, used outside `futureDefaults`.
 * The printer implements some and accepts the rest for compatibility.
 * @typedef {object} TerserOnlyCompressOptions
 * @property {boolean=} arguments replace `arguments[index]` with the parameter it names
 * @property {boolean=} arrows write a function as an arrow where it reads the same
 * @property {boolean=} booleans_as_integers write `true` and `false` as `1` and `0`
 * @property {boolean=} booleans simplify expressions read as booleans
 * @property {boolean=} collapse_vars fold a variable used once into its use
 * @property {boolean=} comparisons shorten comparisons
 * @property {boolean=} defaults whether the options left out are on
 * @property {boolean=} directives drop redundant directives
 * @property {boolean=} builtins_pure treat built-in calls as side-effect free
 * @property {boolean=} evaluate fold constant expressions
 * @property {boolean=} expression keep the completion value of the last statement
 * @property {boolean=} hoist_funs hoist function declarations
 * @property {boolean=} hoist_props hoist properties of a constant object into variables
 * @property {boolean=} hoist_vars hoist `var` declarations
 * @property {boolean=} if_return shorten `if` and `return` together
 * @property {boolean=} lhs_constants move a constant to the left of a comparison
 * @property {boolean=} loops shorten loops whose condition is constant
 * @property {number=} passes how many times the compressor runs
 * @property {boolean=} properties write a computed member with a constant key as a dot member
 * @property {boolean=} pure_new treat `new` of a built-in as side-effect free
 * @property {boolean=} reduce_funcs inline a function used once
 * @property {boolean=} reduce_vars inline a variable assigned a constant
 * @property {(boolean | number)=} sequences join statements into sequences, at most this many
 * @property {boolean=} switches drop duplicate and unreachable `switch` branches
 * @property {boolean=} typeofs shorten `typeof` comparisons with `"undefined"`
 * @property {boolean=} unsafe_comps reverse comparisons that may read differently for `NaN`
 * @property {boolean=} unsafe_Function compress `Function` calls with constant arguments
 * @property {boolean=} unsafe_math fold arithmetic that may round differently
 * @property {boolean=} unsafe_methods write a method as a shorthand even where it is called as a constructor
 * @property {boolean=} unsafe_proto shorten built-in prototype reads
 * @property {boolean=} unsafe_undefined read `undefined` from a variable
 */
/**
 * `mangle` options as a caller gives them, `properties` true for the
 * defaults.
 * @typedef {Omit<Partial<DriverMangleOptions>, "properties"> & { properties?: boolean | GivenPropertyMangleOptions } & TerserMangleAliases} GivenMangleOptions
 */
/**
 * `format` options as a caller gives them; `sourceMap` is left out,
 * as the minify writes a map from the `SourceProcessor`'s `source` option.
 * @typedef {Omit<DriverFormatOptions, "sourceMap">} GivenFormatOptions
 */
/**
 * terser's names for `compress` options webpack spells in camelCase, each read
 * as its camelCase name so that terser's options work unchanged.
 * @typedef {object} TerserCompressAliases
 * @property {number=} builtins_ecma terser's name for `builtinsEcma`
 * @property {boolean=} computed_props terser's name for `computedProps`
 * @property {boolean=} dead_code terser's name for `deadCode`
 * @property {(boolean | string[])=} drop_console terser's name for `dropConsole`
 * @property {boolean=} drop_debugger terser's name for `dropDebugger`
 * @property {GivenCompressOptions["globalDefs"]=} global_defs terser's name for `globalDefs`
 * @property {boolean=} join_vars terser's name for `joinVars`
 * @property {(boolean | RegExp)=} keep_classnames terser's name for `keepClassnames`
 * @property {boolean=} keep_fargs terser's name for `keepFargs`
 * @property {(boolean | RegExp)=} keep_fnames terser's name for `keepFnames`
 * @property {boolean=} keep_infinity terser's name for `keepInfinity`
 * @property {boolean=} negate_iife terser's name for `negateIife`
 * @property {boolean=} pure_conversions terser's name for `pureConversions`
 * @property {(boolean | "strict")=} pure_getters terser's name for `pureGetters`
 * @property {(string[] | null)=} pure_funcs terser's name for `pureFuncs`
 * @property {boolean=} side_effects terser's name for `sideEffects`
 * @property {CompressOptions["topRetain"]=} top_retain terser's name for `topRetain`
 * @property {boolean=} unsafe_arrows terser's name for `unsafeArrows`
 * @property {boolean=} unsafe_regexp terser's name for `unsafeRegexp`
 * @property {boolean=} unsafe_symbols terser's name for `unsafeSymbols`
 */
/**
 * terser's names for `mangle` options webpack spells in camelCase, each read
 * as its camelCase name so that terser's options work unchanged.
 * @typedef {object} TerserMangleAliases
 * @property {(boolean | RegExp)=} keep_classnames terser's name for `keepClassnames`
 * @property {(boolean | RegExp)=} keep_fnames terser's name for `keepFnames`
 * @property {IdentifierSource=} nth_identifier terser's name for `nthIdentifier`
 */
/**
 * terser's names for `mangle.properties` options webpack spells in camelCase,
 * each read as its camelCase name so that terser's options work unchanged.
 * @typedef {object} TerserPropertyAliases
 * @property {(boolean | "strict")=} keep_quoted terser's name for `keepQuoted`
 * @property {IdentifierSource=} nth_identifier terser's name for `nthIdentifier`
 * @property {boolean=} only_annotated terser's name for `onlyAnnotated`
 * @property {boolean=} only_cache terser's name for `onlyCache`
 */
/**
 * terser's names for `format` options webpack spells in camelCase, each read
 * as its camelCase name so that terser's options work unchanged.
 * @typedef {object} TerserFormatAliases
 * @property {boolean=} ascii_only terser's name for `asciiOnly`
 * @property {number=} indent_level terser's name for `indentLevel`
 * @property {number=} indent_start terser's name for `indentStart`
 * @property {boolean=} inline_script terser's name for `inlineScript`
 * @property {boolean=} keep_numbers terser's name for `keepNumbers`
 * @property {boolean=} keep_quoted_props terser's name for `keepQuotedProps`
 * @property {(number | false)=} max_line_len terser's name for `maxLineLen`
 * @property {boolean=} preserve_annotations terser's name for `preserveAnnotations`
 * @property {boolean=} quote_keys terser's name for `quoteKeys`
 * @property {number=} quote_style terser's name for `quoteStyle`
 * @property {boolean=} wrap_func_args terser's name for `wrapFuncArgs`
 * @property {boolean=} wrap_iife terser's name for `wrapIife`
 */
/**
 * terser's names for `parse` options webpack spells in camelCase, each read
 * as its camelCase name so that terser's options work unchanged.
 * @typedef {object} TerserParseAliases
 * @property {boolean=} bare_returns terser's name for `bareReturns`
 * @property {boolean=} html5_comments terser's name for `html5Comments`
 */

/** @typedef {{ size: number, clear(): void }} Collection a `Set` or `Map` */

/**
 * Empties each collection, skipping the empty ones: `clear` allocates a new
 * table even for those.
 * @param {Collection[]} collections the collections
 * @returns {void}
 */
const clearEach = (collections) => {
	for (const collection of collections) {
		if (collection.size !== 0) collection.clear();
	}
};

/**
 * Where mangled names come from: the name for each number, and, for a source
 * ordering its names by the characters printed, what counts them.
 * @typedef {object} IdentifierSource
 * @property {(n: number) => string} get the name for a number
 * @property {(() => void)=} reset forgets what was counted
 * @property {((chars: string, delta: number) => void)=} consider counts the characters of printed text
 * @property {(() => void)=} sort orders the names by what was counted
 */
/**
 * `mangle.properties` options, as `propertyNames` defaults them.
 * @typedef {object} PropertyMangleOptions
 * @property {boolean} builtins whether names builtins have are mangled too
 * @property {{ props: Map<string, string> } | null} cache the names given so far, where names are cached
 * @property {boolean | string} debug false, or the suffix a debug name ends in
 * @property {boolean | "strict"} keepQuoted whether quoted names are kept
 * @property {IdentifierSource} nthIdentifier where mangled names come from
 * @property {boolean} onlyCache whether only cached names are mangled
 * @property {RegExp | string | null} regex which names are mangled
 * @property {string[]} reserved the names never mangled
 * @property {boolean} undeclared whether names read off undeclared globals are mangled
 * @property {boolean} onlyAnnotated whether only names marked for mangling are mangled
 */

/** @typedef {GenericPrimitiveKind} PrimitiveKind the primitive an expression yields, undefined where unknown */

/** @typedef {FormatSettings} FormatOptions `format` options, defaulted */
/**
 * The node a `comments` callback reads a comment off, published as the original
 * types it, as any node.
 * @internal
 * @typedef {number} CommentedNode
 */
/** @typedef {{ type: "comment1" | "comment2" | "comment3" | "comment4", value: string, pos: number, line: number, col: number, nlb: boolean, file?: string }} KeptComment a comment as a `comments` callback is handed it: the comment token, its offset, line from 1 and column from 0, whether a line break comes before it, and the file it was read from */
/** @typedef {(node: number, table: TokenTable, comment: number) => boolean} CommentFilter which comments are printed, by the node they are read off and the table they are numbered in */
/**
 * What `prepend_comments` prints before a node, taken as printed already.
 * @typedef {object} PrependComments
 * @property {number[]} comments the comments, in order
 * @property {boolean} lineBroken whether a line break follows the last comment, a block comment, before the node's first token
 * @property {string | undefined} shebang the `#!` line's text, printed first
 * @property {boolean} preamble whether the `preamble` prints, before the comments
 */
/**
 * What `append_comments` prints after a node, taken as printed already.
 * @typedef {object} AppendComments
 * @property {number[]} comments the comments, in order
 * @property {number[]} places each one's place among the kept comments of its list, which a comment printed already holds too
 * @property {boolean} tail whether they are inside an empty body
 * @property {boolean} statement whether they follow a statement, after which a line break may stand
 */
/**
 * What the output stream reads off a parsed tree's node for comments: the
 * tokens it starts and ends at, a value no line break may precede, the child
 * the comment walk continues into below a node on such a value's leftmost
 * edge, and whether it is a statement.
 * @typedef {{ startToken(node: number): number | null | undefined, endToken(node: number): number | null | undefined, keywordValue(node: number): number | null | undefined, leftEdgeChild(node: number): number | null | undefined, isStatement(node: number): boolean }} NodeAccess
 */

// The `format` options the original's stream reads, each with its default. A call
// naming any other set keeps its own stream, since an option this does not
// know would be silently ignored.
/** @type {FormatOptions} */
const FORMAT_DEFAULTS = {
	asciiOnly: false,
	beautify: false,
	braces: false,
	comments: "some",
	ecma: 5,
	ie8: false,
	indentLevel: 4,
	indentStart: 0,
	inlineScript: true,
	keepNumbers: false,
	keepQuotedProps: false,
	maxLineLen: false,
	preamble: null,
	preserveAnnotations: false,
	quoteKeys: false,
	quoteStyle: 0,
	safari10: false,
	semicolons: true,
	shebang: true,
	shorthand: undefined,
	sourceMap: null,
	templateLiteral: undefined,
	webkit: false,
	width: 80,
	wrapIife: false,
	wrapFuncArgs: false
};

const ONLY_ANNOTATION = /^\s*[@#]__(PURE|INLINE|NOINLINE)__\s*$/;

// The comments `comments: "some"` keeps: a license, a copyright, `@preserve`.
const IMPORTANT_COMMENT = /@preserve|@copyright|@lic|@cc_on|^\**!/i;
// Comments that say something of the code right after them, so they may not move.
const PLACED_COMMENT = /[@#]__[A-Z_]+__|@cc_on/;
// terser's name for a comment's kind, by its code: a line, a block, an HTML
// `<!--` or `-->` line, and the `#!` line.
const COMMENT_TYPES = [
	"",
	"comment1",
	"comment2",
	"comment3",
	"comment4",
	"comment5"
];

// The characters `[$0-9A-Z_a-z]`, the ASCII part of what the original reads as an
// identifier character, by code.
const ASCII_IDENTIFIER = new Uint8Array(128);
for (let code = 0; code < 128; code++) {
	ASCII_IDENTIFIER[code] =
		code === 36 ||
		code === 95 ||
		(code >= 48 && code <= 57) ||
		(code >= 65 && code <= 90) ||
		(code >= 97 && code <= 122)
			? 1
			: 0;
}

// What a token may open with and still follow a pending semicolon that
// `semicolons: false` would write as a line break.
const REQUIRE_SEMICOLON = new Set([
	"(",
	"[",
	"+",
	"*",
	"/",
	"-",
	",",
	".",
	"`"
]);

// The `format` options that only lay out readable output. The printer writes
// minified output alone, so each is read as its default whatever it is given.
const IGNORED_FORMAT_OPTIONS = [
	"beautify",
	"braces",
	"indentLevel",
	"indentStart",
	"maxLineLen",
	"width"
];

/**
 * @param {FormatSettings} options defaulted format options
 * @returns {FormatSettings} the same, each layout option at its default
 */
const minifiedOptions = (options) => {
	for (const name of IGNORED_FORMAT_OPTIONS) {
		/** @type {Record<string, FormatSettingValue>} */ (options)[name] =
			/** @type {Record<string, FormatSettingValue>} */ (FORMAT_DEFAULTS)[name];
	}
	return options;
};

/**
 * @param {number[]} encoded pairs of gap since the previous range and range length
 * @returns {Int32Array} each range's first code point and the one past its last, in turn
 */
const decodeRanges = (encoded) => {
	const bounds = new Int32Array(encoded.length);
	let code = 0;
	for (let i = 0; i < encoded.length; i += 2) {
		code += encoded[i];
		bounds[i] = code;
		code += encoded[i + 1];
		bounds[i + 1] = code;
	}
	return bounds;
};

/**
 * @param {Int32Array} bounds decoded ranges
 * @param {number} code a code point
 * @returns {boolean} whether a range holds it
 */
const inRanges = (bounds, code) => {
	let low = 0;
	let high = bounds.length / 2 - 1;
	while (low <= high) {
		const middle = (low + high) >> 1;
		if (code < bounds[middle * 2]) high = middle - 1;
		else if (code >= bounds[middle * 2 + 1]) low = middle + 1;
		else return true;
	}
	return false;
};

/**
 * Whether the code unit a token starts or ends with is an identifier's. Only
 * a name has one past ASCII there, which the engine's tables may not know.
 * @param {number} code the UTF-16 code unit, -1 for none
 * @returns {boolean} whether it is
 */
const isIdentifierCode = (code) =>
	code >= 128 || (code >= 0 && ASCII_IDENTIFIER[code] === 1);

/**
 * `unicode.js`: what the stream asks of a character to decide whether
 * it prints as written. The narrow tables are Unicode 8.0, which older engines
 * read; the broad ones are the running engine's own.
 * @returns {{ getFullChar: (str: string, pos: number) => string, getFullCharCode: (str: string, pos: number) => number, isBasicIdentifier: (str: string) => boolean, isIdentifierStart: (character: string) => boolean, isIdentifierChar: (character: string) => boolean, isIdentifierStartBroad: (character: string) => boolean, isIdentifierCharBroad: (character: string) => boolean, isIdentifierString: (str: string, allowSurrogates?: boolean) => boolean }} the helpers
 */
const createUnicode = () => {
	const {
		NARROW_IDENTIFIER_PART_RANGES,
		NARROW_IDENTIFIER_START_RANGES
	} = require("./data");

	const narrowStart = decodeRanges(NARROW_IDENTIFIER_START_RANGES);
	const narrowPart = decodeRanges(NARROW_IDENTIFIER_PART_RANGES);
	const broadStart = /[_$\p{ID_Start}]/u;
	const broadPart = /[$\u200C\u200D\p{ID_Continue}]+/u;
	/**
	 * @param {number} code a UTF-16 code unit
	 * @returns {boolean} whether it opens a surrogate pair
	 */
	const isHead = (code) => code >= 0xd800 && code <= 0xdbff;
	/**
	 * @param {number} code a UTF-16 code unit
	 * @returns {boolean} whether it closes a surrogate pair
	 */
	const isTail = (code) => code >= 0xdc00 && code <= 0xdfff;
	return {
		getFullChar(str, pos) {
			if (isHead(str.charCodeAt(pos))) {
				if (isTail(str.charCodeAt(pos + 1))) {
					return str.charAt(pos) + str.charAt(pos + 1);
				}
			} else if (
				isTail(str.charCodeAt(pos)) &&
				isHead(str.charCodeAt(pos - 1))
			) {
				return str.charAt(pos - 1) + str.charAt(pos);
			}
			return str.charAt(pos);
		},
		getFullCharCode(str, pos) {
			const code = str.charCodeAt(pos);
			if (isHead(code)) {
				return (
					0x10000 + ((code - 0xd800) << 10) + str.charCodeAt(pos + 1) - 0xdc00
				);
			}
			return code;
		},
		isBasicIdentifier: (str) => BASIC_IDENTIFIER.test(str),
		isIdentifierStart: (character) =>
			inRanges(narrowStart, /** @type {number} */ (character.codePointAt(0))),
		isIdentifierChar: (character) =>
			inRanges(narrowPart, /** @type {number} */ (character.codePointAt(0))),
		isIdentifierStartBroad: (character) => broadStart.test(character),
		isIdentifierCharBroad: (character) => broadPart.test(character),
		isIdentifierString(str, allowSurrogates) {
			if (BASIC_IDENTIFIER.test(str)) return true;
			if (!allowSurrogates && /[\uD800-\uDFFF]/.test(str)) return false;
			if (str.length === 0) return false;
			let code = /** @type {number} */ (str.codePointAt(0));
			if (!inRanges(narrowStart, code)) return false;
			for (let i = code > 0xffff ? 2 : 1; i < str.length;) {
				code = /** @type {number} */ (str.codePointAt(i));
				if (!inRanges(narrowPart, code)) return false;
				i += code > 0xffff ? 2 : 1;
			}
			return true;
		}
	};
};

// The node types a line comment may follow as a statement: functions,
// classes, switch cases and catch clauses among them.
const STATEMENT_TYPE_NAMES = new Set([
	"Program",
	"ExpressionStatement",
	"BlockStatement",
	"EmptyStatement",
	"DebuggerStatement",
	"LabeledStatement",
	"DoWhileStatement",
	"WhileStatement",
	"ForStatement",
	"ForInStatement",
	"ForOfStatement",
	"WithStatement",
	"ReturnStatement",
	"ThrowStatement",
	"BreakStatement",
	"ContinueStatement",
	"IfStatement",
	"SwitchStatement",
	"SwitchCase",
	"TryStatement",
	"CatchClause",
	"VariableDeclaration",
	"ExportNamedDeclaration",
	"ExportAllDeclaration",
	"ExportDefaultDeclaration",
	"FunctionDeclaration",
	"FunctionExpression",
	"ArrowFunctionExpression",
	"ClassDeclaration",
	"ClassExpression",
	"StaticBlock"
]);

/**
 * @param {FormatSettings} options defaulted format options
 * @returns {CommentFilter} which comments are printed
 */
const commentFilterFor = (options) => {
	/** @type {CommentFilter} */
	let filter = () => false;
	if (options.comments) {
		let comments = options.comments;
		if (typeof comments === "string" && /^\/.*\/[a-zA-Z]*$/.test(comments)) {
			const flagsAt = comments.lastIndexOf("/");
			comments = new RegExp(
				comments.slice(1, flagsAt),
				comments.slice(flagsAt + 1)
			);
		}
		if (comments instanceof RegExp) {
			const pattern = comments;
			filter = (node, table, comment) =>
				table.commentKind(comment) !== 5 &&
				pattern.test(table.commentValue(comment));
		} else if (typeof comments === "function") {
			const callback = comments;
			// jsMinify supplies a stateless filter only for its own built-in
			// conditions. User callbacks still receive every comment as before.
			const pattern = /** @type {Record<symbol, RegExp | undefined>} */ (
				options
			)[Symbol.for("webpack.javascript.commentPattern")];
			filter = (node, table, comment) =>
				(pattern === undefined
					? table.commentKind(comment) !== 5
					: table.commentKind(comment) <= 2 &&
						pattern.test(table.commentValue(comment))) &&
				callback(node, table.commentObject(comment));
		} else if (comments === "some") {
			filter = (node, table, comment) =>
				table.commentKind(comment) <= 2 &&
				IMPORTANT_COMMENT.test(table.commentValue(comment));
		} else {
			filter = () => true;
		}
	}
	if (options.preserveAnnotations) {
		const previous = filter;
		// An annotation alone: the original keeps any comment naming one, prose included.
		filter = (node, table, comment) =>
			ONLY_ANNOTATION.test(table.commentValue(comment)) ||
			previous(node, table, comment);
	}
	return filter;
};

// The unicode helpers the stream escapes names and strings with, built with the
// first stream.
/** @type {ReturnType<typeof createUnicode>} */
let unicode;

/**
 * @param {MinifiedOutput} stream the stream printing it
 * @param {number | null | undefined} value a returned, awaited or yielded value
 * @returns {boolean} whether its leftmost edge holds comments not yet printed
 */
const leftEdgeComments = (stream, value) => {
	const { nodeAccess, tokenTables } = stream;
	for (let inner = value; inner; inner = nodeAccess.leftEdgeChild(inner)) {
		const list = tokenTables.commentsOf(nodeAccess.startToken(inner), false);
		if (
			list !== undefined &&
			tokenTables.members(list).length !== 0 &&
			!stream.listPrinted(list)
		) {
			return true;
		}
	}
	return false;
};

// An identifier the original may have to escape. It also requires a character
// past U+00FF, which the caller checks before asking.
const HIGH_IDENTIFIER = /^\p{ID_Start}\p{ID_Continue}*$/u;

// Scans of a whole string, each one builtin call where a char loop costs two
// calls a char in unoptimized code.
const NOT_PRINTABLE_ASCII = /[^\u0020-\u007E]/;
const NOT_PRINTABLE_LATIN1 = /[^\u0020-\u00FF]/;
const SURROGATE = /[\uD800-\uDFFF]/;
// What `makeString` counts or escapes; a tab is among them.
// eslint-disable-next-line no-control-regex
const QUOTE_OR_ESCAPE = /["'\\\u0000\u0008-\u000D\u2028\u2029\uFEFF]/;

/**
 * A string's character as its literal writes it.
 * @param {string} str a string's value
 * @param {number} i the offset of a character it escapes
 * @param {boolean} ie8 whether the output works around that engine
 * @returns {string} the escape
 */
const escapeCharacter = (str, i, ie8) => {
	switch (str.charCodeAt(i)) {
		case 92:
			return "\\\\";
		case 10:
			return "\\n";
		case 13:
			return "\\r";
		case 9:
			return "\\t";
		case 8:
			return "\\b";
		case 12:
			return "\\f";
		case 11:
			return ie8 ? "\\x0B" : "\\v";
		case 0x2028:
			return "\\u2028";
		case 0x2029:
			return "\\u2029";
		case 0xfeff:
			return "\\ufeff";
		default: {
			// NUL: `\0` reads on as an octal escape before a digit.
			const next = str.charCodeAt(i + 1);
			return next >= 48 && next <= 57 ? "\\x00" : "\\0";
		}
	}
};

/**
 * @param {number} codePoint a code point
 * @returns {string} its escape
 */
const unicodeEscape = (codePoint) =>
	codePoint <= 0xffff
		? `\\u${codePoint.toString(16).padStart(4, "0")}`
		: `\\u{${codePoint.toString(16)}}`;

/**
 * @param {number} code a UTF-16 code unit, -1 for none
 * @returns {boolean} whether `\s` matches it
 */
const isSpaceCode = (code) =>
	code === 32 ||
	(code >= 9 && code <= 13) ||
	(code >= 0xa0 &&
		(code === 0xa0 ||
			code === 0x1680 ||
			(code >= 0x2000 && code <= 0x200a) ||
			code === 0x2028 ||
			code === 0x2029 ||
			code === 0x202f ||
			code === 0x205f ||
			code === 0x3000 ||
			code === 0xfeff));

/**
 * @param {number} code a UTF-16 code unit, -1 for none
 * @returns {boolean} whether a piece opening with it needs the `;` before it
 */
const requiresSemicolon = (code) =>
	code >= 0 && code < 128 && REQUIRE_SEMICOLON.has(String.fromCharCode(code));

/**
 * One function for every stream, so the call a stream makes of it stays the
 * same call from one print to the next.
 * @param {string} str a string's value
 * @returns {string} it, each lone surrogate escaped
 */
const escapeLoneSurrogates = (str) => {
	if (!SURROGATE.test(str)) return str;
	return str.replace(
		/[\uD800-\uDBFF][\uDC00-\uDFFF]|([\uD800-\uDBFF]|[\uDC00-\uDFFF])/g,
		/**
		 * Escapes a lone surrogate.
		 * @param {string} match a surrogate pair, or a lone surrogate
		 * @param {string | undefined} lone the lone surrogate
		 * @returns {string} the pair, or the lone surrogate escaped
		 */
		(match, lone) => (lone ? `\\u${lone.charCodeAt(0).toString(16)}` : match)
	);
};

// What `prepend_comments` keeps of a list where nothing in it prints.
/** @type {number[]} */
const NO_KEPT_COMMENTS = [];

/**
 * webpack's stream for minified output, answering the original's code generators
 * through the same members the original's own `OutputStream` does and writing the
 * same bytes. It writes no layout, so it never breaks a line behind itself.
 */
class MinifiedOutput {
	/**
	 * @param {FormatSettings} options defaulted format options
	 * @param {NodeAccess} nodeAccess what comments are read off the printed nodes with
	 */
	constructor(options, nodeAccess) {
		if (unicode === undefined) unicode = createUnicode();
		this.options = options;
		this.nodeAccess = nodeAccess;
		this.commentFilter = commentFilterFor(options);
		this.appendsComments = Boolean(
			options.comments || options.preserveAnnotations
		);
		this.text = "";
		// The codes of the text's first two characters and of its last two,
		// the first of each in the low half: a text is mostly a rope of its
		// children's, which reading a character of makes flat.
		this.head = 0;
		this.tail = 0;
		// The code of the last piece's last character, -1 after an empty one.
		this.lastCode = -1;
		// The length of the longest child's text printed.
		this.longestChild = 0;
		// Where the last piece written starts in the text.
		this.placedAt = 0;
		// Whether a space asked for is printed, as `mode: "beautify"` asks.
		this.beautifies = false;
		/** @type {import("./syntax-layout").Piece[] | null} tokens captured only for beautify layout */
		this.documentPieces = null;
		// Whether the program is a function's body, its last semicolon left to
		// the brace closing it.
		this.functionBody = false;
		// Whether a number or regular expression was the last thing printed,
		// which an `in` or `instanceof` after it is spaced from.
		this.literalLast = false;
		// Whether the program's own comments are taken, the only ones printed
		// where nothing is yet.
		this.atProgramStart = false;
		this.hasParentheses = false;
		this.mightNeedSpace = false;
		this.mightNeedSemicolon = false;
		this.needNewlineIndented = false;
		this.needSpace = false;
		this.lastPrinted = "";
		// What the printed tree's token numbers are read through.
		/** @type {TokenTables} */
		this.tokenTables = NO_TOKEN_TABLES;
		// By number, 1 for each list and each comment printed.
		this.printedLists = new Uint8Array(0);
		this.printedComments = new Uint8Array(0);

		const { asciiOnly, ecma, safari10 } = options;
		// Picked once per stream from the options, as the original's are.
		/** @type {(str: string, identifier?: boolean, regexp?: boolean) => string} */
		this.toUtf8 = asciiOnly
			? (str, identifier = false, regexp = false) => {
					if (!NOT_PRINTABLE_ASCII.test(str)) return str;
					if ((identifier || (ecma >= 2015 && !safari10)) && !regexp) {
						str = str.replace(
							/[\uD800-\uDBFF][\uDC00-\uDFFF]/g,
							(character) =>
								`\\u{${unicode.getFullCharCode(character, 0).toString(16)}}`
						);
					}
					return str.replace(/[^ -~]/g, (character) => {
						let code = character.charCodeAt(0).toString(16);
						if (code.length <= 2 && !identifier) {
							while (code.length < 2) code = `0${code}`;
							return `\\x${code}`;
						}
						while (code.length < 4) code = `0${code}`;
						return `\\u${code}`;
					});
				}
			: escapeLoneSurrogates;
		this.identifierToUtf8 = asciiOnly
			? this.toUtf8
			: /** @type {(str: string) => string} */ (str) => {
					// A lone surrogate is no identifier character, so none is left here.
					if (!NOT_PRINTABLE_LATIN1.test(str) || !HIGH_IDENTIFIER.test(str)) {
						return str;
					}
					// Escape identifier characters from higher unicode versions.
					let character = unicode.getFullChar(str, 0);
					let escaped = character;
					if (
						unicode.isIdentifierStartBroad(character) &&
						!unicode.isIdentifierStart(character)
					) {
						escaped = unicodeEscape(
							/** @type {number} */ (character.codePointAt(0))
						);
					}
					for (let i = character.length; i < str.length;) {
						character = unicode.getFullChar(str, i);
						escaped +=
							unicode.isIdentifierCharBroad(character) &&
							!unicode.isIdentifierChar(character)
								? unicodeEscape(
										/** @type {number} */ (character.codePointAt(0))
									)
								: character;
						i += character.length;
					}
					return escaped;
				};
		/** @type {(str: string, quote?: string, quoteStyle?: number) => string} */
		this.encodeString = (str, quote, quoteStyle) => {
			const encoded = this.makeString(str, quote, quoteStyle);
			if (
				!options.inlineScript ||
				(!encoded.includes("<") && !encoded.includes("--"))
			) {
				return encoded;
			}
			return encoded
				.replace(/<\u002F(script)([>/\t\n\f\r ])/gi, "<\\/$1$2")
				.replace(/\u003C!--/g, "\\x3c!--")
				.replace(/--\u003E/g, "--\\x3e");
		};
	}

	/**
	 * Measures a candidate without constructing its escaped spelling.
	 * For printable ASCII with no quotes or inline-script delimiters,
	 * only a backslash grows, by one character.
	 * @param {string} str the string value
	 * @returns {number} its length in quotes
	 */
	stringLength(str) {
		if (
			NOT_PRINTABLE_ASCII.test(str) ||
			str.includes("'") ||
			str.includes('"') ||
			(this.options.inlineScript && (str.includes("<") || str.includes("-->")))
		) {
			return this.encodeString(str).length;
		}
		let length = str.length + 2;
		for (let i = str.indexOf("\\"); i !== -1; i = str.indexOf("\\", i + 1)) {
			length++;
		}
		return length;
	}

	/**
	 * the original's string literal, its tabs written raw where `writesTabsRaw` says.
	 * @param {string} str a string's value
	 * @param {string=} quote the quote it was written with
	 * @param {number=} quoteStyle an override for a directive's quotes
	 * @returns {string} the string literal
	 */
	makeString(str, quote, quoteStyle = this.options.quoteStyle) {
		const { options } = this;
		const plain = !QUOTE_OR_ESCAPE.test(str);
		const rawTabs = !plain && quote !== "`" && writesTabsRaw(str);
		// Where only ASCII is written a raw tab would be escaped again, so the
		// tabs are unescaped once the rest is.
		const tabsAsIs = rawTabs && !options.asciiOnly;
		let doubleQuotes = 0;
		let singleQuotes = 0;
		let escaped = "";
		let from = 0;
		const length = plain ? 0 : str.length;
		for (let i = 0; i < length; i++) {
			const code = str.charCodeAt(i);
			if (code === 34) {
				doubleQuotes++;
			} else if (code === 39) {
				singleQuotes++;
			} else if (
				code === 92 ||
				code === 0 ||
				(code >= 8 && code <= 13 && !(code === 9 && tabsAsIs)) ||
				code === 0x2028 ||
				code === 0x2029 ||
				code === 0xfeff
			) {
				escaped += str.slice(from, i) + escapeCharacter(str, i, options.ie8);
				from = i + 1;
			}
		}
		if (from !== 0) str = escaped + str.slice(from);
		str = this.toUtf8(str);
		if (rawTabs && !tabsAsIs) str = unescapeWhitespace(str, true, false);
		if (quote === "`") return `\`${str.split("`").join("\\`")}\``;
		let single;
		switch (quoteStyle) {
			case 1:
				single = true;
				break;
			case 2:
				single = false;
				break;
			case 3:
				single = quote === "'";
				break;
			default:
				single = doubleQuotes > singleQuotes;
		}
		if (single) {
			return singleQuotes === 0
				? `'${str}'`
				: `'${str.split("'").join("\\'")}'`;
		}
		return doubleQuotes === 0 ? `"${str}"` : `"${str.split('"').join('\\"')}"`;
	}

	/**
	 * @returns {void}
	 */
	star() {
		this.print("*");
	}

	/**
	 * @returns {string} the last string printed
	 */
	last() {
		return this.lastPrinted;
	}

	/**
	 * @returns {void}
	 */
	semicolon() {
		this.mightNeedSemicolon = true;
	}

	/**
	 * @returns {void}
	 */
	forceSemicolon() {
		this.mightNeedSemicolon = false;
		this.print(";");
	}

	/**
	 * @param {string} name an identifier
	 * @returns {void}
	 */
	printName(name) {
		this.print(this.identifierToUtf8(name, true));
	}

	/**
	 * @param {string} str a string's value
	 * @param {string=} quote the quote it was written with
	 * @returns {void}
	 */
	printString(str, quote) {
		this.print(this.encodeString(str, quote));
	}

	/**
	 * @param {string} value the comment's contents
	 * @param {TokenTable} table its source token table
	 * @param {number} comment its comment number
	 * @returns {string} the line comment with its original HTML-like marker
	 */
	lineComment(value, table, comment) {
		if (this.beautifies) {
			const prefix = table.commentPrefix(comment);
			if (prefix.startsWith("<!--")) return `<!--${value}`;
			if (prefix.startsWith("-->")) return `-->${value}`;
		}
		return `//${value}`;
	}

	/**
	 * Ends a program with the semicolon its last statement owes, which a
	 * function's body leaves to the brace closing it, as `print` does before
	 * a `}` other than one closing a label.
	 * @returns {void}
	 */
	endProgram() {
		if (this.functionBody && !this.lastPrinted.endsWith(":")) {
			this.mightNeedSemicolon = false;
		}
		this.print("");
	}

	/**
	 * @param {string} str the text a template's part gives
	 * @param {boolean=} whole whether it is the only part, whose tabs a string's rule writes raw
	 * @returns {string} the part as written between the backticks
	 */
	encodeTemplate(str, whole = false) {
		let encoded = this.encodeString(str, "`");
		if (whole && writesTabsRaw(str)) {
			encoded = unescapeWhitespace(encoded, true, false);
		}
		if (encoded.includes("${")) encoded = encoded.replace(/\${/g, "\\${");
		return encoded.slice(1, -1);
	}

	/**
	 * @template T
	 * @param {() => T} content prints the content
	 * @returns {T} what `content` returned
	 */
	withSquare(content) {
		this.print("[");
		const result = content();
		this.print("]");
		return result;
	}

	/**
	 * @template {keyof FormatSettings} K
	 * @param {K} name a format option
	 * @returns {FormatSettings[K]} its value
	 */
	option(name) {
		return this.options[name];
	}

	/**
	 * @param {string} comment a comment's text
	 * @returns {string} what is printed of it
	 */
	filterComment(comment) {
		if (!this.options.preserveAnnotations) {
			comment = comment.replace(ANNOTATION, " ");
		}
		if (/^\s*$/.test(comment)) return "";
		return comment.replace(/(<\s*\/\s*)(script)/i, "<\\/$2");
	}

	/**
	 * @param {number} list a list of comments
	 * @returns {boolean} whether it was taken as printed
	 */
	listPrinted(list) {
		return list < this.printedLists.length && this.printedLists[list] === 1;
	}

	/**
	 * Forgets the comments of the program printed.
	 * @returns {void}
	 */
	forgetComments() {
		this.tokenTables = NO_TOKEN_TABLES;
		this.printedLists = new Uint8Array(0);
		this.printedComments = new Uint8Array(0);
	}

	/**
	 * @param {number} list a list of comments
	 * @returns {void}
	 */
	markListPrinted(list) {
		if (list >= this.printedLists.length) {
			const wider = scratchBytes(
				Math.max(list + 1, /** @type {TokenTable} */ (this.table()).listCount())
			);
			wider.set(this.printedLists);
			this.printedLists = wider;
		}
		this.printedLists[list] = 1;
	}

	/**
	 * @param {number} comment a comment
	 * @returns {boolean} whether it was taken as printed
	 */
	commentPrinted(comment) {
		return (
			comment < this.printedComments.length &&
			this.printedComments[comment] === 1
		);
	}

	/**
	 * @param {number} comment a comment
	 * @returns {void}
	 */
	markCommentPrinted(comment) {
		if (comment >= this.printedComments.length) {
			const wider = scratchBytes(
				/** @type {TokenTable} */ (this.table()).commentCount()
			);
			wider.set(this.printedComments);
			this.printedComments = wider;
		}
		this.printedComments[comment] = 1;
	}

	/**
	 * @returns {TokenTable | undefined} the table the printed tree's comments are numbered in
	 */
	table() {
		return this.tokenTables.last;
	}

	/**
	 * The first half of `prepend_comments`: takes the comments before a node
	 * as printed, and answers what prints of them, which the second half
	 * prints where the node starts.
	 * @param {number} node the node about to be printed
	 * @param {boolean=} valueOnly whether the node holding a keyword takes the comments before it, leaving it those of its value
	 * @returns {PrependComments | undefined} what prints, undefined for nothing
	 */
	claimPrependComments(node, valueOnly) {
		const { nodeAccess, tokenTables } = this;
		const start = nodeAccess.startToken(node);
		if (!start) return;
		// There cannot be a newline between return/yield and its value.
		const keywordWithValue = nodeAccess.keywordValue(node);
		const before = valueOnly ? undefined : tokenTables.commentsOf(start, false);
		const atStart = this.atStart();
		// WHY: the original records every token's comment list as printed, one Set
		// entry per token. An empty list prints nothing and no reader tells it
		// apart from an unrecorded one; only the start of output reads more.
		if (
			!keywordWithValue &&
			!atStart &&
			before !== undefined &&
			tokenTables.members(before).length === 0
		) {
			return;
		}
		// The same holds for a keyword's value: where neither the keyword nor
		// the value's leftmost edge has comments left to print, none is made.
		if (
			keywordWithValue &&
			!atStart &&
			(before === undefined ||
				tokenTables.members(before).length === 0 ||
				this.listPrinted(before)) &&
			!leftEdgeComments(this, keywordWithValue)
		) {
			return;
		}
		const table = tokenTables.tableOf(start);
		if (table === undefined) return;
		const index = start - table.base;
		// Nothing is printed at the start, but a list empty everywhere may be
		// one shared list, which a print in pieces takes before the start.
		if (
			before !== undefined &&
			this.listPrinted(before) &&
			!(atStart && table.members(before).length === 0)
		) {
			if (!keywordWithValue) return;
			table.bindComments(index, false, table.newList([]));
		}
		/** @type {number[]} */
		let comments = [];
		if (!valueOnly) {
			const own = table.commentsOf(index, false);
			this.markListPrinted(own);
			comments = table.members(own);
		}

		// the original walks the value's leftmost edge for comments a line break
		// there would move after the keyword; one child per node is on it.
		for (
			let inner = keywordWithValue;
			inner;
			inner = nodeAccess.leftEdgeChild(inner)
		) {
			const list = tokenTables.commentsOf(nodeAccess.startToken(inner), false);
			if (list !== undefined && !this.listPrinted(list)) {
				this.markListPrinted(list);
				comments = [...comments, ...table.members(list)];
			}
		}

		/** @type {string | undefined} */
		let shebang;
		if (
			atStart &&
			comments.length > 0 &&
			this.options.shebang &&
			table.commentKind(comments[0]) === 5 &&
			!this.commentPrinted(comments[0])
		) {
			// Taken out of the list it is in, as the original's printer shifts it.
			shebang = table.commentValue(/** @type {number} */ (comments.shift()));
		}

		// Most lists print nothing, so a list is made only for what prints.
		/** @type {number[]} */
		let kept = NO_KEPT_COMMENTS;
		for (let i = 0; i < comments.length; i++) {
			const comment = comments[i];
			if (
				this.commentFilter(node, table, comment) &&
				!this.commentPrinted(comment)
			) {
				if (kept === NO_KEPT_COMMENTS) kept = [];
				kept.push(comment);
			}
		}
		for (let i = 0; i < kept.length; i++) this.markCommentPrinted(kept[i]);
		if (!atStart && kept === NO_KEPT_COMMENTS) return;
		return {
			comments: kept,
			lineBroken:
				kept.length !== 0 &&
				table.commentKind(kept[kept.length - 1]) === 2 &&
				table.commentBreaksAfter(kept[kept.length - 1]),
			shebang,
			preamble: atStart
		};
	}

	/**
	 * The second half of `prepend_comments`: prints what the first took.
	 * @param {PrependComments} taken what prints
	 * @returns {void}
	 */
	printPrependComments(taken) {
		if (taken.shebang !== undefined) {
			this.print(`#!${taken.shebang}\n`);
		}
		if (taken.preamble) {
			const { preamble } = this.options;
			if (preamble) {
				this.print(preamble.replace(/\r\n?|[\n\u2028\u2029]|\s*$/g, "\n"));
			}
		}
		const { comments } = taken;
		if (comments.length === 0) return;
		const table = /** @type {TokenTable} */ (this.table());
		let lastNlb = this.hasNLB();
		let brokeLine = false;
		// Whether comments alone open the last comment's line, which only then a
		// break may end.
		let opensLine = false;
		for (let i = 0; i < comments.length; i++) {
			const comment = comments[i];
			if (!lastNlb) {
				if (table.commentBreaks(comment)) {
					this.print("\n");
					lastNlb = true;
				} else if (i > 0) {
					this.mightNeedSpace = true;
				}
			}
			const kind = table.commentKind(comment);
			if (kind === 1 || kind === 3 || kind === 4) {
				const value = this.filterComment(table.commentValue(comment));
				const printed = this.lineComment(value, table, comment);
				if (value || printed !== "//") {
					this.print(`${printed}\n`);
					if (this.documentPieces !== null) {
						const { hardline } = getDocumentTools();

						this.documentPieces[this.documentPieces.length - 1].document = [
							printed,
							hardline
						];
					}
				}
				lastNlb = true;
			} else if (kind === 2) {
				const value = this.filterComment(table.commentValue(comment));
				if (value) this.print(`/*${value}*/`);
				// It opens a line, or follows on the line one before it opened.
				if (lastNlb || i === 0) opensLine = lastNlb;
				lastNlb = false;
				brokeLine = value.includes("\n");
			}
		}
		if (!lastNlb) {
			// Layout can move an inline comment to the start of a line. Only a
			// multiline comment or a following source break forces a break here.
			if (
				brokeLine ||
				(opensLine && (taken.lineBroken || this.followsStatement()))
			) {
				this.print("\n");
			} else {
				this.mightNeedSpace = true;
			}
		}
	}

	/**
	 * The first half of `append_comments`: takes the comments after a node
	 * as printed, and answers what prints of them.
	 * @param {number} node the node just printed
	 * @param {boolean=} tail true for the comments inside an empty body
	 * @returns {AppendComments | undefined} what prints, undefined for nothing
	 */
	claimAppendComments(node, tail) {
		if (!this.appendsComments) return;
		const token = this.nodeAccess.endToken(node);
		if (!token) return;
		const list = this.tokenTables.commentsOf(token, !tail);
		if (list === undefined || this.listPrinted(list)) return;
		const table = /** @type {TokenTable} */ (this.table());
		const comments = table.members(list);
		if (comments.length === 0) return;
		if (!this.nodeAccess.isStatement(node)) {
			for (let i = 0; i < comments.length; i++) {
				const kind = table.commentKind(comments[i]);
				if (kind === 1 || kind === 3 || kind === 4) return;
			}
		}
		this.markListPrinted(list);
		/** @type {AppendComments | undefined} */
		let taken;
		// Each kept comment's place among those kept, which says how it is spaced.
		let place = 0;
		for (let i = 0; i < comments.length; i++) {
			const comment = comments[i];
			if (!this.commentFilter(node, table, comment)) continue;
			if (!this.commentPrinted(comment)) {
				this.markCommentPrinted(comment);
				if (taken === undefined) {
					taken = {
						comments: [],
						places: [],
						tail: Boolean(tail),
						statement: this.nodeAccess.isStatement(node)
					};
				}
				taken.comments.push(comment);
				taken.places.push(place);
			}
			place++;
		}
		return taken;
	}

	/**
	 * The second half of `append_comments`: prints what the first took.
	 * @param {AppendComments} taken what prints
	 * @returns {void}
	 */
	printAppendComments(taken) {
		const { comments, places, tail, statement } = taken;
		const table = /** @type {TokenTable} */ (this.table());
		// Whether comments alone open the line the comment printing is on.
		let opensLine = false;
		for (let i = 0; i < comments.length; i++) {
			const comment = comments[i];
			const place = places[i];
			this.needSpace = false;
			if (this.needNewlineIndented) {
				this.print("\n");
				this.needNewlineIndented = false;
				opensLine = true;
			} else if (
				table.commentBreaks(comment) &&
				(place > 0 || !this.hasNLB())
			) {
				this.print("\n");
				opensLine = true;
			} else {
				// One on the line another opened opens it too.
				if (i === 0 || this.hasNLB()) opensLine = this.hasNLB();
				if (place > 0 || !tail) this.mightNeedSpace = true;
			}
			const kind = table.commentKind(comment);
			if (kind === 1 || kind === 3 || kind === 4) {
				const value = this.filterComment(table.commentValue(comment));
				const printed = this.lineComment(value, table, comment);
				if (value || printed !== "//") {
					this.print(printed);
					if (this.documentPieces !== null) {
						const { lineSuffix } = getDocumentTools();

						const piece = this.documentPieces[this.documentPieces.length - 1];
						piece.document = lineSuffix(
							opensLine ? piece.text : [" ", piece.text]
						);
					}
				}
				this.needNewlineIndented = true;
			} else if (kind === 2) {
				const value = this.filterComment(table.commentValue(comment));
				if (value) this.print(`/*${value}*/`);
				this.needSpace = true;
				// After a statement, one on a line of its own ends it as the
				// prepend half does.
				if (
					statement &&
					opensLine &&
					!tail &&
					i === comments.length - 1 &&
					(this.beautifies || table.commentBreaksAfter(comment))
				) {
					this.needNewlineIndented = true;
				}
			}
		}
	}

	/**
	 * Whether a statement's `;` or `}`, or a comment after it, ends the
	 * beautified line before the current one: a comment opening a line after a
	 * statement is read back as that statement's trailing comment.
	 * @returns {boolean} whether a comment opening this line follows a statement
	 */
	followsStatement() {
		if (!this.beautifies) return false;
		const { text } = this;
		let i = text.length - 1;
		while (i >= 0 && text.charCodeAt(i) !== 10) i--;
		while (i >= 0 && isSpaceCode(text.charCodeAt(i))) i--;
		if (i < 0) return false;
		const code = text.charCodeAt(i);
		return (
			code === 59 ||
			code === 125 ||
			(code === 47 && i > 0 && text.charCodeAt(i - 1) === 42)
		);
	}

	/**
	 * `hasNLB`, which skips the spaces after the line break: none is
	 * printed last where a comment is asked about.
	 * @returns {boolean} whether the text ends in a line break, or is empty
	 */
	hasNLB() {
		return this.text.length === 0 || (this.tail & 0xffff) === 10;
	}

	/**
	 * A space where one reads better, printed only where it beautifies.
	 * @returns {void}
	 */
	space() {
		if (this.beautifies) this.print(" ");
		else this.mightNeedSpace = true;
	}

	/**
	 * Lays out what a callback prints as one document; without layout it only prints.
	 * @param {(documents: Doc[]) => Doc} build makes the document of those of what was printed
	 * @param {() => void} print what prints it
	 * @returns {void}
	 */
	arrange(build, print) {
		const pieces = this.documentPieces;
		if (pieces === null) {
			print();
			return;
		}
		const from = pieces.length;
		print();
		const taken = pieces.splice(from);
		pieces.push({
			text: taken.map((piece) => piece.text).join(""),
			document: build(taken.map(pieceDocument))
		});
	}

	/**
	 * @param {() => void} print what prints the group, whose lines break together
	 * @returns {void}
	 */
	group(print) {
		this.arrange((documents) => getDocumentTools().group(documents), print);
	}

	/**
	 * @param {() => void} print what prints the text one level further in
	 * @returns {void}
	 */
	indent(print) {
		this.arrange((documents) => getDocumentTools().indent(documents), print);
	}

	/**
	 * A space its group may break into a line.
	 * @returns {void}
	 */
	line() {
		if (this.documentPieces === null) this.space();
		else this.write(" ", 32, 32, getDocumentTools().line);
	}

	/**
	 * Nothing, or a line where its group breaks.
	 * @returns {void}
	 */
	softline() {
		if (this.documentPieces === null) return;
		this.documentPieces.push({
			text: "",
			document: getDocumentTools().softline
		});
	}

	/**
	 * @param {string} broken what prints only where its group breaks
	 * @returns {void}
	 */
	ifBreak(broken) {
		if (this.documentPieces === null) return;
		this.documentPieces.push({
			text: "",
			document: getDocumentTools().ifBreak(broken)
		});
	}

	/**
	 * Breaks every group holding it.
	 * @returns {void}
	 */
	breakParent() {
		if (this.documentPieces === null) return;
		this.documentPieces.push({
			text: "",
			document: getDocumentTools().breakParent
		});
	}

	/**
	 * @returns {void}
	 */
	comma() {
		this.print(",");
		this.space();
	}

	/**
	 * @returns {void}
	 */
	colon() {
		this.print(":");
		this.space();
	}

	/**
	 * Starts the next node's text.
	 * @returns {void}
	 */
	reset() {
		this.text = "";
		this.documentPieces = this.beautifies ? [] : null;
		this.head = 0;
		this.tail = 0;
		this.lastCode = -1;
		this.longestChild = 0;
		this.lastPrinted = "";
		this.mightNeedSpace = false;
		this.mightNeedSemicolon = false;
		this.needNewlineIndented = false;
		this.needSpace = false;
		this.hasParentheses = false;
		this.literalLast = false;
	}

	/**
	 * @param {string | number} value what to print, read as a string
	 * @returns {void}
	 */
	print(value) {
		const str = typeof value === "string" ? value : String(value);
		const { length } = str;
		if (length === 0) {
			this.write(str, 0, 0);
			return;
		}
		const first = str.charCodeAt(0);
		if (length === 1) {
			this.write(str, first, first);
			return;
		}
		this.write(
			str,
			first | (str.charCodeAt(1) << 16),
			str.charCodeAt(length - 1) | (str.charCodeAt(length - 2) << 16)
		);
	}

	/**
	 * Prints a child's text, read off the codes its edges were printed with.
	 * @param {string} text the text, not empty
	 * @param {number} head the codes of its first two characters, the first in the low half
	 * @param {number} tail the codes of its last two characters, the last in the low half
	 * @param {import("../util/printDoc").Doc=} document its beautify document
	 * @returns {void}
	 */
	printChild(text, head, tail, document) {
		if (text.length > this.longestChild) this.longestChild = text.length;
		this.write(text, head, tail, document);
	}

	/**
	 * `print` of a piece, read off the codes of its edges.
	 * @param {string} str the piece
	 * @param {number} head the codes of its first two characters, the first in the low half
	 * @param {number} tail the codes of its last two characters, the last in the low half
	 * @param {import("../util/printDoc").Doc=} document its beautify document
	 * @returns {void}
	 */
	write(str, head, tail, document) {
		const { length } = str;
		const first = length === 0 ? -1 : head & 0xffff;
		if (this.needNewlineIndented && length !== 0) {
			this.needNewlineIndented = false;
			if (first !== 10) this.print("\n");
		}
		if (this.needSpace && length !== 0) {
			this.needSpace = false;
			if (
				!isSpaceCode(first) &&
				first !== 59 &&
				first !== 125 &&
				first !== 41
			) {
				this.mightNeedSpace = true;
			}
		}
		const previous = this.lastCode;
		if (this.mightNeedSemicolon) {
			this.mightNeedSemicolon = false;
			if (
				(previous === 58 && first === 125) ||
				((length === 0 || (first !== 59 && first !== 125)) && previous !== 59)
			) {
				// A line break after a statement `let` alone would continue it as
				// a declaration, as in `let\n{}`; a `;` costs as much.
				if (
					this.options.semicolons ||
					requiresSemicolon(first) ||
					this.lastPrinted === "let"
				) {
					this.insert(";", 59);
				} else {
					if (this.text.length > 0 && (this.tail & 0xffff) !== 10) {
						this.insert("\n", 10);
					}
					// Nothing was written, so a later token still owes one.
					if (length === 0 || (isSpaceCode(first) && /^\s+$/.test(str))) {
						this.mightNeedSemicolon = true;
					}
				}
				this.mightNeedSpace = false;
			}
		}
		if (this.mightNeedSpace) {
			if (
				(isIdentifierCode(previous) &&
					(isIdentifierCode(first) || first === 92)) ||
				(first === 47 && previous === 47) ||
				((first === 43 || first === 45) &&
					this.lastPrinted.length === 1 &&
					this.lastPrinted.charCodeAt(0) === first)
			) {
				this.insert(" ", 32);
			}
			this.mightNeedSpace = false;
		}
		if (length !== 0) {
			const before = this.text.length;
			if (before === 0) {
				this.head = head;
			} else if (before === 1) {
				this.head = (this.head & 0xffff) | ((head & 0xffff) << 16);
			}
			this.tail =
				length === 1 ? (tail & 0xffff) | ((this.tail & 0xffff) << 16) : tail;
			this.placedAt = before;
			this.text += str;
			if (this.documentPieces !== null) {
				this.documentPieces.push({ text: str, document });
			}
		}
		this.hasParentheses = length !== 0 && (tail & 0xffff) === 40;
		this.lastPrinted = str;
		this.lastCode = length === 0 ? -1 : tail & 0xffff;
		this.literalLast = false;
	}

	/**
	 * Adds a character between the pieces printed.
	 * @param {string} character the character
	 * @param {number} code its code
	 * @returns {void}
	 */
	insert(character, code) {
		// Never the first: something printed asked for it.
		if (this.text.length === 1) {
			this.head = (this.head & 0xffff) | (code << 16);
		}
		this.tail = code | ((this.tail & 0xffff) << 16);
		this.text += character;
		if (this.documentPieces !== null) {
			this.documentPieces.push({ text: character });
		}
	}

	/**
	 * @returns {boolean} whether nothing is printed yet: the program's own comments are taken
	 */
	atStart() {
		return this.atProgramStart;
	}
}

/**
 * @typedef {object} SourceMapBuilder
 * @property {(source: string, generatedLine: number, generatedColumn: number, originalLine: number, originalColumn: number, name: string | undefined) => void} add records one mapping
 * @property {(generatedLine: number, columns: number[], deltas: number[]) => void} shiftColumns moves a line's mappings past each column, in order, by its delta, as text there changed length; a column of `n - 0.5` moves the mapping at `n` too
 * @property {() => BuiltSourceMap} getDecoded the map, decoded
 * @property {() => EncodedSourceMap} getEncoded the map, encoded
 * @property {() => void} destroy frees the input's map
 */

/** @import { DecodedSegment } from "../util/createMappings.js" */
/** @import { Doc } from "../util/printDoc.js" */
/**
 * The map a minify writes, its mappings decoded, less the keys that say nothing.
 * @typedef {{ version: number, file?: string, names: string[], sourceRoot?: string, sources: string[], sourcesContent?: (string | null | undefined)[], mappings: DecodedSegment[][], ignoreList: number[] }} BuiltSourceMap
 */
/** @typedef {Omit<BuiltSourceMap, "mappings"> & { mappings: string }} EncodedSourceMap the map a minify writes, its mappings encoded */

/**
 * What property mangling asks of its options while collecting and assigning names.
 * @typedef {object} PropertyNames
 * @property {(name: string) => void} add records a name a walk finds, before any is renamed
 * @property {(name: string) => string} mangle the name a property is renamed to, itself where kept
 * @property {boolean} keepQuoted whether a name written quoted is kept
 * @property {boolean} undeclared whether a name read off an undeclared global is found too
 * @property {{ get: (index: number) => string }} identifiers the identifier source it names from
 */

/**
 * Names held across minifies, which a minify reads as a map and writes back
 * as an object.
 * @typedef {{ props?: Map<string, string> | Record<string, string> }} NameCacheEntry
 */
/**
 * `mangle.properties` options, as given.
 * @typedef {Omit<Partial<PropertyMangleOptions>, "cache"> & { cache?: NameCacheEntry | null } & TerserPropertyAliases} GivenPropertyMangleOptions
 */
/**
 * `mangle` options, as `minify` defaults them.
 * @typedef {object} DriverMangleOptions
 * @property {NameCacheEntry | null} cache the names given so far, where names are cached
 * @property {boolean} eval whether names a scope reading `eval` sees are mangled
 * @property {boolean} ie8 whether the output works around that engine
 * @property {boolean | RegExp} keepClassnames which class names survive
 * @property {boolean | RegExp} keepFnames which function names survive
 * @property {boolean} module whether the source is a module
 * @property {IdentifierSource} nthIdentifier where mangled names come from
 * @property {false | GivenPropertyMangleOptions} properties how property names are mangled, false where they are kept
 * @property {string[]} reserved the names never given
 * @property {boolean} safari10 whether the output works around that engine
 * @property {boolean} toplevel whether top-level names are mangled
 */
/**
 * `format` options as given, and the keys asking for a tree back.
 * @internal
 * @typedef {Partial<FormatSettings> & TerserFormatAliases & { ast?: boolean, code?: boolean, spidermonkey?: boolean }} DriverFormatOptions
 */
/**
 * `minify` options, as `minify` defaults them before it
 * reads them.
 * @internal
 * @typedef {object} DriverOptions
 * @property {boolean | Partial<CompressOptions>} compress what the compressor does, or false to leave the tree as read
 * @property {number | undefined} ecma which edition the output may use
 * @property {boolean | string} enclose the parameters and arguments of a function the code is wrapped in, false for none
 * @property {boolean} ie8 whether the output works around that engine
 * @property {boolean | RegExp | undefined} keepClassnames which class names survive
 * @property {boolean | RegExp} keepFnames which function names survive
 * @property {false | DriverMangleOptions} mangle which names are renamed, false to keep them
 * @property {boolean} module whether the source is a module
 * @property {{ vars?: NameCacheEntry, props?: NameCacheEntry } | null} nameCache names held across minifies, which this writes into
 * @property {DriverFormatOptions | null} output the older spelling of `format`
 * @property {DriverFormatOptions} format how the output is written, `output` where only it was given
 * @property {ParseOptions & { spidermonkey?: boolean }} parse how the source is read, the tree read written into it
 * @property {boolean | DriverMangleOptions | undefined} rename whether names are renamed
 * @property {boolean} safari10 whether the output works around that engine
 * @property {JavascriptSourceType | undefined} sourceType which production the source is: a module, a script, or a function's body, a CommonJS module's or an event handler's
 * @property {boolean} spidermonkey whether the sources are ESTree trees
 * @property {boolean} timings whether how long each step took is answered
 * @property {boolean} toplevel whether top-level names may be renamed or dropped
 * @property {boolean | "verbose"} warnings whether warnings are reported
 * @property {string | false} wrap the name the code is wrapped as a CommonJS module under, false for none
 */
/**
 * @internal
 * @typedef {Record<string, DriverOptions[keyof DriverOptions]>} DriverOptionGroup the options, or one group of them, read by name
 */

/**
 * What a minify's plugins read beside the tree: its options, defaulted.
 * @typedef {object} MinifyPluginOptions
 * @property {DriverOptions["compress"]} compress the `compress` options, false where nothing compresses it
 * @property {DriverOptions["mangle"] | boolean} mangle the `mangle` options, false where nothing mangles it
 * @property {DriverFormatOptions} format the `format` options
 * @property {boolean} shorthand whether properties print in shorthand where `format` asks for it
 * @property {DriverOptions["nameCache"]} nameCache names held across minifies, which mangling writes into
 * @property {DriverOptions["sourceType"]} sourceType which production the source is
 * @property {boolean} module whether the source is given as a module
 * @property {boolean} ie8 whether the output works around that engine
 * @property {boolean} safari10 whether the output works around that engine
 * @property {DriverOptions["keepFnames"]} keepFnames which function names survive
 * @property {DriverOptions["keepClassnames"]} keepClassnames which class names survive
 */
/**
 * A plugin of a minify, applied with `use`: a tree plugin reading one option
 * group, which false turns off.
 * @typedef {TreePlugin<ParsedTree, MinifyPluginOptions> & { option: "compress" | "mangle" }} MinifyPlugin
 */

/**
 * The one source a minify read for the JavaScript `SourceProcessor` to print,
 * and the options its plugins and print take.
 * @typedef {object} MinifiedRead
 * @property {ParsedTree} parsed the source, parsed, which the plugins rewrite and name
 * @property {DriverFormatOptions} format the format options, defaulted
 * @property {number} leadingToken where only the comments before its first token are kept, that token, else 0
 * @property {MinifyPluginOptions} options what its plugins read
 */

/**
 * What reads the one source the JavaScript `SourceProcessor` minifies, as the
 * original's driver reads its options.
 * @param {ParseModule} parseModule the parser
 * @returns {PrinterModules["readMinified"]} what reads the source
 */
const createReadMinified = (parseModule) => {
	const { A } = require("./syntax-core");

	const readTreeTokens = createTreeTokenReader();

	/**
	 * @param {keyof DriverOptions} name a top-level option
	 * @param {DriverOptionGroup} options the options
	 * @param {("compress" | "mangle" | "parse" | "format")[]} keys the option groups it also sets
	 * @returns {void}
	 */
	const setShorthand = (name, options, keys) => {
		if (options[name]) {
			for (const key of keys) {
				if (options[key]) {
					if (typeof options[key] !== "object") options[key] = {};
					if (!(name in /** @type {DriverOptionGroup} */ (options[key]))) {
						/** @type {DriverOptionGroup} */ (options[key])[name] =
							options[name];
					}
				}
			}
		}
	};

	/**
	 * Which comments a print keeps, where the node printer may test them
	 * before it prints: a callback or a `lastIndex` a test moves would see it.
	 * @param {DriverFormatOptions} format the format options, as given
	 * @returns {CommentFilter | false | undefined} the test, false for none, undefined where they are only tested as they print
	 */
	const commentFilterOf = (format) => {
		const { comments } = format;
		if (comments !== undefined && !comments && !format.preserveAnnotations) {
			return false;
		}
		/** @type {FormatSettings} */
		let settings;
		try {
			settings = checkFormatOptions({ ...format });
		} catch (_err) {
			// A bad option throws once the source is read, as the original has it.
			return undefined;
		}
		const kept = settings.comments;
		if (
			typeof kept === "function" ||
			(kept instanceof RegExp && (kept.global || kept.sticky))
		) {
			return undefined;
		}
		return commentFilterFor(settings);
	};

	return (text, given) => {
		const options = /** @type {DriverOptions} */ (
			/** @type {Omit<DriverOptions, "format"> & { format: DriverFormatOptions | null }} */ (
				defaults(
					given,
					{
						compress: {},
						ecma: undefined,
						ie8: false,
						keepClassnames: undefined,
						keepFnames: false,
						mangle: {},
						module: false,
						nameCache: null,
						format: null,
						parse: {},
						safari10: false,
						sourceType: undefined,
						toplevel: false
					},
					true
				)
			)
		);
		// Parsing writes its tree into `parse`: a copy keeps the caller's options free of it.
		options.parse = { ...options.parse };
		if (options.keepClassnames === undefined) {
			options.keepClassnames = options.keepFnames;
		}
		options.format = options.format || {};
		const { sourceType } = options;
		const functionBody =
			sourceType === "event-handler" || sourceType === "commonjs";
		if (sourceType !== undefined) {
			options.module = sourceType === "module";
			options.parse.module = options.module;
		}
		if (functionBody) options.parse[PARSE_FUNCTION_BODY] = sourceType;
		setShorthand("ecma", options, ["parse", "compress", "format"]);
		setShorthand("ie8", options, ["compress", "mangle", "format"]);
		setShorthand("keepClassnames", options, ["compress", "mangle"]);
		setShorthand("keepFnames", options, ["compress", "mangle"]);
		setShorthand("module", options, ["parse", "compress", "mangle"]);
		setShorthand("safari10", options, ["mangle", "format"]);
		setShorthand("toplevel", options, ["compress", "mangle"]);
		if (sourceType !== undefined && options.compress) {
			options.compress = {
				.../** @type {Partial<CompressOptions>} */ (options.compress),
				module: options.module,
				...(functionBody && { toplevel: false })
			};
		}
		// `module` implies `toplevel` where that is not given.
		const compressing = options.compress;
		if (
			typeof compressing === "object" &&
			compressing.module &&
			compressing.toplevel === undefined
		) {
			options.compress = { ...compressing, toplevel: true };
		}
		const { format: givenFormat } = options;
		options.parse.toplevel = null;
		delete options.parse.spidermonkey;
		options.parse.filename = "0";
		// Where only comments before its first token print, that token.
		let leadingToken = 0;
		const keptBy =
			options.mangle || options.compress
				? undefined
				: commentFilterOf(givenFormat);
		// The scopes read every token's type; printing alone reads the tokens
		// only for the comments it keeps, and only the first where it keeps
		// those before it alone.
		const source = parseModule.parseTree(
			text,
			options.parse,
			keptBy === undefined
				? readTreeTokens
				: (tree, program, tokenAt, table) => {
						const kept =
							keptBy === false
								? 0
								: table.keptComments((comment) => keptBy(0, table, comment));
						if (kept === 2) {
							return readTreeTokens(tree, program, tokenAt, table);
						}
						if (kept === 1) {
							// Past every comment, the source's end is a token too.
							leadingToken = /** @type {number} */ (
								tokenAt(A.start(program), false)
							);
						}
						return null;
					}
		);
		// Only a module imports or exports, its top-level names private to it.
		if (source.module && options.compress) {
			options.compress = {
				.../** @type {Partial<CompressOptions>} */ (options.compress),
				module: true
			};
		}
		/** @type {DriverFormatOptions} */
		const format = { ...options.format };
		delete format.ast;
		delete format.code;
		delete format.spidermonkey;
		const { shorthand } = checkFormatOptions(format);
		// A module's `import` or `export` already needs ES2015, so shorthands do
		// too; the mangler names bindings by keys compressing may drop, so only
		// an asked-for `shorthand` reaches it.
		if (source.module && format.shorthand === undefined) {
			format.shorthand = true;
		}
		const { tables, read } = source;
		return {
			parsed: {
				tree: source.tree,
				program: source.program,
				text,
				tables,
				read,
				module: source.module,
				raise: (node, message) => {
					const table = /** @type {TokenTable} */ (tables.last);
					const start = table.tokenPlace(
						/** @type {TreeTokens} */ (read).starts[node] - table.base
					);
					return throwParseError(
						message,
						start.file,
						start.line,
						start.col,
						start.pos
					);
				},
				compress: null,
				compression: null,
				scopeOptions: null,
				names: null,
				finish: null,
				holdNames: null,
				visited: false
			},
			format,
			leadingToken,
			options: {
				compress: options.compress,
				mangle: options.mangle,
				format,
				shorthand: Boolean(shorthand),
				nameCache: options.nameCache,
				sourceType,
				module: options.module,
				ie8: options.ie8,
				safari10: options.safari10,
				keepFnames: options.keepFnames,
				keepClassnames: options.keepClassnames
			}
		};
	};
};

/**
 * `JS_Parse_Error`, what its parser throws for a source it refuses.
 */
class JSParseError extends Error {
	/**
	 * @param {string} message what is wrong
	 * @param {string | null | undefined} filename the file
	 * @param {number} line the line, from 1
	 * @param {number} col the column, from 0
	 * @param {number} pos the offset
	 */
	constructor(message, filename, line, col, pos) {
		super();
		this.name = "SyntaxError";
		this.message = message;
		this.filename = filename;
		this.line = line;
		this.col = col;
		this.pos = pos;
	}
}

/**
 * `js_error`.
 * @param {string} message what is wrong
 * @param {string | null | undefined} filename the file
 * @param {number} line the line, from 1
 * @param {number} col the column, from 0
 * @param {number} pos the offset
 * @returns {never} it always throws
 */
function throwParseError(message, filename, line, col, pos) {
	throw new JSParseError(message, filename, line, col, pos);
}

/** @typedef {{ bareReturns?: boolean, ecma?: number | null, filename?: string | null, html5Comments?: boolean, module?: boolean, shebang?: boolean, toplevel?: null, [PARSE_FUNCTION_BODY]?: "commonjs" | "event-handler" }} ParseOptions the original's parse options, the tables a parse joining a tree numbers its tokens after, and whether the source is a function's body */

/**
 * What the parse phase shares with the rest: the operator precedences and
 * reserved words from the original's tables, and the error a refused source throws.
 * The parse phase installs `parse` itself.
 * @returns {{ PRECEDENCE: Record<string, number>, ALL_RESERVED_WORDS: Set<string> }} the parser's tables
 */
const createParseTables = () => {
	const { parserTables } = require("./syntax-printer-data");

	const tables = parserTables();
	/** @type {Record<string, number>} */
	const PRECEDENCE = {};
	for (const [index, level] of /** @type {string[][]} */ (
		tables.PRECEDENCE
	).entries()) {
		for (const operator of level) PRECEDENCE[operator] = index + 1;
	}
	return {
		PRECEDENCE,
		ALL_RESERVED_WORDS: new Set(
			/** @type {string[]} */ (tables.ALL_RESERVED_WORDS)
		)
	};
};

/**
 * A regexp's source as the original's tokenizer reads it: a backslash before a
 * character beyond ASCII adds no syntax, so the original drops it.
 * @param {string} pattern the pattern as written
 * @returns {string} it with those backslashes gone
 */
const regexpSourceAsRead = (pattern) => {
	let backslash = pattern.indexOf("\\");
	if (backslash === -1) return pattern;
	let source = "";
	let from = 0;
	while (backslash !== -1 && backslash + 1 < pattern.length) {
		const code = /** @type {number} */ (pattern.codePointAt(backslash + 1));
		const escaped = String.fromCodePoint(code);
		source +=
			pattern.slice(from, backslash) + (code < 128 ? `\\${escaped}` : escaped);
		from = backslash + 1 + escaped.length;
		backslash = pattern.indexOf("\\", from);
	}
	return source + pattern.slice(from);
};

/**
 * Hands an expression's comments to the parentheses around it, as the original's
 * parser leaves them: the comments outside come first, and both tokens on
 * each side share the list they are in.
 * @param {TokenTable} table the tokens' table
 * @param {number} open the opening parenthesis, by index
 * @param {number} close the closing parenthesis, by index
 * @param {number} inner the expression's first token, -1 where it has none
 * @param {number} last the expression's last token, -1 where it has none
 * @returns {void}
 */
const bindParenthesisComments = (table, open, close, inner, last) => {
	if (inner !== -1) {
		const outer = table.commentsOf(open, false);
		const outerComments = table.members(outer);
		const innerBefore = table.commentsOf(inner, false);
		// Built rather than moved: the list is shared where it is empty.
		const before =
			outerComments.length === 0
				? innerBefore
				: table.newList([...outerComments, ...table.members(innerBefore)]);
		table.bindComments(inner, false, before);
		table.bindComments(open, false, before);
		// Only a parenthesis holding no comment of its own hands its line break
		// to the first comment inside it, as the original's parser has it.
		const beforeComments = table.members(before);
		if (outerComments.length === 0 && beforeComments.length > 0) {
			const first = beforeComments[0];
			if (!table.commentBreaks(first)) {
				table.setCommentBreaks(first, table.tokenBreaks(open));
				table.setTokenBreaks(open, false);
			}
		}
		table.bindComments(open, true, table.commentsOf(inner, true));
	}
	if (last !== -1) {
		table.bindComments(close, false, table.commentsOf(last, false));
		const closeAfter = table.members(table.commentsOf(close, true));
		const lastAfter = table.commentsOf(last, true);
		const after =
			closeAfter.length === 0
				? lastAfter
				: table.newList([...table.members(lastAfter), ...closeAfter]);
		table.bindComments(last, true, after);
		table.bindComments(close, true, after);
	}
};

/** @typedef {{ name: string, mangledName?: string | null }} NamedDefinition what every definition of a name holds: the name it declares, and the one mangling gave it */

/**
 * The tokens and comments of one parse, a token read by its index past
 * `base`, a list of comments and a comment by numbers of their own.
 * @typedef {object} TokenTable
 * @property {number} base the number of its first token
 * @property {(index: number, after: boolean) => number} commentsOf the list of the comments before or after a token, 0 for the one empty list
 * @property {(index: number, after: boolean, list: number) => void} bindComments binds a list onto a token, as a parenthesis does
 * @property {(list: number) => number[]} members a list's comments, in order
 * @property {(comments: number[]) => number} newList makes a list of its own, however empty
 * @property {() => number} listCount how many lists there are
 * @property {() => number} commentCount how many comments there are
 * @property {(comment: number) => number} commentKind its kind, as `COMMENT_TYPES` names it
 * @property {(comment: number) => string} commentValue what it holds
 * @property {(comment: number) => number} commentStart where it starts
 * @property {(comment: number) => number} commentEnd where it ends
 * @property {(comment: number) => string} commentPrefix its first four source characters
 * @property {(comment: number) => boolean} commentBreaks whether a line break comes before it
 * @property {(comment: number) => boolean} commentBreaksAfter whether a line break comes between a block comment and the next token
 * @property {(comment: number, broke: boolean) => void} setCommentBreaks records whether one does
 * @property {(comment: number) => KeptComment} commentObject it as a `comments` callback is handed it
 * @property {(index: number) => boolean} tokenBreaks whether a line break comes before a token
 * @property {(index: number, broke: boolean) => void} setTokenBreaks records whether one does
 * @property {(index: number) => boolean} opensParenthesis whether a token is a `(`
 * @property {(index: number) => { file: string | undefined, line: number, col: number, pos: number }} tokenPlace where a token sits
 * @property {(index: number) => number} tokenStart where a token starts
 * @property {(callback: (gap: number, list: number) => void) => void} forEachCommentGap each gap holding comments, and its list
 * @property {() => Uint8Array} commentFlags by token, whether a comment is read before it (1) or after it (2)
 * @property {(test: (comment: number) => boolean) => number} keptComments 0 where `test` keeps none, 1 where only those before the first token, 2 where more
 */

/**
 * The tokens of the parse a tree was read from. Its nodes hold their tokens'
 * numbers, which this answers for; a token handed in whole answers for itself.
 */
class TokenTables {
	constructor() {
		// The parse's table, which the tree reads every token in.
		/** @type {TokenTable | undefined} */
		this.last = undefined;
		this.lastBase = Infinity;
	}

	/**
	 * @param {TokenTable} table the table of the parse read onto the tree
	 * @returns {void}
	 */
	add(table) {
		this.last = table;
		this.lastBase = table.base;
	}

	/**
	 * @param {number} number a token's number
	 * @returns {TokenTable | undefined} the table of the parse that read it, none for 0
	 */
	tableOf(number) {
		return number >= this.lastBase ? this.last : undefined;
	}

	/**
	 * @param {number | null | undefined} token a token's number, 0 for none
	 * @param {boolean} after true for the comments after it
	 * @returns {number | undefined} the list of the comments before or after it, undefined where no parse read it
	 */
	commentsOf(token, after) {
		if (!token) return undefined;
		const table = this.tableOf(token);
		return table === undefined
			? undefined
			: table.commentsOf(token - table.base, after);
	}

	/**
	 * @param {number | undefined} list a list of comments, undefined for none
	 * @returns {number[]} its comments, none where it is undefined
	 */
	members(list) {
		return list === undefined || this.last === undefined
			? NO_MEMBERS
			: this.last.members(list);
	}
}

// The comments of no list.
/** @type {number[]} */
const NO_MEMBERS = [];

// What a tree read without webpack's parse answers its tokens with.
const NO_TOKEN_TABLES = new TokenTables();

// The parse option reading a source as a function's body, the `sourceType`
// naming whose: `return` and `new.target` at its top, and a `#!` line opening
// only a CommonJS module's.
const PARSE_FUNCTION_BODY = Symbol("a source read as a function body");

/**
 * Installs webpack's parse: the printer's tree built by webpack's own parser as
 * it finishes each statement, with that parser's tokens and comments.
 * @param {ParseModule} parse the parser, which `parseTree` is added to
 * @returns {void}
 */
const installParseTree = (parse) => {
	const {
		A,
		Field,
		NodeType,
		parseProgram,
		readParsedTree,
		takeParsedTree,
		tokTypes
	} = require("./syntax-parser");

	// The only token information the printer reads beyond offsets.
	const LINE_BREAK = 1;
	const OPEN_PAREN = 2;
	// What `ends` holds for the token past the source, which no node ends at.
	const NO_END = 0x7fffffff;

	/**
	 * The tokens and comments of a parse, as the original's tokenizer leaves them:
	 * the comments read since the token before one are a list that token and
	 * the one before share. A node holds its tokens' numbers, `base` past
	 * their index; a list and a comment are numbers of their own.
	 * @param {string} source the source being parsed
	 * @param {string | null} filename what its tokens name as their file
	 * @param {number} base the number of this parse's first token
	 * @returns {{ onComment: OnComment, onToken: NonNullable<JavascriptParseOptions["onTokenRead"]>, shebang: (text: string) => void, trim: () => void, finish: () => void, at: (pos: number, ending: boolean, forward?: number) => number | undefined, table: TokenTable }} where to report comments and tokens, what frees the room left over once the parse is over, what narrows the comments once they are bound, the token at an offset, and the table its numbers are read through
	 */
	const collectTokens = (source, filename, base) => {
		// Grow on dense input and return unused space after parsing.
		let capacity = 64 + (source.length >> 2);
		let count = 0;
		let starts = scratchInts(capacity);
		let ends = scratchInts(capacity);
		let tokenFlags = scratchBytes(capacity);

		/**
		 * @returns {void}
		 */
		const grow = () => {
			capacity *= 2;
			const widerStarts = scratchInts(capacity);
			widerStarts.set(starts);
			giveScratch(starts);
			starts = widerStarts;
			const widerEnds = scratchInts(capacity);
			widerEnds.set(ends);
			giveScratch(ends);
			ends = widerEnds;
			const widerFlags = scratchBytes(capacity);
			widerFlags.set(tokenFlags);
			giveScratch(tokenFlags);
			tokenFlags = widerFlags;
		};
		// Each comment's kind, as `COMMENT_TYPES` names it, its text, where it
		// starts and whether a line break comes before it, by its number.
		/** @type {number[]} */
		const commentKinds = [];
		/** @type {string[]} */
		const commentValues = [];
		/** @type {number[]} */
		const commentStarts = [];
		/** @type {number[]} */
		const commentEnds = [];
		/** @type {number[]} */
		const commentBreaks = [];
		// The comments of each list, by its number; list 0 is the one every gap
		// with none shares, which nothing writes into.
		/** @type {number[][]} */
		const lists = [[]];
		// The list of each gap between tokens, by the token after it, while the
		// parse reads them; a gap not given one holds none.
		/** @type {number[]} */
		const gapLists = [];
		// The gaps given a list while the parse reads them, as `gapLists` is sparse.
		/** @type {number[]} */
		const listed = [];
		// Once the parse is over, which gaps hold comments, so the rest are
		// answered without a lookup: most nodes are asked, and few gaps hold any.
		/** @type {Uint8Array | null} */
		let commentedGaps = null;
		/** @type {LocConverterModule | null} */
		let locConverter = null;
		let previousEnd = 0;
		// Whether a line break has been read since the last token, which reading
		// one clears, as the original's tokenizer has it.
		let brokenLine = false;
		// Where `at` last found its token, and its last token starting: nodes are
		// asked for in the order they sit, so the next is mostly a few tokens away.
		let lastFound = 0;
		let lastStart = 0;
		/**
		 * @param {number[]} comments the comments, by number
		 * @returns {number} a list of them, of its own
		 */
		const newList = (comments) => {
			lists.push(comments);
			return lists.length - 1;
		};

		/**
		 * @param {number} gap the token the comments were read before
		 * @returns {number} their list
		 */
		const listAt = (gap) => {
			const known = gapLists[gap];
			if (known !== undefined) return known;
			// A gap already read past holds none: it shares the empty list, as most
			// gaps are asked for once. One not read past gains its comments after
			// this, so it is given a list of its own to gain them in.
			if (commentedGaps !== null || gap < count) return 0;
			const list = newList([]);
			gapLists[gap] = list;
			listed.push(gap);
			return list;
		};

		/**
		 * Keeps a comment in the list of the gap it was read in, which the tokens on
		 * either side of that gap both read.
		 * @param {number} gap the token it was read before
		 * @param {number} kind its kind, as `COMMENT_TYPES` names it
		 * @param {string} text what it holds
		 * @param {number} start where it starts
		 * @param {number} end where it ends
		 * @param {boolean} nlb whether a line break comes before it
		 * @returns {void}
		 */
		const read = (gap, kind, text, start, end, nlb) => {
			let list = gapLists[gap];
			if (list === undefined) {
				list = newList([]);
				gapLists[gap] = list;
				listed.push(gap);
			}
			lists[list].push(commentKinds.length);
			commentKinds.push(kind);
			commentValues.push(text);
			commentStarts.push(start);
			commentEnds.push(end);
			commentBreaks.push(nlb ? 1 : 0);
		};

		/**
		 * @param {number} pos an offset
		 * @returns {{ line: number, column: number }} its line, from 1, and column, from 0
		 */
		const placeAt = (pos) => {
			if (locConverter === null) {
				const LocConverter = require("../util/LocConverter");

				locConverter = new LocConverter(source, "javascript");
			}
			return locConverter.get(pos);
		};

		/**
		 * @param {number} index a token
		 * @returns {number} it, the last read for one past what the parse read
		 */
		const readIndex = (index) =>
			commentedGaps !== null && index >= count ? count - 1 : index;

		// A list bound onto one token by a parenthesis, which the gap it was read
		// in keeps out of: one token to an index, so the index names it.
		/** @type {Map<number, number> | null} */
		let boundBefore = null;
		/** @type {Map<number, number> | null} */
		let boundAfter = null;
		// A bit per token with a list bound, so the many with none skip the maps,
		// whose lookup costs more than the rest of the read.
		let boundTokens = new Uint8Array(0);

		/**
		 * @param {number} index a token
		 * @param {boolean} after true for the comments after it
		 * @returns {number} their list
		 */
		const commentsOf = (index, after) => {
			const byte = index >> 3;
			if (
				byte < boundTokens.length &&
				(boundTokens[byte] & (1 << (index & 7))) !== 0
			) {
				const bound = after ? boundAfter : boundBefore;
				if (bound !== null) {
					const own = bound.get(index);
					if (own !== undefined) return own;
				}
			}
			const gap = after ? index + 1 : index;
			if (commentedGaps !== null && commentedGaps[gap] === 0) return 0;
			return listAt(gap);
		};

		/** @type {TokenTable} */
		const table = {
			base,
			commentsOf: (index, after) => commentsOf(readIndex(index), after),
			bindComments: (given, after, list) => {
				const index = readIndex(given);
				const byte = index >> 3;
				if (byte >= boundTokens.length) {
					const wider = scratchBytes(
						Math.max(byte + 1, boundTokens.length * 2)
					);
					wider.set(boundTokens);
					boundTokens = wider;
				}
				boundTokens[byte] |= 1 << (index & 7);
				if (after) {
					if (boundAfter === null) boundAfter = new Map();
					boundAfter.set(index, list);
				} else {
					if (boundBefore === null) boundBefore = new Map();
					boundBefore.set(index, list);
				}
			},
			members: (list) => lists[list],
			newList,
			listCount: () => lists.length,
			commentCount: () => commentKinds.length,
			commentKind: (comment) => commentKinds[comment],
			commentValue: (comment) => commentValues[comment],
			commentStart: (comment) => commentStarts[comment],
			commentEnd: (comment) => commentEnds[comment],
			commentPrefix: (comment) =>
				source.slice(commentStarts[comment], commentStarts[comment] + 4),
			commentBreaks: (comment) => commentBreaks[comment] === 1,
			commentBreaksAfter: (comment) => {
				// The value spells a `\r\n` as `\n`, so its length may fall short.
				let pos = source.indexOf("*/", commentStarts[comment] + 2) + 2;
				for (; pos < source.length; pos++) {
					const code = source.charCodeAt(pos);
					if (
						code === 10 ||
						code === 13 ||
						code === 0x2028 ||
						code === 0x2029
					) {
						return true;
					}
					if (code !== 32 && code !== 9) return false;
				}
				return false;
			},
			setCommentBreaks: (comment, broke) => {
				commentBreaks[comment] = broke ? 1 : 0;
			},
			commentObject: (comment) => {
				const { line, column } = placeAt(commentStarts[comment]);
				return {
					type: /** @type {KeptComment["type"]} */ (
						COMMENT_TYPES[commentKinds[comment]]
					),
					value: commentValues[comment],
					pos: commentStarts[comment],
					line,
					col: column,
					nlb: commentBreaks[comment] === 1,
					file: filename === null ? undefined : filename
				};
			},
			tokenBreaks: (index) => (tokenFlags[readIndex(index)] & LINE_BREAK) !== 0,
			setTokenBreaks: (index, broke) => {
				const read = readIndex(index);
				tokenFlags[read] = broke
					? tokenFlags[read] | LINE_BREAK
					: tokenFlags[read] & ~LINE_BREAK;
			},
			opensParenthesis: (index) =>
				(tokenFlags[readIndex(index)] & OPEN_PAREN) !== 0,
			tokenPlace: (index) => {
				const pos = starts[readIndex(index)];
				const { line, column } = placeAt(pos);
				return {
					file: filename === null ? undefined : filename,
					line,
					col: column,
					pos
				};
			},
			tokenStart: (index) => starts[readIndex(index)],
			// Read once the parse is over, when only gaps holding comments are kept.
			forEachCommentGap: (callback) => {
				for (const gap of listed) callback(gap, gapLists[gap]);
			},
			// Read once the parse is over: by token, whether a comment is read
			// before it (1) or after it (2), which the rest are never asked for.
			commentFlags: () => {
				const size = count + 3;
				const flags = scratchBytes(size);
				for (const gap of listed) {
					if (gap > size) break;
					if (gap < size) flags[gap] |= 1;
					if (gap > 0) flags[gap - 1] |= 2;
				}
				if (boundBefore !== null) {
					boundBefore.forEach((list, index) => {
						flags[index] =
							lists[list].length === 0 ? flags[index] & ~1 : flags[index] | 1;
					});
				}
				if (boundAfter !== null) {
					boundAfter.forEach((list, index) => {
						flags[index] =
							lists[list].length === 0 ? flags[index] & ~2 : flags[index] | 2;
					});
				}
				// What the parse never read reads the last token's, as `commentsOf` has it.
				for (let i = count; i < size; i++) flags[i] = flags[count - 1];
				return flags;
			},
			// Read as the parse ends: 0 where it keeps none, 1 where only those
			// before the first token, 2 where it keeps more.
			keptComments: (test) => {
				let kept = 0;
				for (const gap of listed) {
					const list = lists[gapLists[gap]];
					for (let i = 0; i < list.length; i++) {
						if (!test(list[i])) continue;
						if (gap !== 0) return 2;
						kept = 1;
						break;
					}
				}
				return kept;
			}
		};

		return {
			onComment: (
				/** @type {boolean} */ isBlock,
				/** @type {string} */ text,
				/** @type {number} */ start,
				/** @type {number} */ end
			) => {
				// The parser reports the hashbang line too, which `shebang` reads.
				if (start === 0 && source.startsWith("#!")) return;
				let nlb = brokenLine;
				for (let i = previousEnd; !nlb && i < start; i++) {
					const code = source.charCodeAt(i);
					nlb =
						code === 10 || code === 13 || code === 0x2028 || code === 0x2029;
				}
				// A block comment is read with every line break in it spelled `\n`,
				// which is what the original's tokenizer leaves for the printer to write.
				const value = isBlock
					? text.replace(/\r\n|[\r\u2028\u2029]/g, "\n")
					: text;
				// WHY: the original's tokenizer steps over a comment's own characters before
				// it makes the token, so one holding a line break reads as having a
				// break before it as well as breaking the line for what follows.
				brokenLine = isBlock && value.includes("\n");
				read(count, isBlock ? 2 : 1, value, start, end, nlb || brokenLine);
				previousEnd = end;
			},
			onToken: (/** @type {TokenRead} */ token) => {
				let nlb = brokenLine;
				const from = token.start;
				for (let i = previousEnd; !nlb && i < from; i++) {
					const code = source.charCodeAt(i);
					nlb =
						code === 10 || code === 13 || code === 0x2028 || code === 0x2029;
				}
				brokenLine = false;
				const type = token.type;
				if (count === capacity) grow();
				starts[count] = from;
				// A node ends at the last token it holds, which is never the one past
				// the source: the original leaves the comments after it on the token before.
				ends[count] = type === tokTypes.eof ? NO_END : token.end;
				tokenFlags[count] =
					(nlb ? LINE_BREAK : 0) | (type === tokTypes.parenL ? OPEN_PAREN : 0);
				count++;
				previousEnd = token.end;
			},
			shebang: (/** @type {string} */ text) => {
				read(0, 5, text, 0, 2 + text.length, false);
			},
			trim: () => {
				// The parse is over: the room it was given beyond what it read goes.
				starts = trimScratch(starts, count);
				ends = trimScratch(ends, count);
				tokenFlags = trimScratch(tokenFlags, count);
			},
			finish: () => {
				// Everything only the parse needed goes.
				let gaps = count + 2;
				// In order, as the gaps are read, but for one given a list ahead; a
				// gap whose list stayed empty holds none.
				listed.sort((a, b) => a - b);
				let kept = 0;
				for (const gap of listed) {
					if (lists[gapLists[gap]].length === 0) {
						gapLists[gap] = 0;
						continue;
					}
					listed[kept++] = gap;
					if (gap >= gaps) gaps = gap + 1;
				}
				listed.length = kept;
				const flags = scratchBytes(gaps);
				for (const gap of listed) flags[gap] = 1;
				commentedGaps = flags;
			},
			at: (
				/** @type {number} */ pos,
				/** @type {boolean} */ ending,
				/** @type {number=} */ forward
			) => {
				const offsets = ending ? ends : starts;
				// A node's end from its start, its start from the start before.
				const hint = ending ? lastFound : lastStart;
				// Mostly the token just found: offsets rise, so one there is the
				// token asked for.
				if (forward === undefined && hint < count && offsets[hint] === pos) {
					lastFound = hint;
					return base + hint;
				}
				let low = 0;
				// What the parse has read, which is short of the room it was given.
				let high = count - 1;
				// Every token before `low` is before `pos`, and none after `high` is.
				if (hint <= high) {
					if (ending ? offsets[hint] <= pos : offsets[hint] < pos) {
						low = hint + 1;
						// Mostly a few tokens on, so each step is twice the last one.
						for (let step = 1; low + step <= high; step *= 2) {
							const far = low + step - 1;
							if (ending ? offsets[far] <= pos : offsets[far] < pos) {
								low = far + 1;
							} else {
								high = far - 1;
							}
						}
					} else {
						high = hint - 1;
						const far = hint - 32;
						if (
							far >= 0 &&
							(ending ? offsets[far] <= pos : offsets[far] < pos)
						) {
							low = far + 1;
						}
					}
				}
				// The last token ending by `pos`, or the first one starting from it.
				while (low <= high) {
					const middle = (low + high) >> 1;
					if (ending ? offsets[middle] <= pos : offsets[middle] < pos) {
						low = middle + 1;
					} else {
						high = middle - 1;
					}
				}
				lastFound = low;
				if (!ending) lastStart = low;
				let index = ending ? high : low;
				if (forward !== undefined && index >= 0) {
					// What `peek()` holds: a token the parse may not have read
					// when a node is given it, and the one past the source where the
					// parse ends before reaching that far.
					index += forward;
					if (index >= count) return base + index;
				}
				return index < 0 || index >= count ? undefined : base + index;
			},
			table
		};
	};

	// The parse options read, each at its default; any other is refused.
	/** @type {{ bareReturns: boolean, ecma: number | null, filename: string | null, html5Comments: boolean, module: boolean, shebang: boolean, toplevel: null }} */
	const PARSE_DEFAULTS = {
		bareReturns: false,
		ecma: null,
		filename: null,
		html5Comments: true,
		module: false,
		shebang: true,
		toplevel: null
	};

	/**
	 * @param {string} source the source
	 * @param {typeof PARSE_DEFAULTS & { [PARSE_FUNCTION_BODY]?: "commonjs" | "event-handler" }} options the original's parse options
	 * @returns {JavascriptParseOptions} what to ask webpack's parser for
	 */
	const parserOptions = (source, options) => {
		const body = options[PARSE_FUNCTION_BODY];
		const functionBody = body !== undefined;
		return {
			// acorn's `commonjs` reads the program as a function's body.
			sourceType: functionBody
				? "commonjs"
				: options.module
					? "module"
					: "script",
			// the original's parser keeps a parenthesis in the tokens of the expression it
			// holds, which the printer and the source map both read.
			preserveParens: true,
			// WHY: `await` outside a module is an ordinary name a script may call, so
			// reading it as the operator turns `await(x)` into `await x`, which no
			// longer parses. The other two cannot change what a name means, and a
			// bundled asset holds `super` outside a method.
			allowReturnOutsideFunction: Boolean(options.bareReturns),
			allowAwaitOutsideFunction: Boolean(options.module),
			allowSuperOutsideMethod: true,
			allowHashBang:
				body !== "event-handler" &&
				Boolean(options.shebang) &&
				source.startsWith("#!"),
			// the original reads module syntax in a script too, and `import defer`.
			allowImportExportEverywhere: !functionBody && !options.module,
			importPhases: true
		};
	};

	/**
	 * Parses a source with webpack's parser, its tokens and comments kept as
	 * the original's tokenizer leaves them, and converts what it read.
	 * @template T
	 * @param {string} text the source
	 * @param {typeof PARSE_DEFAULTS} options the original's parse options, defaulted
	 * @param {string | null} filename what its tokens name as their file
	 * @param {number} base the number of its first token
	 * @param {(program: number, tokenAt: (pos: number, ending: boolean, forward?: number) => number | undefined, table: TokenTable) => T} convert what to make of the parsed program, before the tokens are narrowed
	 * @returns {{ result: T, table: TokenTable }} what `convert` made, and the table the tokens' numbers are read through
	 */
	const readSource = (text, options, filename, base, convert) => {
		/** @type {T | undefined} */
		let result;
		/** @type {TokenTable | undefined} */
		let table;
		try {
			const tokens = collectTokens(text, filename, base);
			table = tokens.table;
			if (options.shebang && text.startsWith("#!")) {
				// The hashbang ends at the first line terminator, whichever it is.
				const line = text.search(/[\n\r\u2028\u2029]/);
				tokens.shebang(text.slice(2, line === -1 ? text.length : line));
			}
			// without a `parseError` callback the parse throws rather than stops
			const program = /** @type {number} */ (
				parseProgram(text, 0, {
					...parserOptions(text, options),
					onComment: tokens.onComment,
					// The parser itself at each token, which keeps its token fast path
					// and spares a token object a reader would only copy from.
					onTokenRead: tokens.onToken
				})
			);
			tokens.trim();
			result = convert(program, tokens.at, table);
			tokens.finish();
		} catch (error) {
			const { loc, pos } =
				/** @type {{ loc?: { line: number, column: number }, pos: number }} */ (
					error
				);
			if (!(error instanceof SyntaxError) || !loc) throw error;
			// The message without the position webpack's parser appends to it.
			const { message } = error;
			throwParseError(
				message.slice(0, message.lastIndexOf(` (${loc.line}:${loc.column})`)),
				filename,
				loc.line,
				loc.column,
				pos
			);
		}
		return {
			result,
			table
		};
	};

	/**
	 * `parse` of one source into a `SyntaxTree` rather than the original's
	 * nodes, with the tokens and comments `parse` reads.
	 * @template T
	 * @param {string} text the source
	 * @param {ParseOptions} givenOptions the original's parse options
	 * @param {(tree: SyntaxTree, program: number, tokenAt: (pos: number, ending: boolean, forward?: number) => number | undefined, table: TokenTable) => T} readTokens what to read off the tree's tokens, before they are narrowed
	 * @returns {{ tree: SyntaxTree, program: number, tables: TokenTables, read: T, module: boolean }} the tree, its program, the tables its tokens' numbers are read through, what `readTokens` read, and whether it imports or exports
	 */
	parse.parseTree = (text, givenOptions, readTokens) => {
		const options = defaults(givenOptions, PARSE_DEFAULTS, true);
		const filename =
			typeof options.filename === "string" ? options.filename : null;
		const tables = new TokenTables();
		// Written by `readSource`'s callback, which narrowing does not follow
		let tree = /** @type {SyntaxTree | null} */ (null);
		let program = 0;
		let module = false;
		/** @type {{ result: T, table: TokenTable }} */
		let source;
		try {
			source = readSource(
				text,
				options,
				filename,
				// Never 0, which a node without a token holds.
				1,
				(written, tokenAt, ownTable) => {
					program = written;
					tree = /** @type {SyntaxTree} */ (takeParsedTree());
					// `A` reads this tree through the run, which keeps and releases it
					readParsedTree(tree, text);
					const count = A.fieldCount(Field.body, program);
					for (let i = 0; i < count && !module; i++) {
						const type = A.type(A.field(i, Field.body, program));
						module =
							type === NodeType.ImportDeclaration ||
							type === NodeType.ExportNamedDeclaration ||
							type === NodeType.ExportDefaultDeclaration ||
							type === NodeType.ExportAllDeclaration;
					}
					return readTokens(tree, program, tokenAt, ownTable);
				}
			);
		} catch (error) {
			if (tree !== null) tree.release();
			throw error;
		}
		const { result: read, table } = source;
		tables.add(table);
		return {
			tree: /** @type {SyntaxTree} */ (tree),
			program,
			tables,
			read,
			module
		};
	};
};

/**
 * The compress options, defaulted, as the compressor reads them.
 * @typedef {object} CompressOptions
 * @property {boolean} arrows whether an object's method returning a value prints as an arrow
 * @property {boolean} computedProps whether constant computed keys become plain
 * @property {boolean} conditionals whether conditionals are simplified
 * @property {boolean} deadCode whether unreachable code is dropped
 * @property {boolean | string[]} dropConsole whether `console` calls are dropped, or which of its methods
 * @property {boolean} dropDebugger whether `debugger` statements are dropped
 * @property {number} ecma which edition the output may use
 * @property {number} builtinsEcma which edition's builtins may be assumed, the compressor's `ecma` where not given
 * @property {false | { [key: string]: EvaluatedValue }} globalDefs the globals replaced, by name
 * @property {boolean} ie8 whether the output works around that engine
 * @property {boolean | number} inline whether functions are inlined where called, `0` read as `false`
 * @property {boolean} joinVars whether neighboring declarations are joined
 * @property {boolean | RegExp} keepClassnames which class names survive
 * @property {boolean} keepFargs whether a function's trailing parameters nothing reads stay
 * @property {boolean | RegExp} keepFnames which function names survive
 * @property {boolean} keepInfinity whether `Infinity` is kept as written
 * @property {boolean} module whether the source is a module
 * @property {boolean} negateIife whether an immediately called function is negated
 * @property {string[] | null} pureFuncs the calls assumed pure
 * @property {boolean} pureConversions whether conversions are assumed to have no side effect
 * @property {boolean | "strict"} pureGetters whether a property read is assumed to run no getter: "strict" but where the value may be `null`, `undefined` or an object literal with a getter, true but where it may be `null` or `undefined`
 * @property {boolean} pristineGlobals whether the built-ins are taken as native but where the program names a write to one; false where it may replace any, as `globalThis[k] = C` or a polyfill may
 * @property {boolean} sideEffects whether side-effect-free statements are dropped
 * @property {string | string[] | RegExp | ((definition: NamedDefinition) => boolean) | null} topRetain the top-level names kept
 * @property {boolean | string} toplevel whether top-level names may be dropped, or which kinds
 * @property {boolean} unsafe whether unsafe transforms run
 * @property {boolean} unsafeArrows whether a function reading none of its own `this` or `arguments` prints as an arrow, which `new` cannot call
 * @property {boolean} unsafeRegexp whether a constant holding a regular expression prints that expression at each read, a new object each time
 * @property {boolean} unsafeSymbols whether `unsafe` drops the description a symbol is called with
 * @property {boolean} unused whether unused names are dropped
 */

/**
 * `format` options, defaulted, as the stream reads them.
 * @internal
 * @typedef {object} FormatSettings
 * @property {boolean} asciiOnly whether only ASCII is written
 * @property {boolean} beautify whether the output is laid out to read, always false here
 * @property {boolean} braces whether every body is braced, always false here
 * @property {boolean | string | RegExp | ((node: CommentedNode, comment: KeptComment) => boolean)} comments which comments are kept
 * @property {number} ecma which edition the output may use
 * @property {boolean} ie8 whether the output works around that engine
 * @property {number} indentLevel how far a level indents, unread here
 * @property {number} indentStart how far the output indents, unread here
 * @property {boolean} inlineScript whether `</script` is escaped
 * @property {boolean} keepNumbers whether numbers are written as read
 * @property {boolean} keepQuotedProps whether quoted keys stay quoted
 * @property {number | false} maxLineLen how long a line may be, unread here
 * @property {string | null} preamble text written first
 * @property {boolean} preserveAnnotations whether annotation comments are kept
 * @property {boolean} quoteKeys whether every key is quoted
 * @property {number} quoteStyle which quote strings are written with
 * @property {boolean} safari10 whether the output works around that engine
 * @property {boolean} semicolons whether statements end in semicolons rather than line breaks
 * @property {boolean} shebang whether a shebang is kept
 * @property {boolean | undefined} shorthand whether properties are written in shorthand, undefined until read from `ecma`
 * @property {boolean | undefined} templateLiteral whether a string the source writes quoted may print as a template literal, undefined until read from `ecma`
 * @property {SourceMapBuilder | null} sourceMap where mappings are recorded
 * @property {boolean} webkit whether the output works around that engine
 * @property {number} width how wide a line may be, unread here
 * @property {boolean} wrapIife whether an immediately called function is parenthesized
 * @property {boolean} wrapFuncArgs whether a function passed as an argument is parenthesized
 */
/** @typedef {FormatSettings[keyof FormatSettings]} FormatSettingValue any one format option's value */

/**
 * A literal with its `\t` or `\n` escapes, as asked, written as the character
 * each stands for: one byte where the escape is two. A tab is legal in any
 * quoted string, a line break in a template alone.
 * @param {string} literal a quoted string or template literal
 * @param {boolean} tabs whether its `\t` escapes are written raw
 * @param {boolean} lineBreaks whether its `\n` escapes are written raw
 * @returns {string} the same literal, those escapes unescaped
 */
const unescapeWhitespace = (literal, tabs, lineBreaks) => {
	let result = "";
	let start = 0;
	// Each backslash takes the character after it, so `\\t` stays as it is.
	for (
		let i = literal.indexOf("\\");
		i !== -1;
		i = literal.indexOf("\\", i + 2)
	) {
		const code = literal.charCodeAt(i + 1);
		if ((tabs && code === 116) || (lineBreaks && code === 110)) {
			result += `${literal.slice(start, i)}${code === 116 ? "\t" : "\n"}`;
			start = i + 2;
		}
	}
	return result + literal.slice(start);
};

// A program writes its strings' line breaks raw once its source spells `\n`
// this many times, and at least once in this many characters.
const LINE_BREAK_ESCAPES = 1000;
const LINE_BREAK_SPACING = 500;

/**
 * Whether a string writes its tabs raw: a long one holding several, as a
 * short one's `\t` gzips better kept, matching the escapes near it.
 * @param {string} str a string's value
 * @returns {boolean} true when it does
 */
const writesTabsRaw = (str) =>
	str.length >= 100 && str.indexOf("\t") !== str.lastIndexOf("\t");

/**
 * @param {string} text a source
 * @returns {number} how many `\n` escapes it spells
 */
const countLineBreakEscapes = (text) => {
	let escapes = 0;
	for (let i = text.indexOf("\\n"); i !== -1; i = text.indexOf("\\n", i + 2)) {
		escapes++;
	}
	return escapes;
};

/**
 * Whether strings write their line breaks raw, as templates: only where
 * their source spells `\n` often and densely, since gzip codes a raw line
 * break short only once it is frequent, and a mix breaks repeats.
 * @param {number} escapes how many `\n` escapes the source spells
 * @param {number} length how long the source is
 * @returns {boolean} true when they do
 */
const spellsLineBreaksDensely = (escapes, length) =>
	escapes >= LINE_BREAK_ESCAPES && escapes * LINE_BREAK_SPACING >= length;
/**
 * A string's value as a template literal, its line breaks written raw.
 * @param {MinifiedOutput} stream the stream printed into
 * @param {string} str the value
 * @param {boolean} tabs whether its tabs are written raw too
 * @returns {string} the template literal
 */
const lineBreakTemplate = (stream, str, tabs) => {
	let literal = stream.encodeString(str, "`");
	if (literal.includes("${")) literal = literal.replace(/\${/g, "\\${");
	return unescapeWhitespace(literal, tabs, true);
};
/**
 * @param {MinifiedOutput} stream the stream printed into
 * @param {string} text a program's source
 * @returns {boolean} whether its strings write their line breaks raw
 */
const writesLineBreaksRawIn = (stream, text) =>
	stream.option("templateLiteral") === true &&
	spellsLineBreaksDensely(countLineBreakEscapes(text), text.length);

/** @typedef {"sloppy" | number} NativeCondition `unsafe`, or `builtinsEcma >= N` */
/** @typedef {string | { name: string, when: NativeCondition[] }} NativeName a name and what it is gated on */

// What `regexp_source_fix` writes in place of each line terminator.
const LINE_TERMINATOR_ESCAPES = {
	"\0": "0",
	"\n": "n",
	"\r": "r",
	"\u2028": "u2028",
	"\u2029": "u2029"
};

/**
 * `regexp_source_fix`: escapes each line terminator, and `\0`, a
 * regular expression's source holds, where no backslash escapes it already.
 * @param {string} source a regular expression's source
 * @returns {string} the source escaped
 */
const regexpSourceFix = (source) =>
	source.replace(
		/[\0\n\r\u2028\u2029]/g,
		/**
		 * Escapes one line terminator, where no backslash escapes it.
		 * @param {string} match the line terminator
		 * @param {number} offset its offset in the source
		 * @returns {string} the line terminator, escaped where it needs to be
		 */
		(match, offset) => {
			const escaped =
				source[offset - 1] === "\\" &&
				(source[offset - 2] !== "\\" ||
					/(?:^|[^\\])(?:\\{2})*$/.test(source.slice(0, offset - 1)));
			return (
				(escaped ? "" : "\\") +
				LINE_TERMINATOR_ESCAPES[
					/** @type {keyof typeof LINE_TERMINATOR_ESCAPES} */ (match)
				]
			);
		}
	);

// the original's order for a regular expression's flags; any it does not know follow.
const REGEXP_FLAG_ORDER = "dgimsuyv";

// A regular expression's `</script`, which would end an inline script element.
// What TypeScript reads as a declaration's first word where a name follows it,
// as `as` does in `type as T`.
const OPENS_DECLARATION =
	/^(?:accessor|interface|let|module|namespace|private|protected|public|readonly|static|type|using)$/;
const REGEXP_SLASH_SCRIPT = /(<\s*\/\s*script)/i;
const REGEXP_STARTS_WITH_SCRIPT = /^\s*script/i;

/**
 * @param {string} _match the whole match
 * @param {string} slashScript the `</script` matched
 * @returns {string} the same with its slash escaped
 */
const escapeSlashScript = (_match, slashScript) =>
	slashScript.replace("/", "\\/");

/**
 * @param {string} flags a regular expression's flags
 * @returns {string} the same, in the original's order
 */
const sortRegexpFlags = (flags) => {
	const existing = new Set(flags);
	let out = "";
	for (const flag of REGEXP_FLAG_ORDER) {
		if (existing.has(flag)) {
			out += flag;
			existing.delete(flag);
		}
	}
	for (const flag of existing) out += flag;
	return out;
};

/**
 * `print_property_name`, over the reserved words its parser reads.
 * @param {ParseModule} parse the parser, its reserved words read
 * @returns {PrintPropertyName} the printer of a property's name
 */
const createPrintPropertyName = (parse) => {
	const { ALL_RESERVED_WORDS } =
		/** @type {{ ALL_RESERVED_WORDS: Set<string> }} */ (parse);
	const unicode = createUnicode();
	/**
	 * @param {string} key the property name
	 * @param {string | undefined} quote the quote it was written with
	 * @param {MinifiedOutput} output the stream printed into
	 * @returns {boolean} whether it printed as a bare name
	 */
	const printPropertyName = (key, quote, output) => {
		if (output.option("quoteKeys")) {
			output.printString(key);
			return false;
		}
		// An import attribute, given no quote, takes no number.
		if (quote !== undefined && `${Number(key)}` === key && Number(key) >= 0) {
			if (output.option("keepNumbers")) {
				output.print(key);
				return false;
			}
			output.print(
				makeNum(/** @type {number} */ (/** @type {number | string} */ (key)))
			);
			return false;
		}
		const printString = ALL_RESERVED_WORDS.has(key)
			? output.option("ie8")
			: output.option("ecma") < 2015 || output.option("safari10")
				? !unicode.isBasicIdentifier(key)
				: !unicode.isIdentifierString(key, true);
		if (printString || (quote && output.option("keepQuotedProps"))) {
			output.printString(key, quote);
			return false;
		}
		output.printName(key);
		return true;
	};
	return printPropertyName;
};

/** @typedef {(key: string, quote: string | undefined, output: MinifiedOutput) => boolean} PrintPropertyName prints a property's name, answering whether it printed as a bare name */

/**
 * A string's spelling made safe in an inline `<script>`, as `encodeString`
 * makes a value: each escape added reads as what it replaces.
 * @param {string} spelling the text between a string's quotes
 * @returns {string} the same string, spelled so no `</script` or `<!--` shows
 */
const inlineScriptSpelling = (spelling) =>
	spelling
		.replace(/<\u002F(script)([>/\t\n\f\r ])/gi, "<\\/$1$2")
		// An escaped `\<` gives its backslash up to the `\x3c` taking its place.
		.replace(
			/(\\*)\u003C!--/g,
			/**
			 * Escapes one `<!--`, giving an escaping backslash up to the escape.
			 * @param {string} _match the `<!--` and the backslashes before it
			 * @param {string} slashes the backslashes
			 * @returns {string} the `<!--` escaped
			 */
			(_match, slashes) =>
				`${slashes.length % 2 === 1 ? slashes.slice(1) : slashes}\\x3c!--`
		)
		.replace(/--\u003E/g, "--\\x3e");

// What the tree printer marks a node with beyond its type: a property of a
// binding pattern, whose key the original quotes its own way, and a number too large
// for a double, which the original reads as the name `Infinity`.
const MARK_BINDING_PROPERTY = 1;
const MARK_INFINITY = 2;

/**
 * Where each node of a `SyntaxTree` starts and ends among its parse's tokens,
 * and what the tree conversion makes of it, by node.
 * @typedef {object} TreeTokens
 * @property {Int32Array} starts each node's first token's number, 0 for none
 * @property {Int32Array} ends each node's last token's number, 0 for none
 * @property {Uint8Array} types each node's `NodeType`, as the original's conversion types it
 * @property {Uint8Array} marks each node's `MARK_` bits
 * @property {number} first the number of the source's first token
 */

/**
 * Names the definitions but those it finds no name of prints, once the print
 * found what prints, how many reads of each go and which script globals keep
 * their names; without any of these, names every one.
 * @typedef {(unprinted?: Set<MinifierVariable> | null, readsGone?: Map<TreeDefinition, number> | null, keptGlobals?: Set<string> | null, placements?: Map<MinifierVariable, MinifierScope> | null, absent?: Uint8Array | null, absenceMask?: number, captureBarriers?: Set<MinifierScope> | null) => void} NameDefinitions
 */
/**
 * The scopes `readTreeScopes` read of a parsed tree, and what the mangle plugin
 * named in them, for the tree printer.
 * @typedef {object} TreeNames
 * @property {number[] | null} declarators declarators in scope order, negated for `for-in` and `for-of` bindings, null without compression
 * @property {TreeDefinition[]} definitions each name's definition, by its node
 * @property {Map<string, string> | null} privateNames each private name's new name, null for none renamed
 * @property {number[] | null} aliases for the one pass, the declarators whose name no read reads any more
 * @property {MinifierScope | null} toplevel for the one pass, the program's scope, null where no local name is read in a scope other than its own
 * @property {Set<number> | null} goneReads for the one pass, the names read only in what nothing reads, dropped but still in the tree
 * @property {number[] | null} movedFunctions for the one pass, each declarator of a function read once and that read, in pairs
 * @property {number[] | null} deadFunctionReads for the one pass, the other read of a moved function, setting a name nothing reads, which prints `void 0`
 * @property {number[] | null} selfMovedFunctions the moved function nodes retaining invocation frames and any live self binding
 * @property {((text: string, places: Map<number, string>, others: Set<string>) => string) | null} settleLetters gives a short program's one-character names the letters gzip codes smallest, told where each is printed and the other names of the program; null where its names stay as given
 * @property {NameDefinitions | null} nameDefinitions for the one pass, what names the definitions once it is known which print, null where they keep their names
 * @property {PropertyNames | null} properties for the one pass, the names property mangling gives, null where properties keep theirs
 * @property {Set<number> | null} propertyStrings the string literals renamed as property names, null where none are
 * @property {Set<string> | null} reserved the names mangling must not give, which an edit that sets a name adds to
 * @property {boolean} needsGlobalNames whether script bindings or a name cache need global property reads
 * @property {boolean=} coalescesEmptyParams whether discarded empty-function parameters can share a name
 * @property {number=} singleCharacterNameCount the default allocator's leading-name count without spelling hints, zero for other policies
 * @property {Map<number, string>} sourceNames how the source spells each identifier written with a name its definition does not have
 * @property {boolean} renames whether mangling renames the definitions, false where every name prints as written
 * @property {boolean} renamesTop whether it renames those of the top level too
 * @property {((count: number) => void) | null=} countConstLets applies committed const-to-let keyword differences before naming
 */

/**
 * A source `parse.parseTree` read for the tree printer.
 * @typedef {object} ParsedTree
 * @property {SyntaxTree} tree the tree
 * @property {number} program its program
 * @property {string} text the source it was read from
 * @property {TokenTables} tables what its tokens' numbers are read through
 * @property {TreeTokens | null} read its nodes' tokens, null where nothing printing it reads them
 * @property {boolean} module whether it imports or exports
 * @property {(node: number, message: string) => never} raise throws a parse error at a node
 * @property {Partial<CompressOptions> | null} compress what it is compressed by, set by the compression plugin
 * @property {Compression | null} compression what the compression plugin decides by, handed to the print, null where it compresses nothing
 * @property {MinifierScopeOptions | null} scopeOptions how the compression plugin has its scopes read, null where nothing compresses it
 * @property {TreeNames | null} names its scopes, and the names the mangle plugin gave, null where it is neither compressed nor mangled
 * @property {(() => void) | null} finish what the mangle plugin runs once the tree is printed, null for nothing
 * @property {boolean} visited whether visitors go over the tree once its scopes are read, where they may edit it
 * @property {(() => () => void) | null} holdNames holds what the mangle plugin names by while visitors are waited for, null where it names nothing
 */

/**
 * What reads the tokens of a source `parse.parseTree` reads for the one pass.
 * @returns {(tree: SyntaxTree, program: number, at: (pos: number, ending: boolean, forward?: number) => number | undefined, table: TokenTable) => TreeTokens} reads each node's tokens
 */
const createTreeTokenReader = () => {
	const { getChildFields } = require("./syntax-core");
	const { A, Field, Flag, NodeType } = require("./syntax-parser");

	const CHILD_FIELDS = getChildFields();

	/**
	 * @param {number} type a node's type
	 * @param {number} field one of its fields
	 * @param {boolean} binding whether the node is part of a binding pattern
	 * @returns {boolean} whether what the field holds is
	 */
	const bindsIn = (type, field, binding) => {
		switch (type) {
			case NodeType.FunctionDeclaration:
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression:
				return field === Field.params;
			case NodeType.VariableDeclarator:
				return field === Field.id;
			case NodeType.CatchClause:
				return field === Field.param;
			case NodeType.ObjectPattern:
			case NodeType.ArrayPattern:
			case NodeType.RestElement:
				return binding;
			case NodeType.AssignmentPattern:
				return binding && field === Field.left;
			case NodeType.Property:
				return binding && field === Field.value;
			default:
				return false;
		}
	};

	/**
	 * Reads the tokens each node starts and ends at as the original's conversion gives
	 * them, binding a parenthesis's comments as it does: the parenthesized
	 * expression takes the parentheses' tokens.
	 * @param {SyntaxTree} tree the tree
	 * @param {number} program its program
	 * @param {(pos: number, ending: boolean, forward?: number) => number | undefined} at the token at an offset
	 * @param {TokenTable} table the table the tokens' numbers are read through
	 * @returns {TreeTokens} what was read
	 */
	const readTreeTokens = (tree, program, at, table) => {
		// The program is the last node the parser makes.
		const capacity = columnSizeFor(program + 1);
		// `A.type`, `A.start` and `A.end`, read in place: these run per node
		const treeTypes = tree._types;
		const treeStarts = tree._starts;
		const treeEnds = tree._ends;
		const bases = tree._bases;
		const slots = tree._slots;
		const listStarts = tree._listStarts;
		const listLengths = tree._listLengths;
		const listItems = tree._listItems;
		const childFrom = tree._childFrom;
		const childSlots = tree._childSlots;
		const starts = scratchInts(capacity).fill(0);
		const ends = scratchInts(capacity).fill(0);
		const types = scratchBytes(capacity);
		const marks = scratchBytes(capacity);

		/**
		 * @param {number} pos an offset
		 * @param {boolean} ending true for the last token ending by it, else the first starting from it
		 * @param {number=} forward how many tokens further on
		 * @returns {number} the token's number, 0 for none
		 */
		const tokenAt = (pos, ending, forward) => {
			const token = at(pos, ending, forward);
			return token === undefined ? 0 : token;
		};

		/**
		 * @param {number} number a token's number, 0 for none
		 * @returns {number} its index in the table, -1 for none
		 */
		const indexOf = (number) => (number === 0 ? -1 : number - table.base);

		/**
		 * @param {number} node a node, a parenthesis among them
		 * @param {boolean} binding whether it is part of a binding pattern
		 * @returns {void}
		 */
		const readChild = (node, binding) => {
			if (treeTypes[node] === NodeType.ParenthesizedExpression) {
				readParenthesized(node);
			} else {
				read(node, binding);
			}
		};

		/**
		 * @param {number} node a node not a parenthesis
		 * @param {boolean} binding whether it is part of a binding pattern
		 * @returns {void}
		 */
		const read = (node, binding) => {
			const type = treeTypes[node];
			let printedType = type;
			if (type !== NodeType.Property) {
				starts[node] = tokenAt(treeStarts[node], false);
				// A sequence ends two tokens past its last expression. An arrow has no end token.
				if (type !== NodeType.ArrowFunctionExpression) {
					ends[node] = tokenAt(
						treeEnds[node],
						true,
						type === NodeType.SequenceExpression ? 2 : undefined
					);
				}
			}
			switch (type) {
				case NodeType.Property: {
					// the original's parser opens a computed property at its `[`, but a
					// binding pattern's at its key, as its conversion does.
					const key = A.field(0, Field.key, node);
					const opensAt = !binding && A.flag(Flag.computed, node) ? node : key;
					starts[node] = tokenAt(A.start(opensAt), false);
					ends[node] = tokenAt(A.end(A.field(0, Field.value, node)), true);
					if (binding) marks[node] = MARK_BINDING_PROPERTY;
					break;
				}
				case NodeType.FunctionDeclaration:
					if (A.field(0, Field.id, node) === 0) {
						printedType = NodeType.FunctionExpression;
					}
					break;
				case NodeType.ClassDeclaration:
					if (A.field(0, Field.id, node) === 0) {
						printedType = NodeType.ClassExpression;
					}
					break;
				case NodeType.Literal:
					if (A.value(node) === Infinity) {
						printedType = NodeType.Identifier;
						marks[node] = MARK_INFINITY;
					}
					break;
				case NodeType.ImportAttribute:
					printedType = NodeType.Property;
					break;
				default:
			}
			types[node] = printedType;
			// The tree lists a type's slots in the order of its fields.
			const fields = CHILD_FIELDS[type];
			const firstSlot = childFrom[type];
			for (let f = 0; f < fields.length; f++) {
				const encoded = childSlots[firstSlot + f];
				const held = slots[bases[node] + (encoded >> 1)];
				if (held === 0) continue;
				const childBinding = bindsIn(type, fields[f], binding);
				if ((encoded & 1) === 0) {
					readChild(held, childBinding);
					continue;
				}
				const end = listStarts[held] + listLengths[held];
				for (let i = listStarts[held]; i < end; i++) {
					if (listItems[i] !== 0) readChild(listItems[i], childBinding);
				}
			}
		};

		/**
		 * @param {number} paren a parenthesized expression
		 * @returns {number} the expression it holds, past any other parentheses
		 */
		const readParenthesized = (paren) => {
			const inner = A.field(0, Field.expression, paren);
			let expression = inner;
			if (A.type(inner) === NodeType.ParenthesizedExpression) {
				expression = readParenthesized(inner);
			} else {
				read(inner, false);
				// the original reads a sequence's end off `peek()` once the parenthesis
				// holding it is read, so it ends two tokens past the close.
				if (A.type(inner) === NodeType.SequenceExpression) {
					ends[inner] = tokenAt(A.end(paren), true, 2);
				}
			}
			const open = tokenAt(A.start(paren), false);
			const close = tokenAt(A.end(paren), true);
			if (open !== 0 && close !== 0 && table.commentCount() !== 0) {
				bindParenthesisComments(
					table,
					indexOf(open),
					indexOf(close),
					indexOf(starts[expression]),
					indexOf(ends[expression])
				);
			}
			starts[expression] = open;
			ends[expression] = close;
			return expression;
		};

		read(program, false);
		return { starts, ends, types, marks, first: table.base };
	};
	return readTreeTokens;
};

/** @type {PrinterModules | undefined} */
let loaded;

/**
 * The format options defaulted and checked as `OutputStream(options)`
 * does: an option it does not know, or a bad comments regexp, throws.
 * @param {Partial<FormatSettings>} given the format options, as a caller passes them
 * @returns {FormatSettings} the options, defaulted
 */
const checkFormatOptions = (given) => {
	/** @type {FormatSettings} */
	const options = defaults(given, FORMAT_DEFAULTS, true);
	if (options.shorthand === undefined) options.shorthand = options.ecma > 5;
	if (options.templateLiteral === undefined) {
		options.templateLiteral = options.ecma >= 2015;
	}
	// the original compiles a comments option written as a regexp, so a bad one throws.
	const { comments } = options;
	if (typeof comments === "string" && /^\/.*\/[a-zA-Z]*$/.test(comments)) {
		const regexpEnd = comments.lastIndexOf("/");
		options.comments = new RegExp(
			comments.slice(1, regexpEnd),
			comments.slice(regexpEnd + 1)
		);
	}
	return options;
};

/** @import { JavascriptPath, JavascriptPrintContext, JavascriptProcessOptions, JavascriptVisitors, SyntaxTree as GenericSyntaxTree, JavascriptSourceType as GenericJavascriptSourceType, OnComment, JavascriptParseOptions, TokenRead } from "./syntax-parser.js" */
/** @import { MinifierScope as GenericMinifierScope, MinifierVariable as GenericMinifierVariable, MinifierScopeOptions, TreeDefinition as GenericTreeDefinition } from "./ScopeAnalyzer.js" */
/** @import { JavascriptPlugin } from "./JavascriptSourceProcessor.js" */
/** @import { NodeVisits, TreePlugin } from "../util/SourceProcessor.js" */
/** @import { SideEffectsContext as GenericSideEffectsContext, PrimitiveKind as GenericPrimitiveKind } from "./side-effects.js" */
/** @import LocConverterModule from "../util/LocConverter.js" */
/** @typedef {Omit<JavascriptProcessOptions, "compress"> & { parsed?: ParsedTree, leading?: { tables: TokenTables, token: number }, inlinesNames?: boolean, names?: TreeNames | null, compress?: Partial<CompressOptions> | null, compression?: Compression | null, mapsFrom?: { offset: number, trailing: number } }} NodePrintOptions the options a print runs with, how far into the text read the source mapped starts and how far before its end it stops, a `minify` parse whose comments print among them, or the first token of one where only those before it print, and whether the walk leaves names for their parents to print */
/** @typedef {{ at: number, taken: PrependComments }} PendingComments comments before a node a text opens with, and where in that text they go */

// The most nodes a program has, and the longest text it prints as, whose names'
// letters are settled by size: past those the letters counted decide well enough.
const SETTLED_NODES = 2000;
const SETTLED_LENGTH = 1500;

/**
 * Builds the JavaScript node printer: what a `SourceProcessor` run fires for
 * each node once its children are printed, writing the text `minify` writes
 * for a source it neither compresses nor mangles, comments aside.
 * @param {PrinterModules} modules the minifier's modules
 * @returns {{ beginPrint: (path: JavascriptPath, writer: JavascriptPrintContext, program: number, visits: boolean) => void, print: (path: JavascriptPath, writer: JavascriptPrintContext) => string }} the printer, and what reads a whole tree before it
 */
const createNodePrinter = (modules) => {
	const { A, Field, Flag, NodeType, Part } = require("./syntax-parser");
	const {
		CHILD_FIELDS,
		HOLDS_BODY,
		NAMING_ASSIGNMENTS,
		childOf,
		findCall,
		findIn,
		findNode,
		flaggedTokens,
		hasComments,
		hasEdgeComments,
		isAnonymousFunctionDefinition,
		isArgumentsName,
		isCallType,
		isClassType,
		isDirective,
		isForInType,
		isKeyValue,
		isLambdaType,
		isNumber,
		isPrivateIn,
		isScopeType,
		isStringStatement,
		isUnaryPrefix,
		isUnaryType,
		itemOf,
		keyName,
		moduleName,
		nameOf,
		operatorOf,
		sourceNameOf,
		startReading,
		stopReading,
		typeOf,
		unparenthesized
	} = require("./syntax-reader");

	/**
	 * @param {number} node a string literal
	 * @returns {string} the quote it was written with
	 */
	const quoteOf = (node) => /** @type {string} */ (A.textOf(Part.raw, node))[0];

	/**
	 * @param {number} node a node
	 * @returns {boolean} whether it is `Binary`
	 */
	const isBinary = (node) => {
		const type = typeOf(node);
		return (
			(type === NodeType.BinaryExpression && !isPrivateIn(node)) ||
			type === NodeType.LogicalExpression ||
			type === NodeType.AssignmentExpression ||
			type === NodeType.AssignmentPattern
		);
	};

	/**
	 * @param {number} node a node
	 * @returns {boolean} whether it is `UnaryPostfix`
	 */
	const isUnaryPostfix = (node) =>
		typeOf(node) === NodeType.UpdateExpression && !A.flag(Flag.prefix, node);

	/**
	 * @param {number} node a node
	 * @returns {boolean} whether it is `Dot` or `Sub`
	 */
	const isDotOrSub = (node) =>
		typeOf(node) === NodeType.MemberExpression &&
		A.type(A.field(0, Field.property, node)) !== NodeType.PrivateIdentifier;

	/**
	 * @param {number} node an `export default`
	 * @returns {boolean} whether it exports a value, not a named declaration
	 */
	const exportsValue = (node) => {
		const declaration = A.field(0, Field.declaration, node);
		const type = A.type(declaration);
		return (
			(type !== NodeType.FunctionDeclaration &&
				type !== NodeType.ClassDeclaration) ||
			A.field(0, Field.id, declaration) === 0
		);
	};

	// What the compression plugin decides by, null where it compresses nothing.
	let compression = /** @type {Compression} */ (
		/** @type {Compression | null} */ (null)
	);

	const { ALL_RESERVED_WORDS, PRECEDENCE } =
		/** @type {{ ALL_RESERVED_WORDS: Set<string>, PRECEDENCE: Record<string, number> }} */ (
			modules.parse
		);
	const { isIdentifierString } = createUnicode();
	const printPropertyName = createPrintPropertyName(modules.parse);
	// The types `isPassedOver` can answer true for, which no other is asked.
	const MAY_PASS_OVER = new Uint8Array(CHILD_FIELDS.length);
	for (const type of [
		NodeType.ParenthesizedExpression,
		NodeType.ImportDefaultSpecifier,
		NodeType.ClassBody,
		NodeType.BlockStatement,
		NodeType.ReturnStatement,
		NodeType.FunctionExpression,
		NodeType.AssignmentPattern
	]) {
		MAY_PASS_OVER[type] = 1;
	}
	// A text this long is made flat as it is printed, which lets go of the
	// pieces it was put together from rather than keep them to the end; one
	// mostly a child's text, flat already, is left for a longer one to copy.
	const FLATTEN_AT = 2048;

	// The print in progress: the context, its stream, the tree, and the path
	// the nodes holding the one printed are read off.
	/** @type {JavascriptPrintContext | null} */
	let writer = null;
	let output = /** @type {MinifiedOutput} */ (
		/** @type {MinifiedOutput | null} */ (null)
	);
	let tree = /** @type {SyntaxTree} */ (
		/** @type {SyntaxTree | null} */ (null)
	);
	let path = /** @type {JavascriptPath} */ (
		/** @type {JavascriptPath | null} */ (null)
	);
	// Read off a long text's first character, which is what makes it flat.
	let _flattened = 0;
	let rawLineBreaks = false;
	let mayUseAsm = false;
	// What each `use asm` covers, found once asked for.
	/** @type {number[] | null} */
	let asmRanges = null;
	// What a program prints before its statements: its `#!` line and `preamble`.
	let programPrefix = "";
	// By node, what its text leaves the text after it: the `;` it owes, a
	// number or regular expression printed last, the space or line break a
	// comment asks for, and, where comments are kept, the `)` it holds back.
	const NO_STATES = new Uint8Array(0);
	const NO_EDGES = new Int32Array(0);
	/** @type {Uint8Array} */
	let endState = NO_STATES;
	// By node, the codes its text opens and ends with, as the stream packs them.
	/** @type {Int32Array} */
	let heads = NO_EDGES;
	/** @type {Int32Array} */
	let tails = NO_EDGES;
	const OWES_SEMICOLON = 1;
	const ENDS_IN_LITERAL = 2;
	const NEEDS_SPACE = 4;
	const NEEDS_LINE_BREAK = 8;
	const OWES_PARENTHESIS = 16;
	const OPENS_PARENTHESIZED = 32;
	// A block whose statements owe no `;` before its closing brace.
	const SETTLES_LIST = 64;
	// Where comments are kept: the tokens each node starts and ends at, and by
	// node, the comments before nodes its text opens with, which wait for text
	// printed before them, each with where it goes in that text.
	/** @type {TreeTokens | null} */
	let commentTokens = null;
	// Converted types from readTreeTokens, only for walks without editing visitors.
	/** @type {Uint8Array | null} */
	let printedTypes = null;
	// Where only the comments before the first token print, that token.
	let leadingToken = 0;
	// Whether the walk leaves names unprinted, for their parent to print.
	let inlinesNames = false;
	// Where a map or settled letters need it: each child, the node its text is printed
	// in and where in that node's text it starts, three numbers a child.
	/** @type {Int32Array<ArrayBuffer> | null} */
	let placements = null;
	let placementsEnd = 0;
	// Whether the letters of a short program's names are settled once it prints.
	let settlesLetters = false;
	// And whether the sides of its comparisons and its separators are.
	let settlesSpelling = false;
	// By node whose text comments were printed into, where they stood and how
	// much they moved what follows, which sits that much later.
	/** @type {Map<number, [number, number]>} */
	const placementInserts = new Map();
	// The source those mappings point into, and where it starts in the text read.
	let mappedSource = "";
	let mappedOffset = 0;
	// The child whose text the next piece printed is, 0 for none.
	let placingChild = 0;
	// Whether statements, members and cases print on lines of their own.
	let beautifies = false;
	/** @type {Map<number, { text: string, document: import("../util/printDoc").Doc }> | null} */
	let documents = null;
	/** @type {Map<number, number> | null} */
	let layoutOffsets = null;
	// The program printed, and the built-ins it may replace by qualified name,
	// `Math.*` for every member, null until a fold first asks.
	let foldedProgram = 0;
	// Whether the braces the node printing now printed close a list owing a `;`.
	let bracesOwe = true;
	// By token, past the first one's number, whether comments are read before
	// it (1) or after it (2): most are asked for and few have any.
	/** @type {Uint8Array} */
	let commentFlags = new Uint8Array(0);
	let firstToken = 0;
	/** @type {Map<number, PendingComments[]>} */
	const pendingComments = new Map();
	// Whether the node printed opened with its own parenthesis.
	let currentParens = false;
	// The nodes holding the one printed, as the original's stack holds them: the
	// nodes its printer reaches past left out, innermost first. Only the first
	// `parentsFound` are, a count being quicker to reset than a length.
	/** @type {number[]} */
	const printedParents = [];
	let parentsFound = 0;
	let parentsRead = 0;
	let current = 0;
	// Whether the tree printed holds TypeScript's nodes, and what prints them,
	// made on the first such print.
	let writesTypes = false;
	let writesElements = false;
	// Whether the node's printer laid it out, as `layout` does any other.
	let ownsLayout = false;
	let elementPrinters = /** @type {ElementPrinters} */ (
		/** @type {ElementPrinters | null} */ (null)
	);
	let typePrinters = /** @type {TypeScriptPrinters} */ (
		/** @type {TypeScriptPrinters | null} */ (null)
	);
	// By list, its comparisons whose `<` a later `>` closes, only for walks
	// without editing visitors.
	/** @type {Map<number, Set<number>> | null} */
	let openingComparisons = null;

	/**
	 * @param {number} level how many levels further out than the parent
	 * @returns {number} a node holding the one printed, 0 past the program
	 */
	const ancestorOf = (level) => path.ancestor(level);

	/**
	 * @param {number} type a node's type
	 * @returns {boolean} whether it is `ObjectProperty`
	 */
	const isObjectPropertyType = (type) =>
		type === NodeType.Property ||
		type === NodeType.MethodDefinition ||
		type === NodeType.PropertyDefinition;

	/**
	 * @param {number} node a call or `new`
	 * @param {number} argument a node
	 * @returns {number} where the node is among the arguments, -1 for nowhere
	 */
	const argumentIndex = (node, argument) => {
		const count = A.fieldCount(Field.arguments, node);
		for (let i = 0; i < count; i++) {
			if (itemOf(i, Field.arguments, node) === argument) return i;
		}
		return -1;
	};

	/**
	 * @param {number} node a property
	 * @returns {boolean} whether it is in a binding pattern a declaration, parameter or `catch` binds
	 */
	const bindsDeclared = (node) => {
		let child = node;
		for (let level = 0; ; level++) {
			const parent = ancestorOf(level);
			switch (A.type(parent)) {
				// A property is never a default's value, which is an expression.
				case NodeType.ObjectPattern:
				case NodeType.ArrayPattern:
				case NodeType.RestElement:
				case NodeType.Property:
				case NodeType.AssignmentPattern:
					break;
				case NodeType.FunctionDeclaration:
				case NodeType.FunctionExpression:
				case NodeType.ArrowFunctionExpression:
					return A.field(0, Field.body, parent) !== child;
				case NodeType.VariableDeclarator:
					return A.field(0, Field.id, parent) === child;
				case NodeType.CatchClause:
					return A.field(0, Field.param, parent) === child;
				default:
					return false;
			}
			child = parent;
		}
	};

	/**
	 * The quote a member's key keeps, as the original's conversion reads it.
	 * @param {number} member a property, method or class field
	 * @returns {string | undefined} the quote, "" for none
	 */
	const keyQuoteOf = (member) => {
		if (A.type(member) === NodeType.ImportAttribute) return undefined;
		if (A.flag(Flag.computed, member)) return "";
		const key = A.field(0, Field.key, member);
		if (A.type(key) !== NodeType.Literal || typeof A.value(key) !== "string") {
			return "";
		}
		return A.type(member) === NodeType.Property && bindsDeclared(member)
			? '"'
			: quoteOf(key);
	};

	/**
	 * Whether the original's printer reaches past a node to its children, so that
	 * it never stands among the nodes holding the one printed.
	 * @param {number} node a node
	 * @param {number} parent the node holding it
	 * @param {number} grandparent the node holding that
	 * @returns {boolean} true when it is passed over
	 */
	const isPassedOver = (node, parent, grandparent) => {
		switch (A.type(node)) {
			case NodeType.ParenthesizedExpression:
			case NodeType.ImportDefaultSpecifier:
			case NodeType.ClassBody:
				return true;
			case NodeType.BlockStatement: {
				const type = A.type(parent);
				return (
					type === NodeType.FunctionDeclaration ||
					type === NodeType.FunctionExpression ||
					type === NodeType.ArrowFunctionExpression ||
					type === NodeType.CatchClause
				);
			}
			case NodeType.ReturnStatement: {
				return (
					A.type(grandparent) === NodeType.ArrowFunctionExpression &&
					arrowReturn(grandparent) === node
				);
			}
			case NodeType.FunctionExpression: {
				const type = A.type(parent);
				return (
					(type === NodeType.MethodDefinition ||
						(type === NodeType.Property && !isKeyValue(parent))) &&
					A.field(0, Field.value, parent) === node
				);
			}
			case NodeType.AssignmentPattern:
				return (
					A.type(parent) === NodeType.Property &&
					printsShorthandDefault(parent, grandparent)
				);
			default:
				return false;
		}
	};

	/**
	 * @param {number} holder the object literal or pattern holding a property
	 * @returns {boolean} whether its properties print as shorthands where they may, a pattern's always: it is ES2015 syntax itself
	 */
	const takesShorthands = (holder) =>
		output.option("shorthand") || A.type(holder) === NodeType.ObjectPattern;

	/**
	 * @param {number} node a property whose value is a default
	 * @param {number} holder the pattern holding it
	 * @returns {boolean} whether it prints as `{ a = b }`
	 */
	const printsShorthandDefault = (node, holder) => {
		if (!takesShorthands(holder)) return false;
		const left = childOf(Field.left, childOf(Field.value, node));
		const key = childOf(Field.key, node);
		return (
			typeOf(left) === NodeType.Identifier &&
			nameOf(left) === (A.flag(Flag.computed, node) ? undefined : keyName(key))
		);
	};

	/**
	 * `parent(level)` for the node printed.
	 * @param {number} level how many levels further out than the parent
	 * @returns {number} the node holding it, 0 past the root
	 */
	const parentAt = (level) => {
		// A name printed inside its parent's text is asked about from there.
		if (level < 0) return current;
		// `ancestorOf` and `A.type`, in place: this runs for most nodes
		const types = A._tree._types;
		while (parentsFound <= level) {
			const node = path.ancestor(parentsRead);
			// No caller reads past the program, which holds every statement.
			if (node === 0) return 0;
			const child =
				parentsFound === 0 ? current : printedParents[parentsFound - 1];
			parentsRead++;
			if (
				MAY_PASS_OVER[types[node]] === 1 &&
				isPassedOver(
					node,
					path.ancestor(parentsRead),
					path.ancestor(parentsRead + 1)
				)
			) {
				continue;
			}
			// An import's attributes print as the object the original holds them in.
			if (child > 0 && types[child] === NodeType.ImportAttribute) {
				printedParents[parentsFound++] = -node;
			}
			printedParents[parentsFound++] = node;
		}
		return printedParents[level];
	};

	/**
	 * @param {number} parent a node
	 * @param {number} child one of its children
	 * @returns {boolean} whether the child's first token is the parent's
	 */
	const startsParent = (parent, child) => {
		switch (typeOf(parent)) {
			case NodeType.SequenceExpression:
				return itemOf(0, Field.expressions, parent) === child;
			case NodeType.CallExpression:
				return childOf(Field.callee, parent) === child;
			case NodeType.TaggedTemplateExpression:
				return childOf(Field.tag, parent) === child;
			case NodeType.MemberExpression:
				return childOf(Field.object, parent) === child;
			case NodeType.ChainExpression:
				return childOf(Field.expression, parent) === child;
			case NodeType.ConditionalExpression:
				return childOf(Field.test, parent) === child;
			case NodeType.UpdateExpression:
				return (
					isUnaryPostfix(parent) && childOf(Field.argument, parent) === child
				);
			case NodeType.LogicalExpression:
				return childOf(Field.left, parent) === child;
			case NodeType.TSAsExpression:
			case NodeType.TSSatisfiesExpression:
			case NodeType.TSNonNullExpression:
			case NodeType.TSInstantiationExpression:
				return childOf(Field.expression, parent) === child;
			default:
				return isBinary(parent) && childOf(Field.left, parent) === child;
		}
	};

	/**
	 * `first_in_statement` of a node the printed one is, or starts.
	 * @param {number} node the node
	 * @param {number} level where its parent is among the printed one's
	 * @param {boolean=} exportDefault whether an `export default` value it starts, but is not, counts
	 * @returns {boolean} whether it starts its statement
	 */
	const firstInStatement = (node, level, exportDefault) => {
		// Every expression is in a statement, which ends the walk up.
		for (let i = 0; ; i++) {
			const parent = parentAt(level + i);
			const type = typeOf(parent);
			if (
				type === NodeType.ExpressionStatement &&
				childOf(Field.expression, parent) === node
			) {
				return true;
			}
			if (
				exportDefault &&
				i > 0 &&
				type === NodeType.ExportDefaultDeclaration &&
				exportsValue(parent) &&
				childOf(Field.declaration, parent) === node
			) {
				return true;
			}
			if (!startsParent(parent, node)) return false;
			node = parent;
		}
	};

	/**
	 * Whether the text before a node that starts its statement ends in `(`:
	 * the stream's `has_parens` there, which a node's text cannot read.
	 * @param {number} node the node
	 * @param {number} level where its parent is among the printed one's
	 * @returns {boolean} true where it does
	 */
	const opensAfterParenthesis = (node, level) => {
		// Only a function, class or object asks, which can only be a tag.
		for (let i = level; ; i++) {
			const parent = parentAt(i);
			const type = typeOf(parent);
			if (type === NodeType.ExportDefaultDeclaration) {
				return exportDefaultWraps(parent) && !commentsOpen(level, i - 1);
			}
			if (type === NodeType.TaggedTemplateExpression) {
				if (forcesTagParentheses(node) || parenthesizesTag(node)) {
					return !commentsOpen(level, i - 1);
				}
			} else if (!startsParent(parent, node)) {
				return false;
			}
			// A `!!b` printing as `b`, or an unread `!` or `void` as what it
			// takes, leaves out the parentheses `b` took.
			if (parenthesized(parent, i + 1)) {
				return !commentsOpen(level, i);
			}
			node = parent;
		}
	};

	/**
	 * Whether a comment prints after a `(` the nodes holding the one printed
	 * open with, which the stream's `has_parens` then reads past: each of
	 * them prints the comments before it it takes after the `(`.
	 * @param {number} from where the innermost of them is among the printed one's parents
	 * @param {number} to where the one printed just after the `(` is
	 * @returns {boolean} true where one does
	 */
	const commentsOpen = (from, to) => {
		if (commentTokens === null) return false;
		const { starts } = commentTokens;
		const tables = output.tokenTables;
		const table = /** @type {TokenTable} */ (tables.last);
		for (let i = from; i <= to; i++) {
			const node = parentAt(i);
			if (!hasComments(starts[node], 1)) continue;
			const list = tables.commentsOf(starts[node], false);
			if (list === undefined || output.listPrinted(list)) continue;
			for (const comment of table.members(list)) {
				if (
					!output.commentPrinted(comment) &&
					output.commentFilter(node, table, comment) &&
					output.filterComment(table.commentValue(comment)) !== "" &&
					!takenOutside(comment, to, starts[node])
				) {
					return true;
				}
			}
		}
		return false;
	};

	/**
	 * Whether a node outside one the printed one opens is, opening at the same
	 * parentheses, takes a comment first, printing it before the `(` there.
	 * @param {number} comment the comment
	 * @param {number} level where the node inside is among the printed one's parents
	 * @param {number} start the token the comment's node starts at
	 * @returns {boolean} true where one does
	 */
	const takenOutside = (comment, level, start) => {
		const { starts } = /** @type {TreeTokens} */ (commentTokens);
		const tables = output.tokenTables;
		for (let i = level + 1; ; i++) {
			const holder = parentAt(i);
			if (holder === 0) return false;
			const table = /** @type {TokenTable} */ (tables.last);
			for (let token = starts[holder]; token < start; token++) {
				if (!table.opensParenthesis(token - table.base)) return false;
			}
			const held = tables.commentsOf(starts[holder], false);
			if (tables.members(held).includes(comment)) return true;
		}
	};

	/**
	 * @param {number} node an `export default`
	 * @returns {boolean} whether it prints its value in parentheses
	 */
	const exportDefaultWraps = (node) => {
		const declaration = childOf(Field.declaration, node);
		const type = typeOf(declaration);
		// Bare, an anonymous function would be a declaration, set before
		// the module runs: in a cycle, read earlier.
		return (
			exportsValue(node) &&
			((type === NodeType.FunctionExpression &&
				A.type(declaration) === NodeType.FunctionExpression) ||
				(type === NodeType.ClassExpression &&
					A.field(0, Field.id, declaration) !== 0))
		);
	};

	/**
	 * @param {number} tag a tagged template's tag
	 * @returns {boolean} whether the template parenthesizes it whatever its own test says
	 */
	const forcesTagParentheses = (tag) => {
		const type = typeOf(tag);
		return (
			type === NodeType.YieldExpression ||
			type === NodeType.AwaitExpression ||
			type === NodeType.ChainExpression ||
			isPrivateIn(tag)
		);
	};

	/**
	 * @param {number} tag a tagged template's tag
	 * @returns {boolean} whether the template wraps it in parentheses of its own
	 */
	const parenthesizesTag = (tag) => {
		const type = typeOf(tag);
		if (forcesTagParentheses(tag)) return false;
		return (
			isLambdaType(type) ||
			isBinary(tag) ||
			type === NodeType.ConditionalExpression ||
			type === NodeType.SequenceExpression ||
			isUnaryType(type)
		);
	};

	/**
	 * @param {number} node a node
	 * @param {number} level where its parent is among the printed one's
	 * @returns {boolean} whether it is the right side of `#x in`
	 */
	const isPrivateInRight = (node, level) => {
		const parent = parentAt(level);
		return isPrivateIn(parent) && childOf(Field.right, parent) === node;
	};

	/**
	 * @param {number} node a node
	 * @param {number} parent its parent
	 * @returns {boolean} whether it is called or has a member read off it
	 */
	const isCalledOrAccessed = (node, parent) => {
		const type = typeOf(parent);
		return (
			(type === NodeType.MemberExpression &&
				childOf(Field.object, parent) === node) ||
			(isCallType(type) && childOf(Field.callee, parent) === node)
		);
	};

	/**
	 * `left_is_object`.
	 * @param {number} node an expression
	 * @returns {boolean} whether its leftmost part is an object literal
	 */
	const leftIsObject = (node) => {
		switch (typeOf(node)) {
			case NodeType.ObjectExpression:
				return true;
			case NodeType.SequenceExpression:
				return leftIsObject(itemOf(0, Field.expressions, node));
			case NodeType.CallExpression:
				return leftIsObject(childOf(Field.callee, node));
			case NodeType.TaggedTemplateExpression:
				return leftIsObject(childOf(Field.tag, node));
			case NodeType.MemberExpression:
				return leftIsObject(childOf(Field.object, node));
			case NodeType.ChainExpression:
			case NodeType.TSAsExpression:
			case NodeType.TSSatisfiesExpression:
			case NodeType.TSNonNullExpression:
			case NodeType.TSInstantiationExpression:
				return leftIsObject(childOf(Field.expression, node));
			case NodeType.ConditionalExpression:
				return leftIsObject(childOf(Field.test, node));
			case NodeType.UpdateExpression:
				return (
					!A.flag(Flag.prefix, node) &&
					leftIsObject(childOf(Field.argument, node))
				);
			case NodeType.Identifier: {
				// A read prints the value folded into it.
				return false;
			}
		}
		return isBinary(node) && leftIsObject(childOf(Field.left, node));
	};

	/**
	 * `needs_parens` of a binary or logical expression or an
	 * assignment pattern.
	 * @param {number} node the node
	 * @param {number} level where its parent is among the printed one's
	 * @returns {boolean} whether it is parenthesized
	 */
	const binaryNeedsParens = (node, level) => {
		const operator = operatorOf(node);
		const parent = parentAt(level);
		const parentType = typeOf(parent);
		if (isUnaryType(parentType) || isCalledOrAccessed(node, parent)) {
			return true;
		}
		if (isBinary(parent)) {
			const parentOperator = operatorOf(parent);
			if (
				(operator === "??" &&
					(parentOperator === "||" || parentOperator === "&&")) ||
				(parentOperator === "??" && (operator === "||" || operator === "&&"))
			) {
				return true;
			}
			const parentPrecedence = PRECEDENCE[parentOperator];
			const precedence = PRECEDENCE[operator];
			if (
				parentPrecedence > precedence ||
				(parentPrecedence === precedence &&
					(node === childOf(Field.right, parent) || parentOperator === "**"))
			) {
				return true;
			}
		}
		if (isPrivateIn(parent)) {
			const parentPrecedence = PRECEDENCE.in;
			const precedence = PRECEDENCE[operator];
			if (
				parentPrecedence > precedence ||
				(parentPrecedence === precedence &&
					node === childOf(Field.right, parent))
			) {
				return true;
			}
		}
		return false;
	};

	/**
	 * `needs_parens` of a private `in`.
	 * @param {number} node the node
	 * @param {number} level where its parent is among the printed one's
	 * @returns {boolean} whether it is parenthesized
	 */
	const privateInNeedsParens = (node, level) => {
		const parent = parentAt(level);
		if (isUnaryType(typeOf(parent)) || isCalledOrAccessed(node, parent)) {
			return true;
		}
		if (isBinary(parent)) {
			const parentOperator = operatorOf(parent);
			const parentPrecedence = PRECEDENCE[parentOperator];
			const precedence = PRECEDENCE.in;
			if (
				parentPrecedence > precedence ||
				(parentPrecedence === precedence &&
					(node === childOf(Field.right, parent) || parentOperator === "**"))
			) {
				return true;
			}
		}
		return isPrivateIn(parent) && node === childOf(Field.right, parent);
	};

	/**
	 * `needs_parens` of an assignment or a conditional, and the right
	 * side of a private `in`.
	 * @param {number} node the node
	 * @param {number} level where its parent is among the printed one's
	 * @returns {boolean} whether it is parenthesized
	 */
	const assignNeedsParens = (node, level) => {
		if (isPrivateInRight(node, level)) return true;
		const parent = parentAt(level);
		const parentType = typeOf(parent);
		if (
			isUnaryType(parentType) ||
			(isBinary(parent) && parentType !== NodeType.AssignmentExpression) ||
			isCalledOrAccessed(node, parent) ||
			(parentType === NodeType.ConditionalExpression &&
				childOf(Field.test, parent) === node)
		) {
			return true;
		}
		if (typeOf(node) !== NodeType.AssignmentExpression) return false;
		const leftType = typeOf(A.field(0, Field.left, node));
		if (leftType === NodeType.ObjectPattern) return true;
		return (
			leftType === NodeType.ArrayPattern &&
			isCallType(parentType) &&
			argumentIndex(parent, node) > 0
		);
	};

	/**
	 * `needs_parens` of a unary or update expression.
	 * @param {number} node the node
	 * @param {number} level where its parent is among the printed one's
	 * @returns {boolean} whether it is parenthesized
	 */
	const unaryNeedsParens = (node, level) => {
		const parent = parentAt(level);
		if (isCalledOrAccessed(node, parent)) return true;
		if (!isBinary(parent) || operatorOf(parent) !== "**") return false;
		const operator = A.textOf(Part.operator, node);
		return (
			isUnaryPrefix(node) &&
			childOf(Field.left, parent) === node &&
			operator !== "++" &&
			operator !== "--"
		);
	};

	/**
	 * `needs_parens` of a function expression where a node is.
	 * @param {number} node the node
	 * @param {number} level where its parent is among the printed one's
	 * @returns {boolean} whether a function printed there needs parentheses
	 */
	const functionNeedsParens = (node, level) => {
		if (
			!opensAfterParenthesis(node, level) &&
			firstInStatement(node, level, true)
		) {
			return true;
		}
		const parent = parentAt(level);
		const parentType = typeOf(parent);
		if (
			output.option("webkit") &&
			parentType === NodeType.MemberExpression &&
			childOf(Field.object, parent) === node
		) {
			return true;
		}
		if (
			output.option("wrapIife") &&
			isCallType(parentType) &&
			childOf(Field.callee, parent) === node
		) {
			return true;
		}
		return Boolean(
			output.option("wrapFuncArgs") &&
			isCallType(parentType) &&
			argumentIndex(parent, node) !== -1
		);
	};

	/**
	 * @param {number} node an object literal, or what prints as one
	 * @param {number} level where its parent is among the printed one's
	 * @returns {boolean} whether it opens its statement, where it would read as a block
	 */
	const objectNeedsParens = (node, level) =>
		!opensAfterParenthesis(node, level) && firstInStatement(node, level);

	/**
	 * @param {number} call a call
	 * @returns {boolean} whether its callee prints as a function expression: written so, or a function moved to its one call
	 */
	const callsFunctionWritten = (call) =>
		typeOf(childOf(Field.callee, call)) === NodeType.FunctionExpression;

	/**
	 * @param {number} member a member expression
	 * @param {number} level where its parent is among the printed one's parents
	 * @returns {boolean} whether an assignment writes it, `a.b = c` or `a.b += c`
	 */
	const assignsMemberOf = (member, level) => {
		const parent = parentAt(level);
		return (
			typeOf(parent) === NodeType.AssignmentExpression &&
			childOf(Field.left, parent) === member
		);
	};

	/**
	 * @param {number} node an expression a sequence prints in place of, or the sequence
	 * @param {number} parent its parent
	 * @returns {boolean} whether a sequence there takes parentheses
	 */
	const sequenceNeedsParens = (node, parent) => {
		const type = typeOf(parent);
		return (
			isCallType(type) ||
			isUnaryType(type) ||
			isBinary(parent) ||
			// A declarator going prints its value alone, a statement.
			type === NodeType.VariableDeclarator ||
			(type === NodeType.MemberExpression &&
				node !== childOf(Field.property, parent)) ||
			type === NodeType.ArrayExpression ||
			isObjectPropertyType(type) ||
			type === NodeType.ConditionalExpression ||
			type === NodeType.ArrowFunctionExpression ||
			type === NodeType.SpreadElement ||
			type === NodeType.RestElement ||
			(type === NodeType.ForOfStatement &&
				node === childOf(Field.right, parent)) ||
			type === NodeType.YieldExpression ||
			type === NodeType.ImportExpression ||
			type === NodeType.ExportNamedDeclaration ||
			type === NodeType.ExportDefaultDeclaration ||
			type === NodeType.ExportAllDeclaration
		);
	};

	/**
	 * @param {number} node an arrow
	 * @param {number} level where its parent is among the printed one's
	 * @param {number} parent its parent
	 * @returns {boolean} whether its place asks for parentheses around it
	 */
	const arrowNeedsParens = (node, level, parent) => {
		const parentType = typeOf(parent);
		if (
			output.option("wrapFuncArgs") &&
			isCallType(parentType) &&
			argumentIndex(parent, node) !== -1
		) {
			return true;
		}
		return (
			(parentType === NodeType.MemberExpression &&
				childOf(Field.object, parent) === node) ||
			(parentType === NodeType.ConditionalExpression &&
				childOf(Field.test, parent) === node)
		);
	};

	/**
	 * @param {number} node a class
	 * @param {number} level where its parent is among the printed one's
	 * @param {number} parent its parent
	 * @returns {boolean} whether its place asks for parentheses around it
	 */
	const classNeedsParens = (node, level, parent) =>
		firstInStatement(node, level, true) ||
		// Safari before 16.3 refuses `class{}.a=1`, terser issue 1793.
		Boolean(
			output.option("webkit") &&
			typeOf(parent) === NodeType.MemberExpression &&
			childOf(Field.object, parent) === node
		);

	/**
	 * @param {number} node an `await`
	 * @param {number} level where its parent is among the printed one's
	 * @param {number} parent its parent
	 * @returns {boolean} whether its place asks for parentheses around it
	 */
	const awaitNeedsParens = (node, level, parent) =>
		isCalledOrAccessed(node, parent) ||
		(isBinary(parent) &&
			A.textOf(Part.operator, parent) === "**" &&
			childOf(Field.left, parent) === node) ||
		Boolean(output.option("safari10") && isUnaryPrefix(parent));

	/**
	 * @param {number} node a sequence
	 * @param {number} level where its parent is among the printed one's
	 * @param {number} parent its parent
	 * @returns {boolean} whether its place asks for parentheses around it
	 */
	const sequenceHereNeedsParens = (node, level, parent) => {
		if (isPrivateInRight(node, level)) return true;
		return sequenceNeedsParens(node, parent);
	};

	/**
	 * @param {number} node a binary operation
	 * @param {number} level where its parent is among the printed one's
	 * @param {number} parent its parent
	 * @returns {boolean} whether its place asks for parentheses around it
	 */
	const operationNeedsParens = (node, level, parent) => {
		if (isPrivateIn(node)) return privateInNeedsParens(node, level);
		return binaryNeedsParens(node, level);
	};

	/**
	 * @param {number} node a `yield`
	 * @param {number} level where its parent is among the printed one's
	 * @param {number} parent its parent
	 * @returns {boolean} whether its place asks for parentheses around it
	 */
	const yieldNeedsParens = (node, level, parent) => {
		if (isPrivateInRight(node, level)) return true;
		return (
			(isBinary(parent) && typeOf(parent) !== NodeType.AssignmentExpression) ||
			isCalledOrAccessed(node, parent) ||
			(typeOf(parent) === NodeType.ConditionalExpression &&
				childOf(Field.test, parent) === node) ||
			isUnaryType(typeOf(parent))
		);
	};

	/**
	 * @param {number} node a member expression
	 * @param {number} level where its parent is among the printed one's
	 * @param {number} parent its parent
	 * @returns {boolean} whether its place asks for parentheses around it
	 */
	const memberNeedsParens = (node, level, parent) =>
		typeOf(parent) === NodeType.NewExpression &&
		childOf(Field.callee, parent) === node &&
		findNode(node, findCall);

	/**
	 * @param {number} node a tagged template or an `import()`
	 * @param {number} level where its parent is among the printed one's
	 * @param {number} parent its parent
	 * @returns {boolean} whether its place asks for parentheses around it
	 */
	const calleeNeedsParens = (node, level, parent) =>
		typeOf(parent) === NodeType.NewExpression &&
		childOf(Field.callee, parent) === node;

	/**
	 * @param {number} parent what holds a node
	 * @param {number} node the node
	 * @returns {boolean} whether it opens a member, a call or a tagged template
	 */
	const opensMemberOrCall = (parent, node) => {
		switch (typeOf(parent)) {
			case NodeType.MemberExpression:
				return childOf(Field.object, parent) === node;
			case NodeType.CallExpression:
				return childOf(Field.callee, parent) === node;
			case NodeType.TaggedTemplateExpression:
				return childOf(Field.tag, parent) === node;
			case NodeType.TSNonNullExpression:
				return true;
			default:
				return false;
		}
	};

	/**
	 * @param {number} node a call
	 * @param {number} level where its parent is among the printed one's
	 * @param {number} parent its parent
	 * @returns {boolean} whether its place asks for parentheses around it
	 */
	const callNeedsParens = (node, level, parent) => {
		const parentType = typeOf(parent);
		const calleeIsFunction = callsFunctionWritten(node);
		if (
			(parentType === NodeType.NewExpression &&
				childOf(Field.callee, parent) === node) ||
			(parentType === NodeType.ExportDefaultDeclaration && calleeIsFunction)
		) {
			return true;
		}
		// Bare, `/*#__PURE__*/a().b()` would mark the call of `b`.
		if (A.flag(Flag.pure, node) && opensMemberOrCall(parent, node)) return true;
		if (
			!calleeIsFunction ||
			parentType !== NodeType.MemberExpression ||
			childOf(Field.object, parent) !== node
		) {
			return false;
		}
		return assignsMemberOf(parent, level + 1);
	};

	/**
	 * @param {number} node a `new`
	 * @param {number} level where its parent is among the printed one's
	 * @param {number} parent its parent
	 * @returns {boolean} whether its place asks for parentheses around it
	 */
	const newNeedsParens = (node, level, parent) => {
		const type = typeOf(parent);
		return (
			printsNoArguments(node) &&
			(type === NodeType.MemberExpression ||
				(isCallType(type) && childOf(Field.callee, parent) === node) ||
				type === NodeType.TSNonNullExpression ||
				type === NodeType.TSInstantiationExpression ||
				(type === NodeType.TaggedTemplateExpression &&
					childOf(Field.tag, parent) === node))
		);
	};

	/**
	 * @param {number} node a literal
	 * @param {number} level where its parent is among the printed one's
	 * @param {number} parent its parent
	 * @returns {boolean} whether its place asks for parentheses around it
	 */
	const literalNeedsParens = (node, level, parent) => {
		if (
			typeOf(parent) !== NodeType.MemberExpression ||
			childOf(Field.object, parent) !== node ||
			!isNumber(node)
		) {
			return false;
		}
		const value = /** @type {number} */ (A.value(node));
		return value < 0 || makeNum(value).startsWith("0");
	};

	/**
	 * @param {number} node an identifier named `let` or `async`
	 * @param {number} level where its parent is among the printed one's
	 * @param {number} parent its parent
	 * @returns {boolean} whether its place asks for parentheses around it
	 */
	const nameNeedsParens = (node, level, parent) => {
		// Only `let` and `async` reach here, as the test above leaves them.
		const name = A.name(node);
		let child = node;
		let head = 0;
		let at = level;
		for (; ; at++) {
			head = parentAt(at);
			const starts =
				typeOf(head) === NodeType.MemberExpression
					? childOf(Field.object, head) === child
					: startsParent(head, child);
			if (!starts) break;
			child = head;
		}
		const headType = typeOf(head);
		if (
			headType === NodeType.ForOfStatement &&
			childOf(Field.left, head) === child
		) {
			return name === "let" || (child === node && !A.flag(Flag.await, head));
		}
		return (
			name === "let" &&
			((headType === NodeType.ExpressionStatement &&
				childOf(Field.expression, head) === child) ||
				(headType === NodeType.ForStatement &&
					childOf(Field.init, head) === child) ||
				(headType === NodeType.ForInStatement &&
					childOf(Field.left, head) === child)) &&
			typeOf(parent) === NodeType.MemberExpression &&
			(A.flag(Flag.computed, parent) ||
				mayBracketDottedKey(childOf(Field.property, parent))) &&
			!A.flag(Flag.optional, parent)
		);
	};

	// By node type, whether its place asks for parentheses around it.
	/** @type {(((node: number, level: number, parent: number) => boolean) | undefined)[]} */
	const parensTests = Array.from({ length: CHILD_FIELDS.length });
	/** @type {[number[], (node: number, level: number, parent: number) => boolean][]} */
	const testsByTypes = [
		[[NodeType.FunctionExpression], functionNeedsParens],
		[[NodeType.ArrowFunctionExpression], arrowNeedsParens],
		[[NodeType.ObjectExpression], objectNeedsParens],
		[[NodeType.ClassExpression], classNeedsParens],
		[[NodeType.UnaryExpression, NodeType.UpdateExpression], unaryNeedsParens],
		[[NodeType.AwaitExpression], awaitNeedsParens],
		[[NodeType.SequenceExpression], sequenceHereNeedsParens],
		[[NodeType.BinaryExpression], operationNeedsParens],
		[
			[NodeType.LogicalExpression, NodeType.AssignmentPattern],
			binaryNeedsParens
		],
		[
			[NodeType.ConditionalExpression, NodeType.AssignmentExpression],
			assignNeedsParens
		],
		[[NodeType.YieldExpression], yieldNeedsParens],
		[
			[NodeType.ChainExpression],
			(node, level, parent) => isCalledOrAccessed(node, parent)
		],
		[[NodeType.MemberExpression], memberNeedsParens],
		[
			[NodeType.TaggedTemplateExpression, NodeType.ImportExpression],
			calleeNeedsParens
		],
		[[NodeType.CallExpression], callNeedsParens],
		[[NodeType.NewExpression], newNeedsParens],
		[[NodeType.Literal], literalNeedsParens],
		[[NodeType.Identifier], nameNeedsParens]
	];
	for (const [types, test] of testsByTypes) {
		for (const type of types) parensTests[type] = test;
	}

	/**
	 * `needs_parens`, over the tree.
	 * @param {number} node the node
	 * @param {number} level where its parent is among the printed one's
	 * @param {number=} nodeType the converted type if already known
	 * @returns {boolean} whether its place asks for parentheses around it
	 */
	const needsParens = (node, level, nodeType = typeOf(node)) => {
		if (
			writesTypes &&
			typePrinters.needsParens(
				node,
				parentAt(level),
				parentAt(level + 1),
				nodeType,
				level
			)
		) {
			return true;
		}
		const test = parensTests[nodeType];
		if (test === undefined) return false;
		if (nodeType === NodeType.Identifier) {
			if (A.type(node) !== NodeType.Identifier) return false;
			// Only `let` and `async` are asked; an edit names one whatever its span.
			const name = A.name(node);
			if (name !== "let" && name !== "async") return false;
		}
		return test(node, level, parentAt(level));
	};

	/**
	 * Whether a node prints in parentheses where it is: those its place asks
	 * for, and those the node holding it puts around it whatever that is.
	 * @param {number} node the node
	 * @param {number} level where its parent is among the printed one's
	 * @param {number=} nodeType the converted type if already known
	 * @returns {boolean} whether it does
	 */
	const parenthesized = (node, level, nodeType = typeOf(node)) => {
		if (needsParens(node, level, nodeType)) return true;
		// Only these put parentheses around what they hold whatever it is.
		const holder = level === 0 ? ancestorOf(0) : 0;
		const held =
			holder !== 0 && A.type(holder) !== NodeType.ParenthesizedExpression
				? A.type(holder)
				: typeOf(parentAt(level));
		if (
			held !== NodeType.TaggedTemplateExpression &&
			held !== NodeType.ForStatement &&
			held !== NodeType.VariableDeclarator
		) {
			return false;
		}
		const parent = parentAt(level);
		const type = typeOf(parent);
		if (type === NodeType.TaggedTemplateExpression) {
			return childOf(Field.tag, parent) === node && forcesTagParentheses(node);
		}
		if (type === NodeType.ForStatement) {
			return (
				childOf(Field.init, parent) === node &&
				nodeType !== NodeType.VariableDeclaration &&
				findNode(node, findIn)
			);
		}
		const head = parentAt(level + 2);
		const holderType = typeOf(head);
		return (
			childOf(Field.init, parent) === node &&
			(holderType === NodeType.ForStatement || isForInType(holderType)) &&
			findNode(node, findIn)
		);
	};

	/**
	 * Notes where a child was printed, the text just placed, for the map.
	 * @param {number} child the child
	 * @returns {void}
	 */
	const notePlacement = (child) => {
		let placed = /** @type {Int32Array<ArrayBuffer>} */ (placements);
		if (placementsEnd === placed.length) {
			// Room for each node once, which few prints pass.
			const grown = scratchInts(
				Math.max(tree._nodeCount * 3, placementsEnd * 2)
			);
			grown.set(placed);
			giveScratch(placed);
			placements = placed = grown;
		}
		placed[placementsEnd] = current;
		placed[placementsEnd + 1] = child;
		placed[placementsEnd + 2] = output.placedAt;
		placementsEnd += 3;
	};

	/**
	 * Appends a child's printed text where the text being printed is.
	 * @param {number} child the child, printed already
	 * @param {boolean=} wrap whether to put parentheses around it, beyond its own
	 * @returns {void}
	 */
	const printNode = (child, wrap) => {
		// A name is never wrapped: only a named function or class is.
		if (inlinesNames && A.type(child) === NodeType.Identifier) {
			const parens = needsParens(child, -1);
			if (parens) output.print("(");
			output.printName(nameOf(child));
			if (output.documentPieces !== null) {
				const pieces = output.documentPieces;
				const piece = pieces[pieces.length - 1];
				piece.document = getDocumentTools().label(child, piece.text);
			}
			if (placements !== null) {
				notePlacement(child);
			}
			if (parens) output.print(")");
			return;
		}
		const text = /** @type {JavascriptPrintContext} */ (writer).consume(child);
		const state = endState[child];
		if (placements !== null || beautifies) placingChild = child;
		if (commentTokens !== null && output.appendsComments) {
			printWithComments(child, text, state, wrap === true);
			placingChild = 0;
			return;
		}
		if (wrap === true) output.print("(");
		printPiece(text, heads[child], tails[child]);
		if (wrap === true) output.print(")");
		if ((state & OWES_SEMICOLON) !== 0) output.mightNeedSemicolon = true;
		if ((state & ENDS_IN_LITERAL) !== 0 && wrap !== true) {
			output.literalLast = true;
		}
	};

	/**
	 * Appends a child's text, or a piece of it, where the text being printed is.
	 * @param {string} text the text, never empty
	 * @param {number} head the codes of its first two characters, as the stream packs them
	 * @param {number} tail the codes of its last two characters
	 * @returns {void}
	 */
	const printPiece = (text, head, tail) => {
		// What the original's printers read off the text before them, which a
		// child's own text cannot: `<!--` opens a comment, and `</script`
		// closes an inline script.
		if (head === (45 | (45 << 16))) {
			if (output.lastCode === 33 && output.tail >>> 16 === 60) {
				output.print(" ");
			}
		} else if (head === (33 | (45 << 16))) {
			if (output.lastCode === 60 && text.charCodeAt(2) === 45) {
				output.print(" ");
			}
		} else if (
			(head & 0xffff) === 47 &&
			output.lastCode === 60 &&
			REGEXP_STARTS_WITH_SCRIPT.test(text.slice(1))
		) {
			output.print(" ");
		}
		const entry = documents === null ? undefined : documents.get(placingChild);
		const document =
			entry !== undefined && entry.text === text ? entry.document : undefined;
		output.printChild(text, head, tail, document);
		// An empty statement prints nothing yet, its `;` still owed.
		if (placingChild !== 0 && placements !== null && text !== "") {
			notePlacement(placingChild);
		}
		placingChild = 0;
	};

	/**
	 * `printPiece` of a piece of a child's text.
	 * @param {string} text the piece, never empty
	 * @returns {void}
	 */
	const printSlice = (text) => {
		const { length } = text;
		printPiece(
			text,
			length === 1
				? text.charCodeAt(0)
				: text.charCodeAt(0) | (text.charCodeAt(1) << 16),
			length === 1
				? text.charCodeAt(0)
				: text.charCodeAt(length - 1) | (text.charCodeAt(length - 2) << 16)
		);
	};

	/**
	 * `printNode` where comments are kept: the child's own comments are taken
	 * now, the original's printer reaching them as it reaches the child.
	 * @param {number} child the child, printed already
	 * @param {string} text its text
	 * @param {number} state what its text leaves the text after it
	 * @param {boolean} wrap whether to put parentheses around it, beyond its own
	 * @returns {void}
	 */
	const printWithComments = (child, text, state, wrap) => {
		const before = commentsBefore(child);
		if (wrap) output.print("(");
		if (before === undefined) {
			printPiece(text, heads[child], tails[child]);
		} else if (
			!wrap &&
			A.type(current) !== NodeType.Program &&
			output.text.length === (currentParens ? 1 : 0)
		) {
			// Nothing is printed before them yet, which decides how they print.
			const offset = output.text.length;
			let pending = pendingComments.get(current);
			if (pending === undefined) {
				pending = [];
				pendingComments.set(current, pending);
			}
			for (const comments of before) {
				pending.push({ at: comments.at + offset, taken: comments.taken });
			}
			printPiece(text, heads[child], tails[child]);
		} else {
			let from = 0;
			let start = 0;
			for (const { at, taken } of before) {
				if (at > from) {
					printSlice(text.slice(from, at));
					if (from === 0) start = output.placedAt;
					from = at;
				}
				output.printPrependComments(taken);
			}
			if (from === 0) {
				printPiece(text, heads[child], tails[child]);
			} else {
				printSlice(text.slice(from));
				if (placements !== null) {
					placementInserts.set(child, [from, output.placedAt - start - from]);
				}
			}
		}
		if ((state & OWES_SEMICOLON) !== 0) output.mightNeedSemicolon = true;
		if ((state & NEEDS_SPACE) !== 0) output.needSpace = true;
		if ((state & NEEDS_LINE_BREAK) !== 0) output.needNewlineIndented = true;
		const after = takesLaterComments(child) && printCommentsAfter(child);
		if ((state & OWES_PARENTHESIS) !== 0) output.print(")");
		if (wrap) output.print(")");
		if (
			(state & (ENDS_IN_LITERAL | OWES_PARENTHESIS)) === ENDS_IN_LITERAL &&
			!wrap &&
			!after
		) {
			output.literalLast = true;
		}
	};

	/**
	 * @param {number | undefined} list the comments at a token
	 * @returns {boolean} whether any of them prints
	 */
	const printsAnyComment = (list) => {
		if (list !== undefined) {
			const table = /** @type {TokenTable} */ (output.tokenTables.last);
			const comments = table.members(list);
			for (let i = 0; i < comments.length; i++) {
				const comment = comments[i];
				if (
					output.commentFilter(0, table, comment) &&
					(output.filterComment(table.commentValue(comment)) !== "" ||
						(beautifies &&
							table.commentKind(comment) !== 2 &&
							output.lineComment("", table, comment) !== "//"))
				) {
					return true;
				}
			}
		}
		return false;
	};

	/**
	 * Takes the comments after a node, printed where its text is now.
	 * @param {number} node the node
	 * @returns {boolean} whether any printed
	 */
	const printCommentsAfter = (node) => {
		if (!hasComments(/** @type {TreeTokens} */ (commentTokens).ends[node], 2)) {
			return false;
		}
		const after = output.claimAppendComments(node);
		if (after === undefined) return false;
		output.printAppendComments(after);
		return true;
	};

	/**
	 * Whether the node holding a node may print it as something else, as it
	 * prints a key or an empty loop body: its comments after it are taken only
	 * as it is printed. Any other node takes them as its own text ends.
	 * @param {number} node a node
	 * @returns {boolean} true for a name, a literal or an empty statement
	 */
	const takesLaterComments = (node) => {
		const type = A.type(node);
		return (
			type === NodeType.Identifier ||
			type === NodeType.Literal ||
			type === NodeType.PrivateIdentifier ||
			type === NodeType.EmptyStatement
		);
	};

	/**
	 * Takes the comments a child's text opens with: its own, unless the original's
	 * printer reaches them first with a node holding it, and those its own
	 * children's texts opened with.
	 * @param {number} child the child, printed already
	 * @returns {PendingComments[] | undefined} the comments, where each goes in its text
	 */
	const commentsBefore = (child) => {
		// Most nodes have no comments before them, which nothing takes then;
		// a keyword takes those on its value's leftmost edge.
		const type = A.type(child);
		const takes =
			hasComments(/** @type {TreeTokens} */ (commentTokens).starts[child], 1) ||
			type === NodeType.ReturnStatement ||
			type === NodeType.ThrowStatement ||
			type === NodeType.AwaitExpression ||
			type === NodeType.YieldExpression ||
			(type === NodeType.IfStatement && keywordValueOf(child) !== undefined)
				? takesComments(child)
				: 0;
		const taken =
			takes === 0
				? undefined
				: output.claimPrependComments(child, takes === TAKES_VALUE);
		const pending =
			pendingComments.size === 0 ? undefined : pendingComments.get(child);
		if (pending !== undefined) pendingComments.delete(child);
		if (taken === undefined) return pending;
		const own = {
			at: (endState[child] & OPENS_PARENTHESIZED) !== 0 ? 1 : 0,
			taken
		};
		if (pending === undefined) return [own];
		pending.unshift(own);
		return pending;
	};

	// Which comments a child takes as it is printed: none, those before it and
	// on a keyword's value, or only its value's, those before it the parent's.

	const TAKES_ALL = 1;
	const TAKES_VALUE = 2;

	/**
	 * Which comments the original's printer takes before a child as it prints it:
	 * not those the node holding it starts with too, taken first, nor those a
	 * keyword above takes on its value's leftmost edge.
	 * @param {number} child the child
	 * @returns {number} `TAKES_NONE`, `TAKES_ALL` or `TAKES_VALUE`
	 */
	const takesComments = (child) => {
		const tables = output.tokenTables;
		const { starts } = /** @type {TreeTokens} */ (commentTokens);
		const start = starts[child];
		const parentStart = starts[current];
		const before = tables.commentsOf(start, false);
		const beforeComments = tables.members(before);
		// A list empty everywhere may be one shared list.
		const sharesStart =
			beforeComments.length !== 0
				? before === tables.commentsOf(parentStart, false)
				: start === parentStart;
		if (sharesStart && keywordValueOf(child) === undefined) return 0;
		let node = child;
		for (let level = -1; ; level++) {
			const parent = level < 0 ? current : parentAt(level);
			if (parent === 0) break;
			if (keywordValueOf(parent) === node) return 0;
			if (leftEdgeChildOf(parent) !== node) break;
			node = parent;
		}
		if (sharesStart) return TAKES_VALUE;
		// A parenthesis's comments are the first token's inside it too, which a
		// node opening at the parenthesis takes first.
		if (beforeComments.length === 0) return TAKES_ALL;
		const table = /** @type {TokenTable} */ (tables.last);
		for (let level = -1; ; level++) {
			const holder = level < 0 ? current : parentAt(level);
			if (holder === 0) return TAKES_ALL;
			const holderStart = starts[holder];
			for (let token = holderStart; token < start; token++) {
				if (!table.opensParenthesis(token - table.base)) return TAKES_ALL;
			}
			const held = tables.commentsOf(holderStart, false);
			if (tables.members(held).includes(beforeComments[0])) return 0;
		}
	};

	/**
	 * @param {number} node a node
	 * @returns {number | undefined} the value of a `return`, `throw`, `await` or `yield`, which no line break may precede
	 */
	const keywordValueOf = (node) => {
		switch (typeOf(node)) {
			case NodeType.ReturnStatement:
			case NodeType.ThrowStatement:
			case NodeType.AwaitExpression:
			case NodeType.YieldExpression:
				return childOf(Field.argument, node) || undefined;
			default:
				return undefined;
		}
	};

	/**
	 * @param {number} parent a node
	 * @returns {number | undefined} the child its text opens with, where the original's printer reads one
	 */
	const leftEdgeChildOf = (parent) => {
		switch (typeOf(parent)) {
			case NodeType.AwaitExpression:
			case NodeType.YieldExpression:
				return childOf(Field.argument, parent);
			case NodeType.UpdateExpression:
				return A.flag(Flag.prefix, parent)
					? undefined
					: childOf(Field.argument, parent);
			case NodeType.BinaryExpression:
				return isPrivateIn(parent) ? undefined : childOf(Field.left, parent);
			case NodeType.LogicalExpression:
			case NodeType.AssignmentExpression:
				return childOf(Field.left, parent);
			case NodeType.CallExpression:
				return childOf(Field.callee, parent);
			// A `new` printing as a call opens with its callee.
			case NodeType.NewExpression:
				return undefined;
			case NodeType.ConditionalExpression:
				return childOf(Field.test, parent);
			case NodeType.MemberExpression:
				return isDotOrSub(parent) ? childOf(Field.object, parent) : undefined;
			case NodeType.SequenceExpression:
				return itemOf(0, Field.expressions, parent);
			default:
				return undefined;
		}
	};

	// What the stream reads comments off the printed nodes with.
	/** @type {NodeAccess} */
	const commentAccess = /** @type {NodeAccess} */ ({
		startToken: (/** @type {number} */ node) =>
			commentTokens === null
				? leadingToken
				: node < 0
					? 0
					: commentTokens.starts[node],
		endToken: (/** @type {number} */ node) =>
			node < 0 ? 0 : /** @type {TreeTokens} */ (commentTokens).ends[node],
		keywordValue: keywordValueOf,
		leftEdgeChild: leftEdgeChildOf,
		isStatement: (/** @type {number} */ node) =>
			STATEMENT_TYPES[typeOf(node)] === 1
	});
	// The types after which the stream lets a line comment follow.
	const STATEMENT_TYPES = new Uint8Array(CHILD_FIELDS.length);
	for (const name of STATEMENT_TYPE_NAMES) {
		STATEMENT_TYPES[/** @type {Record<string, number>} */ (NodeType)[name]] = 1;
	}

	/**
	 * Prints the comments before a node's last token, its closing brace.
	 * @param {number} owner the node
	 * @returns {void}
	 */
	const printCommentsBeforeEnd = (owner) => {
		if (
			owner > 0 &&
			commentTokens !== null &&
			hasComments(commentTokens.ends[owner], 1)
		) {
			const taken = output.claimAppendComments(owner, true);
			if (taken !== undefined) output.printAppendComments(taken);
		}
	};

	/**
	 * @param {number} statement a statement
	 * @returns {number} the last of the expressions or declarations it lists, 0 for none
	 */
	const lastMerged = (statement) => {
		const type = typeOf(statement);
		if (type === NodeType.VariableDeclaration) {
			const count = A.fieldCount(Field.declarations, statement);
			return A.field(count - 1, Field.declarations, statement);
		}
		const value =
			type === NodeType.ExpressionStatement
				? childOf(Field.expression, statement)
				: type === NodeType.ReturnStatement || type === NodeType.ThrowStatement
					? childOf(Field.argument, statement)
					: 0;
		if (value === 0 || typeOf(value) !== NodeType.SequenceExpression) {
			return value;
		}
		const count = A.fieldCount(Field.expressions, value);
		return A.field(count - 1, Field.expressions, value);
	};

	// By where a search of `flaggedTokens` began, where it ended, 0 for none, so
	// that the statements around step over what it read.
	let searchedTo = new Int32Array(0);

	/**
	 * @param {number} token a token
	 * @returns {number} where the first token with comments after it is in `flaggedTokens`
	 */
	const flaggedAfter = (token) => {
		let low = 0;
		let high = flaggedTokens.length;
		while (low < high) {
			const middle = (low + high) >> 1;
			if (flaggedTokens[middle] <= token - firstToken) low = middle + 1;
			else high = middle;
		}
		return low;
	};

	/**
	 * Prints before a statement the comments inside it at tokens no node prints
	 * the comments of, as at a `)` or an `=>`.
	 * @param {number} statement the statement, its children printed already
	 * @returns {void}
	 */
	const printStrayComments = (statement) => {
		const { starts, ends } = /** @type {TreeTokens} */ (commentTokens);
		const tables = output.tokenTables;
		const table = /** @type {TokenTable} */ (tables.last);
		const first = starts[statement];
		// A node compression made has no tokens, and may be past what these hold.
		if (!first) return;
		// One that compression merged others into ends where the last of them does.
		const last = Math.max(ends[statement], ends[lastMerged(statement)] || 0);
		if (last <= first) return;
		/** @type {number[] | undefined} */
		let strays;
		const from = flaggedAfter(first);
		let low = from;
		while (low < flaggedTokens.length) {
			const token = flaggedTokens[low] + firstToken;
			if (token > last) break;
			const searched = searchedTo[low];
			if (searched !== 0) {
				low = searched;
				continue;
			}
			low++;
			if (!hasComments(token, 1)) continue;
			const list = tables.commentsOf(token, false);
			const after = tables.commentsOf(token - 1, true);
			if (
				list === undefined ||
				output.listPrinted(list) ||
				(after !== undefined && output.listPrinted(after))
			) {
				continue;
			}
			output.markListPrinted(list);
			/** @type {number[] | undefined} */
			let placed;
			for (const comment of table.members(list)) {
				if (PLACED_COMMENT.test(table.commentValue(comment))) {
					if (placed === undefined) placed = [];
					placed.push(comment);
				} else if (
					table.commentKind(comment) !== 5 &&
					!output.commentPrinted(comment) &&
					output.commentFilter(statement, table, comment)
				) {
					output.markCommentPrinted(comment);
					if (strays === undefined) strays = [];
					strays.push(comment);
				}
			}
			// An annotation stays for the node that places it, and alone: a filter
			// is asked about each of the others once.
			if (placed !== undefined) {
				table.bindComments(token - table.base, false, table.newList(placed));
			}
		}
		if (low > from) searchedTo[from] = low;
		if (strays !== undefined) {
			output.printPrependComments({
				comments: strays,
				lineBroken: beautifies,
				shebang: undefined,
				preamble: false
			});
		}
	};

	/**
	 * `display_body` of the statements a node's `body` lists.
	 * @param {number} owner the program, block or static block
	 * @returns {void}
	 */
	const displayBody = (owner) => {
		const count = A.fieldCount(Field.body, owner);
		// Beautified, a program's first statement opens no line of its own.
		let opensLine = typeOf(owner) !== NodeType.Program;
		for (let i = 0; i < count; i++) {
			const statement = A.field(i, Field.body, owner);
			if (typeOf(statement) !== NodeType.EmptyStatement) {
				if (beautifies) {
					if (opensLine) {
						output.print(
							i > 0 &&
								/^(?:[\t ]*(?:\r\n|[\n\r\u2028\u2029])){2}[\t\n\r \u2028\u2029]*$/.test(
									A.source(
										A.end(A.field(i - 1, Field.body, owner)),
										A.start(statement)
									)
								)
								? "\n\n"
								: "\n"
						);
					}
					opensLine = true;
				}
				if (flaggedTokens.length !== 0) printStrayComments(statement);
				printNode(statement);
			} else if (
				commentTokens !== null &&
				hasComments(commentTokens.starts[statement], 1)
			) {
				// the original prints an empty statement's comments, not the statement.
				const taken = output.claimPrependComments(statement);
				if (taken !== undefined) output.printPrependComments(taken);
			}
			if (
				i === count - 1 &&
				typeOf(owner) !== NodeType.Program &&
				typeOf(statement) === NodeType.EmptyStatement
			) {
				// Nor those after it: no statement is there to print them.
				printCommentsBeforeEnd(owner);
			}
		}
	};

	/**
	 * `print_braced`.
	 * @param {number} owner the node the braces belong to
	 * @param {number} body the node whose `body` lists the statements
	 * @returns {void}
	 */
	const printBraced = (owner, body) => {
		if (A.fieldCount(Field.body, body) === 0) {
			printBracedEmpty(owner);
			return;
		}
		output.print("{");
		const at = beautifies ? output.text.length : 0;
		displayBody(body);
		bracesOwe = output.mightNeedSemicolon;
		// Empty statements alone print as `{}` and their comments, which read
		// back as an empty body.
		if (beautifies && output.text.length !== at && !listsOnlyEmpty(body)) {
			output.print("\n");
		}
		output.print("}");
	};

	/**
	 * @param {number} body a node listing statements in its `body`
	 * @returns {boolean} whether each one is an empty statement
	 */
	const listsOnlyEmpty = (body) => {
		const count = A.fieldCount(Field.body, body);
		for (let i = 0; i < count; i++) {
			if (A.type(A.field(i, Field.body, body)) !== NodeType.EmptyStatement) {
				return false;
			}
		}
		return true;
	};

	/**
	 * `print_braced_empty`: the comments inside print too.
	 * @param {number} owner the node the braces belong to
	 * @returns {void}
	 */
	const printBracedEmpty = (owner) => {
		if (commentTokens === null) {
			output.print("{}");
			return;
		}
		output.print("{");
		printCommentsBeforeEnd(owner);
		output.print("}");
	};

	/**
	 * `make_block`: a statement in braces.
	 * @param {number} statement the statement
	 * @returns {void}
	 */
	const makeBlock = (statement) => {
		const type = typeOf(statement);
		if (type === NodeType.EmptyStatement) {
			output.print("{}");
		} else if (type === NodeType.BlockStatement) {
			printNode(statement);
		} else {
			output.print("{");
			if (beautifies) output.print("\n");
			printNode(statement);
			if (beautifies) output.print("\n");
			output.print("}");
		}
	};

	/**
	 * `force_statement`: a statement's body, which a parse never
	 * leaves a declaration needing braces.
	 * @param {number} statement the body
	 * @returns {void}
	 */
	const printMaybeBracedBody = (statement) => {
		if (typeOf(statement) === NodeType.EmptyStatement) {
			if (hasEdgeComments(statement)) {
				printNode(statement);
				// Its comment may stand after a `;` printed already.
				if (!output.mightNeedSemicolon) return;
			}
			output.forceSemicolon();
		} else {
			const start = output.text.length;
			printNode(statement);
			// One that printed nothing, as a block of a `do` running once, still owes `;`.
			if (output.text.length === start) output.forceSemicolon();
		}
	};

	// What a name is to its parent where the parent writes, binds or keys it,
	// by the parent's `NodeType`.
	const BINDS_NAME = new Uint8Array(256);
	for (const type of [
		NodeType.Property,
		NodeType.UpdateExpression,
		NodeType.VariableDeclarator,
		NodeType.AssignmentPattern,
		NodeType.ArrayPattern,
		NodeType.ObjectPattern,
		NodeType.RestElement,
		NodeType.CatchClause,
		NodeType.FunctionDeclaration,
		NodeType.FunctionExpression,
		NodeType.ArrowFunctionExpression,
		NodeType.ClassDeclaration,
		NodeType.ClassExpression,
		NodeType.LabeledStatement,
		NodeType.BreakStatement,
		NodeType.ContinueStatement,
		NodeType.ImportSpecifier,
		NodeType.ImportDefaultSpecifier,
		NodeType.ImportNamespaceSpecifier,
		NodeType.ExportSpecifier,
		NodeType.MethodDefinition,
		NodeType.PropertyDefinition
	]) {
		BINDS_NAME[type] = 1;
	}

	/**
	 * @param {number} node a node
	 * @returns {boolean} whether a retained comment sits on an edge
	 */
	const hasPrintedEdgeComments = (node) => {
		if (!hasEdgeComments(node)) return false;
		const { starts, ends } = /** @type {TreeTokens} */ (commentTokens);
		const tables = output.tokenTables;
		return (
			printsAnyComment(tables.commentsOf(starts[node], false)) ||
			printsAnyComment(tables.commentsOf(starts[node], true)) ||
			printsAnyComment(tables.commentsOf(ends[node], false)) ||
			printsAnyComment(tables.commentsOf(ends[node], true))
		);
	};

	// What binds less tightly than `||`, so as its right side needs parentheses.
	const BELOW_OR = new Uint8Array(256);
	BELOW_OR[NodeType.AssignmentExpression] = 1;
	BELOW_OR[NodeType.ConditionalExpression] = 1;
	BELOW_OR[NodeType.SequenceExpression] = 1;
	BELOW_OR[NodeType.ArrowFunctionExpression] = 1;
	BELOW_OR[NodeType.YieldExpression] = 1;
	// What prints bare as an operand of `||` and is no `||` itself, besides
	// a name, a member, a call, a `!` and a binary operation.
	const OPERAND_IN_OR = new Uint8Array(256);
	OPERAND_IN_OR[NodeType.UnaryExpression] = 1;
	OPERAND_IN_OR[NodeType.ChainExpression] = 1;
	OPERAND_IN_OR[NodeType.TemplateLiteral] = 1;
	OPERAND_IN_OR[NodeType.TaggedTemplateExpression] = 1;
	OPERAND_IN_OR[NodeType.AwaitExpression] = 1;
	// What a statement opening with reads as a declaration or block.
	const OPENS_AMBIGUOUSLY = new Uint8Array(256);
	OPENS_AMBIGUOUSLY[NodeType.FunctionExpression] = 1;
	OPENS_AMBIGUOUSLY[NodeType.ClassExpression] = 1;
	OPENS_AMBIGUOUSLY[NodeType.ObjectExpression] = 1;

	/**
	 * @param {number} statement a statement of a body
	 * @returns {boolean} whether a directive prologue reads past it, as it prints nothing
	 */
	const printsAsNothing = (statement) =>
		typeOf(statement) === NodeType.EmptyStatement;

	/**
	 * @param {number} statement the body of an `if` with an `else`, not a block
	 * @returns {boolean} whether it ends in an `if` printing no `else`, as one an edit wrote or one running nothing, which would take the `else` after it
	 */
	const dropsOwnElse = (statement) => {
		for (let node = statement; ;) {
			const type = typeOf(node);
			if (type === NodeType.IfStatement) {
				const alternate = A.field(0, Field.alternate, node);
				if (alternate === 0) return true;
				node = alternate;
			} else if (typeOf(node) === NodeType.DoWhileStatement) {
				// Its `while` closes it before the `else`.
				return false;
			} else if (HOLDS_BODY[type] === 1) {
				node = A.field(0, Field.body, node);
			} else {
				// A block keeps its braces where it would.
				return false;
			}
		}
	};

	/**
	 * `make_then`: a parse binds each `else` to the nearest `if`, so only an
	 * edit or a dropped `else` leaves a consequent needing braces to keep it, and `ie8`'s `do ... while`.
	 * @param {number} node the `if`
	 * @returns {void}
	 */
	const makeThen = (node) => {
		const consequent = A.field(0, Field.consequent, node);
		if (
			(output.option("ie8") &&
				typeOf(consequent) === NodeType.DoWhileStatement) ||
			// An `if` printing no `else` of its own would take this one's.
			dropsOwnElse(consequent)
		) {
			makeBlock(consequent);
			return;
		}
		printMaybeBracedBody(consequent);
	};

	/**
	 * @param {string} name a property's name
	 * @returns {boolean} whether it prints in brackets, not after a `.`
	 */
	const printsComputed = (name) =>
		/** @type {boolean} */ (
			ALL_RESERVED_WORDS.has(name)
				? output.option("ie8")
				: !isIdentifierString(
						name,
						output.option("ecma") >= 2015 && !output.option("safari10")
					)
		);

	/**
	 * `Exit._do_print`.
	 * @param {number} node the statement
	 * @param {string} keyword its keyword
	 * @returns {void}
	 */
	const printExit = (node, keyword) => {
		output.print(keyword);
		const argument = childOf(Field.argument, node);
		if (argument !== 0) {
			// the original parenthesizes a value only for comments before it it has
			// not printed, and the keyword's own comments take those first.
			output.space();
			printNode(argument);
		}
		output.semicolon();
	};

	/**
	 * `LoopControl._do_print`.
	 * @param {number} node the statement
	 * @param {string} keyword its keyword
	 * @returns {void}
	 */
	const printLoopControl = (node, keyword) => {
		output.print(keyword);
		const label = A.field(0, Field.label, node);
		if (label !== 0) {
			output.space();
			printNode(label);
		}
		output.semicolon();
	};

	/**
	 * @param {number} node an expression in parentheses of its holder's syntax
	 * @returns {void}
	 */
	const printParenthesized = (node) => {
		output.print("(");
		printNode(node);
		output.print(")");
	};

	/**
	 * `print_mapped_name`.
	 * @param {number} node the name
	 * @returns {void}
	 */
	const printMappedName = (node) => {
		if (A.type(node) === NodeType.Literal) {
			output.printString(moduleName(node), quoteOf(node));
		} else {
			printNode(node);
		}
	};

	/**
	 * `print_foreign_name`.
	 * @param {number} node the name
	 * @returns {void}
	 */
	const printForeignName = (node) => {
		if (A.type(node) === NodeType.Literal) {
			output.printString(moduleName(node), quoteOf(node));
		} else {
			output.print(A.name(node));
		}
	};

	/**
	 * `NameMapping` printer.
	 * @param {number} local the local name
	 * @param {number} foreign the other module's name
	 * @param {boolean} isImport whether it is an import's
	 * @returns {void}
	 */
	const printNameMapping = (local, foreign, isImport) => {
		// A local name mangling renamed no longer spells the other module's.
		const printed =
			A.type(local) === NodeType.Literal ? moduleName(local) : nameOf(local);
		if (printed === moduleName(foreign)) {
			printMappedName(local);
			return;
		}
		if (isImport) printForeignName(foreign);
		else printMappedName(local);
		output.space();
		output.print("as");
		output.space();
		if (isImport) printNode(local);
		else printForeignName(foreign);
	};

	/**
	 * Named imports or exports in braces.
	 * @param {number} node the import or export
	 * @param {number} from the first specifier printed
	 * @returns {void}
	 */
	const printSpecifiers = (node, from) => {
		const count = A.fieldCount(Field.specifiers, node);
		output.print("{");
		for (let i = from; i < count; i++) {
			output.space();
			printNode(A.field(i, Field.specifiers, node));
			if (i < count - 1) output.print(",");
		}
		output.space();
		output.print("}");
	};

	/**
	 * Prints the `type` of an import or export of types alone.
	 * @returns {void}
	 */
	const printTypeKeyword = () => {
		output.print("type");
		output.space();
	};

	/**
	 * Import attributes, printed as the object the original holds them in.
	 * @param {number} node the import or export
	 * @returns {void}
	 */
	const printAttributes = (node) => {
		const count = A.fieldCount(Field.attributes, node);
		if (count === 0) return;
		// Engines that read the legacy `assert` keyword may not read `with`.
		// TODO in the next major release: remove the legacy `assert` keyword, print `with` only
		output.space();
		output.print(tree.legacyAssert(node) ? "assert" : "with");
		output.space();
		output.print("{");
		for (let i = 0; i < count; i++) {
			if (i) output.print(",");
			printNode(A.field(i, Field.attributes, node));
		}
		output.print("}");
	};

	/**
	 * An import's or export's source and attributes.
	 * @param {number} node the declaration
	 * @returns {void}
	 */
	const printSource = (node) => {
		const from = A.field(0, Field.source, node);
		if (from !== 0) {
			output.space();
			output.print("from");
			output.space();
			printNode(from);
		}
		printAttributes(node);
		output.semicolon();
	};

	/**
	 * `Class` printer.
	 * @param {number} node a class declaration or expression
	 * @returns {void}
	 */
	const printClass = (node) => {
		if (writesTypes) {
			typePrinters.printClass(node);
			return;
		}
		const id = A.field(0, Field.id, node);

		output.print("class");
		output.space();
		if (id !== 0) {
			printNode(id);
			output.space();
		}
		const superClass = childOf(Field.superClass, node);
		if (superClass !== 0) {
			const type = typeOf(superClass);
			const parens =
				type !== NodeType.Identifier &&
				type !== NodeType.MemberExpression &&
				type !== NodeType.ClassExpression &&
				type !== NodeType.FunctionExpression;
			output.print("extends");
			if (parens) output.print("(");
			else output.space();
			printNode(superClass);
			if (parens) output.print(")");
			else output.space();
		}
		printClassBody(node);
	};

	/**
	 * @param {number} node a class
	 * @returns {void}
	 */
	const printClassBody = (node) => {
		const body = A.field(0, Field.body, node);
		const count = A.fieldCount(Field.body, body);
		let printed = 0;
		for (let i = 0; i < count; i++) {
			const member = A.field(i, Field.body, body);
			if (printed++ === 0) output.print("{");
			if (beautifies) output.print("\n");
			printNode(member);
		}
		if (printed === 0) {
			// An empty body keeps the comments it holds, as a block's does.
			if (count === 0) printBracedEmpty(node);
			else output.print("{}");

			return;
		}
		if (beautifies) output.print("\n");
		output.print("}");
	};

	/**
	 * `Lambda._do_print`.
	 * @param {number} node the function
	 * @param {boolean} isMethod whether it is a method's value, printed without `function`
	 * @returns {void}
	 */
	const printLambda = (node, isMethod) => {
		const id = A.field(0, Field.id, node);
		if (!isMethod) {
			if (writesTypes) {
				typePrinters.printModifiers(node);
			}
			if (A.flag(Flag.async, node)) {
				output.print("async");
				output.space();
			}
			output.print("function");
			if (A.flag(Flag.generator, node)) output.star();
			if (id !== 0) output.space();
		}
		if (id !== 0) printNode(id);
		else if (beautifies && !isMethod) output.space();
		if (writesTypes) {
			typePrinters.printSignature(node);
			if (A.field(0, Field.body, node) === 0) {
				output.semicolon();
				return;
			}
		} else {
			printArguments(node, Field.params);
		}
		output.space();
		printBraced(node, A.field(0, Field.body, node));
	};

	/**
	 * @param {number} node a `new`
	 * @returns {boolean} whether it prints no argument, none written or each one a parameter inlines or nothing reads
	 */
	const printsNoArguments = (node) => A.fieldCount(Field.arguments, node) === 0;

	/**
	 * @param {number} node a call, `new` or function
	 * @param {number} field its arguments or parameters
	 * @returns {void}
	 */
	const printArguments = (node, field) => {
		const count = A.fieldCount(field, node);
		output.print("(");
		for (let i = 0; i < count; i++) {
			if (i !== 0) output.comma();
			printNode(itemOf(i, field, node));
		}
		output.print(")");
	};

	/**
	 * @param {number} key a computed key
	 * @returns {void}
	 */
	const printComputedKey = (key) => {
		output.print("[");
		printNode(key);
		output.print("]");
	};

	/**
	 * `_print_getter_setter`: a getter, setter or method.
	 * @param {number} node the property or method definition
	 * @param {string | undefined} keyword what precedes its name
	 * @returns {void}
	 */
	const printMethod = (node, keyword) => {
		if (writesTypes) {
			typePrinters.printModifiers(node);
		} else if (A.flag(Flag.static, node)) {
			output.print("static");
			output.space();
		}
		if (keyword) {
			output.print(keyword);
			output.space();
		}
		if (A.flag(Flag.generator, A.field(0, Field.value, node))) {
			output.print("*");
		}
		const key = childOf(Field.key, node);
		const isPrivate = A.type(key) === NodeType.PrivateIdentifier;
		if (A.flag(Flag.computed, node) && !isPrivate) {
			printComputedKey(key);
		} else if (isPrivate) {
			output.print("#");
			output.printName(A.name(key));
		} else {
			printPropertyName(keyName(key), keyQuoteOf(node), output);
		}
		if (writesTypes && A.flag(Flag.optional, node)) output.print("?");
		const value = A.field(0, Field.value, node);
		printLambda(value, true);
	};

	/**
	 * @param {number} node a method's or property's
	 * @returns {string | undefined} the keyword its kind prints before its name
	 */
	const methodKeyword = (node) => {
		const kind = A.textOf(Part.kind, node);
		if (kind === "get" || kind === "set") return kind;
		if (A.flag(Flag.async, A.field(0, Field.value, node))) return "async";
	};

	/**
	 * `ObjectKeyVal` printer.
	 * @param {number} node the property
	 * @returns {void}
	 */
	const printKeyValue = (node) => {
		const key = childOf(Field.key, node);
		const value = childOf(Field.value, node);
		const computed = A.flag(Flag.computed, node);
		const quote = computed ? "" : keyQuoteOf(node);
		// A key property mangling renames prints alone only where its value
		// prints as the new name.
		const shorthands = takesShorthands(parentAt(0));
		const printed = computed ? undefined : keyName(key);
		const tryShorthand = shorthands && printed !== undefined;
		const valueType = typeOf(value);
		// A value mangling names as its key prints alone too, as the original's does.
		if (
			tryShorthand &&
			valueType === NodeType.Identifier &&
			A.type(value) === NodeType.Identifier &&
			nameOf(value) === printed &&
			!ALL_RESERVED_WORDS.has(printed)
		) {
			const shorthand = printed;
			if (!printPropertyName(shorthand, quote, output)) {
				output.colon();
				printNode(value);
			}
		} else if (
			tryShorthand &&
			valueType === NodeType.AssignmentPattern &&
			typeOf(childOf(Field.left, value)) === NodeType.Identifier &&
			nameOf(childOf(Field.left, value)) === printed
		) {
			if (!printPropertyName(printed, quote, output)) {
				output.colon();
				printNode(childOf(Field.left, value));
			}
			output.space();
			output.print("=");
			output.space();
			printNode(childOf(Field.right, value));
		} else {
			if (printed !== undefined) {
				printPropertyName(printed, quote, output);
			} else {
				printComputedKey(key);
			}
			output.colon();
			printNode(value);
		}
	};

	/**
	 * A pattern's or array's elements.
	 * @param {number} node the array or pattern
	 * @param {number} field its elements or properties
	 * @returns {void}
	 */
	const printElements = (node, field) => {
		const count = A.fieldCount(field, node);
		let printed = 0;
		// A hole printed last takes a comma of its own after it.
		let holeLast = false;
		for (let i = 0; i < count; i++) {
			const element = itemOf(i, field, node);
			if (printed++ !== 0) output.comma();
			holeLast = element === 0;
			if (!holeLast) {
				printNode(element);
			}
		}
		if (holeLast) output.comma();
	};

	/**
	 * `Binary` printer.
	 * @param {number} node a binary, logical or assignment expression, or an assignment pattern
	 * @returns {void}
	 */
	const printBinary = (node) => {
		const operator = operatorOf(node);
		const left = childOf(Field.left, node);
		const right = childOf(Field.right, node);
		// Parenthesized targets do not give an anonymous function or class a name.
		const keepsAnonymousName =
			typeOf(node) === NodeType.AssignmentExpression &&
			NAMING_ASSIGNMENTS.has(operator) &&
			typeOf(left) === NodeType.Identifier &&
			A.type(A.field(0, Field.left, node)) ===
				NodeType.ParenthesizedExpression &&
			isAnonymousFunctionDefinition(childOf(Field.right, node));
		if (keepsAnonymousName) output.print("(");
		printNode(left);
		if (keepsAnonymousName) output.print(")");

		if (
			(operator[0] === ">" && output.tail === (45 | (45 << 16))) ||
			// `a! = b` ends in no `!=`
			(operator[0] === "=" && output.lastCode === 33)
		) {
			output.print(" ");
		} else {
			output.space();
		}
		output.print(operator);
		// `a < <T>b` and `a < <b/>` shift nothing, `a < /b/` closes no element
		const head = heads[right] & 0xffff;
		if (
			operator === "<" &&
			((head === 60 && (writesTypes || writesElements)) ||
				(head === 47 && writesElements))
		) {
			output.print(" ");
		} else {
			output.space();
		}
		printNode(right);
	};

	/**
	 * @param {number} node type parameters or type arguments, 0 for none
	 * @returns {void}
	 */
	const printTypes = (node) => {
		if (node !== 0) printNode(node);
	};

	/**
	 * `Call` printer.
	 * @param {number} node a call or `new`
	 * @returns {void}
	 */
	const printCall = (node) => {
		const callee = childOf(Field.callee, node);

		if (A.flag(Flag.pure, node)) output.print("/*#__PURE__*/");
		printNode(callee);
		if (
			!beautifies &&
			typeOf(node) === NodeType.NewExpression &&
			printsNoArguments(node) &&
			(!writesTypes || A.field(0, Field.typeArguments, node) === 0)
		) {
			return;
		}
		if (A.flag(Flag.optional, node)) output.print("?.");
		if (writesTypes) printTypes(A.field(0, Field.typeArguments, node));
		printArguments(node, Field.arguments);
	};

	/**
	 * Prints `<numerator>/0`, spaced as a beautified division reads back.
	 * @param {string} numerator what is divided by 0
	 * @returns {void}
	 */
	const printDivision = (numerator) => {
		output.print(numerator);
		output.space();
		output.print("/");
		output.space();
		output.print("0");
	};

	/**
	 * `UnaryPrefix` and `UnaryPostfix` printers.
	 * @param {number} node a unary or update expression
	 * @returns {void}
	 */
	const printUnary = (node) => {
		const argument = childOf(Field.argument, node);
		const operator = /** @type {string} */ (A.textOf(Part.operator, node));
		if (!A.flag(Flag.prefix, node)) {
			printNode(argument);
			output.print(operator);
			return;
		}
		output.print(operator);
		// `- -b` and `+ +b` stay apart, whatever printed the `-` or `+` after:
		// a name a value collapsed into opens as that value.
		const read = argument;
		const shown = read;
		const opens =
			A.type(shown) === NodeType.Identifier ? 0 : heads[shown] & 0xffff;
		if (
			/^[a-z]/i.test(operator) ||
			(/[+-]$/.test(operator) && (opens === 43 || opens === 45))
		) {
			output.space();
		}
		printNode(argument);
	};

	/**
	 * Whether a string printed here may be a template.
	 * @param {number} node the string
	 * @returns {boolean} true when it may
	 */
	const takesTemplate = (node) => {
		if (inDirective() || usesAsm(node)) return false;
		const parent = parentAt(0);
		const parentType = typeOf(parent);
		const holderType =
			parentType === NodeType.Property ? typeOf(parentAt(2)) : parentType;
		return !(
			holderType === NodeType.ImportDeclaration ||
			holderType === NodeType.ExportNamedDeclaration ||
			holderType === NodeType.ExportAllDeclaration ||
			parentType === NodeType.ImportExpression ||
			parentType === NodeType.TaggedTemplateExpression ||
			parentType === NodeType.AwaitExpression ||
			parentType === NodeType.YieldExpression ||
			parentType === NodeType.MemberExpression
		);
	};

	/**
	 * Whether a string stands as a statement where directives may still be,
	 * which the stream's `in_directive` says for the string printed.
	 * @returns {boolean} true when it does
	 */
	const inDirective = () => {
		const statement = parentAt(0);
		if (
			typeOf(statement) !== NodeType.ExpressionStatement ||
			!isStringStatement(statement)
		) {
			return false;
		}
		const owner = parentAt(1);
		if (!holdsDirectives(owner)) return false;
		// A block between the two, passed over in printing, may hold it instead.
		const body = bodyOf(owner);
		const count = A.fieldCount(Field.body, body);
		for (let i = 0; i < count; i++) {
			const other = A.field(i, Field.body, body);
			if (other === statement) return true;
			if (!isDirective(other) && !printsAsNothing(other)) return false;
		}
		return false;
	};

	/**
	 * @param {number} owner the node a body's statements are printed in
	 * @returns {boolean} whether its body may open with directives
	 */
	const holdsDirectives = (owner) => {
		const type = A.type(owner);
		return (
			type === NodeType.Program ||
			type === NodeType.FunctionDeclaration ||
			type === NodeType.FunctionExpression ||
			type === NodeType.MethodDefinition ||
			type === NodeType.Property ||
			(type === NodeType.ArrowFunctionExpression &&
				A.type(A.field(0, Field.body, owner)) === NodeType.BlockStatement)
		);
	};

	/**
	 * @param {number} owner a program, function, method or property
	 * @returns {number} the node listing its statements
	 */
	const bodyOf = (owner) => {
		switch (A.type(owner)) {
			case NodeType.Program:
				return owner;
			case NodeType.MethodDefinition:
			case NodeType.Property:
				return A.field(0, Field.body, A.field(0, Field.value, owner));
			default:
				return A.field(0, Field.body, owner);
		}
	};

	/**
	 * Finds what each `use asm` covers: from the directive to its scope's end.
	 * @returns {number[]} where each opens and ends, in pairs
	 */
	const findAsmRanges = () => {
		/** @type {number[]} */
		const ranges = [];
		findNode(foldedProgram, (holder) => {
			const type = A.type(holder);
			// A class, or an arrow returning an expression, says nothing.
			if (!isScopeType(type) || isClassType(type)) return undefined;
			const body =
				type === NodeType.Program || type === NodeType.StaticBlock
					? holder
					: A.field(0, Field.body, holder);
			if (body !== holder && A.type(body) !== NodeType.BlockStatement) {
				return undefined;
			}
			const count = A.fieldCount(Field.body, body);
			for (let i = 0; i < count; i++) {
				const statement = A.field(i, Field.body, body);
				if (!isDirective(statement)) break;
				if (A.textOf(Part.directive, statement) === "use asm") {
					ranges.push(A.start(statement), A.end(holder));
					break;
				}
			}
			return undefined;
		});
		return ranges;
	};

	/**
	 * Whether the scope a node is in says `use asm` before it, as the stream's
	 * `use_asm` holds while the rest of that scope prints. Any node may be asked
	 * about, not only one under the node printing.
	 * @param {number} node the node
	 * @returns {boolean} true when it does
	 */
	const usesAsm = (node) => {
		if (!mayUseAsm) return false;
		if (asmRanges === null) asmRanges = findAsmRanges();
		const start = A.start(node);
		for (let i = 0; i < asmRanges.length; i += 2) {
			if (start > asmRanges[i] && start < asmRanges[i + 1]) return true;
		}
		return false;
	};

	/**
	 * `RegExp` printer.
	 * @param {number} node a regular expression literal
	 * @returns {void}
	 */
	const printRegExp = (node) => {
		const raw = /** @type {string} */ (A.textOf(Part.raw, node));
		const end = raw.lastIndexOf("/");
		const flags = raw.slice(end + 1);
		let pattern = regexpSourceFix(regexpSourceAsRead(raw.slice(1, end)));
		pattern = pattern.replace(REGEXP_SLASH_SCRIPT, escapeSlashScript);
		output.print(
			output.toUtf8(
				`/${pattern}/${flags ? sortRegexpFlags(flags) : ""}`,
				false,
				true
			)
		);
		const parent = parentAt(0);
		if (
			isBinary(parent) &&
			/^\w/.test(operatorOf(parent)) &&
			childOf(Field.left, parent) === node
		) {
			output.print(" ");
		}
	};

	/**
	 * @param {number} node an arrow
	 * @returns {number} the `return` its block holds alone, which prints as the value it returns, else 0
	 */
	const arrowReturn = (node) => {
		const body = childOf(Field.body, node);
		const statement =
			typeOf(body) === NodeType.BlockStatement &&
			A.fieldCount(Field.body, body) === 1
				? A.field(0, Field.body, body)
				: 0;
		return typeOf(statement) === NodeType.ReturnStatement ? statement : 0;
	};

	/**
	 * @param {number} node an arrow
	 * @returns {void}
	 */
	const printArrow = (node) => {
		const parent = parentAt(0);
		const parentType = typeOf(parent);
		const parenthesized =
			(parentType === NodeType.BinaryExpression && !isPrivateIn(parent)) ||
			parentType === NodeType.LogicalExpression ||
			isUnaryType(parentType) ||
			(isCallType(parentType) && childOf(Field.callee, parent) === node);
		if (parenthesized) output.print("(");
		if (A.flag(Flag.async, node)) {
			output.print("async");
			output.space();
		}
		// The one parameter printing, a name, takes no parentheses.
		const only = itemOf(0, Field.params, node);
		if (
			!beautifies &&
			A.fieldCount(Field.params, node) === 1 &&
			typeOf(only) === NodeType.Identifier &&
			(!writesTypes || !typePrinters.isTypedArrow(node))
		) {
			printNode(only);
		} else if (writesTypes) {
			typePrinters.printSignature(node);
		} else {
			printArguments(node, Field.params);
		}
		output.space();
		output.print("=>");
		output.space();
		const body = childOf(Field.body, node);
		const exit = arrowReturn(node);
		const returned = exit === 0 ? body : childOf(Field.argument, exit);
		if (returned === 0) {
			output.print("{}");
		} else if (typeOf(returned) === NodeType.BlockStatement) {
			printBraced(node, body);
		} else if (
			typeOf(returned) !== NodeType.SequenceExpression &&
			leftIsObject(returned)
		) {
			output.print("(");
			printNode(returned);
			output.print(")");
		} else {
			printNode(returned);
		}
		if (parenthesized) {
			output.print(")");
			currentParens = true;
		}
	};

	/** @type {((node: number) => void)[]} */
	const generators = [];
	generators[NodeType.Program] = () => {
		if (commentTokens === null && leadingToken === 0) {
			if (programPrefix !== "") output.print(programPrefix);
		} else {
			// Nothing is printed before the program's comments, which its `#!`
			// line and `preamble` print with.
			output.atProgramStart = true;
			const taken = output.claimPrependComments(current);
			output.atProgramStart = false;
			if (taken !== undefined) output.printPrependComments(taken);
		}
		displayBody(current);
		if (
			beautifies &&
			output.functionBody &&
			(A.fieldCount(Field.body, current) !== 1 ||
				typeOf(A.field(0, Field.body, current)) !==
					NodeType.ExpressionStatement)
		) {
			output.functionBody = false;
		}
		output.endProgram();
		if (commentTokens !== null) printCommentsAfter(current);
	};
	generators[NodeType.ExpressionStatement] = (node) => {
		const directive = A.textOf(Part.directive, node);
		const expression = childOf(Field.expression, node);

		if (directive !== null) {
			const value = /** @type {string} */ (A.value(expression));
			if (directive !== value) {
				// A directive keeps its raw spelling, independent of other strings.
				const quote = quoteOf(expression);
				const spelled = output.option("inlineScript")
					? inlineScriptSpelling(directive)
					: directive;
				output.print(`${quote}${spelled}${quote}`);
			} else if (beautifies) {
				output.print(
					output.encodeString(
						value,
						quoteOf(expression),
						value.includes('"') ? 3 : 2
					)
				);
			} else {
				output.printString(value, quoteOf(expression));
			}
		} else {
			printNode(expression);
		}
		output.semicolon();
	};
	generators[NodeType.BlockStatement] = (node) => {
		const parent = parentAt(0);
		if (
			typeOf(parent) === NodeType.TryStatement &&
			A.field(0, Field.finalizer, parent) === node
		) {
			output.print("finally");
			output.space();
		}
		printBraced(node, node);
	};
	generators[NodeType.StaticBlock] = (node) => {
		output.print("static");
		output.space();
		printBraced(node, node);
	};
	generators[NodeType.EmptyStatement] = () => {
		output.semicolon();
	};
	generators[NodeType.DebuggerStatement] = () => {
		output.print("debugger");
		output.semicolon();
	};
	generators[NodeType.LabeledStatement] = (node) => {
		const body = A.field(0, Field.body, node);
		printNode(A.field(0, Field.label, node));
		output.colon();
		if (typeOf(body) === NodeType.EmptyStatement) {
			output.forceSemicolon();
			return;
		}
		printNode(body);
	};
	generators[NodeType.DoWhileStatement] = (node) => {
		const body = A.field(0, Field.body, node);
		output.print("do");
		output.space();
		makeBlock(body);
		output.space();
		output.print("while");
		output.space();
		printParenthesized(childOf(Field.test, node));
		output.semicolon();
	};

	generators[NodeType.WhileStatement] = (node) => {
		output.print("while");
		output.space();
		printParenthesized(childOf(Field.test, node));
		output.space();
		printMaybeBracedBody(A.field(0, Field.body, node));
	};

	generators[NodeType.ForStatement] = (node) => {
		const init = childOf(Field.init, node);
		const test = childOf(Field.test, node);
		const update = childOf(Field.update, node);
		output.print("for");
		output.space();
		output.print("(");
		if (init !== 0) {
			printNode(init);
			output.print(";");
			output.space();
		} else {
			output.print(";");
		}
		if (test !== 0) {
			printNode(test);
			output.print(";");
			output.space();
		} else {
			output.print(";");
		}
		if (update !== 0) printNode(update);
		output.print(")");
		output.space();
		printMaybeBracedBody(A.field(0, Field.body, node));
	};

	generators[NodeType.ForInStatement] = generators[NodeType.ForOfStatement] = (
		node
	) => {
		output.print("for");
		if (A.flag(Flag.await, node)) {
			output.space();
			output.print("await");
		}
		output.space();
		output.print("(");
		printNode(childOf(Field.left, node));
		output.space();
		output.print(typeOf(node) === NodeType.ForOfStatement ? "of" : "in");
		output.space();
		printNode(childOf(Field.right, node));
		output.print(")");
		output.space();
		printMaybeBracedBody(A.field(0, Field.body, node));
	};
	generators[NodeType.WithStatement] = (node) => {
		output.print("with");
		output.space();
		printParenthesized(childOf(Field.object, node));
		output.space();
		printMaybeBracedBody(A.field(0, Field.body, node));
	};
	generators[NodeType.ReturnStatement] = (node) => {
		printExit(node, "return");
	};

	generators[NodeType.ThrowStatement] = (node) => {
		printExit(node, "throw");
	};
	generators[NodeType.BreakStatement] = (node) => {
		printLoopControl(node, "break");
	};
	generators[NodeType.ContinueStatement] = (node) => {
		printLoopControl(node, "continue");
	};
	generators[NodeType.IfStatement] = (node) => {
		const alternate = A.field(0, Field.alternate, node);
		output.print("if");
		output.space();
		printParenthesized(childOf(Field.test, node));
		output.space();
		if (alternate === 0) {
			printMaybeBracedBody(A.field(0, Field.consequent, node));
			return;
		}
		makeThen(node);
		output.space();
		output.print("else");
		output.space();
		if (typeOf(alternate) === NodeType.IfStatement) printNode(alternate);
		else printMaybeBracedBody(alternate);
	};
	generators[NodeType.SwitchStatement] = (node) => {
		output.print("switch");
		output.space();
		printParenthesized(childOf(Field.discriminant, node));
		output.space();
		const count = A.fieldCount(Field.cases, node);
		if (count === 0) {
			printBracedEmpty(node);
			return;
		}
		output.print("{");
		for (let i = 0; i < count; i++) {
			if (beautifies) output.print("\n");
			printNode(A.field(i, Field.cases, node));
		}
		if (beautifies) output.print("\n");
		output.print("}");
	};
	/**
	 * @param {number} node a `case` or `default`
	 * @returns {void}
	 */
	const printCaseBody = (node) => {
		const count = A.fieldCount(Field.consequent, node);
		for (let i = 0; i < count; i++) {
			if (beautifies) output.print("\n");
			printNode(A.field(i, Field.consequent, node));
		}
	};
	generators[NodeType.SwitchCase] = (node) => {
		const test = childOf(Field.test, node);
		if (test !== 0) {
			output.print("case");
			output.space();
			printNode(test);
			output.print(":");
		} else {
			output.print("default:");
		}
		if (!beautifies) {
			printCaseBody(node);
			return;
		}
		const only =
			A.fieldCount(Field.consequent, node) === 1
				? A.field(0, Field.consequent, node)
				: 0;
		if (typeOf(only) === NodeType.BlockStatement) {
			output.space();
			printNode(only);
		} else {
			output.indent(() => printCaseBody(node));
		}
	};

	generators[NodeType.TryStatement] = (node) => {
		const finalizer = A.field(0, Field.finalizer, node);
		const handler = A.field(0, Field.handler, node);
		output.print("try");
		output.space();
		printNode(A.field(0, Field.block, node));
		if (handler !== 0) {
			output.space();
			printNode(handler);
		}
		if (finalizer === 0) return;
		output.space();
		printNode(finalizer);
	};
	generators[NodeType.CatchClause] = (node) => {
		output.print("catch");
		const param = A.field(0, Field.param, node);
		if (param !== 0) {
			output.space();
			printParenthesized(param);
		}
		output.space();
		printBraced(node, A.field(0, Field.body, node));
	};
	generators[NodeType.VariableDeclaration] = (node) => {
		const count = A.fieldCount(Field.declarations, node);
		const parent = parentAt(0);
		const parentType = typeOf(parent);
		const isLoopHead =
			parentType === NodeType.ForStatement
				? childOf(Field.init, parent) === node
				: isForInType(parentType) && childOf(Field.left, parent) === node;
		const kind = /** @type {string} */ (A.textOf(Part.kind, node));
		if (writesTypes) {
			typePrinters.printModifiers(node);
		}
		output.print(kind);
		output.space();
		for (let i = 0; i < count; i++) {
			if (i !== 0) output.comma();
			printNode(A.field(i, Field.declarations, node));
		}
		if (!isLoopHead) output.semicolon();
	};
	generators[NodeType.VariableDeclarator] = (node) => {
		const init = childOf(Field.init, node);
		const id = A.field(0, Field.id, node);
		const declaration = parentAt(0);
		const loop = parentAt(1);
		if (
			nameOf(id) === "of" &&
			typeOf(declaration) === NodeType.VariableDeclaration &&
			A.textOf(Part.kind, declaration) === "using" &&
			typeOf(loop) === NodeType.ForOfStatement &&
			childOf(Field.left, loop) === declaration
		) {
			output.print("o\\u0066");
		} else {
			printNode(id);
		}
		if (init === 0) return;

		// `a! = b` ends in no `!=`
		if (output.lastCode === 33) output.print(" ");
		else output.space();
		output.print("=");
		output.space();
		printNode(init);
	};
	generators[NodeType.ImportDeclaration] = (node) => {
		const count = A.fieldCount(Field.specifiers, node);
		const phase = A.textOf(Part.phase, node);
		const hasDefault =
			count !== 0 &&
			typeOf(A.field(0, Field.specifiers, node)) ===
				NodeType.ImportDefaultSpecifier;
		const named = hasDefault ? count - 1 : count;
		const typeOnly = writesTypes && A.textOf(Part.importKind, node) === "type";
		output.print("import");
		output.space();
		if (phase) {
			output.print(phase);
			output.space();
		}
		if (typeOnly) printTypeKeyword();
		if (hasDefault) {
			printNode(A.field(0, Field.local, A.field(0, Field.specifiers, node)));
		}
		if (named > 0) {
			if (hasDefault) {
				output.print(",");
				output.space();
			}
			const firstNamed = A.field(hasDefault ? 1 : 0, Field.specifiers, node);
			if (typeOf(firstNamed) === NodeType.ImportNamespaceSpecifier) {
				printNode(firstNamed);
			} else {
				printSpecifiers(node, hasDefault ? 1 : 0);
			}
		}
		// `import type "a"` is no import: the braces of one naming nothing stay.
		if (typeOnly && count === 0) output.print("{}");
		if (hasDefault || named > 0 || typeOnly) {
			output.space();
			output.print("from");
			output.space();
		}
		printNode(A.field(0, Field.source, node));
		printAttributes(node);
		output.semicolon();
	};
	generators[NodeType.ImportSpecifier] = (node) => {
		if (writesTypes && A.textOf(Part.importKind, node) === "type") {
			printTypeKeyword();
		}
		printNameMapping(
			A.field(0, Field.local, node),
			A.field(0, Field.imported, node),
			true
		);
	};
	generators[NodeType.ImportNamespaceSpecifier] = (node) => {
		output.print("*");
		output.space();
		output.print("as");
		output.space();
		printNode(A.field(0, Field.local, node));
	};
	generators[NodeType.ExportSpecifier] = (node) => {
		if (writesTypes && A.textOf(Part.exportKind, node) === "type") {
			printTypeKeyword();
		}
		printNameMapping(
			A.field(0, Field.local, node),
			A.field(0, Field.exported, node),
			false
		);
	};
	generators[NodeType.ExportNamedDeclaration] = (node) => {
		output.print("export");
		output.space();
		const declaration = A.field(0, Field.declaration, node);
		if (declaration !== 0) {
			printNode(declaration);
			return;
		}
		if (writesTypes && A.textOf(Part.exportKind, node) === "type") {
			printTypeKeyword();
		}
		printSpecifiers(node, 0);
		printSource(node);
	};
	generators[NodeType.ExportAllDeclaration] = (node) => {
		output.print("export");
		output.space();
		if (writesTypes && A.textOf(Part.exportKind, node) === "type") {
			printTypeKeyword();
		}
		output.print("*");
		const exported = A.field(0, Field.exported, node);
		if (exported !== 0) {
			output.space();
			output.print("as");
			output.space();
			printForeignName(exported);
		}
		printSource(node);
	};
	generators[NodeType.ExportDefaultDeclaration] = (node) => {
		const declaration = childOf(Field.declaration, node);
		const type = typeOf(declaration);
		output.print("export");
		output.space();
		output.print("default");
		output.space();
		if (exportDefaultWraps(node)) {
			printNode(declaration, true);
			output.semicolon();
			return;
		}
		printNode(declaration);
		if (
			!isClassType(type) &&
			type !== NodeType.FunctionExpression &&
			type !== NodeType.FunctionDeclaration &&
			type !== NodeType.TSInterfaceDeclaration
		) {
			output.semicolon();
		}
	};
	/**
	 * @param {number} node an expression
	 * @param {number} parent what holds it
	 * @returns {boolean} whether a division printed in its place reads as one value without parentheses
	 */
	const holdsDivisionBare = (node, parent) => {
		switch (typeOf(parent)) {
			case NodeType.BinaryExpression: {
				const operator = A.textOf(Part.operator, parent);
				if (operator === "**") return false;
				// `1/0*x` groups as `(1/0)*x`, as `*`, `/` and `%` join left first.
				if (operator === "*" || operator === "/" || operator === "%") {
					return childOf(Field.left, parent) === node;
				}
				return true;
			}
			case NodeType.CallExpression:
			case NodeType.NewExpression:
				return childOf(Field.callee, parent) !== node;
			case NodeType.MemberExpression:
				// A computed key reads to its `]`.
				return (
					A.flag(Flag.computed, parent) &&
					childOf(Field.property, parent) === node
				);
			case NodeType.UnaryExpression:
			case NodeType.UpdateExpression:
			case NodeType.AwaitExpression:
			case NodeType.TaggedTemplateExpression:
			case NodeType.ClassExpression:
			case NodeType.ClassDeclaration:
			case NodeType.TSAsExpression:
			case NodeType.TSSatisfiesExpression:
			case NodeType.TSNonNullExpression:
			case NodeType.TSTypeAssertion:
			case NodeType.TSInstantiationExpression:
				return false;
			default:
				return true;
		}
	};

	/**
	 * A literal too big for a double is an infinity, which its name would
	 * misread where a scope binds it: it prints as `1/0`.
	 * @param {number} node the literal, being printed
	 * @returns {void}
	 */
	const printInfinity = (node) => {
		const parent = parentAt(0);
		// `-Infinity` prints `-1/0` where that reads as one value: `(-1)/0`.
		const bare =
			typeOf(parent) === NodeType.UnaryExpression
				? A.textOf(Part.operator, parent) === "-" &&
					holdsDivisionBare(parent, parentAt(1))
				: holdsDivisionBare(node, parent);
		if (!bare) output.print("(");
		printDivision("1");
		if (!bare) output.print(")");
	};
	generators[NodeType.Identifier] = (node) => {
		// A literal infinity is a value everywhere but as a key named so.
		if (
			A.type(node) === NodeType.Literal &&
			(A.flag(Flag.computed, parentAt(0)) ||
				childOf(Field.key, parentAt(0)) !== node)
		) {
			if (writesTypes && typePrinters.isTypeLiteral()) {
				// A type takes no division.
				output.print(/** @type {string} */ (A.textOf(Part.raw, node)));
			} else {
				printInfinity(node);
			}
			return;
		}

		output.printName(nameOf(node));
		if (writesTypes) {
			typePrinters.printBindingType(node);
		}
	};
	generators[NodeType.PrivateIdentifier] = (node) => {
		output.print(`#${A.name(node)}`);
	};
	generators[NodeType.Literal] = (node) => {
		const value = A.value(node);
		if (typeof value === "string") {
			if (writesElements && elementPrinters.printAttributeString(node)) return;
			const template =
				rawLineBreaks && value.includes("\n") && takesTemplate(node)
					? lineBreakTemplate(output, value, writesTabsRaw(value))
					: undefined;
			if (template !== undefined) {
				output.print(template);
			} else if (inDirective()) {
				const encoded = output.encodeString(value, quoteOf(node));
				if (!encoded.includes("\\")) {
					// Semicolons break the directive prologue: one after the text
					// before, which is a statement unless the body opens here.
					if (!opensBody(parentAt(0))) output.print(";");
					output.print(";");
				}
				output.print(encoded);
			} else {
				output.printString(value, quoteOf(node));
			}
			return;
		}
		const raw = A.textOf(Part.raw, node);
		if (typeof value === "number") {
			let number = makeNum(value);
			if (beautifies && number.startsWith("0x")) {
				const decimal = String(value);
				if (decimal.length === number.length) number = decimal;
			}
			const hex =
				raw &&
				raw.charCodeAt(0) === 48 &&
				(raw.charCodeAt(1) === 120 || raw.charCodeAt(1) === 88)
					? raw.replace(/_/g, "").toLowerCase()
					: raw;
			const spelling =
				raw && (output.option("keepNumbers") || usesAsm(node))
					? raw
					: !beautifies &&
						  hex !== null &&
						  (hex.length < number.length ||
								(hex.length === number.length &&
									!isArgumentsName(childOf(Field.object, parentAt(0))))) &&
						  /^0x[\da-f]+$/.test(hex) &&
						  Number(hex) === value
						? hex
						: number;
			output.print(spelling);
			output.literalLast = true;
		} else if (typeof value === "bigint") {
			const digits = /** @type {string} */ (raw).slice(0, -1).replace(/_/g, "");
			const decimal = String(value);
			output.print(
				output.option("keepNumbers") && raw
					? raw
					: `${
							beautifies || digits.length < decimal.length
								? digits.toLowerCase()
								: decimal
						}n`
			);
		} else if (raw !== null && raw.charCodeAt(0) === 47) {
			printRegExp(node);
			output.literalLast = true;
		} else {
			output.print(String(value));
		}
	};
	/**
	 * `expect_directive` before a statement: whether what is printed
	 * before it in its body ends in `;` or `{`, or nothing is.
	 * @param {number} statement a statement
	 * @returns {boolean} true where a directive may open there
	 */
	const opensBody = (statement) => {
		const owner = parentAt(1);
		const body = bodyOf(owner);
		for (let i = 0; ; i++) {
			const other = A.field(i, Field.body, body);
			if (other === statement) break;
			if (!printsAsNothing(other)) return false;
		}
		const comment = lastCommentBefore(owner, body, statement);
		if (comment !== undefined) {
			return /[;{]$/.test(comment.replace(/[ \n]+$/, ""));
		}
		if (A.type(owner) !== NodeType.Program) return true;
		const before = programPrefix.replace(/[ \n]+$/, "");
		return before === "" || /[;{]$/.test(before);
	};

	/**
	 * The last comment printed in a body before a statement, which comes
	 * before it in the source: the body holds nothing printed but empty ones.
	 * @param {number} owner the program, or what a function body is the body of
	 * @param {number} body the node listing the statements
	 * @param {number} statement the statement
	 * @returns {string | undefined} the comment as printed, undefined for none
	 */
	const lastCommentBefore = (owner, body, statement) => {
		const isProgram = A.type(owner) === NodeType.Program;
		let from = 0;
		let to = 0;
		if (commentTokens !== null) {
			from = isProgram
				? commentTokens.starts[owner]
				: commentTokens.starts[body] + 1;
			to = commentTokens.starts[statement];
		} else if (isProgram && leadingToken !== 0) {
			from = leadingToken;
			to = leadingToken;
		}
		/** @type {string | undefined} */
		let printed;
		const tables = output.tokenTables;
		const table = tables.last;
		for (let token = from; token !== 0 && token <= to; token++) {
			const list = tables.commentsOf(token, false);
			if (list === undefined) continue;
			for (const comment of /** @type {TokenTable} */ (table).members(list)) {
				if (
					!output.commentFilter(
						statement,
						/** @type {TokenTable} */ (table),
						comment
					)
				) {
					continue;
				}
				const value = output.filterComment(
					/** @type {TokenTable} */ (table).commentValue(comment)
				);
				if (value === "") continue;
				const kind = /** @type {TokenTable} */ (table).commentKind(comment);
				if (kind === 1 || kind === 3 || kind === 4) printed = `//${value}`;
				else if (kind === 2) printed = `/*${value}*/`;
			}
		}
		return printed;
	};
	generators[NodeType.ThisExpression] = () => {
		output.print("this");
	};
	generators[NodeType.Super] = () => {
		output.print("super");
	};
	generators[NodeType.MetaProperty] = (node) => {
		output.print(
			A.name(A.field(0, Field.meta, node)) === "import"
				? "import.meta"
				: "new.target"
		);
	};
	generators[NodeType.ArrayExpression] = (node) => {
		const count = A.fieldCount(Field.elements, node);

		output.print("[");
		if (count > 0) output.space();
		printElements(node, Field.elements);
		if (count > 0) output.space();
		output.print("]");
	};
	generators[NodeType.ArrayPattern] = (node) => {
		output.print("[");
		printElements(node, Field.elements);
		output.print("]");
		if (writesTypes) {
			typePrinters.printBindingType(node);
		}
	};
	generators[NodeType.ObjectPattern] = (node) => {
		output.print("{");
		printElements(node, Field.properties);
		output.print("}");
		if (writesTypes) {
			typePrinters.printBindingType(node);
		}
	};
	generators[NodeType.ObjectExpression] = (node) => {
		const count = A.fieldCount(Field.properties, node);
		if (count === 0) {
			printBracedEmpty(node);
			return;
		}
		output.print("{");
		for (let i = 0; i < count; i++) {
			if (i !== 0) output.comma();
			printNode(A.field(i, Field.properties, node));
		}
		output.print("}");
	};
	generators[NodeType.Property] = (node) => {
		const keyValue = isKeyValue(node);
		const key = childOf(Field.key, node);
		const parent = parentAt(0);
		if (
			!keyValue ||
			A.flag(Flag.computed, node) ||
			keyName(key) !== "__proto__" ||
			typeOf(parent) !== NodeType.ObjectExpression
		) {
			if (keyValue) printKeyValue(node);
			else printMethod(node, methodKeyword(node));
			return;
		}
		const value = childOf(Field.value, node);
		const asShorthand =
			A.type(value) === NodeType.Identifier &&
			A.name(value) === "__proto__" &&
			output.option("shorthand");
		if (A.flag(Flag.shorthand, node)) {
			if (asShorthand && nameOf(value) === "__proto__") {
				output.printName("__proto__");
			} else {
				output.withSquare(() => output.printString("__proto__"));
				output.colon();
				printNode(value);
			}
			return;
		}
		if (!asShorthand) {
			printKeyValue(node);
			return;
		}
		output.printName("__proto__");
		output.colon();
		printNode(value);
	};
	generators[NodeType.MethodDefinition] = (node) => {
		printMethod(node, methodKeyword(node));
	};
	generators[NodeType.PropertyDefinition] = (node) => {
		if (writesTypes) {
			typePrinters.printModifiers(node);
		} else if (A.flag(Flag.static, node)) {
			output.print("static");
			output.space();
		}
		const key = childOf(Field.key, node);
		if (A.type(key) === NodeType.PrivateIdentifier) {
			output.print("#");
			output.printName(A.name(key));
		} else if (A.flag(Flag.computed, node)) {
			printComputedKey(key);
		} else {
			printPropertyName(keyName(key), keyQuoteOf(node), output);
		}
		if (writesTypes) {
			typePrinters.printBindingType(node);
		}
		const value = childOf(Field.value, node);
		if (value !== 0) {
			// `a! = b` ends in no `!=`
			if (output.lastCode === 33) output.print(" ");
			else if (writesTypes || writesElements) output.space();
			output.print("=");
			if (writesTypes || writesElements) output.space();
			printNode(value);
		}
		output.semicolon();
	};
	generators[NodeType.SpreadElement] = generators[NodeType.RestElement] = (
		node
	) => {
		output.print("...");
		printNode(childOf(Field.argument, node));
		if (writesTypes && A.type(node) === NodeType.RestElement) {
			typePrinters.printBindingType(node);
		}
	};
	generators[NodeType.AssignmentPattern] = (node) => {
		printBinary(node);
	};
	generators[NodeType.AssignmentExpression] = (node) => {
		printBinary(node);
	};
	generators[NodeType.LogicalExpression] = (node) => {
		if (!writesElements || !elementPrinters.printLogical(node)) {
			printBinary(node);
		}
	};

	generators[NodeType.BinaryExpression] = (node) => {
		const operator = A.textOf(Part.operator, node);
		if (isPrivateIn(node)) {
			printNode(A.field(0, Field.left, node));
			output.space();
			output.print("in");
			output.space();
			printNode(childOf(Field.right, node));
			return;
		}
		if (operator !== "in" && operator !== "instanceof") {
			printBinary(node);
			return;
		}
		printNode(childOf(Field.left, node));
		// A number or regular expression ending in `.` or `/` would take the
		// operator for its fraction or flags, however deep in the left side.
		if (
			output.literalLast &&
			(output.lastCode === 47 || output.lastCode === 46)
		) {
			output.print(" ");
		} else {
			output.space();
		}
		output.print(/** @type {string} */ (operator));
		output.space();
		printNode(childOf(Field.right, node));
	};
	generators[NodeType.UnaryExpression] = printUnary;
	generators[NodeType.UpdateExpression] = printUnary;
	generators[NodeType.ConditionalExpression] = (node) => {
		if (writesElements && elementPrinters.printConditional(node)) return;
		const test = childOf(Field.test, node);
		printNode(test);
		output.space();
		output.print("?");
		output.space();
		printNode(childOf(Field.consequent, node));
		output.space();
		output.colon();
		printNode(childOf(Field.alternate, node));
	};

	generators[NodeType.SequenceExpression] = (node) => {
		const count = A.fieldCount(Field.expressions, node);
		for (let i = 0; i < count; i++) {
			if (i > 0) output.comma();
			printNode(itemOf(i, Field.expressions, node));
		}
	};

	// What prints no comma outside brackets, wherever it stands, by `NodeType`.
	const PRINTS_NO_COMMA = new Uint8Array(256);
	for (const type of [
		NodeType.Literal,
		NodeType.Identifier,
		NodeType.ThisExpression,
		NodeType.TemplateLiteral,
		NodeType.ArrayExpression,
		NodeType.ObjectExpression,
		NodeType.MemberExpression,
		NodeType.FunctionExpression,
		NodeType.ArrowFunctionExpression,
		NodeType.ClassExpression
	]) {
		PRINTS_NO_COMMA[type] = 1;
	}
	generators[NodeType.CallExpression] = printCall;

	generators[NodeType.NewExpression] = (node) => {
		output.print("new");
		output.space();
		printCall(node);
	};
	generators[NodeType.ImportExpression] = (node) => {
		const phase = A.textOf(Part.phase, node);
		output.print(phase ? `import.${phase}(` : "import(");
		printNode(childOf(Field.source, node));
		const options = childOf(Field.options, node);
		if (options !== 0) {
			output.comma();
			printNode(options);
		}
		output.print(")");
	};
	generators[NodeType.ChainExpression] = (node) => {
		const expression = childOf(Field.expression, node);
		printNode(expression);
	};
	/**
	 * @param {number} object a member's object, just printed
	 * @returns {boolean} whether it printed as a decimal integer, a `.` after which would read as its fraction: a name may print as a number too, folded or inlined in its place, and a comment kept after it ends it otherwise
	 */
	const endsInIntegerDigits = (object) =>
		(isNumber(object)
			? /** @type {number} */ (A.value(object)) >= 0
			: output.literalLast) &&
		/\d$/.test(output.last()) &&
		!/[xa-f.)]/i.test(output.last()) &&
		!/^0(?:o|[0-7]+$)/i.test(output.last());

	/**
	 * Whether a key written after a `.` may print in brackets, as the member
	 * printer spells it.
	 * @param {number} property a member's key, not computed
	 * @returns {boolean} true where it may
	 */
	const mayBracketDottedKey = (property) => {
		if (A.type(property) === NodeType.PrivateIdentifier) return false;
		const name = A.name(property);
		return printsComputed(name);
	};
	generators[NodeType.MemberExpression] = (node) => {
		const object = childOf(Field.object, node);
		const property = childOf(Field.property, node);
		const optional = A.flag(Flag.optional, node);
		printNode(object);
		if (A.flag(Flag.computed, node)) {
			if (optional) output.print("?.");
			output.print("[");
			printNode(property);
			output.print("]");
			return;
		}
		if (A.type(property) === NodeType.PrivateIdentifier) {
			if (optional) output.print("?");
			else if (endsInIntegerDigits(object)) output.print(".");
			output.print(".#");
			output.printName(A.name(property));
			return;
		}
		const name = A.name(property);
		if (optional) output.print("?.");
		if (printsComputed(name)) {
			output.print("[");
			output.printString(name);
			output.print("]");
			return;
		}
		if (!optional && endsInIntegerDigits(object)) output.print(".");
		if (!optional) output.print(".");
		output.printName(name);
	};

	generators[NodeType.TemplateLiteral] = (node) => {
		const isTagged = typeOf(parentAt(0)) === NodeType.TaggedTemplateExpression;
		const count = A.fieldCount(Field.quasis, node);
		const expressions = A.fieldCount(Field.expressions, node);
		// After the fold, which prints `${1}` as `"1"`, shorter than `""+1`.
		output.print("`");
		for (let i = 0; i < count; i++) {
			const { raw, cooked } = /** @type {{ raw: string, cooked: string }} */ (
				A.value(A.field(i, Field.quasis, node))
			);
			if (isTagged || (beautifies && !output.option("asciiOnly"))) {
				output.print(
					!isTagged && output.option("inlineScript")
						? inlineScriptSpelling(raw)
						: raw
				);
			} else if (rawLineBreaks && cooked.includes("\n")) {
				output.print(
					lineBreakTemplate(
						output,
						cooked,
						expressions === 0 && writesTabsRaw(cooked)
					).slice(1, -1)
				);
			} else {
				output.print(output.encodeTemplate(cooked, expressions === 0));
			}
			if (i < expressions) {
				output.print("${");
				printNode(itemOf(i, Field.expressions, node));
				output.print("}");
			}
		}
		output.print("`");
	};
	generators[NodeType.TaggedTemplateExpression] = (node) => {
		const tag = childOf(Field.tag, node);
		const wraps = parenthesizesTag(tag);
		if (wraps) output.print("(");
		printNode(tag);
		if (wraps) output.print(")");
		if (writesTypes) printTypes(A.field(0, Field.typeArguments, node));
		printNode(A.field(0, Field.quasi, node));
	};
	generators[NodeType.AwaitExpression] = (node) => {
		output.print("await");
		output.space();
		const argument = childOf(Field.argument, node);
		const type = typeOf(argument);
		const parens = !(
			isCallType(type) ||
			type === NodeType.ImportExpression ||
			type === NodeType.Identifier ||
			type === NodeType.MemberExpression ||
			isUnaryType(type) ||
			type === NodeType.Literal ||
			type === NodeType.TemplateLiteral ||
			type === NodeType.AwaitExpression ||
			type === NodeType.ObjectExpression ||
			type === NodeType.TSNonNullExpression
		);
		if (parens) output.print("(");
		printNode(argument);
		if (parens) output.print(")");
	};
	generators[NodeType.YieldExpression] = (node) => {
		output.print(A.flag(Flag.delegate, node) ? "yield*" : "yield");
		const argument = childOf(Field.argument, node);
		if (argument !== 0) {
			output.space();
			printNode(argument);
		}
	};
	generators[NodeType.FunctionExpression] = generators[
		NodeType.FunctionDeclaration
	] = (node) => {
		printLambda(node, false);
	};
	generators[NodeType.ArrowFunctionExpression] = (node) => {
		if (!isPrivateInRight(node, 0)) {
			printArrow(node);
			return;
		}
		output.print("(");
		printArrow(node);
		output.print(")");
	};
	generators[NodeType.ClassExpression] = printClass;
	generators[NodeType.ClassDeclaration] = printClass;

	/**
	 * What the JavaScript printers ask where the tree holds TypeScript's nodes.
	 * @typedef {object} TypeScriptPrinters
	 * @property {(node: number, parent: number, grandparent: number, type: number, level: number) => boolean} needsParens whether a node beside or inside TypeScript's own takes parentheses
	 * @property {(node: number) => void} printModifiers prints `declare`, `private` and every other modifier written before a declaration's or member's own keyword
	 * @property {(node: number) => void} printBindingType prints a binding's or field's `?` or `!` and its type
	 * @property {(node: number) => void} printSignature prints type parameters, parameters and the type returned
	 * @property {(node: number) => void} printClass prints a class
	 * @property {(node: number) => boolean} breaksParameters whether each parameter of a function takes a line
	 * @property {(node: number) => boolean} hugsParameters whether a function's parentheses sit against its one parameter
	 * @property {(node: number) => boolean} takesTrailingComma whether a comma may follow a function's last parameter
	 * @property {() => boolean} isTypeLiteral whether the number printed is a type, negated or not
	 * @property {(node: number) => boolean} isTypedArrow whether an arrow of one name takes parentheses for its types
	 */

	/**
	 * Adds the printers of TypeScript's own nodes, which no JavaScript print asks for.
	 * @returns {TypeScriptPrinters} what the JavaScript printers call
	 */
	const createTypePrinters = () => {
		// How tightly a type holds together, by `NodeType`; every other type is
		// one no operator reaches into.
		const LOOSEST = 1;
		const UNION = 2;
		const INTERSECTION = 3;
		const OPERATOR = 4;
		const POSTFIX = 5;
		const tightness = new Uint8Array(256).fill(POSTFIX);
		tightness[NodeType.TSConditionalType] = LOOSEST;
		tightness[NodeType.TSFunctionType] = LOOSEST;
		tightness[NodeType.TSConstructorType] = LOOSEST;
		tightness[NodeType.TSUnionType] = UNION;
		tightness[NodeType.TSIntersectionType] = INTERSECTION;
		tightness[NodeType.TSTypeOperator] = OPERATOR;
		tightness[NodeType.TSInferType] = OPERATOR;
		const isKeyword = new Uint8Array(256);

		/**
		 * @param {number} type a node's type
		 * @returns {boolean} whether it is an `as` or a `satisfies`
		 */
		const isCast = (type) =>
			type === NodeType.TSAsExpression ||
			type === NodeType.TSSatisfiesExpression;

		/**
		 * @param {number} node an expression
		 * @param {number} parent what holds it
		 * @returns {boolean} whether an assignment or a loop writes to it
		 */
		const isTarget = (node, parent) => {
			const type = typeOf(parent);
			return (
				(type === NodeType.AssignmentExpression ||
					type === NodeType.AssignmentPattern ||
					isForInType(type)) &&
				childOf(Field.left, parent) === node
			);
		};

		/**
		 * @param {number} type the type of a node
		 * @returns {boolean} whether its operator binds looser than a unary one
		 */
		const bindsLoosely = (type) =>
			type === NodeType.BinaryExpression ||
			type === NodeType.LogicalExpression ||
			type === NodeType.ConditionalExpression ||
			type === NodeType.AssignmentExpression ||
			type === NodeType.ArrowFunctionExpression ||
			type === NodeType.YieldExpression ||
			type === NodeType.SequenceExpression;

		/**
		 * @param {number} node an expression
		 * @param {number} parent what holds it
		 * @returns {boolean} whether the parent's text ends where the node's does
		 */
		const endsParent = (node, parent) => {
			switch (typeOf(parent)) {
				case NodeType.BinaryExpression:
				case NodeType.LogicalExpression:
				case NodeType.AssignmentExpression:
					return childOf(Field.right, parent) === node;
				case NodeType.ConditionalExpression:
					return childOf(Field.alternate, parent) === node;
				case NodeType.ArrowFunctionExpression:
				case NodeType.YieldExpression:
				case NodeType.SpreadElement:
					return true;
				default:
					return false;
			}
		};

		/**
		 * Whether the `<` of `a < b` could open type arguments a later `>` closes,
		 * as in `(a < b) > (c, d)` and `f(x || (a < b), c > (d, e))`.
		 * @param {number} comparison the comparison, or a sequence holding it
		 * @param {number} level where its parent is among the printed one's
		 * @returns {boolean} true where the two would read as a call, or a visitor's edit could make them
		 */
		const opensTypeArguments = (comparison, level) => {
			let node = comparison;
			let parent = parentAt(level);
			while (endsParent(node, parent)) {
				node = parent;
				parent = parentAt(++level);
			}
			const parentType = typeOf(parent);
			if (parentType === NodeType.BinaryExpression) {
				const operator = A.textOf(Part.operator, parent);
				return (
					operator === ">" ||
					operator === "&" ||
					operator === "|" ||
					// `a < b < c >> (d)` closes two lists at once.
					(operator === "<" &&
						(openingComparisons === null ||
							findNode(childOf(Field.right, parent), findGreater)))
				);
			}
			// Its options follow the source after a comma.
			if (parentType === NodeType.ImportExpression) {
				return (
					childOf(Field.source, parent) === node &&
					childOf(Field.options, parent) !== 0
				);
			}
			const field =
				parentType === NodeType.SequenceExpression
					? Field.expressions
					: parentType === NodeType.ArrayExpression
						? Field.elements
						: isCallType(parentType)
							? Field.arguments
							: 0;
			if (field === 0) return false;
			// A visitor may still put a `>` in an item that prints after this one.
			if (openingComparisons === null) return true;
			let opening = openingComparisons.get(parent);
			if (opening === undefined) {
				opening = findOpening(field, parent);
				openingComparisons.set(parent, opening);
			}
			if (opening.has(node)) return true;
			// A sequence in another prints as part of it.
			return (
				parentType === NodeType.SequenceExpression &&
				typeOf(parentAt(level + 1)) === NodeType.SequenceExpression &&
				opensTypeArguments(parent, level + 1)
			);
		};

		/**
		 * @param {number} field the `Field` holding a list of expressions
		 * @param {number} parent what holds it
		 * @returns {Set<number>} the items before the last one holding a `>`
		 */
		const findOpening = (field, parent) => {
			/** @type {Set<number>} */
			const opening = new Set();
			let last = A.fieldCount(field, parent) - 1;
			for (; last > 0; last--) {
				const item = itemOf(last, field, parent);
				if (item !== 0 && findNode(item, findGreater)) break;
			}
			for (let i = 0; i < last; i++) {
				opening.add(itemOf(i, field, parent));
			}
			return opening;
		};

		/**
		 * @param {number} node a node walked
		 * @returns {boolean | undefined} true for a `>`, or a shift that may close two lists
		 */
		const findGreater = (node) =>
			(typeOf(node) === NodeType.BinaryExpression &&
				/^>+$/.test(/** @type {string} */ (A.textOf(Part.operator, node)))) ||
			undefined;

		/**
		 * @param {number} cast an `as` or a `satisfies`
		 * @param {number} level where its parent is among the printed one's
		 * @returns {boolean} whether it starts its statement as a declaration would, as `type as T` does
		 */
		const opensDeclaration = (cast, level) => {
			const name = childOf(Field.expression, cast);
			if (
				typeOf(name) !== NodeType.Identifier ||
				!OPENS_DECLARATION.test(nameOf(name))
			) {
				return false;
			}
			let node = cast;
			let parent = parentAt(level);
			while (startsParent(parent, node)) {
				node = parent;
				parent = parentAt(++level);
			}
			const parentType = typeOf(parent);
			return (
				parentType === NodeType.ExpressionStatement ||
				(parentType === NodeType.ForStatement &&
					childOf(Field.init, parent) === node)
			);
		};

		/**
		 * @param {number} node an expression
		 * @param {number} parent what holds it
		 * @param {number} type its type
		 * @param {number} level where its parent is among the printed one's
		 * @returns {boolean} whether it takes parentheses for TypeScript's sake
		 */
		const expressionNeedsParens = (node, parent, type, level) => {
			const parentType = typeOf(parent);
			switch (parentType) {
				case NodeType.TSAsExpression:
				case NodeType.TSSatisfiesExpression:
					return (
						bindsLoosely(type) ||
						type === NodeType.AwaitExpression ||
						(isCast(type) && opensDeclaration(node, level))
					);
				case NodeType.TSTypeAssertion:
					return (
						bindsLoosely(type) ||
						isCast(type) ||
						type === NodeType.TSInstantiationExpression
					);
				case NodeType.TSNonNullExpression:
				case NodeType.TSInstantiationExpression:
					return (
						bindsLoosely(type) ||
						isCast(type) ||
						isUnaryType(type) ||
						type === NodeType.AwaitExpression ||
						(type === NodeType.ChainExpression &&
							parentType === NodeType.TSNonNullExpression) ||
						type === NodeType.TSTypeAssertion ||
						type === NodeType.TSInstantiationExpression
					);
				case NodeType.TSEnumMember:
				case NodeType.TSExportAssignment:
					return type === NodeType.SequenceExpression;
			}
			if (
				type === NodeType.BinaryExpression &&
				A.textOf(Part.operator, node) === "<"
			) {
				return opensTypeArguments(node, level);
			}
			if (isCast(type)) {
				return (
					opensDeclaration(node, level) ||
					isUnaryType(parentType) ||
					(isBinary(parent) &&
						parentType !== NodeType.AssignmentExpression &&
						parentType !== NodeType.AssignmentPattern) ||
					isPrivateIn(parent) ||
					isTarget(node, parent) ||
					isCalledOrAccessed(node, parent) ||
					(parentType === NodeType.ConditionalExpression &&
						(beautifies || childOf(Field.test, parent) === node)) ||
					(beautifies && parentType === NodeType.SpreadElement) ||
					(parentType === NodeType.TaggedTemplateExpression &&
						childOf(Field.tag, parent) === node)
				);
			}
			if (type === NodeType.TSTypeAssertion) {
				return (
					isTarget(node, parent) ||
					isCalledOrAccessed(node, parent) ||
					parentType === NodeType.UpdateExpression ||
					(parentType === NodeType.BinaryExpression &&
						A.textOf(Part.operator, parent) === "**" &&
						childOf(Field.left, parent) === node) ||
					(parentType === NodeType.TaggedTemplateExpression &&
						childOf(Field.tag, parent) === node)
				);
			}
			if (type === NodeType.TSInstantiationExpression) {
				return (
					isTarget(node, parent) ||
					isCalledOrAccessed(node, parent) ||
					parentType === NodeType.BinaryExpression ||
					isUnaryType(parentType) ||
					(parentType === NodeType.TaggedTemplateExpression &&
						childOf(Field.tag, parent) === node)
				);
			}
			return (
				type === NodeType.TSNonNullExpression &&
				memberNeedsParens(node, 0, parent)
			);
		};

		/**
		 * @param {number} node a type's name
		 * @param {string} name a name
		 * @returns {boolean} whether it is that one alone
		 */
		const isNamed = (node, name) =>
			typeOf(node) === NodeType.Identifier && A.name(node) === name;

		/**
		 * @param {number} node a type
		 * @param {number} parent what holds it
		 * @param {number} grandparent what holds that
		 * @param {number} type its type
		 * @returns {boolean} whether it takes parentheses where it is
		 */
		const typeNeedsParens = (node, parent, grandparent, type) => {
			const own = tightness[type];
			switch (typeOf(parent)) {
				case NodeType.TSUnionType:
					return (
						own <= UNION ||
						(beautifies && own === INTERSECTION) ||
						isConstrainedInfer(node, type)
					);
				case NodeType.TSIntersectionType:
					return own <= INTERSECTION || isConstrainedInfer(node, type);
				case NodeType.TSTypeOperator:
					return (
						own < OPERATOR ||
						(beautifies && type === NodeType.TSTypeOperator) ||
						isConstrainedInfer(node, type)
					);
				case NodeType.TSRestType:
					return beautifies && own < POSTFIX && type !== NodeType.TSInferType;
				case NodeType.TSOptionalType:
					return own < POSTFIX;
				case NodeType.TSArrayType:
					return own < POSTFIX || type === NodeType.TSTypeQuery;
				case NodeType.TSIndexedAccessType:
					return (
						childOf(Field.objectType, parent) === node &&
						(own < POSTFIX || type === NodeType.TSTypeQuery)
					);
				case NodeType.TSConditionalType:
					return childOf(Field.checkType, parent) === node
						? own === LOOSEST || isConstrainedInfer(node, type)
						: childOf(Field.extendsType, parent) === node &&
								readsQuestionMark(node);
				case NodeType.TSTypeAliasDeclaration:
					// Bare, a type of one's own named `intrinsic` would be the keyword.
					return (
						type === NodeType.TSTypeReference &&
						childOf(Field.typeArguments, node) === 0 &&
						isNamed(childOf(Field.typeName, node), "intrinsic")
					);
				case NodeType.TSTypeAnnotation:
					// `(): (() => void) => {}` reads easier than two arrows in a row.
					return (
						type === NodeType.TSFunctionType &&
						typeOf(grandparent) === NodeType.ArrowFunctionExpression &&
						childOf(Field.returnType, grandparent) === parent
					);
				default:
					return false;
			}
		};

		/**
		 * @param {number} node a type
		 * @param {number} type its type
		 * @returns {boolean} whether it is `infer T extends U`, whose constraint runs on
		 */
		const isConstrainedInfer = (node, type) =>
			type === NodeType.TSInferType &&
			childOf(Field.constraint, childOf(Field.typeParameter, node)) !== 0;

		/**
		 * @param {number} node what a conditional type tests against
		 * @returns {boolean} whether it ends in a condition or constraint of its own, which would take the `?` after it
		 */
		const readsQuestionMark = (node) => {
			const type = typeOf(node);
			return type === NodeType.TSFunctionType ||
				type === NodeType.TSConstructorType
				? returnsQuestionMark(annotated(childOf(Field.returnType, node)))
				: type === NodeType.TSConditionalType;
		};

		/**
		 * @param {number} node what a function type returns
		 * @returns {boolean} whether it ends as `readsQuestionMark` has it, or in a constrained `infer`
		 */
		const returnsQuestionMark = (node) =>
			readsQuestionMark(node) ||
			isConstrainedInfer(node, typeOf(node)) ||
			(typeOf(node) === NodeType.TSTypePredicate &&
				returnsQuestionMark(annotated(childOf(Field.typeAnnotation, node))));

		/**
		 * @param {number} node a type
		 * @returns {boolean} whether it prints in braces
		 */
		const isObjectType = (node) => {
			const type = typeOf(node);
			return type === NodeType.TSTypeLiteral || type === NodeType.TSMappedType;
		};

		/**
		 * @param {number} node a type
		 * @returns {boolean} whether it is one keyword or name
		 */
		const isPlainType = (node) =>
			isKeyword[typeOf(node)] === 1 ||
			(typeOf(node) === NodeType.TSTypeReference &&
				childOf(Field.typeArguments, node) === 0);

		/**
		 * @param {number} node a type
		 * @returns {boolean} whether it is one object type beside `null`, `undefined` or `void`, which its braces lay out
		 */
		const isObjectOrNothing = (node) => {
			if (typeOf(node) !== NodeType.TSUnionType) return false;
			const count = A.fieldCount(Field.types, node);
			let objects = 0;
			for (let i = 0; i < count; i++) {
				const member = A.field(i, Field.types, node);
				const type = typeOf(member);
				if (isObjectType(member)) {
					objects++;
				} else if (
					type !== NodeType.TSNullKeyword &&
					type !== NodeType.TSUndefinedKeyword &&
					type !== NodeType.TSVoidKeyword
				) {
					return false;
				}
			}
			return objects === 1;
		};

		/**
		 * @param {number} node a type, 0 for none
		 * @returns {number} it without the annotation around it
		 */
		const annotated = (node) =>
			typeOf(node) === NodeType.TSTypeAnnotation
				? childOf(Field.typeAnnotation, node)
				: node;

		/**
		 * @param {number} node a type
		 * @returns {boolean} whether each of its members takes a line where they do not fit one
		 */
		const listsMembers = (node) =>
			typeOf(node) === NodeType.TSUnionType &&
			A.fieldCount(Field.types, node) > 1 &&
			!isObjectOrNothing(node);

		/**
		 * @param {number} node a type
		 * @returns {boolean} whether it is a condition Prettier starts on a line of its own where it breaks
		 */
		const startsLine = (node) => {
			if (typeOf(node) !== NodeType.TSConditionalType) return false;
			const type = typeOf(childOf(Field.extendsType, node));
			return (
				type === NodeType.TSTypeReference || type === NodeType.TSFunctionType
			);
		};

		/**
		 * Prints a type after a `:` or `=`, on a line of its own where a union breaks.
		 * @param {number} node the type
		 * @returns {void}
		 */
		const printTypeAfter = (node) => {
			if (!listsMembers(annotated(node)) && !startsLine(node)) {
				output.space();
				printNode(node);
				return;
			}
			output.group(() => {
				output.indent(() => {
					output.line();
					printNode(node);
				});
			});
		};

		/**
		 * @param {number} node a type annotation, 0 for none
		 * @returns {void}
		 */
		const printAnnotation = (node) => {
			if (node === 0) return;
			output.print(":");
			printTypeAfter(node);
		};

		/**
		 * @param {string} word a keyword
		 * @returns {void}
		 */
		const printKeyword = (word) => {
			output.print(word);
			output.space();
		};

		/**
		 * A bracketed list, one item a line where they do not fit one.
		 * @param {string} open the bracket opening it
		 * @param {string} close the bracket closing it
		 * @param {number} node the node holding the list
		 * @param {number} field its field
		 * @param {boolean} hugs whether the brackets sit against the items however these break
		 * @param {string} trailing what follows the last item where the list breaks
		 * @returns {void}
		 */
		const printList = (open, close, node, field, hugs, trailing) => {
			const count = A.fieldCount(field, node);
			output.print(open);
			if (count === 0) {
				output.print(close);
				return;
			}
			/** @returns {void} */
			const printItems = () => {
				for (let i = 0; i < count; i++) {
					if (i !== 0) {
						output.print(",");
						output.line();
					}
					printNode(itemOf(i, field, node));
				}
			};
			if (hugs) {
				printItems();
				output.print(close);
				return;
			}
			output.group(() => {
				output.indent(() => {
					output.softline();
					printItems();
					if (trailing !== "") output.ifBreak(trailing);
				});
				output.softline();
			});
			output.print(close);
		};

		/**
		 * @param {number} node a node with parameters
		 * @returns {boolean} whether its one parameter is an object, whose braces lay it out
		 */
		const hugsParameters = (node) => {
			if (A.fieldCount(Field.params, node) !== 1) return false;
			const only = itemOf(0, Field.params, node);
			const type = typeOf(only);
			return (
				type === NodeType.ObjectPattern ||
				(type === NodeType.Identifier &&
					isObjectType(annotated(childOf(Field.typeAnnotation, only))))
			);
		};

		/**
		 * @param {number} node a node with parameters
		 * @returns {boolean} whether a comma may follow the last one, which a rest parameter takes none after
		 */
		const takesTrailingComma = (node) => {
			const count = A.fieldCount(Field.params, node);
			return (
				count !== 0 &&
				typeOf(itemOf(count - 1, Field.params, node)) !== NodeType.RestElement
			);
		};

		/**
		 * @param {number} node a node with parameters
		 * @returns {boolean} whether each takes a line, as fields a constructor declares do
		 */
		const breaksParameters = (node) => {
			const count = A.fieldCount(Field.params, node);
			if (count < 2) return false;
			for (let i = 0; i < count; i++) {
				if (
					typeOf(itemOf(i, Field.params, node)) === NodeType.TSParameterProperty
				) {
					return true;
				}
			}
			return false;
		};

		/**
		 * @param {number} node a node with parameters
		 * @returns {void}
		 */
		const printParameters = (node) => {
			// A JavaScript node's own layout breaks its parentheses.
			if (typeOf(current) <= NodeType.MetaProperty) {
				printArguments(node, Field.params);
				return;
			}
			printList(
				"(",
				")",
				node,
				Field.params,
				hugsParameters(node),
				takesTrailingComma(node) ? "," : ""
			);
		};

		/** @type {TypeScriptPrinters["printSignature"]} */
		const printSignature = (node) => {
			printTypes(A.field(0, Field.typeParameters, node));
			printParameters(node);
			printAnnotation(A.field(0, Field.returnType, node));
		};

		/** @type {TypeScriptPrinters["printModifiers"]} */
		const printModifiers = (node) => {
			const type = typeOf(node);
			if (A.flag(Flag.declare, node)) printKeyword("declare");
			const accessibility = A.textOf(Part.accessibility, node);
			if (accessibility !== null) printKeyword(accessibility);
			if (A.flag(Flag.static, node)) printKeyword("static");
			if (
				type === NodeType.TSAbstractMethodDefinition ||
				type === NodeType.TSAbstractPropertyDefinition ||
				A.flag(Flag.abstract, node)
			) {
				printKeyword("abstract");
			}
			if (A.flag(Flag.override, node)) printKeyword("override");
			if (A.flag(Flag.readonly, node)) printKeyword("readonly");
		};

		/** @type {TypeScriptPrinters["printBindingType"]} */
		const printBindingType = (node) => {
			const parent = parentAt(0);
			if (A.flag(Flag.optional, node)) output.print("?");
			if (
				A.flag(Flag.definite, node) ||
				(typeOf(parent) === NodeType.VariableDeclarator &&
					childOf(Field.id, parent) === node &&
					A.flag(Flag.definite, parent))
			) {
				output.print("!");
			}
			printAnnotation(A.field(0, Field.typeAnnotation, node));
		};

		/**
		 * @param {string} keyword `extends` or `implements`
		 * @param {number} node what lists them
		 * @param {number} field the interfaces
		 * @returns {void}
		 */
		const printHeritage = (keyword, node, field) => {
			const count = A.fieldCount(field, node);
			if (count === 0) return;
			output.line();
			output.print(keyword);
			output.group(() => {
				output.indent(() => {
					output.line();
					for (let i = 0; i < count; i++) {
						if (i !== 0) {
							output.print(",");
							output.line();
						}
						printNode(A.field(i, field, node));
					}
				});
			});
		};

		/** @type {TypeScriptPrinters["printClass"]} */
		const printTypedClass = (node) => {
			const id = A.field(0, Field.id, node);
			const superClass = childOf(Field.superClass, node);
			printModifiers(node);
			output.print("class");
			output.group(() => {
				if (id !== 0) {
					output.space();
					printNode(id);
				}
				printTypes(A.field(0, Field.typeParameters, node));
				output.indent(() => {
					if (superClass !== 0) {
						const type = typeOf(superClass);
						const parens =
							type !== NodeType.Identifier &&
							type !== NodeType.MemberExpression &&
							type !== NodeType.ClassExpression &&
							type !== NodeType.FunctionExpression &&
							type !== NodeType.CallExpression &&
							type !== NodeType.TSNonNullExpression;
						if (A.fieldCount(Field.implements, node) === 0) output.space();
						else output.line();
						output.print("extends");
						output.space();
						if (parens) output.print("(");
						printNode(superClass);
						if (parens) output.print(")");
						printTypes(A.field(0, Field.superTypeArguments, node));
					}
					printHeritage("implements", node, Field.implements);
				});
				// A broken head leaves the body's `{` a line of its own.
				if (
					A.fieldCount(Field.implements, node) !== 0 &&
					A.fieldCount(Field.body, childOf(Field.body, node)) !== 0
				) {
					output.line();
				} else {
					output.space();
				}
			});
			printClassBody(node);
		};

		/**
		 * The members of an object type or an interface, on lines of their own.
		 * @param {number} node what holds them
		 * @param {number} field the members
		 * @param {string} separator what stands between them
		 * @param {boolean} breaks whether each takes a line even where all fit one
		 * @returns {void}
		 */
		const printMembers = (node, field, separator, breaks) => {
			const count = A.fieldCount(field, node);
			if (count === 0) {
				output.print("{}");
				return;
			}
			output.print("{");
			/** @returns {void} */
			const printBoundary = () => {
				if (breaks && beautifies) output.print("\n");
				else output.line();
			};
			output.group(() => {
				output.indent(() => {
					printBoundary();
					for (let i = 0; i < count; i++) {
						const member = A.field(i, field, node);
						if (i !== 0) {
							output.print(separator);
							if (leavesBlankLine(A.field(i - 1, field, node), member)) {
								output.print("\n\n");
							} else {
								printBoundary();
							}
						}
						printNode(member);
					}
					if (breaks && beautifies) output.print(separator);
					else output.ifBreak(separator);
				});
				printBoundary();
			});
			output.print("}");
		};

		/**
		 * @param {number} before a member
		 * @param {number} after the one after it
		 * @returns {boolean} whether the source leaves a blank line between them, which a beautified print keeps
		 */
		const leavesBlankLine = (before, after) =>
			beautifies &&
			/\n[\t\v\f ]*\n/.test(
				A.source(A.end(before), A.start(after)).replace(
					/\r\n?|[\u2028\u2029]/g,
					"\n"
				)
			);

		/**
		 * @param {number} node an object type
		 * @param {number} first what its braces hold first
		 * @returns {boolean} whether the source starts a line after its `{`, as an object literal keeps its lines by
		 */
		const opensLine = (node, first) =>
			beautifies &&
			/[\n\r\u2028\u2029]/.test(A.source(A.start(node) + 1, A.start(first)));

		/**
		 * @param {number} node a member with a `key`
		 * @returns {void}
		 */
		const printMemberKey = (node) => {
			const key = childOf(Field.key, node);
			if (A.flag(Flag.computed, node)) {
				printComputedKey(key);
			} else if (
				A.type(key) === NodeType.Literal &&
				typeOf(node) === NodeType.TSMethodSignature &&
				A.value(key) === "new"
			) {
				// Bare, `"new"(): T` would be a construct signature.
				output.printString("new", quoteOf(key));
			} else {
				printPropertyName(keyName(key), keyQuoteOf(node), output);
			}
			if (A.flag(Flag.optional, node)) output.print("?");
		};

		/**
		 * A function or constructor type's parameters and what it returns.
		 * @param {number} node the type
		 * @returns {void}
		 */
		const printArrowType = (node) => {
			printTypes(A.field(0, Field.typeParameters, node));
			printParameters(node);
			output.space();
			output.print("=>");
			output.space();
			printNode(A.field(0, Field.returnType, node));
		};

		/**
		 * @param {string} operator `as` or `satisfies`
		 * @returns {(node: number) => void} its printer
		 */
		const printCast = (operator) => (node) => {
			printNode(childOf(Field.expression, node));
			// The operator would read as a regular expression's flags.
			if (output.literalLast) output.print(" ");
			else output.space();
			output.print(operator);
			output.space();
			printNode(A.field(0, Field.typeAnnotation, node));
		};

		/**
		 * An expression or name and the type arguments after it.
		 * @param {number} field the field holding it
		 * @returns {(node: number) => void} its printer
		 */
		const printApplied = (field) => (node) => {
			printNode(childOf(field, node));
			printTypes(A.field(0, Field.typeArguments, node));
		};

		/**
		 * @param {string} name a name ahead of the node's one type
		 * @param {string} after what follows the type
		 * @returns {(node: number) => void} its printer
		 */
		const printAround = (name, after) => (node) => {
			if (name !== "") output.print(name);
			printNode(A.field(0, Field.typeAnnotation, node));
			if (after !== "") output.print(after);
		};

		/**
		 * @param {string} word a keyword that is a type
		 * @returns {() => void} its printer
		 */
		const printWord = (word) => () => {
			output.print(word);
		};

		// A keyword type's node is named for its keyword.
		for (const name of Object.keys(NodeType)) {
			const keyword = /^TS(\w+)Keyword$/.exec(name);
			if (keyword === null) continue;
			const type = /** @type {Record<string, number>} */ (NodeType)[name];
			isKeyword[type] = 1;
			generators[type] = printWord(keyword[1].toLowerCase());
		}
		generators[NodeType.TSThisType] = printWord("this");

		generators[NodeType.TSDeclareFunction] = (node) => {
			printLambda(node, false);
		};
		generators[NodeType.TSAbstractMethodDefinition] = (node) => {
			printMethod(node, methodKeyword(node));
		};
		generators[NodeType.TSAbstractPropertyDefinition] =
			generators[NodeType.PropertyDefinition];
		generators[NodeType.TSParameterProperty] = (node) => {
			printModifiers(node);
			printNode(childOf(Field.parameter, node));
		};

		generators[NodeType.TSAsExpression] = printCast("as");
		generators[NodeType.TSSatisfiesExpression] = printCast("satisfies");
		generators[NodeType.TSTypeAssertion] = (node) => {
			output.print("<");
			const type = A.field(0, Field.typeAnnotation, node);
			// `<<` is one token, which only type arguments split.
			if ((heads[type] & 0xffff) === 60) output.print(" ");
			printNode(type);
			output.print(">");
			printNode(childOf(Field.expression, node));
		};
		generators[NodeType.TSNonNullExpression] = (node) => {
			printNode(childOf(Field.expression, node));
			output.print("!");
		};
		generators[NodeType.TSInstantiationExpression] = printApplied(
			Field.expression
		);
		generators[NodeType.TSClassImplements] = printApplied(Field.expression);
		generators[NodeType.TSInterfaceHeritage] = printApplied(Field.expression);
		generators[NodeType.TSTypeReference] = printApplied(Field.typeName);
		generators[NodeType.TSTypeQuery] = (node) => {
			printKeyword("typeof");
			printApplied(Field.exprName)(node);
		};

		generators[NodeType.TSTypeParameterInstantiation] = (node) => {
			const first = A.field(0, Field.params, node);
			const hugs =
				A.fieldCount(Field.params, node) === 1 &&
				(isPlainType(first) || isObjectType(first) || isObjectOrNothing(first));
			const holder = typeOf(parentAt(0));
			// These read `<<` as one token, which other type arguments split.
			if (
				(heads[first] & 0xffff) === 60 &&
				(holder === NodeType.TSTypeQuery ||
					holder === NodeType.TSClassImplements ||
					holder === NodeType.TSInterfaceHeritage)
			) {
				printList("< ", ">", node, Field.params, hugs, "");
				return;
			}
			// A trailing comma is a type parameter's alone.
			printList("<", ">", node, Field.params, hugs, "");
		};
		generators[NodeType.TSTypeParameterDeclaration] = (node) => {
			const only = A.field(0, Field.params, node);
			// `<T>(x) => x` would open an element.
			const readsAsElement =
				writesElements &&
				typeOf(parentAt(0)) === NodeType.ArrowFunctionExpression &&
				A.fieldCount(Field.params, node) === 1 &&
				A.field(0, Field.constraint, only) === 0 &&
				(beautifies || A.field(0, Field.default, only) === 0);
			if (readsAsElement) {
				printList("<", ",>", node, Field.params, false, "");
				return;
			}
			printList("<", ">", node, Field.params, false, ",");
		};
		generators[NodeType.TSTypeParameter] = (node) => {
			if (A.flag(Flag.const, node)) printKeyword("const");
			if (A.flag(Flag.in, node)) printKeyword("in");
			if (A.flag(Flag.out, node)) printKeyword("out");
			printNode(A.field(0, Field.name, node));
			const constraint = A.field(0, Field.constraint, node);
			if (constraint !== 0) {
				output.space();
				output.print("extends");
				output.space();
				printNode(constraint);
			}
			const value = A.field(0, Field.default, node);
			if (value !== 0) {
				output.space();
				output.print("=");
				output.space();
				printNode(value);
			}
		};

		generators[NodeType.TSTypeAnnotation] = printAround("", "");
		generators[NodeType.TSOptionalType] = printAround("", "?");
		generators[NodeType.TSRestType] = printAround("...", "");
		generators[NodeType.TSArrayType] = (node) => {
			printNode(A.field(0, Field.elementType, node));
			output.print("[]");
		};
		generators[NodeType.TSIndexedAccessType] = (node) => {
			printNode(A.field(0, Field.objectType, node));
			output.print("[");
			printNode(A.field(0, Field.indexType, node));
			output.print("]");
		};
		generators[NodeType.TSTupleType] = (node) => {
			printList("[", "]", node, Field.elementTypes, false, ",");
		};
		generators[NodeType.TSNamedTupleMember] = (node) => {
			printNode(A.field(0, Field.label, node));
			if (A.flag(Flag.optional, node)) output.print("?");
			output.colon();
			printNode(A.field(0, Field.elementType, node));
		};
		generators[NodeType.TSTypeOperator] = (node) => {
			printKeyword(/** @type {string} */ (A.textOf(Part.operator, node)));
			printNode(A.field(0, Field.typeAnnotation, node));
		};
		generators[NodeType.TSInferType] = (node) => {
			printKeyword("infer");
			printNode(A.field(0, Field.typeParameter, node));
		};
		generators[NodeType.TSLiteralType] = (node) => {
			printNode(A.field(0, Field.literal, node));
		};
		generators[NodeType.TSQualifiedName] = (node) => {
			printNode(A.field(0, Field.left, node));
			output.print(".");
			printNode(A.field(0, Field.right, node));
		};
		generators[NodeType.TSTypePredicate] = (node) => {
			if (A.flag(Flag.asserts, node)) printKeyword("asserts");
			printNode(A.field(0, Field.parameterName, node));
			const type = A.field(0, Field.typeAnnotation, node);
			if (type === 0) return;
			output.space();
			output.print("is");
			output.space();
			printNode(type);
		};
		generators[NodeType.TSImportType] = (node) => {
			output.print("import(");
			printNode(A.field(0, Field.source, node));
			const options = A.field(0, Field.options, node);
			if (options !== 0) {
				output.comma();
				printNode(options);
			}
			output.print(")");
			const qualifier = A.field(0, Field.qualifier, node);
			if (qualifier !== 0) {
				output.print(".");
				printNode(qualifier);
			}
			printTypes(A.field(0, Field.typeArguments, node));
		};
		generators[NodeType.TSTemplateLiteralType] = (node) => {
			const count = A.fieldCount(Field.quasis, node);
			const types = A.fieldCount(Field.types, node);
			output.print("`");
			for (let i = 0; i < count; i++) {
				const { raw } = /** @type {{ raw: string }} */ (
					A.value(A.field(i, Field.quasis, node))
				);
				output.print(raw);
				if (i < types) {
					output.print("${");
					printNode(A.field(i, Field.types, node));
					output.print("}");
				}
			}
			output.print("`");
		};
		generators[NodeType.TSFunctionType] = printArrowType;
		generators[NodeType.TSConstructorType] = (node) => {
			if (A.flag(Flag.abstract, node)) printKeyword("abstract");
			printKeyword("new");
			printArrowType(node);
		};

		/**
		 * @param {number} node a member of a union or an intersection
		 * @param {boolean} indents whether its own lines go one level further in
		 * @returns {void}
		 */
		const printMember = (node, indents) => {
			if (indents) output.indent(() => printNode(node));
			else printNode(node);
		};

		/**
		 * @param {number} node a type that takes a line of its own where its group breaks
		 * @returns {void}
		 */
		const printOnLine = (node) => {
			output.indent(() => {
				output.line();
				printNode(node);
			});
		};

		generators[NodeType.TSUnionType] = (node) => {
			const count = A.fieldCount(Field.types, node);
			// A union of one is written with its `|`, which tells it from its member.
			if (count === 1) {
				output.print("|");
				output.space();
				printNode(A.field(0, Field.types, node));
				return;
			}
			const lists = listsMembers(node);
			/** @returns {void} */
			const printTypesOf = () => {
				if (lists) output.ifBreak("| ");
				for (let i = 0; i < count; i++) {
					if (i !== 0) {
						if (lists) output.line();
						else output.space();
						output.print("|");
						output.space();
					}
					printMember(A.field(i, Field.types, node), lists);
				}
			};
			if (currentParens) {
				output.group(() => {
					output.indent(() => {
						output.softline();
						printTypesOf();
					});
					output.softline();
				});
				return;
			}
			const holder = typeOf(parentAt(0));
			const annotates = typeOf(parentAt(1));
			// `printTypeAfter` breaks it with what holds it.
			if (
				(holder === NodeType.TSTypeAnnotation &&
					annotates !== NodeType.TSFunctionType &&
					annotates !== NodeType.TSConstructorType &&
					annotates !== NodeType.TSTypePredicate) ||
				holder === NodeType.TSTypeAliasDeclaration ||
				(holder === NodeType.TSMappedType &&
					childOf(Field.typeAnnotation, parentAt(0)) === node)
			) {
				printTypesOf();
				return;
			}
			output.group(printTypesOf);
		};
		generators[NodeType.TSIntersectionType] = (node) => {
			const count = A.fieldCount(Field.types, node);
			if (count === 1) {
				output.print("&");
				output.space();
				printNode(A.field(0, Field.types, node));
				return;
			}
			output.group(() => {
				let indents = false;
				printNode(A.field(0, Field.types, node));
				for (let i = 1; i < count; i++) {
					const member = A.field(i, Field.types, node);
					const isObject = isObjectType(member);
					const followsObject = isObjectType(A.field(i - 1, Field.types, node));
					output.space();
					output.print("&");
					if (isObject || followsObject) {
						if (isObject !== followsObject && i > 1) indents = true;
						output.space();
						printMember(member, indents);
					} else {
						printOnLine(member);
					}
				}
			});
		};
		generators[NodeType.TSConditionalType] = (node) => {
			const parent = parentAt(0);
			/** @returns {void} */
			const printBranches = () => {
				output.line();
				output.print("?");
				output.space();
				output.indent(() => printNode(A.field(0, Field.trueType, node)));
				output.line();
				output.print(":");
				output.space();
				printNode(A.field(0, Field.falseType, node));
			};
			/** @returns {void} */
			const printWhole = () => {
				printNode(A.field(0, Field.checkType, node));
				output.space();
				output.print("extends");
				output.space();
				printNode(A.field(0, Field.extendsType, node));
				output.indent(printBranches);
			};
			// One in another's last branch breaks with it.
			if (
				!currentParens &&
				typeOf(parent) === NodeType.TSConditionalType &&
				childOf(Field.falseType, parent) === node
			) {
				printWhole();
			} else {
				output.group(printWhole);
			}
		};
		generators[NodeType.TSMappedType] = (node) => {
			const key = A.field(0, Field.key, node);
			const constraint = A.field(0, Field.constraint, node);
			const nameType = A.field(0, Field.nameType, node);
			const type = A.field(0, Field.typeAnnotation, node);
			// `true` where written alone, else the sign before it
			const readonly = A.textOf(Part.readonly, node);
			const optional = A.textOf(Part.optional, node);
			const breaks = opensLine(node, key);
			/** @returns {void} */
			const printBoundary = () => {
				if (breaks) output.print("\n");
				else output.line();
			};
			output.print("{");
			output.group(() => {
				output.indent(() => {
					printBoundary();
					if (readonly !== null) {
						if (typeof readonly === "string") output.print(readonly);
						printKeyword("readonly");
					}
					output.print("[");
					printNode(key);
					output.space();
					output.print("in");
					output.space();
					printNode(constraint);
					if (nameType !== 0) {
						output.space();
						output.print("as");
						output.space();
						printNode(nameType);
					}
					output.print("]");
					if (optional !== null) {
						if (typeof optional === "string") output.print(optional);
						output.print("?");
					}
					printAnnotation(type);
					output.ifBreak(";");
				});
				printBoundary();
			});
			output.print("}");
		};

		generators[NodeType.TSTypeLiteral] = (node) => {
			const first = A.field(0, Field.members, node);
			printMembers(
				node,
				Field.members,
				";",
				first !== 0 && opensLine(node, first)
			);
		};
		generators[NodeType.TSInterfaceBody] = (node) => {
			printMembers(node, Field.body, ";", true);
		};
		generators[NodeType.TSEnumBody] = (node) => {
			printMembers(node, Field.members, ",", true);
		};
		generators[NodeType.TSPropertySignature] = (node) => {
			printModifiers(node);
			printMemberKey(node);
			printAnnotation(A.field(0, Field.typeAnnotation, node));
		};
		generators[NodeType.TSMethodSignature] = (node) => {
			const kind = /** @type {string} */ (A.textOf(Part.kind, node));
			printModifiers(node);
			if (kind !== "method") printKeyword(kind);
			printMemberKey(node);
			printSignature(node);
		};
		generators[NodeType.TSCallSignatureDeclaration] = printSignature;
		generators[NodeType.TSConstructSignatureDeclaration] = (node) => {
			printKeyword("new");
			printSignature(node);
		};
		generators[NodeType.TSIndexSignature] = (node) => {
			printModifiers(node);
			printList("[", "]", node, Field.parameters, true, "");
			printAnnotation(A.field(0, Field.typeAnnotation, node));
			// A class's stands among members that owe one.
			if (typeOf(parentAt(0)) !== NodeType.TSTypeLiteral) {
				output.semicolon();
			}
		};
		generators[NodeType.TSEnumMember] = (node) => {
			const id = childOf(Field.id, node);
			if (A.flag(Flag.computed, node)) {
				printComputedKey(id);
			} else {
				printPropertyName(
					keyName(id),
					A.type(id) === NodeType.Literal ? quoteOf(id) : "",
					output
				);
			}
			const initializer = childOf(Field.initializer, node);
			if (initializer === 0) return;
			output.space();
			output.print("=");
			output.space();
			printNode(initializer);
		};

		generators[NodeType.TSTypeAliasDeclaration] = (node) => {
			printModifiers(node);
			printKeyword("type");
			printNode(A.field(0, Field.id, node));
			printTypes(A.field(0, Field.typeParameters, node));
			output.space();
			output.print("=");
			printTypeAfter(A.field(0, Field.typeAnnotation, node));
			output.semicolon();
		};
		generators[NodeType.TSInterfaceDeclaration] = (node) => {
			printModifiers(node);
			output.print("interface");
			output.space();
			output.group(() => {
				printNode(A.field(0, Field.id, node));
				printTypes(A.field(0, Field.typeParameters, node));
				output.indent(() => {
					printHeritage("extends", node, Field.extends);
				});
			});
			output.space();
			printNode(A.field(0, Field.body, node));
		};
		generators[NodeType.TSEnumDeclaration] = (node) => {
			printModifiers(node);
			if (A.flag(Flag.const, node)) printKeyword("const");
			printKeyword("enum");
			printNode(A.field(0, Field.id, node));
			output.space();
			printNode(A.field(0, Field.body, node));
		};
		generators[NodeType.TSModuleDeclaration] = (node) => {
			const kind = /** @type {string} */ (A.textOf(Part.kind, node));
			const body = A.field(0, Field.body, node);
			printModifiers(node);
			output.print(kind);
			if (kind !== "global") {
				output.space();
				printNode(A.field(0, Field.id, node));
			}
			if (body === 0) {
				output.semicolon();
				return;
			}
			output.space();
			printNode(body);
		};
		generators[NodeType.TSModuleBlock] = (node) => {
			if (A.fieldCount(Field.body, node) === 0) {
				output.print("{}");
				return;
			}
			output.print("{");
			output.indent(() => displayBody(node));
			if (beautifies) output.print("\n");
			output.print("}");
		};
		generators[NodeType.TSExportAssignment] = (node) => {
			output.print("export");
			output.space();
			output.print("=");
			output.space();
			printNode(childOf(Field.expression, node));
			output.semicolon();
		};
		generators[NodeType.TSNamespaceExportDeclaration] = (node) => {
			output.print("export as namespace");
			output.space();
			printNode(A.field(0, Field.id, node));
			output.semicolon();
		};
		generators[NodeType.TSImportEqualsDeclaration] = (node) => {
			printKeyword("import");
			if (A.textOf(Part.importKind, node) === "type") printTypeKeyword();
			printNode(A.field(0, Field.id, node));
			output.space();
			output.print("=");
			output.space();
			printNode(A.field(0, Field.moduleReference, node));
			output.semicolon();
		};
		generators[NodeType.TSExternalModuleReference] = (node) => {
			output.print("require(");
			printNode(childOf(Field.expression, node));
			output.print(")");
		};

		return {
			needsParens: (node, parent, grandparent, type, level) =>
				(type > NodeType.MetaProperty &&
					typeNeedsParens(node, parent, grandparent, type)) ||
				expressionNeedsParens(node, parent, type, level),
			printModifiers,
			printBindingType,
			printSignature,
			printClass: printTypedClass,
			breaksParameters,
			hugsParameters,
			takesTrailingComma,
			isTypeLiteral: () => {
				const parent = typeOf(parentAt(0));
				return (
					parent === NodeType.TSLiteralType ||
					(parent === NodeType.UnaryExpression &&
						typeOf(parentAt(1)) === NodeType.TSLiteralType)
				);
			},
			isTypedArrow: (node) =>
				// `a?b?(c,d):e=>f:g` would type what `(c,d)` returns.
				typeOf(parentAt(0)) === NodeType.ConditionalExpression ||
				childOf(Field.typeParameters, node) !== 0 ||
				childOf(Field.returnType, node) !== 0 ||
				childOf(Field.typeAnnotation, itemOf(0, Field.params, node)) !== 0 ||
				A.flag(Flag.optional, itemOf(0, Field.params, node))
		};
	};

	/**
	 * What the JavaScript printers ask where the source was read with JSX.
	 * @typedef {object} ElementPrinters
	 * @property {(node: number) => boolean} laysOut whether an expression's own lines hold an element, so none is broken before it
	 * @property {(node: number) => boolean} returnsElement whether an argument is an arrow whose body is an element
	 * @property {(node: number) => boolean} isAttributeValue whether a node is the braces of an attribute's value
	 * @property {(node: number) => boolean} printAttributeString prints a string that is an attribute's value, false for any other
	 * @property {(node: number) => boolean} printConditional prints a conditional choosing elements where it beautifies, false for any other
	 * @property {(node: number) => boolean} printLogical prints a logical operation ending in an element where it beautifies, false for any other
	 */

	/**
	 * Adds the printers of JSX's nodes, which no print of a source read without JSX asks for.
	 * @returns {ElementPrinters} what the JavaScript printers call
	 */
	const createElementPrinters = () => {
		// The one whitespace a line of text breaks at, and a line's edges drop.
		const WHITESPACE = /([ \t\r\n]+)/;
		const LINE_BREAK = /[\r\n]/;
		const BLANK_LINE = /(?:\r\n?|\n)[ \t]*[\r\n]/;
		// WHY: compilers disagree on whether any other whitespace, or a spelled-out
		// one, is dropped at a line's edge, so text holding one there keeps its lines.
		const EXOTIC_AT_EDGE = (() => {
			const exotic =
				"(?:[^\\S \\t\\r\\n]|\\u0085|\\u200B|&#(?:0*(?:9|10|13|32)|[xX]0*(?:9|[aAdD]|20));)";
			return new RegExp(
				`(?:^|[ \\t\\r\\n])${exotic}|${exotic}(?:[ \\t\\r\\n]|$)`
			);
		})();
		const SPELLED_SPACE = '{" "}';

		/**
		 * @param {number} type a node's type
		 * @returns {boolean} whether it is an element or a fragment
		 */
		const isElementType = (type) =>
			type === NodeType.JSXElement || type === NodeType.JSXFragment;

		/**
		 * @param {number} node an element's child
		 * @returns {string | undefined} its text as written, a space for `{" "}`, undefined for no text
		 */
		const childText = (node) => {
			const type = typeOf(node);
			if (type === NodeType.JSXText) {
				return /** @type {string} */ (A.textOf(Part.raw, node));
			}
			if (type !== NodeType.JSXExpressionContainer) return undefined;
			const expression = childOf(Field.expression, node);
			return typeOf(expression) === NodeType.Literal &&
				A.value(expression) === " "
				? " "
				: undefined;
		};

		/**
		 * @param {string | undefined} text a child's text
		 * @returns {boolean} whether it shows, as whitespace with a line break in it does not
		 */
		const isShown = (text) =>
			text !== undefined && (/[^ \t\r\n]/.test(text) || !LINE_BREAK.test(text));

		/**
		 * Text without the whitespace JSX drops: a line break and the spaces beside it are one space, and nothing at either end.
		 * @param {string} text the text as written
		 * @returns {string} the same text on one line
		 */
		const joinLines = (text) => {
			if (!LINE_BREAK.test(text) || EXOTIC_AT_EDGE.test(text)) return text;
			const runs = text.split(WHITESPACE);
			const last = runs.length - 2;
			for (let i = 1; i <= last; i += 2) {
				if (!LINE_BREAK.test(runs[i])) continue;
				runs[i] =
					(i === 1 && runs[0] === "") || (i === last && runs[last + 1] === "")
						? ""
						: " ";
			}
			return runs.join("");
		};

		/**
		 * @typedef {object} TextWords
		 * @property {string} before the whitespace before the first word
		 * @property {string[]} words the words, one holding whitespace that no line may break at
		 * @property {string} after the whitespace after the last word
		 */

		/**
		 * @param {string} run whitespace at a text's edge
		 * @returns {boolean} whether a line may break there: a space can be spelled out, a line break shows nothing
		 */
		const mayBreakAt = (run) =>
			run === "" || run === " " || LINE_BREAK.test(run);

		/**
		 * @param {string} text a child's text
		 * @returns {TextWords | undefined} its words, undefined where a line break would change what shows
		 */
		const wordsOf = (text) => {
			if (EXOTIC_AT_EDGE.test(text)) return undefined;
			const runs = text.split(WHITESPACE);
			const last = runs.length - 1;
			const before = last > 0 && runs[0] === "" ? runs[1] : "";
			const after = last > 0 && runs[last] === "" ? runs[last - 1] : "";
			if (!mayBreakAt(before) || !mayBreakAt(after)) return undefined;
			/** @type {string[]} */
			const words = [];
			for (let i = 0; i <= last; i += 2) {
				if (runs[i] === "") continue;
				const run = i === 0 ? "" : runs[i - 1];
				if (words.length === 0 || mayBreakAt(run)) words.push(runs[i]);
				else words[words.length - 1] += run + runs[i];
			}
			return { before, words, after };
		};

		/**
		 * @param {number} node an element's child, 0 for none
		 * @returns {boolean} whether it is an element with no closing tag
		 */
		const closesItself = (node) =>
			typeOf(node) === NodeType.JSXElement &&
			A.field(0, Field.closingElement, node) === 0;

		/**
		 * What stands between an element's children: one content more than there are separators.
		 * @typedef {{ contents: Doc[][], separators: Doc[] }} ElementLines
		 */

		/**
		 * @param {number[]} children an element's children
		 * @param {(string | undefined)[]} texts the text of each, undefined for no text
		 * @param {Doc[]} documents the document of each
		 * @param {Doc} space the separator that is a space, spelled out where its line breaks
		 * @returns {ElementLines | undefined} what they print, undefined where a line break would change what shows
		 */
		const linesOf = (children, texts, documents, space) => {
			const { hardline, label, line, softline } = getDocumentTools();
			/** @type {Doc[][]} */
			const contents = [[]];
			/** @type {Doc[]} */
			const separators = [];
			/**
			 * @param {Doc} separator what the next content is parted by
			 * @returns {void}
			 */
			const separate = (separator) => {
				separators.push(separator);
				contents.push([]);
			};
			/**
			 * @param {string} run the whitespace between a word and a child, "" for none
			 * @param {string} word the word
			 * @param {boolean} besideTag whether a tag closing itself is on either side
			 * @returns {Doc} the separator there: a lone character stays beside what it follows
			 */
			const separatorOf = (run, word, besideTag) => {
				if (run === " ") return space;
				if (word.length !== 1) {
					return run !== "" || besideTag ? hardline : softline;
				}
				return run !== "" && besideTag ? hardline : softline;
			};
			for (let i = 0; i < children.length; i++) {
				const child = children[i];
				const text = texts[i];
				const next = i + 1 < children.length ? children[i + 1] : 0;
				if (text === undefined) {
					contents[contents.length - 1].push(documents[i]);
					const nextText = texts[i + 1];
					if (nextText === undefined || !isShown(nextText)) {
						separate(hardline);
						continue;
					}
					const following = wordsOf(nextText);
					if (following === undefined) return undefined;
					separate(
						separatorOf("", following.words[0] || "", closesItself(child))
					);
					continue;
				}
				if (!isShown(text)) {
					// One blank line stays.
					if (BLANK_LINE.test(text)) separate(hardline);
					continue;
				}
				const read = wordsOf(text);
				if (read === undefined) return undefined;
				const { before, words, after } = read;
				if (words.length === 0) {
					separate(space);
					continue;
				}
				if (before !== "") {
					separate(
						separatorOf(before, words[0], after !== " " && closesItself(next))
					);
				}
				for (let j = 0; j < words.length; j++) {
					if (j !== 0) separate(line);
					contents[contents.length - 1].push(
						j === 0 ? label(child, words[j]) : words[j]
					);
				}
				separate(
					separatorOf(after, words[words.length - 1], closesItself(next))
				);
			}

			const hasText = texts.some(isShown);
			// Where nothing stands between two separators, one of them goes.
			for (let i = separators.length - 2; i >= 0; i--) {
				if (contents[i + 1].length !== 0) continue;
				let dropped = i;
				if (separators[i] === space) {
					// Two spaces in a row are no one space.
					if (separators[i + 1] === space) return undefined;
					dropped = i + 1;
				} else if (
					!hasText &&
					separators[i] === hardline &&
					separators[i + 1] === hardline
				) {
					continue;
				}
				separators.splice(dropped, 1);
				contents.splice(i + 1, 1);
			}
			while (
				separators.length !== 0 &&
				contents[contents.length - 1].length === 0 &&
				separators[separators.length - 1] !== space
			) {
				separators.pop();
				contents.pop();
			}
			while (
				separators.length !== 0 &&
				contents[0].length === 0 &&
				separators[0] !== space
			) {
				separators.shift();
				contents.shift();
			}
			return { contents, separators };
		};

		/**
		 * An element's tags and children as Prettier lays them out: text fills each line, any other
		 * child takes one, and a space a line's edge would drop is spelled out.
		 * @param {number} node an element or fragment
		 * @param {Doc[]} documents the documents of its opening tag, children and closing tag
		 * @returns {Doc} its document
		 */
		const layOutElement = (node, documents) => {
			const { fill, group, hardline, ifBreak, indent, softline } =
				getDocumentTools();
			const count = A.fieldCount(Field.children, node);
			/** @type {number[]} */
			const children = [];
			for (let i = 0; i < count; i++) {
				children.push(A.field(i, Field.children, node));
			}
			const texts = children.map(childText);
			const opening = documents[0];
			const closing = documents[count + 1];
			if (count === 0) return [opening, closing];
			if (count === 1) {
				if (texts[0] !== undefined && !isShown(texts[0])) {
					return [opening, closing];
				}
				const held = typeOf(childOf(Field.expression, children[0]));
				if (
					held === NodeType.TemplateLiteral ||
					held === NodeType.TaggedTemplateExpression
				) {
					return documents;
				}
			}

			const space = ifBreak([SPELLED_SPACE, softline], " ");
			const lines = linesOf(children, texts, documents.slice(1, -1), space);
			if (lines === undefined) return documents;
			const { contents, separators } = lines;
			/** @type {Doc[]} */
			const flat = [contents[0]];
			/** @type {Doc[]} */
			const broken = [contents[0]];
			for (let i = 0; i < separators.length; i++) {
				const separator = separators[i];
				const content = contents[i + 1];
				flat.push(separator, content);
				if (separator !== space) {
					broken.push(separator, content);
				} else if (i === separators.length - 1 && content.length === 0) {
					broken[broken.length - 1] = [contents[i], SPELLED_SPACE];
				} else if (i === 0 && contents[0].length === 0) {
					broken.push([SPELLED_SPACE, hardline], content);
				} else {
					broken.push(separator, content);
				}
			}
			const onLines = group([
				opening,
				indent([hardline, texts.some(isShown) ? fill(broken) : [broken]]),
				hardline,
				closing
			]);
			const breaks =
				children.some((child) => isElementType(typeOf(child))) ||
				children.filter(
					(child, i) =>
						typeOf(child) === NodeType.JSXExpressionContainer &&
						texts[i] === undefined
				).length > 1 ||
				A.fieldCount(Field.attributes, A.field(0, Field.openingElement, node)) >
					1;
			return breaks
				? onLines
				: group(ifBreak(onLines, [opening, flat, closing]));
		};

		/**
		 * @param {number} node an element, its parent the printed one's
		 * @returns {boolean} whether it is what a call's arrow returns inside braces, which has a line of its own
		 */
		const isReturnedInBraces = (node) => {
			const arrow = parentAt(0);
			const call = parentAt(1);
			const holder = parentAt(2);
			return (
				typeOf(arrow) === NodeType.ArrowFunctionExpression &&
				isCallType(typeOf(call)) &&
				childOf(Field.callee, call) !== arrow &&
				typeOf(
					typeOf(holder) === NodeType.ChainExpression ? parentAt(3) : holder
				) === NodeType.JSXExpressionContainer
			);
		};

		/**
		 * Prints an element or fragment, in parentheses where it takes lines of its own.
		 * @param {number} node the element or fragment
		 * @param {number} opening its opening tag
		 * @param {number} closing its closing tag, 0 for none
		 * @returns {void}
		 */
		const printElement = (node, opening, closing) => {
			const count = A.fieldCount(Field.children, node);
			/** @returns {void} */
			const printParts = () => {
				printNode(opening);
				for (let i = 0; i < count; i++) {
					printNode(A.field(i, Field.children, node));
				}
				if (closing !== 0) printNode(closing);
			};
			if (!beautifies) {
				printParts();
				return;
			}
			/** @returns {void} */
			const printLines = () => {
				output.arrange(
					(documents) =>
						closing === 0 ? documents : layOutElement(node, documents),
					printParts
				);
			};
			if (holdsBare[typeOf(parentAt(0))] === 1) {
				printLines();
				return;
			}
			output.group(() => {
				if (isReturnedInBraces(node)) output.breakParent();
				printWrapped(printLines, currentParens);
			});
		};

		/**
		 * Prints an expression a level in, in parentheses where its group breaks.
		 * @param {() => void} print what prints it
		 * @param {boolean=} parenthesized whether it has its own already
		 * @returns {void}
		 */
		const printWrapped = (print, parenthesized) => {
			if (!parenthesized) output.ifBreak("(");
			output.indent(() => {
				output.softline();
				print();
			});
			output.softline();
			if (!parenthesized) output.ifBreak(")");
		};

		/**
		 * @param {number} node an expression
		 * @param {number} parent what holds it
		 * @returns {boolean} whether it is a branch of a conditional
		 */
		const isBranch = (node, parent) =>
			typeOf(parent) === NodeType.ConditionalExpression &&
			childOf(Field.test, parent) !== node;

		/**
		 * @param {number} node a conditional
		 * @returns {boolean} whether it or a conditional in it chooses an element
		 */
		const choosesElement = (node) => {
			for (const field of [Field.test, Field.consequent, Field.alternate]) {
				const child = childOf(field, node);
				const type = typeOf(child);
				if (
					isElementType(type) ||
					(type === NodeType.ConditionalExpression && choosesElement(child))
				) {
					return true;
				}
			}
			return false;
		};

		/**
		 * @param {number} node a branch of a conditional
		 * @returns {boolean} whether it is `null` or `undefined`, which takes no line of its own
		 */
		const isNothing = (node) =>
			(typeOf(node) === NodeType.Literal &&
				A.textOf(Part.raw, node) === "null") ||
			(typeOf(node) === NodeType.Identifier && A.name(node) === "undefined");

		/**
		 * @param {number} node an expression
		 * @returns {boolean} whether it is a logical operation ending in an element
		 */
		const endsInElement = (node) =>
			typeOf(node) === NodeType.LogicalExpression &&
			isElementType(typeOf(childOf(Field.right, node)));

		/**
		 * @param {number} node what a pair of braces holds
		 * @param {number} holder what holds the braces
		 * @returns {boolean} whether its own brackets stand against the braces
		 */
		const hugsBraces = (node, holder) => {
			switch (typeOf(node)) {
				case NodeType.JSXEmptyExpression:
				case NodeType.ArrayExpression:
				case NodeType.ObjectExpression:
				case NodeType.ArrowFunctionExpression:
				case NodeType.FunctionExpression:
				case NodeType.CallExpression:
				case NodeType.ImportExpression:
				case NodeType.TemplateLiteral:
				case NodeType.TaggedTemplateExpression:
					return true;
				case NodeType.ChainExpression:
				case NodeType.TSNonNullExpression:
					return (
						typeOf(childOf(Field.expression, node)) === NodeType.CallExpression
					);
				case NodeType.AwaitExpression: {
					const argument = childOf(Field.argument, node);
					return (
						isElementType(typeOf(argument)) || hugsBraces(argument, holder)
					);
				}
				case NodeType.ConditionalExpression:
				case NodeType.BinaryExpression:
				case NodeType.LogicalExpression:
					return isElementType(typeOf(holder));
				default:
					return false;
			}
		};

		/**
		 * @param {number} attribute an attribute
		 * @returns {string | undefined} the string that is its value as written, undefined for any other
		 */
		const attributeString = (attribute) => {
			const value = A.field(0, Field.value, attribute);
			return typeOf(value) === NodeType.Literal
				? /** @type {string} */ (A.textOf(Part.raw, value))
				: undefined;
		};

		/**
		 * @param {number} node a node holding an expression
		 * @param {number} field its field
		 * @returns {void}
		 */
		const printHeld = (node, field) => {
			const held = childOf(field, node);
			// JSX reads no comma operator in braces.
			printNode(held, typeOf(held) === NodeType.SequenceExpression);
		};

		/**
		 * @param {number} node a spread attribute or child
		 * @param {number} field what it spreads
		 * @returns {void}
		 */
		const printSpread = (node, field) => {
			output.print("{...");
			printHeld(node, field);
			output.print("}");
		};

		/**
		 * Prints a name and its attributes, one a line where they do not fit one.
		 * @param {number} node an opening tag
		 * @returns {void}
		 */
		const printAttributes = (node) => {
			const count = A.fieldCount(Field.attributes, node);
			const closesTag = A.flag(Flag.selfClosing, node);
			output.print("<");
			printNode(A.field(0, Field.name, node));
			if (writesTypes) printTypes(A.field(0, Field.typeArguments, node));
			if (count === 0) {
				if (closesTag) output.space();
				output.print(closesTag ? "/>" : ">");
				return;
			}
			/** @type {(string | undefined)[]} */
			const strings = [];
			for (let i = 0; i < count; i++) {
				strings.push(attributeString(A.field(i, Field.attributes, node)));
			}
			const breaks = strings.some(
				(text) => text !== undefined && LINE_BREAK.test(text)
			);
			if (count === 1 && strings[0] !== undefined && !breaks) {
				separateAttribute();
				printNode(A.field(0, Field.attributes, node));
				if (closesTag) output.space();
				output.print(closesTag ? "/>" : ">");
				return;
			}
			if (breaks) output.breakParent();
			output.indent(() => {
				for (let i = 0; i < count; i++) {
					if (beautifies) output.line();
					else separateAttribute();
					printNode(A.field(i, Field.attributes, node));
				}
			});
			if (closesTag) output.line();
			else output.softline();
			output.print(closesTag ? "/>" : ">");
		};

		/**
		 * Prints the space before an attribute, which a name ending in `-` needs too.
		 * @returns {void}
		 */
		const separateAttribute = () => {
			if (output.lastCode === 45) output.print(" ");
			else output.space();
		};

		// By `NodeType`, 1 for what holds an element on lines of its own without parentheses.
		const holdsBare = new Uint8Array(256);
		for (const type of [
			NodeType.ArrayExpression,
			NodeType.CallExpression,
			NodeType.ConditionalExpression,
			NodeType.ExpressionStatement,
			NodeType.JSXAttribute,
			NodeType.JSXElement,
			NodeType.JSXExpressionContainer,
			NodeType.JSXFragment,
			NodeType.NewExpression
		]) {
			holdsBare[type] = 1;
		}

		generators[NodeType.JSXIdentifier] = (node) => {
			// No escape is read in it, so none is written.
			output.print(A.name(node));
		};
		generators[NodeType.JSXMemberExpression] = (node) => {
			printNode(A.field(0, Field.object, node));
			output.print(".");
			printNode(A.field(0, Field.property, node));
		};
		generators[NodeType.JSXNamespacedName] = (node) => {
			printNode(A.field(0, Field.namespace, node));
			output.print(":");
			printNode(A.field(0, Field.name, node));
		};
		generators[NodeType.JSXAttribute] = (node) => {
			printNode(A.field(0, Field.name, node));
			const value = A.field(0, Field.value, node);
			if (value === 0) return;
			output.print("=");
			printNode(value);
		};
		generators[NodeType.JSXSpreadAttribute] = (node) => {
			printSpread(node, Field.argument);
		};
		generators[NodeType.JSXSpreadChild] = (node) => {
			printSpread(node, Field.expression);
		};
		generators[NodeType.JSXEmptyExpression] = () => {};
		generators[NodeType.JSXExpressionContainer] = (node) => {
			output.group(() => {
				output.print("{");
				if (hugsBraces(childOf(Field.expression, node), parentAt(0))) {
					printHeld(node, Field.expression);
				} else {
					output.indent(() => {
						output.softline();
						printHeld(node, Field.expression);
					});
					output.softline();
				}
				output.print("}");
			});
		};
		generators[NodeType.JSXOpeningElement] = (node) => {
			output.group(() => {
				printAttributes(node);
			});
		};
		generators[NodeType.JSXClosingElement] = (node) => {
			output.print("</");
			printNode(A.field(0, Field.name, node));
			output.print(">");
		};
		generators[NodeType.JSXOpeningFragment] = () => {
			output.print("<>");
		};
		generators[NodeType.JSXClosingFragment] = () => {
			output.print("</>");
		};
		generators[NodeType.JSXElement] = (node) => {
			printElement(
				node,
				A.field(0, Field.openingElement, node),
				A.field(0, Field.closingElement, node)
			);
		};
		generators[NodeType.JSXFragment] = (node) => {
			printElement(
				node,
				A.field(0, Field.openingFragment, node),
				A.field(0, Field.closingFragment, node)
			);
		};
		generators[NodeType.JSXText] = (node) => {
			const text = /** @type {string} */ (A.textOf(Part.raw, node));
			// The element holding it lays its lines out.
			output.print(beautifies ? text : joinLines(text));
		};

		/**
		 * @param {number} node an element or fragment
		 * @param {number} level where its parent is among the printed one's
		 * @param {number} parent its parent
		 * @returns {boolean} whether its place asks for parentheses around it
		 */
		const elementNeedsParens = (node, level, parent) => {
			const type = typeOf(parent);
			if (
				isCalledOrAccessed(node, parent) ||
				type === NodeType.TSNonNullExpression ||
				type === NodeType.TSInstantiationExpression ||
				(type === NodeType.TaggedTemplateExpression &&
					childOf(Field.tag, parent) === node)
			) {
				return true;
			}
			// A `<` after an element opens another, however deep on the left it ends.
			for (let i = level; ; i++) {
				const holder = parentAt(i);
				if (isBinary(holder) && childOf(Field.left, holder) === node) {
					return operatorOf(holder) === "<";
				}
				if (!isBinary(holder) && !isUnaryPrefix(holder)) return false;
				node = holder;
			}
		};
		parensTests[NodeType.JSXElement] = elementNeedsParens;
		parensTests[NodeType.JSXFragment] = elementNeedsParens;

		return {
			laysOut: (node) =>
				isElementType(typeOf(node)) ||
				endsInElement(node) ||
				(typeOf(node) === NodeType.ConditionalExpression &&
					choosesElement(node)),
			returnsElement: (node) => {
				if (typeOf(node) !== NodeType.ArrowFunctionExpression) return false;
				const exit = arrowReturn(node);
				return isElementType(
					typeOf(
						exit === 0
							? childOf(Field.body, node)
							: childOf(Field.argument, exit)
					)
				);
			},
			isAttributeValue: (node) =>
				typeOf(node) === NodeType.JSXExpressionContainer &&
				typeOf(parentAt(1)) === NodeType.JSXAttribute,
			printAttributeString: (node) => {
				if (typeOf(parentAt(0)) !== NodeType.JSXAttribute) return false;
				const text = /** @type {string} */ (A.textOf(Part.raw, node))
					.slice(1, -1)
					.replace(/&apos;/g, "'")
					.replace(/&quot;/g, '"');
				const doubles = text.split('"').length;
				const singles = text.split("'").length;
				output.print(
					doubles > singles
						? `'${text.replace(/'/g, "&apos;")}'`
						: `"${text.replace(/"/g, "&quot;")}"`
				);
				return true;
			},
			printConditional: (node) => {
				if (!beautifies) return false;
				let level = 0;
				let top = node;
				while (isBranch(top, parentAt(level))) top = parentAt(level++);
				if (!choosesElement(top)) return false;
				ownsLayout = true;
				/** @returns {void} */
				const print = () => {
					const alternate = childOf(Field.alternate, node);
					printNode(childOf(Field.test, node));
					for (const [mark, branch] of /** @type {[string, number][]} */ ([
						["?", childOf(Field.consequent, node)],
						[":", alternate]
					])) {
						output.space();
						output.print(mark);
						output.space();
						if (
							isNothing(branch) ||
							(branch === alternate &&
								typeOf(branch) === NodeType.ConditionalExpression)
						) {
							printNode(branch);
						} else {
							printWrapped(() => {
								printNode(branch);
							});
						}
					}
				};
				if (top === node) output.group(print);
				else print();
				return true;
			},
			printLogical: (node) => {
				if (!beautifies || !endsInElement(node)) return false;
				const { group, ifBreak, indent } = getDocumentTools();
				const left = childOf(Field.left, node);
				const continues =
					typeOf(left) === NodeType.LogicalExpression &&
					operatorOf(left) === operatorOf(node);
				const id = Symbol("logical operation");
				ownsLayout = true;
				output.arrange(
					(documents) =>
						group(continues ? indent(documents) : documents, { id }),
					() => {
						printNode(left);
						output.space();
						output.print(operatorOf(node));
						output.space();
					}
				);
				output.arrange(
					(documents) =>
						continues
							? ifBreak(indent(documents), documents, { groupId: id })
							: documents,
					() => {
						printNode(childOf(Field.right, node));
					}
				);
				return true;
			}
		};
	};

	/**
	 * @param {number} code a character code
	 * @returns {boolean} whether it is whitespace that JSX drops at the edge of a line
	 */
	const isTextSpace = (code) =>
		code === 32 || code === 9 || code === 10 || code === 13;

	/**
	 * Where a program's nodes are printed.
	 * @typedef {object} NodePlaces
	 * @property {number} program the program
	 * @property {Int32Array<ArrayBuffer>} offsets by node, where its text starts in the program's
	 * @property {Int32Array<ArrayBuffer>} order the nodes printed, each after the one holding it
	 */

	/**
	 * @param {number} program the program, printed
	 * @returns {NodePlaces} where each node is printed
	 */
	const findPlaces = (program) => {
		const placed = trimScratch(
			/** @type {Int32Array<ArrayBuffer>} */ (placements),
			placementsEnd
		);
		placements = null;
		// Each parent places its children after they print, so read backwards a
		// node's own place is known before the places of the children in it.

		// A node an edit added comes after the program.
		const offsets = scratchInts(A._tree._nodeCount + 1).fill(-2147483648);
		offsets[program] = 0;
		const order = scratchInts(placementsEnd / 3 + 1);
		order[0] = program;
		let ordered = 1;
		const insertions = placementInserts.size === 0 ? null : placementInserts;
		for (let i = placementsEnd - 3; i >= 0; i -= 3) {
			const parent = placed[i];
			const parentOffset = offsets[parent];
			const child = placed[i + 1];
			if (parentOffset === -2147483648 || offsets[child] !== -2147483648) {
				continue;
			}
			const relative = placed[i + 2];
			offsets[child] = parentOffset + relative;
			const insert = insertions === null ? undefined : insertions.get(parent);
			if (insert !== undefined && insert[0] <= offsets[child] - parentOffset) {
				offsets[child] += insert[1];
			}
			order[ordered++] = child;
		}
		giveScratch(placed);
		if (layoutOffsets !== null) {
			let count = 0;
			for (let i = 0; i < ordered; i++) {
				const node = order[i];
				const offset = layoutOffsets.get(node);
				if (offset === undefined) continue;
				offsets[node] = offset;
				order[count++] = node;
			}
			ordered = count;
		}
		return { program, offsets, order: order.subarray(0, ordered) };
	};

	/**
	 * @param {NodePlaces} places where each node is printed
	 * @param {string} text the program's text
	 * @param {JavascriptPrintContext} context the print context
	 * @returns {string} the text with the letters mangling gives the names of a short program
	 */
	const settlePrintedLetters = ({ offsets, order }, text, context) => {
		const names = /** @type {TreeNames} */ (
			/** @type {NodePrintOptions} */ (context.options).names
		);
		/** @type {Map<number, string>} */
		const places = new Map();
		/** @type {Set<string>} */
		const others = new Set();
		for (let i = 0; i < order.length; i++) {
			const node = order[i];
			const type = A.type(node);
			if (
				type === NodeType.Property ||
				type === NodeType.ImportSpecifier ||
				type === NodeType.ExportSpecifier
			) {
				// One name printed for two, as `{a}`, is no longer a variable's alone.
				if (/[,}=]/.test(text[offsets[node] + 1])) {
					others.add(text[offsets[node]]);
				}
				continue;
			}
			if (type !== NodeType.Identifier) continue;
			const name = nameOf(node);
			if (name.length !== 1) continue;
			const definition = names.definitions[node];
			if (
				definition &&
				definition.mangledName === name &&
				text[offsets[node]] === name
			) {
				places.set(offsets[node], name);
			} else {
				others.add(name);
			}
		}
		return /** @type {NonNullable<TreeNames["settleLetters"]>} */ (
			names.settleLetters
		)(text, places, others);
	};

	/**
	 * Hands the print context the program's mappings: each node printed, where
	 * its text starts in the program's, and the original name of a name.
	 * @param {NodePlaces} places where each node is printed
	 * @param {string} text the program's text
	 * @param {JavascriptPrintContext} context the run's print context
	 * @returns {void}
	 */
	const mapPlacements = ({ program, offsets, order }, text, context) => {
		// Placement data is consumed; release compression state before sorting.
		if (compression !== null) compression.resetFound(0);
		// Sort by offset, then placement order so the innermost node wins ties.
		// Signed 32-bit offsets leave 21 bits for the index in an exact integer.
		const stride = order.length <= 0x200000 ? order.length : 0;
		const sorted =
			stride === 0
				? [...order.keys()].sort(
						(a, b) => offsets[order[a]] - offsets[order[b]] || a - b
					)
				: scratchFloats(stride);
		if (stride !== 0) {
			for (let i = 0; i < stride; i++) {
				sorted[i] = offsets[order[i]] * stride + i;
			}
			sorted.sort();
		}

		const LocConverter = require("../util/LocConverter");

		const locConverter = new LocConverter(mappedSource, "javascript");
		const read = mappedSource;
		const mappedLength = read.length;
		mappedSource = "";
		/** @type {number[]} */
		const mappings = [];
		/** @type {string[]} */
		const names = [];
		/** @type {Map<string, number>} */
		const nameIndexes = new Map();
		for (let i = 0; i < sorted.length; i++) {
			const key = sorted[i];
			const index =
				stride === 0 ? key : key - Math.floor(key / stride) * stride;
			const node = order[index];
			const source =
				compression === null
					? undefined
					: compression.placementSources.get(node);
			let start = A.start(source === undefined ? node : source) - mappedOffset;
			// Text starts at its first word where the whitespace before it is dropped.
			if (
				A.type(node) === NodeType.JSXText &&
				!isTextSpace(text.charCodeAt(offsets[node]))
			) {
				while (isTextSpace(read.charCodeAt(start))) start++;
			}
			// What a wrapper around the source printed maps to nothing in it.
			if (start < 0 || start > mappedLength) continue;
			let name = -1;
			const spelled =
				compression === null ? undefined : compression.placementNames.get(node);
			// A name printed as its value, or inside parentheses, keeps none.
			if (
				(source === undefined || spelled !== undefined) &&
				A.type(node) === NodeType.Identifier &&
				isIdentifierCode(text.charCodeAt(offsets[node]))
			) {
				const original = spelled || sourceNameOf(node);
				const known = nameIndexes.get(original);
				// A merged import's `default` stands where its source spells another name.
				if (original === "default" && !read.startsWith(original, start)) {
					name = -1;
				} else if (known === undefined) {
					name = names.push(original) - 1;
					nameIndexes.set(original, name);
				} else {
					name = known;
				}
			}
			const at = mappings.length;
			// A node starting where the one before does replaces its mapping.
			const replaces = at !== 0 && mappings[at - 4] === offsets[node];
			// A node an edit made maps nothing the one before it does not.
			if (
				!replaces &&
				node > program &&
				name === -1 &&
				at !== 0 &&
				mappings[at - 3] === start &&
				mappings[at - 1] === -1 &&
				!text.slice(mappings[at - 4], offsets[node]).includes("\n")
			) {
				continue;
			}
			const into = replaces ? at - 4 : at;
			mappings[into] = offsets[node];
			mappings[into + 1] = start;
			mappings[into + 2] = 0;
			mappings[into + 3] = name;
		}
		// Convert only the source position that survived at each output offset.
		for (let at = 0; at < mappings.length; at += 4) {
			const start = mappings[at + 1];
			const { line, column } = locConverter.get(start);
			mappings[at + 1] = line - 1;
			mappings[at + 2] = column;
		}
		context.anchorWithin(mappings, names);
	};

	/** @type {Collection[] | undefined} what `startPrint` empties, gathered on its first call */
	let printCollections;

	/**
	 * Starts a print: its stream, from the format options the run was given,
	 * and what it reads off the whole source.
	 * @param {JavascriptPrintContext} context the run's print context
	 * @param {string} text the source
	 * @param {boolean} visits whether visitors fire in the print, which may edit its tree
	 * @returns {void}
	 */
	const startPrint = (context, text, visits) => {
		writer = context;
		printedTypes = null;
		// A print that threw leaves these as they were.
		pendingComments.clear();

		// What printing notes, whatever the run finds first.
		if (printCollections === undefined) {
			printCollections = [placementInserts];
		}
		clearEach(printCollections);
		/** @type {NodePrintOptions} */
		const printOptions = context.options;
		const { parsed, leading, sourceType } = printOptions;
		// A print `minify` did not read takes its format options as given.
		const format =
			printOptions.format &&
			withTerserAliases(printOptions.format, TERSER_ALIASES.format);
		inlinesNames = printOptions.inlinesNames === true;
		const treeNames = /** @type {NodePrintOptions} */ (context.options).names;
		settlesLetters =
			!visits &&
			context.options.mode === "minify" &&
			tree.size <= SETTLED_NODES &&
			Boolean(treeNames && treeNames.settleLetters);
		settlesSpelling =
			!visits &&
			context.options.mode === "minify" &&
			tree.size <= SETTLED_NODES &&
			Boolean(printOptions.compression && printOptions.compress) &&
			!(format && (format.semicolons === false || format.maxLineLen));
		placements =
			context.mapWanted || settlesLetters || settlesSpelling
				? new Int32Array(0)
				: null;
		placementsEnd = 0;
		const { mapsFrom } = printOptions;
		mappedOffset = mapsFrom === undefined ? 0 : mapsFrom.offset;
		mappedSource = !context.mapWanted
			? ""
			: mapsFrom === undefined
				? text
				: text.slice(mapsFrom.offset, text.length - mapsFrom.trailing);
		placingChild = 0;
		// Comments are read off the tokens a parse for `minify` keeps.
		const options = minifiedOptions(
			/** @type {FormatSettings} */ (
				defaults(
					parsed === undefined && leading === undefined
						? { ...format, comments: false }
						: format,
					FORMAT_DEFAULTS,
					true
				)
			)
		);
		if (options.shorthand === undefined) options.shorthand = options.ecma > 5;
		if (options.templateLiteral === undefined) {
			options.templateLiteral = options.ecma >= 2015;
		}
		output = new MinifiedOutput(options, commentAccess);
		// A handler is never joined to other code, so its last `;` goes.
		output.functionBody = sourceType === "event-handler";
		writesTypes = tree._typescript;
		if (writesTypes && typePrinters === null) {
			typePrinters = createTypePrinters();
		}
		openingComparisons = writesTypes && !visits ? new Map() : null;
		writesElements = tree._jsx;
		if (writesElements && elementPrinters === null) {
			elementPrinters = createElementPrinters();
		}
		beautifies = context.options.mode === "beautify";
		output.beautifies = beautifies;
		documents = beautifies ? new Map() : null;
		layoutOffsets = null;
		if (parsed !== undefined) {
			commentTokens = parsed.read;
			// Compression updates the converted types as it rewrites nodes.
			if (commentTokens !== null && !visits) {
				printedTypes = commentTokens.types;
			}
			output.tokenTables = parsed.tables;
			const table = /** @type {TokenTable} */ (parsed.tables.last);
			if (table.commentCount() === 0) output.appendsComments = false;
			// Annotation analysis still needs tokens when no comments print.
			commentFlags = output.appendsComments
				? table.commentFlags()
				: new Uint8Array(0);
			firstToken = table.base;
		} else if (leading !== undefined) {
			leadingToken = leading.token;
			output.tokenTables = leading.tables;
		}
		rawLineBreaks = writesLineBreaksRawIn(output, text);
		mayUseAsm = text.includes("use asm");
		asmRanges = null;
		programPrefix = "";
		// A `#!` line is kept apart from comments, as `shebang` says.
		if (options.shebang && text.startsWith("#!")) {
			const end = text.search(/[\n\r\u2028\u2029]/);
			programPrefix = `${end === -1 ? text : text.slice(0, end)}\n`;
		}
		if (options.preamble) {
			programPrefix += options.preamble.replace(
				/\r\n?|[\n\u2028\u2029]|\s*$/g,
				"\n"
			);
		}
		startReading(
			printedTypes,
			commentTokens,
			commentFlags,
			firstToken,
			printOptions.names || null
		);
		compression = /** @type {Compression} */ (printOptions.compression || null);
		if (compression !== null) {
			compression.startPrint({
				treeNames: printOptions.names || null,
				keepsWrapper: mapsFrom !== undefined,
				isModule: sourceType === "module" || Boolean(parsed && parsed.module),
				writer,
				output,
				mayUseAsm,
				commentFlags,
				firstToken,
				commentTokens,
				tree,
				placements,
				foldedProgram,
				beautifies,
				ALL_RESERVED_WORDS,
				PRECEDENCE,
				path,
				isIdentifierString,
				parentAt,
				printsAnyComment,
				mayBracketDottedKey,
				printsComputed,
				keyQuoteOf,
				usesAsm,
				firstInStatement
			});
		}
		if (parsed !== undefined) {
			flaggedTokens.length = 0;
			// Four at once, as few tokens have a flag: `commentFlags` starts a word.
			const words = new Uint32Array(
				commentFlags.buffer,
				commentFlags.byteOffset,
				commentFlags.length >> 2
			);
			for (let i = 0; i < commentFlags.length; i++) {
				if ((i & 3) === 0 && words[i >> 2] === 0) {
					i += 3;
					continue;
				}
				if (
					commentFlags[i] !== 0 &&
					(compression === null ||
						compression.keepsCommentFlag(parsed.tables, i))
				) {
					flaggedTokens.push(i);
				}
			}
			if (flaggedTokens.length !== 0) {
				searchedTo = new Int32Array(flaggedTokens.length);
			}
		}
	};

	/**
	 * Widens what is kept by node to hold the given count of nodes.
	 * @param {number} capacity how many nodes
	 * @returns {void}
	 */
	const widenNodeStates = (capacity) => {
		const wider = new Uint8Array(capacity);
		wider.set(endState);
		endState = wider;
		const widerHeads = new Int32Array(capacity);
		widerHeads.set(heads);
		heads = widerHeads;
		const widerTails = new Int32Array(capacity);
		widerTails.set(tails);
		tails = widerTails;
	};

	/**
	 * Starts a print of a program: reads what the whole tree decides, and names
	 * what it prints.
	 * @param {JavascriptPath} at the path
	 * @param {JavascriptPrintContext} context the print context
	 * @param {number} program the program
	 * @param {boolean} visits whether visitors fire in the print, which may edit its tree
	 * @returns {void}
	 */
	const beginPrint = (at, context, program, visits) => {
		const source = at.source(0, at.end(program));
		tree = /** @type {SyntaxTree} */ (require("./syntax-core").parsedTree());
		path = at;
		foldedProgram = program;
		startPrint(context, source, visits);
		if (compression === null) {
			const { names } = /** @type {NodePrintOptions} */ (context.options);
			if (names && names.nameDefinitions) names.nameDefinitions();
		} else {
			compression.decide(program, source, printedTypes);
		}
		// Every node is made by now but those a visitor adds, the ones
		// compression added too.
		const capacity = tree.size + 1;
		endState = scratchBytes(capacity);
		heads = scratchInts(capacity).fill(0);
		tails = scratchInts(capacity).fill(0);
	};

	/**
	 * The JavaScript node printer: a node's text from its children's, as
	 * `minify` prints a source it neither compresses nor mangles.
	 * @param {JavascriptPath} at the path, at the node printed
	 * @param {JavascriptPrintContext} context the print context
	 * @returns {string} the node's text
	 */
	const print = (at, context) => {
		path = at;
		const node = at.node;
		if (context !== writer) {
			let program = node;
			for (let level = 0; at.ancestor(level) !== 0; level++) {
				program = at.ancestor(level);
			}
			beginPrint(
				at,
				context,
				program,
				require("./syntax-core").S._walkVisitors.length !== 0
			);
		}
		if (node >= endState.length) {
			widenNodeStates(Math.max(endState.length * 2, node + 1));
		}
		current = node;
		parentsFound = 0;
		parentsRead = 0;
		const type = typeOf(node);
		const generate = generators[type];
		if (
			generate === undefined ||
			(MAY_PASS_OVER[A.type(node)] === 1 &&
				isPassedOver(node, ancestorOf(0), ancestorOf(1)))
		) {
			endState[node] = 0;
			return "";
		}
		const parens = parenthesized(node, 0, type);
		output.reset();
		if (parens) output.print("(");
		currentParens = parens;
		bracesOwe = true;
		ownsLayout = false;
		generate(node);
		// A name's `)` waits for the comments after it, taken as it is printed.
		let owesParenthesis = false;
		// What prints nothing leaves the comments after it to what follows.
		if (commentTokens !== null && output.appendsComments) {
			if (takesLaterComments(node)) {
				owesParenthesis = parens;
			} else {
				printCommentsAfter(node);
			}
		}
		if (parens && !owesParenthesis) output.print(")");
		endState[node] =
			(output.mightNeedSemicolon ? OWES_SEMICOLON : 0) |
			(output.literalLast ? ENDS_IN_LITERAL : 0) |
			(output.needSpace ? NEEDS_SPACE : 0) |
			(output.needNewlineIndented ? NEEDS_LINE_BREAK : 0) |
			(owesParenthesis ? OWES_PARENTHESIS : 0) |
			(parens ? OPENS_PARENTHESIZED : 0) |
			(bracesOwe ? 0 : SETTLES_LIST);
		heads[node] = output.head;
		tails[node] = output.tail;
		let text = output.text;
		if (documents !== null) {
			const { label, printDoc } = getDocumentTools();

			const type = A.type(node);
			const parent = parentAt(0);
			const parentType = typeOf(parent);
			const binary =
				type === NodeType.BinaryExpression ||
				type === NodeType.LogicalExpression;
			const assignment =
				type === NodeType.AssignmentExpression ||
				type === NodeType.AssignmentPattern;
			const value = childOf(
				type === NodeType.VariableDeclarator ? Field.init : Field.right,
				node
			);
			const valueType = typeOf(value);
			const blockValue =
				(writesElements && elementPrinters.laysOut(value)) ||
				valueType === NodeType.FunctionExpression ||
				valueType === NodeType.ArrowFunctionExpression ||
				valueType === NodeType.ClassExpression ||
				valueType === NodeType.ObjectExpression ||
				valueType === NodeType.ArrayExpression;
			const argumentsCount = A.fieldCount(Field.arguments, node);
			const lastArgument =
				argumentsCount === 0
					? 0
					: A.field(argumentsCount - 1, Field.arguments, node);
			const lastArgumentValue = unparenthesized(lastArgument);
			const lastArgumentType = typeOf(lastArgumentValue);
			const assigned =
				(parentType === NodeType.VariableDeclarator &&
					childOf(Field.init, parent) === node) ||
				((parentType === NodeType.AssignmentExpression ||
					parentType === NodeType.AssignmentPattern) &&
					childOf(Field.right, parent) === node) ||
				(writesElements && elementPrinters.isAttributeValue(parent));
			const binaryChild =
				binary &&
				(parentType === NodeType.BinaryExpression ||
					parentType === NodeType.LogicalExpression) &&
				operatorOf(parent) === operatorOf(node);
			// The function whose typed parameters the node's text holds, 0 for none.
			const signature = !writesTypes
				? 0
				: isLambdaType(type)
					? node
					: type === NodeType.MethodDefinition ||
						  (type === NodeType.Property && !isKeyValue(node))
						? childOf(Field.value, node)
						: 0;
			const pieces = /** @type {import("./syntax-layout").Piece[]} */ (
				output.documentPieces
			);
			// JSX's and TypeScript's own nodes, numbered after JavaScript's
			const writesOwnLayout = ownsLayout || type > NodeType.MetaProperty;
			const document = label(
				node,
				pieces.map((piece) => piece.text).join("") !== text
					? text
					: type === NodeType.Literal ||
						  type === NodeType.TemplateLiteral ||
						  writesOwnLayout
						? pieces.map(
								writesOwnLayout &&
									type !== NodeType.TSTemplateLiteralType &&
									type !== NodeType.JSXText
									? pieceDocument
									: pieceText
							)
						: getLayout()(pieces, {
								objectBraces:
									type === NodeType.ObjectExpression ||
									type === NodeType.ObjectPattern ||
									type === NodeType.ImportDeclaration ||
									type === NodeType.ExportAllDeclaration ||
									type === NodeType.ExportNamedDeclaration,
								objectBreak:
									type === NodeType.ObjectExpression &&
									A.fieldCount(Field.properties, node) !== 0 &&
									/[\n\r\u2028\u2029]/.test(
										A.source(
											A.start(node) + 1,
											A.start(A.field(0, Field.properties, node))
										)
									),
								parameters:
									signature === 0
										? undefined
										: {
												// Its own parentheses stand outside its parameters'.
												depth: currentParens ? 2 : 1,
												breaks: typePrinters.breaksParameters(signature),
												hugs: typePrinters.hugsParameters(signature),
												trailingComma:
													typePrinters.takesTrailingComma(signature)
											},
								trailingComma:
									type === NodeType.ObjectExpression
										? "{"
										: (type === NodeType.CallExpression ||
													type === NodeType.NewExpression) &&
											  output.option("ecma") >= 2017 &&
											  lastArgumentType !== NodeType.SpreadElement
											? "("
											: undefined,
								hugArguments:
									type === NodeType.CallExpression &&
									argumentsCount <= 2 &&
									!hasPrintedEdgeComments(lastArgument) &&
									(lastArgumentValue === lastArgument ||
										!hasPrintedEdgeComments(lastArgumentValue)) &&
									(lastArgumentType === NodeType.ObjectExpression ||
										((lastArgumentType === NodeType.FunctionExpression ||
											(lastArgumentType === NodeType.ArrowFunctionExpression &&
												arrowReturn(lastArgumentValue) === 0)) &&
											typeOf(childOf(Field.body, lastArgumentValue)) ===
												NodeType.BlockStatement) ||
										(writesElements &&
											elementPrinters.returnsElement(lastArgumentValue))),
								binary: binary ? operatorOf(node) : undefined,
								assignment: blockValue
									? undefined
									: type === NodeType.VariableDeclarator
										? "="
										: assignment
											? operatorOf(node)
											: undefined,
								member:
									type === NodeType.MemberExpression &&
									!A.flag(Flag.computed, node) &&
									(typeOf(childOf(Field.object, node)) ===
										NodeType.CallExpression ||
										typeOf(childOf(Field.object, node)) ===
											NodeType.MemberExpression),
								indentContinuation: !assigned && binary && !binaryChild
							})
			);
			documents.set(node, { text, document });
			if (type === NodeType.Program) {
				if (placements === null) {
					text = printDoc(document, { ...context.options, onLabel: undefined });
				} else {
					/** @type {Map<number, number>} */
					const offsets = new Map();
					text = printDoc(document, {
						...context.options,
						onLabel: (id, offset) => offsets.set(id, offset)
					});
					layoutOffsets = offsets;
				}
			}
		}
		if (text.length >= FLATTEN_AT && text.length >= 2 * output.longestChild) {
			_flattened = text.charCodeAt(0);
		}
		if (A.type(node) === NodeType.Program) {
			output.reset();
			output.forgetComments();
			if (placements !== null) {
				const places = findPlaces(node);
				if (settlesLetters && text.length <= SETTLED_LENGTH) {
					text = settlePrintedLetters(places, text, context);
				}
				if (settlesSpelling && compression !== null) {
					text = compression.settleSpelling(text, places.offsets, places.order);
				}
				if (context.mapWanted) mapPlacements(places, text, context);
			}
			documents = null;
			layoutOffsets = null;
			writer = null;
			tree = /** @type {SyntaxTree} */ (
				/** @type {SyntaxTree | null} */ (null)
			);
			commentTokens = null;
			printedTypes = null;
			leadingToken = 0;
			commentFlags = new Uint8Array(0);
			endState = NO_STATES;
			heads = NO_EDGES;
			tails = NO_EDGES;
			stopReading();
			if (compression !== null) compression.endPrint();
			pendingComments.clear();
		}
		return text;
	};

	return { beginPrint, print };
};
/**
 * @param {string} written a numeric literal as written
 * @returns {string} it as the printer spells it, a number too large for a double as `1/0`
 * @experimental exposed as `webpack.javascript.syntax.printer.printedNumber`; unstable API
 */
const printedNumber = (written) => {
	// The decimal matcher excludes leading zeroes. Below 1000 makeNum keeps the digits.
	if (written.length <= 3 && /^\d+$/.test(written)) return written;
	const value = Number(written.replace(/_/g, ""));
	return Number.isFinite(value) ? makeNum(value) : "1/0";
};

/**
 * The modules the one-pass minify reads: the parser and what reads a source.
 * @returns {PrinterModules} the modules
 */
const createModules = () => {
	const parse = /** @type {ParseModule} */ (createParseTables());
	installParseTree(parse);
	return { parse, readMinified: createReadMinified(parse) };
};

/**
 * The modules, built on first use.
 * @returns {PrinterModules} the modules
 */
const loadModules = () => {
	if (loaded === undefined) loaded = createModules();
	return loaded;
};

/** @type {ReturnType<typeof createNodePrinter> | undefined} */
let nodePrinter;

/**
 * @returns {ReturnType<typeof createNodePrinter>} the node printer and what begins a print, built on first use
 */
const loadNodePrinter = () =>
	nodePrinter || (nodePrinter = createNodePrinter(loadModules()));

/**
 * The JavaScript node printer `SourceProcessor` fires once a node's children
 * are printed: its text, as `minify` writes a source it neither compresses
 * nor mangles, comments left out.
 * @param {JavascriptPath} path the path, at the node printed
 * @param {JavascriptPrintContext} writer the print context, holding the children's text
 * @returns {string} the node's text
 * @experimental exposed as `webpack.javascript.syntax.printer.printer`; unstable API
 */
const printer = (path, writer) => getNodePrinter()(path, writer);

/**
 * The function `printer` calls for each node, built on first use: handed to
 * `SourceProcessor` itself, it prints the same with no call between.
 * @returns {(path: JavascriptPath, writer: JavascriptPrintContext) => string} the node printer
 * @experimental exposed as `webpack.javascript.syntax.printer.getNodePrinter`; unstable API
 */
const getNodePrinter = () => loadNodePrinter().print;

/** @type {Uint8Array | undefined} by `NodeType`, 1 for a name, built on first use */
let inlinedNames;

/**
 * The print options the node printer prints a source `readMinified` read with,
 * its plugins applied, and the nodes it prints inside their parents.
 * @param {MinifiedRead} read the source read
 * @param {boolean} mapWanted whether the print records source positions
 * @returns {{ options: NodePrintOptions, inlined: Uint8Array | undefined }} the print options, and by `NodeType` 1 for a node printed inside its parent
 */
const nodePrintOptions = ({ parsed, format, leadingToken }, mapWanted) => {
	// A mapped plugin edit needs the position of the whole identifier,
	// including parentheses around a contextual keyword such as `let`.
	const inlinesNames =
		parsed.read === null ||
		(!mapWanted &&
			/** @type {TokenTable} */ (parsed.tables.last).commentCount() === 0);
	if (inlinesNames && inlinedNames === undefined) {
		const { NodeType } = require("./syntax-parser");

		inlinedNames = new Uint8Array(
			Math.max(.../** @type {number[]} */ (Object.values(NodeType))) + 1
		);
		inlinedNames[NodeType.Identifier] = 1;
	}
	return {
		options: {
			format,
			parsed: parsed.read === null ? undefined : parsed,
			leading:
				leadingToken === 0
					? undefined
					: { tables: parsed.tables, token: leadingToken },
			inlinesNames,
			names: parsed.names,
			compress: parsed.compress,
			compression: parsed.compression
		},
		inlined: inlinesNames ? inlinedNames : undefined
	};
};

/**
 * The run a print with `minify` options or plugins makes, in place of the
 * parser's grammar: reads the source with its tokens, runs the plugins `use`
 * applied over the tree, and walks it, printing as it goes.
 * @param {string} text the source, wrapped where asked
 * @param {JavascriptVisitors} visitors compiled visitor map
 * @param {JavascriptPrintContext} writer the print context
 * @param {JavascriptProcessOptions} given the process options, their `minify` ones read
 * @param {JavascriptPath | undefined} path the processor's own path, handed to the visitors
 * @param {JavascriptPlugin[]} plugins the plugins applied, in the order they run
 * @param {NodeVisits=} visits visitors to wait for, which go over the tree before it prints
 * @returns {Iterator<PromiseLike<void>, void, void> & { [Symbol.iterator](): Iterator<PromiseLike<void>, void, void> }} the run
 * @experimental exposed as `webpack.javascript.syntax.printer.minifyRunSteps`; unstable API
 */
function* minifyRunSteps(text, visitors, writer, given, path, plugins, visits) {
	/** @type {(() => void) | null} */
	let finish = null;
	// One that waits for its visitors shares nothing with what prints meanwhile.
	if (visits !== undefined) closeScratch();
	const opened = visits === undefined && openScratch();
	try {
		yield* require("./syntax-parser").walkReadSteps(
			() => {
				/** @type {MinifyOptions} */
				const minified = {};
				// `wrap` and `enclose` the minifier entry put around the text already.
				for (const name of MINIFY_OPTION_NAMES) {
					const value = /** @type {MinifyOptions} */ (given)[name];
					if (value !== undefined && name !== "wrap" && name !== "enclose") {
						/** @type {Record<keyof MinifyOptions, MinifyOptions[keyof MinifyOptions]>} */ (
							minified
						)[name] = value;
					}
				}
				const read = loadModules().readMinified(text, minified);
				const { parsed, options } = read;
				parsed.visited = visitors.length !== 0 || visits !== undefined;
				for (const plugin of /** @type {MinifyPlugin[]} */ (plugins)) {
					if (options[plugin.option]) plugin.apply(parsed, options);
				}
				// Unmangled, a compressing print still tells names apart by their scopes.
				if (parsed.compress !== null && parsed.names === null) {
					readTreeScopes(parsed, {
						ie8: options.ie8,
						safari10: options.safari10,
						module: options.module || parsed.module,
						keepFnames: options.keepFnames,
						keepClassnames: options.keepClassnames,
						spelledNames: options.shorthand ? 2 : 1
					});
				}
				finish = parsed.finish;
				const { options: printOptions, inlined } = nodePrintOptions(
					read,
					writer.mapWanted
				);
				writer.options = { ...writer.options, ...printOptions };
				const { tree, program } = parsed;
				// A run that waits meanwhile lets others name what they print.
				const restoreNames =
					visits === undefined || parsed.holdNames === null
						? null
						: parsed.holdNames();
				return {
					tree,
					program,
					text,
					inlined,
					decide:
						parsed.names === null && visits === undefined
							? undefined
							: () => {
									if (restoreNames !== null) restoreNames();
									loadNodePrinter().beginPrint(
										path || require("./syntax-parser").A,
										writer,
										program,
										parsed.visited
									);
								}
				};
			},
			visitors,
			writer,
			given,
			path,
			visits
		);
		if (finish !== null) /** @type {() => void} */ (finish)();
	} finally {
		closeScratch(opened);
	}
}

/**
 * A minify print, run whole (see `minifyRunSteps`).
 * @param {string} text the source, wrapped where asked
 * @param {JavascriptVisitors} visitors compiled visitor map
 * @param {JavascriptPrintContext} writer the print context
 * @param {JavascriptProcessOptions} given the process options, their `minify` ones read
 * @param {JavascriptPath | undefined} path the processor's own path, handed to the visitors
 * @param {JavascriptPlugin[]} plugins the plugins applied, in the order they run
 * @returns {void}
 * @experimental exposed as `webpack.javascript.syntax.printer.minifyRun`; unstable API
 */
const minifyRun = (text, visitors, writer, given, path, plugins) => {
	minifyRunSteps(text, visitors, writer, given, path, plugins).next();
};

module.exports.IGNORED_FORMAT_OPTIONS = IGNORED_FORMAT_OPTIONS;
module.exports.createUnicode = createUnicode;
module.exports.getNodePrinter = getNodePrinter;
module.exports.minifyRun = minifyRun;
module.exports.minifyRunSteps = minifyRunSteps;
module.exports.printedNumber = printedNumber;
module.exports.printer = printer;
