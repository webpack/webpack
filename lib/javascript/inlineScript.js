/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const memoize = require("../util/memoize");

// JavaScript a page holds inline: whether it runs as a classic script, what
// would end its `<script>` early, and how it reads in the page's encoding.

const getJavascriptSyntaxParser = memoize(() => require("./syntax").parser);
const getDocumentEncoding = memoize(
	() => require("../html/syntax").documentEncoding
);

/** @import { SyntaxTree } from "./syntax-parser.js" */
/** @import { DocumentEncoding } from "../html/syntax-core.js" */

const NON_ASCII_REGEXP = /[^\0-\u007F]/;

/**
 * Whether JavaScript parses only as a module, so a browser that skips modules fails on it as a classic script.
 * @param {string} code the script
 * @returns {boolean} true, when it uses `import`, `export`, `import.meta` or top-level `await`
 */
const usesModuleSyntax = (code) => {
	const { parseProgram, takeParsedTree } = getJavascriptSyntaxParser();
	/**
	 * @param {"script" | "module"} sourceType what to read the code as
	 * @returns {boolean} whether it parses as that, the tree let go once read
	 */
	const parsesAs = (sourceType) => {
		try {
			parseProgram(code, 0, { sourceType, allowHashBang: true });
		} catch (_err) {
			// a syntax error of any kind is kept as written, like before
			return false;
		}
		/** @type {SyntaxTree} */ (takeParsedTree()).release();
		return true;
	};
	return !parsesAs("script") && parsesAs("module");
};

/**
 * Token positions `escapeScriptClosers` needs from the first goal the script
 * parses as: offsets of every `<` that ends an operator token (`<` or `<<`),
 * and the ranges of regular expression literals.
 * @param {string} code the script
 * @returns {{ operators: Set<number>, regexps: [number, number][] } | undefined} the positions, or undefined when it does not parse
 */
const scriptCloserPositions = (code) => {
	const { parseProgram, takeParsedTree, tokTypes } =
		getJavascriptSyntaxParser();
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		/** @type {Set<number>} */
		const operators = new Set();
		/** @type {[number, number][]} */
		const regexps = [];
		try {
			parseProgram(code, 0, {
				sourceType,
				allowHashBang: true,
				onTokenRead: (parser) => {
					// no string, template, regex or name token ends in `<` before a `/` or `!`
					if (code.charCodeAt(parser.end - 1) === 60) {
						operators.add(parser.end - 1);
					} else if (parser.type === tokTypes.regexp) {
						regexps.push([parser.start, parser.end]);
					}
				}
			});
		} catch (_err) {
			continue;
		}
		/** @type {SyntaxTree} */ (takeParsedTree()).release();
		return { operators, regexps };
	}
};

/**
 * Whether an offset falls within one of the sorted `[start, end)` ranges.
 * @param {number} offset offset to test
 * @param {[number, number][]} ranges sorted non-overlapping `[start, end)` ranges
 * @returns {boolean} true when `offset` is inside a range
 */
const isInRanges = (offset, ranges) => {
	let low = 0;
	let high = ranges.length - 1;
	while (low <= high) {
		const mid = (low + high) >>> 1;
		const [start, end] = ranges[mid];
		if (offset < start) high = mid - 1;
		else if (offset >= end) low = mid + 1;
		else return true;
	}
	return false;
};

/**
 * Escapes what would end an inline `<script>`, or the element around it, early.
 * Inside a string, template or comment `<\/` reads as `</`; inside a regex
 * literal `<!--` becomes `\x3c!--` because `\!` is an invalid escape under
 * `/u` and `/v`; after a `<` operator a space keeps the code valid.
 * @param {string} code the script
 * @param {RegExp} closer a global pattern of `<` with the rest in group 1
 * @returns {string} the code, safe to inline
 */
