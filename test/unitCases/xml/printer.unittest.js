"use strict";

const fs = require("fs");
const path = require("path");

const { fixture } = require("../../helpers/fixture");
const {
	encodeUtf16
} = require("../../fixtures/xml/scour-encoding-utf8/fixture");

const webpack = require("../../../");

const { xmlMinify } = webpack.html;

describe("xmlMinify", () => {
	it("should describe itself to the minimizer plugin", () => {
		expect(xmlMinify.supportsWorker()).toBe(false);
		expect(xmlMinify.supportsWorkerThreads()).toBe(false);
		expect(xmlMinify.supportsBinary()).toBe(true);
		expect(xmlMinify.getTypes()).toEqual(["xml"]);
		expect(xmlMinify.filter("image.svg")).toBe(true);
		expect(xmlMinify.filter("feed.XML?v=1")).toBe(true);
		expect(xmlMinify.filter("image.svg#abc123")).toBe(true);
		expect(xmlMinify.filter("image.svg.map")).toBe(false);
		expect(xmlMinify.filter("image.svg.gz")).toBe(false);
		expect(xmlMinify.filter("page.html")).toBe(false);
		expect(xmlMinify.getEmbeddedTypes()).toContain("javascript");
	});

	it("should read a namespace declaration after its whitespace is collapsed", async () => {
		const { code } = await xmlMinify(
			{
				"a.svg": fixture(
					"xml",
					"xml-minify-reads-a-namespace-declaration-after-whitespace-is-collapsed"
				)
			},
			undefined,
			{ collapseAttributeWhitespace: true, removeUnknownElements: true }
		);
		expect(code).not.toContain("<unknown");
		expect(code).toContain("<rect");
	});

	it("should offer scripts and event handlers to the caller's renderer first", async () => {
		const source = fixture("xml", "xml-minify-offers-scripts-and-handlers");
		/** @type {string[]} */
		const offered = [];
		const { code, warnings } = await xmlMinify({ "a.svg": source }, undefined, {
			collapseWhitespace: true,
			renderEmbeddedSource: async (body, info) => {
				offered.push(`${info.type} ${info.as}`);
				if (info.type !== "javascript") return undefined;
				return info.as === "event-handler"
					? { code: "go()", warnings: ["heard"] }
					: "run()";
			}
		});
		expect(offered).toEqual([
			"javascript event-handler",
			"css embedded-stylesheet",
			"javascript script",
			"javascript script",
			"css block-contents",
			"javascript event-handler"
		]);
		// The built-in renderer answers the styles the caller declines.
		expect(code).toMatchSnapshot();
		expect(warnings).toEqual(["heard", "heard"]);
	});

	it("should leave a body as written where the caller's renderer fails on it", async () => {
		const source = fixture("xml", "xml-minify-offers-scripts-and-handlers");
		const { code, errors } = await xmlMinify({ "a.svg": source }, undefined, {
			renderEmbeddedSource: (body, info) => {
				if (info.type === "javascript") throw new Error("failing");
				return undefined;
			}
		});
		expect(code).toContain("greet ( name )");
		expect(errors).toHaveLength(4);
	});

	it("takes the minimizer options as optional", async () => {
		const { code } = await xmlMinify(
			{
				"a.svg": fixture(
					"xml",
					"xml-minify-takes-the-minimizer-options-as-optional"
				)
			},
			undefined
		);
		expect(code).toMatchSnapshot();
	});
});

describe("XML scripts and event handlers", () => {
	it("should offer JavaScript bodies an SVG or XHTML document runs, as HTML does", () => {
		/** @type {string[]} */
		const offered = [];
		const { SourceProcessor } = webpack;
		const htmlLanguage = webpack.html.language;
		const { code } = new SourceProcessor(htmlLanguage).processSync(
			fixture("xml", "xml-printer-offers-scripts-and-handlers"),
			{
				xml: true,
				mode: "minify",
				collapseWhitespace: true,
				renderEmbeddedSource: (body, info) => {
					offered.push(`${info.as} ${body.trim()}`);
					// Longer than the source, so a handler stays as written.
					return body.trim() === "x" ? "x;" : "JS";
				}
			}
		);
		expect(offered).toEqual([
			"event-handler long ( )",
			"event-handler x",
			'module import ( "a" )',
			"script prefixed ( )",
			"event-handler begun ( )",
			"event-handler pick ( 'a' , \"b\" )"
		]);
		expect(code).toMatchSnapshot();
	});

	it("should keep a handler whose spelling a DTD declares", () => {
		const { SourceProcessor } = webpack;
		const htmlLanguage = webpack.html.language;
		/** @type {string[]} */
		const offered = [];
		new SourceProcessor(htmlLanguage).processSync(
			fixture("xml", "xml-printer-keeps-declared-handlers"),
			{
				xml: true,
				mode: "minify",
				renderEmbeddedSource: (body) => {
					offered.push(body.trim());
					return "JS";
				}
			}
		);
		expect(offered).toEqual(["offered ( )"]);
	});
});

describe("SVG data URLs", () => {
	const { builtinEmbeddedRenderer, htmlMinify } = webpack.html;
	const { cssMinify } = webpack.css;
	const SVG = fixture(
		"xml",
		"svg-data-urls-should-minify-one-with-the-xml-minifier-quoting-with-on-a-tie"
	);
	const OFFER = { type: "svg", hostType: "css" };
	const MINIFIED = builtinEmbeddedRenderer({ svg: true })(SVG, OFFER);

	it("should minify one with the XML minifier, quoting with `'` on a tie", () => {
		const render = builtinEmbeddedRenderer({ svg: true });
		expect(render(SVG, OFFER)).toMatchSnapshot();
		// A value holding `'` still takes the quote that costs nothing.
		expect(
			render(
				fixture(
					"xml",
					"svg-data-urls-should-minify-one-with-the-xml-minifier-quoting-with-on-a-tie-2"
				),
				OFFER
			)
		).toMatchSnapshot();
	});

	it("should minify the ones an inline stylesheet holds, and only those", () => {
		const render = builtinEmbeddedRenderer({ svg: true });
		expect(
			render(
				fixture(
					"xml",
					"svg-data-urls-should-minify-the-ones-an-inline-stylesheet-holds-and-only-those"
				),
				{ type: "css", hostType: "html" }
			)
		).toBe(
			`a{background:url("data:image/svg+xml,${MINIFIED}")}b{background:url("data:text/css,a { color : red }")}`
		);
	});

	it("should minify the styles of one a stylesheet holds, as a run inside its run", () => {
		const render = builtinEmbeddedRenderer({ svg: true });
		expect(
			render(
				fixture(
					"xml",
					"svg-data-urls-should-minify-the-styles-of-one-a-stylesheet-holds"
				),
				{ type: "css", hostType: "html", as: "block-contents" }
			)
		).toMatchSnapshot();
	});

	it("should decline what it is not asked for, or cannot shorten", () => {
		const render = builtinEmbeddedRenderer({ svg: true });
		// An inline `<svg>` is the HTML printer's.
		expect(render(SVG, { ...OFFER, as: "foreign-element" })).toBeUndefined();
		expect(
			render(
				fixture(
					"xml",
					"svg-data-urls-should-decline-what-it-is-not-asked-for-or-cannot-shorten"
				),
				OFFER
			)
		).toBeUndefined();
		expect(builtinEmbeddedRenderer()(SVG, OFFER)).toBeUndefined();
	});

	it("should minify one offered while an HTML parse is running", () => {
		const render = builtinEmbeddedRenderer({ svg: true });
		/** @type {(string | undefined)[]} */
		const answers = [];
		new webpack.SourceProcessor(webpack.html.language).processSync(
			fixture(
				"xml",
				"svg-data-urls-should-decline-one-offered-while-an-html-parse-is-running"
			),
			{
				mode: "minify",
				renderEmbeddedSource: () => {
					answers.push(render(SVG, OFFER));
					return undefined;
				}
			}
		);
		expect(answers).toEqual([MINIFIED]);
	});

	it("should minify the ones a stylesheet holds, after the caller's renderer", async () => {
		const css = fixture(
			"xml",
			"svg-data-urls-should-minify-the-ones-an-inline-stylesheet-holds-and-only-those"
		);
		const { code } = await cssMinify({ "a.css": css }, undefined, {
			svg: true
		});
		expect(code).toBe(
			`a{background:url("data:image/svg+xml,${MINIFIED}")}b{background:url("data:text/css,a { color : red }")}`
		);
		const answered = await cssMinify({ "a.css": css }, undefined, {
			svg: true,
			renderEmbeddedSource: (source, info) =>
				info.type === "css" ? "a{color:red}" : undefined
		});
		expect(answered.code).toBe(
			`a{background:url("data:image/svg+xml,${MINIFIED}")}b{background:url(data:text/css,a{color:red})}`
		);
		const own = await cssMinify({ "a.css": css }, undefined, {
			svg: true,
			renderEmbeddedSource: () => "<svg/>"
		});
		expect(own.code).toContain("url(data:image/svg+xml,<svg/>)");
	});

	it("should spell one a style attribute holds alike on a second pass", async () => {
		const page = fixture(
			"xml",
			"svg-data-urls-should-spell-one-a-style-attribute-holds-alike-on-a-second-pass"
		);
		const once = (
			await htmlMinify({ "a.html": page }, undefined, { svg: true })
		).code;
		// `\'` costs less than the `&quot;` a `"` costs in a `"`-quoted attribute.
		expect(once).toMatchSnapshot();
		expect(
			(await htmlMinify({ "a.html": once }, undefined, { svg: true })).code
		).toBe(once);
	});

	it("should minify the ones a page holds only when asked", async () => {
		const html = fixture(
			"xml",
			"svg-data-urls-should-minify-the-ones-a-page-holds-only-when-asked"
		);
		expect(
			(await htmlMinify({ "a.html": html }, undefined, { svg: true })).code
		).toBe(`<img src="data:image/svg+xml,${MINIFIED}">`);
		expect((await htmlMinify({ "a.html": html })).code).toBe(html);
	});
});

