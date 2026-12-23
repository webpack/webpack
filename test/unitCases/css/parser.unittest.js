"use strict";

const { fixture } = require("../../helpers/fixture");

// Each fixture's tree and parse errors are in `invariants.unittest.js`'s
// snapshot; these hold the other entry points, accessors, skips and visitors.

const { SourceProcessor } = require("../../../lib/css/syntax");

/** @typedef {NonNullable<ReturnType<typeof import("../../../lib/css/syntax-parser").takeParsedTree>>} SyntaxTree */
const {
	A,
	Field,
	NodeType,
	escapeIdentifier,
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

const DECLARED = fixture(
	"css",
	"css-syntax-parser-entry-points-accepts-a-pre-built-token-stream-as-input"
);
const EMPTY = fixture(
	"css",
	"source-processor-merging-adjacent-style-drops-a-run-s-first-element-only-where-4"
);
const COLOR = fixture(
	"css",
	"css-syntax-minify-the-value-transforms-rejection-paths-a-named-color-the-14"
);
const RULE = fixture(
	"css",
	"css-syntax-nesting-and-error-recovery-rethrows-what-else-fails-a-parse-as-it-is"
);

describe("CssSyntax — parser entry points", () => {
	it.each([
		["parseAStylesheet", parseAStylesheet],
		["parseAStylesheetsContents", parseAStylesheetsContents],
		["parseABlocksContents", parseABlocksContents],
		["parseARule", parseARule],
		["parseADeclaration", parseADeclaration],
		["parseAComponentValue", parseAComponentValue],
		["parseAListOfComponentValues", parseAListOfComponentValues],
		[
			"parseACommaSeparatedListOfComponentValues",
			parseACommaSeparatedListOfComponentValues
		]
	])(
		"%s takes the start offset and the options as optional",
		(_name, parse) => {
			/**
			 * @param {ReturnType<typeof parse>} result what an entry returned
			 * @returns {string} it, as ids a second parse hands out again
			 */
			const ids = (result) => JSON.stringify(result);
			expect(ids(parse(DECLARED))).toBe(ids(parse(DECLARED, 0, {})));
		}
	);

	it("keeps a taken tree through later parses and runs until it is released", () => {
		const inFirst = parseAStylesheet(EMPTY);
		const firstTree = /** @type {SyntaxTree} */ (takeParsedTree());
		expect(takeParsedTree()).toBeNull();
		const inSecond = parseAStylesheet(DECLARED);
		const secondTree = /** @type {SyntaxTree} */ (takeParsedTree());
		readParsedTree(secondTree);
		// A run gives the lent tree back before it writes the shared one.
		expect(
			new SourceProcessor().process(DECLARED, { mode: "minify" })
		).toMatchObject({ code: DECLARED });
		expect(takeParsedTree()).toBeNull();
		expect(A.source(parseAStylesheet(DECLARED))).toBe(DECLARED);
		readParsedTree(firstTree);
		expect(A.fieldCount(Field.rules, inFirst)).toBe(1);
		expect(A.source(inFirst)).toBe(EMPTY);
		readParsedTree(secondTree);
		expect(A.source(inSecond)).toBe(DECLARED);
		firstTree.release();
		secondTree.release();
		secondTree.release();
		expect(() => readParsedTree(firstTree)).toThrow(/released tree/);
		expect(takeParsedTree()).toBeNull();
	});

	it("takes the last parse's tree, and lets a large one go once released", () => {
		const large = DECLARED.repeat(20000);
		const stylesheet = parseAStylesheet(large);
		const tree = /** @type {SyntaxTree} */ (takeParsedTree());
		const small = parseAStylesheet(DECLARED);
		expect(A.source(small)).toBe(DECLARED);
		readParsedTree(tree);
		expect(A.fieldCount(Field.rules, stylesheet)).toBe(20000);
		tree.release();
		expect(A.source(parseAStylesheet(DECLARED))).toBe(DECLARED);
		expect(takeParsedTree()).not.toBeNull();
	});

	it("refuses to take or lend a tree while a parse reports its errors", () => {
		parseAStylesheet(DECLARED);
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
							parseAStylesheet(DECLARED);
							takeParsedTree();
						},
						() => new SourceProcessor().process(DECLARED),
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
		parseAStylesheet(DECLARED);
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
			.process(DECLARED);
		expect(refused).toBe(2);
		tree.release();
	});

	it("accepts a pre-built Tokenizer as input", () => {
		const ss = parseAStylesheet(new Tokenizer(DECLARED));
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
		const plain = COLOR;
		const substituted = [
			fixture(
				"css",
				"css-syntax-substitution-span-searches-resets-search-results-between-stylesheets"
			),
			fixture(
				"css",
				"css-syntax-substitution-span-searches-resets-search-results-between-stylesheets-2"
			),
			fixture(
				"css",
				"css-syntax-substitution-span-searches-resets-search-results-between-stylesheets-3"
			)
		];
		/** @type {boolean[]} */
		const found = [];
		for (const css of [plain, substituted[0], plain, ...substituted.slice(1)]) {
			new SourceProcessor()
				.use({
					[NodeType.QualifiedRule]: () => {
						found.push(hasSubstitutionInSpan(2, css.length - 1));
					}
				})
				.process(css);
		}
		expect(found).toEqual([false, true, false, true, true]);
	});
});

