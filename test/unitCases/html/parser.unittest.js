"use strict";

const { fixture } = require("../../helpers/fixture");

// cspell:ignore apos scrip fffd
// cspell:ignore selectedcontent mtext mglyph colgroups viewbox definitionurl
// cspell:ignore Silmaril basefont bgsound framesets isindex
// cspell:ignore malignmark menuitem noembed noframes optgroup reparent spacer

/** @import { HtmlAttribute } from "../../../lib/html/syntax-parser" */
/** @typedef {NonNullable<ReturnType<typeof import("../../../lib/html/syntax-parser").takeParsedTree>>} HtmlTree */
/** @import { MatComment, MatDoctype, MatDocument, MatElement, MatFragment, MatNode, MatProcessingInstruction, MatText } from "../../helpers/materializeHtmlTree" */

const {
	A,
	Namespace,
	NodeType,
	parseHtml: parseHtmlRefs
} = require("../../../lib/html/syntax-parser");
const { body, parseHtml } = require("../../helpers/materializeHtmlTree");
/**
 * @param {string} src source
 * @param {string} tagName tag name
 * @returns {MatElement} first matching element anywhere
 */
const find = (src, tagName) => {
	/** @type {MatElement | undefined} */
	let found;
	/** @param {MatNode} node node to search */
	const walk = (node) => {
		if (found || node.type !== NodeType.Element) return;
		if (node.tagName === tagName) {
			found = node;
			return;
		}
		for (const c of node.children) walk(c);
	};
	for (const c of parseHtml(src).children) walk(c);
	return /** @type {MatElement} */ (found);
};

describe("HtmlSyntax — the facade", () => {
	const syntax = require("../../../lib/html/syntax");

	it("names its two halves the way `javascript` does", () => {
		expect(typeof syntax.parser.grammar).toBe("function");
		expect(typeof syntax.printer.printer).toBe("function");
	});

	it("publishes only the two halves, the processor and the compression plugin", () => {
		expect(Object.keys(syntax).sort()).toEqual([
			"SourceProcessor",
			"compressionPlugin",
			"parser",
			"printer"
		]);
		expect(syntax.parser).toBe(require("../../../lib/html/syntax-parser"));
		expect(syntax.printer).toBe(require("../../../lib/html/syntax-printer"));
	});

	it("holds no printer until something prints", () => {
		const processor = new syntax.SourceProcessor();
		processor.process(
			fixture(
				"html",
				"html-syntax-the-facade-holds-no-printer-until-something-prints"
			)
		);
		expect(processor._printer).toBeUndefined();
		expect(
			processor.process(
				fixture(
					"html",
					"html-syntax-the-facade-holds-no-printer-until-something-prints"
				),
				{ mode: "minify" }
			).code
		).toMatchSnapshot();
		expect(typeof processor._printer).toBe("function");
	});
});

describe("parseHtml", () => {
	it("should export namespace constants", () => {
		expect(Namespace.HTML).toBe(0);
		expect(Namespace.MathML).toBe(1);
		expect(Namespace.SVG).toBe(2);
	});
});

