"use strict";

const { fixture } = require("../../helpers/fixture");

// cspell:ignore apos scrip
// cspell:ignore selectedcontent mtext colgroups
// cspell:ignore contenteditable enterkeyhint formenctype formmethod formtarget
// cspell:ignore inputmode writingsuggestions
// cspell:ignore noembed noframes optgroup
// cspell:ignore bgsound doctypehtml iewport abcb axxb viewbox

/** @import { HtmlNodeRef, HtmlAttribute } from "../../../lib/html/syntax-parser" */

const { execFileSync } = require("child_process");
const {
	A,
	Field,
	NodeType,
	parseHtml: parseHtmlRefs
} = require("../../../lib/html/syntax-parser");

const {
	builtinEmbeddedRenderer
} = require("../../../lib/html/builtinEmbeddedRenderer");
const { childrenOf } = require("../../helpers/materializeHtmlTree");
const serializeHtmlTree = require("../../helpers/serializeHtmlTree");

describe("builtinEmbeddedRenderer — what it loads", () => {
	// Run in a fresh process, so `require.cache` holds only what this loaded.
	it("loads neither parser until a body needs one", () => {
		const script = `
			const loaded = (file) => require.cache[file] !== undefined;
			const cssParser = ${JSON.stringify(
				require.resolve("../../../lib/css/syntax-parser")
			)};
			const htmlParser = ${JSON.stringify(
				require.resolve("../../../lib/html/syntax-parser")
			)};
			const { builtinEmbeddedRenderer } = require(${JSON.stringify(
				require.resolve("../../../lib/html/builtinEmbeddedRenderer")
			)});
			let picked = 0;
			const render = builtinEmbeddedRenderer({
				svg: true,
				get transforms() {
					picked++;
					return require(cssParser).pickTransforms({ shortenColors: false });
				}
			});
			const states = [];
			const state = (code) =>
				states.push({ code, css: loaded(cssParser), html: loaded(htmlParser), picked });
			state(render('{ "a" : 1 }', { type: "json", hostType: "html" }));
			state(render("a { color : #ff0000 }", { type: "css", hostType: "html" }));
			state(render("color : #ff0000", { type: "css", hostType: "html", as: "block-contents" }));
			process.stdout.write(JSON.stringify(states));
		`;
		/** @type {{ code: string, css: boolean, html: boolean, picked: number }[]} */
		const states = JSON.parse(
			execFileSync(process.execPath, ["-e", script], { encoding: "utf8" })
		);
		expect(states).toEqual([
			{ code: '{"a":1}', css: false, html: false, picked: 0 },
			{ code: "a{color:#ff0000}", css: true, html: false, picked: 1 },
			{ code: "color:#ff0000", css: true, html: false, picked: 1 }
		]);
	});

	it("keeps the CSS parser out of an HTML or XML minify with no CSS", () => {
		const script = `
			const cssParser = ${JSON.stringify(
				require.resolve("../../../lib/css/syntax-parser")
			)};
			const webpack = require(${JSON.stringify(
				require.resolve("../../../lib/index")
			)});
			(async () => {
				const states = [];
				const state = ({ code }) =>
					states.push({ code, css: require.cache[cssParser] !== undefined });
				state(await webpack.html.xmlMinify({ "a.svg": ${JSON.stringify(fixture("xml", "builtin-embedded-renderer-what-it-loads-keeps-the-css-parser-out-of-an-html-or"))} }, undefined, { css: {} }));
				state(await webpack.html.htmlMinify({ "a.html": ${JSON.stringify(fixture("html", "builtin-embedded-renderer-what-it-loads-keeps-the-css-parser-out-of-an-html-or-2"))} }, undefined, { css: {} }));
				state(await webpack.html.htmlMinify({ "a.html": ${JSON.stringify(fixture("html", "builtin-embedded-renderer-what-it-loads-keeps-the-css-parser-out-of-an-html-or-3"))} }, undefined, { css: { shortenColors: false } }));
				process.stdout.write(JSON.stringify(states));
			})();
		`;
		/** @type {{ code: string, css: boolean }[]} */
		const states = JSON.parse(
			execFileSync(process.execPath, ["-e", script], { encoding: "utf8" })
		);
		expect(states).toEqual([
			{
				code: '<svg xmlns="http://www.w3.org/2000/svg"><rect/></svg>',
				css: false
			},
			{ code: "<p>hi", css: false },
			{ code: "<style>a{color:#ff0000}</style>", css: true }
		]);
	});
});

describe("SourceProcessor — a print inside a print", () => {
	it("prints a document a visitor starts while the outer print runs", () => {
		const SourceProcessor = require("../../../lib/util/SourceProcessor");
		const htmlLanguage = require("../../../lib/html/language");
		const source = fixture(
			"html",
			"html-syntax-the-facade-holds-no-printer-until-something-prints"
		);
		const alone = new SourceProcessor(htmlLanguage).processSync(source, {
			mode: "minify"
		}).code;
		/** @type {string[]} */
		const inner = [];
		const nested = new SourceProcessor(htmlLanguage)
			.use(
				/** @type {import("../../../lib/html/syntax-printer").VisitorMap} */ ({
					[NodeType.Element]: () => {
						inner.push(
							new SourceProcessor(htmlLanguage).processSync(
								fixture(
									"html",
									"source-processor-a-run-inside-a-run-nested-print-inner"
								),
								{
									mode: "minify",
									collapseWhitespace: true
								}
							).code
						);
					}
				})
			)
			.processSync(source, { mode: "minify" }).code;
		expect(inner.length).toBeGreaterThan(0);
		for (const code of inner) expect(code).toMatchSnapshot();
		expect(nested).toBe(alone);
	});

	it("minifies an embedded document with a print of its own", () => {
		const SourceProcessor = require("../../../lib/util/SourceProcessor");
		const htmlLanguage = require("../../../lib/html/language");
		const { code } = new SourceProcessor(htmlLanguage).processSync(
			fixture("html", "source-processor-a-run-inside-a-run-srcdoc-renderer"),
			{
				mode: "minify",
				collapseWhitespace: true,
				renderEmbeddedSource: (body, offer) =>
					offer.type === "html"
						? new SourceProcessor(htmlLanguage).processSync(body, {
								mode: "minify",
								collapseWhitespace: true
							}).code
						: undefined
			}
		);
		expect(code).toMatchSnapshot();
	});

	it("keeps the outer print's sorted attributes while a renderer prints", () => {
		const SourceProcessor = require("../../../lib/util/SourceProcessor");
		const htmlLanguage = require("../../../lib/html/language");
		/**
		 * @param {boolean} nest whether the renderer prints a document of its own
		 * @returns {string} the outer print
		 */
		const print = (nest) =>
			new SourceProcessor(htmlLanguage).processSync(
				fixture(
					"html",
					"source-processor-a-run-inside-a-run-sorted-attributes-outer"
				),
				{
					mode: "minify",
					sortAttributes: true,
					sortTokenLists: true,
					renderEmbeddedSource: (body) => {
						if (nest) {
							new SourceProcessor(htmlLanguage).processSync(
								fixture(
									"html",
									"source-processor-a-run-inside-a-run-sorted-attributes-inner"
								),
								{
									mode: "minify",
									sortAttributes: true,
									sortTokenLists: true,
									renderEmbeddedSource: (inner) => inner
								}
							);
						}
						return body;
					}
				}
			).code;
		const alone = print(false);
		expect(print(true)).toBe(alone);
		expect(alone).toContain('class="a b"');
	});
});

// The shapes a fold is declined for, which a build does not reach: webpack
// resolves an `@import` away long before the HTML minifier sees the sheet.
describe("SourceProcessor — merging adjacent <style>", () => {
	const SourceProcessor = require("../../../lib/util/SourceProcessor");
	const htmlLanguage = require("../../../lib/html/language");

	/**
	 * @param {string} html input markup
	 * @returns {string} the minified serialization
	 */

	it("closes a sheet as its end of input closes it", () => {
		const { sheetClosing } = require("../../../lib/html/syntax-parser");

		for (const [sheet, closing] of /** @type {[string, string | null][]} */ ([
			// §4.3.6: whitespace may open and end a url; a bad one runs to a `)`.
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input"
				),
				")}"
			],
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-2"
				),
				")}"
			],
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-3"
				),
				"}"
			],
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-4"
				),
				")}"
			],
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-5"
				),
				"}"
			],
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-6"
				),
				"){}"
			],
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-7"
				),
				")}"
			],
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-8"
				),
				")}"
			],
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-9"
				),
				")}"
			],
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-10"
				),
				")}"
			],
			// A quoted url is a function holding a string.
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-11"
				),
				'")}'
			],
			// Part of a longer name, `url(` is a function's name, not a url token.
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-12"
				),
				")}"
			],
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-13"
				),
				")}"
			],
			// An escape starts a name, so `@` opens an at-rule; one before a
			// newline is no escape, and `@` a delimiter opening a prelude.
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-14"
				),
				";"
			],
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-15"
				),
				";"
			],
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-16"
				),
				"{}"
			],
			// Past whitespace and comments, a custom property's open value is kept.
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-17"
				),
				null
			],
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-18"
				),
				null
			],
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-19"
				),
				")}"
			],
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-20"
				),
				"*/}"
			],
			// A lone backslash escapes whatever would follow it.
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-21"
				),
				null
			],
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-22"
				),
				null
			],
			// After `#` the name is a hash token, so its `(` opens no url.
			[
				fixture(
					"html",
					"source-processor-merging-adjacent-style-closes-a-sheet-as-its-end-of-input-23"
				),
				'")}'
			]
		])) {
			expect({ sheet, closing: sheetClosing(sheet) }).toEqual({
				sheet,
				closing
			});
		}
	});

	it("minifies a joined run as one sheet on the asynchronous path too", async () => {
		const builtin = builtinEmbeddedRenderer();
		/** @type {string[]} */
		const offered = [];
		const { code } = await new SourceProcessor(htmlLanguage).processAsync(
			fixture(
				"html",
				"source-processor-merging-adjacent-style-minifies-a-joined-run-as-one-sheet-on"
			),
			{
				mode: "minify",
				mergeStyles: true,
				renderEmbeddedSource: async (source, hole) => {
					offered.push(source);
					return builtin(source, hole);
				}
			}
		);
		expect(code).toMatchSnapshot();
		// Once, joined as written: each ends at a rule, so no answer is waited for.
		expect(offered).toEqual(["a{color:red} b{color:red}"]);
	});
});

