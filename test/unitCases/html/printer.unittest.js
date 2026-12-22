"use strict";

const { fixture } = require("../../helpers/fixture");

// cspell:ignore apos scrip
// cspell:ignore selectedcontent mtext colgroups
// cspell:ignore contenteditable enterkeyhint formenctype formmethod formtarget
// cspell:ignore inputmode writingsuggestions
// cspell:ignore noembed noframes optgroup
// cspell:ignore bgsound doctypehtml iewport abcb axxb viewbox

/** @import { HtmlNodeRef, HtmlAttribute, HtmlPath } from "../../../lib/html/syntax-parser" */
/** @import { HtmlProcessOptions, HtmlPrintOptions } from "../../../lib/html/syntax-printer" */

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

const htmlSyntax = require("../../../lib/html/syntax");

// The minifier's processor: a minifying print applies the compression plugin.
class SourceProcessor extends htmlSyntax.SourceProcessor {
	constructor() {
		super();
		this.use(htmlSyntax.compressionPlugin);
	}
}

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
		const source = fixture(
			"html",
			"html-syntax-the-facade-holds-no-printer-until-something-prints"
		);
		const alone = new SourceProcessor().process(source, {
			mode: "minify"
		}).code;
		/** @type {string[]} */
		const inner = [];
		const nested = new SourceProcessor()
			.use(
				/** @type {import("../../../lib/html/syntax-printer").VisitorMap} */ ({
					[NodeType.Element]: () => {
						inner.push(
							new SourceProcessor().process(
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
			.process(source, { mode: "minify" }).code;
		expect(inner.length).toBeGreaterThan(0);
		for (const code of inner) expect(code).toMatchSnapshot();
		expect(nested).toBe(alone);
	});

	it("keeps the outer print's sorted attributes while a renderer prints", () => {
		/**
		 * @param {boolean} nest whether the renderer prints a document of its own
		 * @returns {string} the outer print
		 */
		const print = (nest) =>
			new SourceProcessor().process(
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
							new SourceProcessor().process(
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

describe("SourceProcessor — renderEmbeddedSource", () => {
	/**
	 * @param {string} html input markup
	 * @param {import("../../../lib/html/syntax-printer").EmbeddedSourceRenderer=} renderEmbeddedSource the renderer
	 * @returns {string} the minified serialization
	 */
	const minify = (html, renderEmbeddedSource) =>
		new SourceProcessor().process(html, {
			mode: "minify",
			renderEmbeddedSource
		}).code;

	it("is usable again after a deferred print throws", async () => {
		// The throw never reaches where `process` clears the deferred callback, so
		// without a teardown the next ordinary print returns nothing.
		let explode = true;
		const processor = new SourceProcessor().use({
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
			processor.process(
				fixture(
					"html",
					"source-processor-render-embedded-source-is-usable-again-after-a-deferred-print"
				),
				{ mode: "minify" }
			).code
		).toMatchSnapshot();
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
		new SourceProcessor().process(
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
	const htmlMinify = require("../../../lib/html/html-minify");

	const page = fixture(
		"html",
		"html-minify-embedded-code-a-minifier-fails-on-reports-what-webpack-s-own-css"
	);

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
	/**
	 * @param {string} source html source
	 * @param {import("../../../lib/util/SourceProcessor").PrintOptions["mode"]} mode print mode
	 * @returns {string} its serialization
	 */

	it("prints nothing unless output is asked for", () => {
		expect(
			new SourceProcessor().process(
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
			const { code } = new SourceProcessor().process(source, {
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
	/**
	 * @param {string} html input markup
	 * @param {Partial<import("../../../lib/html/syntax-parser").HtmlProcessOptions>=} options extra process options
	 * @returns {string} the minified serialization
	 */
	const minify = (html, options) =>
		new SourceProcessor().process(html, { mode: "minify", ...options }).code;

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

describe("htmlMinify — a page in another encoding", () => {
	const htmlMinify = require("../../../lib/html/html-minify");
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
});

describe("htmlMinify export", () => {
	it("is the minifier itself, reachable from the public entry", () => {
		const webpack = require("../../..");

		expect(webpack.html.htmlMinify).toBe(
			require("../../../lib/html/html-minify")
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
		const htmlMinify = require("../../../lib/html/html-minify");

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
		const { code } = new SourceProcessor().process(html, {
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
	it("gives a parent printer a child document it can lay out independently", () => {
		const {
			SourceProcessor: Processor
		} = require("../../../lib/util/SourceProcessor");
		const { printDoc } = require("../../../lib/util/printDoc");
		const { printer } = htmlSyntax.printer;
		const source = fixture(
			"html",
			"parse-html-source-processor-walks-template-content-as-a-document-fragment"
		);
		/** @typedef {Processor<HtmlPath, HtmlNodeRef, string, HtmlProcessOptions, HtmlPrintOptions>} TestProcessor */
		let paragraph = "";
		const processor = /** @type {TestProcessor} */ (
			new Processor(
				htmlSyntax.parser.grammar,
				(path, writer) => {
					if (path.type() === NodeType.DocumentFragment) {
						const child = path.child(0);
						expect(writer.get(child)).toBe("<p>x</p>");
						paragraph = printDoc(writer.getDocument(child), { printWidth: 2 });
					}
					return printer(path, writer);
				},
				undefined,
				A
			)
		);
		expect(processor.process(source, { mode: "beautify" }).code).toBe(source);
		expect(paragraph).toBe("<p\n  >x</p\n>");
	});

	it("lays out template and paragraph children and respects replaced text", () => {
		const {
			SourceProcessor: Processor
		} = require("../../../lib/util/SourceProcessor");
		const { group, label, line } = require("../../../lib/util/printDoc");
		const { printer } = htmlSyntax.printer;
		const source = fixture(
			"html",
			"parse-html-source-processor-walks-template-content-as-a-document-fragment"
		);
		/** @typedef {Processor<HtmlPath, HtmlNodeRef, string, HtmlProcessOptions, HtmlPrintOptions>} TestProcessor */
		let replaceChild = false;
		let replaceParent = false;
		let document = group(["first", line, "second"]);
		const processor = /** @type {TestProcessor} */ (
			new Processor(
				htmlSyntax.parser.grammar,
				(path, writer) => {
					const text = printer(path, writer);
					if (path.type() !== NodeType.Text) {
						return replaceParent ? text.replace(">x<", ">updated<") : text;
					}
					writer.printedDocument(path.node, text, document);
					return replaceChild ? "replaced" : text;
				},
				undefined,
				A
			)
		);
		expect(processor.process(source, { mode: "beautify" }).code).toContain(
			"first second"
		);
		expect(
			processor.process(source, { mode: "beautify", printWidth: 13 }).code
		).toContain("first\n    second");
		const paragraph = fixture(
			"html",
			"source-processor-beautifying-should-beautify-an-implied-paragraph"
		);
		expect(processor.process(paragraph, { mode: "beautify" }).code).toContain(
			"first second"
		);
		const grouped = document;
		document = label(0, "abc");
		for (const input of [source, paragraph]) {
			expect(processor.process(input, { mode: "beautify" }).code).toContain(
				">abc<"
			);
		}
		document = grouped;
		replaceChild = true;
		expect(processor.process(source, { mode: "beautify" }).code).toContain(
			"replaced"
		);
		// The enclosing printer must see the serialized child in either layout.
		replaceChild = false;
		replaceParent = true;
		for (const layout of [document, "first second"]) {
			document = layout;
			expect(processor.process(source, { mode: "beautify" }).code).toContain(
				">updated<"
			);
		}
	});

	describe("a fragment", () => {});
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
	it("ends a walk a visitor stopped, and fires its visitors on the next", () => {
		const processor = new SourceProcessor();
		/** @type {string[]} */
		const log = [];
		processor.use({
			[NodeType.Element]: (path) => {
				log.push(path.name());
				if (path.name() === "b") path.stop();
			}
		});
		processor.process(
			fixture(
				"html",
				"source-processor-the-streamed-walk-ends-a-walk-a-visitor-stopped-and-fires-its-2"
			)
		);
		expect(log.slice(-2)).toEqual(["p", "b"]);
		log.length = 0;
		processor.process(
			fixture(
				"html",
				"source-processor-the-streamed-walk-ends-a-walk-a-visitor-stopped-and-fires-its"
			)
		);
		expect(log).toEqual(["html", "head", "body", "b"]);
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

	it.each([
		"keeps-a-foreign-style-mixing-template-delimiters-as-written-when-rendered",
		"keeps-a-srcdoc-whose-escaped-template-delimiter-a-render-drops-as-written"
	])("%s", (name) => {
		// a renderer dropping the leading comment, and the escaped delimiter in it
		const { code } = new SourceProcessor().process(source(name), {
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
		});
		expect(code).toBe(source(name));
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
});

describe("SourceProcessor — node path edits", () => {
	/**
	 * @param {string} source the markup
	 * @param {Record<number, ((path: HtmlPath) => void) | { enter?: (path: HtmlPath) => void, exit?: (path: HtmlPath) => void }>} visitors the visitors
	 * @param {"minify" | "beautify"=} mode the print
	 * @param {{ xml?: boolean, transforms?: { comments?: boolean } }=} options process options
	 * @returns {string} what it prints as
	 */
	const edited = (source, visitors, mode = "beautify", options = {}) =>
		new SourceProcessor().use(visitors).process(source, { mode, ...options })
			.code;

	/**
	 * @param {HtmlPath} path the path
	 * @param {string} name an element's name
	 * @returns {boolean} whether the path is on such an element
	 */
	const on = (path, name) =>
		path.type() === NodeType.Element && path.name() === name;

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

	it("visits what an edit adds to an element the walk is done with, printing nothing", () => {
		/** @type {string[]} */
		const seen = [];
		new SourceProcessor()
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
			.process(
				fixture(
					"html",
					"source-processor-node-path-edits-moves-nodes-and-takes-them-out-2"
				)
			);
		expect(seen).toEqual(["html", "head", "body", "div", "p", "i", "b"]);
	});

	it("reads an edited node's children and place", () => {
		/** @type {string[]} */
		const seen = [];
		const processor = new SourceProcessor();
		processor.use({
			[NodeType.Element]: (path) => {
				if (!on(path, "div")) return;
				expect(path.field(-1, Field.childNodes)).toBe(0);
				const [added] = path.insert(Field.childNodes, "<b>c</b>");
				expect(path.fieldNamed(Field.childNodes, "b")).toBe(added);
				expect(path.fieldNamed(Field.childNodes, "u")).toBe(0);
				// where it stood before the edit wrote its start tag anew
				const loc = path.loc();
				path.setName("section");
				expect(path.source()).toContain("<section");
				expect(path.loc()).toEqual(loc);
				path.stop();
				path.stop();
				// a run on the same processor fires what the stopped one no longer does
				processor.process(
					fixture(
						"html",
						"source-processor-node-path-edits-reads-an-edited-node-s-children-and-place-2"
					)
				);
			},
			[NodeType.Comment]: (path) => {
				seen.push(path.value());
			}
		});
		processor.process(
			fixture(
				"html",
				"source-processor-node-path-edits-reads-an-edited-node-s-children-and-place"
			)
		);
		expect(seen).toEqual(["nested"]);
	});
});
