"use strict";

const { fixture } = require("../../helpers/fixture");

// cspell:ignore contenteditable enterkeyhint formenctype formmethod
// cspell:ignore inputmode writingsuggestions

/** @import { HtmlNodeRef, HtmlPath } from "../../../lib/html/syntax-parser" */
/** @import { HtmlProcessOptions, HtmlPrintOptions } from "../../../lib/html/syntax-printer" */

const { execFileSync } = require("child_process");
const {
	A,
	Field,
	NodeType,
	parseHtml: parseHtmlRefs
} = require("../../../lib/html/syntax-parser");

const htmlSyntax = require("../../../lib/html/syntax");

// The minifier's processor: a minifying print applies the compression plugin.
class SourceProcessor extends htmlSyntax.SourceProcessor {
	constructor() {
		super();
		this.use(htmlSyntax.compressionPlugin);
	}
}

/**
 * @param {string} name a fixture's name past `source-processor-`
 * @returns {string} its source
 */
const page = (name) => fixture("html", `source-processor-${name}`);

/**
 * Runs a script in a fresh process, so `require.cache` holds only what it loads.
 * @param {string} script the script, which writes JSON
 * @returns {{ code: string, css: boolean, html?: boolean, picked?: number }[]} what it wrote
 */
const statesOf = (script) =>
	JSON.parse(
		execFileSync(process.execPath, ["-e", script], { encoding: "utf8" })
	);

describe("builtinEmbeddedRenderer — what it loads", () => {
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
		expect(statesOf(script)).toEqual([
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
		expect(statesOf(script)).toEqual([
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
	/** @type {(name: string, options: HtmlProcessOptions & HtmlPrintOptions) => string} */
	const nestedPrint = (name, options) =>
		new SourceProcessor().process(page(`a-run-inside-a-run-${name}`), {
			mode: "minify",
			...options
		}).code;

	it("prints a document a visitor starts while the outer print runs", () => {
		const source = fixture(
			"html",
			"html-syntax-the-facade-holds-no-printer-until-something-prints"
		);
		/** @type {string[]} */
		const inner = [];
		const processor = new SourceProcessor().use({
			[NodeType.Element]: () => {
				inner.push(
					nestedPrint("nested-print-inner", { collapseWhitespace: true })
				);
			}
		});
		expect(processor.process(source, { mode: "minify" }).code).toBe(
			new SourceProcessor().process(source, { mode: "minify" }).code
		);
		expect(inner).toEqual(Array.from({ length: 4 }, () => "<p> a <b>b</b> "));
	});

	it("keeps the outer print's sorted attributes while a renderer prints", () => {
		const sorted = { sortAttributes: true, sortTokenLists: true };
		/**
		 * @param {boolean} nest whether the renderer prints a document of its own
		 * @returns {string} the outer print
		 */
		const print = (nest) =>
			nestedPrint("sorted-attributes-outer", {
				...sorted,
				renderEmbeddedSource: (body) => {
					if (nest) {
						nestedPrint("sorted-attributes-inner", {
							...sorted,
							renderEmbeddedSource: (inner) => inner
						});
					}
					return body;
				}
			});
		const alone = print(false);
		expect(print(true)).toBe(alone);
		expect(alone).toContain('class="a b"');
	});
});

describe("SourceProcessor — enumerated attribute values", () => {
	const { ENUMERATED_KEYWORDS } = require("../../../lib/html/data");

	// Written out rather than read off the table: generating the expectation from
	// the thing under test would pass just as happily with an entry deleted.
	const EXPECTED = {
		"*": "autocapitalize contenteditable dir draggable enterkeyhint hidden inputmode popover spellcheck translate writingsuggestions",
		a: "referrerpolicy",
		area: "referrerpolicy",
		audio: "crossorigin preload",
		button: "formenctype formmethod popovertargetaction type",
		dialog: "closedby",
		form: "autocomplete enctype method",
		iframe: "loading referrerpolicy",
		img: "crossorigin decoding fetchpriority loading referrerpolicy",
		input: "formenctype formmethod popovertargetaction type",
		link: "crossorigin fetchpriority referrerpolicy",
		script: "crossorigin fetchpriority referrerpolicy",
		td: "scope",
		template: "shadowrootmode",
		th: "scope",
		track: "kind",
		video: "crossorigin preload"
	};

	it("enumerates exactly the attributes it claims to", () => {
		expect(
			Object.keys(ENUMERATED_KEYWORDS).reduce(
				(actual, element) => ({
					...actual,
					[element]: Object.keys(ENUMERATED_KEYWORDS[element]).sort().join(" ")
				}),
				/** @type {Record<string, string>} */ ({})
			)
		).toEqual(EXPECTED);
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
				page("render-embedded-source-is-usable-again-after-a-deferred-print"),
				{ mode: "minify" }
			).code
		).toBe("<p>y");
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
					input: page(
						`the-leading-newline-of-pre-prints-nested-20000-deep-in-a-small-heap${suffix}`
					),
					stdio: "pipe"
				}
			)
		).toBe("true");
	});
});

