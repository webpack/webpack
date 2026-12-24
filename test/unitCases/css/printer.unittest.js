"use strict";

const { fixture } = require("../../helpers/fixture");

// Each fixture's print under its option sets is in `invariants.unittest.js`'s
// snapshot; these hold nested runs, throws, the data tables and `cssMinify`.

const { SourceProcessor } = require("../../../lib/css/syntax");
const { NodeType } = require("../../../lib/css/syntax-parser");

/** @typedef {import("../../../lib/css/syntax-parser").CssProcessOptions} CssProcessOptions */
/** @typedef {CssProcessOptions & { mode: "minify" }} CssPrintOptions */

const RULE = fixture(
	"css",
	"css-syntax-nesting-and-error-recovery-rethrows-what-else-fails-a-parse-as-it-is"
);

// Each file's own prints are its fixture's snapshot.
describe("CssSyntax — minifying the beautified parsing corpus", () => {
	/**
	 * @param {string} source css source
	 * @param {"minify" | "beautify"} mode print mode
	 * @returns {string} its serialization
	 */
	const print = (source, mode) =>
		new SourceProcessor().process(source, { mode }).code;

	// Not `parsing-urls` and `parsing-values`: canonical casing exposes duplicate
	// declarations there, and equivalent string quotes tie for shortest.
	it.each([
		"at-rule",
		"bad-string-token",
		"bad-url-token",
		"cdo-and-cdc",
		"comment",
		"dashed-ident",
		"declaration",
		"delim",
		"dimension",
		"function",
		"hacks",
		"hex-colors",
		"important",
		"nesting",
		"newline-windows",
		"number",
		"pseudo-functions",
		"revers-solidus",
		"selectors"
	])("minifies parsing-%s from either form", (name) => {
		const source = fixture("css", `parsing-${name}`);
		expect(print(print(source, "beautify"), "minify")).toBe(
			print(source, "minify")
		);
	});
});

describe("cssMinify export", () => {
	it("is the minifier itself, reachable from the public entry", () => {
		const webpack = require("../../..");

		expect(webpack.css.cssMinify).toBe(require("../../../lib/css/css-minify"));
	});

	it("carries the minimizer contract minimizer-webpack-plugin dispatches on", () => {
		const webpack = require("../../..");

		const { cssMinify } = webpack.css;

		expect(cssMinify.getTypes()).toEqual(["css"]);
		expect(cssMinify.getEmbeddedTypes()).toContain("css");
		expect(cssMinify.supportsWorkerThreads()).toBe(true);
		expect(cssMinify.filter("a.css")).toBe(true);
		expect(cssMinify.filter("a.html")).toBe(false);
		// Last, so a `@charset` the print opens with stays the file's first bytes.
		expect(cssMinify.getBannerPosition()).toBe("end");
	});
});

// Every entry the tables hold has to stay a non-negative integer below 2**31, or
// a numbering scheme that outgrew it truncates each window silently.
describe("CssData — the version tables stay in their element type", () => {
	const {
		NEVER,
		getPrefixWindows,
		PREFIX_WINDOW_STARTS,
		getSupportProfiles
	} = require("../../../lib/css/data");

	it.each([
		["getPrefixWindows()", () => getPrefixWindows()],
		["getSupportProfiles()", () => getSupportProfiles()]
	])("%s holds versions the element type represents exactly", (_name, get) => {
		const table = get();
		expect(table).toBeInstanceOf(Uint32Array);
		let realMax = 0;
		for (const version of table) {
			expect(Number.isInteger(version)).toBe(true);
			expect(version).toBeGreaterThanOrEqual(0);
			if (version !== NEVER && version > realMax) realMax = version;
		}
		// The sentinel has to stay above every real version, or a still-prefixed
		// window would end before a browser that is in it.
		expect(realMax).toBeLessThan(NEVER);
	});

	it("keeps NEVER a small integer, and Safari TP below it", () => {
		expect(Number.isInteger(NEVER)).toBe(true);
		expect(NEVER).toBeLessThan(2 ** 31);
		// `_encodeBrowserVersion` reads Safari TP as `NEVER - 1`, which must still
		// be newer than any real version rather than a version of its own.
		expect(NEVER - 1).toBeGreaterThan(100 * 100000);
	});

	it("indexes the window table within its element type", () => {
		expect(PREFIX_WINDOW_STARTS).toBeInstanceOf(Uint16Array);
		for (const start of PREFIX_WINDOW_STARTS) {
			expect(start).toBeLessThanOrEqual(getPrefixWindows().length);
		}
		// The last start is the end of the last list, so it is the table's length.
		expect(PREFIX_WINDOW_STARTS[PREFIX_WINDOW_STARTS.length - 1]).toBe(
			getPrefixWindows().length
		);
	});
});

