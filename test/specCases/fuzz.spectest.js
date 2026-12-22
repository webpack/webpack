"use strict";

// Joins random pieces of each language into sources and holds each to the
// invariants its fixtures are held to. CI replays one fixed seed per language;
// the `Fuzz` workflow searches new ones, one language at a time by its name.

const webpack = require("webpack");
const { fuzzMarkdown } = require("../helpers/markdownFuzz");
const { loadMarkdownReference } = require("../helpers/markdownReference");
const { fuzzSyntax } = require("../helpers/syntaxFuzz");
const cssInvariants = require("../helpers/syntaxInvariants/css");
const htmlInvariants = require("../helpers/syntaxInvariants/html");
const javascriptInvariants = require("../helpers/syntaxInvariants/javascript");
const { invariantsFor } = require("../helpers/syntaxInvariants/markdown");
const xmlInvariants = require("../helpers/syntaxInvariants/xml");
const { isInPart } = require("../helpers/testParts");

const { SourceProcessor, parser } = webpack.css.syntax;

/**
 * Pieces a generated stylesheet is joined from: enough of the grammar that a
 * random sequence often parses, and the rest exercises error recovery.
 */
const CSS_PIECES = [
	"a",
	"b",
	".c",
	"#d",
	"{",
	"}",
	":",
	";",
	" ",
	"\n",
	"color",
	"red",
	"0",
	"1px",
	"-",
	"+",
	"(",
	")",
	"@media",
	"@import",
	"url(",
	'"x"',
	"'",
	"/*",
	"*/",
	"!important",
	",",
	">",
	"~",
	"[",
	"]",
	"=",
	"calc(",
	"var(--x)",
	"--x",
	"\\",
	"%",
	"e3",
	"&",
	"|",
	"*"
];

/**
 * Pieces a generated document is joined from: tags whose insertion modes and
 * raw-text states interact, and the characters that end or escape them.
 */
const HTML_PIECES = [
	"<p>",
	"</p>",
	"<b>",
	"</b>",
	'<div class="x">',
	"</div>",
	"<br>",
	"<!--",
	"-->",
	"<script>",
	"</script>",
	"<style>",
	"</style>",
	"a",
	" ",
	"\n",
	"&amp;",
	"&",
	"<",
	">",
	'"',
	"'",
	"=",
	"<img src=x>",
	"<table>",
	"<td>",
	"<tr>",
	"<!DOCTYPE html>",
	"<svg>",
	"</svg>",
	"<template>",
	"</template>",
	"<pre>",
	"</pre>",
	"<textarea>",
	"</textarea>"
];

/**
 * Pieces a generated source is joined from: enough of the grammar that a
 * random sequence often parses, and the rest exercises error recovery.
 */
const JAVASCRIPT_PIECES = [
	"a",
	"b",
	"1",
	"0x1",
	"1n",
	".5",
	'"s"',
	"'t'",
	// eslint-disable-next-line no-template-curly-in-string
	"`x${a}`",
	" ",
	"\n",
	";",
	",",
	"(",
	")",
	"{",
	"}",
	"[",
	"]",
	"=",
	"==",
	"===",
	"+",
	"-",
	"++",
	"--",
	"*",
	"/",
	"/x/g",
	"%",
	"**",
	"!",
	"?",
	":",
	"?.",
	"??",
	"&&",
	"||",
	"=>",
	"...",
	"let",
	"const",
	"var",
	"function",
	"return",
	"if",
	"else",
	"for",
	"of",
	"in",
	"while",
	"new",
	"class",
	"extends",
	"async",
	"await",
	"yield",
	"typeof",
	"delete",
	"void",
	"this",
	"null",
	"undefined",
	"true",
	"import",
	"export",
	"default",
	"//c\n",
	"/*c*/",
	"a.b",
	"#p",
	"static",
	"get",
	"set"
];

/**
 * Pieces a generated document is joined from: enough of the grammar that a
 * random sequence often parses, and the rest exercises error recovery.
 */
const XML_PIECES = [
	"<a>",
	"</a>",
	"<b/>",
	'<c x="1">',
	"</c>",
	'<?xml version="1.0"?>',
	"<!--",
	"-->",
	"<![CDATA[",
	"]]>",
	"text",
	" ",
	"\n",
	"&amp;",
	"&#x41;",
	"&",
	"<",
	">",
	'"',
	"=",
	'<svg xmlns="http://www.w3.org/2000/svg">',
	"</svg>",
	'<path d="M0 0L1 1"/>',
	"<g>",
	"</g>",
	'<rect width="1"/>',
	"<!DOCTYPE a>",
	"<?pi x?>"
];

