/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// The specifier scans of CommonJS and ES module sources, which read a file's
// requires and imports without parsing it. Kept apart from the parser, which
// reaches them through `collectCjsRequireSpecifiers` and `collectEsmImportSpecifiers`.

const { isIdentifierChar, isIdentifierStart } = require("./syntax-parser");

/**
 * Whether a UTF-16 unit may continue a name; half of a surrogate pair counts,
 * as outside strings and comments only a name holds one.
 * @param {number} code the UTF-16 unit
 * @returns {boolean} true when it may
 */
const isIdentifierCharUnit = (code) =>
	isIdentifierChar(code) || (code & 0xf800) === 0xd800;

/**
 * Whether a UTF-16 unit may open a name, half of a surrogate pair included.
 * @param {number} code the UTF-16 unit
 * @returns {boolean} true when it may
 */
const isIdentifierStartUnit = (code) =>
	isIdentifierStart(code) || (code & 0xf800) === 0xd800;

/**
 * @typedef {object} SpecifierScanOptions
 * @property {boolean=} typescript whether the source is TypeScript, its erasable syntax read as Node.js's type stripping erases it
 */

const KEYWORDS_BEFORE_REGEXP = new Set([
	"await",
	"case",
	"delete",
	"do",
	"else",
	"in",
	"instanceof",
	"new",
	"of",
	"return",
	"throw",
	"typeof",
	"void",
	"yield"
]);

/**
 * Whether a `/` at this point starts a regexp rather than division, decided by
 * what precedes it: after a value (name, number, `)`, `]`) it divides, after an
 * operator or a keyword it opens a regexp. `)` and `]` are always read as
 * division - telling `if (a) /re/` from `(a) / b` needs paren-context tracking
 * this single pass does not carry.
 * @param {string} source source code
 * @param {number} slash offset of the `/`
 * @returns {boolean} true when a regexp literal starts here
 */
const startsRegExp = (source, slash) => {
	let i = slash - 1;
	while (i >= 0) {
		const code = source.charCodeAt(i);
		if (code === 32 || code === 9 || code === 10 || code === 13) i--;
		else break;
	}
	if (i < 0) return true;
	const code = source.charCodeAt(i);
	if (code === 41 || code === 93) return false;
	if (!isIdentifierCharUnit(code)) return true;
	// a keyword before `/` is an operator position (`return /re/`), a name is not
	let start = i;
	while (start >= 0 && isIdentifierCharUnit(source.charCodeAt(start))) start--;
	return KEYWORDS_BEFORE_REGEXP.has(source.slice(start + 1, i + 1));
};

/**
 * Skips whitespace and comments, returning the next code offset.
 * @param {string} source source code
 * @param {number} i offset to start at
 * @returns {number} offset of the next significant character
 */
const skipTrivia = (source, i) => {
	while (i < source.length) {
		const code = source.charCodeAt(i);
		if (code === 32 || code === 9 || code === 10 || code === 13) {
			i++;
		} else if (code === 47 && source.charCodeAt(i + 1) === 47) {
			const end = source.indexOf("\n", i + 2);
			i = end === -1 ? source.length : end + 1;
		} else if (code === 47 && source.charCodeAt(i + 1) === 42) {
			const end = source.indexOf("*/", i + 2);
			i = end === -1 ? source.length : end + 2;
		} else {
			break;
		}
	}
	return i;
};

/** @type {Map<number, string>} */
const SINGLE_CHARACTER_ESCAPES = new Map([
	[110, "\n"],
	[114, "\r"],
	[116, "\t"],
	[98, "\b"],
	[118, "\v"],
	[102, "\f"]
]);

/**
 * Reads the hex digits of a `\x`/`\u` escape.
 * @param {string} source source code
 * @param {number} i offset of the first digit
 * @param {number} length how many digits to read
 * @returns {number} the code point, or `-1` when a digit is missing
 */
const readHexEscapeValue = (source, i, length) => {
	let value = 0;
	for (let j = i; j < i + length; j++) {
		const digit = Number.parseInt(source[j], 16);
		if (Number.isNaN(digit)) return -1;
		value = value * 16 + digit;
	}
	return value;
};

/**
 * Cooks one escape sequence, sloppy-mode script semantics (legacy octal included).
 * @param {string} source source code
 * @param {number} i offset just past the backslash
 * @returns {{ value: string, end: number } | undefined} the cooked text, or `undefined` when malformed
 */
const readEscape = (source, i) => {
	if (i >= source.length) return;
	const code = source.charCodeAt(i);
	const single = SINGLE_CHARACTER_ESCAPES.get(code);
	if (single !== undefined) return { value: single, end: i + 1 };
	// a line continuation cooks to nothing; `\r\n` counts as one terminator
	if (code === 13) {
		return { value: "", end: i + (source.charCodeAt(i + 1) === 10 ? 2 : 1) };
	} else if (code === 10 || code === 0x2028 || code === 0x2029) {
		return { value: "", end: i + 1 };
	} else if (code === 120) {
		const value = readHexEscapeValue(source, i + 1, 2);
		if (value === -1) return;
		return { value: String.fromCodePoint(value), end: i + 3 };
	} else if (code === 117) {
		if (source.charCodeAt(i + 1) === 123) {
			const end = source.indexOf("}", i + 2);
			if (end === -1 || end === i + 2) return;
			const value = readHexEscapeValue(source, i + 2, end - i - 2);
			if (value === -1 || value > 0x10ffff) return;
			return { value: String.fromCodePoint(value), end: end + 1 };
		}
		const value = readHexEscapeValue(source, i + 1, 4);
		if (value === -1) return;
		return { value: String.fromCodePoint(value), end: i + 5 };
	} else if (code >= 48 && code <= 55) {
		let digits = /** @type {RegExpMatchArray} */ (
			/^[0-7]+/.exec(source.slice(i, i + 3))
		)[0];
		if (Number.parseInt(digits, 8) > 255) digits = digits.slice(0, -1);
		return {
			value: String.fromCharCode(Number.parseInt(digits, 8)),
			end: i + digits.length
		};
	}
	return { value: source[i], end: i + 1 };
};

/**
 * Reads a `'`/`"` string starting at `i`, cooking its escapes the way the ast
 * this replaces did - a `Literal` node carries the cooked value, so a specifier
 * written `"\x2e/a"` is the same dependency as `"./a"`. Templates are not
 * specifiers here: the ast only matched `Literal` nodes.
 * @param {string} source source code
 * @param {number} i offset of the opening quote
 * @returns {{ value: string, end: number } | undefined} the literal
 */
const readStringLiteral = (source, i) => {
	const quote = source.charCodeAt(i);
	if (quote !== 34 && quote !== 39) return;
	for (let j = i + 1; j < source.length; j++) {
		const code = source.charCodeAt(j);
		if (code === 10 || code === 13) return;
		if (code === 92) return readEscapedStringLiteral(source, i, j);
		if (code === quote) return { value: source.slice(i + 1, j), end: j + 1 };
	}
};

/**
 * Continues `readStringLiteral` from its first escape, so the unescaped case
 * stays a single slice.
 * @param {string} source source code
 * @param {number} i offset of the opening quote
 * @param {number} firstEscape offset of the first backslash
 * @returns {{ value: string, end: number } | undefined} the literal
 */
const readEscapedStringLiteral = (source, i, firstEscape) => {
	const quote = source.charCodeAt(i);
	let value = "";
	let segment = i + 1;
	for (let j = firstEscape; j < source.length; j++) {
		const code = source.charCodeAt(j);
		if (code === 10 || code === 13) return;
		if (code === quote) {
			return { value: value + source.slice(segment, j), end: j + 1 };
		}
		if (code !== 92) continue;
		const escape = readEscape(source, j + 1);
		if (escape === undefined) return;
		value += source.slice(segment, j) + escape.value;
		segment = escape.end;
		j = escape.end - 1;
	}
};

/**
 * Scans a template body from `i` (just past a backtick or a `}` resuming one).
 * @param {string} source source code
 * @param {number} i offset inside the template
 * @returns {{ end: number, substitution: boolean }} where the body stops
 */
const skipTemplateBody = (source, i) => {
	for (; i < source.length; i++) {
		const code = source.charCodeAt(i);
		if (code === 92) {
			i++;
		} else if (code === 96) {
			return { end: i, substitution: false };
		} else if (code === 36 && source.charCodeAt(i + 1) === 123) {
			return { end: i + 1, substitution: true };
		}
	}
	return { end: source.length, substitution: false };
};

/**
 * Collects the specifiers of static `require("...")` calls. A scan rather than a
 * parse: it only has to skip what could hide or fake a call - comments, strings,
 * templates and regexps - so it costs one pass and builds no ast. Template
 * substitutions are scanned as the code they are, which is why the brace depth
 * of each open `${` is tracked.
 * @param {string} source source code
 * @param {SpecifierScanOptions=} options how to read the source
 * @returns {Set<string>} required specifiers
 */