// Flexbox 2 added `flex-line-count`, a longhand neither `flex` nor `flex-flow`
// resets. Every flex property `mdn-data` names is pinned here, so the next one
// fails until someone checks which shorthand, if any, the spec puts it in.
describe("CssSyntax — the flex properties", () => {
	const { getShorthandLonghands } = require("../../../lib/css/data");

	const FLEX_SHORTHANDS = new Map([
		["flex", ["flex-basis", "flex-grow", "flex-shrink"]],
		["flex-flow", ["flex-direction", "flex-wrap"]]
	]);
	// The flex properties no shorthand sets, with a value each takes.
	const STANDALONE = new Map([["flex-line-count", "2"]]);

	it("knows every flex property mdn-data names", () => {
		const names = Object.keys(require("mdn-data/css/properties.json")).filter(
			(name) => name.startsWith("flex")
		);
		expect(names.sort()).toEqual(
			[
				...FLEX_SHORTHANDS.keys(),
				...[...FLEX_SHORTHANDS.values()].flat(),
				...STANDALONE.keys()
			].sort()
		);
	});

	it.each([...FLEX_SHORTHANDS])(
		"folds only its own longhands into %s",
		(shorthand, longhands) => {
			expect(
				[
					.../** @type {Set<string>} */ (getShorthandLonghands().get(shorthand))
				].sort()
			).toEqual(longhands);
		}
	);

	it.each([...STANDALONE.keys()])("puts %s in no shorthand", (property) => {
		for (const [, longhands] of getShorthandLonghands()) {
			expect(longhands.has(property)).toBe(false);
		}
	});
});

describe("CssSyntax — the node accessors a print reads", () => {
	const syntaxParser = require("../../../lib/css/syntax-parser");

	it("reads an at-rule without a block as having no rules and no bracket", () => {
		/** @type {(ReturnType<typeof syntaxParser.rulesOf> | ReturnType<typeof syntaxParser.blockTokenOf>)[]} */
		const seen = [];
		new SourceProcessor()
			.use({
				[NodeType.AtRule]: (
					/** @type {import("../../../lib/css/syntax-parser").CssPath} */ path
				) => {
					seen.push(
						syntaxParser.rulesOf(path.node),
						syntaxParser.blockTokenOf(path.node)
					);
				}
			})
			.process(
				fixture(
					"css",
					"css-syntax-the-node-accessors-a-print-reads-reads-an-at-rule-without-a-block-as"
				)
			);
		expect(seen).toEqual([null, ""]);
	});
});

describe("CssSyntax — skipChildren() and stop() while printing", () => {
	it("puts back the visitors a skip held when the print throws", () => {
		// A comment predicate runs as a streamed block is read, under the skip.
		/** @type {number[]} */
		const seen = [];
		const processor = new SourceProcessor().use({
			[NodeType.AtRule]: (
				/** @type {import("../../../lib/css/syntax-parser").CssPath} */ path
			) => path.skipChildren(),
			[NodeType.Declaration]: () => seen.push(1)
		});
		expect(() =>
			processor.process(
				fixture(
					"css",
					"css-syntax-skip-children-and-stop-while-printing-puts-back-the-visitors-a-skip"
				),
				{
					mode: "minify",
					transforms: {
						comments: (text) => {
							if (text.includes("x")) throw new Error("comment");
							return false;
						}
					}
				}
			)
		).toThrow("comment");
		processor.process(RULE);
		expect(seen).toEqual([1]);
	});
});

describe("CssSyntax — the options a print reads", () => {
	const syntaxParser = require("../../../lib/css/syntax-parser");

	it("picks the rewrite switches out of a minimizer's options", () => {
		expect(
			syntaxParser.pickTransforms(
				/** @type {import("../../../lib/css/syntax-parser").CssTransformOptions} */ ({
					foldCase: false,
					shortenNumbers: true,
					convertLengthUnits: true
				})
			)
		).toEqual({ foldCase: false, shortenNumbers: true });
		expect(syntaxParser.pickTransforms({})).toBeUndefined();
	});
});

describe("CssData — the names the printer's shape tables hold", () => {
	const data = require("../../../lib/css/data");

	it("open on two ASCII letters and are shorter than 31", () => {
		// The tables give each name the bit of its length under its first two
		// letters; a name past either would have neither.
		const names = [
			...data.getPrefixedProperties().keys(),
			...data.getPrefixedValues().keys(),
			...data.MERGE_LONGHANDS,
			"grid-row",
			"grid-column",
			"grid-template-rows",
			"grid-template-columns",
			"grid-template-areas"
		];
		for (const name of names) {
			expect(name).toMatch(/^[a-z]{2}/i);
			expect(name.length).toBeLessThan(31);
		}
	});

	it("give a function with an arity but `calc()` a fold", () => {
		for (const name of data.MATH_FUNCTION_ARITY.keys()) {
			if (name !== "calc") expect(data.MATH_FUNCTION_FOLD.has(name)).toBe(true);
		}
	});
});

