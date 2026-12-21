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
		const { SourceProcessor, compressionPlugin } = webpack.html.syntax;
		const { code } = new SourceProcessor()
			.use(compressionPlugin)
			.process(fixture("xml", "xml-printer-offers-scripts-and-handlers"), {
				xml: true,
				mode: "minify",
				collapseWhitespace: true,
				renderEmbeddedSource: (body, info) => {
					offered.push(`${info.as} ${body.trim()}`);
					// Longer than the source, so a handler stays as written.
					return body.trim() === "x" ? "x;" : "JS";
				}
			});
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
		const { SourceProcessor } = webpack.html.syntax;
		/** @type {string[]} */
		const offered = [];
		new SourceProcessor().process(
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

describe("SourceProcessor — SVG minification", () => {
	const { compressionPlugin } = webpack.html.syntax;
	/** A processor that compresses what it minifies, as `xmlMinify` does. */
	class SourceProcessor extends webpack.html.syntax.SourceProcessor {
		constructor() {
			super();
			this.use(compressionPlugin);
		}
	}
	const { builtinEmbeddedRenderer } = webpack.html;

	const svg = "http://www.w3.org/2000/svg";

	const compact = {
		xml: true,
		mode: /** @type {const} */ ("minify"),
		shortenSvgNumbers: true,
		shortenSvgColors: true,
		shortenSvgPathData: true,
		removeEmptyElements: true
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
				new SourceProcessor().process(source, {
					...options,
					renderEmbeddedSource: builtinEmbeddedRenderer()
				}).code
			).toBe(source);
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
		expect(new SourceProcessor().process(source, options).code).toBe(expected);
		expect(
			(
				await new SourceProcessor().processAsync(source, {
					...options,
					renderEmbeddedSource: async (source, info) => render(source, info)
				})
			).code
		).toBe(expected);
	});

	it("should decline missing, failing and malformed color renderer answers", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-decline-missing-failing-and-malformed"
		);
		const processor = new SourceProcessor();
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
				processor.process(source, { ...compact, renderEmbeddedSource }).code
			).toBe(source);
		}
		expect(
			processor.process(source, {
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
		const once = new SourceProcessor().process(source, options).code;
		expect(once).toContain('fill="&c;"');
		expect(once).toContain("stroke='red'");
		expect(
			(
				await new SourceProcessor().processAsync(source, {
					...options,
					renderEmbeddedSource: async (source, info) => render(source, info)
				})
			).code
		).toBe(once);
	});

	it("should lowercase opaque hex SVG colors at equal length", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-lowercase-hex-svg-colors"
		);
		const once = new SourceProcessor().process(source, {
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
			const once = new SourceProcessor().process(
				fixture(
					"xml",
					"source-processor-svg-minification-should-keep-svg-style-end-tags-inside-an-html"
				),
				options
			).code;
			expect(once).toContain(css);
			expect((once.match(/<\/style>/g) || []).length).toBe(1);
			expect(new SourceProcessor().process(once, options).code).toBe(once);
		}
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
		const processor = new SourceProcessor();
		const once = processor.process(source, options).code;
		expect(once).toBe(
			`<svg xmlns="${svg}"><symbol id="a"/><symbol id="z"/></svg>`
		);
		expect(processor.process(once, options).code).toBe(once);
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
		const processor = new SourceProcessor();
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
				processor.process(fixture("xml", name), {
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
		const once = processor.process(removed, {
			...options,
			removeSvgMetadata: true
		}).code;
		expect(once).toBe(`<svg xmlns="${svg}"><path d="M10 20V30"/></svg>`);
		expect(processor.process(once, options).code).toBe(once);
	});

	it("should preserve DTD constraints and reset every optimization after unread DTDs", () => {
		const body = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-dtd-constraints-and-reset-every-2"
		);
		const dtd =
			'<!DOCTYPE svg [<!ATTLIST svg fill CDATA #FIXED "#ff0000"><!ATTLIST path d CDATA #IMPLIED transform CDATA #IMPLIED><!ATTLIST g id CDATA "kept">]>';
		const processor = new SourceProcessor();
		const options = {
			...compact,
			renderEmbeddedSource: builtinEmbeddedRenderer()
		};
		expect(
			processor.process(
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
			expect(processor.process(fixture("xml", name), options).code).toBe(
				fixture("xml", name)
			);
		expect(processor.process(body, options).code).toBe(
			`<svg xmlns="${svg}" fill="red"><path d="M0 0" transform="scale(1)"/></svg>`
		);
	});

	it("should leave foreign XML, HTML and beautified attributes unchanged", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-leave-foreign-xml-html-and-beautified"
		);
		const options = {
			...compact,
			renderEmbeddedSource: builtinEmbeddedRenderer()
		};
		expect(new SourceProcessor().process(source, options).code).toBe(source);
		const svgSource = fixture(
			"xml",
			"source-processor-svg-minification-should-leave-foreign-xml-html-and-beautified-2"
		);
		expect(
			new SourceProcessor().process(svgSource, { ...options, mode: "beautify" })
				.code
		).toBe(svgSource);
		// Inline in HTML the same switches reach SVG's own geometry.
		expect(
			new SourceProcessor().process(svgSource, { ...options, xml: false }).code
		).toContain('d="M0 0"');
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
		const expected = new SourceProcessor().process(source, options).code;
		expect(expected).toMatchSnapshot();
		expect(
			(
				await new SourceProcessor().processAsync(source, {
					...options,
					renderEmbeddedSource: async (css, offer) => render(css, offer)
				})
			).code
		).toBe(expected);
		expect(
			new SourceProcessor().process(source, { ...options, xml: false }).code
		).toContain("width=1>");
	});

	it("should preserve QName-like data in non-CSS style bodies", () => {
		const source = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-qualified-name-like-data-in-non-css-style"
		);
		expect(
			new SourceProcessor().process(source, {
				xml: true,
				mode: "minify",
				removeUnusedSvgNamespaces: true,
				renderEmbeddedSource: () => ""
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
		const once = new SourceProcessor().process(source, {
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
			new SourceProcessor().process(linked, {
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
		expect(new SourceProcessor().process(source, options).code).toBe(
			`<svg xmlns="${svg}" xmlns:p="urn:p"><text>a</text><style type="text/less">a{}</style><style type=" TEXT/CSS ">a{fill:red}</style><style type=""/><p:style>c{}</p:style><style id="s">d{fill:red}</style></svg>`
		);
		// Text outside the root is not well-formed and not printed.
		expect(
			new SourceProcessor().process(
				fixture(
					"xml",
					"source-processor-svg-minification-should-render-only-an-svg-stylesheet-typed-as-2"
				),
				options
			).code
		).toBe(`<svg xmlns="${svg}"/>`);
	});
});

describe("xmlMinify — SVG switches", () => {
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
});