describe("parseHtml — SourceProcessor", () => {
	const { SourceProcessor } = require("../../../lib/html/syntax");
	const { NodeType } = require("../../../lib/html/syntax-parser");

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
		const {
			readParsedTree,
			takeParsedTree
		} = require("../../../lib/html/syntax-parser");
		const anchorSource = fixture(
			"html",
			"tokenize-coverage-state-machine-branches-after-attr-value-quoted-on-close-tag"
		);
		const iframeSource = fixture(
			"html",
			"source-processor-an-empty-value-is-the-bare-name-prints-any-empty-value-as-the-2"
		);
		/**
		 * @param {number} node a node
		 * @returns {string[]} the names of its elements, in document order
		 */
		const names = (node) =>
			A.children(node).flatMap((child) =>
				A.type(child) === NodeType.Element
					? [A.name(child), ...names(child)]
					: names(child)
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
		expect(names(parseHtmlRefs(anchorSource))).toContain("a");
		readParsedTree(firstTree);
		expect(names(anchorDocument)).toContain("a");
		readParsedTree(secondTree);
		expect(names(iframeDocument)).toContain("iframe");
		firstTree.release();
		// The spare slot is taken, yet the second release still drops its text.
		secondTree.release();
		expect(secondTree._strings.every((text) => text === "")).toBe(true);
		secondTree.release();
		expect(() => readParsedTree(firstTree)).toThrow(/released tree/);
		expect(takeParsedTree()).toBeNull();
		parseHtmlRefs(iframeSource);
		const last = /** @type {HtmlTree} */ (takeParsedTree());
		let refused = 0;
		new SourceProcessor()
			.use({
				[NodeType.Element]: () => {
					for (const call of [
						() => takeParsedTree(),
						() => readParsedTree(last)
					]) {
						try {
							call();
						} catch {
							refused++;
						}
					}
				}
			})
			.process(anchorSource);
		expect(refused).toBeGreaterThan(1);
		last.release();
	});

	it("refuses to take or lend a tree while a parse reports its errors", () => {
		const {
			readParsedTree,
			takeParsedTree
		} = require("../../../lib/html/syntax-parser");
		const source = fixture(
			"html",
			"parse-html-parse-error-forwards-the-option-to-the-tokenizer"
		);
		parseHtmlRefs(source);
		const tree = /** @type {HtmlTree} */ (takeParsedTree());
		let refused = 0;
		parseHtmlRefs(source, 0, {
			parseError: () => {
				for (const call of [
					() => takeParsedTree(),
					() => parseHtmlRefs(source),
					() => new SourceProcessor().process(source),
					() => readParsedTree(tree)
				]) {
					try {
						call();
					} catch (err) {
						expect(/** @type {Error} */ (err).message).toMatch(
							/callback; call it once the parse returns$/
						);
						refused++;
					}
				}
			}
		});
		expect(refused).toBeGreaterThan(3);
		expect(takeParsedTree()).not.toBeNull();
		tree.release();
	});

	it("drops the last token's text once its tree is released", () => {
		const { takeParsedTree } = require("../../../lib/html/syntax-parser");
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
		const { takeParsedTree } = require("../../../lib/html/syntax-parser");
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
	const {
		SourceProcessor,
		compressionPlugin
	} = require("../../../lib/html/syntax");

	it("keeps ordinals stable across id reuse and the next print", () => {
		const input = fixture(
			"html",
			"source-processor-a-run-inside-a-run-streamed-outer"
		);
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
		const inner = [];
		/** @type {string[]} */
		const innermost = [];
		/**
		 * @param {string[]} names where the element names go
		 * @param {(() => void)=} nested what to run on the first `li`
		 * @returns {import("../../../lib/html/syntax-printer").VisitorMap} visitors
		 */
		const collect = (names, nested) => ({
			[NodeType.Element]: (path) => {
				names.push(path.name());
				if (nested !== undefined && path.name() === "li" && names.length === 5)
					nested();
			}
		});
		new SourceProcessor()
			.use(
				/** @type {import("../../../lib/html/syntax-printer").VisitorMap} */ ({
					[NodeType.Element]: {
						enter: (path) => {
							outer.push(path.name());
							if (path.name() !== "span") return;
							new SourceProcessor()
								.use(
									collect(inner, () => {
										new SourceProcessor()
											.use(collect(innermost))
											.process(
												fixture(
													"html",
													"source-processor-streamed-walk-offsets-refuses-a-nested-parse-rather-than-taking"
												)
											);
									})
								)
								.process(
									fixture(
										"html",
										"source-processor-a-run-inside-a-run-inner-list"
									)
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
			.process(
				fixture("html", "source-processor-a-run-inside-a-run-outer-walk")
			);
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

	it("runs a walk the document's enter starts before the outer tokenizer does", () => {
		/** @type {string[]} */
		const outer = [];
		/** @type {string[]} */
		const inner = [];
		new SourceProcessor()
			.use(
				/** @type {import("../../../lib/html/syntax-printer").VisitorMap} */ ({
					[NodeType.Document]: () => {
						new SourceProcessor()
							.use(
								/** @type {import("../../../lib/html/syntax-printer").VisitorMap} */ ({
									[NodeType.Element]: (path) => {
										inner.push(path.name());
									}
								})
							)
							.process(
								fixture(
									"html",
									"source-processor-a-run-inside-a-run-document-enter-inner"
								)
							);
					},
					[NodeType.Element]: (path) => {
						outer.push(`${path.name()}:${path.source()}`);
					}
				})
			)
			.process(
				fixture(
					"html",
					"source-processor-a-run-inside-a-run-document-enter-outer"
				)
			);
		expect(inner).toEqual([
			"html",
			"head",
			"body",
			"table",
			"tbody",
			"tr",
			"td"
		]);
		expect(outer).toEqual(["html:", "head:", "body:", "p:<p>outer</p>"]);
	});

	it("tokenizes the outer document with its own context after the document's enter nests a fragment run", () => {
		/** @type {string[]} */
		const outer = [];
		/** @type {string[]} */
		const inner = [];
		new SourceProcessor()
			.use(
				/** @type {import("../../../lib/html/syntax-printer").VisitorMap} */ ({
					[NodeType.Document]: () => {
						new SourceProcessor()
							.use(
								/** @type {import("../../../lib/html/syntax-printer").VisitorMap} */ ({
									[NodeType.Element]: (path) => {
										inner.push(path.name());
									}
								})
							)
							.process(
								fixture(
									"html",
									"source-processor-a-run-inside-a-run-textarea-fragment-inner"
								),
								{
									fragmentContext: "textarea"
								}
							);
					},
					[NodeType.Element]: (path) => {
						outer.push(path.name());
					}
				})
			)
			.process(
				fixture(
					"html",
					"source-processor-a-run-inside-a-run-document-enter-outer"
				)
			);
		expect(inner).toEqual(["html"]);
		expect(outer).toEqual(["html", "head", "body", "p"]);
	});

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
					/** @type {import("../../../lib/html/syntax-printer").VisitorMap} */ ({
						[NodeType.Element]: {
							exit: (path) => {
								if (path.name() !== "p") {
									seen.push(`${path.name()}:${path.end() - path.start()}`);
									return;
								}
								if (path.source() !== "<p>a</p>") seen.push(path.source());
								if (++paragraphs !== 25000 || !nest) return;
								new SourceProcessor()
									.use(
										/** @type {import("../../../lib/html/syntax-printer").VisitorMap} */ ({
											[NodeType.Element]: (nested) => {
												inner.push(nested.name());
											}
										})
									)
									.process(
										fixture(
											"html",
											"source-processor-a-run-inside-a-run-streamed-inner"
										)
									);
								inner.push(
									new SourceProcessor()
										.use(compressionPlugin)
										.process(
											fixture(
												"html",
												"source-processor-a-run-inside-a-run-streamed-minify"
											),
											{
												mode: "minify",
												collapseWhitespace: true
											}
										).code
								);
							}
						}
					})
				)
				.process(
					fixture("html", "source-processor-a-run-inside-a-run-streamed-outer")
				);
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
					/** @type {import("../../../lib/html/syntax-printer").VisitorMap} */ ({
						[NodeType.Element]: {
							enter: (path) => {
								seen.push(path.name());
								if (!attempt || path.name() !== "p") return;
								try {
									parseHtmlRefs(
										fixture(
											"html",
											"source-processor-a-run-inside-a-run-direct-parse-inner"
										)
									);
								} catch (err) {
									errors.push(/** @type {Error} */ (err).message);
								}
							},
							exit: (path) => {
								seen.push(`/${path.source()}`);
							}
						}
					})
				)
				.process(
					fixture(
						"html",
						"source-processor-a-run-inside-a-run-direct-parse-outer"
					)
				);
			return { seen, errors };
		};
		const alone = run(false);
		const tried = run(true);
		expect(tried.errors).toEqual([
			"html syntax: parseHtml was called during an HTML process run; nest the work with a SourceProcessor process instead"
		]);
		expect(tried.seen).toEqual(alone.seen);
		// Outside a run it parses as ever.
		const document = parseHtmlRefs(
			fixture("html", "source-processor-a-run-inside-a-run-direct-parse-inner")
		);
		expect(A.name(A.child(0, A.child(1, A.child(0, document))))).toBe("i");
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

// Insertion-mode arcs the optional html5lib submodule covers only when present;
// each case is the smallest corpus input reaching an arc nothing else here does.

/** @type {[string, string, (string | undefined)][]} */

describe("parseHtml — arcs the conformance corpus leaves out", () => {
	it("clears the whole name memo once a document filled every slot", () => {
		// 512 unknown names, one per memo slot (`z` repeated 1…512 times).
		expect(
			find(
				fixture(
					"html",
					"parse-html-arcs-the-conformance-corpus-leaves-out-clears-the-whole-name-memo-3"
				),
				"z".repeat(512)
			).tagName
		).toBe("z".repeat(512));
		// the next parse reads every name afresh
		expect(
			body(
				fixture(
					"html",
					"parse-html-arcs-the-conformance-corpus-leaves-out-clears-the-whole-name-memo"
				)
			).map((n) => n.tagName)
		).toEqual(["zz"]);
		expect(
			find(
				fixture(
					"html",
					"parse-html-arcs-the-conformance-corpus-leaves-out-clears-the-whole-name-memo-2"
				),
				"zzz"
			).children[0]
		).toEqual(expect.objectContaining({ tagName: "zzz" }));
	});

	it("re-sizes the attribute columns a walk released from the next estimate", () => {
		const { SourceProcessor } = require("../../../lib/html/syntax");
		// Past the shrink threshold, the walk's release drops the columns, so the
		// next parse pre-sizes them from its own (small) estimate.
		let elements = 0;
		new SourceProcessor()
			.use({ [NodeType.Element]: () => elements++ })
			.process(
				fixture(
					"html",
					"parse-html-arcs-the-conformance-corpus-leaves-out-re-sizes-the-attribute-columns-2"
				)
			);
		expect(elements).toBe(33003);
		const nodes = body(
			fixture(
				"html",
				"parse-html-arcs-the-conformance-corpus-leaves-out-re-sizes-the-attribute-columns"
			)
		);
		expect(nodes[0].attributes[0].value).toBe("c");
	});
});

describe("parseHtml — work bounded by the nesting depth", () => {
	// Each of these once took time quadratic in the depth, over ten seconds;
	// the fixed parse takes milliseconds, and a loaded CI runner more.
	const SECONDS = 3;
	const DEPTH = 80000;
	const name =
		"parse-html-block-start-tags-check-for-an-open-p-in-linear-time-at-any-depth";

	/**
	 * @param {string} dir the fixture directory
	 * @returns {number} how long parsing its page nested `DEPTH` deep took, in seconds
	 */
	const timed = (dir) => {
		/** @type {{ source: (n?: number) => string }} */
		const { source } = require(`../../fixtures/html/${dir}/fixture.js`);
		const page = source(DEPTH);
		const start = process.hrtime.bigint();
		parseHtmlRefs(page, 0);
		return Number(process.hrtime.bigint() - start) / 1e9;
	};

	it("checks for an open `p` at each nested block start tag in linear time", () => {
		expect(timed(name)).toBeLessThan(SECONDS);
	});

	it("checks for a `p` out of button scope at each nested block start tag in linear time", () => {
		expect(timed(`${name}-2`)).toBeLessThan(SECONDS);
	});
});

describe("keepTemplateOpenersEscaped", () => {
	const {
		keepTemplateOpenersEscaped
	} = require("../../../lib/html/syntax-parser");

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

describe("parseSrc", () => {
	const { parseSrc } = require("../../../lib/html/syntax-parser");

	it("strips a tab or newline and trims C0 controls", () => {
		expect(parseSrc("\u0001a\t.p\nng\u001F")).toEqual([["a.png", 1, 8]]);
	});
});