// Only what a unit test reaches better than a build does: the shapes a run is
// declined for. A real build is the `minimize-merge-scripts` config case.
describe("SourceProcessor — merging adjacent <script>", () => {
	const SourceProcessor = require("../../../lib/util/SourceProcessor");
	const htmlLanguage = require("../../../lib/html/language");

	// `output.html.inline` prints a sentinel and swaps the chunk's code in after
	// the print, so what a guard would read there is not what ends up running.
	it("declines a run whose bodies the print does not itself write", () => {
		const html = fixture(
			"html",
			"source-processor-merging-adjacent-script-folds-a-run-into-one-element"
		);
		/** @type {import("../../../lib/util/dataURL").DeferredEmbeddedSource[]} */
		const holes = [];
		const printed = new SourceProcessor(htmlLanguage).processSync(html, {
			mode: "minify",
			mergeScripts: true,
			deferEmbeddedSource: holes
		}).code;
		expect(holes).toHaveLength(2);
		expect(holes.map((hole) => hole.source)).toEqual(["a()", "b()"]);
		expect(printed.match(/<script\b/g)).toHaveLength(2);
	});
});

describe("SourceProcessor — enumerated attribute values", () => {
	const { ENUMERATED_KEYWORDS } = require("../../../lib/html/data");

	// Written out rather than read off the table: generating the expectation from
	// the thing under test would pass just as happily with an entry deleted.
	const EXPECTED = [
		"* autocapitalize",
		"* contenteditable",
		"* dir",
		"* draggable",
		"* enterkeyhint",
		"* hidden",
		"* inputmode",
		"* popover",
		"* spellcheck",
		"* translate",
		"* writingsuggestions",
		"a referrerpolicy",
		"area referrerpolicy",
		"audio crossorigin",
		"audio preload",
		"button formenctype",
		"button formmethod",
		"button popovertargetaction",
		"button type",
		"dialog closedby",
		"form autocomplete",
		"form enctype",
		"form method",
		"iframe loading",
		"iframe referrerpolicy",
		"img crossorigin",
		"img decoding",
		"img fetchpriority",
		"img loading",
		"img referrerpolicy",
		"input formenctype",
		"input formmethod",
		"input popovertargetaction",
		"input type",
		"link crossorigin",
		"link fetchpriority",
		"link referrerpolicy",
		"script crossorigin",
		"script fetchpriority",
		"script referrerpolicy",
		"td scope",
		"template shadowrootmode",
		"th scope",
		"track kind",
		"video crossorigin",
		"video preload"
	];

	it("enumerates exactly the attributes it claims to", () => {
		/** @type {string[]} */
		const actual = [];
		for (const element of Object.keys(ENUMERATED_KEYWORDS)) {
			for (const attribute of Object.keys(ENUMERATED_KEYWORDS[element])) {
				actual.push(`${element} ${attribute}`);
			}
		}
		expect(actual.sort()).toEqual(EXPECTED);
	});
});

describe("SourceProcessor — an enumerated value naming no keyword", () => {
	const {
		ENUMERATED_KEYWORDS,
		INVALID_VALUE_DEFAULT_DIFFERS,
		REDUNDANT_DEFAULT_ATTRIBUTES
	} = require("../../../lib/html/data");

	// The pairs both tables name are the only ones the drop can reach: it needs a
	// default to fall to, and a keyword set to know the value names none of them.
	/** @type {[string, string][]} */
	const PAIRS = [];
	for (const element of Object.keys(REDUNDANT_DEFAULT_ATTRIBUTES)) {
		const enumerated = ENUMERATED_KEYWORDS[element];
		if (enumerated === undefined) continue;
		for (const attribute of Object.keys(
			REDUNDANT_DEFAULT_ATTRIBUTES[element]
		)) {
			if (enumerated[attribute] !== undefined) {
				PAIRS.push([element, attribute]);
			}
		}
	}

	it("reaches exactly the pairs both tables name", () => {
		expect(
			PAIRS.map(([element, attribute]) => `${element} ${attribute}`).sort()
		).toEqual([
			"button type",
			"form enctype",
			"form method",
			"input type",
			"track kind"
		]);
	});

	it("names no pair the drop cannot reach", () => {
		const reachable = new Set(
			PAIRS.map(([element, attribute]) => `${element} ${attribute}`)
		);
		for (const entry of INVALID_VALUE_DEFAULT_DIFFERS) {
			expect(reachable.has(entry)).toBe(true);
		}
	});
});

describe("SourceProcessor — removeRedundantAttributes and script charset", () => {
	/**
	 * @param {string} html input markup
	 * @returns {string} the minified serialization
	 */

	it("reads nothing past a tag, comment or declaration left open", () => {
		const { declaresUtf8 } = require("../../../lib/html/syntax-parser");

		for (const html of [
			fixture(
				"html",
				"source-processor-remove-redundant-attributes-and-script-charset-reads-nothing"
			),
			fixture(
				"html",
				"source-processor-remove-redundant-attributes-and-script-charset-reads-nothing-2"
			),
			fixture(
				"html",
				"source-processor-remove-redundant-attributes-and-script-charset-reads-nothing-3"
			),
			fixture(
				"html",
				"source-processor-remove-redundant-attributes-and-script-charset-reads-nothing-4"
			),
			fixture(
				"html",
				"source-processor-remove-redundant-attributes-and-script-charset-reads-nothing-5"
			),
			fixture(
				"html",
				"source-processor-remove-redundant-attributes-and-script-charset-reads-nothing-6"
			)
		]) {
			expect(declaresUtf8(html)).toBe(false);
		}
		expect(
			declaresUtf8(
				fixture(
					"html",
					"source-processor-remove-redundant-attributes-and-script-charset-reads-nothing-7"
				)
			)
		).toBe(true);
		expect(
			declaresUtf8(
				fixture(
					"html",
					"source-processor-remove-redundant-attributes-and-script-charset-reads-nothing-8"
				)
			)
		).toBe(true);
	});
});

describe("SourceProcessor — renderEmbeddedSource", () => {
	const SourceProcessor = require("../../../lib/util/SourceProcessor");
	const htmlLanguage = require("../../../lib/html/language");

	/**
	 * @param {string} html input markup
	 * @param {import("../../../lib/html/syntax-printer").EmbeddedSourceRenderer=} renderEmbeddedSource the renderer
	 * @returns {string} the minified serialization
	 */
	const minify = (html, renderEmbeddedSource) =>
		new SourceProcessor(htmlLanguage).processSync(html, {
			mode: "minify",
			renderEmbeddedSource
		}).code;

	it("is usable again after a deferred print throws", async () => {
		// The throw never reaches where `process` clears the deferred callback, so
		// without a teardown the next ordinary print returns nothing.
		let explode = true;
		const processor = new SourceProcessor(htmlLanguage).use({
			[NodeType.Element]: () => {
				if (explode) throw new Error("boom");
			}
		});

		await expect(
			processor.processAsync(
				fixture(
					"html",
					"html-syntax-the-facade-holds-no-printer-until-something-prints"
				),
				{
					mode: "minify",
					renderEmbeddedSource: () => undefined
				}
			)
		).rejects.toThrow("boom");

		explode = false;

		expect(
			processor.processSync(
				fixture(
					"html",
					"source-processor-render-embedded-source-is-usable-again-after-a-deferred-print"
				),
				{ mode: "minify" }
			).code
		).toMatchSnapshot();
	});

	it("prints again where an answer overturns a choice made on the source", async () => {
		// Each choice is one a deferred print makes on the source: the emptied
		// sheet and list go with their elements; the sheet the input left open
		// in a custom property's value is kept as written, on its own.
		const html = fixture(
			"html",
			"source-processor-render-embedded-source-prints-again-where-an-answer-overturns-a"
		);
		const options = {
			mode: /** @type {"minify"} */ ("minify"),
			mergeStyles: true,
			removeEmptyAttributes: true,
			removeEmptyElements: true
		};
		const builtin = builtinEmbeddedRenderer();
		/** @type {string[]} */
		const offered = [];
		const now = new SourceProcessor(htmlLanguage).processSync(html, {
			...options,
			renderEmbeddedSource: builtin
		});
		const later = await new SourceProcessor(htmlLanguage).processAsync(html, {
			...options,
			renderEmbeddedSource: async (source, hole) => {
				offered.push(source);
				return builtin(source, hole);
			}
		});

		expect(now.code).toMatchSnapshot();
		expect(later.code).toBe(now.code);
		// The second print reads the first one's answers rather than asking again.
		expect(offered).toEqual([
			"a{}",
			"color:",
			".a{--x:f(",
			".b{color:red}",
			"1"
		]);
	});

	it("writes a rendered srcdoc back so it parses to what came out", () => {
		const payload = "<p class=\"a\" data-x='y'>a & b < c > d</p>";
		const out = minify(
			fixture(
				"html",
				"source-processor-render-embedded-source-writes-a-rendered-srcdoc-back-so-it"
			),
			(source, info) => (info.type === "html" ? payload : source)
		);
		/** @type {string | undefined} */
		let readBack;
		new SourceProcessor(htmlLanguage)
			.use({
				[NodeType.Element]: (path) => {
					if (path.name() !== "iframe") return;
					const srcdoc = path.fieldNamed(Field.attributes, "srcdoc");
					if (srcdoc !== 0) readBack = path.value(srcdoc);
				}
			})
			.processSync(out, {});
		expect(readBack).toBeDefined();
		expect(readBack).toBe(payload);
	});

	it("keeps the body when the renderer answers with something other than text", () => {
		// `srcdoc` is written back escaped, so a non-string would reach the escaper.
		const doc = fixture(
			"html",
			"source-processor-render-embedded-source-keeps-the-body-when-the-renderer-answers"
		);
		const untouched = minify(doc);
		for (const answer of [undefined, null, 42, {}]) {
			const renderer = () => answer;
			// @ts-expect-error an answer other than text, on purpose
			expect(minify(doc, renderer)).toBe(untouched);
		}
	});
});

describe("SourceProcessor — inline CSS honors the target's abilities", () => {
	const SourceProcessor = require("../../../lib/util/SourceProcessor");
	const htmlLanguage = require("../../../lib/html/language");

	/**
	 * A `style=""` is serialized while the walk streams the open tag, before that
	 * element's printer runs, so its options must stay bound for the whole print —
	 * otherwise the attribute reads the previous print's target. `#rrggbbaa`
	 * landed in Chrome 62, so the two selections sit either side of that one
	 * ability and the browsers decide it rather than a flag.
	 * @param {string} browser the browserslist selection to minify for
	 * @returns {string} the minified serialization
	 */
	const minifyFor = (browser) =>
		new SourceProcessor(htmlLanguage).processSync(
			fixture(
				"html",
				"source-processor-inline-css-honors-the-target-s-abilities-shortens-both-the"
			),
			{
				mode: "minify",
				renderEmbeddedSource: builtinEmbeddedRenderer({
					environment: { browsers: [browser] }
				})
			}
		).code;

	it("does not carry one print's target into the next", () => {
		minifyFor("chrome 62");
		expect(minifyFor("chrome 50")).toMatchSnapshot();
	});
});

