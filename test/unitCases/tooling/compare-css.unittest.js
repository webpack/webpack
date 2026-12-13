"use strict";

const CACHE_NAME = "css-tool-comparison";

/** @typedef {{ start: { offset: number }, end: { offset: number } }} StandInLocation */
/** @typedef {{ loc: StandInLocation }} StandInLocated */
/**
 * A css-tree node as the stand-in hands it over, with what is read off it.
 * @typedef {{ type: "Rule", prelude: StandInLocated, block: { children: StandInNode[] }, loc?: StandInLocation }
 * | { type: "Atrule", name: string, prelude: StandInLocated | null, block: { children: StandInNode[] } | StandInLocated | null }
 * | { type: "Declaration", property: string, important: boolean | string, value: StandInLocated, loc?: StandInLocation }
 * | { type: "Raw", loc: StandInLocation }} StandInNode
 */

/** @type {jest.Mock<Promise<string>, [], void>} */
const installed = jest.fn(() => Promise.resolve(CACHE_NAME));

// A real install would `npm ci` the corpus into a contributor's cache, and every
// packed stylesheet and built fixture is taken as there, so `--setup` fetches
// and builds nothing: what is under test is that it installs and stops.
// css-tree is installed into that same cache, so its tree is written out by
// hand; postcss arrives with the `css-loader` dev dependency, so it is real.
// Names decode as webpack decodes them: the stand-in answers parses, not escapes.
const mockCssTree = {
	parse: jest.fn(),
	ident: {
		decode: require("../../../lib/css/syntax-parser").unescapeIdentifier
	}
};

jest.mock("../../../tooling/compare-tools-harness", () => ({
	...jest.requireActual("../../../tooling/compare-tools-harness"),
	exists: () => Promise.resolve(true),
	installPackages: installed,
	loaderFor: () => (/** @type {string} */ name) =>
		name === "css-tree" ? mockCssTree : require(name)
}));

const { fixture } = require("../../helpers/fixture");
const { SourceProcessor } = require("../../../lib/css/syntax");
const {
	COLD_BRANCHES,
	TREE_READERS,
	runMode
} = require("../../../tooling/compare-css-tools");
const { agreement } = require("../../../tooling/compare-tools-harness");
const {
	meaningReports,
	noticeReports
} = require("../../helpers/syntaxInvariants/css");

// Read before anything clears the mock: an unguarded script installs while
// being required, and a `beforeEach` would erase exactly that evidence.
const callsWhileRequiring = installed.mock.calls.length;

describe("the CSS tool comparison", () => {
	it("should start nothing when the script is required rather than run", () => {
		expect(callsWhileRequiring).toBe(0);
	});

	it("should install the corpus and stop on `--setup`", async () => {
		installed.mockClear();

		await runMode("--setup");

		expect(installed).toHaveBeenCalledTimes(1);
		expect(installed).toHaveBeenCalledWith(CACHE_NAME);
	});
});

// What each rewrite the fixture is there for writes. Every one was counted at
// zero over every stylesheet on disk before the fixture was written, so an edit
// dropping one would take a branch out of reach with it.
const REDUCED = [
	[
		"matrix to a scale",
		"compare-css-tools-the-cold-branches-fixture-reduces-matrix-to-a-scale"
	],
	[
		"matrix to a translate",
		"compare-css-tools-the-cold-branches-fixture-writes-matrix-to-a-translate-as-the"
	],
	[
		"matrix to a quarter turn",
		"compare-css-tools-the-cold-branches-fixture-reduces-matrix-to-a-quarter-turn"
	],
	[
		"matrix to three quarters",
		"compare-css-tools-the-cold-branches-fixture-reduces-matrix-to-three-quarters"
	],
	[
		"matrix3d to a 2D matrix",
		"compare-css-tools-the-cold-branches-fixture-writes-matrix3d-to-a-2-d-matrix-as"
	],
	[
		"matrix3d to a translate3d",
		"compare-css-tools-the-cold-branches-fixture-writes-matrix3d-to-a-translate3d-as"
	],
	[
		"matrix3d to a scale3d",
		"compare-css-tools-the-cold-branches-fixture-reduces-matrix3d-to-a-scale3d"
	],
	[
		"scale3d to a scaleZ",
		"compare-css-tools-the-cold-branches-fixture-writes-scale3d-to-a-scale-z-as-the"
	]
];

