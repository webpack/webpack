/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
	Tokenizer moved from syntax-parser.js
*/

"use strict";

const {
	ASTRAL_IDENTIFIER_PART_RANGES,
	ASTRAL_IDENTIFIER_START_RANGES,
	IDENTIFIER_PART_RANGES,
	IDENTIFIER_START_RANGES
} = require("./data");

/** @import { SourceLocation } from "estree" */
/** @import { RegExpValidationState } from "./regexp.js" */
/** @import { PositionLike, Node, Identifier, TokContextLike, Options, ResolvedOptions, DraftOptions, TokenValue, ReportedComment } from "./syntax-parser.js" */

// cspell:ignore binop prec tokencontext

// The first code point above the Basic Multilingual Plane, where the surrogate
// pairs the astral tables describe begin.
const FIRST_ASTRAL = 0x10000;

/**
 * Decode one run-length table into flat `[start, end)` bounds. Kept until the
 * first non-ASCII classification asks for it, which most builds never do.
 * @param {Borrowed<number[]>} ranges gap-and-length pairs
 * @param {number} base the code point the first gap counts from
 * @returns {Uint32Array} the bounds, ascending and non-overlapping
 */
const decodeRanges = (ranges, base) => {
	/** @type {Mutable<Uint32Array<ArrayBuffer>>} */
	const bounds = new Uint32Array(ranges.length);
	let position = base;
	for (let i = 0; i < ranges.length; i += 2) {
		position += ranges[i];
		bounds[i] = position;
		position += ranges[i + 1];
		bounds[i + 1] = position;
	}
	return bounds;
};

/** @type {Uint32Array | null} */
let identifierStartBounds = null;

/** @type {Uint32Array | null} */
let identifierPartBounds = null;

/** @type {Uint32Array | null} */
let astralStartBounds = null;

/** @type {Uint32Array | null} */
let astralPartBounds = null;

/**
 * Binary search over flat `[start, end)` bounds. Both tests are written to
 * answer `false` for a `NaN` code, which is what `charCodeAt` past the end is.
 * @param {Borrowed<Uint32Array>} bounds the decoded table
 * @param {number} code the code point to classify
 * @returns {boolean} whether a range covers it
 */
const inRanges = (bounds, code) => {
	let low = 0;
	let high = (bounds.length >> 1) - 1;
	while (low <= high) {
		const middle = (low + high) >> 1;
		const index = middle << 1;
		if (code >= bounds[index + 1]) low = middle + 1;
		else if (code >= bounds[index]) return true;
		else high = middle - 1;
	}
	return false;
};

/**
 * Whether a code point can start an identifier, matching acorn's tables.
 * @param {number} code the code point
 * @param {boolean=} astral whether code points above the BMP may match
 * @returns {boolean} whether it can start an identifier
 */
const isIdentifierStart = (code, astral) => {
	if (code < 65) return code === 36;
	if (code < 91) return true;
	if (code < 97) return code === 95;
	if (code < 123) return true;
	if (code <= 0xffff) {
		if (code < 0xaa) return false;
		if (identifierStartBounds === null) {
			identifierStartBounds = decodeRanges(IDENTIFIER_START_RANGES, 0x80);
		}
		return inRanges(identifierStartBounds, code);
	}
	if (astral === false) return false;
	if (astralStartBounds === null) {
		astralStartBounds = decodeRanges(
			ASTRAL_IDENTIFIER_START_RANGES,
			FIRST_ASTRAL
		);
	}
	return inRanges(astralStartBounds, code);
};

/**
 * Whether a code point can continue an identifier, matching acorn's tables.
 * @param {number} code the code point
 * @param {boolean=} astral whether code points above the BMP may match
 * @returns {boolean} whether it can continue an identifier
 */
const isIdentifierChar = (code, astral) => {
	if (code < 48) return code === 36;
	if (code < 58) return true;
	if (code < 65) return false;
	if (code < 91) return true;
	if (code < 97) return code === 95;
	if (code < 123) return true;
	if (code <= 0xffff) {
		if (code < 0xaa) return false;
		if (identifierPartBounds === null) {
			identifierPartBounds = decodeRanges(IDENTIFIER_PART_RANGES, 0x80);
		}
		return inRanges(identifierPartBounds, code);
	}
	if (astral === false) return false;
	if (astralPartBounds === null) {
		astralPartBounds = decodeRanges(
			ASTRAL_IDENTIFIER_PART_RANGES,
			FIRST_ASTRAL
		);
	}
	return inRanges(astralPartBounds, code);
};

// A whole line break, where CRLF counts as one.
const lineBreak = /\r\n?|\n|\u2028|\u2029/;

const nonASCIIwhitespace = /[\u1680\u2000-\u200A\u202F\u205F\u3000\uFEFF]/;

