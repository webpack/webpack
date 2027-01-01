"use strict";

const webpack = require("../..");
const css = require("../../lib/css/syntax");
const html = require("../../lib/html/syntax");
const { fixture } = require("../helpers/fixture");

/**
 * What minimizer-webpack-plugin reads off a minifier to dispatch on.
 * @typedef {object} Minifier
 * @property {() => string[]} getTypes the types it minifies
 * @property {() => string[]=} getEmbeddedTypes the types it hands on
 * @property {() => string=} getBannerPosition where a banner goes
 * @property {(name: string) => boolean} filter whether it takes a file
 * @property {() => boolean=} supportsWorker whether it runs in a process
 * @property {() => boolean} supportsWorkerThreads whether it runs in a thread
 * @property {((workers: number) => number)=} getMinPoolInputSize how many bytes pay for a pool
 * @property {() => boolean=} supportsBinary whether it reads bytes
 */

/**
 * @typedef {object} Contract
 * @property {Minifier} minify the minifier webpack exposes
 * @property {string} file the module it comes from
 * @property {string} type the type it minifies
 * @property {string=} embeds a type it hands on
 * @property {string=} banner where its banner goes
 * @property {boolean=} worker what `supportsWorker` answers
 * @property {boolean} threads what `supportsWorkerThreads` answers
 * @property {number[]=} pool what `getMinPoolInputSize` answers for 3, 4 and 5 workers, in MiB
 * @property {boolean=} binary what `supportsBinary` answers
 * @property {string[]} takes files it minifies
 * @property {string[]} leaves files it leaves alone
 */

/** @type {[string, Contract][]} */
const CONTRACTS = [
	[
		"cssMinify",
		{
			minify: webpack.css.cssMinify,
			file: "../../lib/css/css-minify",
			type: "css",
			embeds: "css",
			// Last, so a `@charset` the print opens with stays the file's first bytes.
			banner: "end",
			threads: true,
			pool: [12, 12, 1],
			takes: ["a.css"],
			leaves: ["a.html"]
		}
	],
	[
		"htmlMinify",
		{
			minify: webpack.html.htmlMinify,
			file: "../../lib/html/html-minify",
			type: "html",
			embeds: "css",
			banner: "end",
			threads: true,
			pool: [Infinity, Infinity, Infinity],
			takes: ["a.html"],
			leaves: ["a.css"]
		}
	],
	[
		"xmlMinify",
		{
			minify: webpack.html.xmlMinify,
			file: "../../lib/html/xml-minify",
			type: "xml",
			embeds: "javascript",
			worker: false,
			threads: false,
			binary: true,
			takes: ["image.svg", "feed.XML?v=1", "image.svg#abc123"],
			leaves: ["image.svg.map", "image.svg.gz", "page.html"]
		}
	],
	[
		"jsMinify",
		{
			minify: require("../../lib/javascript/js-minify"),
			file: "../../lib/javascript/js-minify",
			type: "javascript",
			threads: true,
			pool: [16, 1, 1],
			takes: ["app.js", "app.mjs?v=1", "app.cjs"],
			leaves: ["styles.css"]
		}
	],
	[
		"jsonMinify",
		{
			minify: require("../../lib/json/json-minify"),
			file: "../../lib/json/json-minify",
			type: "json",
			threads: true,
			pool: [Infinity, Infinity, Infinity],
			takes: [
				"data.json",
				"data.JSON?v=1",
				"data.json#abc123",
				"site.webmanifest",
				"a1b2.webmanifest?v=1"
			],
			leaves: ["data.json.map", "data.js", "data.jsonc"]
		}
	]
];

describe("the minimizer contract", () => {
	it.each(CONTRACTS)("%s answers what it is dispatched on", (_, contract) => {
		const { minify } = contract;

		expect(minify).toBe(require(contract.file));
		expect(minify.getTypes()).toEqual([contract.type]);
		expect(minify.supportsWorkerThreads()).toBe(contract.threads);
		expect(minify.supportsWorker && minify.supportsWorker()).toBe(
			contract.worker
		);
		const { getMinPoolInputSize } = minify;
		expect(
			getMinPoolInputSize &&
				[3, 4, 5].map((workers) => getMinPoolInputSize(workers) / 1024 ** 2)
		).toEqual(contract.pool);
		expect(minify.supportsBinary && minify.supportsBinary()).toBe(
			contract.binary
		);
		expect(minify.getBannerPosition && minify.getBannerPosition()).toBe(
			contract.banner
		);
		if (contract.embeds !== undefined) {
			expect(minify.getEmbeddedTypes && minify.getEmbeddedTypes()).toContain(
				contract.embeds
			);
		}
		expect(contract.takes.filter((name) => !minify.filter(name))).toEqual([]);
		expect(contract.leaves.filter((name) => minify.filter(name))).toEqual([]);
	});
});

/** @typedef {typeof import("../../lib/css/syntax") | typeof import("../../lib/html/syntax") | typeof import("../../lib/javascript/syntax") | typeof import("../../lib/markdown/syntax")} SyntaxFacade */
/** @typedef {typeof import("../../lib/css/syntax-parser") | typeof import("../../lib/html/syntax-parser") | typeof import("../../lib/javascript/syntax-parser") | typeof import("../../lib/markdown/syntax-parser")} SyntaxParser */
/** @typedef {typeof import("../../lib/css/syntax-printer") | typeof import("../../lib/html/syntax-printer") | typeof import("../../lib/javascript/syntax-printer") | typeof import("../../lib/markdown/syntax-printer")} SyntaxPrinter */