const escapeScriptClosers = (code, closer) => {
	closer.lastIndex = 0;
	if (!closer.test(code)) return code;
	const positions = scriptCloserPositions(code);
	if (positions === undefined) {
		return code.replace(closer, "<\\$1");
	}
	const { operators, regexps } = positions;
	let result = "";
	let cursor = 0;
	closer.lastIndex = 0;
	/** @type {RegExpExecArray | null} */
	let match;
	while ((match = closer.exec(code)) !== null) {
		const offset = match.index;
		const rest = match[1];
		if (operators.has(offset)) {
			result += `${code.slice(cursor, offset)}< ${rest}`;
		} else if (
			rest === "!--" &&
			regexps.length > 0 &&
			isInRanges(offset, regexps)
		) {
			// In Unicode (/u, /v) regexes `\!` is an invalid escape; `\x3c!--` is
			// valid in every mode and preserves the match. Consume an odd escaping
			// backslash before `<` so `/\<!--/` stays `/\x3c!--/`.
			let slashes = 0;
			while (
				offset - 1 - slashes >= cursor &&
				code.charCodeAt(offset - 1 - slashes) === 92
			) {
				slashes++;
			}
			const prefixEnd = slashes % 2 === 1 ? offset - 1 : offset;
			result += `${code.slice(cursor, prefixEnd)}\\x3c${rest}`;
		} else {
			result += `${code.slice(cursor, offset)}<\\${rest}`;
		}
		cursor = offset + match[0].length;
	}
	return cursor === 0 ? code : result + code.slice(cursor);
};

const NOMODULE_MODULE_SYNTAX_MESSAGE =
	"A `nomodule` script that uses module syntax ('import', 'export', 'import.meta' or top-level 'await') is removed with `output.module`: the browsers that run `nomodule` scripts cannot parse it.";

/**
 * A `\u` escape of each UTF-16 unit, which a script reads as the character in a
 * string, a template, a regular expression and an identifier alike.
 * @param {number} codePoint the character
 * @returns {string} the escape
 */
const escapeJsCodePoint = (codePoint) => {
	const char = String.fromCodePoint(codePoint);
	let escaped = "";
	for (let i = 0; i < char.length; i++) {
		escaped += `\\u${char.charCodeAt(i).toString(16).padStart(4, "0")}`;
	}
	return escaped;
};

/**
 * Where a node of a parse is, in the script's offsets.
 * @typedef {{ start: number, end: number }} Range
 */

/**
 * A tagged template, read off the tree before it is released.
 * @typedef {object} RangedTemplate
 * @property {number} start where the template starts
 * @property {number} end where it ends
 * @property {Range} tag where its tag is
 * @property {(string | null | undefined)[]} cooked its cooked strings
 * @property {string[]} raw its raw strings
 * @property {Range[]} expressions where its substitutions are
 */

/**
 * What of a script a character the page's encoding lacks needs more than a `\u` escape for.
 * @typedef {object} ScriptRanges
 * @property {[number, number][]} identifiers where identifiers are, as an astral character is one `\u{...}` escape there
 * @property {[number, number][]} literals where strings, regular expressions and template texts are, as a line separator ends a line elsewhere
 * @property {RangedTemplate[]} templates the tagged templates whose raw text holds such a character
 * @property {number} prologueEnd where the directives at the script's start end
 */

/**
 * Finds where a script needs more than a `\u` escape for a character `lacks` tells.
 * @param {string} code the script
 * @param {(char: string) => boolean} lacks whether the page's encoding lacks a character
 * @returns {ScriptRanges | undefined} the ranges, or undefined when the script does not parse
 */