// Each fixture's print under its option sets, renderers included, is in
// `invariants.unittest.js`'s snapshot; these hold the helpers the printer uses.
describe("SourceProcessor — XML printing", () => {
	it("should write a rendered stylesheet in the shortest character data", () => {
		const { xmlCharacterData } = require("../../../lib/html/syntax-parser");
		expect(xmlCharacterData("a>b{}")).toBe("a>b{}");
		expect(xmlCharacterData("a]]>b\r")).toBe("a]]&gt;b&#13;");
		expect(xmlCharacterData("a<b&c")).toBe("<![CDATA[a<b&c]]>");
		expect(xmlCharacterData("a<b]]>")).toBe("a&lt;b]]&gt;");
	});

	it("should tell XML text well-formed as written from text a strict parser refuses", () => {
		const { isXmlWellFormedText } = require("../../../lib/html/syntax-parser");
		expect(isXmlWellFormedText("a &amp; b &#38; &#x26; &undeclared;")).toBe(
			true
		);
		expect(isXmlWellFormedText("a > b")).toBe(true);
		expect(isXmlWellFormedText("a & b")).toBe(false);
		expect(isXmlWellFormedText("&amp")).toBe(false);
		expect(isXmlWellFormedText("&1a;")).toBe(false);
		expect(isXmlWellFormedText("a < b")).toBe(false);
	});
});

