"use strict";

const { execFileSync } = require("child_process");
const { parseAStylesheet } = require("../../lib/css/syntax-parser");
const { SourceProcessor } = require("../../lib/html/syntax");
const {
	A,
	Field,
	NodeType,
	decodeXmlEntities,
	parseHtml: parseHtmlRefs,
	takeParsedTree
} = require("../../lib/html/syntax-parser");
const { fixture } = require("../helpers/fixture");
const { body } = require("../helpers/materializeHtmlTree");

/** @typedef {NonNullable<ReturnType<typeof takeParsedTree>>} HtmlTree */

/**
 * Runs a script in a fresh process, so `require.cache` holds only what it loads.
 * @param {string} script the script, which writes JSON
 * @returns {{ code: string, css: boolean, html?: boolean, picked?: number }[]} what it wrote
 */
const statesOf = (script) =>
	JSON.parse(
		execFileSync(process.execPath, ["-e", script], { encoding: "utf8" })
	);

describe("what a renderer loads", () => {
	it("loads neither parser until a body needs one", () => {
		const script = `
			const loaded = (file) => require.cache[file] !== undefined;
			const cssParser = ${JSON.stringify(
				require.resolve("../../lib/css/syntax-parser")
			)};
			const htmlParser = ${JSON.stringify(
				require.resolve("../../lib/html/syntax-parser")
			)};
			const { builtinEmbeddedRenderer } = require(${JSON.stringify(
				require.resolve("../../lib/html/builtinEmbeddedRenderer")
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
				require.resolve("../../lib/css/syntax-parser")
			)};
			const webpack = require(${JSON.stringify(require.resolve("../../lib/index"))});
			(async () => {
				const states = [];
				const state = ({ code }) =>
					states.push({ code, css: require.cache[cssParser] !== undefined });
				state(await webpack.html.xmlMinify({ "a.svg": ${JSON.stringify(
					fixture(
						"xml",
						"builtin-embedded-renderer-what-it-loads-keeps-the-css-parser-out-of-an-html-or"
					)
				)} }, undefined, { css: {} }));
				state(await webpack.html.htmlMinify({ "a.html": ${JSON.stringify(
					fixture(
						"html",
						"builtin-embedded-renderer-what-it-loads-keeps-the-css-parser-out-of-an-html-or-2"
					)
				)} }, undefined, { css: {} }));
				state(await webpack.html.htmlMinify({ "a.html": ${JSON.stringify(
					fixture(
						"html",
						"builtin-embedded-renderer-what-it-loads-keeps-the-css-parser-out-of-an-html-or-3"
					)
				)} }, undefined, { css: { shortenColors: false } }));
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

describe("what a syntax keeps in memory", () => {
	it("css keeps no list of rules for each stylesheet it parsed", () => {
		const { gc } = global;
		// `yarn test:base` exposes it; without it nothing can be counted.
		if (gc === undefined) return;
		const sheet = fixture(
			"css",
			"css-syntax-parser-entry-points-keeps-no-list-of-rules-for-each-stylesheet-it-par"
		);
		const settle = () => {
			gc();
			gc();
			return process.memoryUsage().heapUsed;
		};
		for (let i = 0; i < 5; i++) parseAStylesheet(sheet);
		const before = settle();
		for (let i = 0; i < 20; i++) parseAStylesheet(sheet);
		// A list of 30000 rules kept by each of 20 parses is over 4 MB.
		expect(settle() - before).toBeLessThan(1 << 20);
	});

	it("drops the last token's text once its tree is released", () => {
		parseHtmlRefs(
			fixture(
				"html",
				"html-minify-assets-webpack-only-passes-through-drops-the-comments-some-names-as"
			)
		);
		const tree = /** @type {HtmlTree} */ (takeParsedTree());
		const parser = /** @type {NonNullable<HtmlTree["_parser"]>} */ (
			tree._parser
		);
		expect(parser._tok.data).not.toBe("");
		tree.release();
		expect(parser._tok.data).toBe("");
	});

	it("drops an XML document's entity text once its tree is released", () => {
		parseHtmlRefs(
			fixture("xml", "invariants-extra-internal-subset-and-entities"),
			0,
			{ xml: true }
		);
		const tree = /** @type {HtmlTree} */ (takeParsedTree());
		const parser = /** @type {NonNullable<HtmlTree["_parser"]>} */ (
			tree._parser
		);
		expect(parser._xmlEntities).not.toBeNull();
		tree.release();
		expect(parser._xmlEntities).toBeNull();
	});

	it("releases the input when a handler throws", () => {
		const { S } = require("../../lib/html/syntax-core");
		expect(() =>
			parseHtmlRefs(
				fixture(
					"html",
					"a-tag-whose-name-a-nul-interrupts-ends-at-the-the-tag-name-state-reads"
				),
				0,
				{
					parseError() {
						throw new Error("stop");
					}
				}
			)
		).toThrow("stop");
		expect(S._source).toBe("");
	});

	// Run in a heap far smaller than a copy of every subtree would take, which a
	// per-element read of the composed children's first character used to make.
	it.each([
		["<pre>", ""],
		["<svg> under a renderer", "-2"]
	])("prints %s nested 20000 deep in a small heap", (_, suffix) => {
		const script = `
			const { SourceProcessor } = require(${JSON.stringify(
				require.resolve("../../lib/html/syntax")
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

/**
 * @param {number} node a node
 * @returns {string[]} the names of its elements, in document order
 */
const namesIn = (node) =>
	A.children(node).flatMap((child) =>
		A.type(child) === NodeType.Element
			? [A.name(child), ...namesIn(child)]
			: namesIn(child)
	);

/**
 * @param {import("../../lib/html/syntax-parser").HtmlElement} element element
 * @param {string} name attribute name
 * @returns {string} the attribute's value as the tree hands it out
 */
const attributeValue = (element, name) =>
	A.value(A.fieldNamed(Field.attributes, name, element));

// Documents past the size an invariant is held to: what they grow is the test.
describe("a document that outgrows its columns", () => {
	it("re-shrinks the columns after a pathologically large document", () => {
		// > 64 Ki nodes and attributes grow the columns past the shrink
		// threshold; the release after the parse re-shrinks them and the next
		// parse must work from the re-grown baseline
		const nodes = body(
			fixture(
				"html",
				"parse-html-tree-construction-edge-cases-so-a-columns-re-shrinks-the-columns-after"
			)
		);
		expect(nodes).toHaveLength(70000);
		expect(nodes[69999].attributes[0].value).toBe("69999");
		const small = body(
			fixture(
				"html",
				"parse-html-tree-construction-edge-cases-so-a-columns-re-shrinks-the-columns"
			)
		);
		expect(small).toHaveLength(1);
		expect(small[0].attributes[0].value).toBe("c");
	});

	it("clears the whole name memo once a document filled every slot", () => {
		const name = (/** @type {string} */ suffix) =>
			`parse-html-arcs-the-conformance-corpus-leaves-out-clears-the-whole-name-memo${suffix}`;
		// 512 unknown names, one per memo slot (`z` repeated 1…512 times).
		expect(namesIn(parseHtmlRefs(fixture("html", name("-3"))))).toContain(
			"z".repeat(512)
		);
		// the next parse reads every name afresh
		expect(namesIn(parseHtmlRefs(fixture("html", name(""))))).toContain("zz");
	});

	it("re-sizes the attribute columns a walk released from the next estimate", () => {
		// Past the shrink threshold, the walk's release drops the columns, so the
		// next parse pre-sizes them from its own (small) estimate.
		let walked = 0;
		new SourceProcessor()
			.use({
				[NodeType.Element]: () => {
					walked++;
				}
			})
			.process(
				fixture(
					"html",
					"parse-html-arcs-the-conformance-corpus-leaves-out-re-sizes-the-attribute-columns-2"
				)
			);
		expect(walked).toBe(33003);
		const nodes = body(
			fixture(
				"html",
				"parse-html-arcs-the-conformance-corpus-leaves-out-re-sizes-the-attribute-columns"
			)
		);
		expect(nodes[0].attributes[0].value).toBe("c");
	});

	it("decodes an XML attribute only once per parse", () => {
		const value = "x".repeat(400000);
		const source = fixture(
			"xml",
			"xml-syntax-parsing-should-decode-an-xml-attribute-only-once-per-parse-2"
		);
		const document = parseHtmlRefs(source, 0, { xml: true });
		const attribute = A.fieldNamed(
			Field.attributes,
			"value",
			A.child(1, document)
		);
		for (let i = 0; i < 4; i++) expect(A.value(attribute) === value).toBe(true);
		const next = parseHtmlRefs(
			fixture(
				"xml",
				"xml-syntax-parsing-should-decode-an-xml-attribute-only-once-per-parse"
			),
			0,
			{ xml: true }
		);
		expect(
			A.value(A.fieldNamed(Field.attributes, "value", A.child(0, next)))
		).toBe("next");
	});

	it("ends the name of an entity reference in every code unit alike", () => {
		// What the name of a reference cannot hold: a delimiter, or what `\s` matches.
		const ends = /[\s&;#<>"'=/%]/;
		// What a declaration cannot name an entity with, so nothing resolves it.
		const undeclared = /[\0\t\n\r "'/<=>?[\]]/;
		parseHtmlRefs(
			fixture(
				"xml",
				"xml-syntax-parsing-should-end-the-name-of-an-entity-reference-in-every-code-unit"
			),
			0,
			{ xml: true }
		);
		/** @type {number[]} */
		const unexpected = [];
		const references = fixture(
			"xml",
			"xml-syntax-parsing-should-end-the-name-of-an-entity-reference-in-every-code-unit-references"
		);
		for (let unit = 0; unit < 0x10000; unit++) {
			const character = String.fromCharCode(unit);
			const reference = references.slice(unit * 5, unit * 5 + 5);
			const resolves = !undeclared.test(character) && !ends.test(character);
			if (decodeXmlEntities(reference) !== (resolves ? "1" : reference)) {
				unexpected.push(unit);
			}
		}
		expect(unexpected).toEqual([]);
	});

	it("keeps every attribute of an XML document its columns grow for", () => {
		/**
		 * @param {string} source an XML document
		 * @returns {string[]} every attribute under its root as `name=value`, the root's own first
		 */
		const attributesOf = (source) => {
			// A parser of its own: the columns start empty, so each document grows them.
			/** @type {typeof import("../../lib/html/syntax-parser") | undefined} */
			let fresh;
			jest.isolateModules(() => {
				fresh = require("../../lib/html/syntax-parser");
			});
			const parser =
				/** @type {typeof import("../../lib/html/syntax-parser")} */ (fresh);
			const path = parser.A;
			const root = path.child(0, parser.parseHtml(source, 0, { xml: true }));
			/** @type {string[]} */
			const seen = [];
			const elements = [root, ...path.children(root)];
			for (const element of elements) {
				if (path.type(element) !== parser.NodeType.Element) continue;
				const count = path.fieldCount(parser.Field.attributes, element);
				for (let i = 0; i < count; i++) {
					const attribute = path.field(i, parser.Field.attributes, element);
					seen.push(`${path.name(attribute)}=${path.value(attribute)}`);
				}
			}
			return seen;
		};
		/** @type {string[]} */
		let expected = [];
		// A few past the first capacity: doubling it holds what is predicted.
		for (let i = 0; i < 3000; i++) expected.push(`b=${i}`, `c=${i}x`);
		expect(
			attributesOf(
				fixture(
					"xml",
					"xml-syntax-parsing-should-keep-every-attribute-of-an-xml-document-its-columns-gr-2"
				)
			)
		).toEqual(expected);
		// Three times it, spread evenly: the capacity is read off the ones seen so far.
		for (let i = 3000; i < 6000; i++) expected.push(`b=${i}`, `c=${i}x`);
		expect(
			attributesOf(
				fixture(
					"xml",
					"xml-syntax-parsing-should-keep-every-attribute-of-an-xml-document-its-columns-gr-3"
				)
			)
		).toEqual(expected);
		// All in the first tag, before any token ended: nothing to read a capacity off.
		expected = [];
		for (let i = 0; i < 4200; i++) expected.push(`a${i}=${i}`);
		expect(
			attributesOf(
				fixture(
					"xml",
					"xml-syntax-parsing-should-keep-every-attribute-of-an-xml-document-its-columns-gr-4"
				)
			)
		).toEqual(expected);
		// A dense start before a long text: what it predicts is trusted fourfold only.
		expected = [];
		for (let i = 0; i < 700; i++) {
			expected.push("b=", `c=${i}`, "d=", "e=", "f=", `g=${i}`);
		}
		expected.push("y=1");
		expect(
			attributesOf(
				fixture(
					"xml",
					"xml-syntax-parsing-should-keep-every-attribute-of-an-xml-document-its-columns-gr-5"
				)
			)
		).toEqual(expected);
		// Just under the capacity a release keeps: the headroom stops there.
		expected = [];
		for (let i = 0; i < 31000; i++) expected.push("b=1", "c=2");
		expect(
			attributesOf(
				fixture(
					"xml",
					"xml-syntax-parsing-should-keep-every-attribute-of-an-xml-document-its-columns-gr"
				)
			)
		).toEqual(expected);
	});

	it("spends the expansion budget on XML attributes in document order", () => {
		const value = "x".repeat(400000);
		const document = parseHtmlRefs(
			fixture(
				"xml",
				"xml-syntax-parsing-should-spend-the-expansion-budget-on-xml-attributes-in-document"
			),
			0,
			{ xml: true }
		);
		const root = A.child(1, document);
		// Read last to first: the third reference is the one past the budget.
		expect(attributeValue(A.child(2, root), "v")).toBe("&e;");
		expect(attributeValue(A.child(2, root), "p")).toBe("3");
		expect(attributeValue(A.child(1, root), "v") === value).toBe(true);
		expect(attributeValue(A.child(1, root), "p")).toBe("2");
		expect(attributeValue(A.child(0, root), "v") === value).toBe(true);
	});
});
