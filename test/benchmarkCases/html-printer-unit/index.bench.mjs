// cspell:ignore mdash
// Printing is the other half of `html-parser-unit`: the same walk, but
// every node also serializes. A node whose text is `open + children + close`
// emits its pieces as the walk reaches them; anything else is composed from its
// children's text and read back whole. Both paths are covered here, and so are
// the tree shapes they cost differently on — the piecemeal path carries one
// frame per open element, so fan-out and depth are separate axes.
//
// Every fixture runs in all three modes the processor has. `walk` is what a
// build that is not printing pays — parse and walk, no output; `minify` and
// `beautify` are the same pass with the printer on, the first rewriting tags and
// dropping what re-parses the same and the second only re-serializing. No
// visitors are registered, so `walk` is the floor all three share: `minify -
// walk` is what printing costs on that shape and `minify - beautify` is what the
// rewrites cost on top of serializing. Visitor cost is
// `html-parser-unit`'s.
//
// A copy prints no node and without an edit costs what `walk` does, so it runs
// over one document, with a visitor replacing every text.

import { createRequire } from "module";

/** @import syntax from "../../../lib/html/syntax.js" */
/** @import { Bench } from "tinybench" */

const require = createRequire(import.meta.url);

/** @type {typeof syntax} */
const {
	SourceProcessor,
	compressionPlugin,
	parser: { NodeType }
} = require("../../../lib/html/syntax.js");

// No large real-world HTML ships in the repo, so generate a deterministic
// document mixing tree construction, entity references, comments, lists/tables
// and RAWTEXT (<script>/<style>) elements.
/**
 * @param {number} blocks number of repeated sections
 * @returns {string} generated HTML document
 */
function makeHtml(blocks) {
	let out =
		"<!DOCTYPE html><html><head><title>Benchmark &amp; Co</title>" +
		"<style>.a{color:red;background:url(x.png)}</style></head><body>";
	for (let i = 0; i < blocks; i++) {
		out +=
			`<section class="c-${i}" id="i-${i}" data-x="${i}" hidden>` +
			`<h2>Heading ${i} &mdash; &#8212;</h2>` +
			`<p>Paragraph ${i} with <a href="/l/${i}?q=1&amp;r=2">a link</a> and <b>bold</b>.</p>` +
			`<!-- comment ${i} -->` +
			"<ul><li>one</li><li>two</li><li>three</li></ul>" +
			"<table><tr><td>a</td><td>b</td></tr></table>" +
			`<script>var x = ${i}; if (x < 2) { x++; }</script>` +
			"</section>\n";
	}
	return `${out}</body></html>`;
}

/**
 * One axis each: `wide table` and `nested lists` are wide with a shallow
 * repeating nest, `flat siblings` is one long run at depth 1, `deep nesting` a
 * narrow 20-deep spine. Together they separate per-sibling from per-frame cost.
 * @type {[string, string, { fragmentContext?: string, mergeStyles?: boolean }][]} name, source, extra process options
 */