describe("SourceProcessor — SVG minification", () => {
	const { SourceProcessor } = webpack;
	const htmlLanguage = webpack.html.language;
	const { builtinEmbeddedRenderer, htmlMinify } = webpack.html;

	const svg = "http://www.w3.org/2000/svg";

	const structure = {
		xml: true,
		mode: /** @type {const} */ ("minify"),
		cleanupSvgStructure: true,
		reuseSvgPaths: true,
		mergeSvgPaths: true,
		sortSvgDefinitions: true
	};

	const paint =
		'fill="none" stroke="red" stroke-width="1" stroke-dasharray="none" shape-rendering="crispEdges" marker-start="none" marker-mid="none" marker-end="none"';

	const compact = {
		xml: true,
		mode: /** @type {const} */ ("minify"),
		shortenSvgNumbers: true,
		shortenSvgColors: true,
		shortenSvgPathData: true,
		removeEmptyElements: true
	};

	const {
		SVG_NUMERIC_ATTRIBUTES,
		SVG_PRESENTATION_NUMERIC_ATTRIBUTES,
		SVG_LENGTH_UNITS
	} = require("../../../lib/html/data");

	const numericExamples = {
		length: ["+001.500px", "1.5px"],
		number: ["+001.500", "1.5"],
		integer: ["+001", "1"],
		integerPair: ["+001, 002", "1 2"],
		percentage: ["+001.500%", "1.5%"],
		lengths: ["+001.500px, 0002.00em 0003.0%", "1.5px 2em 3%"],
		numbers: ["+001.500, 0002.00 0003.0", "1.5 2 3"],
		pair: ["+001.500, 0002.00", "1.5 2"],
		points: ["+001.500, 0002.00 0003.0,+04.000", "1.5 2 3 4"],
		viewBox: [" +000.00, 000.0, 0010.0, +0020.000 ", "0 0 10 20"],
		transform: [
			"translate(+001.00, -000.00) scale(002.00, +002.00) rotate(030.00 000.00 -000.00)",
			"translate(1) scale(2) rotate(30)"
		],
		path: ["M000.00,000.00 L001.00,002.00", "M0 0 1 2"]
	};

	it("should preserve DTD-declared style values instead of violating fixed defaults", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-dtd-declared-style-values"
		);
		for (const options of [
			{ xml: true, mode: /** @type {const} */ ("minify") },
			compact
		])
			expect(
				new SourceProcessor(htmlLanguage).processSync(source, {
					...options,
					renderEmbeddedSource: builtinEmbeddedRenderer()
				}).code
			).toBe(source);
	});

	it("should build complete deferred style attributes and omit an empty answer", () => {
		/** @type {import('../../../lib/html/syntax-parser').DeferredEmbeddedSource[]} */
		const holes = [];
		new SourceProcessor(htmlLanguage).processSync(
			fixture(
				"xml",
				"source-processor-svg-minification-should-build-complete-deferred-style-attributes"
			),
			{
				xml: true,
				mode: "minify",
				removeEmptyAttributes: true,
				deferEmbeddedSource: holes
			}
		);
		expect(holes).toHaveLength(1);
		expect(holes[0].source).toBe("/* empty */");
		expect(holes[0].build("")).toBe("");
		expect(holes[0].build("fill:red")).toBe(' style="fill:red"');
		// An answer of only whitespace is the empty attribute the switch drops.
		const decides = /** @type {(rendered: string) => boolean} */ (
			holes[0].decides
		);
		expect(decides("")).toBe(true);
		expect(decides(" a ")).toBe(false);
	});

	it("should resolve deferred CSS before removing empty SVG containers", async () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-resolve-deferred-css-before-removing"
		);
		const render = builtinEmbeddedRenderer();
		const options = {
			...compact,
			removeEmptyAttributes: true,
			removeUnusedSvgNamespaces: true,
			renderEmbeddedSource: render
		};
		const expected = `<svg xmlns="${svg}"><g id="keep"/><path fill="red" style="stroke:red" d="M0 0" transform="scale(1)"/></svg>`;
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, options).code
		).toBe(expected);
		expect(
			(
				await new SourceProcessor(htmlLanguage).processAsync(source, {
					...options,
					renderEmbeddedSource: async (source, info) => render(source, info)
				})
			).code
		).toBe(expected);
	});

	it("should preserve XML document roots and DTD-declared namespace attributes", () => {
		const root = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-xml-document-roots-and-dtd"
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(root, compact).code
		).toBe(root);
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-xml-document-roots-and-dtd-2"
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, {
				...compact,
				removeUnusedSvgNamespaces: true
			}).code
		).toBe(source);
	});

	it("should preserve empty switch alternatives that suppress visible fallback children", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-empty-switch-alternatives-that"
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, compact).code
		).toBe(source);
	});

	it("should remove empty containers under a prefixed SVG parent", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-remove-empty-containers-under-a-prefixed"
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, compact).code
		).toBe(`<s:svg xmlns:s="${svg}"/>`);
	});

	it("should preserve empty children required by a DTD content model", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-empty-children-required-by-a-dtd"
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, compact).code
		).toBe(source);
	});

	it("should decline missing, failing and malformed color renderer answers", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-decline-missing-failing-and-malformed"
		);
		const processor = new SourceProcessor(htmlLanguage);
		for (const renderEmbeddedSource of [
			undefined,
			() => undefined,
			() => "",
			() => "stroke:red",
			() => "fill:red;stroke:blue",
			() => {
				throw new Error("declined");
			}
		]) {
			expect(
				processor.processSync(source, { ...compact, renderEmbeddedSource }).code
			).toBe(source);
		}
		expect(
			processor.processSync(source, {
				...compact,
				renderEmbeddedSource: builtinEmbeddedRenderer({
					transforms: { shortenColors: false }
				})
			}).code
		).toBe(source);
	});

	it("should preserve DTD color references when they are shorter and honor XML quotes asynchronously", async () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-dtd-color-references-when-they"
		);
		const render = builtinEmbeddedRenderer();
		const options = {
			...compact,
			xmlQuote: /** @type {const} */ ("'"),
			renderEmbeddedSource: render
		};
		const once = new SourceProcessor(htmlLanguage).processSync(
			source,
			options
		).code;
		expect(once).toContain('fill="&c;"');
		expect(once).toContain("stroke='red'");
		expect(
			(
				await new SourceProcessor(htmlLanguage).processAsync(source, {
					...options,
					renderEmbeddedSource: async (source, info) => render(source, info)
				})
			).code
		).toBe(once);
	});

	it("should shorten full transform lists and fold integer exponents every engine reads exactly", () => {
		const value =
			" matrix(+001.00, 000.00, 000.00, 001.00, 010.00, -000.00), translate(+001.00e+02, 002.00) scale(001.00) rotate(090.00, 000, 000) skewX(001.00)skewY(-001.00) ";
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-shorten-full-transform-lists-without"
		);
		const once = new SourceProcessor(htmlLanguage).processSync(
			source,
			compact
		).code;
		expect(once).toBe(
			`<svg xmlns="${svg}"><g transform="translate(110 2) rotate(90) skewX(1) skewY(-1)"/></svg>`
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(once, compact).code
		).toBe(once);
	});

	it("should preserve packed arc flags, implicit segments and exact path precision", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-packed-arc-flags-implicit"
		);
		const once = new SourceProcessor(htmlLanguage).processSync(
			source,
			compact
		).code;
		expect(once).toBe(
			`<svg xmlns="${svg}"><path d="M0 0l1 2-.5-1.5A1 2 0 0110 20h9007199254740993"/></svg>`
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(once, compact).code
		).toBe(once);
	});

	it("should rebase decimal path coordinates only where every engine reads the same points", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-rebase-decimal-path-coordinates-only"
		);
		const options = { ...compact, collapseWhitespace: true };
		const once = new SourceProcessor(htmlLanguage).processSync(
			source,
			options
		).code;
		expect(once.match(/ d="[^"]*"/g)).toEqual([
			// The second curve stays absolute: its float32 sum drifts from 371.9.
			' d="M320 64c-106 0-192 84.4-192 188.6C128 371.9 248.2 514.9 298.4 569.4 310.2 582.2 329.8 582.2 341.6 569.4 391.8 514.9 512 371.9 512 252.6 512 148.4 426 64 320 64z"',
			// Gecko's correctly rounded sum differs here, and Blink's digit sum below.
			' d="M.001 0H.015"',
			' d="M.001 0H.036"',
			' d="m.3.1.2.1h.2"',
			' d="m.3.1.1.2v.2"',
			' d="M.3.1A1 1 0 01.7.4"',
			' d="M.3.1A1 1 0 01.3.1"',
			' d="M.3.1a1 1 0 010 0"',
			' d="M.3.1l10 .2"',
			' d="M10 .1.3.2"',
			' d="M.1 0H12345678901234567.5"',
			' d="M1.000000059604645 0H.3"',
			' d="M0 0H999999999999999999999999999999999999999 .3"',
			' d="M-.3.1-.1.4zL.6.7"',
			' d="m.123.1.2.1H9"',
			' d="m.1.123.1.2V9"',
			' d="M.5 0h123456788.75"',
			// WebKit turns quadratics into cubics with different float steps per case.
			' d="M.3 0Q.4 1 .5 0"',
			' d="M10.3 0Q10.4 1 10.5 0T10.9 0"',
			// They agree while every value is a small eighth, and the reflected control too.
			' d="M100 0q.5 1 1 0t1 0"',
			' d="M100 0Q100.3 1 101 0T102 0"',
			// WebKit treats a relative arc as zero-length only when its offsets are zero.
			' d="M123456.7 5A1 1 0 01123456.701 5"'
		]);
		expect(
			new SourceProcessor(htmlLanguage).processSync(once, options).code
		).toBe(once);
	});

	it("should write a smooth cubic only where every engine reflects the same control", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-write-a-smooth-cubic-only-where"
		);
		const options = { ...compact, collapseWhitespace: true };
		const once = new SourceProcessor(htmlLanguage).processSync(
			source,
			options
		).code;
		expect(once.match(/ d="[^"]*"/g)).toEqual([
			' d="M1.3 1.7S2 3 4 5"',
			' d="M.5.5C1.1 1.2 1.3 1.4 2 2s1 1 2 2"',
			' d="M.5.5C1.1 1.2 1.3 1.4 2 2s1 1 2 2"',
			' d="M.5.5C1.1 1.2 1.3 1.4 2 2s.7.6 1 1 1 1 2 2"',
			// Twice 207.2 less 192.9 is not 221.5 in float32.
			' d="M199.8 408.3C193.3 394.1 192.9 390 207.2 385.2 221.5 380.4 232.8 377.2 250 400"',
			// Blink rounds 1 - 33554432 before adding 1 back, so it reads another control.
			' d="M0 0s33554432 10 1 0C-33554430-10 0 20 2 0"'
		]);
		expect(
			new SourceProcessor(htmlLanguage).processSync(once, options).code
		).toBe(once);
	});

	it("should drop an XML declaration that states only the defaults", () => {
		const name =
			"source-processor-svg-minification-should-drop-an-xml-declaration-that-states";
		const options = { xml: true, mode: /** @type {const} */ ("minify") };
		expect(
			new SourceProcessor(htmlLanguage).processSync(
				fixture("xml", name),
				options
			).code
		).toBe(`<svg xmlns="${svg}"/>`);
		// A parser assumes standalone="no" without the declaration (XML 1.0 §2.9).
		expect(
			new SourceProcessor(htmlLanguage).processSync(
				fixture("xml", `${name}-8`),
				options
			).code
		).toBe(`<svg xmlns="${svg}"/>`);
		// Another encoding, version or a standalone="yes" still says something.
		for (const suffix of ["-2", "-3", "-4"]) {
			const source = fixture("xml", `${name}${suffix}`);
			expect(
				new SourceProcessor(htmlLanguage).processSync(source, options).code
			).toBe(source.trim());
		}
		// What prints before it decides, so a second print agrees with the first.
		const late = fixture("xml", `${name}-5`);
		expect(
			new SourceProcessor(htmlLanguage).processSync(late, options).code
		).toBe(`<svg xmlns="${svg}"/>`);
		const kept = {
			...options,
			transforms: { comments: /** @type {const} */ ("all") }
		};
		expect(new SourceProcessor(htmlLanguage).processSync(late, kept).code).toBe(
			late.replace(/\n/g, "").trim()
		);
		for (const suffix of ["-6", "-7"]) {
			const source = fixture("xml", `${name}${suffix}`);
			expect(
				new SourceProcessor(htmlLanguage).processSync(source, options).code
			).toBe(source.trim());
		}
	});

	it("should lowercase opaque hex SVG colors at equal length", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-lowercase-hex-svg-colors"
		);
		const once = new SourceProcessor(htmlLanguage).processSync(source, {
			...compact,
			renderEmbeddedSource: builtinEmbeddedRenderer()
		}).code;
		expect(once).toBe(
			`<svg xmlns="${svg}"><path fill="#fff" stroke="#c8102e" d="M0 0"/><path fill="#ABCDEF80" d="M0 0"/></svg>`
		);
	});

	it("should preserve SVG styles without interrupting an enclosing CSS data URL", () => {
		const source = `<svg xmlns="${svg}"><metadata>removed</metadata><style>@keyframes morph{to{d:path("M10 20L20 50L40 50")}}</style><path d="M010 020L010 030L040 030"/></svg>`;
		const css = `.icon { background: url("data:image/svg+xml,${encodeURIComponent(source)}"); color: red }`;
		const render = builtinEmbeddedRenderer({
			svg: { shortenPathData: true, removeMetadata: true }
		});
		const info = { type: "css", hostType: "css" };
		const result = render(css, info);
		expect(typeof result).toBe("string");
		const decoded = decodeURIComponent(result || "");
		expect(decoded).toContain("M010 020L010 030L040 030");
		expect(decoded).toContain(
			String.raw`@keyframes morph{to{d:path(\"M10 20L20 50L40 50\")}}`
		);
		expect(decoded).toContain("color:red");
		expect(decoded).not.toContain("<metadata>");
		expect(render(result || "", info)).toBe(result);
	});

	it("should keep SVG style end tags inside an HTML stylesheet data URL", () => {
		const source = `<svg xmlns="${svg}"><style>a{fill:red}</style><path d="M010 020L010 030L040 030"/></svg>`;
		const css = `.icon { background: url("data:image/svg+xml,${encodeURIComponent(source)}") }`;
		for (const svg of [false, true, { shortenPathData: true }]) {
			const options = {
				mode: /** @type {"minify"} */ ("minify"),
				renderEmbeddedSource: builtinEmbeddedRenderer({ svg })
			};
			const once = new SourceProcessor(htmlLanguage).processSync(
				fixture(
					"xml",
					"source-processor-svg-minification-should-keep-svg-style-end-tags-inside-an-html"
				),
				options
			).code;
			expect(once).toContain(css);
			expect((once.match(/<\/style>/g) || []).length).toBe(1);
			expect(
				new SourceProcessor(htmlLanguage).processSync(once, options).code
			).toBe(once);
		}
	});

	it("should remove empty SVG containers while preserving referenced, styled and foreign content", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-remove-empty-svg-containers-while"
		);
		const expected = source
			.replace("<g><g/><!--empty--><defs/></g>", "")
			.replace('<g xmlns:p="urn:unused"/>', "");
		const once = new SourceProcessor(htmlLanguage).processSync(
			source,
			compact
		).code;
		expect(once).toBe(expected);
		expect(
			new SourceProcessor(htmlLanguage).processSync(once, compact).code
		).toBe(once);
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, {
				...compact,
				collapseWhitespace: true
			}).code
		).toBe(expected.replace("<g> </g>", ""));
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, {
				...compact,
				removeEmptyElements: false
			}).code
		).toBe(source.replace("<!--empty-->", ""));
	});

	it("should sort SVG symbol runs by ID while preserving whitespace, boundaries and references", async () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-sort-svg-symbol-runs-by-id-while"
		);
		const expected = fixture(
			"xml",
			"source-processor-svg-minification-should-sort-svg-symbol-runs-by-id-while-2"
		);
		const processor = new SourceProcessor(htmlLanguage);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			sortSvgSymbols: true
		};
		expect(processor.processSync(source, options).code).toBe(expected);
		expect(processor.processSync(expected, options).code).toBe(expected);
		expect((await processor.processAsync(source, options)).code).toBe(expected);
		expect(
			processor.processSync(source, { ...options, sortSvgSymbols: false }).code
		).toBe(source.replace("<!-- inert -->", ""));
		expect(
			processor
				.processSync(source, { ...options, mode: "beautify" })
				.code.indexOf('id="z"')
		).toBeLessThan(
			processor
				.processSync(source, { ...options, mode: "beautify" })
				.code.indexOf('id="a"')
		);
	});

	it("should preserve DTDs, duplicate XML IDs and non-SVG symbol order", () => {
		const processor = new SourceProcessor(htmlLanguage);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			sortSvgSymbols: true
		};
		for (const name of [
			"source-processor-svg-minification-should-preserve-document-types-duplicate-xml-ids-and-non-2",
			"source-processor-svg-minification-should-preserve-document-types-duplicate-xml-ids-and-non-3",
			"source-processor-svg-minification-should-preserve-document-types-duplicate-xml-ids-and-non-4",
			"source-processor-svg-minification-should-preserve-document-types-duplicate-xml-ids-and-non-5",
			"source-processor-svg-minification-should-preserve-document-types-duplicate-xml-ids-and-non-6",
			"source-processor-svg-minification-should-preserve-document-types-duplicate-xml-ids-and-non-7",
			"source-processor-svg-minification-should-preserve-document-types-duplicate-xml-ids-and-non-8"
		]) {
			const source = fixture("xml", name);
			expect(processor.processSync(source, options).code).toBe(source);
		}
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-document-types-duplicate-xml-ids-and-non"
		);
		expect(processor.processSync(source, options).code).toBe(
			source.replace(
				'<s:symbol xml:id="z" id="b"/><s:symbol xml:id="a"/>',
				'<s:symbol xml:id="a"/><s:symbol xml:id="z" id="b"/>'
			)
		);
	});

	it("should preserve primary IDs, kept comment barriers and HTML structure", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-primary-ids-kept-comment"
		);
		const processor = new SourceProcessor(htmlLanguage);
		expect(
			processor.processSync(source, {
				xml: true,
				mode: "minify",
				sortSvgSymbols: true,
				transforms: { comments: "all" }
			}).code
		).toBe(source);
		expect(
			processor.processSync(source, {
				mode: "minify",
				sortSvgSymbols: true,
				convertSvgShapes: true,
				transforms: { comments: "all" }
			}).code
		).toBe(
			processor.processSync(source, {
				mode: "minify",
				transforms: { comments: "all" }
			}).code
		);
		const shapes = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-primary-ids-kept-comment-2"
		);
		expect(
			processor.processSync(shapes, {
				xml: true,
				mode: "minify",
				convertSvgShapes: true
			}).code
		).toBe(
			`<svg xmlns="${svg}"><path d="M10 20V30"/><path d="M20 30V40"/></svg>`
		);
	});

	it("should sort after XML subtree cleanup and keep the SVG data URL path shared", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-sort-after-xml-subtree-cleanup-and-keep"
		);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			sortSvgSymbols: true,
			removeSvgMetadata: true,
			removeEmptyElements: true
		};
		const processor = new SourceProcessor(htmlLanguage);
		const once = processor.processSync(source, options).code;
		expect(once).toBe(
			`<svg xmlns="${svg}"><symbol id="a"/><symbol id="z"/></svg>`
		);
		expect(processor.processSync(once, options).code).toBe(once);
		const render = builtinEmbeddedRenderer({
			svg: {
				sortSymbols: true,
				removeMetadata: true,
				removeEmptyElements: true
			}
		});
		const rendered = render(
			`.x{background:url("data:image/svg+xml,${encodeURIComponent(source)}")}`,
			{ type: "css", hostType: "html" }
		);
		expect(typeof rendered).toBe("string");
		expect(decodeURIComponent(rendered || "").indexOf("id='a'")).toBeLessThan(
			decodeURIComponent(rendered || "").indexOf("id='z'")
		);
	});

	it("should preserve constrained shape types and convert shapes through the SVG renderer", () => {
		const source = `<svg xmlns="${svg}"><line x1="10" y1="20" x2="10" y2="30"/></svg>`;
		const processor = new SourceProcessor(htmlLanguage);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			convertSvgShapes: true,
			sortAttributes: true
		};
		for (const name of [
			"source-processor-svg-minification-should-preserve-constrained-shape-types-and-2",
			"source-processor-svg-minification-should-preserve-constrained-shape-types-and-3",
			"source-processor-svg-minification-should-preserve-constrained-shape-types-and-4"
		])
			expect(
				processor.processSync(fixture("xml", name), {
					...options,
					sortAttributes: false
				}).code
			).toBe(fixture("xml", name));
		const render = builtinEmbeddedRenderer({ svg: { convertShapes: true } });
		expect(render(source, { type: "svg", hostType: "css" })).toBe(
			`<svg xmlns='${svg}'><path d='M10 20V30'/></svg>`
		);
		const removed = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-constrained-shape-types-and"
		);
		const once = processor.processSync(removed, {
			...options,
			removeSvgMetadata: true
		}).code;
		expect(once).toBe(`<svg xmlns="${svg}"><path d="M10 20V30"/></svg>`);
		expect(processor.processSync(once, options).code).toBe(once);
	});

	it("preserves rectangles with inherited strokes and converts the others", () => {
		const source = fixture("xml", "svg-shapes-preserve-stroked-rectangles");
		const code = new SourceProcessor(htmlLanguage).processSync(source, {
			xml: true,
			mode: "minify",
			convertSvgShapes: true
		}).code;
		expect(code).toContain(
			'<rect x="32" y="0" width="4" height="4" fill="red"/>'
		);
		expect(code).toContain(
			'<path d="M16 0H20V4H16z" fill="red" stroke="none"/>'
		);
		expect(code).toContain('<path d="M24 0H28V4H24z" fill="red"/>');
	});

	it("should merge text exposed by empty containers before scanning namespace references", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-merge-text-exposed-by-empty-containers"
		);
		const options = {
			...compact,
			removeEmptyAttributes: true,
			collapseWhitespace: true,
			removeUnusedSvgNamespaces: true
		};
		const once = new SourceProcessor(htmlLanguage).processSync(
			source,
			options
		).code;
		expect(once).toBe(
			`<svg xmlns="${svg}" xmlns:p="urn:used">p:Thing<g xml:space="preserve"/></svg>`
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(once, options).code
		).toBe(once);
	});

	it("should preserve DTD constraints and reset every optimization after unread DTDs", () => {
		const body = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-dtd-constraints-and-reset-every-2"
		);
		const dtd =
			'<!DOCTYPE svg [<!ATTLIST svg fill CDATA #FIXED "#ff0000"><!ATTLIST path d CDATA #IMPLIED transform CDATA #IMPLIED><!ATTLIST g id CDATA "kept">]>';
		const processor = new SourceProcessor(htmlLanguage);
		const options = {
			...compact,
			renderEmbeddedSource: builtinEmbeddedRenderer()
		};
		expect(
			processor.processSync(
				fixture(
					"xml",
					"source-processor-svg-minification-should-preserve-dtd-constraints-and-reset-every"
				),
				options
			).code
		).toBe(dtd + body);
		for (const name of [
			"source-processor-svg-minification-should-preserve-dtd-constraints-and-reset-every-3",
			"source-processor-svg-minification-should-preserve-dtd-constraints-and-reset-every-4"
		])
			expect(processor.processSync(fixture("xml", name), options).code).toBe(
				fixture("xml", name)
			);
		expect(processor.processSync(body, options).code).toBe(
			`<svg xmlns="${svg}" fill="red"><path d="M0 0" transform="scale(1)"/></svg>`
		);
	});

	it("should leave foreign XML, HTML and beautified attributes unchanged", () => {
		const body = '<path fill="#ff0000" d="M000 000" transform="scale(001)"/>';
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-leave-foreign-xml-html-and-beautified"
		);
		const options = {
			...compact,
			renderEmbeddedSource: builtinEmbeddedRenderer()
		};
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, options).code
		).toBe(source);
		const svgSource = fixture(
			"xml",
			"source-processor-svg-minification-should-leave-foreign-xml-html-and-beautified-2"
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(svgSource, {
				...options,
				mode: "beautify"
			}).code
		).toBe(svgSource);
		// Inline in HTML the same switches reach SVG's own geometry.
		expect(
			new SourceProcessor(htmlLanguage).processSync(svgSource, {
				...options,
				xml: false
			}).code
		).toContain('d="M0 0"');
	});

	it("should retain text-list positions, units and precision with DTD constraints", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-retain-text-list-positions-units-and"
		);
		const expected = fixture(
			"xml",
			"source-processor-svg-minification-should-retain-text-list-positions-units-and-2"
		);
		const processor = new SourceProcessor(htmlLanguage);
		expect(processor.processSync(source, compact).code).toBe(expected);
		expect(processor.processSync(expected, compact).code).toBe(expected);
		const constrained = fixture(
			"xml",
			"source-processor-svg-minification-should-retain-text-list-positions-units-and-3"
		);
		expect(processor.processSync(constrained, compact).code).toContain(
			'x="+001.500px, 0002.00em 0003.0%"'
		);
		expect(processor.processSync(constrained, compact).code).toContain(
			'stdDeviation="+002.00"'
		);
		expect(
			processor.processSync(
				fixture(
					"xml",
					"source-processor-svg-minification-should-retain-text-list-positions-units-and-4"
				),
				compact
			).code
		).toBe('<!DOCTYPE svg SYSTEM "svg.dtd">' + source);
		const html = processor.processSync(source, { ...compact, xml: false }).code;
		expect(html).toContain('x="1.5 2em 3%"');
		expect(html).toContain("stdDeviation=2");
		for (const name of [
			"source-processor-svg-minification-should-retain-text-list-positions-units-and-5",
			"source-processor-svg-minification-should-retain-text-list-positions-units-and-6",
			"source-processor-svg-minification-should-retain-text-list-positions-units-and-7",
			"source-processor-svg-minification-should-retain-text-list-positions-units-and-8"
		]) {
			const invalid = fixture("xml", name);
			expect(processor.processSync(invalid, compact).code).toBe(invalid);
		}
	});

	it("should preserve DTD-declared matrix types and default animation attributes", () => {
		const body = `<svg xmlns="${svg}"><path transform="matrix(1 0 0 1 10 20)"/></svg>`;
		for (const name of [
			"source-processor-svg-minification-should-preserve-dtd-declared-matrix-types-and-2",
			"source-processor-svg-minification-should-preserve-dtd-declared-matrix-types-and-3"
		]) {
			expect(
				new SourceProcessor(htmlLanguage).processSync(
					fixture("xml", name),
					compact
				).code
			).toBe(fixture("xml", name));
		}
		const animated = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-dtd-declared-matrix-types-and"
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(animated, compact).code
		).toBe(animated);
	});

	it("should compact redundant inline SVG transform arguments using the HTML printer", async () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-compact-redundant-inline-svg-transform"
		);
		const options = {
			mode: /** @type {const} */ ("minify"),
			shortenSvgNumbers: true
		};
		const expected = 'transform="translate(5) scale(2) rotate(30)"';
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, options).code
		).toContain(expected);
		expect(
			(await new SourceProcessor(htmlLanguage).processAsync(source, options))
				.code
		).toContain(expected);
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, {
				...options,
				shortenSvgNumbers: false
			}).code
		).toContain('transform="translate(5 0) scale(2 2) rotate(30 0 0)"');
	});

	it("should preserve unsupported presentation values, namespaces and DTD defaults", () => {
		const processor = new SourceProcessor(htmlLanguage);
		for (const name of [
			"source-processor-svg-minification-should-preserve-unsupported-presentation-values-6",
			"source-processor-svg-minification-should-preserve-unsupported-presentation-values-7",
			"source-processor-svg-minification-should-preserve-unsupported-presentation-values-8",
			"source-processor-svg-minification-should-preserve-unsupported-presentation-values-9",
			"source-processor-svg-minification-should-preserve-unsupported-presentation-values-10",
			"source-processor-svg-minification-should-preserve-unsupported-presentation-values-11",
			"source-processor-svg-minification-should-preserve-unsupported-presentation-values-12",
			"source-processor-svg-minification-should-preserve-unsupported-presentation-values-13",
			"source-processor-svg-minification-should-preserve-unsupported-presentation-values-14"
		]) {
			const source = fixture("xml", name);
			expect(processor.processSync(source, compact).code).toBe(source);
		}
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-unsupported-presentation-values"
		);
		expect(processor.processSync(source, compact).code).toBe(
			source.replace('<custom opacity="+000.50"', '<custom opacity=".5"')
		);
		expect(
			processor.processSync(
				fixture(
					"xml",
					"source-processor-svg-minification-should-preserve-unsupported-presentation-values-2"
				),
				{ ...compact, xml: false }
			).code
		).toContain("opacity=.5");
		const body = `<svg xmlns="${svg}"><g/><path stroke-width="0002.00"/></svg>`;
		const dtd = '<!DOCTYPE svg [<!ATTLIST g stroke-width CDATA "0002.00">]>';
		expect(
			processor.processSync(
				fixture(
					"xml",
					"source-processor-svg-minification-should-preserve-unsupported-presentation-values-3"
				),
				compact
			).code
		).toBe(dtd + body.replace('stroke-width="0002.00"', 'stroke-width="2"'));
		expect(
			processor.processSync(
				fixture(
					"xml",
					"source-processor-svg-minification-should-preserve-unsupported-presentation-values-4"
				),
				compact
			).code
		).toBe('<!DOCTYPE svg SYSTEM "svg.dtd">' + body);
		expect(
			processor.processSync(
				fixture(
					"xml",
					"source-processor-svg-minification-should-preserve-unsupported-presentation-values-5"
				),
				{ ...compact, xml: false }
			).code
		).toContain("opacity=+000.50");
	});

	it("should retain precision, negative zero, units and inexact exponent spellings", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-retain-precision-negative-zero-units-and"
		);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			shortenSvgNumbers: true
		};
		const once = new SourceProcessor(htmlLanguage).processSync(
			source,
			options
		).code;
		expect(once).toMatchSnapshot();
		expect(
			new SourceProcessor(htmlLanguage).processSync(once, options).code
		).toBe(once);
	});

	it("should preserve foreign namespaces, unknown geometry and qualified attributes", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-foreign-namespaces-unknown"
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, {
				xml: true,
				mode: "minify",
				shortenSvgNumbers: true
			}).code
		).toBe(source.replace('<s:rect x="001.00"', '<s:rect x="1"'));
	});

	it("should preserve DTD constraints and reinitialize cleanup after unread DTDs", () => {
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			shortenSvgNumbers: true
		};
		const processor = new SourceProcessor(htmlLanguage);
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-dtd-constraints-and-reinitialize"
		);
		expect(processor.processSync(source, options).code).toBe(
			source.replace('x="001.00"', 'x="1"')
		);
		for (const name of [
			"source-processor-svg-minification-should-preserve-dtd-constraints-and",
			"source-processor-svg-minification-should-preserve-dtd-constraints-and-2"
		]) {
			const document = fixture("xml", name);
			expect(processor.processSync(document, options).code).toBe(document);
		}
		expect(
			processor.processSync(
				fixture(
					"xml",
					"source-processor-svg-minification-should-preserve-dtd-constraints-and-reinitialize-2"
				),
				options
			).code
		).toMatchSnapshot();
	});

	it("should preserve shorter entity spellings and reuse decoded numeric values", async () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-shorter-entity-spellings-and"
		);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			shortenSvgNumbers: true
		};
		const once = new SourceProcessor(htmlLanguage).processSync(
			source,
			options
		).code;
		expect(once).toBe(source.replace('width="&n;"', 'width="1.5"'));
		expect(
			(await new SourceProcessor(htmlLanguage).processAsync(once, options)).code
		).toBe(once);
	});

	it("should combine numeric cleanup with synchronous and deferred CSS rendering", async () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-combine-numeric-cleanup-with-synchronous"
		);
		const render = builtinEmbeddedRenderer();
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			shortenSvgNumbers: true,
			removeUnusedSvgNamespaces: true,
			renderEmbeddedSource: render
		};
		const expected = new SourceProcessor(htmlLanguage).processSync(
			source,
			options
		).code;
		expect(expected).toMatchSnapshot();
		expect(
			(
				await new SourceProcessor(htmlLanguage).processAsync(source, {
					...options,
					renderEmbeddedSource: async (css, offer) => render(css, offer)
				})
			).code
		).toBe(expected);
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, {
				...options,
				xml: false
			}).code
		).toContain("width=1>");
	});

	it("should shorten inline SVG geometry in HTML and leave other namespaces alone", () => {
		const svgPart =
			'<svg viewBox="000 000 0024.0 24"><metadata><rdf:RDF/></metadata><path d="M000,000 l0 80-112 0" transform="translate(+001.00, 002.00)"/><rect width=+001.500px height="&#48;02"></rect></svg>';
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-shorten-inline-svg-geometry-in-html-and"
		);
		const options = {
			mode: /** @type {const} */ ("minify"),
			shortenSvgNumbers: true,
			shortenSvgPathData: true,
			removeSvgMetadata: true
		};
		const processor = new SourceProcessor(htmlLanguage);
		const once = processor.processSync(source, options).code;
		expect(once).toMatchSnapshot();
		expect(processor.processSync(once, options).code).toBe(once);
		const plain = processor.processSync(source, { mode: "minify" }).code;
		expect(plain).toContain(
			'<metadata><rdf:RDF/></metadata><path d="M000,000 l0 80-112 0"'
		);
		expect(
			processor.processSync(source, { ...options, removeSvgMetadata: false })
				.code
		).toContain("<metadata>");
	});

	it("should preserve a long unsupported numeric value without changing later parses", () => {
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			shortenSvgNumbers: true
		};
		// 30000 digits, spaces or zeros, each ending in what no number spells.
		for (const name of [
			"source-processor-svg-minification-should-preserve-a-long-unsupported-numeric",
			"source-processor-svg-minification-should-preserve-a-long-unsupported-numeric-2",
			"source-processor-svg-minification-should-preserve-a-long-unsupported-numeric-3"
		]) {
			const source = fixture("xml", name);
			expect(
				new SourceProcessor(htmlLanguage).processSync(source, options).code
			).toBe(source);
		}
		expect(
			new SourceProcessor(htmlLanguage).processSync(
				fixture(
					"xml",
					"source-processor-svg-minification-should-preserve-a-long-unsupported-numeric-value"
				),
				options
			).code
		).toMatchSnapshot();
	});

	it("should drop container whitespace under xml:space but never collapse SVG text", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-inherit-xml-space-and-allow-a-default"
		);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			collapseWhitespace: true
		};
		const once = new SourceProcessor(htmlLanguage).processSync(
			source,
			options
		).code;
		// `xml:space` lays out text content only, as svgo and minify-xml read it.
		expect(once).toMatchSnapshot();
		expect(
			new SourceProcessor(htmlLanguage).processSync(once, options).code
		).toBe(once);
	});

	it("should remove deeply nested SVG indentation without recursive traversal", () => {
		const depth = 6000;
		const prefix = '<svg xmlns="http://www.w3.org/2000/svg">';
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-remove-deeply-nested-svg-indentation"
		);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			collapseWhitespace: true
		};
		const once = new SourceProcessor(htmlLanguage).processSync(
			source,
			options
		).code;
		expect(once).toBe(
			`${prefix}${"<g>".repeat(depth - 1)}<g/>${"</g>".repeat(depth - 1)}</svg>`
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(once, options).code
		).toBe(once);
	});

	it("should resolve namespace aliases and preserve generic and foreign XML", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-resolve-namespace-aliases-and-preserve"
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, {
				xml: true,
				mode: "minify",
				collapseWhitespace: true
			}).code
		).toMatchSnapshot();
	});

	it("should drop container whitespace under DTD-defaulted xml:space and keep unread DTD defaults", () => {
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			collapseWhitespace: true
		};
		const defaulted = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-dtd-defaulted-xml-space-and"
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(defaulted, options).code
		).toBe(defaulted.replace(/> <g> <\/g> </, "><g/><"));
		for (const name of [
			"source-processor-svg-minification-should-preserve-dtd-defaulted-xml-space-and-2",
			"source-processor-svg-minification-should-preserve-dtd-defaulted-xml-space-and-3"
		]) {
			const source = fixture("xml", name);
			expect(
				new SourceProcessor(htmlLanguage).processSync(source, options).code
			).toBe(source);
		}
	});

	it("should combine whitespace cleanup with data removal and retained comments", async () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-combine-whitespace-cleanup-with-data"
		);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			collapseWhitespace: true,
			removeSvgMetadata: true,
			transforms: { comments: /** @type {const} */ ("all") }
		};
		const once = new SourceProcessor(htmlLanguage).processSync(
			source,
			options
		).code;
		expect(once).toMatchSnapshot();
		expect(
			await new SourceProcessor(htmlLanguage).processAsync(once, options)
		).toMatchObject({ code: once });
	});

	it("should remove only unused prefixed namespace declarations within SVG", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-remove-only-unused-prefixed-namespace"
		);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			removeUnusedSvgNamespaces: true
		};
		const processor = new SourceProcessor(htmlLanguage);
		const once = processor.processSync(source, options).code;
		expect(once).toMatchSnapshot();
		expect(processor.processSync(once, options).code).toBe(once);
		expect(
			processor.processSync(source, {
				...options,
				removeUnusedSvgNamespaces: false
			}).code
		).toBe(source);
		expect(
			processor.processSync(source, { ...options, mode: "beautify" }).code
		).toMatchSnapshot();
	});

	it("should retain prefixes in kept comments and scan long text without repeated suffix searches", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-retain-prefixes-in-kept-comments-and-scan"
		);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			removeUnusedSvgNamespaces: true,
			transforms: { comments: /** @type {const} */ ("all") }
		};
		const processor = new SourceProcessor(htmlLanguage);
		expect(processor.processSync(source, options).code).toBe(source);
		expect(
			processor.processSync(source, {
				...options,
				transforms: { comments: false }
			}).code
		).toBe(
			source.replace(' xmlns:p="urn:data"', "").replace("<!--p:Thing-->", "")
		);
	});

	it("should track namespace aliases, rebinding and Unicode prefixes", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-track-namespace-aliases-rebinding-and"
		);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			removeUnusedSvgNamespaces: true
		};
		const processor = new SourceProcessor(htmlLanguage);
		const once = processor.processSync(source, options).code;
		expect(once).toBe(source.replace(' xmlns:p="urn:outer"', ""));
		expect(processor.processSync(once, options).code).toBe(once);
	});

	it("should remove namespace references only after removing optional SVG data", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-remove-namespace-references-only-after"
		);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			sortAttributes: true,
			removeUnusedSvgNamespaces: true,
			removeSvgMetadata: true,
			removeSvgEditorData: true
		};
		const processor = new SourceProcessor(htmlLanguage);
		const once = processor.processSync(source, options).code;
		expect(once).toMatchSnapshot();
		expect(processor.processSync(once, options).code).toBe(once);
	});

	it("should reuse empty-attribute removal without HTML entity decoding or SVG defaults", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-reuse-empty-attribute-removal-without"
		);
		const processor = new SourceProcessor(htmlLanguage);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			removeEmptyAttributes: true
		};
		const once = processor.processSync(source, options).code;
		// An empty presentation value is invalid, so it reads as absent; an empty link and data stay.
		expect(once).toBe(
			source
				.replace(' class=" &#9;" id="" style=""', "")
				.replace('style="&#160;"', 'style="\u00a0"')
				.replace(' fill="" stroke="" transform="" viewBox=""', "")
				.replace(' dir=""', "")
				.replace('<g CLASS=""/>', "<g/>")
		);
		expect(processor.processSync(once, options).code).toBe(once);
		expect(
			processor.processSync(
				fixture(
					"xml",
					"source-processor-svg-minification-should-reuse-empty-attribute-removal-without-2"
				),
				options
			).code
		).toMatchSnapshot();
		expect(
			processor.processSync(source, { ...options, mode: "beautify" }).code
		).toMatchSnapshot();
	});

	it("should preserve attributes and namespace bindings declared by the DTD", () => {
		const dtd =
			'<!DOCTYPE svg [<!ENTITY ns "http://www.w3.org/2000/svg"><!ATTLIST svg xmlns CDATA "&ns;" xmlns:p CDATA "urn:default" id CDATA "fallback" class CDATA #IMPLIED style CDATA "fill:red">]>';
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-attributes-and-namespace"
		);
		const processor = new SourceProcessor(htmlLanguage);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			removeUnusedSvgNamespaces: true,
			removeEmptyAttributes: true
		};
		const once = processor.processSync(source, options).code;
		expect(once).toBe(source.replace(' xmlns:q="urn:unused"', ""));
		expect(processor.processSync(once, options).code).toBe(once);
	});

	it("should preserve QName-like data in non-CSS style bodies", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-qualified-name-like-data-in-non-css-style"
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, {
				xml: true,
				mode: "minify",
				removeUnusedSvgNamespaces: true,
				renderEmbeddedSource: () => ""
			}).code
		).toBe(source);
	});

	it("should remove only SVG metadata when requested", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-remove-only-svg-metadata-when-requested"
		);
		const processor = new SourceProcessor(htmlLanguage);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			removeSvgMetadata: true
		};
		const once = processor.processSync(source, options).code;
		expect(once).toMatchSnapshot();
		expect(processor.processSync(once, options).code).toBe(once);
		expect(
			processor.processSync(source, { ...options, removeSvgMetadata: false })
				.code
		).toBe(source);
		expect(
			processor.processSync(source, { ...options, mode: "beautify" }).code
		).toBe(source);
		expect(
			processor.processSync(
				fixture(
					"xml",
					"source-processor-svg-minification-should-remove-only-svg-metadata-when-requested-2"
				),
				options
			).code
		).toMatchSnapshot();
	});

	it("should remove empty-ID metadata and preserve IDs supplied by the DTD", () => {
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			removeSvgMetadata: true,
			removeEmptyAttributes: true
		};
		const processor = new SourceProcessor(htmlLanguage);
		const empty = fixture(
			"xml",
			"source-processor-svg-minification-should-remove-empty-id-metadata-and-preserve-ids"
		);
		expect(processor.processSync(empty, options).code).toMatchSnapshot();
		const dtd = '<!DOCTYPE svg [<!ATTLIST metadata id CDATA "record">]>';
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-remove-empty-id-metadata-and-preserve-ids-2"
		);
		expect(processor.processSync(source, options).code).toBe(source);
	});

	it("should preserve editor subtrees containing IDs and inherited xml:id values", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-editor-subtrees-containing-ids"
		);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			removeSvgMetadata: true,
			removeSvgEditorData: true
		};
		const processor = new SourceProcessor(htmlLanguage);
		const once = processor.processSync(source, options).code;
		expect(once).toBe(source.replace("<e:view>drop</e:view>", ""));
		expect(processor.processSync(once, options).code).toBe(once);
	});

	it("should preserve DTD content models and declared editor attributes", () => {
		const svg = "http://www.w3.org/2000/svg";
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			removeSvgMetadata: true,
			removeSvgEditorData: true
		};
		const processor = new SourceProcessor(htmlLanguage);
		const body = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-dtd-content-models-and-declared-2"
		);
		for (const name of [
			"source-processor-svg-minification-should-preserve-dtd-content-models-and-declared-3",
			"source-processor-svg-minification-should-preserve-dtd-content-models-and-declared-4",
			"source-processor-svg-minification-should-preserve-dtd-content-models-and-declared-5"
		]) {
			expect(processor.processSync(fixture("xml", name), options).code).toBe(
				fixture("xml", name)
			);
		}
		const dtd = '<!DOCTYPE svg [<!ATTLIST g e:label CDATA #FIXED "kept">]>';
		const declared = `<svg xmlns="${svg}" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><g e:label="kept" e:unused="drop"/></svg>`;
		expect(
			processor.processSync(
				fixture(
					"xml",
					"source-processor-svg-minification-should-preserve-dtd-content-models-and-declared"
				),
				options
			).code
		).toBe(dtd + declared.replace(' e:unused="drop"', ""));
		expect(processor.processSync(body, options).code).toBe(
			`<svg xmlns="${svg}" xmlns:e="http://www.inkscape.org/namespaces/inkscape"/>`
		);
	});

	it("should resolve editor namespaces by URI and respect local declarations", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-resolve-editor-namespaces-by-uri-and"
		);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			removeSvgEditorData: true
		};
		const processor = new SourceProcessor(htmlLanguage);
		const once = processor.processSync(source, options).code;
		expect(once).toMatchSnapshot();
		expect(processor.processSync(once, options).code).toBe(once);
		expect(
			processor.processSync(source, { ...options, removeSvgEditorData: false })
				.code
		).toBe(source);
		const unrelated = fixture(
			"xml",
			"source-processor-svg-minification-should-resolve-editor-namespaces-by-uri-and-2"
		);
		expect(processor.processSync(unrelated, options).code).toBe(unrelated);
	});

	it("should remove default-namespace editor elements within SVG", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-remove-default-namespace-editor-elements"
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, {
				xml: true,
				mode: "minify",
				removeSvgMetadata: true,
				removeSvgEditorData: true
			}).code
		).toMatchSnapshot();
	});

	it("should resolve editor namespaces supplied by the DTD", () => {
		const dtd =
			'<!DOCTYPE svg [<!ENTITY editor "http://www.inkscape.org/namespaces/inkscape"><!ATTLIST svg xmlns CDATA "http://www.w3.org/2000/svg" xmlns:e CDATA "&editor;">]>';
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			removeSvgMetadata: true,
			removeSvgEditorData: true
		};
		const processor = new SourceProcessor(htmlLanguage);
		const once = processor.processSync(
			fixture(
				"xml",
				"source-processor-svg-minification-should-resolve-editor-namespaces-supplied-by-the"
			),
			options
		).code;
		expect(once).toBe(`${dtd}<svg><g/></svg>`);
		expect(processor.processSync(once, options).code).toBe(once);
	});

	it("should preserve licensing vocabularies when removing editor data", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-licensing-vocabularies-when"
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, {
				xml: true,
				mode: "minify",
				removeSvgEditorData: true
			}).code
		).toBe(source);
	});

	it("should preserve comment options and render only surviving SVG styles", () => {
		/** @type {string[]} */
		const rendered = [];
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-comment-options-and-render-only"
		);
		const once = new SourceProcessor(htmlLanguage).processSync(source, {
			xml: true,
			mode: "minify",
			removeSvgMetadata: true,
			transforms: { comments: "all" },
			renderEmbeddedSource: (css) => {
				rendered.push(css);
				return "g{fill:red}";
			}
		}).code;
		// A style inside metadata still applies, so that metadata stays.
		expect(once).toMatchSnapshot();
		expect(rendered).toEqual(["drop{}", "g { fill: red }"]);
		/** @type {string[]} */
		const dropped = [];
		const linked = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-comment-options-and-render-only-2"
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(linked, {
				xml: true,
				mode: "minify",
				removeSvgMetadata: true,
				transforms: { comments: "all" },
				renderEmbeddedSource: (css) => {
					dropped.push(css);
					return "g{fill:red}";
				}
			}).code
		).toMatchSnapshot();
		expect(dropped).toEqual(["g { fill: red }"]);
	});

	it("should remove data from deeply nested SVG without recursive traversal", () => {
		const depth = 6000;
		const prefix = '<svg xmlns="http://www.w3.org/2000/svg">';
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-remove-data-from-deeply-nested-svg"
		);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			removeSvgMetadata: true,
			removeSvgEditorData: true
		};
		const processor = new SourceProcessor(htmlLanguage);
		const once = processor.processSync(source, options).code;
		expect(once).toBe(
			`${prefix}${"<g>".repeat(depth - 1)}<g/>${"</g>".repeat(depth - 1)}</svg>`
		);
		expect(processor.processSync(once, options).code).toBe(once);
	});

	it("should preserve the verbatim fallback for XML markup entities", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-the-verbatim-fallback-for-xml"
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, {
				xml: true,
				mode: "minify",
				collapseWhitespace: true,
				removeSvgMetadata: true,
				removeSvgEditorData: true,
				removeEmptyAttributes: true,
				removeUnusedSvgNamespaces: true
			}).code
		).toBe(source);
	});

	it("should rank only surviving attributes when removing SVG data", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-rank-only-surviving-attributes-when"
		);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			sortAttributes: true,
			removeSvgMetadata: true,
			removeSvgEditorData: true
		};
		const processor = new SourceProcessor(htmlLanguage);
		const once = processor.processSync(source, options).code;
		expect(once).toMatchSnapshot();
		expect(processor.processSync(once, options).code).toBe(once);
	});

	it("should keep joined XML character data well formed after removal", () => {
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			removeSvgMetadata: true
		};
		const processor = new SourceProcessor(htmlLanguage);
		expect(
			processor.processSync(
				fixture(
					"xml",
					"source-processor-svg-minification-should-keep-joined-xml-character-data-well"
				),
				options
			).code
		).toMatchSnapshot();
		// Each side of a removed separator: text, references, `]]`, `>` and CDATA.
		for (const name of [
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-2",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-3",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-4",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-5",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-6",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-7",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-8",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-9",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-10",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-11",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-12",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-13",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-14",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-15",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-16",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-17",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-18",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-19",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-20",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-21",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-22",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-23",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-24",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-25",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-26",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-27",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-28",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-29",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-30",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-31",
			"source-processor-svg-minification-should-keep-joined-xml-character-data-well-32"
		]) {
			const once = processor.processSync(fixture("xml", name), options).code;
			expect(processor.processSync(once, options).code).toBe(once);
		}
	});

	it("should shorten SVG numbers inside HTML only under the switch for their kind", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-shorten-svg-numbers-inside-html-only"
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, {
				mode: "minify",
				shortenSvgNumbers: true
			}).code
		).toMatchSnapshot();
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, {
				mode: "minify",
				shortenSvgPathData: true
			}).code
		).toMatchSnapshot();
		// What neither grammar reads stays as written, referenced or not.
		const unread = fixture(
			"xml",
			"source-processor-svg-minification-should-shorten-svg-numbers-inside-html-only-2"
		);
		expect(
			new SourceProcessor(htmlLanguage).processSync(unread, {
				mode: "minify",
				shortenSvgNumbers: true,
				shortenSvgPathData: true
			}).code
		).toMatchSnapshot();
	});

	it("should render only an SVG stylesheet typed as CSS when unused namespaces go", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-render-only-an-svg-stylesheet-typed-as"
		);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			removeUnusedSvgNamespaces: true,
			renderEmbeddedSource: builtinEmbeddedRenderer()
		};
		expect(
			new SourceProcessor(htmlLanguage).processSync(source, options).code
		).toBe(
			`<svg xmlns="${svg}" xmlns:p="urn:p"><text>a</text><style type="text/less">a{}</style><style type=" TEXT/CSS ">a{fill:red}</style><style type=""/><p:style>c{}</p:style><style id="s">d{fill:red}</style></svg>`
		);
		// Text outside the root is not well-formed and not printed.
		expect(
			new SourceProcessor(htmlLanguage).processSync(
				fixture(
					"xml",
					"source-processor-svg-minification-should-render-only-an-svg-stylesheet-typed-as-2"
				),
				options
			).code
		).toBe(`<svg xmlns="${svg}"/>`);
	});

	it("should shorten path data alike whether an animation tag the input cut short is read or not", () => {
		// The `<animate>` tag is never finished, so it animates nothing, and the
		// path's data shortens on the first pass as on the second.
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-shorten-path-data-alike-whether-an"
		);
		const options = {
			xml: true,
			mode: /** @type {const} */ ("minify"),
			shortenSvgPathData: true
		};
		const once = new SourceProcessor(htmlLanguage).processSync(
			source,
			options
		).code;
		expect(once).toBe(`<svg xmlns="${svg}"><path id="a" d="M10 20v10"/></svg>`);
		expect(
			new SourceProcessor(htmlLanguage).processSync(once, options).code
		).toBe(once);
	});

	it.each([
		"removeSvgMetadata",
		"removeSvgEditorData",
		"removeUnusedSvgNamespaces",
		"removeEmptyAttributes",
		"removeEmptyElements",
		"collapseWhitespace",
		"shortenSvgNumbers",
		"shortenSvgColors",
		"shortenSvgPathData",
		"sortSvgSymbols",
		"convertSvgShapes",
		"cleanupSvgStructure",
		"mergeSvgPaths",
		"reuseSvgPaths",
		"sortSvgDefinitions"
	])(
		"should print each SVG fixture under %s alone as it prints again",
		(name) => {
			// Each switch also runs without the ones a build turns on beside it.
			for (const fixtureName of [
				"svg-minification-definitions",
				"svg-minification-edges",
				"svg-minification-geometry",
				"svg-minification-groups"
			]) {
				const source = fixture("xml", fixtureName);
				const options = {
					xml: true,
					mode: /** @type {const} */ ("minify"),
					sortAttributes: true,
					[name]: true
				};
				const once = new SourceProcessor(htmlLanguage).processSync(
					source,
					options
				).code;
				expect(
					new SourceProcessor(htmlLanguage).processSync(once, options).code
				).toBe(once);
			}
		}
	);

	it.each([
		[
			"shortenSvgNumbers",
			"source-processor-svg-minification-should-decline-what-shorten-svg-numbers-cannot"
		],
		[
			"shortenSvgPathData",
			"source-processor-svg-minification-should-decline-what-shorten-svg-path-data-cannot"
		],
		[
			"cleanupSvgStructure",
			"source-processor-svg-minification-should-decline-what-cleanup-svg-structure-cannot"
		],
		[
			"reuseSvgPaths",
			"source-processor-svg-minification-should-decline-what-reuse-svg-paths-cannot-rewrite"
		],
		[
			"mergeSvgPaths",
			"source-processor-svg-minification-should-decline-what-merge-svg-paths-cannot-rewrite"
		],
		[
			"removeEmptyElements cleanupSvgStructure",
			"source-processor-svg-minification-should-decline-what-remove-empty-elements"
		],
		[
			"sortSvgDefinitions cleanupSvgStructure",
			"source-processor-svg-minification-should-decline-what-sort-svg-definitions"
		],
		[
			"convertSvgShapes",
			"source-processor-svg-minification-should-decline-what-convert-svg-shapes-cannot"
		],
		[
			"shortenSvgNumbers",
			"source-processor-svg-minification-should-decline-what-shorten-svg-numbers-cannot-2"
		],
		[
			"shortenSvgPathData",
			"source-processor-svg-minification-should-decline-what-shorten-svg-path-data-cannot-2"
		],
		[
			"cleanupSvgStructure",
			"source-processor-svg-minification-should-decline-what-cleanup-svg-structure-cannot-2"
		],
		[
			"reuseSvgPaths",
			"source-processor-svg-minification-should-decline-what-reuse-svg-paths-cannot-rewrite-2"
		],
		[
			"shortenSvgPathData",
			"source-processor-svg-minification-should-decline-what-shorten-svg-path-data-cannot-3"
		],
		[
			"cleanupSvgStructure",
			"source-processor-svg-minification-should-decline-what-cleanup-svg-structure-cannot-3"
		],
		[
			"cleanupSvgStructure shortenSvgNumbers",
			"source-processor-svg-minification-should-decline-what-cleanup-svg-structure"
		],
		[
			"mergeSvgPaths",
			"source-processor-svg-minification-should-decline-what-merge-svg-paths-cannot-rewrite-2"
		],
		[
			"removeEmptyElements cleanupSvgStructure",
			"source-processor-svg-minification-should-decline-what-remove-empty-elements-2"
		],
		[
			"convertSvgShapes",
			"source-processor-svg-minification-should-decline-what-convert-svg-shapes-cannot-2"
		],
		[
			"shortenSvgNumbers",
			"source-processor-svg-minification-should-decline-what-shorten-svg-numbers-cannot-3"
		]
	])(
		"should decline what %s cannot rewrite exactly and print the rest as it prints again",
		(/** @type {string} */ name, /** @type {string} */ fixtureName) => {
			const source = fixture("xml", fixtureName);
			const options = {
				xml: true,
				mode: /** @type {const} */ ("minify"),
				...Object.fromEntries(
					name.split(" ").map((switchName) => [switchName, true])
				)
			};
			const once = new SourceProcessor(htmlLanguage).processSync(
				source,
				options
			).code;
			expect(
				new SourceProcessor(htmlLanguage).processSync(once, options).code
			).toBe(once);
		}
	);
});

