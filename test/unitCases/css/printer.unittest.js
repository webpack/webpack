"use strict";

const { fixture } = require("../../helpers/fixture");

// Each fixture's print under its option sets is in `invariants.unittest.js`'s
// snapshot; these hold visitors, renderers, maps, `cssMinify` and huge inputs.

const fs = require("fs");
const path = require("path");
const { SourceProcessor } = require("../../../lib/css/syntax");
const {
	Field,
	NodeType,
	escapeIdentifier,
	normalizeUrl
} = require("../../../lib/css/syntax-parser");

/** @import { CssEnvironment, CssProcessOptions } from "../../../lib/css/syntax-parser" */
/** @import { SourceMap } from "../../../lib/util/SourceProcessor" */

// cspell:ignore OLOR abcdefghijklmnopqrstuvwxyzabcdefgh acontent arting auop conten displa imptant inear laye ment olor pmportant pxcustom suppo webk widt

describe("CssSyntax — minify value-safety edge cases", () => {
	it("does not leak the value context into the next parse after a visitor throw", () => {
		const processor = new SourceProcessor().use({
			[NodeType.Ident]: (
				/** @type {import("../../../lib/css/syntax-parser").CssPath} */ path
			) => {
				if (path.within(NodeType.Declaration)) throw new Error("boom");
			}
		});
		expect(() =>
			processor.process(
				fixture(
					"css",
					"css-syntax-minify-the-value-transforms-rejection-paths-a-named-color-the-14"
				)
			)
		).toThrow("boom");
	});
});

describe("CssSyntax — print modes", () => {
	it("keeps quoted style attribute values identical in kept trees", () => {
		const source = fixture("css", "beautify-string-quotes-attribute");
		const options = {
			mode: /** @type {const} */ ("beautify"),
			as: /** @type {const} */ ("block-contents"),
			source: "input.css"
		};
		const processor = new SourceProcessor();
		const direct = processor.process(source, options);
		expect(direct.code).toContain('content: "hello";');
		expect(direct.code).toContain('font-family: "Open Sans"');
		const { tree } = processor.process(source, {
			tree: true,
			as: "block-contents"
		});
		try {
			expect(processor.process(tree, options)).toEqual(direct);
			expect(processor.process(tree, options)).toEqual(direct);
			expect(processor.process(direct.code, options).code).toBe(direct.code);
		} finally {
			tree.release();
		}
	});

	it("prints nothing unless output is asked for", () => {
		expect(
			new SourceProcessor().process(
				fixture(
					"css",
					"css-syntax-print-modes-prints-nothing-unless-output-is-asked-for"
				)
			)
		).toBeUndefined();
	});
});

describe("CssSyntax minify — the value transforms' rejection paths", () => {
	describe("sibling rules printing the same block", () => {
		it("prints the whole sheet after a parse threw mid-print", () => {
			// The rule held back for a join is one per process, so a parse that threw
			// while holding one must not leave it for the next parse to write out.
			let seen = 0;
			expect(() =>
				new SourceProcessor()
					.use({
						[NodeType.QualifiedRule]: () => {
							if (++seen === 2) throw new Error("thrown mid-parse");
						}
					})
					.process(
						fixture(
							"css",
							"css-syntax-minify-the-value-transforms-rejection-paths-sibling-rules-printing-95"
						),
						{ mode: "minify" }
					)
			).toThrow("thrown mid-parse");
		});
	});
});