const getScriptRanges = (code, lacks) => {
	const { parseProgram, takeParsedTree, NodeType, Field, Part } =
		getJavascriptSyntaxParser();
	/** @type {number | undefined} */
	let program;
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		try {
			program = parseProgram(code, 0, { sourceType });
			break;
		} catch (_err) {
			// a module's syntax is no script's
		}
	}
	if (program === undefined) return;
	const tree = /** @type {SyntaxTree} */ (takeParsedTree());
	/** @type {ScriptRanges} */
	const ranges = {
		identifiers: [],
		literals: [],
		templates: [],
		prologueEnd: 0
	};
	const bodyCount = tree.fieldCount(Field.body, program);
	for (let i = 0; i < bodyCount; i++) {
		const statement = tree.field(i, Field.body, program);
		if (tree.textOf(Part.directive, statement) === null) break;
		ranges.prologueEnd = tree.end(statement);
	}
	tree.findNode(program, (node) => {
		const type = tree.type(node);
		if (type === NodeType.Identifier || type === NodeType.PrivateIdentifier) {
			ranges.identifiers.push(tree.range(node));
			return false;
		}
		if (type === NodeType.Literal || type === NodeType.TemplateElement) {
			ranges.literals.push(tree.range(node));
			return false;
		}
		if (type !== NodeType.TaggedTemplateExpression) return;
		const quasi = tree.field(0, Field.quasi, node);
		const quasiCount = tree.fieldCount(Field.quasis, quasi);
		/** @type {RangedTemplate["cooked"]} */
		const cooked = [];
		/** @type {string[]} */
		const raw = [];
		let lacking = false;
		for (let i = 0; i < quasiCount; i++) {
			const value =
				/** @type {{ raw: string, cooked: string | null | undefined }} */ (
					tree.value(tree.field(i, Field.quasis, quasi))
				);
			cooked.push(value.cooked);
			raw.push(value.raw);
			if (!lacking) lacking = [...value.raw].some(lacks);
		}
		if (!lacking) return;
		/** @type {Range[]} */
		const expressions = [];
		const expressionCount = tree.fieldCount(Field.expressions, quasi);
		for (let i = 0; i < expressionCount; i++) {
			const expression = tree.field(i, Field.expressions, quasi);
			expressions.push({
				start: tree.start(expression),
				end: tree.end(expression)
			});
		}
		const tag = tree.field(0, Field.tag, node);
		ranges.templates.push({
			start: tree.start(node),
			end: tree.end(node),
			tag: { start: tree.start(tag), end: tree.end(tag) },
			cooked,
			raw,
			expressions
		});
	});
	tree.release();
	ranges.identifiers.sort((a, b) => a[0] - b[0]);
	ranges.literals.sort((a, b) => a[0] - b[0]);
	ranges.templates.sort((a, b) => a.start - b.start);
	return ranges;
};

/**
 * A short hash of a script, so the names a rewrite declares differ between scripts.
 * @param {string} code the script
 * @returns {string} the hash
 */
const hashScript = (code) => {
	let hash = 0x811c9dc5;
	for (let i = 0; i < code.length; i++) {
		hash = Math.imul(hash ^ code.charCodeAt(i), 0x01000193);
	}
	return (hash >>> 0).toString(36);
};

/**
 * A script put into a page: each character the encoding holds as its bytes, any
 * other escaped. A tagged template whose raw text holds one becomes a call with
 * its strings, as no escape keeps that text; its strings stay the same each call.
 * @param {string} code the script
 * @param {DocumentEncoding} encoding the page's encoding
 * @param {string=} occurrence which of the page's scripts it is, as names it declares must differ between them
 * @returns {string} the script
 */