describe("htmlMinify — inline JavaScript options", () => {
	const { htmlMinify } = require("webpack").html;
	const input = { "page.html": fixture("html", "minimize-javascript-options") };
	const javascript = { compress: { drop_console: true }, mangle: false };

	it("uses the script type and keeps the other languages independent", async () => {
		const { code, errors } = await htmlMinify(input, undefined, {
			javascript,
			css: { convertLengthUnits: true }
		});
		expect(errors).toBeUndefined();
		expect(code).toContain("window.result=3");
		expect(code).toContain("export const answer=7");
		expect(code).not.toContain("console.log(message)");
		expect(code).toContain("console.log( 123 )");
		expect(code).toContain("width:1pc");
	});

	it("uses the built-in renderer only when the caller declines", async () => {
		const { code } = await htmlMinify(input, undefined, {
			javascript,
			renderEmbeddedSource: (source, info) =>
				info.as === "script" ? source : undefined
		});
		expect(code).toContain("console.log(message)");
		expect(code).toContain("export const answer=7");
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
	const encoded = (name) =>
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
			const result = await htmlMinify({ "page.html": encoded("") });
			expect(result.warnings).toBeUndefined();
			// a character Shift_JIS lacks is written as a reference
			expect(result.code).toBe(
				sjis("<meta charset=shift_jis><p title=日本>ぜひ & &#xa9; A")
			);
		}
	);

	itShiftJis(
		"checks each built-in JavaScript answer against the page encoding",
		async () => {
			const result = await htmlMinify(
				{ "page.html": encoded("-2") },
				undefined,
				{
					javascript: { compress: false, mangle: false }
				}
			);
			expect(result.errors).toBeUndefined();
			expect(result.code).toBe(
				sjis(
					'<meta charset=shift_jis><script>var a = "\\u00e9", b = "日本"</script><script>var c="ぜひ";</script>'
				)
			);
		}
	);

	itShiftJis(
		"keeps a script body as written where its answer needs a character the encoding lacks",
		async () => {
			const result = await htmlMinify(
				{ "page.html": encoded("-2") },
				undefined,
				{
					renderEmbeddedSource: (source) =>
						source.replace("\\u00e9", "\u00E9").replace(/ = /g, "=")
				}
			);
			expect(result.code).toBe(
				sjis(
					'<meta charset=shift_jis><script>var a = "\\u00e9", b = "日本"</script><script>var c="ぜひ"</script>'
				)
			);
		}
	);
});