/** @type {[string, () => SyntaxFacade, SyntaxParser, SyntaxPrinter, string[]][]} */
const FACADES = [
	[
		"css",
		() => css,
		require("../../lib/css/syntax-parser"),
		require("../../lib/css/syntax-printer"),
		[]
	],
	[
		"html",
		() => html,
		require("../../lib/html/syntax-parser"),
		require("../../lib/html/syntax-printer"),
		["compressionPlugin", "documentEncoding"]
	],
	[
		"javascript",
		() => require("../../lib/javascript/syntax"),
		require("../../lib/javascript/syntax-parser"),
		require("../../lib/javascript/syntax-printer"),
		[
			"compressionPlugin",
			"jsxPlugin",
			"manglePlugin",
			"scopes",
			"toEstreeObject"
		]
	],
	[
		"markdown",
		() => require("../../lib/markdown/syntax"),
		require("../../lib/markdown/syntax-parser"),
		require("../../lib/markdown/syntax-printer"),
		["htmlPlugin", "sanitizePlugin"]
	]
];

describe("the syntax facades", () => {
	it.each(FACADES)(
		"%s publishes its two halves, the processor and its extras",
		(_, load, parser, printer, extras) => {
			const syntax = load();

			expect(Object.keys(syntax).sort()).toEqual(
				["SourceProcessor", "parser", "printer", ...extras].sort()
			);
			expect(syntax.parser).toBe(parser);
			expect(syntax.printer).toBe(printer);
			expect(Object.values(syntax)).not.toContain(undefined);
		}
	);

	it("css and html hold no printer until something prints", () => {
		const cssProcessor = new css.SourceProcessor();
		const htmlProcessor = new html.SourceProcessor();
		const sheet = fixture(
			"css",
			"css-syntax-minify-the-value-transforms-rejection-paths-a-named-color-the-14"
		);
		const page = fixture(
			"html",
			"html-syntax-the-facade-holds-no-printer-until-something-prints"
		);

		cssProcessor.process(sheet);
		htmlProcessor.process(page);
		expect(cssProcessor._printer).toBeUndefined();
		expect(htmlProcessor._printer).toBeUndefined();
		cssProcessor.process(sheet, { mode: "minify" });
		htmlProcessor.process(page, { mode: "minify" });
		expect(typeof cssProcessor._printer).toBe("function");
		expect(typeof htmlProcessor._printer).toBe("function");
	});

	it("html numbers its namespaces as the tree columns hold them", () => {
		expect(html.parser.Namespace).toMatchObject({ HTML: 0, MathML: 1, SVG: 2 });
	});
});

describe("what a syntax keeps to itself", () => {
	it("css refuses an edit outside a walk", () => {
		// The CSS path is held to the members every editing path shares.
		/** @type {import("../../lib/util/SourceProcessor").NodePathEdits<number, string | number>} */
		const editing = css.parser.A;

		expect(() => editing.remove(1)).toThrow(
			"css syntax: path.remove() edits only"
		);
	});

	it("css names where a nesting outran the stack", () => {
		const deep = fixture(
			"css",
			"css-syntax-nesting-and-error-recovery-fails-on-a-nesting-deeper-than-the-stack-2"
		);

		expect(() => new css.SourceProcessor().process(deep)).toThrow(
			/^Not enough stack space to parse input \(1:\d+\)$/
		);
	});

	it("css names a custom media query whose nesting outran the stack", () => {
		const deep = fixture(
			"css",
			"css-syntax-minify-custom-media-nested-deeper-than-the-stack"
		);
		const processor = new css.SourceProcessor();
		/** @type {{ mode: "minify", transforms: { customMedia: boolean } }} */
		const options = { mode: "minify", transforms: { customMedia: true } };

		expect(() => processor.process(deep, options)).toThrow(
			/^Not enough stack space to parse input \(1:\d+\)$/
		);
		// The run that failed leaves nothing behind for the next one.
		const next = fixture(
			"css",
			"css-syntax-minify-custom-selector-writes-the-last-rule-stating-a-name"
		);
		expect(processor.process(next, options).code).toBe(
			new css.SourceProcessor().process(next, options).code
		);
	});
});

describe("what a minifier hands on", () => {
	it("writes the extracted comments' banner as an HTML comment, at the end", () => {
		expect(webpack.html.htmlMinify.formatBanner("see a.LICENSE.txt")).toBe(
			"<!-- see a.LICENSE.txt -->"
		);
		// A filename spelling `-->` or `--!>` must not end the comment early.
		expect(
			webpack.html.htmlMinify.formatBanner("see p-->x--!>y--->z.LICENSE.txt")
		).toBe("<!-- see p- ->x- -!>y-- ->z.LICENSE.txt -->");
		expect(webpack.html.htmlMinify.getBannerPosition()).toBe("end");
	});

	it("takes an SVG data URL, and leaves an inline element to its own printer", () => {
		const render = webpack.html.builtinEmbeddedRenderer({ svg: true });
		const svg = fixture(
			"xml",
			"svg-data-urls-should-minify-one-with-the-xml-minifier-quoting-with-on-a-tie"
		);
		const offer = { type: "svg", hostType: "css" };
		const minified = render(svg, offer);

		expect(typeof minified).toBe("string");
		expect(render(svg, { ...offer, as: "foreign-element" })).toBeUndefined();
		/** @type {(string | undefined)[]} */
		const answers = [];
		// Its XML parse starts while the page's own HTML parse is running.
		new html.SourceProcessor().process(
			fixture(
				"html",
				"builtin-embedded-renderer-what-it-loads-keeps-the-css-parser-out-of-an-html-or-3"
			),
			{
				mode: "minify",
				renderEmbeddedSource: () => {
					answers.push(render(svg, offer));
					return undefined;
				}
			}
		);
		expect(answers).toEqual([minified]);
	});
});
