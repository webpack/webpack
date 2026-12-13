"use strict";

// The sources `PackedScopeLog.unittest.js` packs the build log of, each with
// the edits code generation makes and the text it puts around them.

const fs = require("fs");
const path = require("path");

const imported = 'import { a } from "./a";\n';

/**
 * @param {string} original the source
 * @param {string} needle text in it, starting with a name or keyword
 * @returns {[number, number]} the start and inclusive end of the needle's first word
 */
const rangeOf = (original, needle) => {
	const start = original.indexOf(needle);
	const word = /** @type {RegExpExecArray} */ (/^[\w$]+/.exec(needle))[0];
	return [start, start + word.length - 1];
};

/** @typedef {[number, number, string]} Edit start, inclusive end and text of a replacement */
/** @typedef {{ title: string, original: string, edits: Edit[], prefix?: string, suffix?: string }} EditCase */

const renamed = fs.readFileSync(path.join(__dirname, "index.js"), "utf8");
const list = `${imported}export const list = [\n\t// the end.\n\ta\n];\n`;
const declared = "export const b = 1;\n";
const keyed = `${imported}export const o = { a };\n`;
const twice = `${imported}export const o = { a };\nexport const p = { a };\n`;
const arrow = "export const f = () => 1;\n";
const guarded = "export const f = (a, b) => a && b;\n";
const arrowRead = "export const f = () => o;\n";
const classDeclaration = "export class A {}\n";
const read = "export const b = c;\n";
const references = `${imported}${Array.from(
	{ length: 20 },
	(_, index) => `export const x${index} = a;\n`
).join("")}`;

/** @type {EditCase[]} */
module.exports.mapped = [
	{
		title: "an arrow's body replaced by text that opens with a space and a comment",
		original: guarded,
		edits: [
			[
				guarded.indexOf("a && b"),
				guarded.indexOf("a && b") + 5,
				" /* evaluated */ false && 0"
			]
		]
	},
	{
		title: "renames and removed imports",
		original: renamed,
		edits: [
			[0, imported.length - 1, ""],
			[...rangeOf(renamed, "f("), "g"],
			[...rangeOf(renamed, "a +"), "A_ref"],
			[...rangeOf(renamed, "export"), ""],
			[...rangeOf(renamed, "f(a)"), "g"],
			[...rangeOf(renamed, "a)"), "A_ref"]
		]
	},
	{
		title: "a property reference after a comment ending in a dot",
		original: list,
		edits: [
			[0, imported.length - 1, ""],
			[...rangeOf(list, "a\n]"), "REF._"]
		]
	},
	{
		title: "the names inserted text reads and declares",
		original: declared,
		edits: [
			[0, 6, "var v = w;\n"],
			[declared.length, declared.length - 1, '\nconst s = " c " + 1.5e3;']
		],
		prefix: "const p = (q, r);\nvar n;\n",
		suffix:
			'\nconst t = [...u, x.y, .5] /* a { comment */; // a line { comment\nvoid z, "\\"";\n'
	},
	{
		title: "a shorthand property given a key",
		original: keyed,
		edits: [
			[0, imported.length - 1, ""],
			[keyed.indexOf(" };"), keyed.indexOf(" };") - 1, ": A_ref"]
		]
	},
	{
		title: "a shorthand property replaced by its key and a reference",
		original: keyed,
		edits: [
			[0, imported.length - 1, ""],
			[keyed.lastIndexOf("a }"), keyed.lastIndexOf("a }"), "a: REF._"]
		]
	},
	{
		title: "a shorthand property kept or renamed",
		original: twice,
		edits: [
			[0, imported.length - 1, ""],
			[...rangeOf(twice, "a };\nexport const p"), "A_ref"]
		]
	},
	{
		title: "a scope opening on an edit's text",
		original: arrow,
		edits: [[arrow.indexOf("("), arrow.indexOf("("), "("]]
	},
	{
		title: "a line comment ending at a carriage return",
		original: declared,
		edits: [],
		suffix: "\nvoid (c // x\r + d);\n"
	},
	{
		title: "references put in place of names after the declarations reading them",
		original: references,
		edits: references
			.split("")
			.map((char, index) => index)
			.filter(
				(index) =>
					index >= imported.length &&
					references[index] === "a" &&
					references[index - 1] === " " &&
					references[index + 1] === ";"
			)
			.map((index) => [index, index, "REF._"])
	},
	{
		title: "a reference put in place of an arrow's body",
		original: arrowRead,
		edits: [
			[arrowRead.indexOf("o;"), arrowRead.indexOf("o;"), "REF._"]
		]
	},
	{
		title: "scopes of several kinds",
		original: "const f = () => 1;\nfunction g() {}\nconst h = () => 2;\nexport { f, g, h };\n",
		edits: []
	},
	{
		title: "a declaration after a comment put before it",
		original: classDeclaration,
		edits: [[0, 6, "/* a */ /* b */ "]]
	}
];