const skipWhiteSpace = /(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g;

/**
 * @param {number} code the code point
 * @returns {boolean} whether it terminates a line
 */
const isNewLine = (code) =>
	code === 10 || code === 13 || code === 0x2028 || code === 0x2029;

/**
 * The offset just past the next line break at or after `from`.
 * @param {string} code the source text
 * @param {usize} from where to start looking
 * @param {number=} end where to stop looking
 * @returns {number} the offset, or `-1` when there is no break
 */
const nextLineBreak = (code, from, end) => {
	const limit = end === undefined ? code.length : end;
	for (let i = from; i < limit; i++) {
		const next = code.charCodeAt(i);
		if (isNewLine(next)) {
			return (
				i +
				(i < limit - 1 && next === 13 && code.charCodeAt(i + 1) === 10 ? 2 : 1)
			);
		}
	}
	return -1;
};

/**
 * A `wordsRegexp` matcher, which compiled code holds as a `WordList`.
 * @typedef {CompiledAs<RegExp, WordList>} WordsRegExp
 */

/**
 * What compiled code holds for a `wordsRegexp` matcher, as it builds no
 * regular expression at run time: the words as a set, and the same `source`.
 */
class WordList {
	/**
	 * @param {string} words a space-separated word list
	 */
	constructor(words) {
		/** @type {string} */
		this.source = `^(?:${words.replace(/ /g, "|")})$`;
		/** @type {Set<string>} */
		this.words = new Set();
		for (const word of words.split(" ")) this.words.add(word);
	}

	/**
	 * @param {string} word a word
	 * @returns {boolean} whether it is in the list
	 */
	test(word) {
		return this.words.has(word);
	}
}

/** @type {Mutable<Map<string, ReferenceCounted<WordList>>>} */
const wordLists = new Map();

/**
 * `wordsRegexp` as compiled code runs it, named by its `CompiledAs` type alone.
 * @param {string} words a space-separated word list
 * @returns {WordList} its words, one instance per list
 */
// eslint-disable-next-line no-unused-vars
const wordList = (words) => {
	let list = wordLists.get(words);
	if (list === undefined) {
		list = new WordList(words);
		wordLists.set(words, list);
	}
	return list;
};

/** @type {Record<string, RegExp>} */
const regexpCache = Object.create(null);

/**
 * A cached `^(?:a|b|...)$` matcher for a space-separated word list.
 * @param {string} words the list
 * @returns {CompiledAs<WordsRegExp, typeof wordList>} the matcher; compiled code holds its words
 */
const wordsRegexp = (words) => {
	const cached = regexpCache[words];
	if (cached !== undefined) return cached;
	const built = new RegExp(`^(?:${words.replace(/ /g, "|")})$`);
	regexpCache[words] = built;
	return built;
};

/**
 * @param {number} code a code point
 * @returns {string} the string for it, encoded as UTF-16
 */
const codePointToString = (code) => {
	if (code <= 0xffff) return String.fromCharCode(code);
	const rest = code - 0x10000;
	return String.fromCharCode((rest >> 10) + 0xd800, (rest & 1023) + 0xdc00);
};

// Reserved word lists for the dialects the parser accepts.
/** @type {{ 3: string, 5: string, 6: string, strict: string, strictBind: string }} */
const reservedWords = {
	3: "abstract boolean byte char class double enum export extends final float goto implements import int interface long native package private protected public short static super synchronized throws transient volatile",
	5: "class enum extends super const export import",
	6: "enum",
	strict:
		"implements interface let package private protected public static yield",
	strictBind: "eval arguments"
};

const ecma5AndLessKeywords =
	"break case catch continue debugger default do else finally for function if return switch throw try var while with null true false instanceof typeof void delete new in this";

/** @type {{ 5: string, "5module": string, 6: string }} */
const keywordLists = {
	5: ecma5AndLessKeywords,
	"5module": `${ecma5AndLessKeywords} export import`,
	6: `${ecma5AndLessKeywords} const class extends export import super`
};

/** @typedef {{ keyword?: string, beforeExpr?: boolean, startsExpr?: boolean, isLoop?: boolean, isAssign?: boolean, prefix?: boolean, postfix?: boolean, binop?: NonZeroI32 }} TokenTypeOptions what a token type allows */

/** @type {TokenTypeOptions} */
const NO_TOKEN_OPTIONS = {};

/**
 * A token's kind, carrying what the parser needs to know about it without
 * re-inspecting the source: whether an expression may follow, its binary
 * precedence, and how it updates the tokenizer's context. `tokTypes` and
 * `keywordTypes` keep the same ones.
 */
class TokenType {
	/**
	 * @param {string} label how the token prints in errors
	 * @param {Borrowed<TokenTypeOptions>=} conf what the token allows
	 */
	constructor(label, conf) {
		const options = conf === undefined ? NO_TOKEN_OPTIONS : conf;
		this.label = label;
		/** @type {string | undefined} */
		this.keyword = options.keyword;
		this.beforeExpr = Boolean(options.beforeExpr);
		this.startsExpr = Boolean(options.startsExpr);
		this.isLoop = Boolean(options.isLoop);
		this.isAssign = Boolean(options.isAssign);
		this.prefix = Boolean(options.prefix);
		this.postfix = Boolean(options.postfix);
		/** @type {NonZeroI32 | null} */
		this.binop = options.binop || null;
		/** @type {((this: Tokenizer, prevType: TokenType) => void) | null} */
		this.updateContext = null;
	}
}

/**
 * @param {string} name how the operator prints
 * @param {NonZeroI32} prec its binary precedence
 * @returns {TokenType} the token type
 */
const binop = (name, prec) =>
	new TokenType(name, { beforeExpr: true, binop: prec });

/** @type {TokenTypeOptions} */
const beforeExpr = { beforeExpr: true };

/** @type {TokenTypeOptions} */
const startsExpr = { startsExpr: true };

/** @type {Mutable<Record<string, ReferenceCounted<TokenType>>>} */
const keywordTypes = {};

/**
 * Define a keyword's token type and record it under its name.
 * @param {string} name the keyword
 * @param {Borrowed<TokenTypeOptions>=} options what the keyword allows
 * @returns {TokenType} the token type
 */
const kw = (name, options) => {
	const conf = { ...options, keyword: name };
	const type = new TokenType(name, conf);
	keywordTypes[name] = type;
	return type;
};

/** @satisfies {Mutable<Record<string, ReferenceCounted<TokenType>>>} */
const tokTypes = {
	num: new TokenType("num", startsExpr),
	regexp: new TokenType("regexp", startsExpr),
	string: new TokenType("string", startsExpr),
	name: new TokenType("name", startsExpr),
	privateId: new TokenType("privateId", startsExpr),
	eof: new TokenType("eof"),

	bracketL: new TokenType("[", { beforeExpr: true, startsExpr: true }),
	bracketR: new TokenType("]"),
	braceL: new TokenType("{", { beforeExpr: true, startsExpr: true }),
	braceR: new TokenType("}"),
	parenL: new TokenType("(", { beforeExpr: true, startsExpr: true }),
	parenR: new TokenType(")"),
	comma: new TokenType(",", beforeExpr),
	semi: new TokenType(";", beforeExpr),
	colon: new TokenType(":", beforeExpr),
	dot: new TokenType("."),
	question: new TokenType("?", beforeExpr),
	questionDot: new TokenType("?."),
	arrow: new TokenType("=>", beforeExpr),
	template: new TokenType("template"),
	invalidTemplate: new TokenType("invalidTemplate"),
	ellipsis: new TokenType("...", beforeExpr),
	backQuote: new TokenType("`", startsExpr),
	dollarBraceL: new TokenType("${", { beforeExpr: true, startsExpr: true }),

	eq: new TokenType("=", { beforeExpr: true, isAssign: true }),
	assign: new TokenType("_=", { beforeExpr: true, isAssign: true }),
	incDec: new TokenType("++/--", {
		prefix: true,
		postfix: true,
		startsExpr: true
	}),
	prefix: new TokenType("!/~", {
		beforeExpr: true,
		prefix: true,
		startsExpr: true
	}),
	logicalOR: binop("||", 1),
	logicalAND: binop("&&", 2),
	bitwiseOR: binop("|", 3),
	bitwiseXOR: binop("^", 4),
	bitwiseAND: binop("&", 5),
	equality: binop("==/!=/===/!==", 6),
	relational: binop("</>/<=/>=", 7),
	bitShift: binop("<</>>/>>>", 8),
	plusMin: new TokenType("+/-", {
		beforeExpr: true,
		binop: 9,
		prefix: true,
		startsExpr: true
	}),
	modulo: binop("%", 10),
	star: binop("*", 10),
	slash: binop("/", 10),
	starstar: new TokenType("**", { beforeExpr: true }),
	coalesce: binop("??", 1),

	_break: kw("break"),
	_case: kw("case", beforeExpr),
	_catch: kw("catch"),
	_continue: kw("continue"),
	_debugger: kw("debugger"),
	_default: kw("default", beforeExpr),
	_do: kw("do", { isLoop: true, beforeExpr: true }),
	_else: kw("else", beforeExpr),
	_finally: kw("finally"),
	_for: kw("for", { isLoop: true }),
	_function: kw("function", startsExpr),
	_if: kw("if"),
	_return: kw("return", beforeExpr),
	_switch: kw("switch"),
	_throw: kw("throw", beforeExpr),
	_try: kw("try"),
	_var: kw("var"),
	_const: kw("const"),
	_while: kw("while", { isLoop: true }),
	_with: kw("with"),
	_new: kw("new", { beforeExpr: true, startsExpr: true }),
	_this: kw("this", startsExpr),
	_super: kw("super", startsExpr),
	_class: kw("class", startsExpr),
	_extends: kw("extends", beforeExpr),
	_export: kw("export"),
	_import: kw("import", startsExpr),
	_null: kw("null", startsExpr),
	_true: kw("true", startsExpr),
	_false: kw("false", startsExpr),
	_in: kw("in", { beforeExpr: true, binop: 7 }),
	_instanceof: kw("instanceof", { beforeExpr: true, binop: 7 }),
	_typeof: kw("typeof", { beforeExpr: true, prefix: true, startsExpr: true }),
	_void: kw("void", { beforeExpr: true, prefix: true, startsExpr: true }),
	_delete: kw("delete", { beforeExpr: true, prefix: true, startsExpr: true })
};

/**
 * A tokenizer context: what kind of brace, paren or template the tokenizer is
 * inside, which decides how the next `/` or `}` reads.
 * `tokContexts` and every context stack keep the same ones.
 */
class TokContext {
	/**
	 * @param {string} token the opening token
	 * @param {boolean} isExpr whether the context holds an expression
	 * @param {boolean=} preserveSpace whether whitespace is significant inside
	 * @param {((parser: Tokenizer) => void)=} override how to read the next token
	 * @param {boolean=} generator whether the enclosing function is a generator
	 */
	constructor(token, isExpr, preserveSpace, override, generator) {
		this.token = token;
		this.isExpr = isExpr;
		this.preserveSpace = Boolean(preserveSpace);
		this.override = override;
		this.generator = Boolean(generator);
	}
}

/** @satisfies {Record<string, ReferenceCounted<TokContext>>} */
const tokContexts = {
	bStat: new TokContext("{", false),
	bExpr: new TokContext("{", true),
	bTmpl: new TokContext("${", false),
	pStat: new TokContext("(", false),
	pExpr: new TokContext("(", true),
	qTmpl: new TokContext("`", true, true, (parser) =>
		parser.tryReadTemplateToken()
	),
	fStat: new TokContext("function", false),
	fExpr: new TokContext("function", true),
	fExprGen: new TokContext("function", true, false, undefined, true),
	fGen: new TokContext("function", false, false, undefined, true)
};

/**
 * A `{ line, column }` pair, as `options.locations` reports one.
 */
class Position {
	/**
	 * @param {i32} line one-based line number
	 * @param {i32} col zero-based column
	 */
	constructor(line, col) {
		this.line = line;
		this.column = col;
	}

	/**
	 * @param {number} n how far to move along the line
	 * @returns {Position} the shifted position
	 */
	offset(n) {
		return new Position(this.line, this.column + n);
	}
}

/** The `loc` a node carries when `options.locations` is on. */
/**
 * @typedef {CompiledAs<{ sourceFile: string | null }, Tokenizer>} SourceNamer what names a location's source: the parser, or any object with its `sourceFile`
 */

class ParserSourceLocation {
	/**
	 * @param {Borrowed<SourceNamer>} p the parser, for its `sourceFile`
	 * @param {PositionLike | null | undefined} start where the node starts
	 * @param {PositionLike | null | undefined} end where it ends, or nothing until `finishNode` sets it
	 */
	constructor(p, start, end) {
		this.start = start;
		this.end = end;
		const source = p.sourceFile;
		// Acorn's shape: `source` only with `options.sourceFile`, the same in a parse
		if (source !== null) {
			/** @type {string | undefined} */
			// eslint-disable-next-line performance/monomorphic-class-shape
			this.source = source;
		}
	}
}

/**
 * The line and column an offset falls on, for callers that parsed without
 * `options.locations`.
 * @param {string} input the source text
 * @param {usize} offset the offset to locate
 * @returns {Position} where it falls
 */
const getLineInfo = (input, offset) => {
	let line = 1;
	let cur = 0;
	for (;;) {
		const nextBreak = nextLineBreak(input, cur, offset);
		if (nextBreak < 0) return new Position(line, offset - cur);
		++line;
		cur = nextBreak;
	}
};

/** @type {DraftOptions} */
const defaultOptions = {
	ecmaVersion: null,
	sourceType: "script",
	strict: false,
	onInsertedSemicolon: null,
	onTrailingComma: null,
	allowReserved: null,
	allowReturnOutsideFunction: false,
	allowImportExportEverywhere: false,
	allowAwaitOutsideFunction: null,
	allowSuperOutsideMethod: null,
	allowHashBang: false,
	checkPrivateFields: true,
	locations: false,
	onToken: null,
	onTokenRead: null,
	onComment: null,
	ranges: false,
	sourceFile: null,
	preserveParens: false
};

let warnedAboutEcmaVersion = false;

/**
 * Warns once that `ecmaVersion` was left out, as acorn does; compiled code,
 * which has no console, warns of nothing.
 * @returns {CompiledAs<void, undefined>} nothing; compiled code skips it
 */
const warnAboutEcmaVersion = () => {
	if (
		!warnedAboutEcmaVersion &&
		typeof console === "object" &&
		// eslint-disable-next-line no-console
		console.warn
	) {
		warnedAboutEcmaVersion = true;
		// eslint-disable-next-line no-console
		console.warn(
			"Since Acorn 8.0.0, options.ecmaVersion is required.\nDefaulting to 2020, but this will stop working in the future."
		);
	}
};

/**
 * Fill in every option the parser reads, and normalize the two that are stated
 * in more than one way: `ecmaVersion` as a year, and array comment sinks.
 * @param {MutablyBorrowed<Partial<Options> | null | undefined>} opts what the caller passed, its callbacks and arrays shared with the parser
 * @returns {ResolvedOptions} the normalized options
 */
const getOptions = (opts) => {
	// WHY: a copy of the defaults is born with every field in place. Added key
	// by key through a computed name, the seventeenth turns the object into a
	// hash table, which every later read of an option then has to search.
	/** @type {Mutable<DraftOptions>} */
	const options = /** @type {DraftOptions} */ ({ ...defaultOptions });
	if (opts) {
		for (const opt of Object.keys(defaultOptions)) {
			if (Object.prototype.hasOwnProperty.call(opts, opt)) {
				/** @type {Record<string, DraftOptions[keyof DraftOptions] | undefined>} */ (
					options
				)[opt] = opts[/** @type {keyof Options} */ (opt)];
			}
		}
	}

	if (options.ecmaVersion === "latest") {
		options.ecmaVersion = 1e8;
	} else if (
		options.ecmaVersion === null ||
		options.ecmaVersion === undefined
	) {
		warnAboutEcmaVersion();
		options.ecmaVersion = 11;
	} else if (options.ecmaVersion >= 2015) {
		options.ecmaVersion -= 2009;
	}

	if (options.allowReserved === null || options.allowReserved === undefined) {
		options.allowReserved = options.ecmaVersion < 5;
	}

	if (
		!opts ||
		opts.allowHashBang === null ||
		opts.allowHashBang === undefined
	) {
		options.allowHashBang = options.ecmaVersion >= 14;
	}

	if (options.sourceType === "commonjs" && options.allowAwaitOutsideFunction) {
		throw new Error(
			"Cannot use allowAwaitOutsideFunction with sourceType: commonjs"
		);
	}

	return /** @type {ResolvedOptions} */ (options);
};

/** A token as `options.onToken` receives one. */
class Token {
	/**
	 * @param {Borrowed<Tokenizer>} p the parser, read at its current token
	 */
	constructor(p) {
		/** @type {TokenType} */
		this.type = p.type;
		/** @type {TokenValue} */
		this.value = p.value;
		/** @type {number} */
		this.start = p.start;
		/** @type {number} */
		this.end = p.end;
		// Acorn's shape: `loc` and `range` follow the options, the same in a parse
		if (p.options.locations) {
			/** @type {ParserSourceLocation | undefined} */
			// eslint-disable-next-line performance/monomorphic-class-shape
			this.loc = new ParserSourceLocation(p, p.startLoc, p.endLoc);
		}
		if (p.options.ranges) {
			/** @type {[number, number] | undefined} */
			// eslint-disable-next-line performance/monomorphic-class-shape
			this.range = [p.start, p.end];
		}
	}
}

// How a function declaration was reached, which decides whether it may be
// unnamed and whether its name binds in the enclosing scope.

// A directive prologue entry, used to spot `"use strict"` before parsing.
const literalDirective = /^(?:'((?:\\[^]|[^'\\])*?)'|"((?:\\[^]|[^"\\])*?)")/;