/**
 * @param {string} css a fixture's `a{transform:…}` rule
 * @returns {string} the transform it writes
 */
const transformOf = (css) => css.slice("a{transform:".length, -1);

// The value each rewrite must decline, which is what says the guard is read
// rather than the branch alone.
const KEPT = [
	[
		"a matrix of no named shape",
		"compare-css-tools-the-cold-branches-fixture-keeps-a-matrix-of-no-named-shape"
	],
	[
		"a matrix3d that is a shear",
		"compare-css-tools-the-cold-branches-fixture-keeps-a-matrix3d-that-is-a-shear"
	],
	[
		"a rotation about no axis",
		"compare-css-tools-the-cold-branches-fixture-keeps-a-rotation-about-no-axis"
	]
];

/**
 * @param {string} css a stylesheet
 * @param {import("../../../lib/css/syntax-parser").CssPrintOptions} options print options
 * @returns {string} it, minified
 */
const minify = (css, options) =>
	new SourceProcessor().process(css, { mode: "minify", ...options }).code;

describe("compare-css-tools — the notices relation", () => {
	it("should report a printed stylesheet carrying fewer legal notices", () => {
		expect(noticeReports("/*! a */b{}", "b{}")).toEqual([
			{
				relation: "notices",
				what: "dropped 1 of 1 notices",
				repro: "    b{}"
			}
		]);
		expect(noticeReports("/*! a */b{}", "/*! a */b{}")).toEqual([]);
		expect(noticeReports("/* @license a */b{}", "b{}")).toHaveLength(1);
	});

	it("should read a `/*!` in a string as no notice, and one after a `url()` as one", () => {
		expect(noticeReports('a{b:"/*! x */"}', "a{}")).toEqual([]);
		expect(noticeReports("a{b:url(it's)}/*! x */", "a{}")).toHaveLength(1);
	});
});