describe("htmlMinify — embedded code a minifier fails on", () => {
	const htmlMinify = require("../../../lib/html/htmlMinify");

	const page = fixture(
		"html",
		"html-minify-embedded-code-a-minifier-fails-on-reports-what-webpack-s-own-css"
	);

	it("keeps a style element whose CSS answer would close it early", async () => {
		const { code } = await htmlMinify(
			{
				"page.html": fixture(
					"html",
					"html-minify-embedded-code-a-minifier-fails-on-keeps-a-style-element-whose-css"
				)
			},
			undefined,
			{
				renderEmbeddedSource: (
					/** @type {string} */ _source,
					/** @type {{ type: string }} */ info
				) => (info.type === "css" ? "a{b:'</style><b>x</b>'}" : undefined)
			}
		);
		// The quoted attribute holds the answer as it is.
		expect(code).toMatchSnapshot();
	});

	it("keeps a body the caller's minifier fails on, reported once", async () => {
		const { code, errors } = await htmlMinify(
			{ "page.html": page },
			undefined,
			{
				renderEmbeddedSource: (
					/** @type {string} */ _source,
					/** @type {{ type: string }} */ info
				) => {
					if (info.type === "css") throw new Error("failing CSS minifier");
					return undefined;
				}
			}
		);
		// Webpack's own CSS minifier is not asked after the caller's failed.
		expect(code).toMatchSnapshot();
		expect(errors).toEqual([
			expect.objectContaining({ message: "failing CSS minifier" }),
			expect.objectContaining({ message: "failing CSS minifier" })
		]);
	});

	it("keeps a body the caller's minifier answers with errors beside code", async () => {
		const { code, errors } = await htmlMinify(
			{
				"page.html": fixture(
					"html",
					"html-minify-embedded-code-a-minifier-fails-on-keeps-a-body-the-caller-s-minifier"
				)
			},
			undefined,
			{
				renderEmbeddedSource: () => ({
					code: "broken",
					errors: [new Error("failing CSS minifier")]
				})
			}
		);
		expect(code).toMatchSnapshot();
		expect(errors).toHaveLength(1);
	});
});

describe("SourceProcessor — print modes", () => {
	const SourceProcessor = require("../../../lib/util/SourceProcessor");
	const htmlLanguage = require("../../../lib/html/language");

	/**
	 * @param {string} source html source
	 * @param {import("../../../lib/util/SourceProcessor").PrintOptions["mode"]} mode print mode
	 * @returns {string} its serialization
	 */

	it("prints nothing unless output is asked for", () => {
		expect(
			new SourceProcessor(htmlLanguage).processSync(
				fixture(
					"html",
					"html-syntax-the-facade-holds-no-printer-until-something-prints"
				)
			)
		).toBeUndefined();
	});
});

describe("SourceProcessor — the leading newline of `<pre>`", () => {
	// Run in a heap far smaller than a copy of every subtree would take, which a
	// per-element read of the composed children's first character used to make.
	it.each([
		["<pre>", ""],
		["<svg> under a renderer", "-2"]
	])("prints %s nested 20000 deep in a small heap", (_, suffix) => {
		const script = `
			const { SourceProcessor } = require(${JSON.stringify(
				require.resolve("../../../lib/html/syntax")
			)});
			const source = require("fs").readFileSync(0, "utf8");
			const { code } = new SourceProcessor(htmlLanguage).processSync(source, {
				mode: "minify",
				renderEmbeddedSource: () => undefined
			});
			process.stdout.write(String(code === source));
		`;
		expect(
			execFileSync(
				process.execPath,
				["--max-old-space-size=128", "-e", script],
				{
					encoding: "utf8",
					input: fixture(
						"html",
						`source-processor-the-leading-newline-of-pre-prints-nested-20000-deep-in-a-small-heap${suffix}`
					),
					stdio: "pipe"
				}
			)
		).toBe("true");
	});
});

describe("SourceProcessor — reusing work across a print", () => {
	const SourceProcessor = require("../../../lib/util/SourceProcessor");
	const htmlLanguage = require("../../../lib/html/language");

	/**
	 * @param {string} html input markup
	 * @param {Partial<import("../../../lib/html/syntax-parser").HtmlProcessOptions>=} options extra process options
	 * @returns {string} the minified serialization
	 */
	const minify = (html, options) =>
		new SourceProcessor(htmlLanguage).processSync(html, {
			mode: "minify",
			...options
		}).code;

	it("opens no template delimiter across a dropped comment", () => {
		const html = fixture(
			"html",
			"html-minify-opens-no-template-delimiter-across-a-dropped-comment"
		);
		expect(minify(html)).toBe(
			"<p>&#123;{value}}</p>\n<p>&#123;%v%}</p>\n<p>&#36;{v}</p>\n<p>{{a}}{b}</p>\n"
		);
	});

	it("does not carry a style attribute's result into a renderer with other options", () => {
		const html = fixture(
			"html",
			"source-processor-reusing-work-across-a-print-does-not-carry-a-style-attribute-s"
		);
		const plain = { renderEmbeddedSource: builtinEmbeddedRenderer() };
		expect(minify(html, plain)).toMatchSnapshot();
		expect(
			minify(html, {
				renderEmbeddedSource: builtinEmbeddedRenderer({
					convertLengthUnits: true
				})
			})
		).toMatchSnapshot();
		expect(minify(html, plain)).toMatchSnapshot();
	});

	it("marks each stylesheet it offers as one embedded in this document", async () => {
		const html = fixture(
			"html",
			"html-printer-marks-each-stylesheet-it-offers-as-one-embedded-in-this-document"
		);
		const svg = fixture(
			"xml",
			"html-printer-marks-each-stylesheet-it-offers-as-one-embedded-in-this-document"
		);
		/** @type {(string | undefined)[]} */
		const offered = [];
		/** @type {import("../../../lib/html/syntax-printer").EmbeddedSourceRenderer} */
		const record = (source, info) => {
			if (info.type === "css") offered.push(info.as);
			return undefined;
		};
		for (const xml of [false, true]) {
			const options = {
				xml,
				mode: /** @type {"minify"} */ ("minify"),
				renderEmbeddedSource: record
			};
			new SourceProcessor(htmlLanguage).processSync(xml ? svg : html, options);
			await new SourceProcessor(htmlLanguage).processAsync(
				xml ? svg : html,
				options
			);
		}

		// A `data:text/css` URL is a stylesheet of its own, so it carries no `as`.
		const sheets = ["embedded-stylesheet", "block-contents", undefined];
		expect(offered).toEqual([
			...sheets,
			...sheets,
			"embedded-stylesheet",
			"embedded-stylesheet"
		]);
	});

	/**
	 * @param {string} html input markup
	 * @returns {string} the tag name of the document's deepest element
	 */
	const deepestTagName = (html) => {
		let node = parseHtmlRefs(html);
		for (;;) {
			const children = childrenOf(node);
			if (children.length === 0) return A.name(node);
			node = children[children.length - 1];
		}
	};

	it("reads back every name of a document that dirties the whole memo", () => {
		// A slot is picked by first character and length, so 512 consecutive
		// lengths reach every one — the parse that drops the memo whole.
		const SLOTS = 512;
		/** @type {string[]} */
		const names = [];
		/**
		 * @param {import("../../../lib/html/syntax-parser").HtmlNodeRef} node node
		 * @returns {void}
		 */
		const walk = (node) => {
			for (const child of childrenOf(node)) {
				if (A.type(child) === NodeType.Element) {
					names.push(A.name(child));
					walk(child);
				}
			}
		};
		walk(
			parseHtmlRefs(
				fixture(
					"html",
					"source-processor-reusing-work-across-a-print-reads-back-every-name-of-a-document"
				)
			)
		);
		expect(names).toHaveLength(SLOTS + 3);
		expect(names[3]).toBe("x-a");
		expect(names[names.length - 1]).toBe(`x-${"a".repeat(SLOTS)}`);
		// A second parse must not be handed anything the first left in a slot.
		expect(
			deepestTagName(
				fixture(
					"html",
					"source-processor-reusing-work-across-a-print-reads-back-the-name-it-was-given"
				)
			)
		).toBe("my-widget");
	});
});

describe("htmlMinify — a srcdoc document", () => {
	const htmlMinify = require("../../../lib/html/htmlMinify");

	it("minifies one declaring another encoding, as it is text of its page", async () => {
		const result = await htmlMinify(
			{
				"page.html": fixture(
					"html",
					"html-minify-reads-a-srcdoc-document-as-the-text-of-its-page"
				)
			},
			undefined,
			{ as: "srcdoc" }
		);
		expect(result.warnings).toBeUndefined();
		expect(result.code).toContain("<p>a & b");
	});
});

describe("htmlMinify — a page in another encoding", () => {
	const htmlMinify = require("../../../lib/html/htmlMinify");
	const util = require("util");

	// Shift_JIS only where the runtime decodes it
	const decodesShiftJis = (() => {
		try {
			return new util.TextDecoder("shift_jis").encoding === "shift_jis";
		} catch (_err) {
			return false;
		}
	})();
	const itShiftJis = decodesShiftJis ? it : it.skip;

	/**
	 * @param {string} name the fixture's name past the shared prefix
	 * @returns {string} its source
	 */
	const page = (name) =>
		fixture(
			"html",
			`html-minify-writes-a-page-in-another-encoding-back-in-it${name}`
		);

	/**
	 * @param {string} text characters
	 * @returns {string} their Shift_JIS bytes, one character per byte
	 */
	const sjis = (text) =>
		Buffer.from(
			text.replace(/[^\0-\u007F]/g, (char) =>
				Buffer.from(
					/** @type {Record<string, number[]>} */ ({
						日: [0x93, 0xfa],
						本: [0x96, 0x7b],
						ぜ: [0x82, 0xba],
						ひ: [0x82, 0xd0]
					})[char]
				).toString("latin1")
			),
			"latin1"
		).toString("latin1");

	itShiftJis(
		"minifies its characters and writes them back in its encoding",
		async () => {
			const result = await htmlMinify({ "page.html": page("") });
			expect(result.warnings).toBeUndefined();
			// a character Shift_JIS lacks is written as a reference
			expect(result.code).toBe(
				sjis("<meta charset=shift_jis><p title=日本>ぜひ & &#xa9; A")
			);
		}
	);

	itShiftJis(
		"keeps a script body as written where its answer needs a character the encoding lacks",
		async () => {
			const result = await htmlMinify({ "page.html": page("-2") }, undefined, {
				renderEmbeddedSource: (source) =>
					source.replace("\\u00e9", "\u00E9").replace(/ = /g, "=")
			});
			expect(result.code).toBe(
				sjis(
					'<meta charset=shift_jis><script>var a = "\\u00e9", b = "日本"</script><script>var c="ぜひ"</script>'
				)
			);
		}
	);

	it("leaves an ISO-2022-JP page as written", async () => {
		const source = page("-3");
		const result = await htmlMinify({ "page.html": source });
		expect(result.code).toBe(source);
		expect(result.warnings).toEqual([
			expect.stringMatching(/^Left as written/)
		]);
	});

	it.each([
		// ASCII, so its bytes read back, but each reference to ESC would be an escape
		["-5", "an ISO-2022-JP page referring to ESC"],
		// a NUL is read as U+FFFD, which a script would hold as a reference
		["-6", "a page holding a NUL"]
	])("leaves %s, %s, as written", async (name) => {
		const source = page(name);
		const result = await htmlMinify({ "page.html": source });
		expect(result.code).toBe(source);
		expect(result.warnings).toEqual([
			expect.stringMatching(/^Left as written/)
		]);
	});

	it("leaves text that is not one character per byte as written", async () => {
		const source = page("-4");
		const result = await htmlMinify({ "page.html": source });
		expect(result.code).toBe(source);
		expect(result.warnings).toEqual([
			expect.stringMatching(/^Left as written/)
		]);
	});
});