// Each file's own prints are its `parsing-*` fixture's snapshot.
describe("CssSyntax — minifying the beautified parsing corpus", () => {
	const casesPath = path.resolve(
		__dirname,
		"../../configCases/css/parsing/cases"
	);
	const cases = fs
		.readdirSync(casesPath)
		.filter((name) => name.endsWith(".css"))
		.map((name) => [
			name,
			fs.readFileSync(path.resolve(casesPath, name), "utf8")
		]);

	/**
	 * @param {string} src css source
	 * @param {import("../../../lib/util/SourceProcessor").PrintOptions["mode"]} mode print mode
	 * @returns {string} its serialization
	 */
	const print = (src, mode) =>
		new SourceProcessor().process(src, { mode }).code;

	it("has a corpus", () => {
		expect(cases.length).toBeGreaterThan(15);
	});

	// Canonical casing can expose duplicate declarations; equivalent string
	// quotes can also tie for shortest. Record both spellings in those cases.
	const distinctMinifiedForms = new Set(["urls.css", "values.css"]);
	for (const [name, code] of cases) {
		it(`should minify "${name}" from either form`, () => {
			const direct = print(code, "minify");
			const afterBeautify = print(print(code, "beautify"), "minify");
			if (distinctMinifiedForms.has(name)) {
				expect({ direct, afterBeautify }).toMatchSnapshot();
			} else {
				expect(afterBeautify).toBe(direct);
			}
		});
	}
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

	it("minifies through the public entry", async () => {
		const webpack = require("../../..");

		const { cssMinify } = webpack.css;

		const { code } = await cssMinify({
			"a.css": fixture(
				"css",
				"css-minify-export-minifies-through-the-public-entry"
			)
		});

		expect(code).toMatchInlineSnapshot('"a{color:red}"');
	});

	it("keeps escapes and writes no `@charset` for CSS another document embeds", async () => {
		const { cssMinify } = require("../../..").css;
		const css = fixture(
			"css",
			"css-minify-export-keeps-escapes-and-writes-no-charset-for-css-another-document"
		);

		const declared =
			'@charset "UTF-8";.a:after{content:"\u{1F903}\\\\"}.b{content:".x{color:red}"}';
		const kept = String.raw`.a:after{content:"\1F903\\"}.b{content:".x{color:red}"}`;

		// A stylesheet asset declares `@charset` whatever its name ends in.
		expect((await cssMinify({ "a.css": css })).code).toBe(declared);
		expect((await cssMinify({ "a.style": css })).code).toBe(declared);
		// A `data:text/css` URL is a stylesheet of its own, offered as one.
		/** @type {(string | undefined)[]} */
		const offered = [];
		const sheet = fixture(
			"css",
			"css-minify-export-keeps-escapes-and-writes-no-charset-for-css-another-document-2"
		);
		await cssMinify({ "a.css": sheet }, undefined, {
			renderEmbeddedSource: (source, info) => {
				offered.push(/** @type {{ as?: string }} */ (info).as);
				return undefined;
			}
		});
		expect(offered).toEqual([undefined]);
		// A `<style>` body arrives under the host's name, whatever that name is.
		for (const name of ["index.html", "a.css"]) {
			expect(
				(
					await cssMinify({ [name]: css }, undefined, {
						as: "embedded-stylesheet"
					})
				).code
			).toBe(kept);
		}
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

describe("CssSyntax — the identifier and url helpers", () => {
	it.each([
		["a control character", "a\tb", "a\\9 b"],
		["a control character before a digit", "\t1", "\\9 1"],
		["a backslash before a control character", "a\\\tb", "a\\\\\\9 b"],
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
		["an astral escape", "\\1F600.png", "\u{1F600}.png"],
		["a zero escape", "a\\0 b", "a\uFFFDb"],
		["a surrogate escape", "\\D800 x", "\uFFFDx"],
		["an escape past the last code point", "\\110000 y", "\uFFFDy"],
		["a hex escape", "\\61 b", "ab"],
		["a character escape", "a\\(b", "a(b"]
	])("reads %s in a url as the code point it names", (_, url, out) => {
		expect(normalizeUrl(url, false)).toBe(out);
	});

	it("normalizes a url the way it is resolved", () => {
		expect(normalizeUrl("im\\\ng.png", true)).toBe("img.png");
		expect(normalizeUrl("im\\\ng.png", false)).toBe("im\ng.png");
		expect(normalizeUrl("  a.png\t", false)).toBe("a.png");
		expect(normalizeUrl("", false)).toBe("");
		expect(normalizeUrl("data:,%41", false)).toBe("data:,%41");
		expect(normalizeUrl("dir/%41.png", false)).toBe("dir/A.png");
		expect(normalizeUrl("d%41.png", false)).toBe("dA.png");
		expect(normalizeUrl("%E0%A4%A.png", false)).toBe("%E0%A4%A.png");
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
		processor.process(
			fixture(
				"css",
				"css-syntax-nesting-and-error-recovery-rethrows-what-else-fails-a-parse-as-it-is"
			)
		);
		expect(seen).toEqual([1]);
	});

	it("passes on an error a visitor throws", () => {
		expect(() =>
			new SourceProcessor()
				.use({
					[NodeType.Declaration]: () => {
						throw new Error("visitor");
					}
				})
				.process(
					fixture(
						"css",
						"css-syntax-nesting-and-error-recovery-rethrows-what-else-fails-a-parse-as-it-is"
					),
					{ mode: "minify" }
				)
		).toThrow("visitor");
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

describe("CssSyntax minify — a call or a sub-rule named with an escape", () => {
	it("keeps the space a hex escape needs after an escaped backslash", () => {
		expect(escapeIdentifier("\\\t")).toBe("\\\\\\9");
		expect(escapeIdentifier("\\\ta")).toBe("\\\\\\9 a");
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

describe("CssSyntax — node path edits", () => {
	const { A } = require("../../../lib/css/syntax-parser");

	/** @typedef {import("../../../lib/css/syntax-parser").CssPath} CssPath */

	/**
	 * @param {string} css source
	 * @param {import("../../../lib/css/syntax-parser").CssVisitorMap} visitors visitors
	 * @param {"minify" | "beautify"} mode print mode
	 * @param {{ as?: "block-contents" }=} options process options
	 * @returns {string | undefined} the printed code
	 */
	const print = (css, visitors, mode = "minify", options = {}) => {
		const result = new SourceProcessor()
			.use(visitors)
			.process(css, { mode, ...options });
		return result && result.code;
	};

	it("grows the store as edits write a rule's lists anew", () => {
		/** @type {string[]} */
		const declarations = [];
		// Each insert writes the list anew: 400 of them outgrow the store a
		// parse of a small stylesheet leaves.
		for (let i = 0; i < 400; i++) declarations.push(`y${i}:1`);
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-refuses-what-the-stylesheet-cannot-hold-2"
				),
				{
					[NodeType.Declaration]: (path) => {
						if (path.name() !== "b") return;
						for (let i = 0; i < 400; i++) path.insert(Field.value, "x");
					},
					[NodeType.QualifiedRule]: (path) => {
						for (const declaration of declarations) {
							path.insert(Field.declarations, declaration);
						}
					}
				}
			)
		).toBe(`a{b:c${" x".repeat(400)};${declarations.join(";")}}`);
	});

	it("refuses an edit outside a walk", () => {
		// The CSS path is held to the members every editing path shares.
		/** @type {import("../../../lib/util/SourceProcessor").NodePathEdits<number, string | number>} */
		const editing = A;
		expect(() => editing.remove(1)).toThrow(
			"css syntax: path.remove() edits only"
		);
	});
});

describe("SourceProcessor — a run inside a run", () => {
	const SHEET = fixture(
		"css",
		"source-processor-a-run-inside-a-run-renderer-outer"
	);

	it("prints a stylesheet a renderer starts while the outer print runs", () => {
		const alone = new SourceProcessor().process(SHEET, { mode: "minify" }).code;
		/** @type {string[]} */
		const inner = [];
		const { code } = new SourceProcessor().process(SHEET, {
			mode: "minify",
			renderEmbeddedSource: (source) => {
				inner.push(
					new SourceProcessor().process(
						fixture(
							"css",
							"source-processor-a-run-inside-a-run-renderer-inner"
						),
						{ mode: "minify" }
					).code
				);
				return source;
			}
		});
		expect(inner).toEqual(["x{color:red}"]);
		expect(alone).toMatchSnapshot();
		expect(code).toBe(alone);
	});

	it("prints the blocks of a stylesheet a renderer starts inside an outer block", () => {
		const outerSheet = fixture(
			"css",
			"source-processor-a-run-inside-a-run-media-outer"
		);
		const innerSheet = fixture(
			"css",
			"source-processor-a-run-inside-a-run-media-inner"
		);
		const alone = new SourceProcessor().process(outerSheet, {
			mode: "minify"
		}).code;
		const innerAlone = new SourceProcessor().process(innerSheet, {
			mode: "minify"
		}).code;
		/** @type {string[]} */
		const inner = [];
		const { code } = new SourceProcessor().process(outerSheet, {
			mode: "minify",
			renderEmbeddedSource: (source) => {
				inner.push(
					new SourceProcessor().process(innerSheet, { mode: "minify" }).code
				);
				return source;
			}
		});
		expect(innerAlone).toMatchSnapshot();
		expect(inner).toEqual([innerAlone]);
		expect(code).toBe(alone);
	});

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

	it("walks a stylesheet a visitor starts, and the outer walk goes on", () => {
		/**
		 * @param {boolean} nest whether the first declaration starts runs of its own
		 * @returns {{ outer: string[], inner: string[] }} what each run saw
		 */
		const run = (nest) => {
			/** @type {string[]} */
			const outer = [];
			/** @type {string[]} */
			const inner = [];
			new SourceProcessor()
				.use(
					/** @type {import("../../../lib/css/syntax-parser").VisitorMap} */ ({
						[NodeType.Declaration]: {
							enter: (path) => {
								outer.push(`${path.name()}@${path.start()}`);
								if (!nest || outer.length !== 1) return;
								new SourceProcessor()
									.use(
										/** @type {import("../../../lib/css/syntax-parser").VisitorMap} */ ({
											[NodeType.Declaration]: (nested) => {
												inner.push(nested.name());
											}
										})
									)
									.process(
										fixture(
											"css",
											"source-processor-a-run-inside-a-run-walk-inner"
										)
									);
								inner.push(
									new SourceProcessor().process(
										fixture(
											"css",
											"source-processor-a-run-inside-a-run-walk-minify"
										),
										{
											mode: "minify"
										}
									).code
								);
							},
							exit: (path) => {
								outer.push(`/${path.source()}`);
							}
						}
					})
				)
				.process(SHEET);
			return { outer, inner };
		};
		const alone = run(false);
		const nested = run(true);
		expect(nested.inner).toEqual(["list-style", "gap", "i{top:0}"]);
		expect(nested.outer).toEqual(alone.outer);
		expect(alone.outer).toContain("/color : #ffffff ");
	});

	it("reads custom at-rules ahead while a renderer nests a run", () => {
		const options = {
			mode: /** @type {"minify"} */ ("minify"),
			transforms: { customMedia: true },
			environment: { browsers: ["ie 11"] }
		};
		const sheet = fixture(
			"css",
			"source-processor-a-run-inside-a-run-custom-media-outer"
		);
		const alone = new SourceProcessor().process(sheet, options).code;
		const { code } = new SourceProcessor().process(sheet, {
			...options,
			renderEmbeddedSource: (source) => {
				new SourceProcessor().process(
					fixture(
						"css",
						"source-processor-a-run-inside-a-run-custom-media-inner"
					),
					options
				);
				return source;
			}
		});
		expect(code).toBe(alone);
		expect(alone).toContain("max-width:30em");
	});

	it("refuses a parseA* entry a visitor calls during a run, and the run goes on", () => {
		const parser = require("../../../lib/css/syntax-parser");
		const rule = fixture(
			"css",
			"source-processor-a-run-inside-a-run-direct-parse-rule"
		);
		const declaration = fixture(
			"css",
			"source-processor-a-run-inside-a-run-direct-parse-declaration"
		);
		/**
		 * @param {boolean} attempt whether the first declaration calls the entries
		 * @returns {{ seen: string[], errors: string[] }} what the walk saw and threw
		 */
		const run = (attempt) => {
			/** @type {string[]} */
			const seen = [];
			/** @type {string[]} */
			const errors = [];
			new SourceProcessor()
				.use(
					/** @type {import("../../../lib/css/syntax-parser").VisitorMap} */ ({
						[NodeType.Declaration]: (path) => {
							seen.push(`${path.name()}:${path.source()}`);
							if (!attempt || seen.length !== 1) return;
							for (const parse of [
								() => parser.parseAStylesheet(rule),
								() => parser.parseAStylesheetsContents(rule),
								() => parser.parseABlocksContents(declaration),
								() => parser.parseARule(rule),
								() => parser.parseADeclaration(declaration),
								() =>
									parser.parseAComponentValue(
										fixture(
											"css",
											"source-processor-a-run-inside-a-run-direct-parse-component-value"
										)
									),
								() =>
									parser.parseAListOfComponentValues(
										fixture(
											"css",
											"source-processor-a-run-inside-a-run-direct-parse-component-values"
										)
									),
								() =>
									parser.parseACommaSeparatedListOfComponentValues(
										fixture(
											"css",
											"source-processor-a-run-inside-a-run-direct-parse-comma-separated"
										)
									)
							]) {
								try {
									parse();
								} catch (err) {
									errors.push(/** @type {Error} */ (err).message);
								}
							}
						}
					})
				)
				.process(
					fixture(
						"css",
						"source-processor-a-run-inside-a-run-direct-parse-outer"
					)
				);
			return { seen, errors };
		};
		const alone = run(false);
		const tried = run(true);
		expect(tried.errors).toHaveLength(8);
		for (const message of tried.errors) {
			expect(message).toMatch(
				/^css syntax: parseA\w+ was called during a CSS process run; nest the work with a SourceProcessor process instead$/
			);
		}
		expect(tried.seen).toEqual(alone.seen);
		// Outside a run they parse as ever.
		expect(parser.parseADeclaration(declaration)).toBeTruthy();
	});

	it("runs a walk and a print a visitor starts while a block streams", () => {
		const count = 12000;
		/**
		 * @param {boolean} nest whether a declaration deep in the block starts runs
		 * @returns {{ seen: string[], inner: string[] }} what each run saw
		 */
		const run = (nest) => {
			/** @type {string[]} */
			const seen = [];
			/** @type {string[]} */
			const inner = [];
			let declarations = 0;
			new SourceProcessor()
				.use(
					/** @type {import("../../../lib/css/syntax-parser").VisitorMap} */ ({
						[NodeType.Declaration]: (path) => {
							declarations++;
							if (path.source() !== "color : red ") {
								seen.push(`${declarations}:${path.source()}@${path.start()}`);
							}
							if (!nest || declarations !== 9000) return;
							new SourceProcessor()
								.use(
									/** @type {import("../../../lib/css/syntax-parser").VisitorMap} */ ({
										[NodeType.Declaration]: (nested) => {
											inner.push(nested.name());
										}
									})
								)
								.process(
									fixture(
										"css",
										"source-processor-a-run-inside-a-run-streamed-inner"
									)
								);
							inner.push(
								new SourceProcessor().process(
									fixture(
										"css",
										"source-processor-a-run-inside-a-run-streamed-minify"
									),
									{
										mode: "minify"
									}
								).code
							);
						},
						[NodeType.QualifiedRule]: {
							exit: (path) => {
								seen.push(`rule@${path.start()}-${path.end()}`);
							}
						}
					})
				)
				.process(
					fixture("css", "source-processor-a-run-inside-a-run-streamed-outer")
				);
			seen.push(String(declarations));
			return { seen, inner };
		};
		const alone = run(false);
		const nested = run(true);
		expect(nested.inner).toHaveLength(count + 1);
		expect(nested.inner[count]).toBe("i{top:0}");
		expect(nested.seen).toEqual(alone.seen);
		expect(alone.seen[alone.seen.length - 1]).toBe(String(count + 1));
	});
});

it("prints alike after a visitor threw inside a streamed block", () => {
	const source = fixture(
		"css",
		"css-syntax-block-streaming-leaves-no-state-behind-for-the-next-parse"
	);
	const print = () =>
		new SourceProcessor().process(source, { mode: "minify" }).code;
	const before = print();
	let seen = 0;
	const processor = new SourceProcessor().use({
		[NodeType.QualifiedRule]: () => {
			if (++seen === 500) throw new Error("boom");
		}
	});
	expect(() =>
		processor.process(
			fixture(
				"css",
				"css-syntax-block-streaming-streams-a-block-past-the-threshold-and-collects-one-2"
			),
			{}
		)
	).toThrow("boom");
	expect(print()).toBe(before);
});