const collectCjsRequireSpecifiers = (source, options) => {
	const typescript = options !== undefined && options.typescript === true;
	/** @type {Mutable<Set<string>>} */
	const specifiers = new Set();
	/** @type {Mutable<number[]>} */
	const templateBraceDepths = [];
	let braceDepth = 0;
	// offset of the `require` an `import type A =` names
	let typeRequire = -1;
	for (let i = 0; i < source.length; i++) {
		const code = source.charCodeAt(i);
		if (code === 96) {
			const body = skipTemplateBody(source, i + 1);
			i = body.end;
			if (body.substitution) {
				templateBraceDepths.push(braceDepth);
				braceDepth++;
			}
			continue;
		}
		if (code === 123) {
			braceDepth++;
			continue;
		}
		if (code === 125) {
			braceDepth--;
			if (
				templateBraceDepths.length > 0 &&
				templateBraceDepths[templateBraceDepths.length - 1] === braceDepth
			) {
				templateBraceDepths.pop();
				const body = skipTemplateBody(source, i + 1);
				i = body.end;
				if (body.substitution) {
					templateBraceDepths.push(braceDepth);
					braceDepth++;
				}
			}
			continue;
		}
		if (code === 34 || code === 39) {
			for (i++; i < source.length; i++) {
				const inner = source.charCodeAt(i);
				if (inner === 92) i++;
				else if (inner === code) break;
			}
			continue;
		}
		if (code === 47) {
			const next = source.charCodeAt(i + 1);
			if (next === 47) {
				const end = source.indexOf("\n", i + 2);
				i = end === -1 ? source.length : end;
				continue;
			}
			if (next === 42) {
				const end = source.indexOf("*/", i + 2);
				i = end === -1 ? source.length : end + 1;
				continue;
			}
			if (!startsRegExp(source, i)) continue;
			let inClass = false;
			for (i++; i < source.length; i++) {
				const inner = source.charCodeAt(i);
				if (inner === 92) i++;
				else if (inner === 91) inClass = true;
				else if (inner === 93) inClass = false;
				else if (inner === 10 || (inner === 47 && !inClass)) break;
			}
			continue;
		}
		if (
			typescript &&
			code === 105 &&
			source.startsWith("import", i) &&
			!isIdentifierCharUnit(source.charCodeAt(i + 6)) &&
			(i === 0 || !isIdentifierCharUnit(source.charCodeAt(i - 1)))
		) {
			typeRequire = readTsTypeRequire(source, i + 6);
			continue;
		}
		// `r` of `require`, as a whole word that is not a member access
		if (code !== 114 || !source.startsWith("require", i)) continue;
		if (isIdentifierCharUnit(source.charCodeAt(i + 7))) continue;
		if (i > 0) {
			const before = source.charCodeAt(i - 1);
			if (isIdentifierCharUnit(before)) continue;
			// a dot is a member access, except as the last of a `...` spread
			if (before === 46 && !source.startsWith("...", i - 3)) continue;
		}
		let j = skipTrivia(source, i + 7);
		if (source.charCodeAt(j) !== 40) continue;
		j = skipTrivia(source, j + 1);
		// a cast wraps the specifier in its own parens: `require(/** ... */ ("x"))`
		let parens = 0;
		while (source.charCodeAt(j) === 40) {
			parens++;
			j = skipTrivia(source, j + 1);
		}
		const literal = readStringLiteral(source, j);
		if (literal === undefined) {
			i += 6;
			continue;
		}
		j = skipTrivia(source, literal.end);
		while (parens > 0 && source.charCodeAt(j) === 41) {
			parens--;
			j = skipTrivia(source, j + 1);
		}
		if (parens !== 0 || source.charCodeAt(j) !== 41 || i === typeRequire) {
			i += 6;
			continue;
		}
		specifiers.add(literal.value);
		i = j;
	}
	return specifiers;
};

