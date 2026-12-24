"use strict";

const { fixture } = require("../../helpers/fixture");

/** @import { VisitorMap } from "../../../lib/html/syntax-printer" */
/** @typedef {NonNullable<ReturnType<typeof import("../../../lib/html/syntax-parser").takeParsedTree>>} HtmlTree */
const {
	A,
	Namespace,
	NodeType,
	keepTemplateOpenersEscaped,
	parseHtml: parseHtmlRefs,
	readParsedTree,
	takeParsedTree
} = require("../../../lib/html/syntax-parser");
const syntax = require("../../../lib/html/syntax");
const { body } = require("../../helpers/materializeHtmlTree");

const { SourceProcessor, compressionPlugin } = syntax;

/**
 * @param {string} name a fixture's name past `source-processor-a-run-inside-a-run-`
 * @returns {string} its source
 */
const nestedPage = (name) =>
	fixture("html", `source-processor-a-run-inside-a-run-${name}`);

/**
 * @param {string} source a page
 * @param {{ fragmentContext?: string }=} options the walk's options
 * @param {((name: string, count: number) => void)=} entered called as an element is entered, with how many were so far
 * @returns {string[]} the names of the elements a walk enters
 */
const walkedNames = (source, options, entered) => {
	/** @type {string[]} */
	const names = [];
	new SourceProcessor()
		.use({
			[NodeType.Element]: (path) => {
				const name = path.name();
				names.push(name);
				if (entered !== undefined) entered(name, names.length);
			}
		})
		.process(source, options);
	return names;
};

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
 * @param {(() => void)[]} calls calls that must each be refused
 * @returns {string[]} what each one threw
 */
const refusals = (calls) =>
	calls.map((call) => {
		try {
			call();
		} catch (err) {
			return /** @type {Error} */ (err).message;
		}
		return "not refused";
	});

describe("HtmlSyntax — the facade", () => {
	it("names its two halves the way `javascript` does", () => {
		expect(typeof syntax.parser.grammar).toBe("function");
		expect(typeof syntax.printer.printer).toBe("function");
	});

	it("publishes only the documented HTML syntax exports", () => {
		expect(Object.keys(syntax).sort()).toEqual([
			"SourceProcessor",
			"compressionPlugin",
			"documentEncoding",
			"parser",
			"printer"
		]);
		expect(syntax.documentEncoding).toBeDefined();
		expect(syntax.documentEncoding).toBe(
			require("../../../lib/html/syntax-core").documentEncoding
		);
		expect(syntax.parser).toBe(require("../../../lib/html/syntax-parser"));
		expect(syntax.printer).toBe(require("../../../lib/html/syntax-printer"));
	});

	it("holds no printer until something prints", () => {
		const source = fixture(
			"html",
			"html-syntax-the-facade-holds-no-printer-until-something-prints"
		);
		const processor = new SourceProcessor();
		expect(processor.process(source)).toBeUndefined();
		expect(processor._printer).toBeUndefined();
		processor.use(compressionPlugin);
		expect(processor.process(source, { mode: "minify" }).code).toBe("<p>x");
		expect(typeof processor._printer).toBe("function");
	});

	it("exports namespace constants", () => {
		expect(Namespace).toMatchObject({ HTML: 0, MathML: 1, SVG: 2 });
	});
});