const scriptToDocument = (code, encoding, occurrence = "") => {
	if (encoding.startsWith("utf-16") || !NON_ASCII_REGEXP.test(code)) {
		return code;
	}
	const { getCharacterEncoder, toDocument } = getDocumentEncoding();
	const encode = getCharacterEncoder(encoding);
	/**
	 * Whether the encoding lacks a character.
	 * @param {string} char the character
	 * @returns {boolean} true, when it is escaped
	 */
	const lacks = (char) =>
		/** @type {number} */ (char.codePointAt(0)) >= 0x80 &&
		encode(char) === undefined;
	let lacking = false;
	for (const char of code) {
		if (lacks(char)) {
			lacking = true;
			break;
		}
	}
	const ranges = lacking ? getScriptRanges(code, lacks) : undefined;
	// a script webpack cannot parse is escaped as it is
	if (ranges === undefined) {
		return toDocument(code, encoding, escapeJsCodePoint);
	}
	const { identifiers, literals, templates, prologueEnd } = ranges;
	// a script on the page twice keeps the template objects of each apart
	const prefix = `__webpack_template_${hashScript(`${occurrence}\0${code}`)}_`;
	const intrinsic = `${prefix}object__`;
	let identifierIndex = 0;
	let literalIndex = 0;
	let templateIndex = 0;
	// how many tagged templates became calls, each with a name its strings are kept in
	let declared = 0;
	/**
	 * Writes a range of the script with its characters for the page.
	 * @param {number} start where the range starts
	 * @param {number} end where it ends
	 * @returns {string} the text
	 */
	const write = (start, end) => {
		let result = "";
		let i = start;
		while (i < end) {
			const template = templates[templateIndex];
			const templateStart = template === undefined ? -1 : template.start;
			if (templateStart === i) {
				templateIndex++;
				result += writeTemplate(template);
				i = template.end;
				continue;
			}
			const code32 = /** @type {number} */ (code.codePointAt(i));
			const char = String.fromCodePoint(code32);
			i += char.length;
			if (code32 < 0x80) {
				result += char;
				continue;
			}
			const bytes = encode(char);
			if (bytes !== undefined) {
				result += bytes;
				continue;
			}
			while (
				identifierIndex < identifiers.length &&
				identifiers[identifierIndex][1] <= i - char.length
			) {
				identifierIndex++;
			}
			const identifier = identifiers[identifierIndex];
			// a surrogate pair is no identifier's character, so an astral one is one escape
			if (identifier !== undefined && identifier[0] < i && code32 > 0xffff) {
				result += `\\u{${code32.toString(16)}}`;
				continue;
			}
			if (code32 === 0x2028 || code32 === 0x2029) {
				while (
					literalIndex < literals.length &&
					literals[literalIndex][1] <= i - char.length
				) {
					literalIndex++;
				}
				const literal = literals[literalIndex];
				// outside a literal it ends a line, as of a comment or a `#!` line
				if (literal === undefined || literal[0] >= i) {
					result += "\n";
					continue;
				}
			}
			let backslashes = 0;
			while (code[i - char.length - 1 - backslashes] === "\\") backslashes++;
			if (backslashes % 2 === 1) {
				// the backslash only escaped the character, or continued the line
				result = result.slice(0, -1);
				if (code32 === 0x2028 || code32 === 0x2029) continue;
			}
			result += escapeJsCodePoint(code32);
		}
		return result;
	};
	/**
	 * Writes a tagged template as a call, its strings made once.
	 * @param {RangedTemplate} template the template
	 * @returns {string} the call
	 */
	const writeTemplate = (template) => {
		const { tag, expressions } = template;
		/**
		 * A list of strings, for the page.
		 * @param {(string | null | undefined)[]} values the strings, `undefined` for a cooked string an invalid escape has none of
		 * @returns {string} the array
		 */
		const list = (values) =>
			`[${values
				.map((value) =>
					typeof value === "string"
						? toDocument(
								// a `<` could end the script, as in a cooked `\x3c/script>`
								JSON.stringify(value).replace(/</g, "\\u003c"),
								encoding,
								escapeJsCodePoint
							)
						: "void 0"
				)
				.join(", ")}]`;
		const cache = `${prefix}${declared++}__`;
		// the script's own `Object` may not be the global one
		const strings = `${cache} || (${cache} = ${intrinsic}.freeze(${intrinsic}.defineProperty(${list(
			template.cooked
		)}, "raw", { value: ${intrinsic}.freeze(${list(template.raw)}) })))`;
		const callee = write(tag.start, tag.end);
		let args = `(${strings})`;
		for (const range of expressions) {
			// a sequence is one substitution, so it keeps its parentheses
			args += `, (${write(range.start, range.end)})`;
		}
		return `((${callee})(${args}))`;
	};
	// the names go after the directives, or after a `#!` line, which must stay first
	let insertAt = prologueEnd;
	if (insertAt === 0 && code.startsWith("#!")) {
		const lineEnd = code.search(/[\n\r\u2028\u2029]/);
		insertAt =
			lineEnd === -1
				? code.length
				: lineEnd + (code.startsWith("\r\n", lineEnd) ? 2 : 1);
	}
	const prologue = write(0, insertAt);
	const body = write(insertAt, code.length);
	if (declared === 0) return prologue + body;
	const names = Array.from({ length: declared }, (_, i) => `${prefix}${i}__`);
	// read without the name `Object`, which the script may declare itself
	names.push(`${intrinsic} = ({}).constructor`);
	return `${prologue}${prologueEnd > 0 ? ";" : ""}var ${names.join(", ")};${body}`;
};

module.exports.NOMODULE_MODULE_SYNTAX_MESSAGE = NOMODULE_MODULE_SYNTAX_MESSAGE;
module.exports.escapeJsCodePoint = escapeJsCodePoint;
module.exports.escapeScriptClosers = escapeScriptClosers;
module.exports.scriptToDocument = scriptToDocument;
module.exports.usesModuleSyntax = usesModuleSyntax;