describe("CssSyntax — SourceProcessor", () => {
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
		processor.process(COLOR);
		expect(processor._printer).toBeUndefined();
		expect(processor.process(COLOR, { mode: "minify" }).code).toBe(
			"a{color:red}"
		);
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
			code: RULE
		});
	});

	it("rethrows what else fails a parse as it is", () => {
		const unreadable = 42;
		expect(() =>
			new SourceProcessor().process(RULE, {
				mode: "minify",
				// @ts-expect-error a number on purpose, which the print fails to read
				unusedSymbols: unreadable
			})
		).toThrow(TypeError);
	});
});

describe("CssSyntax — the identifier and url helpers", () => {
	it.each([
		["a control character", "a\tb", "a\\9 b"],
		["a control character before a digit", "\t1", "\\9 1"],
		["a backslash before a control character", "a\\\tb", "a\\\\\\9 b"],
		["a backslash, then a control character that ends it", "\\\t", "\\\\\\9"],
		["a dash before a digit", "-1a", "\\-1a"],
		["two dashes", "--x", "\\--x"],
		["a dash before a letter", "-a", "-a"],
		["a leading digit", "1a", "\\31 a"],
		["a control character no whitespace", "a\u0001b", "a\\1 b"],
		["a delete", "a\u007Fz", "a\\7Fz"],
		["a lone dash", "-", "\\-"]
	])("escapes %s", (_, name, out) => {
		expect(escapeIdentifier(name)).toBe(out);
	});

	it.each([
		["a plain url", "./images/photo.png", "./images/photo.png"],
		["an empty url", "", ""],
		["an astral escape", "\\1F600.png", "\u{1F600}.png"],
		["a zero escape", "a\\0 b", "a\uFFFDb"],
		["a surrogate escape", "\\D800 x", "\uFFFDx"],
		["an escape past the last code point", "\\110000 y", "\uFFFDy"],
		["a hex escape", "./im\\61 ges/a.png", "./images/a.png"],
		["a character escape", "a\\(b", "a(b"],
		["whitespace around it", "  img.png\t ", "img.png"],
		["an escaped newline outside a string", "im\\\ng.png", "im\ng.png"],
		["a percent-encoded dot", "./%2E/img.png", "././img.png"],
		["a percent-encoded letter", "d%41.png", "dA.png"],
		["a malformed percent-encoding", "%E0%A4%A.png", "%E0%A4%A.png"],
		[
			"a data: URI",
			"data:image/png;base64,AA%2F",
			"data:image/png;base64,AA%2F"
		],
		["an upper-case data: URI", "DATA:text/plain,x%41", "DATA:text/plain,x%41"],
		// A decoded `%21` is part of the file name, not a loader separator.
		["an encoded `!`", "./a%21b.png", "./a\0!b.png"],
		[
			"an encoded `!` after a loader",
			"!./loader.js!./a%21b.png",
			"!./loader.js!./a\0!b.png"
		],
		[
			"an encoded `!` in an absolute url",
			"https://example.com/a!b%21c.png",
			"https://example.com/a!b!c.png"
		]
	])("normalizes %s", (_, url, out) => {
		expect(normalizeUrl(url, false)).toBe(out);
	});

	it("strips an escaped newline inside a string", () => {
		expect(normalizeUrl("im\\\ng.png", true)).toBe("img.png");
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