describe("compare-css-tools — the meaning relation", () => {
	it("ignores layout before an at-rule block without losing meaningful space", () => {
		const beautify = { mode: /** @type {const} */ ("beautify") };
		for (const source of [
			"@import+{{",
			"@x+{a:b}",
			"@x+{@foo;}",
			"@x var(--op){a{}}"
		]) {
			const printed = new SourceProcessor().process(source, beautify).code;
			expect(meaningReports(source, printed, beautify)).toEqual([]);
		}
		expect(
			meaningReports(".item.active {}", ".item .active {}", beautify)
		).toHaveLength(1);
		expect(
			meaningReports("@x a + b{a:b}", "@x a +b{a:b}", beautify)
		).toHaveLength(1);
		expect(
			meaningReports(
				"@x calc(1px + 2px){a:b}",
				"@x calc(1px+ 2px){a:b}",
				beautify
			)
		).toHaveLength(1);
		expect(meaningReports("a{--x:+ {}}", "a{--x:+{}}", beautify)).toHaveLength(
			1
		);
		expect(meaningReports("a{b:1 px}", "a{b:1px}", beautify)).toHaveLength(1);
	});

	it("should read the space before a pseudo-class as the combinator it is", () => {
		const beautify = { mode: /** @type {const} */ ("beautify") };
		expect(meaningReports(".a :hover{}", ".a:hover{}", beautify)).toHaveLength(
			1
		);
		expect(meaningReports(".a :hover{}", ".a :hover {}", beautify)).toEqual([]);
		expect(meaningReports(".a > :hover{}", ".a>:hover{}", beautify)).toEqual(
			[]
		);
	});

	it("should decode a name once, so an escaped backslash stays a backslash", () => {
		const beautify = { mode: /** @type {const} */ ("beautify") };
		expect(meaningReports("a{\\5c 74op:0}", "a{top:0}", beautify)).toHaveLength(
			1
		);
		expect(meaningReports("@\\5c 6d{}", "@m{}", beautify)).toHaveLength(1);
		expect(
			meaningReports("a{b:\\5c 63(1px)}", "a{b:c(1px)}", beautify)
		).toHaveLength(1);
		expect(meaningReports("a{CO\\4cOR:red}", "a{color:red}", beautify)).toEqual(
			[]
		);
	});

	it("should keep an escaped space ending a URL, and drop only the layout around it", () => {
		const beautify = { mode: /** @type {const} */ ("beautify") };
		expect(
			meaningReports("a{b:url(a\\ )}", "a{b:url(a\\20)}", beautify)
		).toEqual([]);
		expect(
			meaningReports("a{b:url( a\\20  )}", "a{b:url(a\\ )}", beautify)
		).toEqual([]);
		expect(
			meaningReports("a{b:url(a\\ )}", "a{b:url(a)}", beautify)
		).toHaveLength(1);
	});

	it("should tell a value holding the digest's own separators from two values", () => {
		const beautify = { mode: /** @type {const} */ ("beautify") };
		expect(
			meaningReports('a{--x:"a,String b"}', 'a{--x:"a" "b"}', beautify)
		).toHaveLength(1);
	});

	it("should keep the whitespace a sign needs in a value, and drop the rest as layout", () => {
		const beautify = { mode: /** @type {const} */ ("beautify") };
		expect(
			meaningReports("a{b:calc(1px + 2px)}", "a{b:calc(1px+ 2px)}", beautify)
		).toHaveLength(1);
		expect(
			meaningReports(
				"a{b:calc(1px - 2px)}",
				"a{b:calc(1px -/**/2px)}",
				beautify
			)
		).toHaveLength(1);
		expect(
			meaningReports(
				"a{b:calc( 1px  +  2px )}",
				"a{b:calc(1px + 2px)}",
				beautify
			)
		).toEqual([]);
		expect(
			meaningReports("a{b:1px/**/2px}", "a{b: 1px 2px }", beautify)
		).toEqual([]);
		expect(
			meaningReports(
				"a{--op:+;width:calc(1px var(--op) 2px)}",
				"a{--op:+;width:calc(1px var(--op)2px)}",
				beautify
			)
		).toHaveLength(1);
		expect(
			meaningReports(
				"a{b:calc(1px env(x) 2px)}",
				"a{b:calc(1px env(x)2px)}",
				beautify
			)
		).toHaveLength(1);
	});
});

describe("compare-css-tools — the cold branches fixture", () => {
	it.each(REDUCED)("carries %s", (_name, name) => {
		expect(COLD_BRANCHES).toContain(transformOf(fixture("css", name)));
	});

	it.each(KEPT)("carries %s", (_name, name) => {
		expect(COLD_BRANCHES).toContain(transformOf(fixture("css", name)));
	});

	it.each(REDUCED)("writes %s as the shorter call", (_name, name) => {
		expect(minify(fixture("css", name), {})).toMatchSnapshot();
	});

	it.each(KEPT)("keeps %s", (_name, name) => {
		const css = fixture("css", name);
		expect(minify(css, {})).toBe(css);
	});

	it.each([
		["rgb", "rgb(from #808080 r g b)"],
		["rgba", "rgba(from #808080 r g b / 0.5)"],
		["hsl", "hsl(from #808080 h s l)"],
		["hsla", "hsla(from #808080 h s l / 0.5)"],
		["hwb", "hwb(from #808080 h w b)"],
		["lab", "lab(from #808080 l a b)"],
		["lch", "lch(from #808080 l c h)"],
		["oklab", "oklab(from #808080 l a b)"],
		["oklch", "oklch(from #808080 l c h)"],
		["color", "color(from #808080 srgb r g b)"]
	])("carries a relative reference through %s", (_name, written) => {
		expect(COLD_BRANCHES).toContain(written);
	});

	it("carries what the fixture reaches beyond the reducers", () => {
		// An escaped paren inside an unquoted `url()`, and the column combinator —
		// neither is written by any stylesheet the sweep installs.
		expect(COLD_BRANCHES).toContain("url(a\\(b\\).png)");
		expect(COLD_BRANCHES).toContain(" || ");
		// A reference the fold cannot pin down, so the printer keeps the call.
		expect(COLD_BRANCHES).toContain("rgb(from currentcolor r g b)");
	});

	it("is its own output under every preset it is swept with", () => {
		for (const options of [
			{},
			{
				environment: { browsers: ["chrome 100", "firefox 100", "safari 15.4"] }
			}
		]) {
			const once = minify(COLD_BRANCHES, options);
			expect(minify(once, options)).toBe(once);
		}
	});
});