/**
 * Scan for `in` or `instanceof` where the first character is already `i`.
 * @param {MutablyBorrowed<Tokenizer>} parser the parser
 * @param {usize} pos the operator's start
 * @returns {boolean} whether a keyword operator starts here
 */
const keywordOperatorAt = (parser, pos) => {
	let end = pos + 1;
	const stop = Math.min(parser.input.length, pos + 11);
	while (end < stop) {
		const code = parser.fullCharCodeAt(end);
		if (!isIdentifierChar(code, true)) break;
		end += code <= 0xffff ? 1 : 2;
	}
	if (parser.input.charCodeAt(end) === 92) return false;
	return (
		(end === pos + 2 && parser.input.slice(pos, end) === "in") ||
		(end === pos + 10 && parser.input.slice(pos, end) === "instanceof")
	);
};

/**
 * @param {string} pattern a literal's pattern, valid
 * @param {string} flags its flags
 * @returns {CompiledAs<RegExp | null, null>} the value it holds, `null` where this engine builds none, as ESTree asks
 */
const regExpOrNull = (pattern, flags) => {
	try {
		return new RegExp(pattern, flags);
	} catch (_err) {
		return null;
	}
};

/**
 * The JavaScript tokenizer (acorn's `tokenize.js` and `tokencontext.js`): the
 * token state and the methods that read it, which `SyntaxParser` extends.
 */
class Tokenizer {
	/**
	 * @param {MutablyBorrowed<Partial<Options> | null | undefined>} options parser options
	 * @param {string} input the source text
	 * @param {usize=} startPos offset to start at
	 */
	constructor(options, input, startPos) {
		/** @type {ResolvedOptions} */
		this.options = getOptions(options);
		/** @type {string | null} */
		this.sourceFile = this.options.sourceFile;
		/** @type {WordsRegExp} */
		this.keywords = wordsRegexp(
			this.options.ecmaVersion >= 6
				? keywordLists[6]
				: this.options.sourceType === "module"
					? keywordLists["5module"]
					: keywordLists[5]
		);
		let reserved = "";
		if (this.options.allowReserved !== true) {
			reserved =
				this.options.ecmaVersion >= 6
					? reservedWords[6]
					: this.options.ecmaVersion === 5
						? reservedWords[5]
						: reservedWords[3];
			if (this.options.sourceType === "module") reserved += " await";
		}
		/** @type {WordsRegExp} */
		this.reservedWords = wordsRegexp(reserved);
		const reservedStrict = `${reserved ? `${reserved} ` : ""}${
			reservedWords.strict
		}`;
		/** @type {WordsRegExp} */
		this.reservedWordsStrict = wordsRegexp(reservedStrict);
		/** @type {WordsRegExp} */
		this.reservedWordsStrictBind = wordsRegexp(
			`${reservedStrict} ${reservedWords.strictBind}`
		);
		/** @type {string} */
		this.input = input;

		// Whether the last `readWord1` saw an escape, which stops a word from
		// reading as a keyword.
		this.containsEsc = false;

		/** @type {usize} */
		this.pos = startPos || 0;
		/** @type {i32} */
		this.curLine = 1;
		// only webpack's own parser starts past 0, and tracks no lines
		/** @type {usize} */
		this.lineStart = startPos
			? this.input.lastIndexOf("\n", startPos - 1) + 1
			: 0;

		/** @type {TokenType} */
		this.type = tokTypes.eof;
		/** @type {TokenValue} */
		this.value = null;
		// acorn writes each pair through one chained assignment, so the second
		// name of each is the slot created first
		/** @type {usize} */
		this.end = this.pos;
		/** @type {usize} */
		this.start = this.pos;
		/** @type {ReferenceCounted<Position> | undefined} */
		this.endLoc = this.curPosition();
		/** @type {ReferenceCounted<Position> | undefined} */
		this.startLoc = this.endLoc;

		/** @type {usize} */
		this.lastTokEnd = this.pos;
		/** @type {usize} */
		this.lastTokStart = this.pos;

		// Enough syntactic context to tell a regexp apart from a division.
		/** @type {TokContextLike[]} */
		this.context = this.initialContext();
		this.exprAllowed = true;

		/** @type {boolean} */
		this.inModule = this.options.sourceType === "module";
		/** @type {boolean} */
		this.strict =
			this.inModule || this.options.strict || this.strictDirective(this.pos);

		/**
		 * Set by the parse entry points; a parser that only hands out tokens
		 * keeps its top-level scope and reads its contexts instead.
		 * @type {boolean}
		 */
		this.parsing = false;

		// Whether a template element is being read, where a bad escape only
		// loses the cooked value.
		this.inTemplateElement = false;

		if (
			this.pos === 0 &&
			this.options.allowHashBang &&
			this.input.startsWith("#!")
		) {
			this.skipLineComment(2);
		}
	}