describe("CssSyntax — declaration ranks", () => {
	it("ranks the property every ranked alias stands for", () => {
		// The printer's order table reads a ranked alias's property by id.
		const {
			getDeclarationRanks,
			getPropertyAliases
		} = require("../../../lib/css/data");
		const ranks = getDeclarationRanks();
		const aliases = getPropertyAliases();
		expect(
			[...ranks.keys()].filter((name) => !ranks.has(aliases.get(name) || name))
		).toEqual([]);
	});
});

it("refuses an edit outside a walk", () => {
	// The CSS path is held to the members every editing path shares.
	/** @type {import("../../../lib/util/SourceProcessor").NodePathEdits<number, string | number>} */
	const editing = require("../../../lib/css/syntax-parser").A;
	expect(() => editing.remove(1)).toThrow(
		"css syntax: path.remove() edits only"
	);
});

describe("SourceProcessor — a run inside a run", () => {
	it("runs every visitor of a nested run on the processor whose outer run skips or stops", () => {
		/** @type {string[]} */
		const seen = [];
		/** @type {string[][]} */
		const inner = [];
		const inside = fixture(
			"css",
			"source-processor-a-run-inside-a-run-same-processor-inner"
		);
		/**
		 * @param {"skip" | "stop"} halt how the outer run holds its visitors back
		 * @returns {InstanceType<typeof import("../../../lib/css/syntax").SourceProcessor<undefined>>} a processor that nests a run on itself once halted
		 */
		const make = (halt) => {
			const processor = new SourceProcessor().use(
				/** @type {import("../../../lib/css/syntax-parser").VisitorMap} */ ({
					[NodeType.QualifiedRule]: (rule) => {
						if (halt === "skip" && rule.source().startsWith("b"))
							rule.skipChildren();
					},
					[NodeType.Declaration]: (declaration) => {
						seen.push(declaration.name());
						if (halt !== "stop" || declaration.name() !== "color") return;
						declaration.stop();
						const before = seen.length;
						processor.process(inside);
						inner.push(seen.slice(before));
					}
				})
			);
			return processor;
		};
		const skipping = make("skip");
		skipping.process(
			fixture(
				"css",
				"source-processor-a-run-inside-a-run-same-processor-skip-outer"
			),
			{
				mode: "minify",
				renderEmbeddedSource: (source) => {
					const before = seen.length;
					skipping.process(inside);
					inner.push(seen.slice(before));
					return source;
				}
			}
		);
		expect(seen).toEqual(["color", "margin", "padding", "top"]);
		seen.length = 0;
		const stopping = make("stop");
		stopping.process(
			fixture(
				"css",
				"source-processor-a-run-inside-a-run-same-processor-stop-outer"
			)
		);
		expect(seen).toEqual(["color", "margin", "padding"]);
		// The halted run's visitors are held back again, then come back for the next run.
		stopping.process(inside);
		expect(inner).toEqual([
			["margin", "padding"],
			["margin", "padding"]
		]);
		expect(seen).toEqual(["color", "margin", "padding", "margin", "padding"]);
	});
});

describe("CssSyntax — number boundaries after a digit and hyphen", () => {
	const {
		splitPrintedComponents,
		wouldFuseTokens
	} = require("../../../lib/css/syntax-core");

	it("keeps signed numbers distinct from preceding numbers and handles deep chains", () => {
		const one = "1".charCodeAt(0);
		const minus = "-".charCodeAt(0);
		expect(wouldFuseTokens(one, ".5", "0-1")).toBe(true);
		expect(wouldFuseTokens(one, "-2", "0-1")).toBe(false);
		expect(wouldFuseTokens(minus, ".5px", "0+1-")).toBe(true);
		expect(wouldFuseTokens(minus, ".5px", "p0-1-")).toBe(false);
		expect(wouldFuseTokens(one, ".5", `p0${"-1".repeat(5000)}`)).toBe(false);
		expect(wouldFuseTokens(one, ".5", `0${"-1".repeat(5000)}`)).toBe(true);
		expect(splitPrintedComponents("0-.5px")).toEqual(["0", "-.5px"]);
		expect(splitPrintedComponents("0-1-.5px")).toEqual(["0", "-1", "-.5px"]);
		expect(splitPrintedComponents("p0-.5px")).toEqual(["p0-", ".5px"]);
	});
});