const FIXTURES = [
	["document", makeHtml(2000), {}],
	// The context element seeds the tokenizer content mode.
	[
		"fragment, tr context",
		'<td class="c">cell <b>one</b> &amp; two</td>'.repeat(6000),
		{ fragmentContext: "tr" }
	],
	[
		"wide table",
		(() => {
			let s = "<table>";
			for (let i = 0; i < 8000; i++) {
				s += `<tr><td class=c${i}>cell ${i}</td><td>${i}</td></tr>`;
			}
			return `${s}</table>`;
		})(),
		{}
	],
	[
		"flat siblings",
		(() => {
			let s = "";
			for (let i = 0; i < 8000; i++) s += `<p class=c${i}>text ${i}</p>`;
			return s;
		})(),
		{}
	],
	[
		"nested lists",
		(() => {
			let s = "";
			for (let i = 0; i < 800; i++) {
				s += `<ul id=u${i}>`;
				for (let j = 0; j < 10; j++) {
					s += `<li><a href=/p${j}>item ${j}</a></li>`;
				}
				s += "</ul>";
			}
			return s;
		})(),
		{}
	],
	[
		"deep nesting",
		(() => {
			let s = "";
			for (let i = 0; i < 800; i++) {
				for (let j = 0; j < 20; j++) s += `<div class=l${j}>`;
				s += `<span>leaf ${i}</span>`;
				for (let j = 0; j < 20; j++) s += "</div>";
			}
			return s;
		})(),
		{}
	],
	// Elements that cannot print in pieces, so their subtrees are composed and read
	// back: a `<pre>` / `<textarea>` leading newline only survives re-parsing once the
	// children's text is in, and a `<template>` holds children in a content fragment.
	[
		"composed subtrees",
		(() => {
			let s = "";
			for (let i = 0; i < 2000; i++) {
				s += `<div><pre>\n\nkeep ${i}</pre><textarea>\n\nt ${i}</textarea><template><p>x${i}</p></template></div>`;
			}
			return s;
		})(),
		{}
	],
	// An omitted `<html>` / `<body>` start tag, held back until the first thing
	// inside it decides whether it materializes (it does here — the text is
	// whitespace the insertion modes would otherwise drop).
	[
		"implied start tags",
		(() => {
			let s = " ";
			for (let i = 0; i < 4000; i++) s += `<p>t${i}<b>b${i}</b>`;
			return s;
		})(),
		{}
	],
	// Critical CSS inlined into `<head>`: megabytes behind a handful of markup
	// delimiters. Every other fixture here runs about 12 bytes per `<`, so this is
	// the only one whose columns are sized from length rather than from markup.
	[
		"sparse inline style",
		(() => {
			const rule = ".a{color:red;margin:0;padding:0;border:0}\n";
			const css = rule.repeat(Math.ceil((2 * 1024 * 1024) / rule.length));
			return `<!DOCTYPE html><html><head><style>${css}</style></head><body><p>hello</p></body></html>`;
		})(),
		// A lone sheet has nothing to merge, so its body needs no closure scan.
		{ mergeStyles: true }
	]
];

/**
 * @param {Bench} bench bench
 * @returns {void}
 */
export default (bench) => {
	// A whole document, wide sibling lists and disjoint ranges that must stay as written.
	for (const [name, source] of [
		["document", FIXTURES[0][1]],
		[
			"sibling comments",
			`<main>${"<i>x</i><!-- drop -->".repeat(8000)}</main>`
		],
		[
			"table sections",
			`<table>${"<tbody><tr><td>a</td></tr></tbody>".repeat(5000)}</table>`
		],
		[
			"noscript conflicts",
			`<body>${'<noscript><!-- </noscript> --><p title="a">x</p></noscript><i id="b">y</i>'.repeat(700)}`
		]
	]) {
		bench.add(
			`unit benchmark "html-printer-unit", minify with compression (${name})`,
			() => {
				new SourceProcessor()
					.use(compressionPlugin)
					.process(source, { mode: "minify" });
			}
		);
	}

	for (const [name, source, options] of FIXTURES) {
		bench.add(`unit benchmark "html-printer-unit", walk (${name})`, () => {
			new SourceProcessor().process(source, options);
		});
		bench.add(`unit benchmark "html-printer-unit", beautify (${name})`, () => {
			new SourceProcessor().process(source, {
				...options,
				mode: "beautify"
			});
		});
		bench.add(`unit benchmark "html-printer-unit", minify (${name})`, () => {
			new SourceProcessor().process(source, { ...options, mode: "minify" });
		});
	}

	const [, page] = FIXTURES[0];
	bench.add('unit benchmark "html-printer-unit", copy (document)', () => {
		new SourceProcessor()
			.use({ [NodeType.Text]: (path) => path.replaceText("text") })
			.process(page, { mode: "copy" });
	});
};
