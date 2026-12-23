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

	it("applies JavaScript options to SVG scripts independently of CSS", async () => {
		const input = { "a.svg": fixture("xml", "minimize-javascript-options") };
		const { code, errors } = await xmlMinify(input, undefined, {
			javascript: { compress: { drop_console: true }, mangle: false },
			css: { convertLengthUnits: true }
		});
		expect(errors).toBeUndefined();
		expect(code).toContain("window.result=3");
		expect(code).toContain("export const answer=7");
		expect(code).not.toContain("console.log(message)");
		expect(code).toContain("console.log( 123 )");
		expect(code).toContain("console.log( 456 )");
		expect(code).toContain("width:1pc");
	});

	it("only minifies scripts the caller declines", async () => {
		const input = { "a.svg": fixture("xml", "minimize-javascript-options") };
		const { code } = await xmlMinify(input, undefined, {
			javascript: { compress: { drop_console: true }, mangle: false },
			renderEmbeddedSource: (source, info) =>
				info.as === "script" ? source : undefined
		});
		expect(code).toContain("console.log(message)");
		expect(code).toContain("export const answer=7");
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
		new webpack.html.syntax.SourceProcessor().process(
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

	it("keeps the original bytes if minifying a script introduces non-ASCII text", async () => {
		const bytes = Buffer.from(fixture("xml", "xml-minify-ascii-script"));
		const result = await xmlMinify({ "a.svg": bytes }, undefined, {
			javascript: { format: { ascii_only: false } }
		});
		expect(result.code).toBe(bytes);
		expect(result.warnings).toHaveLength(1);
	});

	it("keeps renderer diagnostics when an ASCII document cannot use the output", async () => {
		const source = fixture("xml", "xml-minify-ascii-script");
		const result = await xmlMinify({ "a.svg": source }, undefined, {
			javascript: { format: { ascii_only: false } },
			renderEmbeddedSource: async () => ({ warnings: ["declined"] })
		});
		expect(result.code).toBe(source);
		expect(result.warnings).toEqual([
			"declined",
			expect.stringContaining("ASCII")
		]);
	});

	it("offers a script that spells webpack's HTML placeholder", async () => {
		const source = fixture("xml", "minimize-script-placeholder");
		const result = await xmlMinify({ "a.svg": source }, undefined, {
			renderEmbeddedSource: () => "answered"
		});
		expect(result.code).toContain("answered");
		expect(result.code).not.toContain("__WEBPACK_HTML_INLINE__");
	});

	it("takes the answer of a renderer that reports no errors", async () => {
		const source = fixture("xml", "minimize-javascript-options");
		/**
		 * @param {Error[]} errors what the renderer reports
		 * @returns {ReturnType<typeof xmlMinify>} the result
		 */
		const minify = (errors) =>
			xmlMinify({ "a.svg": source }, undefined, {
				renderEmbeddedSource: () => ({ code: "answered", errors })
			});
		const answered = await minify([]);
		expect(answered.code).toContain("answered");
		expect(answered.errors).toBeUndefined();
		const failed = await minify([new Error("failed")]);
		expect(failed.code).not.toContain("answered");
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
});