describe("htmlMinify export", () => {
	it("is the minifier itself, reachable from the public entry", () => {
		const webpack = require("../../..");

		expect(webpack.html.htmlMinify).toBe(
			require("../../../lib/html/htmlMinify")
		);
	});

	it("carries the minimizer contract minimizer-webpack-plugin dispatches on", () => {
		const webpack = require("../../..");

		const { htmlMinify } = webpack.html;

		expect(htmlMinify.getTypes()).toEqual(["html"]);
		expect(htmlMinify.getEmbeddedTypes()).toContain("css");
		expect(htmlMinify.supportsWorkerThreads()).toBe(true);
		expect(htmlMinify.filter("a.html")).toBe(true);
		expect(htmlMinify.filter("a.css")).toBe(false);
	});

	it("minifies through the public entry", async () => {
		const webpack = require("../../..");

		const { htmlMinify } = webpack.html;

		const { code } = await htmlMinify({
			"a.html": fixture(
				"html",
				"html-minify-export-minifies-through-the-public-entry"
			)
		});

		// `</p>` is an optional end tag, so minifying drops it.
		expect(code).toMatchInlineSnapshot('"<p class=x>  a  "');
	});

	it("writes the extracted comments' banner as an HTML comment, at the end", () => {
		const htmlMinify = require("../../../lib/html/htmlMinify");

		expect(htmlMinify.formatBanner("see a.LICENSE.txt")).toBe(
			"<!-- see a.LICENSE.txt -->"
		);
		// A filename spelling `-->` or `--!>` must not end the comment early.
		expect(htmlMinify.formatBanner("see p-->x--!>y--->z.LICENSE.txt")).toBe(
			"<!-- see p- ->x- -!>y-- ->z.LICENSE.txt -->"
		);
		expect(htmlMinify.getBannerPosition()).toBe("end");
	});
});

describe("SourceProcessor — parseError while printing", () => {
	const SourceProcessor = require("../../../lib/util/SourceProcessor");
	const htmlLanguage = require("../../../lib/html/language");

	it("reports the source's errors, not the printed form's", () => {
		// Foster parenting makes the print read itself back, and the printed form
		// opens with text: an error of its own that the source does not have.
		const html = fixture(
			"html",
			"source-processor-parse-error-while-printing-reports-the-source-s-errors-not-the"
		);
		/** @type {string[]} */
		const parsed = [];
		parseHtmlRefs(html, 0, {
			parseError: (input, code, start) => {
				parsed.push(`${code}@${start}`);
			}
		});
		/** @type {string[]} */
		const printed = [];
		const { code } = new SourceProcessor(htmlLanguage).processSync(html, {
			mode: "minify",
			parseError: (input, code, start) => {
				printed.push(`${code}@${start}`);
			}
		});
		expect(code).toMatchSnapshot();
		expect(printed).toEqual(parsed);
		expect(printed).not.toContain("expected-doctype-but-got-chars@0");
	});
});

/** @typedef {import("../../../lib/html/syntax-printer").HtmlProcessOptions & import("../../../lib/html/syntax-printer").HtmlPrintOptions & { mode: "minify" | "beautify" }} HtmlPrint */

// Prints read back as a browser reads them: with scripting on, as `grammar`
// parses the source it prints, and in the fragment context it was parsed in.
describe("SourceProcessor — printing what re-parses to the same tree", () => {
	const SourceProcessor = require("../../../lib/util/SourceProcessor");
	const htmlLanguage = require("../../../lib/html/language");

	/**
	 * @param {string} source html source
	 * @param {HtmlPrint} options print options
	 * @returns {string} the printed document
	 */
	const print = (source, options) =>
		new SourceProcessor(htmlLanguage).processSync(source, options).code;

	it("keeps the end tag of a cell or caption last in a template", () => {
		// `</template>` clears the formatting list back to one marker only, so
		// the one an open cell or caption pushed is taken and the template's stays.
		const minify = (/** @type {string} */ name) =>
			print(
				fixture(
					"html",
					`source-processor-printing-what-re-parses-to-the-same-tree-keeps-the-end-tag-of-a-cell-or-caption-last-in-a-template${name}`
				),
				{
					mode: "minify"
				}
			);
		expect(minify("")).toContain("<td>x</td></template>");
		expect(minify("-2")).toContain("<caption>x</caption></template>");
		// An element that pushes no marker still leaves its end tag to it.
		expect(minify("-3")).toContain("<li>a</template>");
	});

	it("prints as written where a noscript body leaves a comment open", () => {
		// With scripting off the comment runs past `</noscript>` into the attribute,
		// whose value the print would spell another way.
		const source = fixture(
			"html",
			"source-processor-printing-what-re-parses-to-the-same-tree-prints-as-written-where-a-noscript-body-leaves-a-comment-open"
		);
		expect(print(source, { mode: "minify" })).toBe(source);
		// Markup that reads alike either way is still minified.
		const plain = fixture(
			"html",
			"source-processor-printing-what-re-parses-to-the-same-tree-prints-as-written-where-a-noscript-body-leaves-a-comment-open-2"
		);
		expect(print(plain, { mode: "minify" })).toMatchSnapshot();
	});

	it("prints as written where the doctype mode depends on the reader", () => {
		// An empty system id is given for the standard, missing for some browsers,
		// and the mode it picks decides whether `<table>` closes the `<p>`.
		const disputed = fixture(
			"html",
			"source-processor-printing-what-re-parses-to-the-same-tree-prints-as-written-where-the-doctype-mode-depends-on-the-reader"
		);
		expect(print(disputed, { mode: "minify" })).toBe(disputed);
		const named = fixture(
			"html",
			"source-processor-printing-what-re-parses-to-the-same-tree-prints-as-written-where-the-doctype-mode-depends-on-the-reader-2"
		);
		expect(print(named, { mode: "minify" })).toMatchSnapshot();
	});

	describe("a fragment", () => {
		it("reads a checked print back as the options leave it, reporting nothing twice", () => {
			// A foreign context is read back, with what the options drop dropped there
			// too, and the read back reports no error of its own.
			const source = fixture(
				"html",
				"source-processor-printing-what-re-parses-to-the-same-tree-a-fragment-reads-a"
			);
			/** @type {string[]} */
			const errors = [];
			const options = {
				mode: /** @type {const} */ ("minify"),
				fragmentContext: "svg path",
				removeRedundantAttributes: /** @type {const} */ ("all"),
				parseError: (
					/** @type {string} */ _input,
					/** @type {string} */ code
				) => {
					errors.push(code);
				}
			};
			const printed = print(source, options);
			const once = [...errors];
			errors.length = 0;
			expect(print(source, options)).toBe(printed);
			expect(printed).toMatchInlineSnapshot(
				`"<p><script>a()</script><input value class><span></span><b>x& y</b>"`
			);
			expect(errors).toEqual(once);
			expect(errors).toContain("missing-semicolon-after-character-reference");
			expect(errors).toContain(
				"non-void-html-element-start-tag-with-trailing-solidus"
			);
		});
	});
});

describe("SourceProcessor — attribute values the minifier rewrites", () => {
	const SourceProcessor = require("../../../lib/util/SourceProcessor");
	const htmlLanguage = require("../../../lib/html/language");

	/**
	 * @param {string} source html source
	 * @returns {{ name: string, value: string }[][]} each element's attributes, decoded
	 */
	const attributes = (source) => {
		/** @type {{ name: string, value: string }[][]} */
		const out = [];
		new SourceProcessor(htmlLanguage)
			.use({
				[NodeType.Element]: (path) => {
					/** @type {{ name: string, value: string }[]} */
					const list = [];
					for (let i = 0, n = path.fieldCount(Field.attributes); i < n; i++) {
						const attribute = path.field(i, Field.attributes);
						list.push({
							name: path.name(attribute),
							value: path.value(attribute)
						});
					}
					out.push(list);
				}
			})
			.processSync(source);
		return out;
	};

	it.each([
		// The shortest spelling of a value carrying references, `=` keeping it
		// quoted and the `&` that opens nothing left bare.
		[
			fixture(
				"html",
				"source-processor-attribute-values-the-minifier-rewrites-writes-p-title-a-amp-b-c"
			),
			fixture(
				"html",
				"source-processor-attribute-values-the-minifier-rewrites-writes-p-title-a-amp-b-c-2"
			)
		],
		// `&#` opens a numeric reference whatever follows it.
		[
			fixture(
				"html",
				"source-processor-attribute-values-the-minifier-rewrites-writes-p-amp-x-p-a-title"
			),
			fixture(
				"html",
				"source-processor-attribute-values-the-minifier-rewrites-writes-p-amp-x-p-a-title-2"
			)
		],
		// A rewrite holding both quotes and no reference cannot take other quotes, so
		// the source spelling stands.
		[
			fixture(
				"html",
				"source-processor-attribute-values-the-minifier-rewrites-writes-img-srcset-a-b"
			),
			fixture(
				"html",
				"source-processor-attribute-values-the-minifier-rewrites-writes-img-srcset-a-b"
			)
		],
		[
			fixture(
				"html",
				"source-processor-attribute-values-the-minifier-rewrites-writes-p-class-a-x-p"
			),
			fixture(
				"html",
				"source-processor-attribute-values-the-minifier-rewrites-writes-p-class-a-x-p-2"
			)
		],
		[
			fixture(
				"html",
				"source-processor-attribute-values-the-minifier-rewrites-writes-p-class-a-quot-b"
			),
			fixture(
				"html",
				"source-processor-attribute-values-the-minifier-rewrites-writes-p-class-a-quot-b-2"
			)
		]
	])("writes %s in the shortest quoting", (source, expected) => {
		// Respelled, not changed: every value but a rewritten list reads the same.
		/**
		 * @param {{ name: string, value: string }[][]} elements attributes per element
		 * @returns {{ name: string, value: string }[][]} the ones no list rewrite touches
		 */
		const unlisted = (elements) =>
			elements.map((list) =>
				list.filter((a) => a.name !== "class" && a.name !== "srcset")
			);
		expect(unlisted(attributes(expected))).toEqual(
			unlisted(attributes(source))
		);
	});
});