describe("xmlMinify — SVG switches", () => {
	const { htmlMinify } = webpack.html;

	it("should forward resource-wrapper cleanup through SVG data URLs", async () => {
		const { code } = await webpack.html.htmlMinify(
			{
				"a.html": fixture(
					"html",
					"xml-minify-svg-switches-should-forward-resource-wrapper-cleanup-through-svg-data"
				)
			},
			undefined,
			{ svg: { cleanupStructure: true } }
		);
		expect(decodeURIComponent(code)).not.toContain("<defs>");
		expect(decodeURIComponent(code)).toMatch(/href=["']#s["']/);
	});

	it("should combine structural cleanup with equal-radius ellipse conversion", async () => {
		const source = fixture(
			"xml",
			"xml-minify-svg-switches-should-combine-structural-cleanup-with-equal-radius"
		);
		const options = {
			cleanupStructure: true,
			convertShapes: true,
			sortDefinitions: true,
			reusePaths: true,
			mergePaths: true
		};
		const { code } = await xmlMinify(
			{ "structure.svg": source },
			undefined,
			options
		);
		expect(code).toMatchSnapshot();
		expect(
			(await xmlMinify({ "structure.svg": code }, undefined, options)).code
		).toBe(code);
	});

	it("should forward sorting and path reuse to SVG data URLs", async () => {
		const { code } = await webpack.html.htmlMinify(
			{
				"a.html": fixture(
					"html",
					"xml-minify-svg-switches-should-forward-sorting-and-path-reuse-to-svg-data-urls"
				)
			},
			undefined,
			{
				svg: {
					cleanupStructure: true,
					reusePaths: true,
					sortDefinitions: true,
					mergePaths: true
				}
			}
		);
		expect(decodeURIComponent(code)).toContain("use href='#p'");
		expect(code).not.toContain("<g>");
	});

	it("should preserve the CSS color transform option in SVG presentation attributes", async () => {
		const source = fixture(
			"xml",
			"xml-minify-svg-switches-should-preserve-the-css-color-transform-option-in-svg"
		);
		expect(
			(
				await xmlMinify({ "image.svg": source }, undefined, {
					shortenColors: true,
					css: { shortenColors: false }
				})
			).code
		).toBe(source);
	});

	it("should remove metadata and editor data independently", async () => {
		const source = fixture(
			"xml",
			"xml-minify-svg-switches-should-remove-metadata-and-editor-data-independently"
		);
		for (const removeMetadata of [false, true]) {
			for (const removeEditorData of [false, true]) {
				const { code } = await xmlMinify({ "image.svg": source }, undefined, {
					removeMetadata,
					removeEditorData
				});
				expect(code).toBe(
					`<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"${removeEditorData ? "" : ' e:version="1"'}>${removeMetadata ? "" : "<metadata>editor</metadata>"}${removeEditorData ? "" : "<e:view/>"}<path/></svg>`
				);
			}
		}
	});

	it("should forward independent namespace and empty-attribute options", async () => {
		const source = fixture(
			"xml",
			"xml-minify-svg-switches-should-forward-independent-namespace-and-empty-attribute"
		);
		for (const removeUnusedNamespaces of [false, true]) {
			for (const removeEmptyAttributes of [false, true]) {
				const { code } = await xmlMinify({ "image.svg": source }, undefined, {
					removeUnusedNamespaces,
					removeEmptyAttributes
				});
				expect(code).toBe(
					`<svg xmlns="http://www.w3.org/2000/svg"${removeUnusedNamespaces ? "" : ' xmlns:unused="urn:unused"'}><g${removeEmptyAttributes ? "" : ' class="" id="" style=""'}/></svg>`
				);
				expect(
					(
						await xmlMinify({ "image.svg": code }, undefined, {
							removeUnusedNamespaces,
							removeEmptyAttributes
						})
					).code
				).toBe(code);
			}
		}
	});
});

describe("xmlMinify — what it reads as written", () => {
	it("keeps a document in another encoding byte for byte", async () => {
		const bytes = fs.readFileSync(
			path.join(
				__dirname,
				"../../fixtures/xml/scour-encoding-iso-8859-15/source.bin"
			)
		);
		const result = await xmlMinify({ "a.svg": bytes });
		expect(result.code).toEqual(bytes);
		expect(result.warnings).toHaveLength(1);
	});

	it.each([
		{
			name: "little endian with a mark",
			littleEndian: true,
			byteOrderMark: true
		},
		{
			name: "big endian with a mark",
			littleEndian: false,
			byteOrderMark: true
		},
		{
			name: "little endian without a mark",
			littleEndian: true,
			byteOrderMark: false
		},
		{
			name: "big endian without a mark",
			littleEndian: false,
			byteOrderMark: false
		}
	])("keeps UTF-16 bytes in $name", async ({ littleEndian, byteOrderMark }) => {
		const bytes = encodeUtf16(
			fixture("xml", "scour-encoding-utf8"),
			littleEndian,
			byteOrderMark
		);
		const result = await xmlMinify({ "a.svg": bytes });
		expect(result.code).toEqual(bytes);
		expect(result.warnings).toHaveLength(1);
	});

	it("keeps undecodable bytes without an XML declaration", async () => {
		const bytes = fs.readFileSync(
			path.join(
				__dirname,
				"../../fixtures/xml/scour-encoding-iso-8859-15/source.bin"
			)
		);
		const source = bytes.subarray(bytes.indexOf(10) + 1);
		const result = await xmlMinify({ "a.svg": source });
		expect(result.code).toEqual(source);
		expect(result.warnings).toHaveLength(1);
	});

	it("minifies UTF-8 bytes", async () => {
		const source = fixture("xml", "scour-encoding-utf8");
		const result = await xmlMinify({ "a.svg": Buffer.from(source) });
		expect(result.code).toContain("こんにちは");
		expect(result.code).toContain("\uFFFD");
		expect(result.warnings).toBeUndefined();
	});

	it("minifies ASCII bytes with another encoding declared", async () => {
		const source = fixture(
			"xml",
			"xml-minify-leaves-a-document-in-another-encoding-as-written-2"
		);
		const result = await xmlMinify({ "a.svg": Buffer.from(source) });
		expect(result.code).toBe(source.replace("<!-- c -->", ""));
		expect(result.warnings).toBeUndefined();
	});

	it("leaves a document in another encoding as written", async () => {
		// Read as UTF-8, the escapes inside the comments would not be text.
		const source = fixture(
			"xml",
			"xml-minify-leaves-a-document-in-another-encoding-as-written"
		);
		const result = await xmlMinify({ "a.svg": source });
		expect(result.code).toBe(source);
		expect(result.warnings).toHaveLength(1);
		// One that holds only printable ASCII reads alike in either.
		const ascii = fixture(
			"xml",
			"xml-minify-leaves-a-document-in-another-encoding-as-written-2"
		);
		const minified = await xmlMinify({ "a.svg": ascii });
		expect(minified.code).toMatchSnapshot();
		expect(minified.warnings).toBeUndefined();
	});

	it("leaves character references in another encoding as written", async () => {
		// Printed as its character, `&#233;` would be written in UTF-8.
		const source = fixture(
			"xml",
			"xml-minify-leaves-a-document-in-another-encoding-as-written-3"
		);
		const result = await xmlMinify({ "a.svg": source });
		expect(result.code).toBe(source);
		expect(result.warnings).toHaveLength(1);
	});
});

describe("xmlMinify — what an inline HTML read sees", () => {
	/**
	 * @param {string} name the fixture's name past the shared prefix
	 * @returns {Promise<string>} the minified document
	 */
	const minify = async (name) =>
		(
			await xmlMinify({
				"a.svg": fixture(
					"xml",
					`xml-minify-what-an-inline-html-read-sees-${name}`
				)
			})
		).code;

	it("escapes the text an XHTML element holds rather than write CDATA", async () => {
		// Inlined as HTML, a CDATA section there is a comment ending at its first `>`.
		const code = await minify("escapes-text-an-xhtml-element-holds");
		expect(code).not.toContain("<![CDATA[");
		expect(code).toContain('content:"&lt;/style&gt;&lt;b data-x&gt;"');
	});

	it("closes an empty XHTML element with an end tag", async () => {
		// `<i/>` stays open to an HTML parser; an SVG element still self-closes.
		const code = await minify("closes-an-empty-xhtml-element-with-an-end-tag");
		expect(code).toContain('<i xmlns="http://www.w3.org/1999/xhtml"></i>');
		expect(code).toContain("<rect/>");
	});
});