describe("parseHtml — SourceProcessor", () => {
	it("refuses to take or lend a tree while a parse reports its errors", () => {
		const source = fixture(
			"html",
			"parse-html-parse-error-forwards-the-option-to-the-tokenizer"
		);
		parseHtmlRefs(source);
		const tree = /** @type {HtmlTree} */ (takeParsedTree());
		/** @type {string[]} */
		const refused = [];
		parseHtmlRefs(source, 0, {
			parseError: () => {
				refused.push(
					...refusals([
						() => takeParsedTree(),
						() => parseHtmlRefs(source),
						() => new SourceProcessor().process(source),
						() => readParsedTree(tree)
					])
				);
			}
		});
		expect(refused.length).toBeGreaterThan(3);
		for (const message of refused) {
			expect(message).toMatch(/callback; call it once the parse returns$/);
		}
		expect(takeParsedTree()).not.toBeNull();
		tree.release();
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
});

describe("parseHtml — tree-construction edge cases (SoA columns)", () => {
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
});

describe("SourceProcessor — streamed walk offsets", () => {
	it("keeps ordinals stable across id reuse and the next print", () => {
		const input = nestedPage("streamed-outer");
		/** @type {number[]} */
		const ordinals = [];
		// The div is entered before the first flush and exits after it.
		// The following em can reuse its id but must have its own ordinal.
		const processor = new SourceProcessor().use({
			[NodeType.Element]: {
				enter: (path) => {
					if (path.name() === "div" || path.name() === "em") {
						ordinals.push(path.ordinal());
					}
				},
				exit: (path) => {
					if (path.name() === "div") ordinals.push(path.ordinal());
				}
			}
		});
		processor.process(input);
		const streamed = ordinals.splice(0);
		expect(streamed).toHaveLength(3);
		expect(streamed[1]).toBe(streamed[0]);
		expect(streamed[2]).toBeGreaterThan(streamed[0]);
		processor.process(input, { mode: "minify" });
		expect(ordinals).toEqual(streamed);
	});

	it.each(
		/** @type {[string, string, { fragmentContext?: string }, string[]][]} */ ([
			[
				"walk",
				"document-enter-inner",
				{},
				["html", "head", "body", "table", "tbody", "tr", "td"]
			],
			[
				"fragment walk in another content mode",
				"textarea-fragment-inner",
				{ fragmentContext: "textarea" },
				["html"]
			]
		])
	)(
		"runs a %s the document's enter starts before the outer tokenizer does",
		(_what, name, options, names) => {
			/** @type {string[]} */
			const outer = [];
			/** @type {string[]} */
			let inner = [];
			new SourceProcessor()
				.use(
					/** @type {VisitorMap} */ ({
						[NodeType.Document]: () => {
							inner = walkedNames(nestedPage(name), options);
						},
						[NodeType.Element]: (path) => {
							outer.push(`${path.name()}:${path.source()}`);
						}
					})
				)
				.process(nestedPage("document-enter-outer"));
			expect(inner).toEqual(names);
			expect(outer).toEqual(["html:", "head:", "body:", "p:<p>outer</p>"]);
		}
	);
});

describe("parseHtml — path accessor completeness", () => {
	it("clears the foster-region marks a print left on reused node slots", () => {
		const { FLAG_FOSTER_REGION } = require("../../../lib/html/syntax-parser");
		// A run no re-nesting reproduces prints from source, marking its holder.
		const source = fixture(
			"html",
			"parse-html-path-accessor-completeness-clears-the-foster-region-marks-a-print"
		);
		/** @type {number[]} */
		const marked = [];
		/** @param {number} n node */
		const walk = (n) => {
			if (A.flag(FLAG_FOSTER_REGION, n)) marked.push(n);
			for (const c of A.children(n)) walk(c);
		};
		walk(parseHtmlRefs(source));
		expect(marked).toEqual([]);
	});
});

describe("JAVASCRIPT_SCRIPT_TYPES", () => {
	const { JAVASCRIPT_SCRIPT_TYPES } = require("../../../lib/html/data");

	// Pinned against the spec list, not read from the table: a dropped entry
	// would otherwise just shrink what the table-driven cases check.
	// cspell:ignore jscript livescript
	it("should carry every JavaScript MIME essence the spec lists", () => {
		expect([...JAVASCRIPT_SCRIPT_TYPES].sort()).toEqual([
			"",
			"application/ecmascript",
			"application/javascript",
			"application/x-ecmascript",
			"application/x-javascript",
			"module",
			"text/ecmascript",
			"text/javascript",
			"text/javascript1.0",
			"text/javascript1.1",
			"text/javascript1.2",
			"text/javascript1.3",
			"text/javascript1.4",
			"text/javascript1.5",
			"text/jscript",
			"text/livescript",
			"text/x-ecmascript",
			"text/x-javascript"
		]);
	});
});

describe("parseHtml — arcs the conformance corpus leaves out", () => {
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
		expect(
			walkedNames(
				fixture(
					"html",
					"parse-html-arcs-the-conformance-corpus-leaves-out-re-sizes-the-attribute-columns-2"
				)
			)
		).toHaveLength(33003);
		const nodes = body(
			fixture(
				"html",
				"parse-html-arcs-the-conformance-corpus-leaves-out-re-sizes-the-attribute-columns"
			)
		);
		expect(nodes[0].attributes[0].value).toBe("c");
	});
});

describe("keepTemplateOpenersEscaped", () => {
	it.each([
		// each delimiter keeps the spelling it had in the source
		["<p>{{a}} {{b}}</p>", "&lt;p>{{a}} &#123;{b}}", "<p>{{a}} &#123;{b}}</p>"],
		[
			"<p>{{a}} {{b}}</p>",
			"&#123;{a}} &#123;{b}}",
			"<p>&#123;{a}} &#123;{b}}</p>"
		],
		["<p>{{a}}</p>", "&lt;p>{{a}}", "<p>{{a}}</p>"],
		// overlapping delimiters keep each reference where the source had it
		["${{", "&#36;{{", "&#36;{{"],
		["{{{", "{{&#123;", "{{&#123;"],
		// a pair spelling different delimiters is no pair, so every one is escaped
		["{{x}}", "<!--&#35;", "&#123;{x}}"],
		// one the written value adds out of order escapes every one
		["{{a}} {{b}} ${c}", "{{a}} &#123;{b}}", "&#123;{a}} &#123;{b}} &#36;{c}"]
	])("writes %j back from %j as %j", (text, source, expected) => {
		expect(keepTemplateOpenersEscaped(text, source, true)).toBe(expected);
	});
	it.each([
		// a comment dropped with its bare one leaves only the escaped one
		["{{b}}", "&lt;!--{{a}}--&gt;&#123;{b}}", "&#123;{b}}"],
		// with no escaped one in the source, nothing written is one
		["{{b}}", "&lt;!--{{a}}--&gt;{{b}} &amp;", "{{b}}"],
		["{{a}}", "{{a}}", "{{a}}"]
	])(
		"writes %j back from %j as %j when text may be dropped",
		(text, source, expected) => {
			expect(keepTemplateOpenersEscaped(text, source, true, true)).toBe(
				expected
			);
		}
	);
});