describe("SourceProcessor — the markup generators", () => {
	const {
		baseTag,
		buildHeadTags,
		escapeAttribute,
		escapeText,
		metaTag,
		parseHtml,
		pickTransforms
	} = require("../../../lib/html/syntax-parser");

	/**
	 * @param {string} html generated markup
	 * @returns {string} its tree
	 */
	const tree = (html) => serializeHtmlTree(parseHtml(html));

	it("escapes text so that it reads back as written", () => {
		const text = "a & b < c > d e\nf\rg";
		expect(escapeText("plain")).toBe("plain");
		expect(escapeText(text)).toBe("a &amp; b &lt; c &gt; d&nbsp;e&#10;f&#13;g");
		// The fixture is `<p>` and that escape, which reads back as the text.
		expect(
			tree(
				fixture(
					"html",
					"source-processor-the-markup-generators-escapes-text-so-that-it-reads-back-as"
				)
			)
		).toBe(`| <html>\n|   <head>\n|   <body>\n|     <p>\n|       "${text}"`);
	});

	it("escapes an attribute value for the quote it is written in", () => {
		expect(escapeAttribute("a b\rc\n\"x'")).toBe("a&nbsp;b&#13;c&#10;&quot;x'");
		expect(escapeAttribute('it\'s "q"', 39)).toBe('it&#39;s "q"');
		// Minimal: NBSP literal and an `&` no reference starts after left bare.
		expect(escapeAttribute("a b", 39, true)).toBe("a b");
		expect(escapeAttribute("&c &amp", 34, true)).toBe("&c &amp;amp");
	});

	it("builds head tags in spec order", () => {
		expect(
			buildHeadTags({
				meta: { charset: "utf-8", viewport: "width=device-width", "og:x": "1" },
				base: "/",
				title: "A & B"
			})
		).toBe(
			'<meta charset="utf-8"><base href="/"><meta name="viewport" content="width=device-width"><meta property="og:x" content="1"><title>A &amp; B</title>'
		);
		expect(buildHeadTags({})).toBe("");
		expect(buildHeadTags({ meta: { author: "me" }, title: "" })).toBe(
			'<meta name="author" content="me">'
		);
		expect(metaTag("og:title", 'A "B"')).toBe(
			'<meta property="og:title" content="A &quot;B&quot;">'
		);
		expect(metaTag("description", "x&y")).toBe(
			'<meta name="description" content="x&amp;y">'
		);
		expect(baseTag("/x/")).toBe('<base href="/x/">');
		expect(baseTag({ href: "/y", target: "_top" })).toBe(
			'<base href="/y" target="_top">'
		);
		expect(baseTag({ href: "/z" })).toBe('<base href="/z">');
	});

	it("picks the transforms an options object names", () => {
		expect(
			pickTransforms({ collapseBooleanAttributes: false, comments: false })
		).toEqual({ collapseBooleanAttributes: false, comments: false });
		expect(pickTransforms({})).toBeUndefined();
	});
});

describe("SourceProcessor — the streamed walk", () => {
	const SourceProcessor = require("../../../lib/util/SourceProcessor");
	const htmlLanguage = require("../../../lib/html/language");

	it("ends a walk a visitor stopped, and fires its visitors on the next", () => {
		const processor = new SourceProcessor(htmlLanguage);
		/** @type {string[]} */
		const log = [];
		processor.use({
			[NodeType.Element]: (path) => {
				log.push(path.name());
				if (path.name() === "b") path.stop();
			}
		});
		processor.processSync(
			fixture(
				"html",
				"source-processor-the-streamed-walk-ends-a-walk-a-visitor-stopped-and-fires-its-2"
			)
		);
		expect(log.slice(-2)).toEqual(["p", "b"]);
		log.length = 0;
		processor.processSync(
			fixture(
				"html",
				"source-processor-the-streamed-walk-ends-a-walk-a-visitor-stopped-and-fires-its"
			)
		);
		expect(log).toEqual(["html", "head", "body", "b"]);
	});
});

describe("htmlMinify — what it reads as written", () => {
	it("reads a spaced base64 flag in a data URL as base64", async () => {
		// `; base64` is the flag to a browser, so the payload is bytes, not a page
		// whose comment could be minified away.
		const source = fixture(
			"html",
			"html-minify-reads-a-spaced-base64-flag-in-a-data-url-as-base64"
		);
		const { code } = await require("../../..").html.htmlMinify({
			"a.html": source
		});
		expect(code).toContain("data:text/html; base64,<!-- x -->PGI+aGk8L2I+");
	});

	it("leaves a document in another encoding as written", async () => {
		const { htmlMinify } = require("../../..").html;
		// Read as UTF-8, the escapes inside the comments would not be text.
		const source = fixture(
			"html",
			"html-minify-leaves-a-document-in-another-encoding-as-written"
		);
		const result = await htmlMinify({ "a.html": source });
		expect(result.code).toBe(source);
		expect(result.warnings).toHaveLength(1);
		// One that holds only printable ASCII reads alike in either.
		const ascii = fixture(
			"html",
			"html-minify-leaves-a-document-in-another-encoding-as-written-2"
		);
		const minified = await htmlMinify({ "a.html": ascii });
		expect(minified.code).toMatchSnapshot();
		expect(minified.warnings).toBeUndefined();
	});

	it("writes a character reference in another encoding as its byte", async () => {
		const { htmlMinify } = require("../../..").html;
		// The page is held one character per byte, so `é` stands for its byte.
		const source = fixture(
			"html",
			"html-minify-leaves-a-document-in-another-encoding-as-written-3"
		);
		const result = await htmlMinify({ "a.html": source });
		expect(result.code).toBe(
			"<!doctype html><meta charset=iso-8859-1><p>é é</p>\n"
		);
		expect(result.warnings).toBeUndefined();
	});

	it("leaves a data: page in another encoding as written", async () => {
		const { htmlMinify } = require("../../..").html;
		const source = fixture(
			"html",
			"html-minify-leaves-a-document-in-another-encoding-as-written-4"
		);
		const { code } = await htmlMinify({ "a.html": source });
		// The page around it is minified; the nested page keeps its comments.
		expect(code).toBe(
			`<!doctype html>${source.slice(15, source.indexOf("<!-- c -->"))}\n`
		);
	});
});