describe("htmlMinify export", () => {
	const { htmlMinify } = require("../../..").html;

	it("is the minifier itself, reachable from the public entry", () => {
		expect(htmlMinify).toBe(require("../../../lib/html/html-minify"));
	});

	it("carries the minimizer contract minimizer-webpack-plugin dispatches on", () => {
		expect(htmlMinify.getTypes()).toEqual(["html"]);
		expect(htmlMinify.getEmbeddedTypes()).toContain("css");
		expect(htmlMinify.supportsWorkerThreads()).toBe(true);
		expect(htmlMinify.filter("a.html")).toBe(true);
		expect(htmlMinify.filter("a.css")).toBe(false);
	});

	it("minifies through the public entry", async () => {
		const { code } = await htmlMinify({
			"a.html": fixture(
				"html",
				"html-minify-export-minifies-through-the-public-entry"
			)
		});

		// `</p>` is an optional end tag, so minifying drops it.
		expect(code).toBe("<p class=x>  a  ");
	});

	it("writes the extracted comments' banner as an HTML comment, at the end", () => {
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
	it("keeps a conditional comment whose answer joins two tags", () => {
		const source = fixture("html", "minimize-conditional-comments-joined-tags");
		const { code } = new htmlSyntax.SourceProcessor()
			.use(htmlSyntax.compressionPlugin)
			.process(source, {
				mode: "minify",
				minifyConditionalComments: true,
				renderEmbeddedSource: () => "<a<b></b></a>"
			});
		expect(code).toBe(source.trim());
	});

	it("reports the source's errors, not the printed form's", () => {
		// Foster parenting makes the print read itself back, and the printed form
		// opens with text: an error of its own that the source does not have.
		const html = page(
			"parse-error-while-printing-reports-the-source-s-errors-not-the"
		);
		/** @type {string[]} */
		const errors = [];
		/** @type {HtmlProcessOptions["parseError"]} */
		const parseError = (input, code, start) => {
			errors.push(`${code}@${start}`);
		};
		parseHtmlRefs(html, 0, { parseError });
		const parsed = errors.splice(0);
		new SourceProcessor().process(html, { mode: "minify", parseError });
		expect(errors).toEqual(parsed);
		expect(errors).not.toContain("expected-doctype-but-got-chars@0");
	});
});

describe("SourceProcessor — documents a printer lays out", () => {
	const {
		SourceProcessor: Processor
	} = require("../../../lib/util/SourceProcessor");
	const {
		group,
		label,
		line,
		printDoc
	} = require("../../../lib/util/printDoc");
	const { printer } = htmlSyntax.printer;

	/** @typedef {Processor<HtmlPath, HtmlNodeRef, string, HtmlProcessOptions, HtmlPrintOptions>} TestProcessor */

	const source = fixture(
		"html",
		"parse-html-source-processor-walks-template-content-as-a-document-fragment"
	);
	const paragraph = page("beautifying-should-beautify-an-implied-paragraph");

	/**
	 * @param {typeof printer} print what prints each node
	 * @returns {(input: string, printWidth?: number) => string} what it beautifies a source as
	 */
	const beautifier = (print) => {
		const processor = /** @type {TestProcessor} */ (
			new Processor(htmlSyntax.parser.grammar, print, undefined, A)
		);
		return (input, printWidth) =>
			processor.process(input, { mode: "beautify", printWidth }).code;
	};

	it("gives a parent printer a child document it can lay out independently", () => {
		let laidOut = "";
		const beautify = beautifier((path, writer) => {
			if (path.type() === NodeType.DocumentFragment) {
				const child = path.child(0);
				expect(writer.get(child)).toBe("<p>x</p>");
				laidOut = printDoc(writer.getDocument(child), { printWidth: 2 });
			}
			return printer(path, writer);
		});
		expect(beautify(source)).toBe(source);
		expect(laidOut).toBe("<p\n  >x</p\n>");
	});

	it("lays out template and paragraph children and respects replaced text", () => {
		let replaceChild = false;
		let replaceParent = false;
		const grouped = group(["first", line, "second"]);
		let document = grouped;
		const beautify = beautifier((path, writer) => {
			const text = printer(path, writer);
			if (path.type() !== NodeType.Text) {
				return replaceParent ? text.replace(">x<", ">updated<") : text;
			}
			writer.printedDocument(path.node, text, document);
			return replaceChild ? "replaced" : text;
		});
		expect(beautify(source)).toContain("first second");
		expect(beautify(source, 13)).toContain("first\n    second");
		expect(beautify(paragraph)).toContain("first second");
		document = label(0, "abc");
		expect(beautify(source)).toContain(">abc<");
		expect(beautify(paragraph)).toContain(">abc<");
		document = grouped;
		replaceChild = true;
		expect(beautify(source)).toContain("replaced");
		// The enclosing printer must see the serialized child in either layout.
		replaceChild = false;
		replaceParent = true;
		for (const layout of [grouped, "first second"]) {
			document = layout;
			expect(beautify(source)).toContain(">updated<");
		}
	});
});

describe("SourceProcessor — the markup generators", () => {
	const {
		baseTag,
		buildHeadTags,
		metaTag,
		pickTransforms
	} = require("../../../lib/html/syntax-parser");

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
			page("the-streamed-walk-ends-a-walk-a-visitor-stopped-and-fires-its-2")
		);
		expect(log.slice(-2)).toEqual(["p", "b"]);
		log.length = 0;
		processor.process(
			page("the-streamed-walk-ends-a-walk-a-visitor-stopped-and-fires-its")
		);
		expect(log).toEqual(["html", "head", "body", "b"]);
	});
});

describe("SourceProcessor — node path edits", () => {
	it("reads an edited node's children and place", () => {
		/** @type {string[]} */
		const seen = [];
		const processor = new SourceProcessor();
		processor.use({
			[NodeType.Element]: (path) => {
				if (path.name() !== "div") return;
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
					page("node-path-edits-reads-an-edited-node-s-children-and-place-2")
				);
			},
			[NodeType.Comment]: (path) => {
				seen.push(path.value());
			}
		});
		processor.process(
			page("node-path-edits-reads-an-edited-node-s-children-and-place")
		);
		expect(seen).toEqual(["nested"]);
	});
});