for (const [title, prefix] of [
	[
		"getters defining exports",
		'__webpack_require__.d(e, { "b": () => (b), c: function () { return c; }, });\n'
	],
	["a guarded statement", "if(o(c, \"d\")) d(e, {});\n"],
	["an empty block", "{}\n"],
	["`import.meta`", "f(import.meta.url, c);\n"],
	["a function expression", "void (function () {});\n"]
]) {
	module.exports.mapped.push({
		title: `a prefix with ${title}`,
		original: declared,
		edits: [],
		prefix
	});
}

for (const [title, text] of [
	["an arrow's parenthesized body", "f(() => (c))"],
	["a nested arrow", "f(() => (g(() => (c))))"],
	["an arrow's block body", "f(() => {\n\treturn c;\n})"]
]) {
	const at = declared.indexOf("1");
	module.exports.mapped.push({
		title: `inserted text with ${title}`,
		original: declared,
		edits: [[at, at, text]]
	});
}

const pattern = "const { a } = o;\nexport { a };\n";
const live = "export let a = 1;\n";
const field = `${imported}export class C {\n\tstatic n = a;\n}\n`;

/** @type {EditCase[]} */
const refused = [
	{
		title: "a declaring keyword cut off its name",
		original: live,
		edits: [
			[0, 10, ""],
			[11, 11, "b"]
		]
	},
	{
		title: "a reference put in place of the value a class field's scope opens on",
		original: field,
		edits: [[field.lastIndexOf("a;"), field.lastIndexOf("a;"), "R._"]]
	},
	{
		title: "a pattern's shorthand turned into `key: value`",
		original: pattern,
		edits: [[pattern.indexOf("a }"), pattern.indexOf("a }"), "a: b"]]
	},
	{
		title: "other text put in place of a shorthand property",
		original: keyed,
		edits: [[keyed.lastIndexOf("a }"), keyed.lastIndexOf("a }"), "A_ref "]]
	},
	{
		title: "an edit cutting into a shorthand property",
		original: "const value = 1;\nexport const o = { value };\n",
		edits: [[37, 37, "L"]]
	},
	{
		title: "a scope opening inside an edit's text",
		original: arrowRead,
		edits: [
			[arrowRead.indexOf("= ("), arrowRead.indexOf("= (") + 2, "= ("]
		]
	},
	{
		title: "a comment an edit's text does not open",
		original: classDeclaration,
		edits: [[0, 6, "x */ "]]
	},
	{
		title: "a name glued before inserted text",
		original: read,
		edits: [[read.indexOf("c;") + 1, read.indexOf("c;"), "d"]]
	},
	{
		title: "a name glued after inserted text",
		original: read,
		edits: [[read.indexOf("c"), read.indexOf("c") - 1, "d"]]
	},
	{
		title: "inserted text after a property dot",
		original: "export const b = Math.max;\n",
		edits: [[22, 21, "min || "]]
	},
	{
		title: "an edit cutting through a name",
		original: "export const value = 1;\n",
		edits: [[13, 14, "V"]]
	},
	{
		title: "text put in place of a declared name",
		original: "const { value } = o;\nexport default value;\n",
		edits: [[8, 12, '/* value */ "U": value']]
	},
	{
		title: "text turning a declaration into an expression",
		original: "export default class {}\n",
		edits: [
			[0, 14, "const D = null && ("],
			[23, 22, ")"]
		]
	},
	{
		title: "a sequence put in an arrow's body",
		original: "const f = () => o;\nexport default f;\n",
		edits: [[16, 16, "o, p"]]
	},
	{
		title: "a sequence put in a declaration",
		original: "const f = o;\nexport default f;\n",
		edits: [[10, 10, "o, p"]]
	},
	{
		title: "a suffix only a parse reads",
		original: "b;\n",
		edits: [],
		suffix: "{ c }"
	}
];

for (const [title, text] of [
	["a brace", "({ c })"],
	["an arrow", "(() => c)"],
	["an arrow's parameter", "(c => c)"],
	["a keyword", "(class {})"],
	["a function's parameter", "(function (c) { return c; })"],
	["a statement in an edit", "if(c) d"],
	["an object after a statement", ";{ a: c }"],
	["a key", "(c ? c : 1)"],
	["a division", "(4 / 2)"],
	["an unclosed string", '"c'],
	["a line break in a string", '"c\n"'],
	["an unclosed comment", "/* c"],
	["a template", "`c`"],
	["a trailing dot", "c."]
]) {
	const at = declared.indexOf("1");
	refused.push({
		title: `inserted text with ${title}`,
		original: declared,
		edits: [[at, at, text]]
	});
}

for (const [title, prefix] of [
	["a second declarator", "const c = 1, d = 2;\n"],
	["a string while declaring", 'const "c";\n'],
	["a keyword declared", "const in = 1;\n"],
	["a dangling declaration", "var"],
	["a name glued before", "c"],
	["a non-name after the keyword", "const (c);\n"]
]) {
	refused.push({
		title: `a prefix with ${title}`,
		original: "b;\n",
		edits: [],
		prefix
	});
}

module.exports.refused = refused;

/** A name spelled with an escape, whose packed log keeps its spelling. */
module.exports.escaped = "const \\u0061b = 1;\nexport default ab;\n";

/** A source no edit touches. */
module.exports.declared = declared;