describe("htmlMinify — what a second reader sees", () => {
	const { htmlMinify } = require("../../..").html;

	/**
	 * @param {string} name the fixture's name past the shared prefix
	 * @returns {string} its source
	 */
	const source = (name) =>
		fixture("html", `html-minify-what-a-second-reader-sees-${name}`);

	/**
	 * @param {string} name the fixture's name past the shared prefix
	 * @param {Parameters<typeof htmlMinify>[2]=} options the minifier's options
	 * @returns {Promise<string>} the minified document
	 */
	const minify = async (name, options) =>
		(await htmlMinify({ "a.html": source(name) }, undefined, options)).code;

	/**
	 * @param {string} html a document
	 * @returns {string} the tree it parses to
	 */
	const tree = (html) => serializeHtmlTree(parseHtmlRefs(html));

	it.each([
		// A third `<h2>` printed under the outer one would close it.
		["keeps-a-heading-a-form-end-left-under-another", {}],
		// `a"` then `="`: written as `a" ="`, the second would be the first's value.
		["keeps-a-name-ending-in-a-quote-apart-from-the-next", {}],
		[
			"keeps-an-empty-unquoted-value-a-sort-moves-apart",
			{ sortAttributes: true }
		],
		[
			"keeps-an-empty-unquoted-value-a-sort-moves-apart",
			{ sortAttributes: true, normalizeAttributeQuotes: false }
		]
	])("prints %s so it parses to the same tree", async (name, options) => {
		expect(tree(await minify(name, options))).toBe(tree(source(name)));
	});

	it.each([
		"merges-a-sheet-ending-in-an-escaped-url",
		"merges-a-sheet-ending-in-a-hex-escape-before-a-newline"
	])("%s and keeps the next sheet's rule", async (name) => {
		const code = await minify(name, { mergeStyles: true });
		expect(code).toContain('.hint:after{content:"{} p{color:red}"}');
	});

	it("prints a foreign style's mixed template delimiters as written", () => {
		const SourceProcessor = require("../../../lib/util/SourceProcessor");
		const htmlLanguage = require("../../../lib/html/language");
		const name =
			"prints-mixed-template-delimiters-in-a-foreign-style-as-written";
		for (const mode of /** @type {const} */ (["beautify", "minify"])) {
			expect(
				new SourceProcessor(htmlLanguage).processSync(source(name), { mode })
					.code
			).toBe(source(name));
		}
	});

	it.each([
		"keeps-a-foreign-style-mixing-template-delimiters-as-written-when-rendered",
		"keeps-a-srcdoc-whose-escaped-template-delimiter-a-render-drops-as-written"
	])("%s", (name) => {
		const SourceProcessor = require("../../../lib/util/SourceProcessor");
		const htmlLanguage = require("../../../lib/html/language");
		// a renderer dropping the leading comment, and the escaped delimiter in it
		const { code } = new SourceProcessor(htmlLanguage).processSync(
			source(name),
			{
				mode: "minify",
				renderEmbeddedSource: (
					/** @type {string} */ body,
					/** @type {{ type: string }} */ { type }
				) =>
					type === "css"
						? body.slice(body.indexOf("*/") + 2)
						: type === "html"
							? body.slice(body.indexOf("-->") + 3)
							: undefined
			}
		);
		expect(code).toBe(source(name));
	});

	it("keeps overlapping escaped template delimiters in an attribute escaped", () => {
		const SourceProcessor = require("../../../lib/util/SourceProcessor");
		const htmlLanguage = require("../../../lib/html/language");
		const { code } = new SourceProcessor(htmlLanguage).processSync(
			source(
				"keeps-overlapping-escaped-template-delimiters-in-an-attribute-escaped"
			),
			{ mode: "minify" }
		);
		expect(code).not.toMatch(/\{[{%]/);
	});

	it("keeps an escaped template delimiter escaped when collapsing whitespace", () => {
		const SourceProcessor = require("../../../lib/util/SourceProcessor");
		const htmlLanguage = require("../../../lib/html/language");
		const name =
			"keeps-escaped-template-delimiters-escaped-when-collapsing-whitespace";
		for (const collapseWhitespace of /** @type {const} */ ([true, "all"])) {
			const { code } = new SourceProcessor(htmlLanguage).processSync(
				source(name),
				{
					mode: "minify",
					collapseWhitespace
				}
			);
			expect(code).toContain("&#123;{ a }} {{ b }}");
		}
	});

	it("keeps a foreign body ending in a lone end-tag opener as text", () => {
		const SourceProcessor = require("../../../lib/util/SourceProcessor");
		const htmlLanguage = require("../../../lib/html/language");
		const name = "keeps-a-foreign-body-ending-in-a-lone-end-tag-opener-as-text";
		for (const mode of /** @type {const} */ (["beautify", "minify"])) {
			const { code } = new SourceProcessor(htmlLanguage).processSync(
				source(name),
				{
					mode
				}
			);
			expect(code).toContain("&lt;/</style></svg>");
			expect(tree(code)).toBe(tree(source(name)));
		}
	});

	it("closes a CDATA section a foreign style leaves open", () => {
		const SourceProcessor = require("../../../lib/util/SourceProcessor");
		const htmlLanguage = require("../../../lib/html/language");
		const name = "closes-a-cdata-section-a-foreign-style-leaves-open";
		for (const mode of /** @type {const} */ (["beautify", "minify"])) {
			const { code } = new SourceProcessor(htmlLanguage).processSync(
				source(name),
				{
					mode
				}
			);
			expect(code).toContain("]]></style></svg>");
			expect(tree(code)).toBe(tree(source(name)));
		}
	});

	it("keeps a script language whose padding names no JavaScript type", async () => {
		expect(
			await minify("keeps-a-padded-script-language", {
				removeRedundantAttributes: true
			})
		).toContain('<script language=" javascript ">');
	});

	it("keeps a template delimiter the source escaped escaped", async () => {
		const code = await minify("keeps-escaped-template-delimiters-escaped", {
			renderEmbeddedSource: (
				/** @type {string} */ body,
				/** @type {{ type: string }} */ { type }
			) => (type === "javascript" ? body.replace(/\s+/g, "") : undefined)
		});
		expect(code).not.toMatch(/<%|\{\{|\{%|\$\{/);
		expect(code).toContain("&lt;%= 3 %>");
	});

	it("quotes a value holding a template placeholder", async () => {
		expect(
			await minify("quotes-a-value-holding-a-template-placeholder")
		).toContain('alt="{{name}}" title="${w}" class="[[u]]" id="#{s}"');
	});

	it("reads a srcdoc document in no-quirks mode", async () => {
		// In quirks mode `<table>` stays inside the `<p>`, which moves the `</mi>`.
		expect(
			await minify("reads-a-srcdoc-document-in-no-quirks-mode", {
				as: "srcdoc"
			})
		).toBe(source("reads-a-srcdoc-document-in-no-quirks-mode"));
	});
});

describe("SourceProcessor — node path edits", () => {
	const SourceProcessor = require("../../../lib/util/SourceProcessor");
	const htmlLanguage = require("../../../lib/html/language");
	const { Flag, Part } = require("../../../lib/html/syntax-parser");

	/** @typedef {import("../../../lib/html/syntax-parser").HtmlPath} HtmlPath */

	/**
	 * @param {string} source the markup
	 * @param {Record<number, ((path: HtmlPath) => void) | { enter?: (path: HtmlPath) => void, exit?: (path: HtmlPath) => void }>} visitors the visitors
	 * @param {"minify" | "beautify"=} mode the print
	 * @param {{ xml?: boolean, transforms?: { comments?: boolean } }=} options process options
	 * @returns {string} what it prints as
	 */
	const edited = (source, visitors, mode = "beautify", options = {}) =>
		new SourceProcessor(htmlLanguage)
			.use(visitors)
			.processSync(source, { mode, ...options }).code;

	/**
	 * @param {HtmlPath} path the path
	 * @param {string} name an element's name
	 * @returns {boolean} whether the path is on such an element
	 */
	const on = (path, name) =>
		path.type() === NodeType.Element && path.name() === name;

	it("puts markup in a node's place, beside it and at the end of its children", () => {
		/** @type {string[]} */
		const seen = [];
		const code = edited(
			fixture(
				"html",
				"source-processor-node-path-edits-puts-markup-in-a-node-s-place-beside-it-and-at"
			),
			{
				[NodeType.Element]: (path) => {
					seen.push(path.name());
					if (on(path, "p")) path.insert("after", "<b>new</b>");
					if (on(path, "span")) path.replaceWith("<i>x</i>");
					if (on(path, "div")) path.insert(Field.childNodes, "<hr>");
				}
			}
		);
		expect(code).toBe("<div><p>a</p><b>new</b><i>x</i><hr></div>");
		// The walk visits each node an edit adds, the replacement in its place.
		expect(seen).toEqual([
			"html",
			"head",
			"body",
			"div",
			"p",
			"b",
			"span",
			"i",
			"hr"
		]);
	});

	it("parses markup as the content of where it goes", () => {
		expect(
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-parses-markup-as-the-content-of-where-it-goes"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "tr")) path.insert(Field.childNodes, "<td>b</td>");
					}
				}
			)
		).toBe("<table><tr><td>a</td><td>b</td></tr></table>");
		expect(
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-parses-markup-as-the-content-of-where-it-goes-2"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "script")) path.insert(Field.childNodes, ";<b>");
					}
				}
			)
		).toBe("<script>var a;<b></script>");
	});

	it("prints a node inserted before the one the walk is at before it", () => {
		expect(
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-prints-a-node-inserted-before-the-one-the-walk"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "p")) path.insert("before", "<hr>");
					}
				}
			)
		).toBe("<hr><p>x</p><hr><p>y</p>");
	});

	it("moves nodes, and takes them out", () => {
		expect(
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-moves-nodes-and-takes-them-out"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "div")) {
							const [first, second] = path.children();
							path.insert("before", second, first);
						}
					}
				}
			)
		).toBe("<div><p>b</p><p>a</p></div>");
		expect(
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-moves-nodes-and-takes-them-out-2"
				),
				{
					[NodeType.Element]: {
						exit: (path) => {
							if (on(path, "p")) path.remove();
						}
					}
				}
			)
		).toBe("<div><i>b</i></div>");
	});

	it("edits from exit visitors, whose element prints once they return", () => {
		/** @type {string[]} */
		const seen = [];
		const code = edited(
			fixture(
				"html",
				"source-processor-node-path-edits-edits-from-exit-visitors-whose-element-prints"
			),
			{
				[NodeType.Element]: {
					exit: (path) => {
						seen.push(path.name());
						if (on(path, "p")) path.replaceWith("<div>y</div>");
					}
				}
			}
		);
		expect(code).toBe("<div>y</div>");
		expect(seen).toEqual(["head", "p", "div", "body", "html"]);
	});

	it("sets names, values and identifiers, which the print writes", () => {
		expect(
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-sets-names-values-and-identifiers-which-the"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "i")) path.setName("EM");
						if (on(path, "a")) {
							const href = path.fieldNamed(Field.attributes, "href");
							path.setValue("y&z", href);
							path.setName("data-href", href);
							expect(path.name(href)).toBe("data-href");
							expect(path.value(href)).toBe("y&z");
						}
					},
					[NodeType.Comment]: (path) => path.setValue("new"),
					[NodeType.Text]: (path) => {
						if (path.value() === "t") path.setValue("<T>");
					}
				}
			)
		).toBe('<em>a</em><a data-href="y&amp;z">&lt;T&gt;</a><!--new-->');
		expect(
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-sets-names-values-and-identifiers-which-the-2"
				),
				{
					[NodeType.Doctype]: (path) => {
						path.setText(Part.publicId, "-//W3C//DTD");
						expect(path.textOf(Part.publicId)).toBe("-//W3C//DTD");
					}
				}
			)
		).toBe('<!DOCTYPE html PUBLIC "-//W3C//DTD"><p>x</p>');
	});

	it("edits attributes, which keep their ids", () => {
		expect(
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-edits-attributes-which-keep-their-ids"
				),
				{
					[NodeType.Element]: (path) => {
						if (!on(path, "p")) return;
						const id = path.fieldNamed(Field.attributes, "id");
						const kept = path.fieldNamed(Field.attributes, "class");
						path.remove(id);
						const [added] = path.insert(Field.attributes, "title=t");
						expect(path.fieldCount(Field.attributes)).toBe(2);
						expect(path.field(0, Field.attributes)).toBe(kept);
						expect(path.name(added)).toBe("title");
						path.insert("before", added, kept);
					}
				},
				"minify"
			)
		).toBe("<p title=t class=b>x");
		expect(
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-edits-attributes-which-keep-their-ids-2"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "path")) {
							path.insert(Field.attributes, 'viewbox="0 0 1 1"');
						}
					}
				}
			)
		).toBe(
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-edits-attributes-which-keep-their-ids-3"
				),
				{}
			)
		);
	});

	it("prints an edited start tag as the source it spells", () => {
		/** @type {[string, Record<number, (path: HtmlPath) => void>, string][]} */
		const cases = [
			[
				fixture(
					"html",
					"html-syntax-node-path-edits-prints-an-edited-start-tag-as-the-source-it-spells"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "div")) path.setName("section");
					}
				},
				fixture(
					"html",
					"html-syntax-node-path-edits-prints-an-edited-start-tag-as-the-source-it-spells-spelled"
				)
			],
			[
				fixture(
					"html",
					"html-syntax-node-path-edits-prints-an-edited-start-tag-as-the-source-it-spells-2"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "div")) {
							path.setValue('z"q', path.fieldNamed(Field.attributes, "id"));
						}
					}
				},
				fixture(
					"html",
					"html-syntax-node-path-edits-prints-an-edited-start-tag-as-the-source-it-spells-spelled-2"
				)
			],
			[
				fixture(
					"html",
					"html-syntax-node-path-edits-prints-an-edited-start-tag-as-the-source-it-spells-3"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "p")) {
							path.setName("alt", path.fieldNamed(Field.attributes, "title"));
						}
					}
				},
				fixture(
					"html",
					"html-syntax-node-path-edits-prints-an-edited-start-tag-as-the-source-it-spells-spelled-3"
				)
			],
			[
				fixture(
					"html",
					"html-syntax-node-path-edits-prints-an-edited-start-tag-as-the-source-it-spells-4"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "input")) path.insert(Field.attributes, "name=n");
					}
				},
				fixture(
					"html",
					"html-syntax-node-path-edits-prints-an-edited-start-tag-as-the-source-it-spells-spelled-4"
				)
			]
		];
		for (const mode of /** @type {const} */ (["beautify", "minify"])) {
			for (const [source, visitors, spelled] of cases) {
				expect(edited(source, visitors, mode)).toBe(edited(spelled, {}, mode));
			}
		}
	});

	it("reads an edited tag's source and place", () => {
		/** @type {([number, number, number, number] | string)[]} */
		const seen = [];
		edited(
			fixture(
				"html",
				"source-processor-node-path-edits-reads-an-edited-tag-s-source-and-place"
			),
			{
				[NodeType.Element]: {
					enter: (path) => {
						if (on(path, "b"))
							path.setValue("y", path.field(0, Field.attributes));
					},
					exit: (path) => {
						if (on(path, "b")) seen.push(path.loc(), path.source());
					}
				}
			}
		);
		expect(seen).toEqual([[2, 0, 2, 13], '<b id="y">t</b>']);
	});

	it("refuses a tree its print reads back as another", () => {
		expect(() =>
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-refuses-a-tree-its-print-reads-back-as-another"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "td")) path.insert("after", "<p>q</p>");
					}
				}
			)
		).toThrow(
			"the tree the visitors edited prints as markup that reads back as another"
		);
	});

	it("edits a template's content and an XML document", () => {
		expect(
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-edits-a-template-s-content-and-an-xml-document"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "p")) path.insert("after", "<i>b</i>");
					}
				}
			)
		).toBe("<template><p>a</p><i>b</i></template>");
		expect(
			edited(
				fixture(
					"xml",
					"source-processor-node-path-edits-edits-a-template-s-content-and-an-xml-document"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "b")) {
							path.insert("after", "<c x='1'/>");
							path.setName("d");
						}
					}
				},
				"minify",
				{ xml: true }
			)
		).toBe('<a><d/><c x="1"/></a>');
	});

	it("reads the edited tree in a walk that prints nothing", () => {
		/** @type {string[]} */
		const seen = [];
		new SourceProcessor(htmlLanguage)
			.use({
				[NodeType.Element]: (path) => {
					seen.push(path.name());
					if (path.name() === "p") path.insert("after", "<q></q>");
				},
				[NodeType.Document]: {
					exit: (path) => {
						seen.push(String(path.childCount(path.child(0))));
					}
				}
			})
			.processSync(
				fixture(
					"html",
					"source-processor-node-path-edits-reads-the-edited-tree-in-a-walk-that-prints"
				)
			);
		expect(seen).toEqual(["html", "head", "body", "div", "p", "q", "2"]);
	});

	it("parses markup put in the document as the document's own children", () => {
		const doctype = fixture(
			"html",
			"source-processor-node-path-edits-sets-names-values-and-identifiers-which-the-2"
		);
		const paragraph = fixture(
			"html",
			"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold-3"
		);
		/** @type {number[][]} */
		const seen = [];
		const keepComments = { transforms: { comments: true } };
		expect(
			edited(
				doctype,
				{
					[NodeType.Document]: (path) => {
						seen.push(
							path.insert(Field.childNodes, "<!--d-->").map((n) => path.type(n))
						);
					},
					[NodeType.Doctype]: (path) => path.insert("after", "<!--a-->"),
					[NodeType.Element]: (path) => {
						if (!on(path, "html")) return;
						path.insert("before", "<!--b-->");
						path.insert("after", "<!--c-->");
						seen.push(
							(path.parent ? path.children(path.parent) : []).map((n) =>
								path.type(n)
							)
						);
					}
				},
				"minify",
				keepComments
			)
		).toBe("<!doctype html><!--a--><!--b--><p>x</html><!--c--><!--d-->");
		expect(seen).toEqual([
			[NodeType.Comment],
			[
				NodeType.Doctype,
				NodeType.Comment,
				NodeType.Comment,
				NodeType.Element,
				NodeType.Comment,
				NodeType.Comment
			]
		]);
		expect(
			edited(
				paragraph,
				{
					[NodeType.Element]: (path) => {
						if (on(path, "html"))
							path.insert("before", "<!--a--><!DOCTYPE html>");
					}
				},
				"minify",
				keepComments
			)
		).toBe("<!--a--><!doctype html><p>x");
		/** @type {[string, Record<number, ((path: HtmlPath) => void) | { exit: (path: HtmlPath) => void }>, string][]} */
		const refusals = [
			[
				paragraph,
				{
					[NodeType.Document]: (path) => path.insert(Field.childNodes, "<p>y")
				},
				'"<p>y" does not read as a Document\'s childNodes, which hold comments, one doctype and one <html>'
			],
			[
				paragraph,
				{
					[NodeType.Document]: {
						exit: (path) => path.insert(Field.childNodes, "<!--c-->")
					}
				},
				"the walk printed the <html> already, as if nothing followed it; insert after it from its own visitors"
			],
			[
				doctype,
				{
					[NodeType.Document]: (path) =>
						path.insert(Field.childNodes, "<!DOCTYPE html>")
				},
				"a Document holds one doctype, before its element"
			],
			[
				fixture(
					"xml",
					"source-processor-node-path-edits-edits-a-document-with-an-xml-declaration"
				),
				{
					[NodeType.Document]: (path) => path.insert(Field.childNodes, "<b/>")
				},
				"a Document holds one element"
			]
		];
		for (const [source, visitors, message] of refusals) {
			expect(() =>
				edited(source, visitors, "minify", {
					xml: source.startsWith("<?xml")
				})
			).toThrow(message);
		}
	});

	it("writes a doctype and a valueless attribute anew", () => {
		const doctype = fixture(
			"html",
			"source-processor-node-path-edits-sets-names-values-and-identifiers-which-the-2"
		);
		expect(
			edited(
				doctype,
				{
					[NodeType.Doctype]: (path) => {
						path.setName("HTML");
						path.setText(Part.systemId, "about:legacy-compat");
						path.setText(Part.publicId, 'a"b');
						expect(path.textOf(Part.systemId)).toBe("about:legacy-compat");
					}
				},
				"minify"
			)
		).toBe('<!doctype html PUBLIC \'a"b\' "about:legacy-compat"><p>x');
		expect(
			edited(
				doctype,
				{
					[NodeType.Doctype]: (path) => path.setText(Part.systemId, "s")
				},
				"minify"
			)
		).toBe('<!doctype html SYSTEM "s"><p>x');
		expect(
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-writes-a-doctype-and-a-valueless-attribute-anew"
				),
				{
					[NodeType.Element]: (path) => {
						if (!on(path, "input")) return;
						path.setName("hidden", path.field(0, Field.attributes));
						path.insert(Field.attributes, "readonly");
					}
				}
			)
		).toBe("<input hidden readonly>");
	});

	it("writes a processing instruction and an XML attribute anew", () => {
		expect(
			edited(
				fixture(
					"xml",
					"source-processor-node-path-edits-writes-a-processing-instruction-and-an-xml-attribute-anew"
				),
				{
					[NodeType.Element]: (path) => {
						const x = path.fieldNamed(Field.attributes, "x");
						path.setValue('2&"', x);
						expect(path.value(x)).toBe('2&"');
					},
					[NodeType.ProcessingInstruction]: (path) => {
						path.setName("q");
						path.setValue("new");
						expect([path.name(), path.value()]).toEqual(["q", "new"]);
					}
				},
				"minify",
				{ xml: true }
			)
		).toBe("<a x='2&amp;\"'><?q new?></a>");
	});

	it("edits a document with an XML declaration", () => {
		const declared = fixture(
			"xml",
			"source-processor-node-path-edits-edits-a-document-with-an-xml-declaration"
		);
		/** @type {Record<number, (path: HtmlPath) => void>} */
		const visitors = {
			[NodeType.Element]: (path) => {
				if (on(path, "b")) path.setName("c");
			}
		};
		// Minifying drops a declaration stating only the defaults.
		expect(edited(declared, visitors, "minify", { xml: true })).toBe(
			"<a><c/></a>"
		);
		expect(edited(declared, visitors, "beautify", { xml: true })).toBe(
			'<?xml version="1.0"?><a><c/></a>'
		);
	});

	it("parses markup as the content of a foreign element or a fragment", () => {
		expect(
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-parses-markup-as-the-content-of-a-foreign-element"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "g")) path.insert(Field.childNodes, "<rect/>");
						if (on(path, "mrow")) path.insert(Field.childNodes, "<mn>1</mn>");
						if (on(path, "mi")) path.insert(Field.attributes, "class=b");
					}
				},
				"minify"
			)
		).toBe(
			"<svg><g><rect/></g></svg><math><mrow><mi class=b>x</mi><mn>1</mn></mrow></math>"
		);
		expect(
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-edits-a-template-s-content-and-an-xml-document"
				),
				{
					[NodeType.Element]: (path) => {
						if (!on(path, "template")) return;
						const content = path.field(0, Field.content);
						path.insert(Field.childNodes, "<i>b</i>", content);
					}
				}
			)
		).toBe("<template><p>a</p><i>b</i></template>");
	});

	it("reads the fields of an edited element", () => {
		/** @type {(number | string | boolean)[]} */
		const seen = [];
		edited(
			fixture(
				"html",
				"source-processor-node-path-edits-reads-fields-of-an-edited-element"
			),
			{
				[NodeType.Element]: (path) => {
					if (!on(path, "div")) return;
					const p = path.fieldNamed(Field.childNodes, "p");
					const [title] = path.insert(Field.attributes, "t=1", p);
					seen.push(
						path.name(p),
						path.fieldNamed(Field.childNodes, "u"),
						path.field(-1, Field.childNodes),
						path.fieldNamed(Field.attributes, "t", p) === title,
						path.fieldNamed(Field.attributes, "a", p) ===
							path.field(0, Field.attributes, p),
						path.fieldNamed(Field.attributes, "z", p)
					);
				}
			}
		);
		expect(seen).toEqual(["p", 0, 0, true, true, 0]);
	});

	it("visits what an edit adds to an element the walk is done with, printing nothing", () => {
		/** @type {string[]} */
		const seen = [];
		new SourceProcessor(htmlLanguage)
			.use({
				[NodeType.Element]: (path) => {
					seen.push(path.name());
					if (on(path, "i")) {
						const done = path.child(0, path.parent || 0);
						path.insert(Field.childNodes, "<b>c</b>", done);
						expect(path.childCount(done)).toBe(2);
					}
				}
			})
			.processSync(
				fixture(
					"html",
					"source-processor-node-path-edits-moves-nodes-and-takes-them-out-2"
				)
			);
		expect(seen).toEqual(["html", "head", "body", "div", "p", "i", "b"]);
	});

	it("refuses what the markup cannot hold", () => {
		/**
		 * @param {string} source the markup
		 * @param {(path: HtmlPath) => void} edit the edit, on the first element named as the path's
		 * @param {string} name the element
		 * @returns {() => void} the print
		 */
		const editing = (source, edit, name) => () =>
			edited(source, {
				[NodeType.Element]: (path) => {
					if (on(path, name)) edit(path);
				}
			});
		expect(
			editing(
				fixture(
					"html",
					"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold"
				),
				(path) => path.setName("br"),
				"div"
			)
		).toThrow(
			'a <div> cannot be renamed to "br", whose content reads otherwise'
		);
		expect(
			editing(
				fixture(
					"html",
					"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold"
				),
				(path) => path.setName("a b"),
				"div"
			)
		).toThrow('"a b" is no element name');
		expect(
			editing(
				fixture(
					"html",
					"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold-3"
				),
				(path) => path.insert(Field.attributes, "a=1><b"),
				"p"
			)
		).toThrow('"a=1><b" does not read as attributes');
		expect(
			editing(
				fixture(
					"html",
					"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold-4"
				),
				(path) => path.setName("a", path.insert(Field.attributes, "b=2")[0]),
				"p"
			)
		).toThrow("an Element holds one attribute named a");
		expect(
			editing(
				fixture(
					"html",
					"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold-5"
				),
				(path) => path.insert(Field.childNodes, path.parent || 0),
				"p"
			)
		).toThrow("an Element cannot be put inside itself");
		expect(
			editing(
				fixture(
					"html",
					"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold-6"
				),
				(path) => path.insert(Field.childNodes, "x"),
				"br"
			)
		).toThrow("an Element <br> holds no children");
		expect(
			editing(
				fixture(
					"html",
					"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold-7"
				),
				(path) => path.insert(Field.childNodes, path.parent || 0),
				"script"
			)
		).toThrow("an Element cannot be put inside itself");
		expect(
			editing(
				fixture(
					"html",
					"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold-3"
				),
				(path) => path.setFlag(Flag.svg, true),
				"p"
			)
		).toThrow("an Element's flags follow from its name and where it stands");
		expect(
			editing(
				fixture(
					"html",
					"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold-3"
				),
				(path) => path.setValue("x"),
				"p"
			)
		).toThrow("an Element has no value");
		expect(() =>
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold-10"
				),
				{
					[NodeType.Text]: (path) => path.setValue("b</style>")
				}
			)
		).toThrow('a <style>\'s text cannot hold "</style"');
		const script = fixture(
			"html",
			"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold-7"
		);
		// Only a `<script` behind `<!--` keeps the end tag from ending the element.
		expect(
			edited(
				script,
				{ [NodeType.Text]: (path) => path.setValue("b<!--c") },
				"minify"
			)
		).toBe("<script>b<!--c</script>");
		expect(() =>
			edited(script, {
				[NodeType.Text]: (path) => path.setValue("<!--<script>")
			})
		).toThrow(
			'a <script>\'s text cannot hold "<!--" before "<script": its end tag would no longer end it'
		);
		expect(() =>
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold-11"
				),
				{
					[NodeType.Comment]: (path) => path.setValue("b-->")
				}
			)
		).toThrow('"b-->" cannot stand in a comment');
		const doctype = fixture(
			"html",
			"source-processor-node-path-edits-sets-names-values-and-identifiers-which-the-2"
		);
		const paragraph = fixture(
			"html",
			"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold-3"
		);
		const attributed = fixture(
			"html",
			"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold-4"
		);
		/** @type {[string, Record<number, (path: HtmlPath) => void>, string][]} */
		const refusals = [
			[
				doctype,
				{ [NodeType.Doctype]: (path) => path.setName("a b") },
				'"a b" is no doctype name'
			],
			[
				doctype,
				{ [NodeType.Doctype]: (path) => path.setText(Part.publicId, "a>") },
				'"a>" cannot stand in a doctype'
			],
			[
				doctype,
				{
					[NodeType.Doctype]: (path) =>
						// @ts-expect-error a number on purpose, which the edit refuses
						path.setText(Part.publicId, 1)
				},
				"an identifier is text"
			],
			[
				paragraph,
				{ [NodeType.Element]: (path) => path.setText(Part.publicId, "x") },
				"an Element has no text part"
			],
			[
				paragraph,
				{
					[NodeType.Element]: (path) =>
						// @ts-expect-error a number on purpose, which the edit refuses
						path.setName(1)
				},
				"a name is text"
			],
			[
				paragraph,
				{
					[NodeType.Text]: (path) =>
						// @ts-expect-error a number on purpose, which the edit refuses
						path.setValue(1)
				},
				"a value is text"
			],
			[
				paragraph,
				{ [NodeType.Text]: (path) => path.setName("x") },
				"a Text has no name"
			],
			[
				paragraph,
				{ [NodeType.Text]: (path) => path.insert(Field.attributes, "a=1") },
				"a Text has no field attributes"
			],
			[
				attributed,
				{
					[NodeType.Element]: (path) => {
						if (on(path, "p"))
							path.setName("a=", path.field(0, Field.attributes));
					}
				},
				'"a=" is no attribute name'
			],
			[
				attributed,
				{
					[NodeType.Element]: (path) => {
						if (on(path, "p")) {
							path.setFlag(Flag.svg, true, path.field(0, Field.attributes));
						}
					}
				},
				"an Attribute has no flag"
			],
			[
				attributed,
				{
					[NodeType.Element]: (path) => {
						if (on(path, "p")) path.insert(Field.attributes, 0);
					}
				},
				"an Element's attributes hold no hole"
			],
			[
				attributed,
				{
					[NodeType.Element]: (path) => {
						if (on(path, "p")) path.insert(Field.attributes, path.child(0));
					}
				},
				"an Element's attributes hold no Text"
			],
			[
				attributed,
				{
					[NodeType.Element]: (path) => {
						if (on(path, "p")) path.insert(Field.attributes, "a=2");
					}
				},
				"an Element holds one attribute named a"
			],
			[
				attributed,
				{
					[NodeType.Element]: (path) => {
						if (on(path, "p")) {
							path.insert(Field.childNodes, path.field(0, Field.attributes));
						}
					}
				},
				"an Element's childNodes hold no Attribute"
			],
			[
				fixture(
					"html",
					"source-processor-node-path-edits-edits-a-template-s-content-and-an-xml-document"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "template")) path.remove(path.field(0, Field.content));
					}
				},
				"a template's content follows from it"
			],
			[
				fixture(
					"html",
					"source-processor-node-path-edits-edits-a-template-s-content-and-an-xml-document"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "template")) {
							path.insert("after", path.field(0, Field.content));
						}
					}
				},
				"moving the DocumentFragment would leave an Element's content empty"
			],
			[
				fixture(
					"html",
					"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "div")) path.setName("template");
					}
				},
				'a <div> cannot be renamed to "template"'
			],
			[
				fixture(
					"html",
					"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold-12"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "s")) {
							path.insert("after", "<u></u>", path.child(0, path.parent || 0));
						}
					}
				},
				"the walk printed the Element after where the nodes would go already"
			],
			[
				fixture(
					"html",
					"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold-14"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "td")) path.setName("th");
					}
				},
				"this document prints as written, which would drop the edits a visitor made"
			]
		];
		for (const [source, visitors, message] of refusals) {
			expect(() => edited(source, visitors)).toThrow(`html syntax: ${message}`);
		}
		/** @type {number[]} */
		const kept = [];
		expect(() =>
			edited(doctype, {
				[NodeType.Doctype]: (path) => {
					kept.push(path.node);
				},
				[NodeType.Element]: (path) => {
					if (on(path, "p")) path.insert(Field.childNodes, kept[0]);
				}
			})
		).toThrow("an Element's childNodes hold no Doctype");
		expect(() =>
			edited(doctype, {
				[NodeType.Doctype]: (path) => {
					kept.push(path.node);
				},
				[NodeType.Text]: (path) => path.insert("after", path.node, kept[1])
			})
		).toThrow("a Document's childNodes hold no Text");
		// A walk that prints nothing reaches the shadow root, a printed one would refuse first.
		expect(() =>
			new SourceProcessor(htmlLanguage)
				.use({
					[NodeType.Element]: (path) => {
						if (on(path, "template")) kept.push(path.node);
						if (on(path, "p")) path.insert(Field.childNodes, kept[2]);
					}
				})
				.processSync(
					fixture(
						"html",
						"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold-13"
					)
				)
		).toThrow("a declarative shadow root stays on its host");
		/** @type {[string, (path: HtmlPath) => void, string][]} */
		const instructions = [
			[
				"a b",
				(path) => path.setName("a b"),
				'"a b" is no processing instruction target'
			],
			[
				"?>",
				(path) => path.setValue("?>"),
				'"?>" cannot stand in a processing instruction'
			]
		];
		for (const [, edit, message] of instructions) {
			expect(() =>
				edited(
					fixture(
						"xml",
						"source-processor-node-path-edits-refuses-what-the-markup-cannot-hold"
					),
					{ [NodeType.ProcessingInstruction]: edit },
					"minify",
					{ xml: true }
				)
			).toThrow(`xml syntax: ${message}`);
		}
	});

	it("refuses an edit to what the print wrote already", () => {
		expect(() =>
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-refuses-an-edit-to-what-the-print-wrote-already"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "i")) path.remove(path.parent || 0);
					}
				}
			)
		).toThrow(
			"an Element the walk printed already can no longer be edited; edit it before its enter visitors return"
		);
		expect(() =>
			edited(
				fixture(
					"html",
					"source-processor-node-path-edits-refuses-an-edit-to-what-the-print-wrote-already"
				),
				{
					[NodeType.Element]: (path) => {
						if (on(path, "i"))
							path.insert(
								"before",
								"<b>c</b>",
								path.child(0, path.parent || 0)
							);
					}
				}
			)
		).toThrow("an Element the walk printed already can no longer be edited");
	});

	it("refuses an edit outside a walk of a parsed tree", () => {
		// The HTML path is held to the members every editing path shares.
		/** @type {import("../../../lib/util/SourceProcessor").NodePathEdits<number, string>} */
		const editing = A;
		expect(() =>
			new SourceProcessor(htmlLanguage)
				.use({
					[NodeType.Document]: (path) =>
						path.insert(Field.childNodes, "<!--a-->")
				})
				.processSync(
					fixture(
						"html",
						"source-processor-node-path-edits-refuses-an-edit-outside-a-walk-of-a-parsed-tree"
					)
				)
		).toThrow(
			"html syntax: path.insert() edits only a tree a SourceProcessor run walks, once it is parsed"
		);
		expect(() => editing.remove(1)).toThrow(
			"html syntax: path.remove() edits only"
		);
	});
});