describe("compare-css-tools — agreeing with css-tree", () => {
	const css =
		'/* c */ .a /* s */ .d { color : red /* v */ !important; .b{x:y;z:} } @media (x)/* m */,(y){.c{d:e}} @font-face{} @import "x";';

	/**
	 * @param {string} text a part of the stylesheet
	 * @param {string=} before what it follows, where the text alone isn't unique
	 * @returns {{ loc: { start: { offset: number }, end: { offset: number } } }} where it is
	 */
	const at = (text, before = "") => {
		const offset = css.indexOf(before + text) + before.length;
		return {
			loc: { start: { offset }, end: { offset: offset + text.length } }
		};
	};

	/**
	 * @param {string} prelude a rule's prelude
	 * @param {StandInNode[]} children what its block holds
	 * @returns {StandInNode} a css-tree rule
	 */
	const rule = (prelude, children) => ({
		type: "Rule",
		prelude: at(prelude),
		block: { children }
	});

	/**
	 * What css-tree builds for the stylesheet, where it read `.b{x:y}`.
	 * @param {StandInNode} nested the node standing for `.b{x:y}`
	 * @returns {{ children: StandInNode[] }} the css-tree stylesheet
	 */
	const parsed = (nested) => ({
		children: [
			rule(".a /* s */ .d", [
				{
					type: "Declaration",
					property: "color",
					important: true,
					value: at("red /* v */")
				},
				nested
			]),
			{
				type: "Atrule",
				name: "media",
				prelude: at("(x)/* m */,(y)"),
				block: {
					children: [
						rule(".c", [
							{
								type: "Declaration",
								property: "d",
								important: false,
								value: at("e", "d:")
							}
						])
					]
				}
			},
			{
				type: "Atrule",
				name: "font-face",
				prelude: null,
				block: { children: [] }
			},
			{ type: "Atrule", name: "import", prelude: at('"x"'), block: null }
		]
	});

	const nestedRule = rule(".b", [
		{ type: "Declaration", property: "x", important: false, value: at("y") },
		{
			type: "Declaration",
			property: "z",
			important: false,
			value: at("", "z:")
		}
	]);

	it("holds webpack and postcss to css-tree's rules, at-rules and declarations", async () => {
		mockCssTree.parse.mockReturnValue(parsed(nestedRule));
		const cell = agreement("css-tree", TREE_READERS, css);
		expect(await cell("css-tree")).toBe("reference");
		expect(await cell("stylis")).toBe("own dialect");
		expect(await cell("webpack")).toBe("yes");
		expect(await cell("postcss")).toBe("yes");
	});

	/**
	 * @param {string} source a stylesheet
	 * @returns {(text: string, before?: string) => { loc: { start: { offset: number }, end: { offset: number } } }} where a part of it is
	 */
	const within =
		(source) =>
		(text, before = "") => {
			const offset = source.indexOf(before + text) + before.length;
			return {
				loc: { start: { offset }, end: { offset: offset + text.length } }
			};
		};

	it.each([
		["a{p:!ie}", "", "ie"],
		["a{p:red ! IE7}", "red", "IE7"],
		["a{p:!important\\9}", "", "important\\9"],
		["a{p:red!IMPORTANT}", "red", "IMPORTANT"],
		[
			"a{p:red!\\69\\6d\\70\\6f\\72\\74\\61\\6e\\74}",
			"red",
			"\\69\\6d\\70\\6f\\72\\74\\61\\6e\\74"
		],
		["a{p:red}", "red", false]
	])(
		"reads the css-tree declaration in %s",
		async (source, value, important) => {
			const loc = within(source);
			mockCssTree.parse.mockReturnValue({
				children: [
					{
						type: "Rule",
						prelude: loc("a"),
						block: {
							children: [
								{
									type: "Declaration",
									property: "p",
									value: loc(value, "p:"),
									important,
									loc: {
										start: { offset: 2 },
										end: { offset: source.length - 1 }
									}
								}
							]
						}
					}
				]
			});
			expect(await agreement("css-tree", TREE_READERS, source)("webpack")).toBe(
				"yes"
			);
		}
	);

	/**
	 * A css-tree that answers each parse from a table, keyed by the context
	 * it is asked for and the offset it starts at.
	 * @param {Record<string, StandInNode[]>} answers the nodes each parse returns
	 */
	const answering = (answers) => {
		mockCssTree.parse.mockImplementation(
			(
				/** @type {string} */ _text,
				/** @type {{ context: string, offset: number }} */ options
			) => ({ children: answers[`${options.context}@${options.offset}`] })
		);
	};

	it("reads again a style rule's block css-tree gave up on, and holds webpack in source order", async () => {
		// Declarations around a nested rule and a nested at-rule holding declarations.
		const source = ".a{color:red;.b{x:y}@media (x){top:0}left:0}";
		const loc = within(source);
		const raw = ".b{x:y}@media (x){top:0}left:0";
		answering({
			"stylesheet@0": [
				{
					type: "Rule",
					prelude: loc(".a"),
					block: {
						children: [
							{
								type: "Declaration",
								property: "color",
								important: false,
								value: loc("red")
							},
							{ type: "Raw", ...loc(raw) }
						]
					}
				}
			],
			[`declarationList@${source.indexOf(raw)}`]: [
				{ type: "Raw", ...loc(raw) }
			],
			[`stylesheet@${source.indexOf(raw)}`]: [
				{
					type: "Rule",
					prelude: loc(".b"),
					block: {
						children: [
							{
								type: "Declaration",
								property: "x",
								important: false,
								value: loc("y")
							}
						]
					}
				},
				{
					type: "Atrule",
					name: "media",
					prelude: loc("(x)"),
					block: loc("{top:0}")
				},
				{ type: "Raw", ...loc("left:0") }
			],
			[`declarationList@${source.indexOf("top:0")}`]: [
				{
					type: "Declaration",
					property: "top",
					important: false,
					value: loc("0", "top:")
				}
			],
			[`declarationList@${source.indexOf("left:0")}`]: [
				{
					type: "Declaration",
					property: "left",
					important: false,
					value: loc("0", "left:")
				}
			]
		});
		const cell = agreement("css-tree", TREE_READERS, source);
		expect(await cell("webpack")).toBe("yes");
		expect(await cell("postcss")).toBe("yes");
	});

	it("reads on from a declaration css-tree's rule reading swallowed into a selector", async () => {
		const source = ".a{.b{}x:1;.c{}@media (y){ }}";
		const loc = within(source);
		const raw = ".b{}x:1;.c{}@media (y){ }";
		const rest = ".c{}@media (y){ }";
		answering({
			"stylesheet@0": [
				{
					type: "Rule",
					prelude: loc(".a"),
					block: { children: [{ type: "Raw", ...loc(raw) }] }
				}
			],
			"declarationList@3": [{ type: "Raw", ...loc(raw) }],
			"stylesheet@3": [
				{ type: "Rule", prelude: loc(".b"), block: { children: [] } },
				{
					type: "Rule",
					prelude: loc("x:1;.c"),
					block: { children: [] },
					...loc("x:1;.c{}")
				}
			],
			"declarationList@7": [
				{
					type: "Declaration",
					property: "x",
					important: false,
					value: loc("1")
				},
				{ type: "Raw", ...loc(rest) }
			],
			[`declarationList@${source.indexOf(rest)}`]: [
				{ type: "Raw", ...loc(rest) }
			],
			[`stylesheet@${source.indexOf(rest)}`]: [
				{ type: "Rule", prelude: loc(".c"), block: { children: [] } },
				{
					type: "Atrule",
					name: "media",
					prelude: loc("(y)"),
					block: loc("{ }")
				}
			],
			[`declarationList@${source.indexOf("{ }") + 1}`]: []
		});
		expect(await agreement("css-tree", TREE_READERS, source)("webpack")).toBe(
			"yes"
		);
	});

	it("reads a nested at-rule the input ends inside", async () => {
		const source = ".a{@media (x){top:0";
		const loc = within(source);
		answering({
			"stylesheet@0": [
				{
					type: "Rule",
					prelude: loc(".a"),
					block: {
						children: [
							{
								type: "Atrule",
								name: "media",
								prelude: loc("(x)"),
								block: loc("{top:0")
							}
						]
					}
				}
			],
			[`declarationList@${source.indexOf("top")}`]: [
				{
					type: "Declaration",
					property: "top",
					important: false,
					value: loc("0")
				}
			]
		});
		expect(await agreement("css-tree", TREE_READERS, source)("webpack")).toBe(
			"yes"
		);
	});

	it("reads a stray `;` css-tree leaves raw as nothing, as the spec discards it", async () => {
		const source = ".a{top:0;;}";
		const loc = within(source);
		answering({
			"stylesheet@0": [
				{
					type: "Rule",
					prelude: loc(".a"),
					block: {
						children: [
							{
								type: "Declaration",
								property: "top",
								important: false,
								value: loc("0")
							},
							{ type: "Raw", ...loc(";", "0;") }
						]
					}
				}
			]
		});
		expect(await agreement("css-tree", TREE_READERS, source)("webpack")).toBe(
			"yes"
		);
	});

	it("names what css-tree can't read as declarations or rules", async () => {
		const source = ".a{%}";
		const loc = within(source);
		answering({
			"stylesheet@0": [
				{
					type: "Rule",
					prelude: loc(".a"),
					block: { children: [{ type: "Raw", ...loc("%") }] }
				}
			],
			"declarationList@3": [{ type: "Raw", ...loc("%") }],
			"stylesheet@3": []
		});
		expect(await agreement("css-tree", TREE_READERS, source)("webpack")).toBe(
			"no — /.a[1]: css-tree unparsed %, tool nothing"
		);
		answering({ "stylesheet@0": [{ type: "Raw", ...within("%")("%") }] });
		expect(await agreement("css-tree", TREE_READERS, "%")("webpack")).toBe(
			"no — /: css-tree unparsed %, tool nothing"
		);
	});

	it("drops an IE hack the spec drops, and reads postcss's as written", async () => {
		const source =
			".a{*zoom:1;;_display:inline;-webkit-box:2;--v:3;-1x:4;\\61:5;-\\62:6}";
		const loc = within(source);
		/**
		 * @param {string} property a declaration's name, as written
		 * @param {string} value its value, written once in the source
		 * @returns {StandInNode} the css-tree declaration
		 */
		const declared = (property, value) => ({
			type: "Declaration",
			property,
			important: false,
			value: loc(value, `${property}:`)
		});
		answering({
			"stylesheet@0": [
				{
					type: "Rule",
					prelude: loc(".a"),
					block: {
						children: [
							declared("*zoom", "1"),
							declared("_display", "inline"),
							declared("-webkit-box", "2"),
							declared("--v", "3"),
							declared("-1x", "4"),
							declared("\\61", "5"),
							declared("-\\62", "6")
						]
					}
				}
			]
		});
		const cell = agreement("css-tree", TREE_READERS, source);
		expect(await cell("webpack")).toBe("yes");
		expect(await cell("postcss")).toBe("yes");
	});
});