const MARKDOWN_PIECES = [
	"a",
	"b",
	" ",
	"  ",
	" ".repeat(4),
	"\n",
	"\n",
	"\n\n",
	"\r\n",
	"\t",
	"\\",
	"#",
	"# ",
	"=",
	"===",
	"-",
	"---",
	"- ",
	"* ",
	"+ ",
	"1. ",
	"2) ",
	">",
	"> ",
	"*",
	"**",
	"***",
	"_",
	"__",
	"~~",
	"`",
	"``",
	"```",
	"```\n",
	"~~~",
	"[",
	"]",
	"](",
	"(",
	")",
	"!",
	"![",
	"[a]",
	"[a]: b",
	"[^a]",
	"[^a]: ",
	"<",
	"<b>",
	"</b>",
	"<div>",
	"<!--",
	"-->",
	"<a:b>",
	"&amp;",
	"&#42;",
	"|",
	"| - |",
	":-",
	"[ ] ",
	"[x] ",
	"http://a.b",
	"www.a.b",
	"a@b.c",
	'"',
	"é",
	"😀"
];

/**
 * @param {string} source a generated document
 * @returns {boolean} whether blank lines inside an unclosed HTML comment end it
 */
const endsInOpenComment = (source) =>
	/[\r\n][ \t]*$/.test(source) &&
	source.lastIndexOf("<!--") > source.lastIndexOf("-->");

/**
 * Whether printing a stylesheet keeps input both productions reject as a
 * `NodeType.Raw` node, which exists only while printing.
 * @param {string} source a generated stylesheet
 * @returns {boolean} whether it holds one
 */
const holdsRaw = (source) => {
	let raw = false;
	new SourceProcessor()
		.use({
			[parser.NodeType.Raw]: {
				enter: () => {
					raw = true;
				},
				exit: () => {}
			}
		})
		.process(source, { mode: "minify" });
	return raw;
};

// micromark, the reference, only runs on modern Node.js.
const hasReference =
	Number(process.versions.node.split(".", 1)[0]) >= 22 &&
	process.versions.bun === undefined &&
	process.versions.deno === undefined;

/**
 * @param {string} key a language or dialect
 * @returns {typeof it} `it`, which skips in every part of a `--parts` run but the key's
 */
const itInPart = (key) => (isInPart(`fuzz ${key}`) ? it : it.skip);

describe("fuzz css", () => {
	itInPart("css")("holds its invariants on generated stylesheets", () => {
		fuzzSyntax(cssInvariants, CSS_PIECES, {
			known: [
				{
					relation: "respelling escape",
					// Every escape respelling writes a `\`; the source decides the rest.
					contains: "\\",
					presets: ["default"],
					when: holdsRaw,
					why: "input both productions reject is kept as a `NodeType.Raw` node and printed as authored, escape included (lib/css/syntax-parser.js:3517-3522), as the fixtures/css/css-syntax-minify-keeps-input-the-grammar-rejects-* fixtures file; this skips escape respellings for a whole source holding a Raw node, and a source without one stays fully checked"
				}
			]
		});
	});
});

describe("fuzz html", () => {
	itInPart("html")("holds its invariants on generated documents", () => {
		fuzzSyntax(htmlInvariants, HTML_PIECES);
	});
});

describe("fuzz javascript", () => {
	itInPart("javascript")("holds its invariants on generated sources", () => {
		fuzzSyntax(javascriptInvariants, JAVASCRIPT_PIECES);
	});
});

describe("fuzz markdown", () => {
	itInPart("markdown")("holds its invariants on generated documents", () => {
		fuzzSyntax(invariantsFor({ dialect: "gfm" }), MARKDOWN_PIECES, {
			known: [
				...["slices", "cut slices"].map((relation) => ({
					relation,
					contains: '"type": "html"',
					why: "an HTML block ending the document keeps its final newline, which an open element can hold as text (docs/syntax.md), and cut out on its own every block ends one"
				})),
				{
					relation: "idempotence",
					contains: "\\=",
					why: "printing its own output escapes a `=` after an escape, which says the same"
				},
				...["idempotence", "meaning"].map((relation) => ({
					relation,
					contains: "",
					when: endsInOpenComment,
					why: "an open defect: the print of `- <!--` drops one of the blank lines ending the document; remove this entry with its fix"
				}))
			]
		});
	});

	for (const dialect of /** @type {const} */ (["commonmark", "gfm"])) {
		(hasReference ? itInPart(dialect) : it.skip)(
			`preserves micromark trees and HTML for ${dialect}`,
			async () => {
				fuzzMarkdown(await loadMarkdownReference(), dialect);
			}
		);
	}
});

describe("fuzz xml", () => {
	itInPart("xml")("holds its invariants on generated documents", () => {
		fuzzSyntax(xmlInvariants, XML_PIECES);
	});
});
