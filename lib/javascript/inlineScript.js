/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const memoize = require("../util/memoize");

// JavaScript a page holds inline: whether it runs as a classic script, what
// would end its `<script>` early, and how it reads in the page's encoding.

const getJavascriptSyntaxParser = memoize(() => require("./syntax").parser);
const getDocumentEncoding = memoize(() => require("../html/documentEncoding"));

/** @import { Node, Program, TaggedTemplateExpression } from "estree" */
/** @import { SyntaxTree } from "./syntax-parser.js" */
/** @import { DocumentEncoding } from "../html/documentEncoding.js" */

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
 * Offsets of every `<` that ends an operator token (`<` or `<<`), from the
 * first goal the script parses as.
 * @param {string} code the script
 * @returns {Set<number> | undefined} the offsets, or undefined when it does not parse
 */
const lessThanOperators = (code) => {
	const { parseProgram, takeParsedTree } = getJavascriptSyntaxParser();
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		/** @type {Set<number>} */
		const offsets = new Set();
		try {
			parseProgram(code, 0, {
				sourceType,
				allowHashBang: true,
				onTokenRead: (parser) => {
					// no string, template, regex or name token ends in `<` before a `/` or `!`
					if (code.charCodeAt(parser.end - 1) === 60) {
						offsets.add(parser.end - 1);
					}
				}
			});
		} catch (_err) {
			continue;
		}
		/** @type {SyntaxTree} */ (takeParsedTree()).release();
		return offsets;
	}
};

/**
 * Escapes what would end an inline `<script>`, or the element around it, early.
 * Inside a string, template, regex or comment `<\/` reads as `</`; after a `<`
 * operator a space keeps the code valid.
 * @param {string} code the script
 * @param {RegExp} closer a global pattern of `<` with the rest in group 1
 * @returns {string} the code, safe to inline
 */
const escapeScriptClosers = (code, closer) => {
	closer.lastIndex = 0;
	if (!closer.test(code)) return code;
	const operators = lessThanOperators(code);
	return code.replace(closer, (match, rest, offset) =>
		operators !== undefined && operators.has(offset)
			? `< ${rest}`
			: `<\\${rest}`
	);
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

/** @typedef {TaggedTemplateExpression & Range} RangedTemplate */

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
	const { parseProgram, takeParsedTree, toEstreeObject } =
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
	/** @type {ScriptRanges} */
	const ranges = {
		identifiers: [],
		literals: [],
		templates: [],
		prologueEnd: 0
	};
	const root = /** @type {Program & Range} */ (
		toEstreeObject(program, { ranges: true })
	);
	for (const statement of root.body) {
		if (!("directive" in statement)) break;
		ranges.prologueEnd = /** @type {typeof statement & Range} */ (
			statement
		).end;
	}
	/**
	 * Collects the ranges below a node.
	 * @param {Node | Node[] | string | number | boolean | RegExp | null | undefined} value a node, a list of them or a field's value
	 * @returns {void}
	 */
	const walk = (value) => {
		if (Array.isArray(value)) {
			for (const item of value) walk(item);
			return;
		}
		if (typeof value !== "object" || value === null) return;
		const node = /** @type {Node & Range} */ (value);
		if (typeof node.type !== "string") return;
		if (node.type === "Identifier" || node.type === "PrivateIdentifier") {
			ranges.identifiers.push([node.start, node.end]);
			return;
		}
		if (node.type === "Literal" || node.type === "TemplateElement") {
			ranges.literals.push([node.start, node.end]);
			return;
		}
		if (
			node.type === "TaggedTemplateExpression" &&
			node.quasi.quasis.some((quasi) => [...quasi.value.raw].some(lacks))
		) {
			ranges.templates.push(node);
		}
		// a field that holds no node is skipped by the checks above
		for (const child of /** @type {(Node | Node[] | null)[]} */ (
			Object.values(node)
		)) {
			walk(child);
		}
	};
	walk(root);
	/** @type {SyntaxTree} */ (takeParsedTree()).release();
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
	const { getEncoder, toDocument } = getDocumentEncoding();
	const encoder = getEncoder(encoding);
	/**
	 * Whether the encoding lacks a character.
	 * @param {string} char the character
	 * @returns {boolean} true, when it is escaped
	 */
	const lacks = (char) =>
		/** @type {number} */ (char.codePointAt(0)) >= 0x80 && !encoder.has(char);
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
			const bytes = encoder.get(char);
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
		const tag = /** @type {typeof template.tag & Range} */ (template.tag);
		const { quasis, expressions } = template.quasi;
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
			quasis.map((quasi) => quasi.value.cooked)
		)}, "raw", { value: ${intrinsic}.freeze(${list(
			quasis.map((quasi) => quasi.value.raw)
		)}) })))`;
		const callee = write(tag.start, tag.end);
		let args = `(${strings})`;
		for (const expression of expressions) {
			const range = /** @type {typeof expression & Range} */ (expression);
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