	/**
	 * Whether a directive prologue starting at `start` opens with `"use strict"`.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.19.0/acorn/src/parseutil.js
	 * @param {usize} start where the prologue may begin
	 * @returns {boolean} whether the code is strict
	 */
	strictDirective(start) {
		if (this.options.ecmaVersion < 5) return false;
		let at = start;
		for (;;) {
			skipWhiteSpace.lastIndex = at;
			at += /** @type {RegExpExecArray} */ (skipWhiteSpace.exec(this.input))[0]
				.length;
			const match = literalDirective.exec(this.input.slice(at));
			if (!match) return false;
			if ((match[1] || match[2]) === "use strict") {
				skipWhiteSpace.lastIndex = at + match[0].length;
				const spaceAfter = /** @type {RegExpExecArray} */ (
					skipWhiteSpace.exec(this.input)
				);
				const end = spaceAfter.index + spaceAfter[0].length;
				const next = this.input.charAt(end);
				return (
					end === this.input.length ||
					next === ";" ||
					next === "}" ||
					(lineBreak.test(spaceAfter[0]) &&
						!(
							/[(`.[/*%<>=,?^&]/.test(next) ||
							((next === "+" || next === "-") &&
								this.input.charAt(end + 1) !== next) ||
							(next === "!" && this.input.charAt(end + 1) === "=") ||
							(next === "i" && keywordOperatorAt(this, end))
						))
				);
			}
			at += match[0].length;

			skipWhiteSpace.lastIndex = at;
			at += /** @type {RegExpExecArray} */ (skipWhiteSpace.exec(this.input))[0]
				.length;
			if (this.input[at] === ";") at++;
		}
	}

	/**
	 * @param {number=} pos where the offending token starts
	 * @returns {never} never returns
	 */
	unexpected(pos) {
		this.raise(
			pos === null || pos === undefined ? this.start : pos,
			"Unexpected token"
		);
	}

	/**
	 * @returns {TokContextLike[]} the context stack a fresh parser starts with
	 */
	initialContext() {
		return [tokContexts.bStat];
	}

	/**
	 * Report a parse error, naming where in the source it was found.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/location.js
	 * @param {usize} pos where the error is
	 * @param {string} message what is wrong
	 * @returns {never} never returns
	 */
	raise(pos, message) {
		const loc = getLineInfo(this.input, pos);
		let text = `${message} (${loc.line}:${loc.column})`;
		if (this.sourceFile) text += ` in ${this.sourceFile}`;
		const err =
			/** @type {Mutable<SyntaxError & { pos: number, loc: Position, raisedAt: number }>} */ (
				new SyntaxError(text)
			);
		err.pos = pos;
		err.loc = loc;
		err.raisedAt = this.pos;
		throw err;
	}

	/**
	 * An error the parse can go on past: `parseProgram` reports it and goes on.
	 * @param {usize} pos where the error is
	 * @param {string} message what is wrong
	 * @returns {void}
	 */
	raiseRecoverable(pos, message) {
		this.raise(pos, message);
	}

	/**
	 * @returns {Position | undefined} where the tokenizer stands, when tracked
	 */
	curPosition() {
		if (this.options.locations) {
			return new Position(this.curLine, this.pos - this.lineStart);
		}
	}

	/**
	 * Hands a comment to `options.onComment`: pushed onto its array, or passed
	 * to its callback, as Rust matches an `enum`.
	 * @param {boolean} block whether it is a block comment
	 * @param {string} text its text
	 * @param {usize} start where it starts
	 * @param {usize} end where it ends
	 * @param {(Position | null)=} startLoc its start position
	 * @param {(Position | null)=} endLoc its end position
	 * @returns {void}
	 */
	reportComment(block, text, start, end, startLoc, endLoc) {
		const onComment = this.options.onComment;
		if (Array.isArray(onComment)) {
			this.collectComment(block, text, start, end, startLoc, endLoc);
		} else if (onComment) {
			onComment(block, text, start, end, startLoc, endLoc);
		}
	}

	/**
	 * Pushes a comment onto `options.onComment`'s array, as acorn's callback for
	 * an array does.
	 * @param {boolean} block whether it is a block comment
	 * @param {string} text its text
	 * @param {usize} start where it starts
	 * @param {usize} end where it ends
	 * @param {(Position | null)=} startLoc its start position
	 * @param {(Position | null)=} endLoc its end position
	 * @returns {void}
	 */
	collectComment(block, text, start, end, startLoc, endLoc) {
		/** @type {Mutable<ReportedComment>} */
		const comment = {
			type: block ? "Block" : "Line",
			value: text,
			start,
			end
		};
		if (this.options.locations) {
			comment.loc = /** @type {SourceLocation} */ (
				new ParserSourceLocation(this, startLoc, endLoc)
			);
		}
		if (this.options.ranges) comment.range = [start, end];
		const comments = this.options.onComment;
		if (Array.isArray(comments)) comments.push(comment);
	}

	/**
	 * @param {usize} startSkip how many characters open the comment
	 * @returns {void}
	 */
	skipLineComment(startSkip) {
		const start = this.pos;
		const startLoc = this.options.onComment ? this.curPosition() : undefined;
		this.pos += startSkip;
		let ch = this.input.charCodeAt(this.pos);
		while (this.pos < this.input.length && !isNewLine(ch)) {
			ch = this.input.charCodeAt(++this.pos);
		}
		if (this.options.onComment) {
			this.reportComment(
				false,
				this.input.slice(start + startSkip, this.pos),
				start,
				this.pos,
				startLoc,
				this.curPosition()
			);
		}
	}

	/**
	 * @returns {TokContextLike} the innermost context
	 */
	curContext() {
		return this.context[this.context.length - 1];
	}

	/**
	 * Whether a `{` here opens a block rather than an object literal, which the
	 * token before it decides.
	 * @param {TokenType} prevType the token before the brace
	 * @returns {boolean} whether it opens a block
	 */
	braceIsBlock(prevType) {
		const parent = this.curContext();
		if (parent === tokContexts.fExpr || parent === tokContexts.fStat) {
			return true;
		}
		if (
			prevType === tokTypes.colon &&
			(parent === tokContexts.bStat || parent === tokContexts.bExpr)
		) {
			return !parent.isExpr;
		}

		// `name` with an expression allowed means a `yield` or `of` was just read,
		// which `tokTypes.name.updateContext` is what records.
		if (
			prevType === tokTypes._return ||
			(prevType === tokTypes.name && this.exprAllowed)
		) {
			return lineBreak.test(this.input.slice(this.lastTokEnd, this.start));
		}
		if (
			prevType === tokTypes._else ||
			prevType === tokTypes.semi ||
			prevType === tokTypes.eof ||
			prevType === tokTypes.parenR ||
			prevType === tokTypes.arrow
		) {
			return true;
		}
		if (prevType === tokTypes.braceL) return parent === tokContexts.bStat;
		if (
			prevType === tokTypes._var ||
			prevType === tokTypes._const ||
			prevType === tokTypes.name
		) {
			return false;
		}
		return !this.exprAllowed;
	}

	/**
	 * Whether the enclosing function is a generator. A parse reads its scope: a
	 * method's `*` pushes no `function` context, which only the tokenizer reads.
	 * The tokenizer alone enters no function scope, so it reads its contexts.
	 * @returns {boolean} true where `yield` is an operator
	 */
	inGeneratorContext() {
		for (let i = this.context.length - 1; i >= 1; i--) {
			const context = this.context[i];
			if (context.token === "function") return Boolean(context.generator);
		}
		return false;
	}

	/**
	 * @param {TokenType} prevType the token before the current one
	 * @returns {void}
	 */
	updateContext(prevType) {
		const type = this.type;
		if (
			type.keyword &&
			(prevType === tokTypes.dot || prevType === tokTypes.questionDot)
		) {
			this.exprAllowed = false;
			return;
		}
		const update = type.updateContext;
		if (update) update.call(this, prevType);
		else this.exprAllowed = type.beforeExpr;
	}

	/**
	 * A module reads `<!--` as `<`, `!` and `--`, where a script, as webpack
	 * emits a module into, reads an HTML-style comment.
	 * @param {usize} pos where the `<` is
	 * @returns {void}
	 */
	readHtmlOpenAsOperators(pos) {}

	/**
	 * Move past the current token.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/tokenize.js
	 * @param {boolean=} ignoreEscapeSequenceInKeyword whether an escaped keyword is allowed
	 * @returns {void}
	 */
	next(ignoreEscapeSequenceInKeyword) {
		if (
			!ignoreEscapeSequenceInKeyword &&
			this.type.keyword &&
			this.containsEsc
		) {
			this.raiseRecoverable(
				this.start,
				`Escape sequence in keyword ${this.type.keyword}`
			);
		}
		const onToken = this.options.onToken;
		// An array of tokens or a callback, as Rust matches an `enum`.
		if (Array.isArray(onToken)) onToken.push(new Token(this));
		else if (onToken) onToken(new Token(this));
		if (this.options.onTokenRead) this.options.onTokenRead(this);

		this.lastTokEnd = this.end;
		this.lastTokStart = this.start;
		this.nextToken();
	}

	/**
	 * @returns {Token} the token after the current one
	 */
	getToken() {
		this.next();
		return new Token(this);
	}

	/** @returns {Iterator<Token, Token>} the remaining tokens */
	[Symbol.iterator]() {
		return {
			next: () => {
				const token = this.getToken();
				return { done: token.type === tokTypes.eof, value: token };
			}
		};
	}

	/**
	 * @returns {void}
	 */
	nextToken() {
		const curContext = this.curContext();
		if (!curContext || !curContext.preserveSpace) this.skipSpace();

		this.start = this.pos;
		if (this.options.locations) {
			this.startLoc = this.curPosition();
		}
		if (this.pos >= this.input.length) {
			this.finishToken(tokTypes.eof);
			return;
		}

		if (curContext.override) {
			curContext.override(this);
			return;
		}
		this.readToken(this.fullCharCodeAtPos());
	}

	/**
	 * @param {number} code the code point at the tokenizer's position
	 * @returns {void}
	 */
	readToken(code) {
		// A `\` starts an identifier too, since a name may be written with escapes.
		if (isIdentifierStart(code, this.options.ecmaVersion >= 6) || code === 92) {
			this.readWord();
			return;
		}

		this.getTokenFromCode(code);
	}

	/**
	 * @param {usize} pos where to read
	 * @returns {number} the code point there, joining a surrogate pair
	 */
	fullCharCodeAt(pos) {
		const code = this.input.charCodeAt(pos);
		if (code <= 0xd7ff || code >= 0xdc00) return code;
		const next = this.input.charCodeAt(pos + 1);
		return next <= 0xdbff || next >= 0xe000
			? code
			: (code << 10) + next - 0x35fdc00;
	}

	/**
	 * @returns {number} the code point at the tokenizer's position
	 */
	fullCharCodeAtPos() {
		return this.fullCharCodeAt(this.pos);
	}

	/**
	 * @returns {void}
	 */
	skipBlockComment() {
		const startLoc = this.options.onComment ? this.curPosition() : undefined;
		const start = this.pos;
		this.pos += 2;
		const end = this.input.indexOf("*/", this.pos);
		if (end === -1) this.raise(this.pos - 2, "Unterminated comment");
		this.pos = end + 2;
		if (this.options.locations) {
			let nextBreak;
			let pos = start;
			while ((nextBreak = nextLineBreak(this.input, pos, this.pos)) > -1) {
				++this.curLine;
				this.lineStart = nextBreak;
				pos = nextBreak;
			}
		}
		if (this.options.onComment) {
			this.reportComment(
				true,
				this.input.slice(start + 2, end),
				start,
				this.pos,
				startLoc,
				this.curPosition()
			);
		}
	}

	/**
	 * @returns {void}
	 */
	skipSpace() {
		loop: while (this.pos < this.input.length) {
			const ch = this.input.charCodeAt(this.pos);
			switch (ch) {
				case 32:
				case 160:
					++this.pos;
					break;
				case 13:
					if (this.input.charCodeAt(this.pos + 1) === 10) ++this.pos;
				// falls through
				case 10:
				case 8232:
				case 8233:
					++this.pos;
					if (this.options.locations) {
						++this.curLine;
						this.lineStart = this.pos;
					}
					break;
				case 47:
					switch (this.input.charCodeAt(this.pos + 1)) {
						case 42:
							this.skipBlockComment();
							break;
						case 47:
							this.skipLineComment(2);
							break;
						default:
							break loop;
					}
					break;
				default:
					if (
						(ch > 8 && ch < 14) ||
						(ch >= 5760 && nonASCIIwhitespace.test(String.fromCharCode(ch)))
					) {
						++this.pos;
					} else {
						break loop;
					}
			}
		}
	}

	/**
	 * @param {TokenType} type the token's kind
	 * @param {TokenValue=} value what it carries
	 * @returns {void}
	 */
	finishToken(type, value) {
		this.end = this.pos;
		if (this.options.locations) {
			this.endLoc = this.curPosition();
		}
		const prevType = this.type;
		this.type = type;
		this.value = value;

		this.updateContext(prevType);
	}

	/**
	 * @returns {void}
	 */
	readTokenDot() {
		const next = this.input.charCodeAt(this.pos + 1);
		if (next >= 48 && next <= 57) {
			this.readNumber(true);
			return;
		}
		const next2 = this.input.charCodeAt(this.pos + 2);
		if (this.options.ecmaVersion >= 6 && next === 46 && next2 === 46) {
			this.pos += 3;
			this.finishToken(tokTypes.ellipsis);
			return;
		}
		++this.pos;
		this.finishToken(tokTypes.dot);
	}

	/**
	 * @returns {void}
	 */
	readTokenSlash() {
		const next = this.input.charCodeAt(this.pos + 1);
		if (this.exprAllowed) {
			++this.pos;
			this.readRegexp();
			return;
		}
		if (next === 61) {
			this.finishOp(tokTypes.assign, 2);
			return;
		}
		this.finishOp(tokTypes.slash, 1);
	}

	/**
	 * @param {number} code the operator's first character
	 * @returns {void}
	 */
	readTokenMultModuloExp(code) {
		let next = this.input.charCodeAt(this.pos + 1);
		let size = 1;
		let tokenType = code === 42 ? tokTypes.star : tokTypes.modulo;

		if (this.options.ecmaVersion >= 7 && code === 42 && next === 42) {
			++size;
			tokenType = tokTypes.starstar;
			next = this.input.charCodeAt(this.pos + 2);
		}

		if (next === 61) {
			this.finishOp(tokTypes.assign, size + 1);
			return;
		}
		this.finishOp(tokenType, size);
	}

	/**
	 * @param {number} code the operator's first character
	 * @returns {void}
	 */
	readTokenPipeAmp(code) {
		const next = this.input.charCodeAt(this.pos + 1);
		if (next === code) {
			if (this.options.ecmaVersion >= 12) {
				const next2 = this.input.charCodeAt(this.pos + 2);
				if (next2 === 61) {
					this.finishOp(tokTypes.assign, 3);
					return;
				}
			}
			this.finishOp(code === 124 ? tokTypes.logicalOR : tokTypes.logicalAND, 2);
			return;
		}
		if (next === 61) {
			this.finishOp(tokTypes.assign, 2);
			return;
		}
		this.finishOp(code === 124 ? tokTypes.bitwiseOR : tokTypes.bitwiseAND, 1);
	}

	/**
	 * @returns {void}
	 */
	readTokenCaret() {
		const next = this.input.charCodeAt(this.pos + 1);
		if (next === 61) {
			this.finishOp(tokTypes.assign, 2);
			return;
		}
		this.finishOp(tokTypes.bitwiseXOR, 1);
	}

	/**
	 * @param {number} code the operator's first character
	 * @returns {void}
	 */
	readTokenPlusMin(code) {
		const next = this.input.charCodeAt(this.pos + 1);
		if (next === code) {
			if (
				next === 45 &&
				!this.inModule &&
				this.input.charCodeAt(this.pos + 2) === 62 &&
				(this.lastTokEnd === 0 ||
					lineBreak.test(this.input.slice(this.lastTokEnd, this.pos)))
			) {
				// `-->` closes an HTML-style comment, which annex B reads as a line one.
				this.skipLineComment(3);
				this.skipSpace();
				this.nextToken();
				return;
			}
			this.finishOp(tokTypes.incDec, 2);
			return;
		}
		if (next === 61) {
			this.finishOp(tokTypes.assign, 2);
			return;
		}
		this.finishOp(tokTypes.plusMin, 1);
	}

	/**
	 * @param {number} code the operator's first character
	 * @returns {void}
	 */
	readTokenLtGt(code) {
		const next = this.input.charCodeAt(this.pos + 1);
		let size = 1;
		if (next === code) {
			size = code === 62 && this.input.charCodeAt(this.pos + 2) === 62 ? 3 : 2;
			if (this.input.charCodeAt(this.pos + size) === 61) {
				this.finishOp(tokTypes.assign, size + 1);
				return;
			}
			this.finishOp(tokTypes.bitShift, size);
			return;
		}
		if (
			next === 33 &&
			code === 60 &&
			this.input.charCodeAt(this.pos + 2) === 45 &&
			this.input.charCodeAt(this.pos + 3) === 45
		) {
			if (!this.inModule) {
				// `<!--` opens an HTML-style comment, which annex B reads as a line one.
				this.skipLineComment(4);
				this.skipSpace();
				this.nextToken();
				return;
			}
			this.readHtmlOpenAsOperators(this.pos);
		}
		if (next === 61) size = 2;
		this.finishOp(tokTypes.relational, size);
	}

	/**
	 * @param {number} code the operator's first character
	 * @returns {void}
	 */
	readTokenEqExcl(code) {
		const next = this.input.charCodeAt(this.pos + 1);
		if (next === 61) {
			this.finishOp(
				tokTypes.equality,
				this.input.charCodeAt(this.pos + 2) === 61 ? 3 : 2
			);
			return;
		}
		if (code === 61 && next === 62 && this.options.ecmaVersion >= 6) {
			this.pos += 2;
			this.finishToken(tokTypes.arrow);
			return;
		}
		this.finishOp(code === 61 ? tokTypes.eq : tokTypes.prefix, 1);
	}

	/**
	 * @returns {void}
	 */
	readTokenQuestion() {
		const { ecmaVersion } = this.options;
		if (ecmaVersion >= 11) {
			const next = this.input.charCodeAt(this.pos + 1);
			if (next === 46) {
				const next2 = this.input.charCodeAt(this.pos + 2);
				// A `?.` ending the source is a `?`, as `NaN` is in no range.
				if (this.pos + 2 < this.input.length && (next2 < 48 || next2 > 57)) {
					this.finishOp(tokTypes.questionDot, 2);
					return;
				}
			} else if (next === 63) {
				if (ecmaVersion >= 12) {
					const next2 = this.input.charCodeAt(this.pos + 2);
					if (next2 === 61) {
						this.finishOp(tokTypes.assign, 3);
						return;
					}
				}
				this.finishOp(tokTypes.coalesce, 2);
				return;
			}
		}
		this.finishOp(tokTypes.question, 1);
	}

	/**
	 * @returns {void}
	 */
	readTokenNumberSign() {
		const { ecmaVersion } = this.options;
		let code = 35;
		if (ecmaVersion >= 13 && this.pos < this.input.length - 1) {
			++this.pos;
			code = this.fullCharCodeAtPos();
			if (isIdentifierStart(code, true) || code === 92) {
				this.finishToken(tokTypes.privateId, this.readWord1());
				return;
			}
		}

		this.raise(this.pos, `Unexpected character '${codePointToString(code)}'`);
	}

	/**
	 * @param {number} code the code point at the tokenizer's position
	 * @returns {void}
	 */
	getTokenFromCode(code) {
		switch (code) {
			case 46:
				this.readTokenDot();
				return;

			case 40:
				++this.pos;
				this.finishToken(tokTypes.parenL);
				return;
			case 41:
				++this.pos;
				this.finishToken(tokTypes.parenR);
				return;
			case 59:
				++this.pos;
				this.finishToken(tokTypes.semi);
				return;
			case 44:
				++this.pos;
				this.finishToken(tokTypes.comma);
				return;
			case 91:
				++this.pos;
				this.finishToken(tokTypes.bracketL);
				return;
			case 93:
				++this.pos;
				this.finishToken(tokTypes.bracketR);
				return;
			case 123:
				++this.pos;
				this.finishToken(tokTypes.braceL);
				return;
			case 125:
				++this.pos;
				this.finishToken(tokTypes.braceR);
				return;
			case 58:
				++this.pos;
				this.finishToken(tokTypes.colon);
				return;

			case 96:
				if (this.options.ecmaVersion < 6) break;
				++this.pos;
				this.finishToken(tokTypes.backQuote);
				return;

			case 48: {
				const next = this.input.charCodeAt(this.pos + 1);
				if (next === 120 || next === 88) {
					this.readRadixNumber(16);
					return;
				}
				if (this.options.ecmaVersion >= 6) {
					if (next === 111 || next === 79) {
						this.readRadixNumber(8);
						return;
					}
					if (next === 98 || next === 66) {
						this.readRadixNumber(2);
						return;
					}
				}
				this.readNumber(false);
				return;
			}

			case 49:
			case 50:
			case 51:
			case 52:
			case 53:
			case 54:
			case 55:
			case 56:
			case 57:
				this.readNumber(false);
				return;

			case 34:
			case 39:
				this.readString(code);
				return;

			case 47:
				this.readTokenSlash();
				return;

			case 37:
			case 42:
				this.readTokenMultModuloExp(code);
				return;

			case 124:
			case 38:
				this.readTokenPipeAmp(code);
				return;

			case 94:
				this.readTokenCaret();
				return;

			case 43:
			case 45:
				this.readTokenPlusMin(code);
				return;

			case 60:
			case 62:
				this.readTokenLtGt(code);
				return;

			case 61:
			case 33:
				this.readTokenEqExcl(code);
				return;

			case 63:
				this.readTokenQuestion();
				return;

			case 126:
				this.finishOp(tokTypes.prefix, 1);
				return;

			case 35:
				this.readTokenNumberSign();
				return;
		}

		this.raise(this.pos, `Unexpected character '${codePointToString(code)}'`);
	}

	/**
	 * @param {TokenType} type the token's kind
	 * @param {usize} size how many characters it spans
	 * @returns {void}
	 */
	finishOp(type, size) {
		const str = this.input.slice(this.pos, this.pos + size);
		this.pos += size;
		this.finishToken(type, str);
	}

	/**
	 * Check a regexp literal's flags.
	 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/regexp.js
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {void}
	 */
	validateRegExpFlags(state) {
		const { validateRegExpFlags } = require("./regexp");

		validateRegExpFlags(state);
	}

	/**
	 * Check a regexp literal's pattern, re-reading it once a group name shows
	 * that the named-capture goal symbol was the right one.
	 * @param {MutablyBorrowed<RegExpValidationState>} state the validation state
	 * @returns {void}
	 */
	validateRegExpPattern(state) {
		const { validateRegExpPattern } = require("./regexp");

		validateRegExpPattern(state);
	}

	/**
	 * @returns {void}
	 */
	readRegexp() {
		let escaped = false;
		let inClass = false;
		const start = this.pos;
		for (;;) {
			if (this.pos >= this.input.length) {
				this.raise(start, "Unterminated regular expression");
			}
			const ch = this.input.charAt(this.pos);
			if (isNewLine(this.input.charCodeAt(this.pos))) {
				this.raise(start, "Unterminated regular expression");
			}
			if (escaped) {
				escaped = false;
			} else {
				if (ch === "[") inClass = true;
				else if (ch === "]" && inClass) inClass = false;
				else if (ch === "/" && !inClass) break;
				escaped = ch === "\\";
			}
			++this.pos;
		}
		const pattern = this.input.slice(start, this.pos);
		++this.pos;
		const flagsStart = this.pos;
		const flags = this.readWord1();
		if (this.containsEsc) this.unexpected(flagsStart);
		this._finishRegexp(start, pattern, flags);
	}

	/**
	 * Validates a regular expression literal read to its end and finishes its token.
	 * @param {usize} start where its pattern starts
	 * @param {string} pattern the pattern
	 * @param {string} flags the flags
	 * @returns {void}
	 */
	_finishRegexp(start, pattern, flags) {
		// The validator and its Unicode tables load here, on first use: `WebpackParser`
		// comes here below ecmaVersion 16, and from 16 for a pattern the host rejects.
		const { RegExpValidationState } = require("./regexp");

		/** @type {Mutable<RegExpValidationState>} */
		const state = new RegExpValidationState(this);
		state.reset(start, pattern, flags);
		this.validateRegExpFlags(state);
		this.validateRegExpPattern(state);

		// ESTree asks for a null value where the host cannot build the pattern.
		const value = regExpOrNull(pattern, flags);
		this.finishToken(tokTypes.regexp, { pattern, flags, value });
	}

	/**
	 * Read digits in the given radix, or `null` where none were there or the
	 * count did not match what an escape asked for.
	 * @param {i32} radix the base to read in
	 * @param {number=} len exactly how many digits to read
	 * @param {boolean=} maybeLegacyOctalNumericLiteral whether a leading zero makes it octal
	 * @returns {number | null} the value
	 */
	readInt(radix, len, maybeLegacyOctalNumericLiteral) {
		// Separators are a numeric-literal feature, so an escape sequence, which
		// states its own length, never allows them.
		const allowSeparators = this.options.ecmaVersion >= 12 && len === undefined;
		const isLegacyOctalNumericLiteral =
			maybeLegacyOctalNumericLiteral && this.input.charCodeAt(this.pos) === 48;

		const start = this.pos;
		// a double, as a long literal's value passes 2 ** 31
		/** @type {number} */
		let total = 0;
		let lastCode = 0;
		for (
			let i = 0, e = len === null || len === undefined ? Infinity : len;
			i < e;
			++i, ++this.pos
		) {
			const code = this.input.charCodeAt(this.pos);
			/** @type {number} */
			let val;

			if (allowSeparators && code === 95) {
				if (isLegacyOctalNumericLiteral) {
					this.raiseRecoverable(
						this.pos,
						"Numeric separator is not allowed in legacy octal numeric literals"
					);
				}
				if (lastCode === 95) {
					this.raiseRecoverable(
						this.pos,
						"Numeric separator must be exactly one underscore"
					);
				}
				if (i === 0) {
					this.raiseRecoverable(
						this.pos,
						"Numeric separator is not allowed at the first of digits"
					);
				}
				lastCode = code;
				continue;
			}

			if (code >= 97) val = code - 97 + 10;
			else if (code >= 65) val = code - 65 + 10;
			else if (code >= 48 && code <= 57) val = code - 48;
			else val = Infinity;
			if (val >= radix) break;
			lastCode = code;
			total = total * radix + val;
		}

		if (allowSeparators && lastCode === 95) {
			this.raiseRecoverable(
				this.pos - 1,
				"Numeric separator is not allowed at the last of digits"
			);
		}
		if (
			this.pos === start ||
			(len !== null && len !== undefined && this.pos - start !== len)
		) {
			return null;
		}

		return total;
	}

	/**
	 * @param {i32} radix the base the prefix names
	 * @returns {void}
	 */
	readRadixNumber(radix) {
		const start = this.pos;
		this.pos += 2;
		const val = this.readInt(radix);
		if (val === null) {
			this.raise(this.start + 2, `Expected number in radix ${radix}`);
		}
		if (
			this.options.ecmaVersion >= 11 &&
			this.input.charCodeAt(this.pos) === 110
		) {
			const big = stringToBigInt(this.input.slice(start, this.pos));
			++this.pos;
			this.finishToken(tokTypes.num, big);
			return;
		}
		if (isIdentifierStart(this.fullCharCodeAtPos(), true)) {
			this.raise(this.pos, "Identifier directly after number");
		}
		this.finishToken(
			tokTypes.num,
			Number.isSafeInteger(val)
				? val
				: radixToNumber(this.input.slice(start, this.pos))
		);
	}

	/**
	 * @param {boolean} startsWithDot whether the literal opened with `.`
	 * @returns {void}
	 */
	readNumber(startsWithDot) {
		const start = this.pos;
		// Read on a digit, so the integer part has one digit at least.
		if (!startsWithDot) this.readInt(10, undefined, true);
		let octal = this.pos - start >= 2 && this.input.charCodeAt(start) === 48;
		if (octal && this.strict) this.raise(start, "Invalid number");
		let next = this.input.charCodeAt(this.pos);
		if (
			!octal &&
			!startsWithDot &&
			this.options.ecmaVersion >= 11 &&
			next === 110
		) {
			const bigVal = stringToBigInt(this.input.slice(start, this.pos));
			++this.pos;
			if (isIdentifierStart(this.fullCharCodeAtPos(), true)) {
				this.raise(this.pos, "Identifier directly after number");
			}
			this.finishToken(tokTypes.num, bigVal);
			return;
		}
		if (octal && /[89]/.test(this.input.slice(start, this.pos))) octal = false;
		if (next === 46 && !octal) {
			++this.pos;
			this.readInt(10);
			next = this.input.charCodeAt(this.pos);
		}
		if ((next === 69 || next === 101) && !octal) {
			next = this.input.charCodeAt(++this.pos);
			if (next === 43 || next === 45) ++this.pos;
			if (this.readInt(10) === null) this.raise(start, "Invalid number");
		}
		if (isIdentifierStart(this.fullCharCodeAtPos(), true)) {
			this.raise(this.pos, "Identifier directly after number");
		}

		const val = stringToNumber(this.input.slice(start, this.pos), octal);
		this.finishToken(tokTypes.num, val);
	}

	/**
	 * @returns {number} the code point an escape names
	 */
	readCodePoint() {
		const ch = this.input.charCodeAt(this.pos);
		let code;

		if (ch === 123) {
			if (this.options.ecmaVersion < 6) this.unexpected();
			const codePos = ++this.pos;
			code = this.readHexChar(this.input.indexOf("}", this.pos) - this.pos);
			++this.pos;
			if (code > 0x10ffff) {
				this.invalidStringToken(codePos, "Code point out of bounds");
			}
		} else {
			code = this.readHexChar(4);
		}
		return code;
	}

	/**
	 * @param {i32} quote which quote opened the string
	 * @returns {void}
	 */
	readString(quote) {
		let out = "";
		let chunkStart = ++this.pos;
		for (;;) {
			if (this.pos >= this.input.length) {
				this.raise(this.start, "Unterminated string constant");
			}
			const ch = this.input.charCodeAt(this.pos);
			if (ch === quote) break;
			if (ch === 92) {
				out += this.input.slice(chunkStart, this.pos);
				out += this.readEscapedChar(false);
				chunkStart = this.pos;
			} else if (ch === 0x2028 || ch === 0x2029) {
				if (this.options.ecmaVersion < 10) {
					this.raise(this.start, "Unterminated string constant");
				}
				++this.pos;
				if (this.options.locations) {
					this.curLine++;
					this.lineStart = this.pos;
				}
			} else {
				if (isNewLine(ch)) {
					this.raise(this.start, "Unterminated string constant");
				}
				++this.pos;
			}
		}
		out += this.input.slice(chunkStart, this.pos++);
		this.finishToken(tokTypes.string, out);
	}

	/**
	 * @returns {void}
	 */
	tryReadTemplateToken() {
		this.inTemplateElement = true;
		try {
			this.readTmplToken();
		} catch (err) {
			if (err === INVALID_TEMPLATE_ESCAPE_ERROR) {
				this.readInvalidTemplateToken();
			} else {
				throw err;
			}
		}

		this.inTemplateElement = false;
	}

	/**
	 * Report a bad escape, unless it sits in a tagged template, where the raw
	 * text is still well-formed and only the cooked value is lost.
	 * @param {usize} position where the escape is
	 * @param {string} message what is wrong
	 * @returns {void}
	 */
	invalidStringToken(position, message) {
		if (this.inTemplateElement && this.options.ecmaVersion >= 9) {
			throw INVALID_TEMPLATE_ESCAPE_ERROR;
		}
		this.raise(position, message);
	}

	/**
	 * @returns {void}
	 */
	readTmplToken() {
		let out = "";
		let chunkStart = this.pos;
		for (;;) {
			if (this.pos >= this.input.length) {
				this.raise(this.start, "Unterminated template");
			}
			const ch = this.input.charCodeAt(this.pos);
			if (
				ch === 96 ||
				(ch === 36 && this.input.charCodeAt(this.pos + 1) === 123)
			) {
				if (
					this.pos === this.start &&
					(this.type === tokTypes.template ||
						this.type === tokTypes.invalidTemplate)
				) {
					if (ch === 36) {
						this.pos += 2;
						this.finishToken(tokTypes.dollarBraceL);
						return;
					}
					++this.pos;
					this.finishToken(tokTypes.backQuote);
					return;
				}
				out += this.input.slice(chunkStart, this.pos);
				this.finishToken(tokTypes.template, out);
				return;
			}
			if (ch === 92) {
				out += this.input.slice(chunkStart, this.pos);
				out += this.readEscapedChar(true);
				chunkStart = this.pos;
			} else if (isNewLine(ch)) {
				out += this.input.slice(chunkStart, this.pos);
				++this.pos;
				switch (ch) {
					case 13:
						if (this.input.charCodeAt(this.pos) === 10) ++this.pos;
					// falls through
					case 10:
						out += "\n";
						break;
					default:
						out += String.fromCharCode(ch);
						break;
				}
				if (this.options.locations) {
					++this.curLine;
					this.lineStart = this.pos;
				}
				chunkStart = this.pos;
			} else {
				++this.pos;
			}
		}
	}

	/**
	 * @returns {void}
	 */
	readInvalidTemplateToken() {
		for (; this.pos < this.input.length; this.pos++) {
			switch (this.input[this.pos]) {
				case "\\":
					++this.pos;
					break;

				case "$":
					if (this.input[this.pos + 1] !== "{") break;
				// falls through
				case "`":
					this.finishToken(
						tokTypes.invalidTemplate,
						this.input.slice(this.start, this.pos)
					);
					return;

				case "\r":
					if (this.input[this.pos + 1] === "\n") ++this.pos;
				// falls through
				case "\n":
				case "\u2028":
				case "\u2029":
					++this.curLine;
					this.lineStart = this.pos + 1;
					break;
			}
		}
		this.raise(this.start, "Unterminated template");
	}

	/**
	 * @param {boolean} inTemplate whether the escape sits in a template
	 * @returns {string} what the escape stands for
	 */
	readEscapedChar(inTemplate) {
		let ch = this.input.charCodeAt(++this.pos);
		++this.pos;
		switch (ch) {
			case 110:
				return "\n";
			case 114:
				return "\r";
			case 120:
				return String.fromCharCode(this.readHexChar(2));
			case 117:
				return codePointToString(this.readCodePoint());
			case 116:
				return "\t";
			case 98:
				return "\b";
			case 118:
				return "\v";
			case 102:
				return "\f";
			case 13:
				if (this.input.charCodeAt(this.pos) === 10) ++this.pos;
			// falls through
			case 10:
				if (this.options.locations) {
					this.lineStart = this.pos;
					++this.curLine;
				}
				return "";
			case 56:
			case 57:
				if (this.strict) {
					this.invalidStringToken(this.pos - 1, "Invalid escape sequence");
				}
				if (inTemplate) {
					this.invalidStringToken(
						this.pos - 1,
						"Invalid escape sequence in template string"
					);
				}
			// falls through
			default:
				if (ch >= 48 && ch <= 55) {
					let octalStr = /** @type {RegExpMatchArray} */ (
						/^[0-7]+/.exec(this.input.slice(this.pos - 1, this.pos + 2))
					)[0];
					let octal = Number.parseInt(octalStr, 8);
					if (octal > 255) {
						octalStr = octalStr.slice(0, -1);
						octal = Number.parseInt(octalStr, 8);
					}
					this.pos += octalStr.length - 1;
					ch = this.input.charCodeAt(this.pos);
					if (
						(octalStr !== "0" || ch === 56 || ch === 57) &&
						(this.strict || inTemplate)
					) {
						this.invalidStringToken(
							this.pos - 1 - octalStr.length,
							inTemplate
								? "Octal literal in template string"
								: "Octal literal in strict mode"
						);
					}
					return String.fromCharCode(octal);
				}
				if (isNewLine(ch)) {
					// A line terminator after a backslash is dropped, in both strings
					// and templates.
					if (this.options.locations) {
						this.lineStart = this.pos;
						++this.curLine;
					}
					return "";
				}
				return String.fromCharCode(ch);
		}
	}

	/**
	 * @param {usize} len how many hex digits the escape has
	 * @returns {number} the value they name
	 */
	readHexChar(len) {
		const codePos = this.pos;
		const n = this.readInt(16, len);
		if (n === null) {
			this.invalidStringToken(codePos, "Bad character escape sequence");
		}
		return /** @type {number} */ (n);
	}

	/**
	 * Read an identifier's text, recording in `containsEsc` whether any of it
	 * was written as an escape - which stops it reading as a keyword.
	 * @returns {string} the identifier
	 */
	readWord1() {
		this.containsEsc = false;
		let word = "";
		let first = true;
		let chunkStart = this.pos;
		const astral = this.options.ecmaVersion >= 6;
		while (this.pos < this.input.length) {
			const ch = this.fullCharCodeAtPos();
			if (isIdentifierChar(ch, astral)) {
				this.pos += ch <= 0xffff ? 1 : 2;
			} else if (ch === 92) {
				this.containsEsc = true;
				word += this.input.slice(chunkStart, this.pos);
				const escStart = this.pos;
				if (this.input.charCodeAt(++this.pos) !== 117) {
					this.invalidStringToken(
						this.pos,
						"Expecting Unicode escape sequence \\uXXXX"
					);
				}
				++this.pos;
				const esc = this.readCodePoint();
				if (
					!(first
						? isIdentifierStart(esc, astral)
						: isIdentifierChar(esc, astral))
				) {
					this.invalidStringToken(escStart, "Invalid Unicode escape");
				}
				word += codePointToString(esc);
				chunkStart = this.pos;
			} else {
				break;
			}
			first = false;
		}
		return word + this.input.slice(chunkStart, this.pos);
	}

	/**
	 * @returns {void}
	 */
	readWord() {
		const word = this.readWord1();
		let type = tokTypes.name;
		if (this.keywords.test(word)) {
			const keyword = keywordTypes[word];
			if (
				!this.containsEsc ||
				(keyword !== tokTypes._in && keyword !== tokTypes._instanceof)
			) {
				type = keyword;
			}
		}
		this.finishToken(type, word);
	}
}

/**
 * @param {string} str the literal's text
 * @param {boolean} isLegacyOctalNumericLiteral whether a leading zero makes it octal
 * @returns {number} its value
 */
const stringToNumber = (str, isLegacyOctalNumericLiteral) => {
	if (isLegacyOctalNumericLiteral) return Number.parseInt(str, 8);

	// `parseFloat` stops at the first separator, so they come out first.
	return Number.parseFloat(str.replace(/_/g, ""));
};

/**
 * The value of a `0x`, `0o` or `0b` literal past the safe integers, where
 * adding up its digits rounds more than once.
 * @param {string} str the literal's text
 * @returns {number} its value
 */
const radixToNumber = (str) => Number(str.replace(/_/g, ""));

// Thrown to unwind out of a template element whose escape is bad, so the raw
// text can be re-read without cooking it.

// Token-specific context updates. A closing brace or paren pops what its
// opener pushed, and a `{` is only a block where `braceIsBlock` says so.
/**
 * @this {Tokenizer}
 * @returns {void}
 */
function closeBraceOrParenContext() {
	if (this.context.length === 1) {
		this.exprAllowed = true;
		return;
	}
	let out = this.context.pop();
	if (out === tokContexts.bStat && this.curContext().token === "function") {
		out = this.context.pop();
	}
	this.exprAllowed = !(/** @type {TokContext} */ (out).isExpr);
}

/**
 * @this {Tokenizer}
 * @param {Borrowed<TokenType>} prevType the token before this one
 * @returns {void}
 */
function braceLContext(prevType) {
	this.context.push(
		this.braceIsBlock(prevType) ? tokContexts.bStat : tokContexts.bExpr
	);
	this.exprAllowed = true;
}

/**
 * @this {Tokenizer}
 * @returns {void}
 */
function dollarBraceLContext() {
	this.context.push(tokContexts.bTmpl);
	this.exprAllowed = true;
}

/**
 * @this {Tokenizer}
 * @param {Borrowed<TokenType>} prevType the token before this one
 * @returns {void}
 */
function parenLContext(prevType) {
	const statementParens =
		prevType === tokTypes._if ||
		prevType === tokTypes._for ||
		prevType === tokTypes._with ||
		prevType === tokTypes._while;
	this.context.push(statementParens ? tokContexts.pStat : tokContexts.pExpr);
	this.exprAllowed = true;
}

/**
 * `++`/`--` leaves `exprAllowed` as it stands, since it reads as either a
 * prefix or a postfix operator.
 * @returns {void}
 */
function incDecContext() {}

/**
 * @this {Tokenizer}
 * @param {Borrowed<TokenType>} prevType the token before this one
 * @returns {void}
 */
function functionOrClassContext(prevType) {
	if (
		prevType.beforeExpr &&
		prevType !== tokTypes._else &&
		(prevType !== tokTypes.semi || this.curContext() === tokContexts.pStat) &&
		!(
			prevType === tokTypes._return &&
			lineBreak.test(this.input.slice(this.lastTokEnd, this.start))
		) &&
		!(
			(prevType === tokTypes.colon || prevType === tokTypes.braceL) &&
			this.curContext() === tokContexts.bStat
		)
	) {
		this.context.push(tokContexts.fExpr);
	} else {
		this.context.push(tokContexts.fStat);
	}
	this.exprAllowed = false;
}

/**
 * @this {Tokenizer}
 * @param {Borrowed<TokenType>} prevType the token before this one
 * @returns {void}
 */
function colonContext(prevType) {
	// Only a key `function:` or `class:` pushed a context with no body.
	if (
		(prevType === tokTypes._function || prevType === tokTypes._class) &&
		this.curContext().token === "function"
	) {
		this.context.pop();
	}
	this.exprAllowed = true;
}

/**
 * @this {Tokenizer}
 * @returns {void}
 */
function backQuoteContext() {
	if (this.curContext() === tokContexts.qTmpl) this.context.pop();
	else this.context.push(tokContexts.qTmpl);
	this.exprAllowed = false;
}

/**
 * @this {Tokenizer}
 * @param {Borrowed<TokenType>} prevType the token before this one
 * @returns {void}
 */
function starContext(prevType) {
	if (prevType === tokTypes._function) {
		const index = this.context.length - 1;
		this.context[index] =
			this.context[index] === tokContexts.fExpr
				? tokContexts.fExprGen
				: tokContexts.fGen;
	}
	this.exprAllowed = true;
}

/**
 * A name allows an expression after it only where it was `of` or a `yield`
 * that the enclosing generator makes an operator. A parse reads the `of` of a
 * `for` head itself, so there it guesses nothing.
 * @this {Tokenizer}
 * @param {Borrowed<TokenType>} prevType the token before this one
 * @returns {void}
 */
function nameContext(prevType) {
	let allowed = false;
	if (
		this.options.ecmaVersion >= 6 &&
		prevType !== tokTypes.dot &&
		prevType !== tokTypes.questionDot &&
		((this.value === "of" && !this.exprAllowed && !this.parsing) ||
			(this.value === "yield" && this.inGeneratorContext()))
	) {
		allowed = true;
	}
	this.exprAllowed = allowed;
}

tokTypes.parenR.updateContext = closeBraceOrParenContext;

tokTypes.braceR.updateContext = closeBraceOrParenContext;

tokTypes.braceL.updateContext = braceLContext;

tokTypes.dollarBraceL.updateContext = dollarBraceLContext;

tokTypes.parenL.updateContext = parenLContext;

tokTypes.incDec.updateContext = incDecContext;

tokTypes._function.updateContext = functionOrClassContext;

tokTypes._class.updateContext = functionOrClassContext;

tokTypes.colon.updateContext = colonContext;

tokTypes.backQuote.updateContext = backQuoteContext;

tokTypes.star.updateContext = starContext;

tokTypes.name.updateContext = nameContext;

/**
 * @param {string} str numeric literal text (may contain `_` separators)
 * @returns {string} it without its `_` separators
 */
const withoutSeparators = (str) => str.replace(/_/g, "");

/**
 * acorn's `stringToBigInt`, minus the pre-BigInt fallback (every supported
 * Node has `BigInt`).
 * @param {string} str numeric literal text (may contain `_` separators)
 * @returns {CompiledAs<bigint, typeof withoutSeparators>} bigint value; compiled code, with no `BigInt`, keeps the digits
 */
const stringToBigInt = (str) => BigInt(withoutSeparators(str));

/**
 * An `Error` keeps each function on its stack, and so its closure, alive: a
 * module-level one made while a build loads this file would keep that build.
 * @param {string} message the error's message
 * @returns {Error} an error that captured no stack
 */
const errorWithoutStack = (message) => {
	const limit = Error.stackTraceLimit;
	Error.stackTraceLimit = 0;
	try {
		return new Error(message);
	} finally {
		Error.stackTraceLimit = limit;
	}
};

// Mirror of acorn's `INVALID_TEMPLATE_ESCAPE_ERROR`: thrown by the owned
// `invalidStringToken`, caught by identity in the owned `tryReadTemplateToken`.
// An `Error`, as compiled code throws only those; made once, so it is cheap.
const INVALID_TEMPLATE_ESCAPE_ERROR = errorWithoutStack(
	"Invalid template escape"
);

module.exports.INVALID_TEMPLATE_ESCAPE_ERROR = INVALID_TEMPLATE_ESCAPE_ERROR;
module.exports.ParserSourceLocation = ParserSourceLocation;
module.exports.Position = Position;
module.exports.TokContext = TokContext;
module.exports.Token = Token;
module.exports.TokenType = TokenType;
module.exports.Tokenizer = Tokenizer;
module.exports.codePointToString = codePointToString;
module.exports.defaultOptions = defaultOptions;
module.exports.errorWithoutStack = errorWithoutStack;
module.exports.getLineInfo = getLineInfo;
module.exports.getOptions = getOptions;
module.exports.isIdentifierChar = isIdentifierChar;
module.exports.isIdentifierStart = isIdentifierStart;
module.exports.isNewLine = isNewLine;
module.exports.keywordLists = keywordLists;
module.exports.keywordOperatorAt = keywordOperatorAt;
module.exports.keywordTypes = keywordTypes;
module.exports.lineBreak = lineBreak;
module.exports.nextLineBreak = nextLineBreak;
module.exports.nonASCIIwhitespace = nonASCIIwhitespace;
module.exports.radixToNumber = radixToNumber;
module.exports.reservedWords = reservedWords;
module.exports.stringToBigInt = stringToBigInt;
module.exports.stringToNumber = stringToNumber;
module.exports.tokContexts = tokContexts;
module.exports.tokTypes = tokTypes;
module.exports.wordsRegexp = wordsRegexp;