// What an ES module scan stops at outside template substitutions: a whole
// string, a whole comment, a backtick or `/`. Read with `test()`, which builds
// no match array; the regexp engine skips everything else natively.
const ESM_CODE_TOKEN =
	/"[^"\\]*(?:\\[^][^"\\]*)*"?|'[^'\\]*(?:\\[^][^'\\]*)*'?|\/\/[^\n\r\u2028\u2029]*[\n\r\u2028\u2029]?|\/\*[^*]*\*+(?:[^/*][^*]*\*+)*\/|[`/]/g;
// The same inside a `${ ... }` substitution, plus braces to find its end.
const ESM_SUBSTITUTION_TOKEN =
	/"[^"\\]*(?:\\[^][^"\\]*)*"?|'[^'\\]*(?:\\[^][^'\\]*)*'?|\/\/[^\n\r\u2028\u2029]*[\n\r\u2028\u2029]?|\/\*[^*]*\*+(?:[^/*][^*]*\*+)*\/|[`/{}]/g;
// The common clause shapes up to their specifier's quote, read natively so the
// clause readers below run only for comments, string names or non-ASCII names.
const ESM_IMPORT_CLAUSE =
	/(?:(?:defer|source)\s+)?(?:[\w$]+\s*(?:,\s*)?)?(?:\*\s*as\s+[\w$]+\s*|\{[^}"'/]*\}\s*)?from\s*(?=["'])|(?=["'])/y;
const ESM_EXPORT_CLAUSE =
	/(?:\*\s*(?:as\s+[\w$]+\s*)?|\{[^}"'/]*\}\s*)from\s*(?=["'])/y;
// Whitespace and closed comments between two tokens of a clause.
const ESM_TRIVIA =
	/(?:\s+|\/\/[^\n\r\u2028\u2029]*|\/\*[^*]*\*+(?:[^/*][^*]*\*+)*\/)*/y;
// Where a token of each opens, found only when a keyword may sit inside it.
const ESM_CODE_TOKEN_START = /[`/"']/g;
const ESM_SUBSTITUTION_TOKEN_START = /[`/"'{}]/g;
// A template body after a backtick or a substitution's `}`, up to `` ` `` or `${`.
const ESM_TEMPLATE_REST = /[^`\\$]*(?:(?:\\[^]|\$(?!\{))[^`\\$]*)*(?:`|\$\{)?/y;
// A regexp literal's body and flags, after its opening `/`.
const ESM_REGEXP_REST =
	/[^\\/[\n\r]*(?:(?:\\.|\[[^\]\\\n\r]*(?:\\.[^\]\\\n\r]*)*\]?)[^\\/[\n\r]*)*\/?[\w$]*/y;

const KEYWORDS_BEFORE_STATEMENT_HEAD = new Set(["if", "while", "for", "with"]);
// `break` and `continue` end their statement, so a `/` after them, or after the
// label they name, opens a regexp, as after the keywords `require` scans know.
const KEYWORDS_BEFORE_LABEL = new Set(["break", "continue"]);
const ESM_KEYWORDS_BEFORE_REGEXP = new Set([
	...KEYWORDS_BEFORE_REGEXP,
	...KEYWORDS_BEFORE_LABEL
]);

// One ES module scan's state, module-level so its rare paths stay plain
// functions rather than closures the scan loop inlines and recompiles.
let esmScanSource = "";
// The last comment's end and the significant character before it, so looking
// back from a token can step over the comment.
let esmCommentEnd = -1;
let esmCommentBefore = -1;
// The last regexp literal's end: a `/` right after it divides.
let esmRegExpEnd = -1;
// Brace depth inside substitutions, and the depth each open `${` started at.
let esmBraceDepth = 0;
/** @type {Mutable<number[]>} */
const esmSubstitutionDepths = [];

/**
 * Whether a char code is JavaScript whitespace or a line terminator. No guard
 * skips the rare comparisons: a non-space character runs them all, so none lacks
 * type feedback once optimized.
 * @param {number} code char code
 * @returns {boolean} true for whitespace or a line terminator
 */
const isEsmScanSpace = (code) =>
	code === 32 ||
	(code - 9) >>> 0 <= 4 ||
	code === 0xa0 ||
	code === 0x1680 ||
	(code - 0x2000) >>> 0 <= 10 ||
	code === 0x2028 ||
	code === 0x2029 ||
	code === 0x202f ||
	code === 0x205f ||
	code === 0x3000 ||
	code === 0xfeff;

/**
 * The significant character before a token, stepping over whitespace and the
 * comments the scan passed.
 * @param {number} offset offset of the token
 * @returns {number} offset of that character, `-1` at the start
 */
const esmCodeBefore = (offset) => {
	const source = esmScanSource;
	let i = offset - 1;
	while (i >= 0 && isEsmScanSpace(source.charCodeAt(i))) i--;
	return i === esmCommentEnd - 1 ? esmCommentBefore : i;
};

/**
 * Whether the word ending at `end` is one of `words`, and not a property name.
 * @param {number} end offset of the word's last character
 * @param {Set<string>} words the keywords looked for
 * @returns {boolean} true for one of the keywords
 */
const isEsmKeywordBefore = (end, words) => {
	const source = esmScanSource;
	let start = end;
	while (start > 0 && isIdentifierCharUnit(source.charCodeAt(start - 1))) {
		start--;
	}
	if (end - start > 9 || !words.has(source.slice(start, end + 1))) return false;
	const dot = esmCodeBefore(start);
	return (
		dot < 0 ||
		source.charCodeAt(dot) !== 46 ||
		(dot > 0 && source.charCodeAt(dot - 1) === 46)
	);
};

/**
 * Whether the `)` at `close` ends an `if (...)`-like statement head, after which
 * `/` opens a regexp. Matched backwards, as it is rare.
 * @param {number} close offset of the `)`
 * @returns {boolean} true after `if`, `while`, `for` or `with`
 */
const closesEsmStatementHead = (close) => {
	const source = esmScanSource;
	let level = 0;
	for (let i = close; i >= 0; i--) {
		const code = source.charCodeAt(i);
		if (code === 41) {
			level++;
		} else if (code === 40 && --level === 0) {
			const word = esmCodeBefore(i);
			return (
				word >= 0 &&
				isIdentifierCharUnit(source.charCodeAt(word)) &&
				isEsmKeywordBefore(word, KEYWORDS_BEFORE_STATEMENT_HEAD)
			);
		}
	}
	return false;
};

/**
 * Whether the `/` at `slash`, opening no comment, starts a regexp rather than
 * division, decided by the significant character before it.
 * @param {number} slash offset of the `/`
 * @returns {boolean} true when a regexp literal starts here
 */
const startsEsmRegExp = (slash) => {
	const source = esmScanSource;
	const before = esmCodeBefore(slash);
	if (before < 0) return true;
	const code = source.charCodeAt(before);
	if (code === 41) return closesEsmStatementHead(before);
	// `}` mostly ends a block; `]`, a string and a template end a value
	if (code === 125) return true;
	if (code === 93 || code === 34 || code === 39 || code === 96) return false;
	if (code === 47) return before !== esmRegExpEnd - 1;
	// a postfix `++`/`--` ends a value, any other `+`/`-` is an operator
	if (code === 43 || code === 45) {
		return before === 0 || source.charCodeAt(before - 1) !== code;
	}
	if (!isIdentifierCharUnit(code)) return true;
	if (isEsmKeywordBefore(before, ESM_KEYWORDS_BEFORE_REGEXP)) return true;
	// `break label` and `continue label` end a statement too
	let start = before;
	while (start > 0 && isIdentifierCharUnit(source.charCodeAt(start - 1))) {
		start--;
	}
	const word = esmCodeBefore(start);
	return (
		word >= 0 &&
		isIdentifierCharUnit(source.charCodeAt(word)) &&
		isEsmKeywordBefore(word, KEYWORDS_BEFORE_LABEL)
	);
};

/**
 * Handles a token ending in `/` or a line terminator: records a comment, or
 * steps over an unclosed comment, a regexp literal or a division.
 * @param {number} from where the token regexp started looking
 * @param {number} end offset just past the token
 * @returns {number} where the scan resumes
 */
const skipEsmSlash = (from, end) => {
	const source = esmScanSource;
	// no `/` is code before a token, so the first one opens it
	const start = source.indexOf("/", from);
	if (start < end - 1) {
		esmCommentBefore = esmCodeBefore(start);
		// a line comment's match ends with its line terminator
		esmCommentEnd = source.charCodeAt(end - 1) === 47 ? end : end - 1;
		return end;
	}
	// a closed comment is a token of its own, so this one runs to the end
	if (end < source.length && source.charCodeAt(end) === 42) {
		esmCommentBefore = esmCodeBefore(end - 1);
		const close = source.indexOf("*/", end + 1);
		return (esmCommentEnd = close === -1 ? source.length : close + 2);
	}
	if (!startsEsmRegExp(end - 1)) return end;
	ESM_REGEXP_REST.lastIndex = end;
	ESM_REGEXP_REST.test(source);
	return (esmRegExpEnd = ESM_REGEXP_REST.lastIndex);
};

/**
 * Handles a backtick or, inside a substitution, a brace: reads a template body
 * up to its end or its next `${`, or counts the brace.
 * @param {number} code the character, `` ` ``, `{` or `}`
 * @param {number} end offset just past it
 * @returns {RegExp} the token regexp the scan goes on with, its `lastIndex` set
 */
const skipEsmTemplate = (code, end) => {
	if (code === 123) {
		esmBraceDepth++;
		ESM_SUBSTITUTION_TOKEN.lastIndex = end;
		return ESM_SUBSTITUTION_TOKEN;
	}
	if (code === 125) {
		if (
			esmBraceDepth !== esmSubstitutionDepths[esmSubstitutionDepths.length - 1]
		) {
			esmBraceDepth--;
			ESM_SUBSTITUTION_TOKEN.lastIndex = end;
			return ESM_SUBSTITUTION_TOKEN;
		}
		esmSubstitutionDepths.pop();
	}
	const source = esmScanSource;
	ESM_TEMPLATE_REST.lastIndex = end;
	ESM_TEMPLATE_REST.test(source);
	const stop = ESM_TEMPLATE_REST.lastIndex;
	if (
		stop - 2 >= end &&
		source.charCodeAt(stop - 1) === 123 &&
		source.charCodeAt(stop - 2) === 36
	) {
		esmSubstitutionDepths.push(esmBraceDepth);
	}
	const next =
		esmSubstitutionDepths.length > 0 ? ESM_SUBSTITUTION_TOKEN : ESM_CODE_TOKEN;
	next.lastIndex = stop;
	return next;
};

/**
 * Cooks a template literal without substitutions, as a `TemplateLiteral`'s
 * cooked value: line terminators normalized, no legacy octal escapes.
 * @param {string} source source code
 * @param {number} i offset of the opening backtick
 * @returns {{ value: string, end: number } | undefined} the template, or `undefined` when it holds a substitution or a malformed escape
 */
const readPlainTemplateLiteral = (source, i) => {
	let value = "";
	let segment = i + 1;
	for (let j = i + 1; j < source.length; j++) {
		const code = source.charCodeAt(j);
		if (code === 96) {
			return { value: value + source.slice(segment, j), end: j + 1 };
		}
		if (code === 36 && source.charCodeAt(j + 1) === 123) return;
		if (code === 13) {
			value += `${source.slice(segment, j)}\n`;
			if (source.charCodeAt(j + 1) === 10) j++;
			segment = j + 1;
		} else if (code === 92) {
			const next = source.charCodeAt(j + 1);
			// a template allows `\0` alone, never another digit
			if (next >= 48 && next <= 57) {
				const after = source.charCodeAt(j + 2);
				if (next !== 48 || (after >= 48 && after <= 57)) return;
			}
			const escape = readEscape(source, j + 1);
			if (escape === undefined) return;
			value += source.slice(segment, j) + escape.value;
			segment = escape.end;
			j = escape.end - 1;
		}
	}
};

/**
 * Skips whitespace, every kind JavaScript has, and comments, natively.
 * @param {string} source source code
 * @param {number} i offset to start at
 * @returns {number} offset of the next significant character
 */
const skipEsmTrivia = (source, i) => {
	ESM_TRIVIA.lastIndex = i;
	// past the end the match fails and resets `lastIndex` to 0
	return ESM_TRIVIA.test(source) ? ESM_TRIVIA.lastIndex : i;
};

/**
 * Records a specifier: one any static import reaches stays static.
 * @param {MutablyBorrowed<Map<string, boolean>>} specifiers specifier to whether only `import()` reaches it
 * @param {string} specifier the specifier
 * @param {boolean} dynamic whether `import()` names it
 */
const addEsmSpecifier = (specifiers, specifier, dynamic) => {
	if (!dynamic || !specifiers.has(specifier)) {
		specifiers.set(specifier, dynamic);
	}
};

/**
 * Reads an import or export clause up to its `from "x"`, or a bare `import "x"`;
 * names written as strings (`{ a as "b" }`) are never specifiers.
 * @param {string} source source code
 * @param {number} i offset of the clause
 * @param {MutablyBorrowed<Map<string, boolean>>} specifiers where the specifier goes
 * @param {boolean} bare whether a string at `i` is the specifier
 * @returns {number} where the scan resumes
 */
const readEsmClause = (source, i, specifiers, bare) => {
	for (;;) {
		i = skipEsmTrivia(source, i);
		if (i >= source.length) return i;
		const code = source.charCodeAt(i);
		if (code === 34 || code === 39) {
			const literal = readStringLiteral(source, i);
			if (literal === undefined) return i;
			// past the start, a string is a name: `export * as "a" from "b"`
			if (!bare) {
				i = literal.end;
				continue;
			}
			addEsmSpecifier(specifiers, literal.value, false);
			return literal.end;
		}
		if (code === 123) {
			for (i++; i < source.length; i++) {
				const inner = source.charCodeAt(i);
				if (inner === 125) break;
				if (inner === 34 || inner === 39) {
					const literal = readStringLiteral(source, i);
					if (literal !== undefined) i = literal.end - 1;
				} else if (inner === 47) {
					// past a comment; a lone `/` is stepped over like any character
					const next = skipEsmTrivia(source, i);
					if (next > i) i = next - 1;
				} else if (inner === 92 && source.charCodeAt(i + 1) === 117) {
					const escape = readEscape(source, i + 1);
					if (escape !== undefined) i = escape.end - 1;
				}
			}
			i++;
		} else if (code === 42 || code === 44) {
			i++;
		} else if (
			isIdentifierCharUnit(code) ||
			(code === 92 && source.charCodeAt(i + 1) === 117)
		) {
			// a name may spell any of its characters as a `\u` escape
			let end = i;
			while (end < source.length) {
				const inner = source.charCodeAt(end);
				if (isIdentifierCharUnit(inner)) {
					end++;
				} else if (inner === 92 && source.charCodeAt(end + 1) === 117) {
					const escape = readEscape(source, end + 1);
					if (escape === undefined) break;
					end = escape.end;
				} else {
					break;
				}
			}
			if (end === i) return i;
			if (end - i === 4 && source.startsWith("from", i)) {
				const literal = readStringLiteral(source, skipEsmTrivia(source, end));
				if (literal !== undefined) {
					addEsmSpecifier(specifiers, literal.value, false);
					return literal.end;
				}
			}
			i = end;
		} else {
			return i;
		}
		bare = false;
	}
};

/**
 * Reads what follows `import`: `import.meta`, a dynamic import or a declaration.
 * @param {string} source source code
 * @param {number} end offset just past `import`
 * @param {MutablyBorrowed<Map<string, boolean>>} specifiers where the specifier goes
 * @returns {number} where the scan resumes
 */
const readEsmImport = (source, end, specifiers) => {
	const i = skipEsmTrivia(source, end);
	const code = source.charCodeAt(i);
	if (code === 46) {
		// `import.defer("a")` and `import.source("a")` load a module too
		const phase = skipEsmTrivia(source, i + 1);
		const length = source.startsWith("defer", phase)
			? 5
			: source.startsWith("source", phase)
				? 6
				: 0;
		if (
			length !== 0 &&
			!isIdentifierCharUnit(source.charCodeAt(phase + length))
		) {
			const paren = skipEsmTrivia(source, phase + length);
			if (source.charCodeAt(paren) === 40) {
				return readEsmDynamicImport(source, paren, specifiers);
			}
		}
		return i + 1;
	}
	if (code !== 40) {
		ESM_IMPORT_CLAUSE.lastIndex = i;
		if (ESM_IMPORT_CLAUSE.test(source)) {
			const literal = readStringLiteral(source, ESM_IMPORT_CLAUSE.lastIndex);
			if (literal !== undefined) {
				addEsmSpecifier(specifiers, literal.value, false);
				return literal.end;
			}
		}
		return readEsmClause(source, i, specifiers, true);
	}
	return readEsmDynamicImport(source, i, specifiers);
};

/**
 * Reads a dynamic import's argument, recording it where it is a literal.
 * @param {string} source source code
 * @param {number} paren offset of its `(`
 * @param {MutablyBorrowed<Map<string, boolean>>} specifiers where the specifier goes
 * @returns {number} where the scan resumes: inside the parens, as the argument is code
 */
const readEsmDynamicImport = (source, paren, specifiers) => {
	let start = skipEsmTrivia(source, paren + 1);
	// a parenthesized specifier is the same specifier: `import(("a"))`
	let parens = 0;
	while (source.charCodeAt(start) === 40) {
		parens++;
		start = skipEsmTrivia(source, start + 1);
	}
	const literal =
		source.charCodeAt(start) === 96
			? readPlainTemplateLiteral(source, start)
			: readStringLiteral(source, start);
	if (literal !== undefined) {
		let after = skipEsmTrivia(source, literal.end);
		while (parens > 0 && source.charCodeAt(after) === 41) {
			parens--;
			after = skipEsmTrivia(source, after + 1);
		}
		// `import("a" + b)` names no specifier; options may follow a `,`
		const code = source.charCodeAt(after);
		if (parens === 0 && (code === 41 || code === 44)) {
			addEsmSpecifier(specifiers, literal.value, true);
		}
	}
	return paren + 1;
};

/**
 * Reads what follows `export`: only `export * from` and `export { ... } from`
 * name a specifier.
 * @param {string} source source code
 * @param {number} end offset just past `export`
 * @param {MutablyBorrowed<Map<string, boolean>>} specifiers where the specifier goes
 * @returns {number} where the scan resumes
 */
const readEsmExport = (source, end, specifiers) => {
	const i = skipEsmTrivia(source, end);
	const code = source.charCodeAt(i);
	if (code !== 42 && code !== 123) return i;
	ESM_EXPORT_CLAUSE.lastIndex = i;
	if (ESM_EXPORT_CLAUSE.test(source)) {
		const literal = readStringLiteral(source, ESM_EXPORT_CLAUSE.lastIndex);
		if (literal !== undefined) {
			addEsmSpecifier(specifiers, literal.value, false);
			return literal.end;
		}
	}
	if (code === 123) {
		let close = i + 1;
		for (; close < source.length; close++) {
			const inner = source.charCodeAt(close);
			if (inner === 125) break;
			if (inner === 34 || inner === 39) {
				const literal = readStringLiteral(source, close);
				if (literal !== undefined) close = literal.end - 1;
			} else if (inner === 47) {
				// a comment may hold a `}`: `{ /** @type {T} */ a }`
				const next = skipEsmTrivia(source, close);
				if (next > close) close = next - 1;
			} else if (inner === 92 && source.charCodeAt(close + 1) === 117) {
				const escape = readEscape(source, close + 1);
				if (escape !== undefined) close = escape.end - 1;
			}
		}
		const from = skipEsmTrivia(source, close + 1);
		if (
			!source.startsWith("from", from) ||
			isIdentifierCharUnit(source.charCodeAt(from + 4))
		) {
			return close + 1;
		}
	}
	return readEsmClause(source, i, specifiers, false);
};

/**
 * Where the token a scan matched from `from` to `end` opens.
 * @param {RegExp} token the token regexp that matched it
 * @param {number} from where the match started looking
 * @param {number} end where the token ends
 * @returns {number} offset of its first character
 */
const esmTokenStart = (token, from, end) => {
	const start =
		token === ESM_CODE_TOKEN
			? ESM_CODE_TOKEN_START
			: ESM_SUBSTITUTION_TOKEN_START;
	start.lastIndex = from;
	return start.test(esmScanSource) ? start.lastIndex - 1 : end;
};

/**
 * Handles `import` or `export` ending at `end`, unless it is part of a longer
 * name or a property name.
 * @param {number} end offset just past the keyword
 * @param {MutablyBorrowed<Map<string, boolean>>} specifiers where the specifier goes
 * @returns {number} where the scan resumes
 */
const readEsmKeyword = (end, specifiers) => {
	const source = esmScanSource;
	const start = end - 6;
	if (start > 0 && isIdentifierCharUnit(source.charCodeAt(start - 1))) {
		return end;
	}
	if (end < source.length && isIdentifierCharUnit(source.charCodeAt(end))) {
		return end;
	}
	const dot = esmCodeBefore(start);
	if (
		dot >= 0 &&
		source.charCodeAt(dot) === 46 &&
		(dot === 0 || source.charCodeAt(dot - 1) !== 46)
	) {
		return end;
	}
	return source.charCodeAt(start) === 105
		? readEsmImport(source, end, specifiers)
		: readEsmExport(source, end, specifiers);
};

/**
 * Collects the specifiers of an ES module's imports, re-exports and literal
 * `import()` calls. A scan rather than a parse, as `collectCjsRequireSpecifiers` is: it steps over comments, strings, templates and regexps and reads only what follows `import` and `export`.
 * @param {string} source source code
 * @param {SpecifierScanOptions=} options how to read the source
 * @returns {Map<string, boolean>} each specifier, mapped to whether only `import()` names it
 */
const collectEsmImportSpecifiers = (source, options) => {
	if (options !== undefined && options.typescript === true) {
		return collectTypeScriptEsmSpecifiers(source);
	}
	/** @type {Map<string, boolean>} */
	const specifiers = new Map();
	esmScanSource = source;
	esmCommentEnd = esmCommentBefore = esmRegExpEnd = -1;
	esmBraceDepth = 0;
	esmSubstitutionDepths.length = 0;
	let token = ESM_CODE_TOKEN;
	token.lastIndex = 0;
	if (source.startsWith("#!")) {
		const end = source.indexOf("\n");
		token.lastIndex = end === -1 ? source.length : end;
	}
	// Keywords are found natively too; one before the next token is in code,
	// one a token stepped over is searched for again past it.
	let nextImport = source.indexOf("import", token.lastIndex);
	let nextExport = source.indexOf("export", token.lastIndex);
	for (;;) {
		const from = token.lastIndex;
		const found = token.test(source);
		const end = found ? token.lastIndex : source.length;
		const keyword =
			nextExport === -1 || (nextImport !== -1 && nextImport < nextExport)
				? nextImport
				: nextExport;
		if (
			keyword !== -1 &&
			keyword < end &&
			keyword < esmTokenStart(token, from, end)
		) {
			token.lastIndex = readEsmKeyword(keyword + 6, specifiers);
		} else if (!found) {
			break;
		} else {
			// a string or a comment is stepped over by the match itself; a line
			// comment's match ends with its line terminator, a block comment's
			// with `*/`, after the `/` it opens with
			const code = source.charCodeAt(end - 1);
			if (
				code === 47 ||
				code === 10 ||
				code === 13 ||
				code === 0x2028 ||
				code === 0x2029
			) {
				token.lastIndex = skipEsmSlash(from, end);
			} else if (code === 96 || code === 123 || code === 125) {
				token = skipEsmTemplate(code, end);
			}
		}
		const resume = token.lastIndex;
		if (nextImport !== -1 && nextImport < resume) {
			nextImport = source.indexOf("import", resume);
		}
		if (nextExport !== -1 && nextExport < resume) {
			nextExport = source.indexOf("export", resume);
		}
	}
	esmScanSource = "";
	return specifiers;
};

// The TypeScript scan: a walk over the code Node.js's type stripping keeps,
// stepping over each type as it starts, so an `import("a")` it reaches is code.
// Frames hold what a `:` means inside each bracket.
const FRAME_BLOCK = 0;
const FRAME_OBJECT = 1;
const FRAME_CLASS = 2;
const FRAME_PAREN = 3;
const FRAME_BRACKET = 4;
const FRAME_SUBSTITUTION = 5;

// What the previous token leaves the walk expecting.
const TOKEN_START = 0;
const TOKEN_VALUE = 1;
const TOKEN_OPERATOR = 2;

// `prevCode` of a token that ends a type the walk stepped over.
const CODE_TYPE_END = -1;

const LINE_TERMINATOR = /[\n\r\u2028\u2029]/;
const TS_DECLARATION_KEYWORDS = new Set(["let", "const", "var", "using"]);
const TS_OPERATOR_KEYWORDS = new Set([
	"await",
	"delete",
	"extends",
	"in",
	"instanceof",
	"new",
	"of",
	"return",
	"throw",
	"typeof",
	"void",
	"yield"
]);
const TS_STATEMENT_KEYWORDS = new Set(["do", "else", "finally", "try"]);
const TS_TYPE_PREFIXES = new Set([
	"abstract",
	"asserts",
	"infer",
	"keyof",
	"new",
	"readonly",
	"typeof",
	"unique"
]);

/**
 * @typedef {object} TsFrame
 * @property {number} kind what the bracket opens, a `FRAME_*`
 * @property {number} ternary `?` of conditionals waiting for their `:`
 * @property {boolean} casePending whether a `case` waits for its `:`
 * @property {boolean} declaration whether a `let`, `const` or `var` list runs
 * @property {boolean} classPending whether a class head waits for its body
 * @property {boolean} initializer whether a class field's initializer runs
 * @property {boolean} head whether the parens are an `if (...)`-like head
 * @property {boolean} expression whether the parameters or body are a function expression's
 */

/**
 * @param {number} kind what the bracket opens, a `FRAME_*`
 * @param {boolean} head whether the parens are an `if (...)`-like head
 * @returns {TsFrame} a frame
 */
const createTsFrame = (kind, head) => ({
	kind,
	ternary: 0,
	casePending: false,
	declaration: false,
	classPending: false,
	initializer: false,
	head,
	expression: false
});

/**
 * @param {string} source source code
 * @param {number} i offset of a name
 * @returns {number} offset past it
 */
const readTsWordEnd = (source, i) => {
	while (i < source.length && isIdentifierCharUnit(source.charCodeAt(i))) i++;
	return i;
};

/**
 * Reads `type A =` after `import`, comments included, as `import type A =
 * require("a")` names a module only Node.js's type stripping erases.
 * @param {string} source source code
 * @param {number} i offset just past `import`
 * @returns {number} offset where its `require` starts, -1 where it is no such import
 */
const readTsTypeRequire = (source, i) => {
	const type = skipTrivia(source, i);
	if (
		!source.startsWith("type", type) ||
		isIdentifierCharUnit(source.charCodeAt(type + 4))
	) {
		return -1;
	}
	const name = skipTrivia(source, type + 4);
	const nameEnd = readTsWordEnd(source, name);
	if (nameEnd === name) return -1;
	const equals = skipTrivia(source, nameEnd);
	if (source.charCodeAt(equals) !== 61) return -1;
	return skipTrivia(source, equals + 1);
};

/**
 * Steps over a `'`/`"` string; an unterminated one ends at its line.
 * @param {string} source source code
 * @param {number} i offset of the quote
 * @returns {number} offset past the string
 */
const skipTsString = (source, i) => {
	const quote = source.charCodeAt(i);
	for (i++; i < source.length; i++) {
		const code = source.charCodeAt(i);
		if (code === 92) i++;
		else if (code === quote) return i + 1;
		else if (code === 10 || code === 13) return i;
	}
	return i;
};

/**
 * Steps over a template inside a type, its substitutions as groups.
 * @param {string} source source code
 * @param {number} i offset of the backtick
 * @returns {number} offset past the template, -1 where it never closes
 */
const skipTsTemplate = (source, i) => {
	let body = skipTemplateBody(source, i + 1);
	while (body.substitution) {
		const end = skipTsGroup(source, body.end);
		if (end < 0) return -1;
		body = skipTemplateBody(source, end);
	}
	return body.end < source.length ? body.end + 1 : -1;
};

/**
 * Steps over a bracketed group of types: `(...)`, `[...]` or `{...}`.
 * @param {string} source source code
 * @param {number} i offset of the opening bracket
 * @returns {number} offset past the closing bracket, -1 where it never closes
 */
const skipTsGroup = (source, i) => {
	let depth = 0;
	while (i < source.length) {
		i = skipEsmTrivia(source, i);
		const code = source.charCodeAt(i);
		if (code === 40 || code === 91 || code === 123) {
			depth++;
			i++;
		} else if (code === 41 || code === 93 || code === 125) {
			i++;
			if (--depth === 0) return i;
		} else if (code === 34 || code === 39) {
			i = skipTsString(source, i);
		} else if (code === 96) {
			i = skipTsTemplate(source, i);
			if (i < 0) return -1;
		} else {
			i++;
		}
	}
	return -1;
};

// The last `<...>` probe that failed: a later probe starting past its last `>`,
// group or template and before where it failed reads a part of the same
// tokens, so it fails too. This keeps `a < b < c < ...` linear.
/** @type {string | undefined} */
let angleFailureSource;
let angleFailureBoundary = 0;
let angleFailureEnd = -1;
let angleFailureStrict = false;

/**
 * Records a failed `<...>` probe for `skipTsAngle`.
 * @param {string} source source code
 * @param {number} boundary offset past its last `>`, group or template
 * @param {number} end offset where it failed
 * @param {boolean} strict whether it refused operators no type holds
 * @returns {number} -1
 */
const failTsAngle = (source, boundary, end, strict) => {
	angleFailureSource = source;
	angleFailureBoundary = boundary;
	angleFailureEnd = end;
	angleFailureStrict = strict;
	return -1;
};

/**
 * Whether an operator at `i` is one no type holds, as in `a < b && c > d`.
 * @param {number} code char code at `i`
 * @param {number} next char code after it
 * @returns {boolean} true for one
 */
const isTsRefusedOperator = (code, next) =>
	code === 61 ||
	code === 33 ||
	code === 43 ||
	code === 42 ||
	code === 47 ||
	code === 37 ||
	code === 94 ||
	code === 126 ||
	code === 64 ||
	code === 35 ||
	((code === 38 || code === 124) && next === code);

/**
 * Whether a `(` calls what stands before it, `f(a)` or `g()(a)`, which no type
 * does; `import("a")`, `keyof (A)` and `T extends (A)` are types.
 * @param {string} source source code
 * @param {number} open offset of the `(`
 * @returns {boolean} true for a call
 */
const isTsCall = (source, open) => {
	let end = open;
	let code = source.charCodeAt(end - 1);
	while (code === 32 || code === 9 || code === 10 || code === 13) {
		code = source.charCodeAt(--end - 1);
	}
	if (code === 41 || code === 93) return true;
	if (!isIdentifierCharUnit(code)) return false;
	let start = end - 1;
	while (start > 0 && isIdentifierCharUnit(source.charCodeAt(start - 1))) {
		start--;
	}
	const word = source.slice(start, end);
	return (
		word !== "import" &&
		word !== "extends" &&
		word !== "is" &&
		!TS_TYPE_PREFIXES.has(word)
	);
};

/**
 * Whether parens read in a strict `<...>` hold a type: a function type's
 * parameters before `=>`, or one type with no `,` or operator no type holds.
 * @param {string} source source code
 * @param {number} open offset of the `(`
 * @param {number} end offset past the `)`
 * @returns {boolean} true for a type
 */
const isTsParenthesizedType = (source, open, end) => {
	const after = skipEsmTrivia(source, end);
	if (source.charCodeAt(after) === 61 && source.charCodeAt(after + 1) === 62) {
		return true;
	}
	let i = skipEsmTrivia(source, open + 1);
	while (i < end - 1) {
		const code = source.charCodeAt(i);
		const next = source.charCodeAt(i + 1);
		if (code === 61 && next === 62) {
			i += 2;
		} else if (
			code === 44 ||
			isTsRefusedOperator(code, next) ||
			(code === 40 && isTsCall(source, i))
		) {
			return false;
		} else if (code === 40 || code === 91 || code === 123) {
			i = skipTsGroup(source, i);
		} else if (code === 34 || code === 39) {
			i = skipTsString(source, i);
		} else if (code === 96) {
			i = skipTsTemplate(source, i);
		} else {
			i++;
		}
		i = skipEsmTrivia(source, i);
	}
	return true;
};

/**
 * Steps over type parameters or arguments, `<...>`. Strict, it refuses what no
 * type holds, so `a < b && c > d` stays a comparison.
 * @param {string} source source code
 * @param {number} i offset of the `<`
 * @param {boolean} strict whether to refuse an operator no type holds
 * @returns {number} offset past the `>`, -1 where it is no type list
 */
const skipTsAngle = (source, i, strict) => {
	if (
		i > angleFailureBoundary &&
		i < angleFailureEnd &&
		(strict || !angleFailureStrict) &&
		source === angleFailureSource
	) {
		return -1;
	}
	let boundary = i;
	let depth = 0;
	while (i < source.length) {
		i = skipEsmTrivia(source, i);
		const code = source.charCodeAt(i);
		const next = source.charCodeAt(i + 1);
		if (code === 60) {
			depth++;
			i++;
		} else if (code === 62) {
			i++;
			if (--depth === 0) return i;
			boundary = i;
		} else if (code === 61 && next === 62) {
			i += 2;
		} else if (code === 40 || code === 91 || code === 123) {
			const end = skipTsGroup(source, i);
			if (end < 0) return failTsAngle(source, boundary, source.length, strict);
			if (
				strict &&
				code === 40 &&
				(isTsCall(source, i) || !isTsParenthesizedType(source, i, end))
			) {
				return failTsAngle(source, boundary, i, strict);
			}
			i = end;
			boundary = i;
		} else if (code === 34 || code === 39) {
			i = skipTsString(source, i);
		} else if (code === 96) {
			i = skipTsTemplate(source, i);
			if (i < 0) return failTsAngle(source, boundary, source.length, strict);
			boundary = i;
		} else if (
			code === 59 ||
			code === 41 ||
			code === 93 ||
			code === 125 ||
			(strict && isTsRefusedOperator(code, next))
		) {
			return failTsAngle(source, boundary, i, strict);
		} else {
			i++;
		}
	}
	return failTsAngle(source, boundary, source.length, strict);
};

/**
 * Whether a type operand starts at `i`, after a prefix such as `keyof`.
 * @param {string} source source code
 * @param {number} i offset to look at
 * @returns {boolean} true where an operand follows
 */
const startsTsOperand = (source, i) => {
	const code = source.charCodeAt(skipEsmTrivia(source, i));
	return (
		isIdentifierStartUnit(code) ||
		code === 40 ||
		code === 60 ||
		code === 91 ||
		code === 123 ||
		code === 34 ||
		code === 39 ||
		code === 96 ||
		(code >= 48 && code <= 57)
	);
};

/**
 * Steps over a type: an annotation, the target of `as` or `satisfies`, or a
 * type alias's right side. It stops where code resumes.
 * @param {string} source source code
 * @param {number} i offset where the type starts
 * @returns {number} offset past the type, -1 where none starts
 */
const skipTsType = (source, i) => {
	let operand = true;
	let pendingExtends = 0;
	let conditionals = 0;
	for (;;) {
		const start = skipEsmTrivia(source, i);
		if (start >= source.length) return operand ? -1 : i;
		const code = source.charCodeAt(start);
		const next = source.charCodeAt(start + 1);
		if (operand) {
			if (code === 124 || code === 38) {
				i = start + 1;
			} else if (isIdentifierStartUnit(code)) {
				const end = readTsWordEnd(source, start);
				const word = source.slice(start, end);
				i = end;
				if (TS_TYPE_PREFIXES.has(word) && startsTsOperand(source, end)) {
					continue;
				}
				if (word === "import") {
					const paren = skipEsmTrivia(source, end);
					if (source.charCodeAt(paren) !== 40) return -1;
					i = skipTsGroup(source, paren);
					if (i < 0) return -1;
				}
				operand = false;
			} else if (code === 40) {
				i = skipTsGroup(source, start);
				if (i < 0) return -1;
				const arrow = skipEsmTrivia(source, i);
				if (source.startsWith("=>", arrow)) i = arrow + 2;
				else operand = false;
			} else if (code === 91 || code === 123) {
				i = skipTsGroup(source, start);
				if (i < 0) return -1;
				operand = false;
			} else if (code === 60) {
				i = skipTsAngle(source, start, false);
				if (i < 0) return -1;
			} else if (code === 34 || code === 39) {
				i = skipTsString(source, start);
				operand = false;
			} else if (code === 96) {
				i = skipTsTemplate(source, start);
				if (i < 0) return -1;
				operand = false;
			} else if ((code >= 48 && code <= 57) || (code === 45 && next >= 48)) {
				i = start + 1;
				while (
					i < source.length &&
					(isIdentifierCharUnit(source.charCodeAt(i)) ||
						source.charCodeAt(i) === 46)
				) {
					i++;
				}
				operand = false;
			} else {
				return -1;
			}
			continue;
		}
		const newline = LINE_TERMINATOR.test(source.slice(i, start));
		if (code === 46 && next !== 46) {
			i = readTsWordEnd(source, skipEsmTrivia(source, start + 1));
		} else if (!newline && (code === 91 || (code === 60 && next !== 61))) {
			const end =
				code === 91
					? skipTsGroup(source, start)
					: skipTsAngle(source, start, false);
			if (end < 0) return i;
			i = end;
		} else if (
			(code === 124 && next !== 124 && next !== 61) ||
			(code === 38 && next !== 38 && next !== 61)
		) {
			i = start + 1;
			operand = true;
		} else if (!newline && isIdentifierStartUnit(code)) {
			const end = readTsWordEnd(source, start);
			const word = source.slice(start, end);
			if (word === "extends") pendingExtends++;
			else if (word !== "is") return i;
			i = end;
			operand = true;
		} else if (pendingExtends > 0 && code === 63 && next !== 46) {
			pendingExtends--;
			conditionals++;
			i = start + 1;
			operand = true;
		} else if (conditionals > 0 && code === 58) {
			conditionals--;
			i = start + 1;
			operand = true;
		} else {
			return i;
		}
	}
};

/**
 * Steps over an ambient declaration after `declare`: up to its `;`, its body's
 * `}` or the line break that ends it.
 * @param {string} source source code
 * @param {number} i offset just past `declare`
 * @returns {number} offset past the declaration
 */
const skipTsDeclare = (source, i) => {
	let last = 0;
	while (i < source.length) {
		const start = skipEsmTrivia(source, i);
		if (start >= source.length) return start;
		const code = source.charCodeAt(start);
		if (
			last !== 0 &&
			LINE_TERMINATOR.test(source.slice(i, start)) &&
			!isTsContinuation(last) &&
			!isTsContinuation(code)
		) {
			return i;
		}
		if (code === 59) return start + 1;
		if (code === 123 && !isTsTypeBrace(source, i, last)) {
			const end = skipTsGroup(source, start);
			return end < 0 ? source.length : end;
		}
		if (code === 40 || code === 91 || code === 123) {
			i = skipTsGroup(source, start);
			if (i < 0) return source.length;
		} else if (code === 60) {
			i = skipTsAngle(source, start, false);
			if (i < 0) i = start + 1;
		} else if (code === 34 || code === 39) {
			i = skipTsString(source, start);
		} else if (isIdentifierCharUnit(code)) {
			i = readTsWordEnd(source, start);
		} else {
			i = start + 1;
		}
		last = source.charCodeAt(i - 1);
	}
	return i;
};

/**
 * Whether a `{` in an ambient declaration opens an object type, `let a: {}`,
 * rather than its body, `namespace A {}`.
 * @param {string} source source code
 * @param {number} i offset past the token before the `{`
 * @param {number} last that token's last char code
 * @returns {boolean} true for an object type
 */
const isTsTypeBrace = (source, i, last) =>
	last === 58 ||
	last === 124 ||
	last === 38 ||
	last === 44 ||
	last === 60 ||
	last === 63 ||
	last === 61 ||
	(last === 62 && source.charCodeAt(i - 2) === 61);

/**
 * Whether a declaration runs on past a line break at this character.
 * @param {number} code char code before or after the line break
 * @returns {boolean} true for one that joins two lines
 */
const isTsContinuation = (code) =>
	code === 44 ||
	code === 58 ||
	code === 61 ||
	code === 124 ||
	code === 38 ||
	code === 46 ||
	code === 60 ||
	code === 62 ||
	code === 63 ||
	code === 40;

/**
 * Steps over an `interface` after its keyword: its name, type parameters,
 * `extends` list and body.
 * @param {string} source source code
 * @param {number} i offset just past `interface`
 * @returns {number} offset past the body, -1 where it is no interface
 */
const skipTsInterface = (source, i) => {
	const name = skipEsmTrivia(source, i);
	if (
		LINE_TERMINATOR.test(source.slice(i, name)) ||
		!isIdentifierStartUnit(source.charCodeAt(name))
	) {
		return -1;
	}
	let at = skipEsmTrivia(source, readTsWordEnd(source, name));
	if (source.charCodeAt(at) === 60) {
		at = skipTsAngle(source, at, false);
		if (at < 0) return -1;
		at = skipEsmTrivia(source, at);
	}
	if (
		source.startsWith("extends", at) &&
		!isIdentifierCharUnit(source.charCodeAt(at + 7))
	) {
		at += 7;
		for (;;) {
			at = skipTsType(source, at);
			if (at < 0) return -1;
			at = skipEsmTrivia(source, at);
			if (source.charCodeAt(at) !== 44) break;
			at++;
		}
	}
	return source.charCodeAt(at) === 123 ? skipTsGroup(source, at) : -1;
};

/**
 * Steps over a type alias after `type`: `type A<T> = ...`.
 * @param {string} source source code
 * @param {number} i offset just past `type`
 * @returns {number} offset past its type, -1 where `type` is a name
 */
const skipTsTypeAlias = (source, i) => {
	const name = skipEsmTrivia(source, i);
	if (
		LINE_TERMINATOR.test(source.slice(i, name)) ||
		!isIdentifierStartUnit(source.charCodeAt(name))
	) {
		return -1;
	}
	let at = skipEsmTrivia(source, readTsWordEnd(source, name));
	if (source.charCodeAt(at) === 60) {
		at = skipTsAngle(source, at, false);
		if (at < 0) return -1;
		at = skipEsmTrivia(source, at);
	}
	const next = source.charCodeAt(at + 1);
	if (source.charCodeAt(at) !== 61 || next === 61 || next === 62) return -1;
	return skipTsType(source, at + 1);
};

/**
 * Whether the clause at `i` is a TypeScript type-only import (`import type A`,
 * `import type { A }`, `import type * as A`), which Node erases before running.
 * `import type from "a"` and `import type, { a } from "a"` bind a value named `type`.
 * @param {string} source source code
 * @param {number} i offset of the clause
 * @returns {boolean} true when the import names only types
 */
const isTypeOnlyImport = (source, i) => {
	if (
		!source.startsWith("type", i) ||
		isIdentifierCharUnit(source.charCodeAt(i + 4))
	) {
		return false;
	}
	const next = skipEsmTrivia(source, i + 4);
	const code = source.charCodeAt(next);
	if (code === 123 || code === 42) return true;
	if (!isIdentifierCharUnit(code)) return false;
	const end = readTsWordEnd(source, next);
	if (end - next !== 4 || !source.startsWith("from", next)) return true;
	// `import type from from "a"` imports the type `from`
	const after = source.charCodeAt(skipEsmTrivia(source, end));
	return after !== 34 && after !== 39;
};

// `import A = require("a")` and `import type A = ...`, which Node.js refuses or erases
const TS_IMPORT_EQUALS = /(?:type\s+)?[\w$]+\s*=(?![=>])/y;

/**
 * Collects the specifiers of a TypeScript ES module's imports, re-exports and
 * literal `import()` calls, as `collectEsmImportSpecifiers` does for the code
 * Node.js's type stripping keeps: each type is stepped over, never read.
 * @param {string} source TypeScript source code
 * @returns {Map<string, boolean>} each specifier, mapped to whether only `import()` names it
 */
const collectTypeScriptEsmSpecifiers = (source) => {
	/** @type {Map<string, boolean>} */
	const specifiers = new Map();
	/** @type {Map<string, boolean>} */
	const erased = new Map();
	/** @type {TsFrame[]} */
	const frames = [createTsFrame(FRAME_BLOCK, false)];
	let frame = frames[0];
	let prevKind = TOKEN_START;
	let beforePrevKind = TOKEN_START;
	let prevCode = 0;
	let prevWord = "";
	let prevEnd = 0;
	let beforePrevCode = 0;
	let beforePrevWord = "";
	let pendingHead = false;
	let pendingFunction = false;
	// a function expression's body closes as a value: `function () {} / a`
	let pendingExpression = false;
	let bodyExpression = false;
	let i = source.startsWith("#!") ? readTsLineEnd(source) : 0;

	/**
	 * @param {number} kind the token's kind
	 * @param {number} code its last character, or `CODE_TYPE_END`
	 * @param {string} word its text where it is a name
	 * @param {number} end offset past it
	 */
	const token = (kind, code, word, end) => {
		beforePrevKind = prevKind;
		beforePrevCode = prevCode;
		beforePrevWord = prevWord;
		prevKind = kind;
		prevCode = code;
		prevWord = word;
		prevEnd = end;
		i = end;
	};
	/**
	 * @param {number} kind what the bracket opens
	 * @param {boolean} head whether the parens are an `if (...)`-like head
	 */
	const push = (kind, head) => {
		frame = createTsFrame(kind, head);
		frames.push(frame);
	};
	/** @returns {TsFrame} the frame closed */
	const pop = () => {
		const closed = frame;
		if (frames.length > 1) frames.pop();
		frame = frames[frames.length - 1];
		return closed;
	};

	while (i < source.length) {
		const start = skipEsmTrivia(source, i);
		if (start >= source.length) break;
		const code = source.charCodeAt(start);
		const next = source.charCodeAt(start + 1);
		if (isIdentifierStartUnit(code) || code === 35) {
			const end = readTsWordEnd(source, start + 1);
			const word = code === 35 ? "" : source.slice(start, end);
			if (prevCode === 46 && prevWord === ".") {
				token(TOKEN_VALUE, 0, "", end);
				continue;
			}
			if (
				frame.initializer &&
				prevKind === TOKEN_VALUE &&
				!TS_OPERATOR_KEYWORDS.has(word) &&
				hasTsLineBreak(source, prevEnd, start)
			) {
				// a name starting a line after a value starts the next member
				frame.initializer = false;
			}
			const statement =
				frame.kind === FRAME_BLOCK &&
				(prevKind === TOKEN_START ||
					(prevKind === TOKEN_VALUE && hasTsLineBreak(source, prevEnd, start)));
			switch (word) {
				case "import": {
					const at = skipEsmTrivia(source, end);
					const after = source.charCodeAt(at);
					if (after === 40 || after === 46) {
						readEsmImport(source, end, specifiers);
						token(TOKEN_VALUE, 0, "", end);
						continue;
					}
					TS_IMPORT_EQUALS.lastIndex = at;
					if (TS_IMPORT_EQUALS.test(source)) {
						token(TOKEN_OPERATOR, 61, "", TS_IMPORT_EQUALS.lastIndex);
						continue;
					}
					const resume = readEsmImport(
						source,
						end,
						isTypeOnlyImport(source, at) ? erased : specifiers
					);
					token(TOKEN_START, 0, "", Math.max(resume, end));
					continue;
				}
				case "export": {
					const at = skipEsmTrivia(source, end);
					if (
						source.startsWith("type", at) &&
						!isIdentifierCharUnit(source.charCodeAt(at + 4))
					) {
						const after = source.charCodeAt(skipEsmTrivia(source, at + 4));
						if (after === 123 || after === 42) {
							token(TOKEN_START, 0, "", readEsmExport(source, at + 4, erased));
							continue;
						}
					}
					const resume = readEsmExport(source, end, specifiers);
					token(TOKEN_START, 0, "export", resume > at ? resume : end);
					continue;
				}
				case "type": {
					if (statement || prevWord === "export" || prevWord === "declare") {
						const aliasEnd = skipTsTypeAlias(source, end);
						if (aliasEnd >= 0) {
							token(TOKEN_START, 0, "", aliasEnd);
							continue;
						}
					}
					break;
				}
				case "interface": {
					if (statement || prevWord === "export" || prevWord === "default") {
						const interfaceEnd = skipTsInterface(source, end);
						if (interfaceEnd >= 0) {
							token(TOKEN_START, 0, "", interfaceEnd);
							continue;
						}
					}
					break;
				}
				case "declare": {
					const at = skipEsmTrivia(source, end);
					if (
						(statement || prevWord === "export") &&
						isIdentifierStartUnit(source.charCodeAt(at)) &&
						!LINE_TERMINATOR.test(source.slice(end, at))
					) {
						token(TOKEN_START, 0, "", skipTsDeclare(source, end));
						continue;
					}
					break;
				}
				case "abstract": {
					const at = skipEsmTrivia(source, end);
					if (
						source.startsWith("class", at) &&
						!isIdentifierCharUnit(source.charCodeAt(at + 5))
					) {
						i = end;
						continue;
					}
					break;
				}
				case "class": {
					const at = skipEsmTrivia(source, end);
					const after = source.charCodeAt(at);
					if (isIdentifierStartUnit(after) || after === 123) {
						frame.classPending = true;
						token(TOKEN_OPERATOR, 0, "class", end);
						continue;
					}
					break;
				}
				case "implements": {
					if (frame.classPending) {
						let at = end;
						for (;;) {
							at = skipTsType(source, at);
							if (at < 0) break;
							at = skipEsmTrivia(source, at);
							if (source.charCodeAt(at) !== 44) break;
							at++;
						}
						if (at >= 0) {
							token(TOKEN_VALUE, CODE_TYPE_END, "", at);
							continue;
						}
					}
					break;
				}
				case "as":
				case "satisfies": {
					if (
						prevKind === TOKEN_VALUE &&
						!hasTsLineBreak(source, prevEnd, start)
					) {
						const typeEnd = skipTsType(source, end);
						if (typeEnd >= 0) {
							token(TOKEN_VALUE, CODE_TYPE_END, "", typeEnd);
							continue;
						}
					}
					break;
				}
				case "case":
					frame.casePending = true;
					token(TOKEN_OPERATOR, 0, word, end);
					continue;
				case "default":
					if (prevWord === "export") {
						token(TOKEN_OPERATOR, 0, word, end);
					} else {
						frame.casePending = true;
						token(TOKEN_VALUE, 0, word, end);
					}
					continue;
				case "function":
					pendingFunction = true;
					// `async` stands for the token before it
					pendingExpression =
						prevWord === "async"
							? beforePrevKind === TOKEN_OPERATOR &&
								beforePrevWord !== "default"
							: prevKind === TOKEN_OPERATOR && prevWord !== "default";
					token(TOKEN_OPERATOR, 0, word, end);
					continue;
				default:
			}
			if (TS_DECLARATION_KEYWORDS.has(word) && prevKind !== TOKEN_VALUE) {
				frame.declaration = true;
				token(TOKEN_OPERATOR, 0, word, end);
			} else if (KEYWORDS_BEFORE_STATEMENT_HEAD.has(word)) {
				pendingHead = true;
				token(TOKEN_OPERATOR, 0, word, end);
			} else if (
				TS_STATEMENT_KEYWORDS.has(word) ||
				KEYWORDS_BEFORE_LABEL.has(word) ||
				(KEYWORDS_BEFORE_LABEL.has(prevWord) &&
					!hasTsLineBreak(source, prevEnd, start))
			) {
				// `break label` ends its statement as `else` starts one
				token(TOKEN_START, 0, word, end);
			} else if (TS_OPERATOR_KEYWORDS.has(word)) {
				token(TOKEN_OPERATOR, 0, word, end);
			} else {
				token(TOKEN_VALUE, 0, word, end);
			}
			continue;
		}
		if (
			(code >= 48 && code <= 57) ||
			(code === 46 && next >= 48 && next <= 57)
		) {
			let end = start + 1;
			while (
				end < source.length &&
				(isIdentifierCharUnit(source.charCodeAt(end)) ||
					source.charCodeAt(end) === 46)
			) {
				end++;
			}
			token(TOKEN_VALUE, 0, "", end);
			continue;
		}
		switch (code) {
			case 34:
			case 39:
				token(TOKEN_VALUE, 0, "", skipTsString(source, start));
				break;
			case 96: {
				const body = skipTemplateBody(source, start + 1);
				if (body.substitution) {
					push(FRAME_SUBSTITUTION, false);
					token(TOKEN_OPERATOR, 123, "", body.end + 1);
				} else {
					token(TOKEN_VALUE, 0, "", body.end + 1);
				}
				break;
			}
			case 47:
				if (prevKind === TOKEN_VALUE) {
					token(TOKEN_OPERATOR, 47, "", start + (next === 61 ? 2 : 1));
				} else {
					ESM_REGEXP_REST.lastIndex = start + 1;
					ESM_REGEXP_REST.test(source);
					token(TOKEN_VALUE, 0, "", ESM_REGEXP_REST.lastIndex);
				}
				break;
			case 40:
				push(FRAME_PAREN, pendingHead);
				frame.expression = pendingExpression;
				pendingHead = false;
				pendingFunction = false;
				pendingExpression = false;
				token(TOKEN_OPERATOR, 40, "", start + 1);
				break;
			case 41: {
				const closed = pop();
				bodyExpression = closed.expression;
				token(closed.head ? TOKEN_START : TOKEN_VALUE, 41, "", start + 1);
				break;
			}
			case 91:
				push(FRAME_BRACKET, false);
				token(TOKEN_OPERATOR, 91, "", start + 1);
				break;
			case 93:
				pop();
				token(TOKEN_VALUE, 93, "", start + 1);
				break;
			case 123: {
				let kind;
				if (frame.classPending) {
					frame.classPending = false;
					kind = FRAME_CLASS;
				} else if (
					prevKind === TOKEN_START ||
					prevCode === 41 ||
					prevCode === CODE_TYPE_END ||
					(prevKind === TOKEN_VALUE && prevWord !== "") ||
					(prevCode === 62 && prevWord === "=>")
				) {
					kind = FRAME_BLOCK;
				} else {
					kind = FRAME_OBJECT;
				}
				push(kind, false);
				frame.expression = bodyExpression;
				bodyExpression = false;
				token(
					kind === FRAME_OBJECT ? TOKEN_OPERATOR : TOKEN_START,
					123,
					"",
					start + 1
				);
				break;
			}
			case 125: {
				const closed = pop();
				if (closed.kind === FRAME_SUBSTITUTION) {
					const body = skipTemplateBody(source, start + 1);
					if (body.substitution) {
						push(FRAME_SUBSTITUTION, false);
						token(TOKEN_OPERATOR, 123, "", body.end + 1);
					} else {
						token(TOKEN_VALUE, 0, "", body.end + 1);
					}
				} else {
					token(
						closed.kind === FRAME_OBJECT || closed.expression
							? TOKEN_VALUE
							: TOKEN_START,
						125,
						"",
						start + 1
					);
				}
				break;
			}
			case 59:
				frame.declaration = false;
				frame.casePending = false;
				frame.initializer = false;
				token(TOKEN_START, 59, "", start + 1);
				break;
			case 58: {
				if (
					isTsAnnotation(
						frames,
						frame,
						prevKind,
						prevCode,
						beforePrevCode,
						beforePrevWord
					)
				) {
					const typeEnd = skipTsType(source, start + 1);
					if (typeEnd >= 0) {
						token(TOKEN_VALUE, CODE_TYPE_END, "", typeEnd);
						break;
					}
				}
				if (frame.ternary > 0) {
					frame.ternary--;
					token(TOKEN_OPERATOR, 58, "", start + 1);
				} else if (frame.kind === FRAME_BLOCK) {
					// a label's or a `case`'s colon, before a statement
					frame.casePending = false;
					token(TOKEN_START, 58, "", start + 1);
				} else {
					token(TOKEN_OPERATOR, 58, "", start + 1);
				}
				break;
			}
			case 63: {
				if (
					next === 46 &&
					!(
						source.charCodeAt(start + 2) >= 48 &&
						source.charCodeAt(start + 2) <= 57
					)
				) {
					token(TOKEN_OPERATOR, 46, ".", start + 2);
				} else if (next === 63) {
					token(
						TOKEN_OPERATOR,
						63,
						"",
						start + (source.charCodeAt(start + 2) === 61 ? 3 : 2)
					);
				} else {
					const after = source.charCodeAt(skipEsmTrivia(source, start + 1));
					if (
						after === 58 ||
						after === 41 ||
						after === 44 ||
						(frame.kind === FRAME_CLASS &&
							!frame.initializer &&
							prevKind === TOKEN_VALUE &&
							(after === 40 || after === 60))
					) {
						// an optional name: `a?: T`, `(a?) =>`, a method's `m?(): T`
						token(TOKEN_VALUE, 63, "", start + 1);
					} else {
						frame.ternary++;
						token(TOKEN_OPERATOR, 63, "", start + 1);
					}
				}
				break;
			}
			case 33:
				if (next === 61) {
					token(
						TOKEN_OPERATOR,
						61,
						"",
						start + (source.charCodeAt(start + 2) === 61 ? 3 : 2)
					);
				} else if (
					prevKind === TOKEN_VALUE &&
					!hasTsLineBreak(source, prevEnd, start)
				) {
					// a non-null assertion: `a!.b`, `let a!: T`
					token(TOKEN_VALUE, 33, "", start + 1);
				} else {
					token(TOKEN_OPERATOR, 33, "", start + 1);
				}
				break;
			case 60: {
				if (next === 60 || next === 61) {
					token(TOKEN_OPERATOR, 60, "", start + 2);
					break;
				}
				if (prevKind !== TOKEN_VALUE || frame.classPending || pendingFunction) {
					// type parameters: `<T>(a: T) => a`, `class A<T>`, `function f<T>`
					const end = skipTsAngle(source, start, false);
					if (end >= 0) {
						token(
							prevKind === TOKEN_VALUE ? TOKEN_VALUE : TOKEN_OPERATOR,
							CODE_TYPE_END,
							"",
							end
						);
						break;
					}
				} else {
					const end = skipTsAngle(source, start, true);
					if (end >= 0 && followsTsTypeArguments(source, end)) {
						token(TOKEN_VALUE, CODE_TYPE_END, "", end);
						break;
					}
				}
				token(TOKEN_OPERATOR, 60, "", start + 1);
				break;
			}
			case 61:
				if (next === 62) {
					token(TOKEN_OPERATOR, 62, "=>", start + 2);
				} else {
					let end = start + 1;
					while (source.charCodeAt(end) === 61) end++;
					if (frame.kind === FRAME_CLASS) frame.initializer = true;
					token(TOKEN_OPERATOR, 61, "", end);
				}
				break;
			case 46:
				if (next === 46 && source.charCodeAt(start + 2) === 46) {
					token(TOKEN_OPERATOR, 46, "...", start + 3);
				} else {
					token(TOKEN_OPERATOR, 46, ".", start + 1);
				}
				break;
			case 43:
			case 45:
				if (next === code) {
					token(
						prevKind === TOKEN_VALUE ? TOKEN_VALUE : TOKEN_OPERATOR,
						code,
						"",
						start + 2
					);
				} else {
					token(TOKEN_OPERATOR, code, "", start + 1);
				}
				break;
			default:
				token(TOKEN_OPERATOR, code, "", start + 1);
		}
	}
	// keeps no source alive past the scan
	angleFailureSource = undefined;
	return specifiers;
};

/**
 * Whether a line terminator stands between two offsets.
 * @param {string} source source code
 * @param {number} from where to look from
 * @param {number} to where to stop
 * @returns {boolean} true where one does
 */
const hasTsLineBreak = (source, from, to) =>
	LINE_TERMINATOR.test(source.slice(from, to));

/**
 * Offset of the line terminator ending the first line, for a hashbang.
 * @param {string} source source code
 * @returns {number} its offset, the length without one
 */
const readTsLineEnd = (source) => {
	const end = source.indexOf("\n");
	return end === -1 ? source.length : end;
};

/**
 * Whether type arguments read at a `<` end where code may follow them, as
 * TypeScript decides for `f<T>(a)` against `a < b > c`.
 * @param {string} source source code
 * @param {number} end offset past the `>`
 * @returns {boolean} true for type arguments
 */
const followsTsTypeArguments = (source, end) => {
	const at = skipEsmTrivia(source, end);
	if (at >= source.length || LINE_TERMINATOR.test(source.slice(end, at))) {
		return true;
	}
	const code = source.charCodeAt(at);
	return !(
		isIdentifierStartUnit(code) ||
		(code >= 48 && code <= 57) ||
		code === 34 ||
		code === 39 ||
		code === 91 ||
		code === 123 ||
		code === 33 ||
		code === 126 ||
		code === 64 ||
		code === 35 ||
		code === 47 ||
		code === 43 ||
		code === 45
	);
};

/**
 * Whether a `:` opens a type annotation rather than closing a conditional, a
 * label, a `case` or an object property.
 * @param {TsFrame[]} frames the open frames
 * @param {TsFrame} frame the innermost
 * @param {number} prevKind the previous token's kind
 * @param {number} prevCode its last character
 * @param {number} beforePrevCode the last character of the token before it
 * @param {string} beforePrevWord that token's text where it is a name
 * @returns {boolean} true for an annotation
 */
const isTsAnnotation = (
	frames,
	frame,
	prevKind,
	prevCode,
	beforePrevCode,
	beforePrevWord
) => {
	if (frame.ternary > 0 || prevKind !== TOKEN_VALUE) return false;
	switch (frame.kind) {
		case FRAME_OBJECT:
			// a method's return type: `{ m(): T {} }`
			return prevCode === 41;
		case FRAME_CLASS:
		case FRAME_PAREN:
		case FRAME_SUBSTITUTION:
			return true;
		case FRAME_BRACKET:
			// an index signature: `[key: string]: T`
			return frames[frames.length - 2].kind === FRAME_CLASS;
		default:
			if (frame.casePending) return false;
			if (
				prevCode === 41 ||
				prevCode === 125 ||
				prevCode === 93 ||
				prevCode === 63 ||
				prevCode === 33
			) {
				return true;
			}
			// `let a: T`, `let a = 1, b: T`; any other name is a label
			return (
				TS_DECLARATION_KEYWORDS.has(beforePrevWord) ||
				(frame.declaration && beforePrevCode === 44)
			);
	}
};

module.exports.collectCjsRequireSpecifiers = collectCjsRequireSpecifiers;
module.exports.collectEsmImportSpecifiers = collectEsmImportSpecifiers;
