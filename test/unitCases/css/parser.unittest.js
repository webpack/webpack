"use strict";

const { fixture } = require("../../helpers/fixture");

/** @import { CssProcessOptions } from "../../../lib/css/syntax-parser" */
/** @import { SourceMap } from "../../../lib/util/SourceProcessor" */

// Each fixture's tree and parse errors are in `invariants.unittest.js`'s
// snapshot; these hold the other entry points, accessors, skips and visitors.

const { SourceProcessor } = require("../../../lib/css/syntax");

/** @typedef {NonNullable<ReturnType<typeof import("../../../lib/css/syntax-parser").takeParsedTree>>} SyntaxTree */
const {
	A,
	Field,
	NodeType,
	normalizeUrl,
	parseABlocksContents,
	parseACommaSeparatedListOfComponentValues,
	parseAComponentValue,
	parseAListOfComponentValues,
	parseADeclaration,
	parseARule,
	parseAStylesheet,
	parseAStylesheetsContents,
	readParsedTree,
	takeParsedTree,
	Tokenizer
} = require("../../../lib/css/syntax-parser");

describe("CssSyntax — parser entry points", () => {
	it("takes the start offset and the options as optional", () => {
		expect(
			parseACommaSeparatedListOfComponentValues(
				fixture(
					"css",
					"css-syntax-parser-entry-points-takes-the-start-offset-and-the-options-as"
				)
			)
		).toHaveLength(2);
		expect(
			parseAStylesheetsContents(
				fixture(
					"css",
					"source-processor-merging-adjacent-style-drops-a-run-s-first-element-only-where-4"
				)
			)
		).toHaveLength(1);
		expect(
			parseABlocksContents(
				fixture(
					"css",
					"css-syntax-parser-entry-points-takes-the-start-offset-and-the-options-as-2"
				)
			).decls
		).toHaveLength(1);
		expect(
			parseARule(
				fixture(
					"css",
					"source-processor-merging-adjacent-style-drops-a-run-s-first-element-only-where-4"
				)
			)
		).toBeDefined();
		expect(
			parseAComponentValue(
				fixture("css", "css-syntax-parse-error-callback-reports-a")
			)
		).toBeDefined();
	});

	it("keeps a taken tree through later parses and runs until it is released", () => {
		const empty = fixture(
			"css",
			"source-processor-merging-adjacent-style-drops-a-run-s-first-element-only-where-4"
		);
		const declared = fixture(
			"css",
			"css-syntax-parser-entry-points-accepts-a-pre-built-token-stream-as-input"
		);
		const inFirst = parseAStylesheet(empty);
		const firstTree = /** @type {SyntaxTree} */ (takeParsedTree());
		expect(takeParsedTree()).toBeNull();
		const inSecond = parseAStylesheet(declared);
		const secondTree = /** @type {SyntaxTree} */ (takeParsedTree());
		readParsedTree(secondTree);
		// A run gives the lent tree back before it writes the shared one.
		expect(
			new SourceProcessor().process(declared, { mode: "minify" })
		).toMatchObject({ code: declared });
		expect(takeParsedTree()).toBeNull();
		expect(A.source(parseAStylesheet(declared))).toBe(declared);
		readParsedTree(firstTree);
		expect(A.fieldCount(Field.rules, inFirst)).toBe(1);
		expect(A.source(inFirst)).toBe(empty);
		readParsedTree(secondTree);
		expect(A.source(inSecond)).toBe(declared);
		firstTree.release();
		secondTree.release();
		secondTree.release();
		expect(() => readParsedTree(firstTree)).toThrow(/released tree/);
		expect(takeParsedTree()).toBeNull();
	});

	it("takes the last parse's tree, and lets a large one go once released", () => {
		const declared = fixture(
			"css",
			"css-syntax-parser-entry-points-accepts-a-pre-built-token-stream-as-input"
		);
		const large = declared.repeat(20000);
		const stylesheet = parseAStylesheet(large);
		const tree = /** @type {SyntaxTree} */ (takeParsedTree());
		const small = parseAStylesheet(declared);
		expect(A.source(small)).toBe(declared);
		readParsedTree(tree);
		expect(A.fieldCount(Field.rules, stylesheet)).toBe(20000);
		tree.release();
		expect(A.source(parseAStylesheet(declared))).toBe(declared);
		expect(takeParsedTree()).not.toBeNull();
	});

	it("refuses to take or lend a tree while a parse reports its errors", () => {
		const declared = fixture(
			"css",
			"css-syntax-parser-entry-points-accepts-a-pre-built-token-stream-as-input"
		);
		parseAStylesheet(declared);
		const tree = /** @type {SyntaxTree} */ (takeParsedTree());
		let refused = 0;
		parseAStylesheet(
			fixture("css", "css-syntax-parse-error-callback-reports-a-b-open"),
			0,
			{
				parseError: () => {
					for (const call of [
						() => takeParsedTree(),
						// A nested parse is allowed; the outer one still holds the tree.
						() => {
							parseAStylesheet(declared);
							takeParsedTree();
						},
						() => new SourceProcessor().process(declared),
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
			}
		);
		expect(refused).toBeGreaterThan(3);
		expect(takeParsedTree()).not.toBeNull();
		tree.release();
	});

	it("refuses to take or lend a tree during a run", () => {
		const declared = fixture(
			"css",
			"css-syntax-parser-entry-points-accepts-a-pre-built-token-stream-as-input"
		);
		parseAStylesheet(declared);
		const tree = /** @type {SyntaxTree} */ (takeParsedTree());
		let refused = 0;
		new SourceProcessor()
			.use({
				[NodeType.Declaration]: () => {
					for (const call of [
						() => takeParsedTree(),
						() => readParsedTree(tree)
					]) {
						try {
							call();
						} catch {
							refused++;
						}
					}
				}
			})
			.process(declared);
		expect(refused).toBe(2);
		tree.release();
	});

	it("accepts a pre-built Tokenizer as input", () => {
		const ss = parseAStylesheet(
			new Tokenizer(
				fixture(
					"css",
					"css-syntax-parser-entry-points-accepts-a-pre-built-token-stream-as-input"
				)
			)
		);
		expect(A.fieldCount(Field.rules, ss)).toBe(1);
	});

	it("keeps a string parse's tokens when its comment hook parses another string", () => {
		const css = fixture(
			"css",
			"css-syntax-minify-a-call-or-a-sub-rule-named-with-an-escape-fires-a-comment"
		);
		const values = parseAListOfComponentValues(css, 0, {
			comment: (input, start, end) => {
				parseAListOfComponentValues(css, end);
				return end;
			}
		});
		expect(values).toHaveLength(2);
	});

	it("returns refs valid until the next parse", () => {
		const first =
			/** @type {import("../../../lib/css/syntax-parser").Declaration} */ (
				parseADeclaration(
					fixture(
						"css",
						"css-syntax-parser-entry-points-parse-a-declaration-parses-name-value-and"
					)
				)
			);
		expect(A.name(first)).toBe("color");
		parseADeclaration(
			fixture(
				"css",
				"css-syntax-parser-entry-points-returns-refs-valid-until-the-next-parse"
			)
		);
		expect(A.name(first)).toBe("margin");
	});

	it("keeps no list of rules for each stylesheet it parsed", () => {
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
		expect(
			A.fieldCount(
				Field.rules,
				parseAStylesheet(
					fixture(
						"css",
						"css-syntax-parser-entry-points-keeps-no-list-of-rules-for-each-stylesheet-it-par-2"
					)
				)
			)
		).toBe(2);
		expect(
			parseAStylesheetsContents(
				fixture(
					"css",
					"css-syntax-parser-entry-points-keeps-no-list-of-rules-for-each-stylesheet-it-par-3"
				)
			)
		).toHaveLength(3);
	});

	it("reads a small input after a large one, and the large one again", () => {
		// 40000 rules are over 65536 nodes: more than is kept for a small input.
		const large = fixture(
			"css",
			"css-syntax-parser-entry-points-reads-a-small-input-after-a-large-one-and-the-lar"
		);
		const small = fixture(
			"css",
			"css-syntax-parser-entry-points-reads-a-small-input-after-a-large-one-and-the-lar-2"
		);
		/**
		 * @param {string} input a stylesheet
		 * @returns {string[]} how many rules it has, and its first and last
		 */
		const read = (input) => {
			const sheet = parseAStylesheet(input);
			const count = A.fieldCount(Field.rules, sheet);
			return [
				String(count),
				A.source(A.field(0, Field.rules, sheet)),
				A.source(A.field(count - 1, Field.rules, sheet))
			];
		};
		expect(read(large)).toEqual(["40000", "a{b:c}", "last{b:c}"]);
		expect(read(small)).toEqual(["2", "d{e:f}", "g{h:i}"]);
		expect(read(large)).toEqual(["40000", "a{b:c}", "last{b:c}"]);
		// A walk hands large columns back itself, so the next parse starts small.
		/** @type {string[]} */
		const seen = [];
		new SourceProcessor()
			.use({
				[NodeType.QualifiedRule]: (
					/** @type {import("../../../lib/css/syntax-parser").CssPath} */ path
				) => {
					seen.push(path.source(path.node));
				}
			})
			.process(small);
		expect(seen).toEqual(["d{e:f}", "g{h:i}"]);
		expect(read(small)).toEqual(["2", "d{e:f}", "g{h:i}"]);
	});
});

describe("CssSyntax — substitution span searches", () => {
	const { hasSubstitutionInSpan } = require("../../../lib/css/syntax-parser");

	it("handles overlapping and backward spans after a hit or end of input", () => {
		expect.assertions(7);
		const css = fixture(
			"css",
			"css-syntax-substitution-span-searches-handles-overlapping-and-backward-spans"
		);
		const first = css.indexOf("var");
		const second = css.indexOf("calc");
		const last = css.indexOf("c:0");
		const opening = css.indexOf("(");
		new SourceProcessor()
			.use({
				[NodeType.QualifiedRule]: () => {
					expect(hasSubstitutionInSpan(first, opening)).toBe(false);
					expect(hasSubstitutionInSpan(first, opening + 1)).toBe(true);
					expect(hasSubstitutionInSpan(opening, opening + 1)).toBe(false);
					expect(hasSubstitutionInSpan(second, last)).toBe(true);
					expect(hasSubstitutionInSpan(first, second)).toBe(true);
					expect(hasSubstitutionInSpan(last, css.length)).toBe(false);
					expect(hasSubstitutionInSpan(second, last)).toBe(true);
				}
			})
			.process(css);
	});

	it("resets search results between stylesheets, including escaped calls", () => {
		expect.assertions(5);
		for (const { css, expected } of [
			{
				css: fixture(
					"css",
					"css-syntax-minify-the-value-transforms-rejection-paths-a-named-color-the-14"
				),
				expected: false
			},
			{
				css: fixture(
					"css",
					"css-syntax-substitution-span-searches-resets-search-results-between-stylesheets"
				),
				expected: true
			},
			{
				css: fixture(
					"css",
					"css-syntax-minify-the-value-transforms-rejection-paths-a-named-color-the-14"
				),
				expected: false
			},
			{
				css: fixture(
					"css",
					"css-syntax-substitution-span-searches-resets-search-results-between-stylesheets-2"
				),
				expected: true
			},
			{
				css: fixture(
					"css",
					"css-syntax-substitution-span-searches-resets-search-results-between-stylesheets-3"
				),
				expected: true
			}
		]) {
			new SourceProcessor()
				.use({
					[NodeType.QualifiedRule]: () => {
						expect(hasSubstitutionInSpan(2, css.length - 1)).toBe(expected);
					}
				})
				.process(css);
		}
	});
});

describe("CssSyntax — SourceProcessor", () => {
	describe("replacing a node", () => {
		/**
		 * @param {string} css source
		 * @param {import("../../../lib/css/syntax-parser").CssVisitorMap} visitors visitors
		 * @param {"minify" | "beautify"} mode print mode
		 * @returns {string | undefined} the printed code
		 */
		const print = (css, visitors, mode = "minify") => {
			const result = new SourceProcessor().use(visitors).process(css, { mode });
			return result && result.code;
		};

		it("walks and prints every replacement once its node ids outgrow the marks", () => {
			for (const css of [
				fixture(
					"css",
					"css-syntax-source-processor-replacing-a-node-walks-and-prints-every-replacement"
				),
				fixture(
					"css",
					"css-syntax-source-processor-replacing-a-node-walks-and-prints-every-replacement-2"
				)
			]) {
				for (let times = 1; times <= 40; times++) {
					let visits = 0;
					const code = print(css, {
						[NodeType.Hash]: (path) => {
							if (++visits <= times) path.replaceWith("#ff0000");
						}
					});
					// Each replacement is visited once more, so one visit past `times`.
					expect(visits).toBe(times + 1);
					expect(code).toBe(
						css.includes(" red") ? "a{color:red red}" : "a{color:red}"
					);
				}
			}
		});
	});

	it("use() chains and accumulates visitors per type", () => {
		let a = 0;
		let b = 0;
		const sp = new SourceProcessor()
			.use({ [NodeType.Declaration]: () => a++ })
			.use({ [NodeType.Declaration]: () => b++ });
		expect(sp).toBeInstanceOf(SourceProcessor);
		sp.process(
			fixture(
				"css",
				"css-syntax-source-processor-use-chains-and-accumulates-visitors-per-type"
			)
		);
		expect([a, b]).toEqual([1, 1]);
	});
});

describe("CssSyntax — the facade", () => {
	const syntax = require("../../../lib/css/syntax");

	it("names its two halves the way `javascript` does", () => {
		expect(typeof syntax.parser.grammar).toBe("function");
		expect(typeof syntax.printer.printer).toBe("function");
	});

	it("publishes only the two halves and the processor", () => {
		expect(Object.keys(syntax).sort()).toEqual([
			"SourceProcessor",
			"parser",
			"printer"
		]);
		expect(syntax.parser).toBe(require("../../../lib/css/syntax-parser"));
		expect(syntax.printer).toBe(require("../../../lib/css/syntax-printer"));
	});

	it("holds no printer until something prints", () => {
		const processor = new SourceProcessor();
		processor.process(
			fixture(
				"css",
				"css-syntax-minify-the-value-transforms-rejection-paths-a-named-color-the-14"
			)
		);
		expect(processor._printer).toBeUndefined();
		expect(
			processor.process(
				fixture(
					"css",
					"css-syntax-minify-the-value-transforms-rejection-paths-a-named-color-the-14"
				),
				{ mode: "minify" }
			).code
		).toMatchSnapshot();
		expect(typeof processor._printer).toBe("function");
	});
});

describe("CssSyntax — nesting and error recovery", () => {
	it("fails on a nesting deeper than the stack as a parse error", () => {
		const deep = fixture(
			"css",
			"css-syntax-nesting-and-error-recovery-fails-on-a-nesting-deeper-than-the-stack-2"
		);
		expect(() => new SourceProcessor().process(deep)).toThrow(
			/^Not enough stack space to parse input \(1:\d+\)$/
		);
		expect(() =>
			new SourceProcessor().process(deep, { mode: "minify" })
		).toThrow(SyntaxError);
		// The parse after it starts clean.
		expect(
			new SourceProcessor().process(
				fixture(
					"css",
					"css-syntax-nesting-and-error-recovery-fails-on-a-nesting-deeper-than-the-stack"
				),
				{ mode: "minify" }
			)
		).toMatchObject({
			code: fixture(
				"css",
				"css-syntax-nesting-and-error-recovery-rethrows-what-else-fails-a-parse-as-it-is"
			)
		});
	});

	it("rethrows what else fails a parse as it is", () => {
		const unreadable = 42;
		expect(() =>
			new SourceProcessor().process(
				fixture(
					"css",
					"css-syntax-nesting-and-error-recovery-rethrows-what-else-fails-a-parse-as-it-is"
				),
				{
					mode: "minify",
					// @ts-expect-error a number on purpose, which the print fails to read
					unusedSymbols: unreadable
				}
			)
		).toThrow(TypeError);
	});
});

describe("CssSyntax — normalizeUrl", () => {
	it("should return a plain url unchanged", () => {
		const s = "./images/photo.png";
		expect(normalizeUrl(s, false)).toBe(s);
	});

	it("should keep data: URIs verbatim (case-insensitive) without decoding", () => {
		expect(normalizeUrl("data:image/png;base64,AA%2F", false)).toBe(
			"data:image/png;base64,AA%2F"
		);
		expect(normalizeUrl("DATA:text/plain,x%41", false)).toBe(
			"DATA:text/plain,x%41"
		);
	});

	it("should trim whitespace, strip escaped newlines and decode escapes", () => {
		expect(normalizeUrl("  img.png\t ", true)).toBe("img.png");
		expect(normalizeUrl("im\\\ng.png", true)).toBe("img.png");
		expect(normalizeUrl("./im\\61 ges/a.png", false)).toBe("./images/a.png");
	});

	it("should decode percent-encoding outside data: URIs", () => {
		expect(normalizeUrl("./%2E/img.png", false)).toBe("././img.png");
	});

	it("should escape a decoded %21 as part of the file name, not a loader separator", () => {
		expect(normalizeUrl("./a%21b.png", false)).toBe("./a\0!b.png");
		expect(normalizeUrl("!./loader.js!./a%21b.png", false)).toBe(
			"!./loader.js!./a\0!b.png"
		);
		expect(normalizeUrl("https://example.com/a%21b.png", false)).toBe(
			"https://example.com/a!b.png"
		);
		expect(normalizeUrl("https://example.com/a!b%21c.png", false)).toBe(
			"https://example.com/a!b!c.png"
		);
	});
});

describe("CssSyntax — the node helpers the parser exposes", () => {
	const {
		closeAtEof,
		hasSubstitutionInSpan,
		rulesOf
	} = require("../../../lib/css/syntax-parser");

	it("reads no rules on a node whose id a rule used before", () => {
		parseAStylesheet(
			fixture("css", "css-syntax-node-helpers-a-rule-holding-a-rule")
		);
		const values = /** @type {number[]} */ (
			parseAListOfComponentValues(
				fixture("css", "css-syntax-node-helpers-identifiers-on-recycled-ids")
			)
		);
		expect(values.map((node) => rulesOf(node))).toEqual(values.map(() => null));
	});

	it("keeps a parse's errors to its own input when a callback closes other text", () => {
		const css = fixture("css", "css-syntax-node-helpers-a-string-left-open");
		const other = fixture("css", "css-syntax-node-helpers-a-comment-left-open");
		/** @type {string[]} */
		const inputs = [];
		parseAStylesheet(css, 0, {
			parseError: (input) => {
				inputs.push(input);
				expect(closeAtEof(other)).toBe(`${other}*/`);
			}
		});
		expect(inputs.length).toBeGreaterThan(0);
		expect(new Set(inputs)).toEqual(new Set([css]));
	});

	it("answers a span of a tree read again from that tree's own source", () => {
		const substitution = fixture(
			"css",
			"css-syntax-node-helpers-a-substitution"
		);
		const plain = fixture("css", "css-syntax-node-helpers-a-plain-call");
		parseAListOfComponentValues(substitution);
		const tree = /** @type {SyntaxTree} */ (takeParsedTree());
		parseAListOfComponentValues(plain);
		expect(hasSubstitutionInSpan(0, plain.length)).toBe(false);
		readParsedTree(tree);
		expect(hasSubstitutionInSpan(0, substitution.length)).toBe(true);
		tree.release();
	});
});
