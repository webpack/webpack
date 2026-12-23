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
	it("use() chains and accumulates visitors per type", () => {
		let a = 0;
		let b = 0;
		const sp = new SourceProcessor()
			.use({ [NodeType.Element]: () => a++ })
			.use({ [NodeType.Element]: () => b++ });
		expect(sp).toBeInstanceOf(SourceProcessor);
		sp.process(
			fixture(
				"html",
				"parse-html-source-processor-visits-the-document-root-with-a-null-parent"
			)
		);
		expect(a).toBe(b);
		expect(a).toBeGreaterThan(0);
	});

	it("keeps a taken tree through later parses and runs until it is released", () => {
		const anchorSource = fixture(
			"html",
			"tokenize-coverage-state-machine-branches-after-attr-value-quoted-on-close-tag"
		);
		const iframeSource = fixture(
			"html",
			"source-processor-an-empty-value-is-the-bare-name-prints-any-empty-value-as-the-2"
		);
		const anchorDocument = parseHtmlRefs(anchorSource);
		const firstTree = /** @type {HtmlTree} */ (takeParsedTree());
		expect(takeParsedTree()).toBeNull();
		const iframeDocument = parseHtmlRefs(iframeSource);
		const secondTree = /** @type {HtmlTree} */ (takeParsedTree());
		readParsedTree(secondTree);
		// A run gives the lent tree back before it writes the shared one.
		new SourceProcessor().process(iframeSource);
		expect(takeParsedTree()).toBeNull();
		expect(namesIn(parseHtmlRefs(anchorSource))).toContain("a");
		readParsedTree(firstTree);
		expect(namesIn(anchorDocument)).toContain("a");
		readParsedTree(secondTree);
		expect(namesIn(iframeDocument)).toContain("iframe");
		firstTree.release();
		// The spare slot is taken, yet the second release still drops its text.
		secondTree.release();
		expect(secondTree._strings.every((text) => text === "")).toBe(true);
		secondTree.release();
		expect(() => readParsedTree(firstTree)).toThrow(/released tree/);
		expect(takeParsedTree()).toBeNull();
		parseHtmlRefs(iframeSource);
		const last = /** @type {HtmlTree} */ (takeParsedTree());
		/** @type {string[]} */
		const refused = [];
		walkedNames(anchorSource, undefined, () => {
			refused.push(
				...refusals([() => takeParsedTree(), () => readParsedTree(last)])
			);
		});
		expect(refused.length).toBeGreaterThan(1);
		expect(refused).not.toContain("not refused");
		last.release();
	});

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

	it("runs a walk a visitor starts on a tree of its own, and the outer walk goes on", () => {
		/** @type {string[]} */
		const outer = [];
		/** @type {string[]} */
		let inner = [];
		/** @type {string[]} */
		let innermost = [];
		new SourceProcessor()
			.use(
				/** @type {VisitorMap} */ ({
					[NodeType.Element]: {
						enter: (path) => {
							outer.push(path.name());
							if (path.name() !== "span") return;
							inner = walkedNames(
								nestedPage("inner-list"),
								undefined,
								(name, count) => {
									if (count !== 5) return;
									innermost = walkedNames(
										fixture(
											"html",
											"source-processor-streamed-walk-offsets-refuses-a-nested-parse-rather-than-taking"
										)
									);
								}
							);
							// The outer tree is the one read again once the nested walk is done.
							outer.push(
								`${path.source()} in ${A.name(
									/** @type {number} */ (path.parent)
								)}`
							);
						},
						exit: (path) => {
							if (path.name() === "em") outer.push(`/${path.source()}`);
						}
					}
				})
			)
			.process(nestedPage("outer-walk"));
		expect(innermost).toEqual(["html", "head", "body", "b"]);
		expect(inner).toEqual(["html", "head", "body", "ul", "li", "li"]);
		expect(outer).toEqual([
			"html",
			"head",
			"body",
			"div",
			"span",
			"<span>x</span> in div",
			"em",
			"/<em>y</em>",
			"p"
		]);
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

	it("runs a walk and a print a streamed walk's visitor starts mid-parse", () => {
		const count = 30000;
		/**
		 * @param {boolean} nest whether the 25000th `p` starts runs of its own
		 * @returns {{ seen: string[], inner: string[] }} what the outer and nested runs saw
		 */
		const run = (nest) => {
			/** @type {string[]} */
			const seen = [];
			/** @type {string[]} */
			const inner = [];
			let paragraphs = 0;
			new SourceProcessor()
				.use(
					/** @type {VisitorMap} */ ({
						[NodeType.Element]: {
							exit: (path) => {
								if (path.name() !== "p") {
									seen.push(`${path.name()}:${path.end() - path.start()}`);
									return;
								}
								if (path.source() !== "<p>a</p>") seen.push(path.source());
								if (++paragraphs !== 25000 || !nest) return;
								inner.push(
									...walkedNames(nestedPage("streamed-inner")),
									new SourceProcessor()
										.use(compressionPlugin)
										.process(nestedPage("streamed-minify"), {
											mode: "minify",
											collapseWhitespace: true
										}).code
								);
							}
						}
					})
				)
				.process(nestedPage("streamed-outer"));
			seen.push(String(paragraphs));
			return { seen, inner };
		};
		const alone = run(false);
		const nested = run(true);
		expect(nested.inner).toEqual([
			"html",
			"head",
			"body",
			"ul",
			"li",
			"<p> y "
		]);
		expect(nested.seen).toEqual(alone.seen);
		expect(alone.seen).toEqual([
			"head:0",
			"div:" + (count * 8 + 11),
			"em:12",
			"body:0",
			"html:0",
			String(count)
		]);
	});

	it("refuses a parseHtml a visitor calls during a run, and the run goes on", () => {
		const inner = nestedPage("direct-parse-inner");
		/**
		 * @param {boolean} attempt whether the `p` visitor calls `parseHtml`
		 * @returns {{ seen: string[], errors: string[] }} what the walk saw and threw
		 */
		const run = (attempt) => {
			/** @type {string[]} */
			const seen = [];
			/** @type {string[]} */
			const errors = [];
			new SourceProcessor()
				.use(
					/** @type {VisitorMap} */ ({
						[NodeType.Element]: {
							enter: (path) => {
								seen.push(path.name());
								if (!attempt || path.name() !== "p") return;
								errors.push(...refusals([() => parseHtmlRefs(inner)]));
							},
							exit: (path) => {
								seen.push(`/${path.source()}`);
							}
						}
					})
				)
				.process(nestedPage("direct-parse-outer"));
			return { seen, errors };
		};
		const alone = run(false);
		const tried = run(true);
		expect(tried.errors).toEqual([
			"html syntax: parseHtml was called during an HTML process run; nest the work with a SourceProcessor process instead"
		]);
		expect(tried.seen).toEqual(alone.seen);
		// Outside a run it parses as ever.
		expect(namesIn(parseHtmlRefs(inner))).toContain("i");
	});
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
