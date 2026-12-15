"use strict";

const { fixture } = require("../../helpers/fixture");

// Each fixture's print under its option sets is in `invariants.unittest.js`'s
// snapshot; these hold visitors, renderers, maps, `cssMinify` and huge inputs.

const fs = require("fs");
const path = require("path");
const { SourceProcessor } = require("../../../lib/css/syntax");
const {
	buildSkipSet,
	Field,
	NodeType,
	escapeIdentifier,
	normalizeUrl,
	Part
} = require("../../../lib/css/syntax-parser");

/** @import { CssProcessOptions } from "../../../lib/css/syntax-parser" */
/** @import { SourceMap } from "../../../lib/util/SourceProcessor" */

// cspell:ignore OLOR abcdefghijklmnopqrstuvwxyzabcdefgh acontent arting auop conten displa imptant inear laye ment olor pmportant pxcustom suppo webk widt

/**
 * @param {string} css a stylesheet
 * @param {string[]=} browsers the browserslist selection to target
 * @param {import("../../../lib/css/syntax-parser").CssEnvironment=} abilities the CSS abilities the target reads
 * @returns {string} its minified serialization
 */
const minifyFor = (css, browsers, abilities) =>
	new SourceProcessor().process(css, {
		mode: "minify",
		environment: browsers ? { ...abilities, browsers } : abilities
	}).code;

/**
 * Minify for a browserslist selection with some of the rewrites set.
 * @param {string} css source text
 * @param {string[]} browsers the browserslist selection to target
 * @param {import("../../../lib/css/syntax-parser").CssTransformOptions} transforms the rewrites to set
 * @returns {string} its minified serialization
 */
const minifyForWith = (css, browsers, transforms) =>
	new SourceProcessor().process(css, {
		mode: "minify",
		environment: { browsers },
		transforms
	}).code;

describe("CssSyntax minify — fuzz regressions", () => {
	const browsers = ["chrome 100", "firefox 100", "safari 15.4"];

	it("does not forgive an invalid pseudo-element when lowering nesting", () => {
		const source = fixture(
			"css",
			"syntax-fuzz-lowering-a-single-colon-slotted-parent-applies-a-nested-rule"
		);
		expect(minifyFor(source, browsers)).toBe(
			`:not(:not(:slotted(a)#\\ ,[a='"'])) *{border-style:solid ridge}`
		);
		expect(
			minifyFor(
				fixture("css", "nesting-invalid-slotted-with-element"),
				browsers
			)
		).not.toContain(":is(");
	});

	it.each([
		"nesting-unknown-pseudo-with-element",
		"nesting-unknown-pseudo-in-not"
	])("does not forgive an unknown pseudo in %s", (name) => {
		expect(minifyFor(fixture("css", name), browsers)).toContain(":not(:not(");
	});

	it("keeps forgiving selector lists forgiving when lowering nesting", () => {
		const source = fixture("css", "nesting-forgiving-is");
		expect(minifyFor(source, browsers)).toContain(":is(.parent,:is(");
	});

	it("does not forgive a pseudo-element inside :not()", () => {
		const source = fixture("css", "nesting-pseudo-element-in-not");
		expect(minifyFor(source, browsers)).toContain(":not(:not(");
	});

	it.each([
		"syntax-fuzz-a-lowered-autofill-rule-before-namespace-prints-shorter-again",
		"syntax-fuzz-an-unclosed-block-in-unclosed-blocks-prints-shorter-again"
	])("prints %s identically on a second pass", (name) => {
		const first = minifyFor(fixture("css", name), browsers);
		expect(minifyFor(first, browsers)).toBe(first);
	});

	it("lowers rules after an empty preceding rule but not a live one", () => {
		expect(
			minifyFor(fixture("css", "nesting-after-empty-rule"), browsers)
		).toBe("a{color:red}a .y{a:b}");
		expect(minifyFor(fixture("css", "nesting-after-live-rule"), browsers)).toBe(
			"a{.x{color:red}color:blue;.y{a:b}}"
		);
	});
});

describe("CssSyntax — block streaming", () => {
	// A block streams once it holds more than `_STREAM_MIN_NODES` nodes; under that
	// it is collected and walked in one batch. `BIG` clears the threshold, the
	// fixture's four rules stay under, and each case pins which it exercises.
	/** @type {(i: number) => string} */
	// Distinct blocks: rules printing the same one join into a selector list, and
	// what these cases are about is the streaming, not the joining.
	const rule = (i) => `.c${i}>d${i}:hover{color:red;margin:${i + 1}px}`;
	/** @type {(n: number, f: (i: number) => string) => string} */
	const repeat = (n, f) => {
		let s = "";
		for (let i = 0; i < n; i++) s += f(i);
		return s;
	};
	const BIG = repeat(1800, rule);

	/**
	 * Child rules the first rule of `type` reports: 0 means it streamed (its
	 * children went to the visitors, not to its body), a positive count means it
	 * was collected.
	 * @param {string} src css source
	 * @param {number=} type the node type to look at (default `AtRule`)
	 * @returns {number | null} the count, or null if that rule has no block
	 */
	const childCount = (src, type = NodeType.AtRule) => {
		/** @type {number | null} */
		let count = null;
		let seen = false;
		new SourceProcessor()
			.use({
				[type]: (
					/** @type {import("../../../lib/css/syntax-parser").CssPath} */ path
				) => {
					if (seen) return;
					seen = true;
					count =
						path.rangeOf(Part.block) === null
							? null
							: path.fieldCount(Field.rules);
				}
			})
			.process(src, { mode: "minify" });
		return count;
	};

	/**
	 * Every node the walk visits, as `type|index|start`, entering and exiting.
	 * @param {string} src css source
	 * @param {import("../../../lib/css/syntax-parser").CssProcessOptions=} extra more options
	 * @returns {string[]} the visit sequence
	 */
	const walk = (src, extra) => {
		/** @type {string[]} */
		const seq = [];
		/** @type {import("../../../lib/css/syntax-parser").VisitorMap} */
		const map = {};
		for (const name of Object.keys(NodeType)) {
			const type = NodeType[/** @type {keyof typeof NodeType} */ (name)];
			map[type] = {
				enter: (
					/** @type {import("../../../lib/css/syntax-parser").CssPath} */ path
				) => seq.push(`+${name}|${path.index}|${path.range()[0]}`),
				exit: (
					/** @type {import("../../../lib/css/syntax-parser").CssPath} */ path
				) => seq.push(`-${name}|${path.index}|${path.range()[0]}`)
			};
		}
		new SourceProcessor().use(map).process(src, extra);
		return seq;
	};

	/**
	 * @param {string} src css source
	 * @returns {string} its minified output
	 */
	const minify = (src) =>
		new SourceProcessor().process(src, { mode: "minify" }).code;

	it("keeps the escape hiding a marker in an identifier when minifying", () => {
		const code = minify(
			fixture(
				"css",
				"css-syntax-minify-keeps-the-escape-hiding-a-marker-in-an-identifier"
			)
		);
		expect(code).toContain(".\\5F_WEBPACK_CSS_PUBLIC_PATH_AUTO__{");
		expect(code).toContain(".Abc{");
	});

	it("streams a block past the threshold and collects one under it", () => {
		expect(
			childCount(
				fixture(
					"css",
					"css-syntax-block-streaming-streams-a-block-past-the-threshold-and-collects-one-2"
				)
			)
		).toBe(0);
		expect(
			childCount(
				fixture(
					"css",
					"css-syntax-block-streaming-streams-a-block-past-the-threshold-and-collects-one"
				)
			)
		).toBe(4);
	});

	it("cuts a dead rule where it stands after an earlier cut in the piece", () => {
		// Sibling `@layer a` blocks fold into one piece, so a batch cuts twice in
		// it — and its own second span must name where the first cut left it.
		const src = fixture(
			"css",
			"css-syntax-block-streaming-cuts-a-dead-rule-where-it-stands-after-an-earlier-cut"
		);
		// The outer block has to stream for the fold to be the one under test.
		expect(childCount(src)).toBe(0);
		const out = minify(src);
		// Sliced, so a wrong cut reads as the mangled rule and not as the sheet.
		const at = out.indexOf(".victim");
		expect(out.slice(at, out.indexOf("}", at) + 1)).toMatchSnapshot();
	});

	it("folds no block of a layer over a streamed block of that layer", () => {
		// A streamed block is one its parent's gather never saw, so a later block
		// of its layer must not fold in front of it — that order is the cascade's.
		const src = fixture(
			"css",
			"css-syntax-block-streaming-folds-no-block-of-a-layer-over-a-streamed-block-of"
		);
		// The middle block has to stream for the gather to be the one under test.
		expect(
			childCount(
				fixture(
					"css",
					"css-syntax-block-streaming-folds-no-block-of-a-layer-over-a-streamed-block-of-2"
				)
			)
		).toBe(0);
		const out = minify(src);
		expect(out.indexOf(".one")).toBeLessThan(out.indexOf(".c0"));
		expect(out.indexOf(".c0")).toBeLessThan(out.indexOf(".three"));
	});

	it("joins the pair a gathered layer block leaves side by side", () => {
		// The gather is what makes the two neighbors, so nothing else reads them
		// as adjacent — and the sheet would join them only on a second minify.
		const src = fixture(
			"css",
			"css-syntax-block-streaming-joins-the-pair-a-gathered-layer-block-leaves-side-by"
		);
		// The outer block has to stream for the gather to be the one under test.
		expect(childCount(src)).toBe(0);
		const out = minify(src);
		expect(out).toContain(".x,.y{color:lime}");
		// Only the seam joins: the pair either side of it keeps its own block.
		expect(out).toContain(".w{color:teal}");
		expect(out).toContain(".z{color:teal}");
		expect(minify(out)).toBe(out);
	});

	it("leaves the pair at a gathered seam alone where it cannot join", () => {
		// The gather still runs; only the join at the seam is declined, so each
		// case reads as the two bodies side by side under one opener.
		const gathered = (/** @type {string} */ src) => {
			const out = minify(src);
			return out.slice(out.indexOf("@layer a{"));
		};
		// A control, so a case that stopped gathering reads apart from one that
		// stopped joining.
		expect(
			gathered(
				fixture(
					"css",
					"css-syntax-block-streaming-leaves-the-pair-at-a-gathered-seam-alone-where-it"
				)
			)
		).toMatchSnapshot();
		// Only a qualified rule lends its selectors.
		expect(
			gathered(
				fixture(
					"css",
					"css-syntax-block-streaming-leaves-the-pair-at-a-gathered-seam-alone-where-it-2"
				)
			)
		).toMatchSnapshot();
		// One selector an engine cannot parse invalidates the list it joins.
		expect(
			gathered(
				fixture(
					"css",
					"css-syntax-block-streaming-leaves-the-pair-at-a-gathered-seam-alone-where-it-3"
				)
			)
		).toMatchSnapshot();
		expect(
			gathered(
				fixture(
					"css",
					"css-syntax-block-streaming-leaves-the-pair-at-a-gathered-seam-alone-where-it-4"
				)
			)
		).toMatchSnapshot();
		// Two rules join on the block they share, which these do not.
		expect(
			gathered(
				fixture(
					"css",
					"css-syntax-block-streaming-leaves-the-pair-at-a-gathered-seam-alone-where-it-5"
				)
			)
		).toMatchSnapshot();
		// A rule whose selectors the grown list already carries says nothing more.
		expect(
			gathered(
				fixture(
					"css",
					"css-syntax-block-streaming-leaves-the-pair-at-a-gathered-seam-alone-where-it-6"
				)
			)
		).toMatchSnapshot();
	});

	it("keeps the `;` a gathered layer block ends a declaration on", () => {
		// The `}` a block ends on drops its last `;`, which a body folded in behind
		// it needs back, or the declaration runs on into what that body holds.
		const streamed = fixture(
			"css",
			"css-syntax-block-streaming-keeps-the-a-gathered-layer-block-ends-a-declaration"
		);
		expect(childCount(streamed)).toBe(0);
		const tail = (/** @type {string} */ out) => out.slice(out.indexOf("x:i"));
		const top = minify(
			fixture(
				"css",
				"css-syntax-block-streaming-keeps-the-a-gathered-layer-block-ends-a-declaration-2"
			)
		);
		expect(tail(top)).toMatchSnapshot();
		expect(minify(top)).toBe(top);
		const nested = minify(
			fixture(
				"css",
				"css-syntax-block-streaming-keeps-the-a-gathered-layer-block-ends-a-declaration-3"
			)
		);
		expect(tail(nested)).toMatchSnapshot();
		// A block written whole, in a parent that streams, folds the same way.
		const parent = (/** @type {string} */ src) => tail(minify(src));
		expect(
			childCount(
				fixture(
					"css",
					"css-syntax-block-streaming-keeps-the-a-gathered-layer-block-ends-a-declaration-4"
				)
			)
		).toBe(0);
		expect(
			parent(
				fixture(
					"css",
					"css-syntax-block-streaming-keeps-the-a-gathered-layer-block-ends-a-declaration-4"
				)
			)
		).toMatchSnapshot();
		expect(
			parent(
				fixture(
					"css",
					"css-syntax-block-streaming-keeps-the-a-gathered-layer-block-ends-a-declaration-5"
				)
			)
		).toMatchSnapshot();
		// A rule ends in its own `}`, and a `;` after it would start a selector.
		expect(
			parent(
				fixture(
					"css",
					"css-syntax-block-streaming-keeps-the-a-gathered-layer-block-ends-a-declaration-6"
				)
			)
		).toMatchSnapshot();
	});

	it("drops a prefixed list a streamed block's rules cover between them", () => {
		// The list is held as the node its parent would skip, and a streamed parent
		// assembles no body — so it has to be held as a piece instead.
		const src = fixture(
			"css",
			"css-syntax-block-streaming-drops-a-prefixed-list-a-streamed-block-s-rules-cover"
		);
		// The block has to stream for the hold to be the one under test.
		expect(childCount(src)).toBe(0);
		const out = minifyFor(src, ["firefox 120"]);
		expect(out).not.toContain("-moz-placeholder");
		// The rules covering the list are what has to outlive it.
		expect(out).toContain(
			".a::placeholder{color:red}.b::placeholder{color:#00f}"
		);
		// Nothing writes `.b::placeholder`, so the list is still the only rule
		// styling those elements and stays whichever way its block is written.
		const uncovered = fixture(
			"css",
			"css-syntax-block-streaming-drops-a-prefixed-list-a-streamed-block-s-rules-cover-2"
		);
		expect(childCount(uncovered)).toBe(0);
		expect(minifyFor(uncovered, ["firefox 120"])).toContain("-moz-placeholder");
	});

	it("drops the second of two prefixed lists a streamed block covers", () => {
		// Each list is held as its own piece, so the one a closing child belongs to
		// is found by walking past the pieces held for the others.
		const src = fixture(
			"css",
			"css-syntax-block-streaming-drops-the-second-of-two-prefixed-lists-a-streamed"
		);
		expect(childCount(src)).toBe(0);
		const out = minifyFor(src, ["firefox 120"]);
		expect(out).not.toContain("-moz-placeholder");
		// The rules covering the lists are what has to outlive them.
		expect(out).toContain(
			".a::placeholder{color:red}.b::placeholder{color:#00f}.c::placeholder{color:#0f0}.d::placeholder{color:#ff0}"
		);
	});

	it("enters a streamed rule before its children and exits after them", () => {
		const seq = walk(
			fixture(
				"css",
				"css-syntax-block-streaming-streams-a-block-past-the-threshold-and-collects-one"
			),
			{ recurseBlocks: true }
		);
		expect(seq[0]).toBe("+AtRule|0|0");
		expect(seq[seq.length - 1]).toBe("-AtRule|0|0");
		const streamed = walk(
			fixture(
				"css",
				"css-syntax-block-streaming-streams-a-block-past-the-threshold-and-collects-one-2"
			)
		);
		expect(streamed[0]).toBe("+AtRule|0|0");
		expect(streamed[streamed.length - 1]).toBe("-AtRule|0|0");
	});

	it("keeps a descriptor opaque in a streamed body", () => {
		// The block outlives the call that entered its rule, so `@property` /
		// `@function` state is restored per frame rather than around one walk.
		const value = "rgb(255,0,0)0.50px";
		expect(
			minify(
				fixture(
					"css",
					"css-syntax-block-streaming-keeps-a-descriptor-opaque-in-a-streamed-body"
				)
			)
		).toContain(`result:${value}`);
		expect(
			minify(
				fixture(
					"css",
					"css-syntax-block-streaming-keeps-a-descriptor-opaque-in-a-streamed-body-2"
				)
			)
		).toContain(`initial-value:${value}`);
	});

	it("visits a streamed block's children in source order", () => {
		// The collected walk emits every declaration and only then every child
		// rule; a streamed block emits each child as it finishes, so declarations
		// and child rules interleave the way the source has them.
		const src = fixture(
			"css",
			"css-syntax-block-streaming-visits-a-streamed-block-s-children-in-source-order"
		);
		const kinds = walk(src)
			.filter(
				(e) => e.startsWith("+Declaration|") || e.startsWith("+QualifiedRule|")
			)
			.map((e) => e.slice(1, e.indexOf("|")));
		// A declaration of the block, then a rule, then that rule's own two
		// declarations — repeating, which only source order produces.
		expect(kinds.slice(0, 8)).toEqual([
			"Declaration",
			"QualifiedRule",
			"Declaration",
			"Declaration",
			"Declaration",
			"QualifiedRule",
			"Declaration",
			"Declaration"
		]);
	});

	it("indexes a streamed block's declarations and child rules apart", () => {
		// The collected walk numbers the two lists independently (see `_walkRule`),
		// so a streamed block has to as well — not one counter running across the
		// merged source order.
		const src = fixture(
			"css",
			"css-syntax-block-streaming-visits-a-streamed-block-s-children-in-source-order"
		);
		/** @type {string[]} */
		const seen = [];
		new SourceProcessor()
			.use({
				[NodeType.Declaration]: (
					/** @type {import("../../../lib/css/syntax-parser").CssPath} */ path
				) => {
					const parent = path.parent;
					if (parent !== null && path.type(parent) === NodeType.AtRule) {
						seen.push(`d${path.index}`);
					}
				},
				[NodeType.QualifiedRule]: (
					/** @type {import("../../../lib/css/syntax-parser").CssPath} */ path
				) => seen.push(`r${path.index}`)
			})
			.process(src, { mode: "minify" });
		expect(seen.slice(0, 6)).toEqual(["d0", "r0", "d1", "r1", "d2", "r2"]);
		expect(seen[seen.length - 1]).toBe("r1799");
	});

	it("enters nested streamed blocks outermost first", () => {
		// The inner block crosses the threshold first, so the outer rule has to be
		// entered on the way in — otherwise `@supports` would be entered before the
		// `@media` holding it.
		const seq = walk(
			fixture(
				"css",
				"css-syntax-block-streaming-enters-nested-streamed-blocks-outermost-first"
			)
		);
		expect(seq[0]).toBe("+AtRule|0|0");
		expect(seq.filter((e) => e.startsWith("+AtRule|"))[1]).toBe("+AtRule|0|14");
	});

	it("reads a streamed rule's body as an empty block, not as no block", () => {
		/** @type {(src: string) => (number | null)[]} */
		const body = (src) => {
			/** @type {(number | null)[]} */
			const seen = [];
			new SourceProcessor()
				.use({
					[NodeType.AtRule]: (
						/** @type {import("../../../lib/css/syntax-parser").CssPath} */ path
					) => {
						const block = path.rangeOf(Part.block) !== null;
						seen.push(block ? path.fieldCount(Field.declarations) : null);
						seen.push(block ? path.fieldCount(Field.rules) : null);
					}
				})
				.process(src, { mode: "minify" });
			return seen;
		};
		// A streamed rule hands its children to the visitors instead of collecting
		// them, so both lists read empty — but the block itself is still there,
		// which `null` (the block-less at-rules) would deny.
		expect(
			body(
				fixture(
					"css",
					"css-syntax-block-streaming-streams-a-block-past-the-threshold-and-collects-one-2"
				)
			)
		).toEqual([0, 0]);
		expect(
			body(
				fixture(
					"css",
					"css-syntax-block-streaming-streams-a-block-past-the-threshold-and-collects-one"
				)
			)
		).toEqual([0, 4]);
		expect(
			body(
				fixture(
					"css",
					"css-syntax-block-streaming-reads-a-streamed-rule-s-body-as-an-empty-block-not-as"
				)
			)
		).toEqual([null, null]);
	});

	it("honours skipChildren() and recurseBlocks on a streamed rule", () => {
		/** @type {(opts: import("../../../lib/css/syntax-parser").CssProcessOptions, skip: boolean) => number} */
		const children = (opts, skip) => {
			let n = 0;
			new SourceProcessor()
				.use({
					[NodeType.AtRule]: (
						/** @type {import("../../../lib/css/syntax-parser").CssPath} */ path
					) => {
						if (skip) path.skipChildren();
					},
					[NodeType.QualifiedRule]: () => n++
				})
				.process(
					fixture(
						"css",
						"css-syntax-block-streaming-streams-a-block-past-the-threshold-and-collects-one-2"
					),
					opts
				);
			return n;
		};
		expect(children({}, true)).toBe(0);
		expect(children({}, false)).toBe(1800);
		expect(children({ recurseBlocks: false }, false)).toBe(0);
	});

	it("prints a streamed block as the collected printer would", () => {
		// The fixture is already minimal, so the whole output is known: opener,
		// every child in source order, closer — and no `;` before the `}`.
		expect(
			minify(
				fixture(
					"css",
					"css-syntax-block-streaming-streams-a-block-past-the-threshold-and-collects-one-2"
				)
			)
		).toBe(`@media screen{${BIG}}`);
		expect(
			minify(
				fixture(
					"css",
					"css-syntax-block-streaming-enters-nested-streamed-blocks-outermost-first"
				)
			)
		).toBe(`@media screen{@supports(display:grid){${BIG}}}`);
		// Children printing one block join into a selector list, so the streamed
		// path has to reach the list a collected one does rather than the input.
		/** @type {(n: number) => string} */
		const joined = (n) =>
			`.root{color:red;${Array.from({ length: n }, (_, i) => `& .n${i}`)
				.sort()
				.join(",")}{color:red}}`;
		const children = fixture(
			"css",
			"css-syntax-block-streaming-prints-a-streamed-block-as-the-collected-printer-would"
		);
		expect(childCount(children, NodeType.QualifiedRule)).toBe(0);
		expect(minify(children)).toBe(joined(2341));
	});

	it("reads a streamed rule's prelude in terms of what encloses it", () => {
		// `from` is the `0%` a keyframe selector means only inside `@keyframes`, so the
		// opener has to be printed with the whole path bound, not just the rule. A block
		// per rule, so what is pinned is the prelude, not the sibling merge.
		const nested = repeat(3000, (i) => `& .x${i}{top:${i + 1}px}`);
		expect(
			childCount(
				fixture(
					"css",
					"css-syntax-block-streaming-reads-a-streamed-rule-s-prelude-in-terms-of-what"
				),
				NodeType.QualifiedRule
			)
		).toBe(0);
		expect(
			minify(
				fixture(
					"css",
					"css-syntax-block-streaming-reads-a-streamed-rule-s-prelude-in-terms-of-what"
				)
			)
		).toBe(`@keyframes k{0%{${nested}}}`);
		// `to` is already shorter than the `100%` it names, and a `.from` selector
		// outside `@keyframes` is a class like any other.
		expect(
			minify(
				fixture(
					"css",
					"css-syntax-block-streaming-reads-a-streamed-rule-s-prelude-in-terms-of-what-2"
				)
			)
		).toBe(`@keyframes k{to{${nested}}}`);
		expect(
			minify(
				fixture(
					"css",
					"css-syntax-block-streaming-reads-a-streamed-rule-s-prelude-in-terms-of-what-3"
				)
			)
		).toBe(`.from{${nested}}`);
	});

	it("falls back past the depth the frame table holds", () => {
		// Deeper than `_STREAM_MAX_DEPTH`, where a block is materialized instead of
		// streamed; the levels above still stream, so the two have to meet. `@media m0`
		// and not a feature query: the point here is the nesting, not the prelude.
		const depth = 70;
		const open = repeat(depth, (i) => `@media m${i}{`);
		const close = repeat(depth, () => "}");
		expect(
			minify(
				fixture(
					"css",
					"css-syntax-block-streaming-falls-back-past-the-depth-the-frame-table-holds-2"
				)
			)
		).toBe(`${open}${BIG}${close}`);
	});

	it("keeps only the last of a streamed block's identical declarations", () => {
		// Reached by taking the earlier one back out of the output, since a streamed
		// block cannot look ahead. The duplicate is 3000 child rules from its match, so
		// this is the whole block agreeing, not a run of adjacent declarations.
		const middle = repeat(3000, (i) => `& .m${i}{top:${i + 1}px}`);
		const src = fixture(
			"css",
			"css-syntax-block-streaming-keeps-only-the-last-of-a-streamed-block-s-identical"
		);
		expect(childCount(src, NodeType.QualifiedRule)).toBe(0);
		expect(minify(src)).toBe(`.root{${middle}color:red}`);
	});

	it("takes back only its own output when it drops the last `;`", () => {
		// The `;` a `}` makes redundant is dropped by walking back over the pieces
		// the block emitted, past the empty one a later duplicate took back. What
		// stands before the block keeps its own separator.
		const mid = repeat(3000, (i) => `& .m${i}{top:${i + 1}px}`);
		const src = fixture(
			"css",
			"css-syntax-block-streaming-takes-back-only-its-own-output-when-it-drops-the-last"
		);
		expect(childCount(src, NodeType.QualifiedRule)).toBe(0);
		expect(minify(src)).toBe(`.root{lead:1;${mid}dup:2}`);
	});

	it("writes a streamed block's children straight through when beautifying", () => {
		// A streamed block emits each child as it finishes rather than collecting
		// them, so the order it writes them in is the order they were parsed.
		const out = new SourceProcessor().process(
			fixture(
				"css",
				"css-syntax-block-streaming-writes-a-streamed-block-s-children-straight-through"
			),
			{ mode: "beautify" }
		).code;
		expect(out).toContain(
			"  .z1 {\n    left: 0;\n  }\n  .z2 {\n    left: 0;\n  }"
		);
	});

	it("declines to stream a block a longhand family could still merge in", () => {
		// The merge needs every declaration at once, so a block holding no child
		// rule is never streamed however far past the threshold it grows.
		const src = fixture(
			"css",
			"css-syntax-block-streaming-declines-to-stream-a-block-a-longhand-family-could"
		);
		/** @type {number | null} */
		let declared = null;
		let seen = false;
		new SourceProcessor()
			.use({
				[NodeType.QualifiedRule]: (
					/** @type {import("../../../lib/css/syntax-parser").CssPath} */ path
				) => {
					if (seen) return;
					seen = true;
					declared =
						path.rangeOf(Part.block) === null
							? null
							: path.fieldCount(Field.declarations);
				}
			})
			.process(src, { mode: "minify" });
		// Collected, so it still reports every declaration it holds — a streamed
		// block would report none, and the merge below would be lost with them.
		expect(declared).toBe(9004);
		expect(minify(src)).toContain("margin:1px 2px 3px 4px");
	});

	it("keeps the comments a streamed run carries through", () => {
		expect(
			minify(
				fixture(
					"css",
					"css-syntax-block-streaming-keeps-the-comments-a-streamed-run-carries-through"
				)
			)
		).toBe(`/*! keep */@media a{${BIG}}/*! tail */`);
	});

	it("leaves no state behind for the next parse", () => {
		const src = fixture(
			"css",
			"css-syntax-block-streaming-leaves-no-state-behind-for-the-next-parse"
		);
		let seen = 0;
		let throwAt = -1;
		const sp = new SourceProcessor().use({
			[NodeType.QualifiedRule]: () => {
				if (++seen === throwAt) throw new Error("boom");
			}
		});
		const plain = walk(src);
		sp.process(
			fixture(
				"css",
				"css-syntax-block-streaming-streams-a-block-past-the-threshold-and-collects-one-2"
			),
			{}
		);
		expect(walk(src)).toEqual(plain);
		// Part-way through the streamed block, so the frame depth is unwound from
		// inside the walk rather than at the closing `}`.
		seen = 0;
		throwAt = 500;
		expect(() =>
			sp.process(
				fixture(
					"css",
					"css-syntax-block-streaming-streams-a-block-past-the-threshold-and-collects-one-2"
				),
				{}
			)
		).toThrow("boom");
		throwAt = -1;
		expect(walk(src)).toEqual(plain);
	});
});

describe("CssSyntax — minify comment preservation", () => {
	it("ignores `skip` while printing (every node is needed for serialization)", () => {
		// A prelude/type skip would drop selector or value nodes; printing must
		// override it so the minified output stays complete.
		const out = new SourceProcessor().process(
			fixture(
				"css",
				"css-syntax-minify-comment-preservation-ignores-skip-while-printing-every-node-is"
			),
			{
				mode: "minify",
				skip: {
					selectorPrelude: true,
					types: buildSkipSet([NodeType.Ident])
				}
			}
		).code;
		expect(out).toMatchSnapshot();
	});
});

describe("CssSyntax — minify token-boundary safety", () => {
	/**
	 * @param {string} src css source
	 * @returns {string} the minified serialization
	 */
	const min = (src) =>
		new SourceProcessor().process(src, { mode: "minify" }).code;

	// Printed as written and left open, the `}` the rule ends on is read inside
	// what is open — in Chromium a custom property is then lost whole, and each
	// pass writes another `}`. So what the input left open is closed once.
	it("leaves a custom property's value the input ran out in as written", () => {
		// The engine keeps such a value as written, open. A `}` printed after it
		// would land inside, so none is: the input ended there, and so does this.
		const cases = [
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-2"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-2"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-3"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-3"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-4"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-4"
				)
			],
			// §5.4.8 ends a block only on its own closer; `]` is a token in `(`.
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-5"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-5"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-6"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-6"
				)
			],
			// Read off the children: the string ends on the closer's character.
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-7"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-7"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-8"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-8"
				)
			],
			// A comment the input ran out in, kept, is left open with it; one that
			// only looks like it ends on a `)` does not close the function.
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-9"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-9"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-10"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-10"
				)
			],
			// What the minifier drops at the end still leaves the rest open.
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-11"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-12"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-13"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-14"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-15"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-16"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-17"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-17"
				)
			],
			// Closed, the value is the minifier's, and so is the rule's `}`.
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-18"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-19"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-20"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-19"
				)
			],
			// §4.3.7: an escape the input ran out of is a token the engine rewrites,
			// and writes back closed — as this does.
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-21"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-22"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-23"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-24"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-25"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-25"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-26"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-27"
				)
			],
			// Text the rule's block holds that is no declaration is closed: the
			// engine keeps none of it.
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-28"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-29"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-30"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-31"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-32"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-33"
				)
			],
			// A url is closed before it is folded, not instead.
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-34"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-35"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-36"
				),
				fixture(
					"css",
					"css-syntax-path-reads-on-every-node-kind-reads-a-block-s-start-and-end-only-on-a-2"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-37"
				),
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-38"
				)
			]
		];
		for (const [source, expected] of cases) {
			expect({ source, printed: min(source) }).toEqual({
				source,
				printed: expected
			});
		}
		// Left open, the value keeps the mappings it has closed.
		/**
		 * @param {string} sheet css source
		 * @returns {{ code: string, map: SourceMap }} the printed sheet and its map
		 */
		const mapped = (sheet) =>
			new SourceProcessor().process(sheet, {
				mode: "minify",
				source: "s.css",
				content: sheet
			});
		const open = mapped(
			fixture(
				"css",
				"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-41"
			)
		);
		expect(open.code).toMatchSnapshot();
		expect(open.map.mappings).toBe(
			mapped(
				fixture(
					"css",
					"css-syntax-minify-token-boundary-safety-leaves-a-custom-property-s-value-the-42"
				)
			).map.mappings
		);
	});
});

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

describe("CssSyntax — the memo of which properties' order matters", () => {
	it("starts again once a sheet of made-up names fills it, and still folds", () => {
		// One longhand walked back past more names than the memo holds.
		const css = fixture(
			"css",
			"css-syntax-the-memo-of-which-properties-order-matters-starts-again-once-a-sheet"
		);
		/**
		 * @param {string} src css source
		 * @returns {string} the minified serialization
		 */
		const min = (src) =>
			new SourceProcessor().process(src, { mode: "minify" }).code;
		const first = min(css);
		expect(first.startsWith("a{margin:1px 0 0;x0:1;")).toBe(true);
		expect(first.endsWith(";x32999:1}")).toBe(true);
		expect(min(css)).toBe(first);
	});
});

describe("CssSyntax — print modes", () => {
	it("chooses string quotes like Prettier without rewriting escapes", async () => {
		const prettier = require("prettier");
		const source = fixture("css", "beautify-string-quotes");
		const { code } = new SourceProcessor().process(source, {
			mode: "beautify"
		});
		expect(code).toBe(await prettier.format(source, { parser: "css" }));
		expect(code).toContain("\\Abc4 foo \\n");
	});

	it("normalizes generic header strings and preserves opaque values", () => {
		const source = fixture("css", "beautify-string-quotes-opaque");
		const { code } = new SourceProcessor().process(source, {
			mode: "beautify"
		});
		expect(code).toContain("@charset 'windows-1252';");
		expect(code).toContain('@unknown "authored";');
		expect(code).toContain('@unknown ("authored");');
		expect(code).toContain('@import "file.css";');
		expect(code).toContain('@namespace svg "http://www.w3.org/2000/svg";');
		expect(code).toContain("initial-value: 'authored';");
		expect(code).toContain("result: 'authored';");
		expect(code).toContain("--text: 'authored';");
		expect(code).toContain("var(--text, 'authored')");
		expect(code).toContain("token: { 'authored' };");
		expect(code).toContain('@supports (content: "authored")');
		expect(code).toContain('a[title="hello"]');
	});

	it("keeps legacy IE filter strings opaque", async () => {
		const prettier = require("prettier");
		const source = fixture(
			"css",
			"prettier-tests-format-css-ie-filters-ie-filters-css-373a5b19f026"
		);
		const { code } = new SourceProcessor().process(source, {
			mode: "beautify"
		});
		expect(code).toBe(await prettier.format(source, { parser: "css" }));
	});

	it("preserves string continuations while changing their quotes", () => {
		const source = fixture("css", "beautify-string-quotes-continuations");
		const { code } = new SourceProcessor().process(source, {
			mode: "beautify"
		});
		for (const newline of ["\n", "\r\n", "\r", "\f"]) {
			expect(code).toContain('"a\\' + newline + 'b"');
		}
	});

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
		expect(direct.code).toContain('font-family: "Open Sans";');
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

	it("normalizes number spelling like Prettier without rounding", async () => {
		const prettier = require("prettier");
		const source = fixture("css", "beautify-number-spelling");
		const { code } = new SourceProcessor().process(source, {
			mode: "beautify"
		});
		expect(code).toBe(await prettier.format(source, { parser: "css" }));
		expect(code).toContain("1.234567890123456789px");
	});

	it("preserves numeric token kinds and opaque spelling", () => {
		const source = fixture("css", "beautify-number-spelling-opaque");
		const { code } = new SourceProcessor().process(source, {
			mode: "beautify"
		});
		expect(code).toContain("z-index: 1.0;");
		expect(code).toContain("grid-row: 1.0;");
		expect(code).toContain("initial-value: .5000px;");
		expect(code).toContain("result: .5000px;");
		expect(code).toContain("--number: .5000 1E+002;");
		expect(code).toContain("var(--width, .5000px)");
		expect(code).toContain("token: { .5000 1E+002 };");
		expect(code).toContain('content: ".5000 1E+002";');
		expect(code).toContain("calc(-0px + +0.5px)");
		expect(code).toContain("exponent-unit: 1e0e3 1e0e+1 1e0E3 1e0E+1;");
		expect(code).toContain("repeat(1.0, 1fr)");
		expect(code).toContain("@supports (z-index: 1.0) and (width: 1px)");
		expect(code).toContain("@media (min-width: 0.5em)");
		expect(code).toContain("@unknown .5000 1E+002;");
		expect(code).toContain("system: fixed 1.0;");
		expect(code).toContain('pad: 2.0 "0";');
		expect(code).toContain("nice: 1.0;");
		expect(code).toContain("base-palette: 1.0;");
		expect(code).toContain("override-colors: 1.0 red;");
	});

	it("preserves grid source rows like Prettier", async () => {
		const prettier = require("prettier");
		const source = fixture("css", "beautify-grid-source-rows");
		for (const tabWidth of [2, 4]) {
			const options = {
				mode: /** @type {const} */ ("beautify"),
				printWidth: 120,
				tabWidth
			};
			expect(new SourceProcessor().process(source, options).code).toBe(
				await prettier.format(source, {
					parser: "css",
					printWidth: 120,
					tabWidth
				})
			);
		}
	});

	it("preserves grid rows when visitors change track names", () => {
		const source = fixture("css", "beautify-grid-source-rows");
		const options = { mode: /** @type {const} */ ("beautify") };
		const processor = new SourceProcessor().use({
			[NodeType.Ident]: (path) => {
				if (path.value() === "main-start") path.setValue("content-start");
			}
		});
		const ordinary = new SourceProcessor().process(source, options).code;
		expect(processor.process(source, options).code).toBe(
			ordinary.replace("main-start", "content-start")
		);
	});

	it("keeps opaque grid contents and form feeds outside row layout", () => {
		const source = fixture("css", "beautify-grid-source-rows-opaque");
		const { code } = new SourceProcessor().process(source, {
			mode: "beautify"
		});
		expect(code).toContain("grid-template-rows: 10px 20px;");
		expect(code).toContain('--grid: "a"\n "b";');
		expect(code).toContain("grid-template-rows: 1fr, 2fr;");
		expect(code).toContain("/*! first\nsecond */");
	});

	it("does not borrow source rows for inserted grid tracks", () => {
		const source = fixture("css", "beautify-grid-source-rows-opaque");
		const { code } = new SourceProcessor()
			.use({
				[NodeType.Declaration]: (path) => {
					if (path.name() === "grid-template-columns") {
						path.insert(Field.value, "3fr");
					}
				}
			})
			.process(source, { mode: "beautify" });
		expect(code).toContain("grid-template-columns: 1fr 2fr 3fr;");
	});

	it("does not borrow source rows for moved grid tracks", () => {
		const source = fixture("css", "beautify-grid-source-rows");
		const { code } = new SourceProcessor()
			.use({
				[NodeType.Declaration]: (path) => {
					if (path.name() === "grid-template-areas") {
						path.insert(Field.value, path.child(0));
					}
				}
			})
			.process(source, { mode: "beautify" });
		expect(code).toContain(
			'grid-template-areas: "main   sidebar" "footer footer" "header header";'
		);
	});

	it("preserves gaps around a nested streamed block", () => {
		const source = fixture("css", "beautify-declaration-source-gaps-streamed");
		for (const tabWidth of [2, 4]) {
			const { code } = new SourceProcessor().process(source, {
				mode: "beautify",
				tabWidth
			});
			const indentation = " ".repeat(tabWidth);
			expect(code).toContain(`\n\n${indentation}@media print {`);
			expect(code).toContain(`}\n\n${indentation}padding: 0;`);
		}
	});

	it("preserves declaration gaps when visitors change value lengths", () => {
		const source = fixture("css", "beautify-declaration-source-gaps");
		const options = { mode: /** @type {const} */ ("beautify") };
		const processor = new SourceProcessor().use({
			[NodeType.Ident]: (path) => {
				if (path.value() === "red") path.setValue("rebeccapurple");
			}
		});
		const ordinary = new SourceProcessor().process(source, options).code;
		expect(processor.process(source, options).code).toBe(
			ordinary.replace(/red/g, "rebeccapurple")
		);
	});

	it("trims URL padding without changing escaped content", () => {
		const source = fixture("css", "beautify-url-padding-escapes");
		const options = { mode: /** @type {const} */ ("beautify") };
		const processor = new SourceProcessor();
		const { code } = processor.process(source, options);
		expect(code).toContain("url(\\66 oo\\ bar\\ )");
		expect(code).toContain("url(https://example.com/\\ \\ .jpg)");
		expect(code).toContain("url(   https://example.com/\\)\\).jpg   )");
		expect(code).toContain("--raw: url(  untouched.png  )");
		expect(processor.process(code, options).code).toBe(code);
	});

	it("matches Prettier's remaining URL padding and declaration gaps", async () => {
		const prettier = require("prettier");
		const source = fixture(
			"css",
			"prettier-tests-format-css-url-url-css-818134fb3608"
		);
		const options = { mode: /** @type {const} */ ("beautify") };
		const { code } = new SourceProcessor().process(source, options);
		expect(code).toBe(await prettier.format(source, { parser: "css" }));
	});

	it("retains printer repairs and discarded comments around escaped URLs", () => {
		const processor = new SourceProcessor();
		const options = {
			mode: /** @type {const} */ ("beautify"),
			transforms: { comments: false }
		};
		const repaired = processor.process(
			fixture("css", "beautify-escaped-url-printed-repair"),
			options
		).code;
		expect(repaired).toContain("fn(123)");
		expect(processor.process(repaired, options).code).toBe(repaired);
		const withoutComment = processor.process(
			fixture("css", "beautify-escaped-url-comment-gap"),
			options
		).code;
		expect(withoutComment).not.toContain("/* removed */");
		expect(processor.process(withoutComment, options).code).toBe(
			withoutComment
		);
	});

	it("preserves authored layout around escaped URL parentheses", () => {
		const source = fixture(
			"css",
			"prettier-tests-format-css-url-url-css-818134fb3608"
		);
		const processor = new SourceProcessor();
		const options = { mode: /** @type {const} */ ("beautify") };
		const { code } = processor.process(source, options);
		expect(code).toContain(
			"  background: no-repeat url(https://example.com/\\)\\).jpg),\n    no-repeat url(https://example.com/\\(\\(.jpg),"
		);
		expect(code).toContain(
			"    no-repeat url(foo.woff2?foo=rgb\\(255,255,0\\))\n    no-repeat url("
		);
		expect(processor.process(code, options).code).toBe(code);
	});

	it("keeps simple comma items together without splitting opaque contents", () => {
		const source = fixture("css", "beautify-declaration-comma-lists");
		const { code } = new SourceProcessor().process(source, {
			mode: "beautify"
		});
		expect(code).toContain("  font-family: Arial, sans-serif;\n");
		expect(code).toContain('  content: "first, quoted", "second, quoted";\n');
		expect(code).toContain("url(data:image/svg+xml;base64,AAAA),");
		expect(code).toContain('url("/path/with,comma.svg");');
	});

	it("prints comma-separated shadow values on separate lines", () => {
		const source = fixture(
			"css",
			"prettier-tests-format-css-fill-value-fill-css-484b4496e1ff"
		);
		const processor = new SourceProcessor();
		const options = { mode: /** @type {const} */ ("beautify") };
		const { code } = processor.process(source, options);
		expect(code).toContain(
			".SearchBox {\n  box-shadow:\n    0 1rem 6rem rgba(0, 0, 0, 0.18),\n    0 0.3rem 1rem rgba(0, 0, 0, 0.17);\n}"
		);
		expect(processor.process(code, options).code).toBe(code);
	});

	it("keeps CSS module composes values on one line", () => {
		const source = fixture(
			"css",
			"prettier-tests-format-css-composes-composes-css-cbf503f94b68"
		);
		expect(
			new SourceProcessor().process(source, {
				mode: "beautify",
				printWidth: 40
			}).code
		).toBe(source);
	});

	it("keeps single-line grid tracks together", () => {
		const source = fixture(
			"css",
			"prettier-tests-format-css-grid-grid-css-e0eac9a9604e"
		);
		expect(
			new SourceProcessor().process(source, { mode: "beautify" }).code
		).toContain(
			"grid-template-columns: minmax(1em, 1fr) minmax(1em, 80ch) minmax(1em, 1fr);"
		);
	});

	it("fills long declaration values at component boundaries", () => {
		const source = fixture(
			"css",
			"prettier-tests-format-css-fill-value-fill-css-484b4496e1ff"
		);
		const processor = new SourceProcessor();
		const options = { mode: /** @type {const} */ ("beautify") };
		const { code } = processor.process(source, options);
		expect(code).toContain(
			".this-will-wrap-correctly {\n  background: transparent url(/long/path/to/dummy-image.svg) 1000px center\n    no-repeat;\n}"
		);
		expect(processor.process(code, options).code).toBe(code);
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
	/** @import { CssEnvironment } from "../../../lib/css/syntax-parser" */

	/**
	 * @param {string} css a stylesheet
	 * @param {CssEnvironment=} environment the target's CSS abilities
	 * @returns {string} its minified serialization
	 */
	const minify = (css, environment) =>
		new SourceProcessor().process(css, { mode: "minify", environment }).code;

	it("keeps invalid CSS-wide values and substitution token streams", () => {
		const out = minify(fixture("css", "minify-border-radius-substitution"));
		expect(out).toContain(".a{border-radius:inherit/inherit}");
		expect(out).toContain(".b{border-radius:initial/initial}");
		expect(out).toContain(".c{border-radius:var(--x)var(--x)/1px 1px}");
		expect(out).toContain(".d{border-radius:1px 1px/var(--x)var(--x)}");
		expect(out).toContain(
			".e{border-radius:var(--x)var(--x)/var(--x)var(--x)}"
		);
	});

	it.each(["chrome 30", "safari 8"])(
		"lowers adjacent text-decoration declarations once for %s",
		(browser) => {
			const source = fixture("css", "minify-legacy-text-decoration");
			const out = minifyFor(source, [browser]);
			const overridden = out.slice(out.indexOf(".e{"), out.indexOf(".f{"));
			expect(minifyFor(overridden, [browser])).toBe(overridden);
			const stable = out.slice(0, out.indexOf(".e{"));
			expect(minifyFor(stable, [browser])).toBe(stable);
			expect(out).toContain("text-decoration-color:red!important");
			expect(out).toContain("text-decoration-color:blue");
			expect(out).toContain("text-decoration-color:#d4896e");
			const fallback = out.slice(out.indexOf(".h{"), out.indexOf(".i{"));
			expect(fallback).toContain("text-decoration-color:red");
			expect(fallback).not.toContain("text-decoration-color:#d4896e");
			if (browser === "safari 8") {
				expect(out).toContain("-webkit-text-decoration-color:#d4896e");
				expect(out).toContain("-webkit-text-decoration-color:green");
				expect(out).toContain(
					".i{text-decoration:underline;-webkit-text-decoration-color:red;"
				);
				expect(out).toContain(
					"text-decoration-color:#d4896e;-webkit-text-decoration-color:#d4896e;"
				);
				const earlier = out.slice(out.indexOf(".k{"));
				expect(earlier).toContain(
					".k{text-decoration:underline;-webkit-text-decoration-color:red"
				);
				expect(earlier).not.toContain("-webkit-text-decoration-color:green");
			}
		}
	);

	it("keeps lowered duplicate declarations when dead-rule removal is off", () => {
		const source = fixture("css", "minify-legacy-text-decoration").split(
			"\n"
		)[0];
		expect(
			minifyForWith(source, ["chrome 30"], { removeDeadRules: false })
		).toBe(
			".a{text-decoration:underline;text-decoration-color:red;text-decoration-color:red}"
		);
	});

	// Each case below is one a real stylesheet of the comparison corpus wrote,
	// and each is held to its own output as well: a second minify adds nothing.
	describe("what a wider corpus found", () => {
		it("shortens a number the same once the searches it keeps fill up", () => {
			const widths = fixture(
				"css",
				"css-syntax-minify-the-value-transforms-rejection-paths-what-a-wider-corpus-found-104"
			);
			const once = minify(widths);
			expect(once).toContain(".a4999{width:714.2857143em}");
			expect(minify(widths)).toBe(once);
		});
	});

	describe("a rule an identical later sibling makes dead", () => {
		it("drops it across a streamed block, written straight out", () => {
			const out = minify(
				fixture(
					"css",
					"css-syntax-minify-the-value-transforms-rejection-paths-a-rule-an-identical-later-26"
				)
			);
			expect(out.match(/\.a\{top:0\}/g)).toHaveLength(1);
			// The surviving copy is the last one: an earlier one would be read where
			// the later is, which is what a rule between them can override.
			expect(out.endsWith(".a{top:0}}")).toBe(true);
		});
	});

	describe("a named layer block a later sibling opens again", () => {
		it("gathers past enough nodes to stream the block", () => {
			let filler = "";
			for (let i = 0; i < 3400; i++) filler += `.f${i}{top:${i + 1}px}`;
			const out = minify(
				fixture(
					"css",
					"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-24"
				)
			);
			expect(
				out.startsWith("@media all{@layer x{a{color:red}c{color:lime}}")
			).toBe(true);
			expect(out.endsWith(`${filler}}`)).toBe(true);
		});

		it("gathers past enough nodes to stream, but not past that layer again", () => {
			const css = fixture(
				"css",
				"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-25"
			);
			expect(minify(css)).toBe(css);
		});

		it("gathers past a string that only looks like it opens the layer", () => {
			// The gather reads a streamed node's printed text, where a `@layer` inside
			// a string is a value rather than an at-rule nothing may fold across.
			const out = minify(
				fixture(
					"css",
					"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-26"
				)
			);
			expect(
				out.startsWith("@media all{@layer x{a{color:red}c{color:lime}}")
			).toBe(true);
		});

		it("joins the rules a streamed block writes side by side", () => {
			// A block over the threshold writes its children straight out rather than
			// assembling a body, which is where `_mergeAdjacentRules` would join them.
			let filler = "";
			for (let i = 0; i < 3400; i++) filler += `.f${i}{top:${i + 1}px}`;
			const block = "{color:red;outline:1px solid blue}";
			expect(
				minify(
					fixture(
						"css",
						"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-27"
					)
				)
			).toBe(`@media all{${filler}a:hover,b:hover${block}}`);
			// A declaration is read at its own place, so it parts the run — as it does
			// in a block whose body is assembled in one go.
			const parted = fixture(
				"css",
				"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-28"
			);
			expect(minify(parted)).toBe(parted);
		});

		it("gathers past a rule that writes a layer of its own", () => {
			// Only a write into the very same layer fixes where this one's rules go:
			// two layers that are not one are ordered where each was first named.
			const out = minify(
				fixture(
					"css",
					"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-29"
				)
			);
			expect(
				out.startsWith("@media all{@layer x{a{color:red}c{color:lime}}")
			).toBe(true);
		});

		it("gathers past a rule that writes a layer under it", () => {
			// A layer's own declarations outrank its sublayers whichever side of them
			// they are written, so writing into `x.sub` does not pin `x`.
			const out = minify(
				fixture(
					"css",
					"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-30"
				)
			);
			expect(
				out.startsWith("@media all{@layer x{a{color:red}c{color:lime}}")
			).toBe(true);
		});

		it("gathers past a rule that writes the layer above it", () => {
			const out = minify(
				fixture(
					"css",
					"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-31"
				)
			);
			expect(
				out.startsWith("@media all{@layer x.k{a{color:red}c{color:lime}}")
			).toBe(true);
		});

		it("gathers past a streamed block that writes another layer", () => {
			let filler = "";
			for (let i = 0; i < 3400; i++) filler += `.f${i}{top:${i + 1}px}`;
			const out = minify(
				fixture(
					"css",
					"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-32"
				)
			);
			expect(
				out.startsWith("@media all{@layer a{.x{color:red}.y{color:#00f}}")
			).toBe(true);
			expect(out.endsWith(`@layer a.b{${filler}}}`)).toBe(true);
		});

		it("gathers past a streamed block of another layer at the sheet's own level", () => {
			let filler = "";
			for (let i = 0; i < 10200; i++) filler += `.f${i}{top:${i + 1}px}`;
			const out = minify(
				fixture(
					"css",
					"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-33"
				)
			);
			expect(out.startsWith("@layer a{.x{color:red}.y{color:#00f}}")).toBe(
				true
			);
			expect(out.endsWith(`@layer a.b{${filler}}`)).toBe(true);
		});

		it("gathers a block big enough to stream into the one before it", () => {
			// A block whose layer a sibling already opened is held rather than
			// streamed, so the gather still reads its body whole and all three land
			// in the block the layer was opened in, in the order they were written.
			let filler = "";
			for (let i = 0; i < 3400; i++) filler += `.f${i}{top:${i + 1}px}`;
			const css = fixture(
				"css",
				"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-34"
			);
			expect(minify(css)).toBe(
				`@media all{@layer a{.x{color:red}${filler}.y{color:#00f}}}`
			);
		});

		it("holds a block big enough to stream whatever the one before it holds", () => {
			// Which blocks gather must not turn on what the first of them carries:
			// an empty block declares where the layer sits and gathers the same.
			let filler = "";
			for (let i = 0; i < 10200; i++) filler += `.f${i}{top:${i + 1}px}`;
			expect(
				minify(
					fixture(
						"css",
						"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-35"
					)
				)
			).toBe(`@layer u{@layer a{${filler}}}`);
		});

		it("gathers a run of blocks each big enough to stream", () => {
			let one = "";
			for (let i = 0; i < 10200; i++) one += `.f${i}{top:${i + 1}px}`;
			let two = "";
			for (let i = 0; i < 10200; i++) two += `.g${i}{left:${i + 1}px}`;
			expect(
				minify(
					fixture(
						"css",
						"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-36"
					)
				)
			).toBe(`@layer u{@layer a{${one}${two}}}`);
		});

		it("reads the name of a block big enough to stream past a comment", () => {
			// The name is read off the source, where a comment stands wherever a
			// space may — and the name itself carries no whitespace.
			let filler = "";
			for (let i = 0; i < 3400; i++) filler += `.f${i}{top:${i + 1}px}`;
			expect(
				minifyFor(
					fixture(
						"css",
						"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-37"
					)
				)
			).toBe(`@layer u{@layer a{.q{top:0}${filler}}}`);
			expect(
				minifyFor(
					fixture(
						"css",
						"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-38"
					)
				)
			).toBe(`@layer u{@layer a.b{.q{top:0}${filler}}}`);
		});

		it("leaves a block big enough to stream where rules are not merged", () => {
			const css = fixture(
				"css",
				"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-39"
			);
			expect(minifyForWith(css, ["chrome 120"], { mergeRules: false })).toBe(
				css
			);
		});

		it("leaves an anonymous block big enough to stream alone", () => {
			// `@layer {` is a layer of its own, so a second one gathers with nothing.
			let filler = "";
			for (let i = 0; i < 10200; i++) filler += `.f${i}{top:${i + 1}px}`;
			expect(
				minify(
					fixture(
						"css",
						"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-40"
					)
				)
			).toBe(`@layer u{@layer{}@layer{${filler}}}`);
		});

		it("leaves a block big enough to stream that names another layer", () => {
			let filler = "";
			for (let i = 0; i < 10200; i++) filler += `.f${i}{top:${i + 1}px}`;
			expect(
				minify(
					fixture(
						"css",
						"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-41"
					)
				)
			).toBe(`@layer u{@layer a{.q{top:0}}@layer b{${filler}}}`);
		});

		it("gathers a dotted layer a block big enough to stream repeats", () => {
			let filler = "";
			for (let i = 0; i < 10200; i++) filler += `.f${i}{top:${i + 1}px}`;
			expect(
				minify(
					fixture(
						"css",
						"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-42"
					)
				)
			).toBe(`@layer u{@layer a.b.c{.q{top:0}${filler}}}`);
		});

		it("gathers into a streamed block that is its layer's first at that depth", () => {
			// Nothing recorded the layer before the streamed block did, so the record
			// its `}` opens is the one the later block folds into.
			let filler = "";
			for (let i = 0; i < 3400; i++) filler += `.f${i}{top:${i + 1}px}`;
			const css = fixture(
				"css",
				"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-43"
			);
			expect(minify(css)).toBe(`@media all{@layer a{${filler}.y{color:#00f}}}`);
		});

		it("gathers the same way for a block the sheet itself holds", () => {
			let filler = "";
			for (let i = 0; i < 10200; i++) filler += `.f${i}{top:${i + 1}px}`;
			const css = fixture(
				"css",
				"css-syntax-minify-the-value-transforms-rejection-paths-a-named-layer-block-a-44"
			);
			expect(minify(css)).toBe(
				`@layer a{.x{color:red}${filler}.y{color:#00f}}`
			);
		});
	});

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

describe("CssSyntax minify — vendor prefixes (at-rules)", () => {
	it("drops a prefixed spelling its twin makes dead past enough nodes to stream", () => {
		// Once the block streams, its children go straight out, so the twin is held
		// as the piece written rather than as the node its parent would assemble.
		let filler = "";
		for (let i = 0; i < 3400; i++) filler += `.f${i}{top:${i + 1}px}`;
		const out = minifyFor(
			fixture(
				"css",
				"css-syntax-minify-vendor-prefixes-at-rules-drops-a-prefixed-spelling-its-twin"
			),
			["chrome 120"]
		);
		// The whole of it, not its ends: a filler rule the stream lost or reordered
		// in between is what this is here to catch.
		expect(out).toBe(`@media all{${filler}::placeholder{color:red}}`);
	});
});

describe("CssSyntax minify — the list a joined at-rule's seam leaves", () => {
	it("orders the list a gathered block big enough to stream leaves", () => {
		let filler = "";
		for (let i = 0; i < 10200; i++) filler += `.f${i}{top:${i + 1}px}`;
		expect(
			minifyFor(
				fixture(
					"css",
					"css-syntax-minify-the-list-a-joined-at-rule-s-seam-leaves-orders-the-list-a-6"
				)
			)
		).toBe(`@layer a{.a,.b{top:0}${filler}}`);
	});
});

// The tokenizer's corpus through the other print mode: beautifying had none of
// its own, and it is what a consumer reads, so its output is snapshotted.
describe("CssSyntax — beautifying the parsing corpus", () => {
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

	for (const [name, code] of cases) {
		it(`should beautify "${name}"`, () => {
			const beautified = print(code, "beautify");
			expect(beautified).toMatchSnapshot();
			// The printer has to accept what it wrote: beautifying is a fixed point.
			expect(print(beautified, "beautify")).toBe(beautified);
		});
	}

	// Canonical casing can expose duplicate declarations; equivalent string
	// quotes can also tie for shortest. Record both spellings in those cases.
	const distinctMinifiedForms = new Set([
		"function.css",
		"urls.css",
		"values.css"
	]);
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

describe("SourceProcessor — renderEmbeddedSource over a data: url", () => {
	/**
	 * @param {string} sheet the stylesheet
	 * @param {import("../../../lib/css/syntax-parser").EmbeddedSourceRenderer=} renderEmbeddedSource the renderer
	 * @returns {string} the minified stylesheet
	 */
	const minify = (sheet, renderEmbeddedSource) =>
		new SourceProcessor().process(sheet, {
			mode: "minify",
			renderEmbeddedSource
		}).code;

	/**
	 * @param {string} sheet the stylesheet
	 * @returns {[string, string][]} each payload offered, as `[type, source]`
	 */
	const offered = (sheet) => {
		/** @type {[string, string][]} */
		const seen = [];
		minify(sheet, (source, info) => {
			seen.push([info.type, source]);
			return source;
		});
		return seen;
	};

	it("offers every language `EMBEDDED_LANGUAGES` names, and prints each answer", () => {
		const { EMBEDDED_LANGUAGES } = require("../../../lib/util/dataURL");

		// One stylesheet reaching every language a media type can name.
		const sheet = fixture(
			"css",
			"source-processor-render-embedded-source-over-a-data-url-offers-every-language"
		);

		// Every entry needs a live offer site behind it, and nothing may arrive
		// that the list does not name.
		expect([...new Set(offered(sheet).map(([type]) => type))].sort()).toEqual(
			[...EMBEDDED_LANGUAGES].sort()
		);

		// Being offered a payload is only half of minifying it.
		expect(
			minify(sheet, (source, { type }) => `/*${type}*/`)
		).toMatchSnapshot();
	});

	it("keeps the stylesheet's own map coherent when the payload changes size", () => {
		// The url goes out as one piece, so the columns after it move with it —
		// rewriting a payload must not shift the mappings that follow.
		const sheet = fixture(
			"css",
			"source-processor-render-embedded-source-over-a-data-url-keeps-the-stylesheet-s"
		);
		/**
		 * @param {import("../../../lib/css/syntax-parser").EmbeddedSourceRenderer=} renderEmbeddedSource the renderer
		 * @returns {{ code: string, map: SourceMap }} the printed sheet and its map
		 */
		const run = (renderEmbeddedSource) =>
			new SourceProcessor().process(sheet, {
				mode: "minify",
				source: "s.css",
				content: sheet,
				renderEmbeddedSource
			});
		const plain = run();
		const shrunk = run((source, info) =>
			info.type === "svg" ? source.replace(/\s+/g, "") : source
		);
		// Ten characters left the payload — eight of whitespace, plus the two quotes the
		// shorter url no longer needs — and the last mapping's generated column is the
		// only thing that moved, by exactly that much.
		expect(plain.code.length - shrunk.code.length).toBe(10);
		const columns = (/** @type {string} */ mappings) =>
			mappings.split(",").length;
		expect(columns(shrunk.map.mappings)).toBe(columns(plain.map.mappings));
		expect(shrunk.map.mappings).not.toBe(plain.map.mappings);
	});
});

describe("CssSyntax minify — one stylesheet reaching every embedded site", () => {
	const PAYLOADS = {
		css: "  .inner  {  color : red  ;  }  ",
		svg: "<svg xmlns='http://www.w3.org/2000/svg'>   <rect/>   </svg>",
		html: "<p>   x   </p><p>   y   ",
		json: '{ "a" :  1 , "b" : [ 1 , 2 ] }',
		javascript: "var   a   =   1  ;"
	};

	// Every site a stylesheet can embed a body at, each language reached twice —
	// once written out and once base64 — plus the two a renderer never sees.
	const STYLESHEET = fixture(
		"css",
		"css-syntax-minify-one-stylesheet-reaching-every-embedded-site-offers-each"
	);

	/**
	 * @param {import("../../../lib/css/syntax-parser").EmbeddedSourceRenderer=} renderEmbeddedSource the renderer
	 * @returns {string} the minified stylesheet
	 */
	const minify = (renderEmbeddedSource) =>
		new SourceProcessor().process(STYLESHEET, {
			mode: "minify",
			renderEmbeddedSource
		}).code;

	it("offers each embedded body once, written out and base64 alike", () => {
		const { EMBEDDED_LANGUAGES } = require("../../../lib/util/dataURL");

		/** @type {[string, string][]} */
		const offered = [];

		minify((source, info) => {
			offered.push([info.type, source]);
			return source;
		});

		// A media type naming no language, and a url that is not a payload at all,
		// are never decoded — so neither reaches a renderer.
		expect(offered.map(([type]) => type)).toEqual([
			"css",
			"svg",
			"html",
			"json",
			"javascript",
			"svg",
			"css",
			"html",
			"json",
			"javascript"
		]);
		// Nothing arrives that `EMBEDDED_LANGUAGES` does not name, and every entry
		// it names has a live site behind it.
		expect([...new Set(offered.map(([type]) => type))].sort()).toEqual(
			[...EMBEDDED_LANGUAGES].sort()
		);
		// Base64 is a spelling of the url, not of the body: each language is handed
		// the same source both times.
		expect(offered.map(([, source]) => source)).toEqual(
			offered.map(
				([type]) => PAYLOADS[/** @type {keyof typeof PAYLOADS} */ (type)]
			)
		);
	});
});

describe("CssSyntax minify — `declareCharset`", () => {
	it("maps the stylesheet past the `@charset` it opens with", () => {
		const css = fixture(
			"css",
			"css-syntax-minify-declare-charset-writes-a-content-1-f600-with-the-character"
		);
		const { map } = new SourceProcessor().process(css, {
			mode: "minify",
			declareCharset: true,
			source: "a.css",
			content: css
		});
		// Column 17, past `@charset "UTF-8";`, maps to the input's first byte.
		expect(JSON.stringify(map)).toContain('"mappings":"iBAAA"');
	});
});

describe("cssMinify export", () => {
	it("is the minifier itself, reachable from the public entry", () => {
		const webpack = require("../../..");

		expect(webpack.css.cssMinify).toBe(require("../../../lib/css/cssMinify"));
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

	/**
	 * @param {string} code the minified sheet
	 * @param {SourceMap} map its one-line source map
	 * @param {string} css the source sheet
	 * @returns {string[]} for each mapping, the output and source text it joins
	 */
	const anchoredText = (code, map, css) => {
		const BASE64 =
			"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
		const lines = css.split("\n");
		/** @type {string[]} */
		const anchored = [];
		// One generated line, so each segment's columns accumulate from the first.
		const fields = [0, 0, 0, 0];
		for (const segment of map.mappings.split(",")) {
			let field = 0;
			let value = 0;
			let shift = 0;
			for (const char of segment) {
				const digit = BASE64.indexOf(char);
				value += (digit & 31) << shift;
				shift += 5;
				if (digit & 32) continue;
				fields[field++] += value & 1 ? -(value >> 1) : value >> 1;
				value = 0;
				shift = 0;
			}
			anchored.push(
				`${code.slice(fields[0], fields[0] + 6)} <- ${lines[fields[2]].slice(
					fields[3],
					fields[3] + 6
				)}`
			);
		}
		return anchored;
	};

	it("maps every rule nested in a block to where its source starts", async () => {
		const { cssMinify } = require("../../..").css;
		const css = fixture(
			"css",
			"css-minify-export-maps-every-rule-nested-in-a-block"
		);
		const { code, map } = await cssMinify({ "a.css": css });
		// cspell:ignore conta, opac
		expect(anchoredText(code, /** @type {SourceMap} */ (map), css)).toEqual([
			"@layer <- @layer",
			"a{colo <- a { co",
			"@media <- @media",
			"b{colo <- b { co",
			"@suppo <- @suppo",
			"i{colo <- i { co",
			"@conta <- @conta",
			"u{colo <- u { co",
			"@scope <- @scope",
			"s{colo <- s { co",
			"@start <- @start",
			"q{opac <- q { op",
			"p{colo <- p {",
			"&:hove <- &:hove",
			"@media <- @media",
			"body{b <- body {"
		]);
	});

	it("maps the rules after one a later copy cut out of its block", async () => {
		const { cssMinify } = require("../../..").css;
		const css = fixture(
			"css",
			"css-minify-export-maps-a-rule-after-a-later-copy-cut-one-out"
		);
		const { code, map } = await cssMinify({ "a.css": css }, undefined, {
			mergeRules: false,
			removeDeadRules: true
		});
		expect(code).toMatchInlineSnapshot(
			'"@media screen{b{color:blue}c{margin:0}}z{padding:0}@media screen{a{color:red}}"'
		);
		// cspell:ignore marg, padd
		expect(anchoredText(code, /** @type {SourceMap} */ (map), css)).toEqual([
			"@media <- @media",
			"b{colo <- b { co",
			"c{marg <- c { ma",
			"z{padd <- z { pa",
			"@media <- @media",
			"a{colo <- a { co"
		]);
	});

	it("keeps a leading character in an embedded stylesheet", async () => {
		const { cssMinify } = require("../../..").css;
		const css = fixture(
			"css",
			"stylelint-at-charset-rule-no-invalid-9d52c749dd73"
		);

		expect(
			(
				await cssMinify({ "index.html": css }, undefined, {
					as: "embedded-stylesheet"
				})
			).code
		).toBe("\uFEFFa{color:red}");
		expect((await cssMinify({ "a.css": css })).code).toBe("a{color:red}");
	});

	it("writes one `@charset` over the source's, with `removeDeadRules` off", async () => {
		const { cssMinify } = require("../../..").css;
		const css = fixture(
			"css",
			"css-minify-writes-one-charset-over-the-sources"
		);

		expect(
			(await cssMinify({ "a.css": css }, undefined, { removeDeadRules: false }))
				.code
		).toBe('@charset "UTF-8";a:after{content:"caf\u00E9"}');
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

describe("SourceProcessor — mergeDistantRules", () => {
	it("leaves the source map pointing at what each rule came from", () => {
		const sheet = fixture(
			"css",
			"source-processor-merge-distant-rules-leaves-the-source-map-pointing-at-what-each"
		);
		const { code, map } = new SourceProcessor().process(sheet, {
			mode: "minify",
			mergeDistantRules: true,
			source: "in.css",
			content: sheet
		});
		expect(code).toMatchSnapshot();
		expect(map).toBeDefined();
	});

	it("orders a list whose block a neighbor folded into changed", () => {
		const sheet = fixture(
			"css",
			"source-processor-merge-distant-rules-orders-a-list-whose-block-a-neighbor-changed"
		);
		const { code } = new SourceProcessor().process(sheet, {
			mode: "minify",
			mergeDistantRules: true
		});
		expect(code).toMatchSnapshot();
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

describe("CssSyntax minify — joining rules whose values hold escapes", () => {
	/**
	 * @param {string} css source text
	 * @returns {string[]} each declaration's name, string and url, sorted
	 */
	const pieces = (css) => {
		/** @type {string[]} */
		const out = [];
		/**
		 * @param {string} kind what the piece is
		 * @returns {(path: import("../../../lib/css/syntax-parser").CssPath) => void} visitor collecting it
		 */
		const collect = (kind) => (path) => {
			out.push(
				`${kind}:${kind === "declaration" ? path.name() : path.value()}`
			);
		};
		new SourceProcessor()
			.use({
				[NodeType.Declaration]: collect("declaration"),
				[NodeType.String]: collect("text"),
				[NodeType.Url]: collect("text")
			})
			.process(css);
		return out.sort();
	};

	it.each([
		"css-syntax-minify-joining-rules-whose-values-hold-escapes-joins-s-keeping-every",
		"css-syntax-minify-joining-rules-whose-values-hold-escapes-joins-s-keeping-every-2",
		"css-syntax-minify-joining-rules-whose-values-hold-escapes-joins-s-keeping-every-3",
		"css-syntax-minify-joining-rules-whose-values-hold-escapes-joins-s-keeping-every-4",
		"css-syntax-minify-joining-rules-whose-values-hold-escapes-joins-s-keeping-every-5"
	])("joins %s keeping every string whole", (name) => {
		const css = fixture("css", name);
		/**
		 * @param {boolean} reorderDeclarations whether declarations may move
		 * @returns {string} the minified output
		 */
		const minify = (reorderDeclarations) =>
			/** @type {{ code: string }} */ (
				new SourceProcessor().process(css, {
					mode: "minify",
					transforms: { reorderDeclarations }
				})
			).code;
		expect(pieces(minify(false))).toEqual(pieces(css));
		expect(pieces(minify(true))).toEqual(pieces(css));
	});
});

describe("CssSyntax minify — merged and joined text keeps its boundaries", () => {
	/**
	 * @param {string} css source text
	 * @param {import("../../../lib/css/syntax-parser").CssProcessOptions=} options more process options
	 * @returns {string} the minified output
	 */
	const min = (css, options) =>
		new SourceProcessor().process(css, { mode: "minify", ...options }).code;

	it("parts a slash shorthand's `/` from a slot that starts with `*`", () => {
		expect(
			min(
				fixture(
					"css",
					"css-syntax-minify-a-merged-slash-shorthand-parts-a-slot-that-starts-with-an-asterisk"
				)
			)
		).toMatchSnapshot();
	});

	it("closes a bad url the input ran out in", () => {
		const name = "css-syntax-minify-a-bad-url-the-input-ran-out-in-is-closed";
		const nested = fixture("css", name);
		expect(min(nested)).toMatchSnapshot();
		// Lowered, the rule hoisted out of `.p` comes after the bad url.
		expect(
			min(nested, { environment: { browsers: ["chrome 100"] } })
		).toMatchSnapshot();
		expect(min(fixture("css", `${name}-2`))).toMatchSnapshot();
		expect(min(fixture("css", `${name}-3`))).toMatchSnapshot();
	});

	it("cuts a dead copy out of a nested joined block where it now stands", () => {
		expect(
			min(
				fixture(
					"css",
					"css-syntax-minify-a-nested-joined-block-is-cut-where-its-rules-now-stand"
				)
			)
		).toMatchSnapshot();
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
	it.each([
		[
			"a streamed at-rule",
			NodeType.AtRule,
			fixture(
				"css",
				"css-syntax-skip-children-and-stop-while-printing-prints-all-a-streamed-at-rule"
			)
		]
	])("prints all %s holds, and fires no visitor below it", (_, type, css) => {
		/** @type {string[]} */
		const log = [];
		const processor = new SourceProcessor().use({
			[type]: {
				enter: (
					/** @type {import("../../../lib/css/syntax-parser").CssPath} */ path
				) => {
					log.push("enter");
					path.skipChildren();
				},
				exit: () => log.push("exit")
			},
			[NodeType.Ident]: () => log.push("ident"),
			[NodeType.Hash]: () => log.push("hash"),
			[NodeType.Comment]: () => log.push("comment")
		});
		const printed = processor.process(css, { mode: "minify" }).code;
		expect(printed).toBe(
			new SourceProcessor().process(css, { mode: "minify" }).code
		);
		const printLog = log.splice(0);
		processor.process(css);
		// The print fires what the walk fires, and the visitors held back are
		// back for the next run.
		expect(printLog).toEqual(log);
		expect(log).toContain("exit");
		log.length = 0;
		processor.process(css, { mode: "minify" });
		expect(log).toEqual(printLog);
	});

	it("prints the whole stylesheet after stop()", () => {
		/** @type {string[]} */
		const log = [];
		const css = fixture(
			"css",
			"css-syntax-skip-children-and-stop-while-printing-prints-the-whole-stylesheet"
		);
		const processor = new SourceProcessor().use({
			[NodeType.Declaration]: (
				/** @type {import("../../../lib/css/syntax-parser").CssPath} */ path
			) => {
				log.push(path.name());
				path.stop();
			}
		});
		expect(processor.process(css, { mode: "minify" }).code).toBe(
			new SourceProcessor().process(css, { mode: "minify" }).code
		);
		expect(log).toEqual(["b"]);
		log.length = 0;
		processor.process(css);
		expect(log).toEqual(["b"]);
	});

	it("ends a walk stopped inside a streamed rule once it closes", () => {
		/** @type {string[]} */
		const log = [];
		new SourceProcessor()
			.use({
				[NodeType.Declaration]: (
					/** @type {import("../../../lib/css/syntax-parser").CssPath} */ path
				) => {
					log.push(path.name());
					if (log.length === 3) path.stop();
				}
			})
			.process(
				fixture(
					"css",
					"css-syntax-skip-children-and-stop-while-printing-ends-a-walk-stopped-inside-a"
				)
			);
		expect(log).toEqual(["color", "margin", "color"]);
	});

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

describe("CssSyntax — a value too long for the buffers a parse keeps", () => {
	it("prints it, and the next stylesheet after it", () => {
		const value = "x ".repeat(40000).trim();
		expect(
			minifyFor(
				fixture(
					"css",
					"css-syntax-a-value-too-long-for-the-buffers-a-parse-keeps-prints-it-and-the-next"
				)
			)
		).toBe(`a{b:${value}}`);
	});
});

describe("CssSyntax minify — a call or a sub-rule named with an escape", () => {
	it("keeps the space a hex escape needs after an escaped backslash", () => {
		expect(escapeIdentifier("\\\t")).toBe("\\\\\\9");
		expect(escapeIdentifier("\\\ta")).toBe("\\\\\\9 a");
	});
});

describe("CssSyntax minify — nesting lowered in a block too big to collect", () => {
	// Past `_STREAM_MIN_NODES` a block streams, its text going out before it
	// closes — where lowering writes its rules, once their parent is done.
	const TARGET = ["chrome 100"];
	const rules = Array.from(
		{ length: 2000 },
		(_, i) => `.c${i}>d${i}{color:red;margin:${i + 1}px}`
	);

	it("writes every rule against its parent", () => {
		const out = minifyFor(
			fixture(
				"css",
				"css-syntax-minify-nesting-lowered-in-a-block-too-big-to-collect-writes-every"
			),
			TARGET
		);
		expect(out).toBe(
			`.p{color:blue}${rules.map((rule) => `.p ${rule}`).join("")}`
		);
	});

	it("keeps the rules beside a long at-rule", () => {
		const prelude = Array.from({ length: 9000 }, (_, i) => `x${i}`).join(" ");
		expect(
			minifyFor(
				fixture(
					"css",
					"css-syntax-minify-nesting-lowered-in-a-block-too-big-to-collect-keeps-the-rules"
				),
				TARGET
			)
		).toBe(`.p{@st ${prelude}}.p .a{x:1}.p .b{y:1}`);
	});
});

describe("CssSyntax minify — input around a block big enough to stream", () => {
	const hash = (/** @type {string} */ text) =>
		require("crypto")
			.createHash("sha1")
			.update(text)
			.digest("hex")
			.slice(0, 16);

	// The whole output is pinned by its length, its digest and how it opens.
	it.each([
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints",
			{ environment: { browsers: ["ie 9"] } },
			22858,
			"35834b30ccf1792a",
			"@supports(a:b){.p{@media print{display:-ms-flexbox;display:f"
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-2",
			{ environment: { browsers: ["chrome 100"] } },
			59668,
			"de61e70d773e560c",
			"@layer x{@media print{@layer X{A{color:#88111a;color:color-m"
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-3",
			{
				environment: { browsers: ["safari 15"] },
				transforms: { reduceFunctions: false },
				convertApproximateColors: true
			},
			59801,
			"ca9d4f2460d0b1c1",
			".p{@supports(display:grid){@laye x{@layer x{@layer x,{}@laye"
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-4",
			{ environment: { browsers: ["chrome 100"] }, convertLengthUnits: true },
			59638,
			"716f750a890312f9",
			".p{@st (arting-style{y:2}.a{x:1}@starting-style{y:2}.c0>d0{c"
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-5",
			{
				environment: { browsers: ["firefox 120"] },
				transforms: {
					removeDeadRules: false,
					lowerUnsupported: false,
					customMedia: true,
					customSelectors: true
				},
				rewriteCustomProperties: true
			},
			59654,
			"9236b96792fcc74d",
			"@layer x{@media print{@scope(.x){A{border-radius:1px;BORDER-"
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-6",
			{},
			22802,
			"55da0f68af98b205",
			"@layer x{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin"
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-7",
			{ environment: { browsers: ["chrome 60"] } },
			19936,
			"85f2a5f13b619134",
			".p{)}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2p"
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-8",
			{ environment: { browsers: ["safari 9"] } },
			14127,
			"af8d534aa5958af0",
			".p{a.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}"
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-9",
			{
				environment: { browsers: ["firefox 40"] },
				convertApproximateColors: true
			},
			22835,
			"ede9f3b96a8b4eb2",
			"@media print{a{color:light-dark(red,blue)}.c0>d0{color:red;m"
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-10",
			{},
			28597,
			"d641820df18a64eb",
			".q .r{.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2p"
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-11",
			{ environment: { browsers: ["safari 15"] } },
			15418,
			"d9f8d0d042c8eb21",
			".p .c0>d0{color:red;margin:1px}.p .c1>d1{color:red;margin:2p"
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-12",
			{ environment: { browsers: ["safari 17"] } },
			66465,
			"c75f2240e1ae5ab5",
			"@layer x{A{border-radius:1px;BORDER-RAD}A A{-webkit-border-r"
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-13",
			{},
			59596,
			"3563243b1b3ccadb",
			"@scope(.x){a{b:c;mara.c0>d0{color:red;margin:1px}.c1>d1{colo"
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-14",
			{ environment: { browsers: ["chrome 40"] } },
			59759,
			"3185c126c5f98d93",
			"@layer x{a{b:c}op:auto;left:auto}op:auto;right:0;bottom:0;le"
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-15",
			{},
			59616,
			"d7c506afba0fc51b",
			"@media print{.p{@scope(.x){{y/**/}}a{b:c}.c0>d0{color:red;ma"
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-16",
			{ environment: { browsers: ["safari 15"] }, convertLengthUnits: true },
			28650,
			"15aa5b982a68377f",
			".p{a{inset:calc(1px + 1%)anchor(top)}.c0>d0{color:red;margin"
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-17",
			{ environment: { browsers: ["opera 12"] } },
			59614,
			"dc0fe17fac5dcff0",
			".p{@laye x{@layer x{@layer (x{}.c0>d0{color:red;margin:1px}."
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-18",
			{ environment: { browsers: ["chrome 120"] } },
			59703,
			"d654154b94e244d7",
			"@layer x{a{b:c}a,b{c:1}b{c:1}a{b(:1}a{b:c}a{b:c}.c0>d0{color"
		],
		[
			"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-19",
			{ environment: { browsers: ["android 4.4"] } },
			59644,
			"c2f1c90198563afa",
			"@media print{.p{@st (arting-style{y:2}.a{x:1}@starting-style"
		]
	])("prints %j (%j)", (name, options, length, digest, head) => {
		const out = new SourceProcessor().process(fixture("css", name), {
			...options,
			mode: "minify"
		}).code;
		expect(out.slice(0, 60)).toBe(head);
		expect(out).toHaveLength(length);
		expect(hash(out)).toBe(digest);
	});

	// Read back, the readable print holds whitespace enough for the inner block
	// to stream, and a streamed block starts on its own line as a collected one does.
	it.each([
		"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-2",
		"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-12",
		"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-13",
		"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-15"
	])("beautifies %j as it beautifies its own output", (name) => {
		const beautify = (/** @type {string} */ css) =>
			new SourceProcessor().process(css, { mode: "beautify" }).code;
		const out = beautify(fixture("css", name));
		expect(beautify(out)).toBe(out);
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

describe("CssSyntax minify — blocks that stream inside another", () => {
	// Past `_STREAM_MIN_NODES`, so each of these blocks streams.
	const hash = (/** @type {string} */ text) =>
		require("crypto")
			.createHash("sha1")
			.update(text)
			.digest("hex")
			.slice(0, 16);

	it.each([
		[
			"css-syntax-minify-blocks-that-stream-inside-another-prints",
			{},
			70692,
			"bf760dd8a339be31"
		],
		[
			"css-syntax-minify-blocks-that-stream-inside-another-prints-2",
			{},
			70694,
			"eb0727d08787ac8e"
		],
		[
			"css-syntax-minify-blocks-that-stream-inside-another-prints-3",
			{},
			70701,
			"dfec0506f6b75701"
		],
		[
			"css-syntax-minify-blocks-that-stream-inside-another-prints-4",
			{},
			141360,
			"a089ae02f8eafbb9"
		],
		[
			"css-syntax-minify-blocks-that-stream-inside-another-prints-5",
			{},
			100682,
			"241410dcdbe389ae"
		],
		[
			"css-syntax-minify-blocks-that-stream-inside-another-prints-6",
			{ environment: { browsers: ["firefox 120"] } },
			70716,
			"23e9c118d25836bf"
		],
		[
			"css-syntax-minify-blocks-that-stream-inside-another-prints-7",
			{ environment: { browsers: ["ie 9"] }, convertApproximateColors: true },
			70733,
			"ee0f5fed3441ecea"
		],
		[
			"css-syntax-minify-blocks-that-stream-inside-another-prints-8",
			{ environment: { browsers: ["opera 12"] }, mergeDistantRules: true },
			70704,
			"40a77ab4ef26de22"
		],
		[
			"css-syntax-minify-blocks-that-stream-inside-another-prints-9",
			{
				environment: { browsers: ["safari 9"] },
				transforms: {
					removeDeadRules: false,
					mergeLonghands: false,
					foldCase: false,
					customMedia: true,
					customSelectors: true
				}
			},
			70727,
			"398adc8dd61a785e"
		],
		[
			"css-syntax-minify-blocks-that-stream-inside-another-prints-10",
			{},
			70713,
			"33ded935deca4604"
		],
		[
			"css-syntax-minify-blocks-that-stream-inside-another-prints-11",
			{},
			70701,
			"52b4e6d997e84910"
		],
		[
			"css-syntax-minify-blocks-that-stream-inside-another-prints-12",
			{
				environment: { browsers: ["chrome 140", "firefox 140", "safari 26.2"] },
				transforms: {
					customSelectors: false,
					rewriteEscapes: false,
					mergeRules: false
				}
			},
			70729,
			"444e9c121adb59ea"
		]
	])("prints %j (%j)", (name, options, length, digest) => {
		const out = new SourceProcessor().process(fixture("css", name), {
			...options,
			mode: "minify"
		}).code;
		expect(out).toHaveLength(length);
		expect(hash(out)).toBe(digest);
	});
});

describe("CssSyntax minify — a declaration list holding a block too big to collect", () => {
	it("composes the list whole, the big rule in its place", () => {
		// Streamed, the rule went out before the declarations, and the ids they
		// were held by were handed to it.
		const css = fixture(
			"css",
			"css-syntax-minify-a-declaration-list-holding-a-block-too-big-to-collect-composes"
		);
		expect(
			new SourceProcessor().process(css, {
				mode: "minify",
				as: "block-contents"
			}).code
		).toBe(css);
	});
});

describe("CssSyntax minify — what a printed rule can still hit", () => {
	// Each reaches one guard of the printer the rest of the suite leaves alone.
	const BIG = Array.from(
		{ length: 2000 },
		(_, i) => `.c${i}>d${i}{color:red;margin:${i + 1}px}`
	).join("");
	it.each([
		[
			"css-syntax-minify-what-a-printed-rule-can-still-hit-prints",
			{},
			".p{${BIG}a,b{x:1}c:d}"
		],
		[
			"css-syntax-minify-what-a-printed-rule-can-still-hit-prints-2",
			{ environment: { browsers: ["chrome 80"] } },
			".p{${BIG}@layer x{d{e:f}}}"
		],
		[
			"css-syntax-minify-what-a-printed-rule-can-still-hit-prints-3",
			{ environment: { browsers: ["chrome 130"] } },
			"@-webkit-keyframes a{}.p{${BIG}::placeholder{x:1}}"
		],
		[
			"css-syntax-minify-what-a-printed-rule-can-still-hit-prints-4",
			{},
			"@layer x{${BIG}a{b:c}}"
		]
	])("prints %j (%j)", (name, options, out) => {
		expect(
			new SourceProcessor()
				.process(fixture("css", name), {
					...options,
					mode: "minify"
				})
				.code.split(BIG)
				.join("${BIG}")
		).toBe(out);
	});
});

describe("CssSyntax minify — a gather that once printed a second pass's work", () => {
	const BIG = Array.from(
		{ length: 2000 },
		(_, i) => `.c${i}>d${i}{color:red;margin:${i + 1}px}`
	).join("");
	/**
	 * @param {string} css a stylesheet
	 * @returns {string} its minified serialization
	 */
	const once = (css) =>
		new SourceProcessor().process(css, { mode: "minify" }).code;

	it.each([
		// The pair a streamed block's gather joined at the seam is one list,
		// ordered and with a selector both named written once.
		[
			"css-syntax-minify-a-gather-that-once-printed-a-second-pass-s-work-prints-in-one",
			".p{${BIG}@layer x{a,b,c{x:1}}}"
		],
		[
			"css-syntax-minify-a-gather-that-once-printed-a-second-pass-s-work-prints-in-one-2",
			".p{${BIG}@layer x{a,b,c{x:1}}}"
		]
	])("prints %j in one pass", (name, out) => {
		const printed = once(fixture("css", name));
		expect(printed.split(BIG).join("${BIG}")).toBe(out);
		expect(once(printed)).toBe(printed);
	});
});

describe("CssSyntax minify — one processor after another", () => {
	/** @type {[string, CssProcessOptions][]} */
	const runs = [
		[
			fixture(
				"css",
				"css-syntax-minify-one-processor-after-another-prints-each-sheet-as-it-prints"
			),
			{ environment: { browsers: ["chrome 100"] } }
		],
		[
			fixture(
				"css",
				"css-syntax-minify-one-processor-after-another-prints-each-sheet-as-it-prints-2"
			),
			{}
		],
		[
			fixture(
				"css",
				"css-syntax-minify-one-processor-after-another-prints-each-sheet-as-it-prints-3"
			),
			{ mergeDistantRules: true }
		],
		[
			fixture(
				"css",
				"css-syntax-minify-one-processor-after-another-prints-each-sheet-as-it-prints-6"
			),
			{}
		],
		[
			fixture(
				"css",
				"css-syntax-minify-a-gather-that-once-printed-a-second-pass-s-work-prints-in-one"
			),
			{}
		],
		[
			fixture(
				"css",
				"source-processor-merge-distant-rules-gives-an-earlier-rule-the-selectors-of-a"
			),
			{ mergeDistantRules: true }
		],
		[
			fixture(
				"css",
				"css-syntax-minify-one-processor-after-another-prints-each-sheet-as-it-prints-4"
			),
			{ environment: { browsers: ["chrome 100"] } }
		],
		[
			fixture(
				"css",
				"css-syntax-minify-one-processor-after-another-prints-each-sheet-as-it-prints-5"
			),
			{ environment: { browsers: ["chrome 130"] } }
		],
		[
			fixture(
				"css",
				"css-syntax-minify-what-a-printed-rule-can-still-hit-prints-x-1-2-as-block"
			),
			{ as: "block-contents" }
		]
	];
	/**
	 * @param {[string, CssProcessOptions]} run a stylesheet and its options
	 * @returns {string} its minified serialization
	 */
	const print = ([css, options]) =>
		new SourceProcessor().process(css, { ...options, mode: "minify" }).code;

	it("prints each sheet as it prints alone, whatever ran before it", () => {
		const alone = runs.map(print);
		// Forwards, backwards, and each after every other: a leftover of one parse
		// would show as a difference in the next.
		expect(runs.map(print)).toEqual(alone);
		expect([...runs].reverse().map(print)).toEqual([...alone].reverse());
		for (let i = 0; i < runs.length; i++) {
			for (let j = 0; j < runs.length; j++) {
				print(runs[j]);
				expect(print(runs[i])).toBe(alone[i]);
			}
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

	it("orders a block alike when a pair of its properties is asked of again", () => {
		/**
		 * @param {string} src css source
		 * @returns {string} the minified serialization
		 */
		const min = (src) =>
			new SourceProcessor().process(src, { mode: "minify" }).code;
		// `top` leads a pair for the first time, then `left` does, then `top` again.
		expect(
			min(
				fixture(
					"css",
					"css-syntax-declaration-ranks-orders-a-block-alike-when-a-pair-of-its-properties"
				)
			)
		).toMatchSnapshot();
		expect(
			min(
				fixture(
					"css",
					"css-syntax-declaration-ranks-orders-a-block-alike-when-a-pair-of-its-properties-2"
				)
			)
		).toMatchSnapshot();
		// A shorthand and its longhand keep their order, the first time and the next.
		const kept = min(
			fixture(
				"css",
				"css-syntax-declaration-ranks-orders-a-block-alike-when-a-pair-of-its-properties-3"
			)
		);
		expect(kept).toMatchSnapshot();
		expect(
			min(
				fixture(
					"css",
					"css-syntax-declaration-ranks-orders-a-block-alike-when-a-pair-of-its-properties-4"
				)
			)
		).toBe(kept);
	});
});

// The printer is what writes an edit out, so its own tests read every path
// an edit takes through it, as the parser tests read the walk that makes it.
describe("CssSyntax — printing what a visitor replaced or removed", () => {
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

	it("prints a value token, a declaration and a rule as their replacement", () => {
		const css = fixture(
			"css",
			"css-syntax-printing-what-a-visitor-replaced-or-removed-prints-a-value-token-a"
		);
		expect(
			print(css, { [NodeType.Hash]: (path) => path.replaceWith("blue") })
		).toBe("a{color:blue;margin-top:1px}b{color:red}");
		expect(
			print(css, {
				[NodeType.Declaration]: (path) => {
					if (path.name() === "margin-top") path.replaceWith("padding:2px");
				}
			})
		).toBe("a{color:red;padding:2px}b{color:red}");
		expect(
			print(css, {
				[NodeType.QualifiedRule]: (path) => {
					if (path.source().startsWith("b")) path.replaceWith("i{x:y}");
				}
			})
		).toBe("a{color:red;margin-top:1px}i{x:y}");
		expect(
			print(
				css,
				{ [NodeType.Hash]: (path) => path.replaceWith("blue") },
				"beautify"
			)
		).toBe(
			"a {\n  color: blue;\n  margin-top: 1px;\n}\nb {\n  color: red;\n}\n"
		);
	});

	it("removes a node, in an enter visitor too", () => {
		expect(
			print(
				fixture(
					"css",
					"css-syntax-printing-what-a-visitor-replaced-or-removed-removes-a-node-in-an"
				),
				{
					[NodeType.Declaration]: {
						enter: (path) => {
							if (path.name() === "color") path.remove();
						}
					}
				}
			)
		).toBe("a{top:0}");
	});

	it("minifies what holds a replacement as the source it spells", () => {
		expect(
			print(
				fixture(
					"css",
					"css-syntax-printing-what-a-visitor-replaced-or-removed-minifies-what-holds-a"
				),
				{
					[NodeType.Hash]: (path) => path.replaceWith("1px")
				}
			)
		).toBe("a,b{margin:1px 0 0}");
	});

	it("composes a style attribute's declarations as they printed", () => {
		const result = new SourceProcessor()
			.use({
				[NodeType.Declaration]: (path) => {
					if (path.name() === "margin-top") path.replaceWith("padding:0");
				}
			})
			.process(
				fixture(
					"css",
					"css-syntax-printing-what-a-visitor-replaced-or-removed-composes-a-style"
				),
				{ mode: "minify", as: "block-contents" }
			);
		expect(result && result.code).toBe(
			"padding:0;margin-bottom:1px;margin-left:2px;margin-right:2px"
		);
	});

	it("prints an edit inside a block or function it writes as written", () => {
		// Opaque style queries preserve text; known media features normalize it.
		// Both paths must retain edits to their children.
		expect(
			print(
				fixture(
					"css",
					"css-syntax-printing-what-a-visitor-replaced-or-removed-prints-an-edit-inside-a-block"
				),
				{
					[NodeType.Ident]: (path) => {
						if (path.value() === "red") path.setValue("blue");
					}
				}
			)
		).toBe("@container style(--a: blue ){a{b:c}}");
		expect(
			print(
				fixture(
					"css",
					"css-syntax-printing-what-a-visitor-replaced-or-removed-prints-an-edit-inside-a-block-2"
				),
				{ [NodeType.Dimension]: (path) => path.setValue(2) },
				"beautify"
			)
		).toBe(
			"@media (min-width: 2px /* k */) and [x] {\n  a {\n    b: c;\n  }\n}\n"
		);
	});

	it("refuses an edit from a comment's visitor", () => {
		// A comment is read from the token stream, not walked as a node.
		expect(() =>
			print(
				fixture(
					"css",
					"css-syntax-printing-what-a-visitor-replaced-or-removed-refuses-an-edit-from-a"
				),
				{
					[NodeType.Comment]: (path) => path.replaceWith("/*y*/")
				}
			)
		).toThrow(
			"css syntax: path.replaceWith() cannot edit from a Comment's visitor, which fires as the source is read"
		);
	});

	it("refuses an edit in a rule large enough to stream", () => {
		// Past the streaming threshold the block is walked as it is read.
		const css = fixture(
			"css",
			"css-syntax-source-processor-replacing-a-node-prints-a-rule-large-enough-to"
		);
		for (const event of ["enter", "exit"]) {
			expect(() =>
				print(css, {
					[NodeType.QualifiedRule]: {
						[event]: (
							/** @type {import("../../../lib/css/syntax-parser").CssPath} */ path
						) => {
							if (path.start() === 0) path.replaceWith("z{q:1}");
						}
					}
				})
			).toThrow("not a block of over 16384 nodes, walked as it parses");
		}
	});

	it("prints a custom property's value holding a replacement as one written so", () => {
		/** @type {import("../../../lib/css/syntax-parser").CssVisitorMap} */
		const visitors = { [NodeType.Hash]: (path) => path.replaceWith("blue") };
		expect(
			print(
				fixture(
					"css",
					"css-syntax-printing-what-a-visitor-replaced-or-removed-prints-a-custom-property"
				),
				visitors
			)
		).toBe("a{--x:foo blue bar(blue);color:blue}");
		expect(
			print(
				fixture(
					"css",
					"css-syntax-printing-what-a-visitor-replaced-or-removed-prints-a-custom-property-2"
				),
				visitors,
				"beautify"
			)
		).toBe("a {\n  --x: foo  blue bar(blue);\n}\n");
		// The walk visits what an edit adds: the replacement's whitespace goes too.
		expect(
			print(
				fixture(
					"css",
					"css-syntax-printing-what-a-visitor-replaced-or-removed-prints-a-custom-property-3"
				),
				{
					[NodeType.Comma]: (path) => path.replaceWith(" / "),
					[NodeType.Whitespace]: (path) => path.remove()
				}
			)
		).toBe("a{--x:a/bc;b:x}");
		// A string the input ran out in is left open, as written.
		expect(
			print(
				fixture(
					"css",
					"css-syntax-printing-what-a-visitor-replaced-or-removed-prints-a-custom-property-4"
				),
				visitors
			)
		).toBe('a{--x:blue "open');
		expect(
			print(
				fixture(
					"css",
					"css-syntax-printing-what-a-visitor-replaced-or-removed-prints-a-custom-property-5"
				),
				visitors
			)
		).toBe("a{--x:a b;--y:c blue}");
	});

	it("prints a replaced node holding a replaced one as its own replacement", () => {
		/** @type {import("../../../lib/css/syntax-parser").CssVisitorMap} */
		const visitors = {
			[NodeType.Hash]: (path) => path.replaceWith("blue"),
			[NodeType.Declaration]: (path) => {
				if (path.name() === "color") path.replaceWith("fill:red");
			}
		};
		expect(
			print(
				fixture(
					"css",
					"css-syntax-printing-what-a-visitor-replaced-or-removed-prints-a-replaced-node"
				),
				visitors
			)
		).toBe("a{fill:red;top:0}b{x:blue}");
	});

	it("edits a walk that prints nothing, whose later reads see it", () => {
		let seen = 0;
		/** @type {number[]} */
		const types = [];
		new SourceProcessor()
			.use({
				[NodeType.Hash]: (path) => {
					seen++;
					path.replaceWith("blue");
				},
				[NodeType.Declaration]: {
					exit: (path) => {
						types.push(path.type(path.child(0)));
					}
				}
			})
			.process(
				fixture(
					"css",
					"css-syntax-printing-what-a-visitor-replaced-or-removed-edits-a-walk-that-prints"
				)
			);
		expect(seen).toBe(1);
		expect(types).toEqual([NodeType.Ident]);
	});
});

describe("CssSyntax — node path edits", () => {
	const { A, Flag } = require("../../../lib/css/syntax-parser");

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

	it("puts text in a node's place, beside it and at the end of a field", () => {
		/** @type {string[]} */
		const seen = [];
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-puts-text-in-a-node-s-place-beside-it-and-at-the-end"
				),
				{
					[NodeType.Declaration]: (path) => {
						seen.push(path.name());
						if (path.name() === "color") path.insert("after", "top:1px");
						if (path.name() === "margin") path.replaceWith("padding:0");
					},
					[NodeType.QualifiedRule]: (path) => {
						path.insert(Field.declarations, "z-index:1");
						path.insert(Field.prelude, ",b");
					}
				}
			)
		).toBe(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-puts-text-in-a-node-s-place-beside-it-and-at-the-end-2"
				),
				{}
			)
		);
		// The walk visits each node an edit adds, the replacement in its place.
		expect(seen).toEqual(["color", "top", "margin", "padding", "z-index"]);
	});

	it("visits a node put behind the walk as soon as the visitor returns", () => {
		/** @type {string[]} */
		const seen = [];
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-visits-a-node-put-behind-the-walk-as-soon-as-the"
				),
				{
					[NodeType.Declaration]: (path) => {
						seen.push(path.name());
						if (path.name() === "color") path.insert("before", "x:1");
					}
				}
			)
		).toBe("a{x:1;color:red}");
		expect(seen).toEqual(["color", "x"]);
	});

	it("puts top-level rules beside the one the walk is in, and takes it out", () => {
		/**
		 * @param {(path: import("../../../lib/css/syntax-parser").CssNodePath<25>) => void} edit the edit, on the rule `a`
		 * @returns {string | undefined} the printed code
		 */
		const top = (edit) =>
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-puts-top-level-rules-beside-the-one-the-walk-is-in"
				),
				{
					[NodeType.QualifiedRule]: (path) => {
						if (path.source().startsWith("a")) edit(path);
					}
				}
			);
		expect(top((path) => path.insert("after", "c{z:1}"))).toBe(
			"a{color:red}c{z:1}b{x:y}"
		);
		expect(top((path) => path.insert("before", "@media print{c{z:1}}"))).toBe(
			"@media print{c{z:1}}a{color:red}b{x:y}"
		);
		expect(top((path) => path.replaceWith("c{z:1}d{w:2}"))).toBe(
			"c{z:1}d{w:2}b{x:y}"
		);
		expect(top((path) => path.remove())).toBe("b{x:y}");
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-puts-top-level-rules-beside-the-one-the-walk-is-in-2"
				),
				{
					[NodeType.QualifiedRule]: { exit: (path) => path.remove() }
				}
			)
		).toBe("");
	});

	it("edits a style attribute's declarations", () => {
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-edits-a-style-attribute-s-declarations"
				),
				{
					[NodeType.Declaration]: (path) => {
						if (path.name() === "color") path.insert("after", "top:1");
						if (path.name() === "margin") path.remove();
					}
				},
				"minify",
				{ as: "block-contents" }
			)
		).toBe("color:red;top:1");
	});

	it("moves nodes, and edits from exit visitors", () => {
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-moves-nodes-and-edits-from-exit-visitors"
				),
				{
					[NodeType.QualifiedRule]: (path) => {
						const [color, top] = [
							path.field(0, Field.declarations),
							path.field(1, Field.declarations)
						];
						path.insert("before", top, color);
					}
				},
				"beautify"
			)
		).toBe("a {\n  top: 0;\n  color: red;\n}\n");
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-moves-nodes-and-edits-from-exit-visitors"
				),
				{
					[NodeType.Declaration]: {
						exit: (path) => {
							if (path.name() === "top") path.remove();
						}
					}
				}
			)
		).toBe("a{color:red}");
	});

	it("sets names, values and the important flag, which the print writes", () => {
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-sets-names-values-and-the-important-flag-which-the"
				),
				{
					[NodeType.Declaration]: (path) => {
						if (path.name() === "color") {
							path.setName("background-color");
							path.setFlag(Flag.important, true);
							expect(path.name()).toBe("background-color");
						}
					},
					[NodeType.Ident]: (path) => {
						if (path.value() === "red") path.setValue("blue");
					},
					[NodeType.Dimension]: (path) => {
						path.setValue(2);
						path.setName("em");
						expect(path.value()).toBe(2);
						expect(path.name()).toBe("em");
					}
				}
			)
		).toBe("a{background-color:blue!important;width:2em}");
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-sets-names-values-and-the-important-flag-which-the-2"
				),
				{
					[NodeType.Hash]: (path) => path.replaceWith("3 4")
				}
			)
		).toBe("a{--x:a 3 4;b:c}");
	});

	it("sets the value of each token type, which reads back", () => {
		/** @type {(string | number)[]} */
		const seen = [];
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-sets-the-value-of-each-token-type-which-reads-back"
				),
				{
					[NodeType.String]: (path) => path.setValue('q"\n'),
					[NodeType.Hash]: (path) => path.setValue("k"),
					[NodeType.Number]: (path) => path.setValue(7),
					[NodeType.Percentage]: (path) => path.setValue(25),
					[NodeType.Dimension]: (path) => path.setValue(3),
					[NodeType.Delim]: (path) => path.setValue("-"),
					[NodeType.Declaration]: {
						exit: (path) => {
							for (const child of path.children()) {
								if (path.type(child) !== NodeType.Whitespace) {
									seen.push(path.value(child));
								}
							}
						}
					}
				}
			)
		).toBe("a{b:x'q\"\\a '#k 7 25%3px -}");
		expect(seen).toEqual(["x", 'q"\n', "k", 7, 25, 3, "-"]);
	});

	it("sets a url's value, escaping what a url-token cannot hold", () => {
		const values = ["v", "a b(c)'\"\\d", "\n\u0001\t\u007fé"];
		/** @type {(string | number)[]} */
		const seen = [];
		let i = 0;
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-sets-a-url-s-value-escaping-what-a-url-token-cannot-hold"
				),
				{
					[NodeType.Url]: (path) => {
						path.setValue(values[i++]);
						seen.push(path.value());
					}
				}
			)
		).toBe("a{b:url(v)url(a\\ b\\(c\\)\\'\\\"\\\\d)url(\\a \\1 \\\t\\7f é)}");
		expect(seen).toEqual(values);
	});

	it("clears the important flag and puts rules in a rule's rules", () => {
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-clears-the-important-flag-and-puts-rules-in-a-rule"
				),
				{
					[NodeType.Declaration]: (path) => {
						path.setFlag(Flag.important, false);
					},
					[NodeType.QualifiedRule]: (path) => {
						if (path.source().startsWith("a")) {
							path.insert(Field.rules, "d{e:f}");
						}
					}
				}
			)
		).toBe("a{b:c;d{e:f}}");
	});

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

	it("visits what an edit adds to a rule the walk is done with, printing nothing", () => {
		/** @type {string[]} */
		const seen = [];
		new SourceProcessor()
			.use({
				[NodeType.Declaration]: (path) => {
					seen.push(path.name());
				},
				[NodeType.Ident]: (path) => {
					seen.push(String(path.value()));
				},
				[NodeType.QualifiedRule]: {
					exit: (path) => {
						if (!path.source().startsWith("e")) return;
						const done = path.field(0, Field.rules, path.parent || 0);
						path.insert(Field.declarations, "x:y", done);
						path.insert(
							Field.value,
							"z",
							path.field(0, Field.declarations, done)
						);
					}
				}
			})
			.process(
				fixture(
					"css",
					"css-syntax-node-path-edits-visits-what-an-edit-adds-to-a-rule-the-walk-is-done-with"
				)
			);
		expect(seen).toEqual(["a", "b", "c", "d", "e", "f", "g", "x", "y", "z"]);
	});

	it("prints an edited tree as the source it spells", () => {
		/** @type {import("../../../lib/css/syntax-parser").CssVisitorMap} */
		const hash = { [NodeType.Hash]: (path) => path.replaceWith("blue") };
		// The walk below reads the new name: a custom property's value is opaque.
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-prints-an-edited-tree-as-the-source-it-spells"
				),
				{
					[NodeType.Declaration]: (path) => path.setName("--c")
				}
			)
		).toBe(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-prints-an-edited-tree-as-the-source-it-spells-2"
				),
				{}
			)
		);
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-prints-an-edited-tree-as-the-source-it-spells-3"
				),
				{
					...hash,
					[NodeType.AtRule]: (path) => path.setName("supports")
				}
			)
		).toBe(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-prints-an-edited-tree-as-the-source-it-spells-4"
				),
				{}
			)
		);
		// A kept comment in a value no edit changed is written once.
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-prints-an-edited-tree-as-the-source-it-spells-5"
				),
				hash
			)
		).toBe(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-prints-an-edited-tree-as-the-source-it-spells-6"
				),
				{}
			)
		);
		// Declarations an edit adds keep their place among the nested rules.
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-prints-an-edited-tree-as-the-source-it-spells-7"
				),
				{
					[NodeType.QualifiedRule]: (path) => {
						if (path.source().startsWith("a")) {
							path.insert(Field.declarations, "z:1");
						}
					}
				},
				"beautify"
			)
		).toBe("a {\n  b: c;\n  &:hover {\n    d: e;\n  }\n  f: g;\n  z: 1;\n}\n");
	});

	it("writes an edited block, prelude and rule list as their source would", () => {
		/** @type {import("../../../lib/css/syntax-parser").CssVisitorMap} */
		const hash = { [NodeType.Hash]: (path) => path.replaceWith("blue") };
		for (const [css, spelled] of [
			[
				fixture(
					"css",
					"css-syntax-node-path-edits-writes-an-edited-block-prelude-and-rule-list-as-their"
				),
				fixture(
					"css",
					"css-syntax-node-path-edits-writes-an-edited-block-prelude-and-rule-list-as-their-spelled"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-node-path-edits-writes-an-edited-block-prelude-and-rule-list-as-their-2"
				),
				fixture(
					"css",
					"css-syntax-node-path-edits-writes-an-edited-block-prelude-and-rule-list-as-their-spelled-2"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-node-path-edits-writes-an-edited-block-prelude-and-rule-list-as-their-3"
				),
				fixture(
					"css",
					"css-syntax-node-path-edits-writes-an-edited-block-prelude-and-rule-list-as-their-spelled-3"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-node-path-edits-writes-an-edited-block-prelude-and-rule-list-as-their-4"
				),
				fixture(
					"css",
					"css-syntax-node-path-edits-writes-an-edited-block-prelude-and-rule-list-as-their-spelled-4"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-node-path-edits-writes-an-edited-block-prelude-and-rule-list-as-their-5"
				),
				fixture(
					"css",
					"css-syntax-node-path-edits-writes-an-edited-block-prelude-and-rule-list-as-their-spelled-5"
				)
			],
			[
				fixture(
					"css",
					"css-syntax-node-path-edits-writes-an-edited-block-prelude-and-rule-list-as-their-6"
				),
				fixture(
					"css",
					"css-syntax-node-path-edits-writes-an-edited-block-prelude-and-rule-list-as-their-spelled-6"
				)
			]
		]) {
			expect(print(css, hash)).toBe(print(spelled, {}));
		}
	});

	it("leaves what the input ran out in open after an edit", () => {
		/** @type {import("../../../lib/css/syntax-parser").CssVisitorMap} */
		const hash = { [NodeType.Hash]: (path) => path.replaceWith("blue") };
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-leaves-what-the-input-ran-out-in-open-after-an-edit"
				),
				hash
			)
		).toBe("a{x:blue}b{--y:f(a");
		expect(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-leaves-what-the-input-ran-out-in-open-after-an-edit-2"
				),
				hash
			)
		).toBe(
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-leaves-what-the-input-ran-out-in-open-after-an-edit-3"
				),
				{}
			)
		);
	});

	it("maps an edited rule to where its source stood", () => {
		/**
		 * @param {string} css source
		 * @param {import("../../../lib/css/syntax-parser").CssVisitorMap} visitors visitors
		 * @returns {string} the mappings
		 */
		const mappings = (css, visitors) => {
			const result = new SourceProcessor()
				.use(visitors)
				.process(css, { mode: "minify", source: "s.css", content: css });
			return /** @type {{ mappings: string }} */ (result.map).mappings;
		};
		/** @type {[number, number, number, number][]} */
		const locs = [];
		const css = fixture(
			"css",
			"css-syntax-node-path-edits-maps-an-edited-rule-to-where-its-source-stood"
		);
		expect(
			mappings(css, {
				[NodeType.Hash]: (path) => path.replaceWith("blue"),
				[NodeType.QualifiedRule]: { exit: (path) => locs.push(path.loc()) }
			})
		).toBe(
			mappings(
				fixture(
					"css",
					"css-syntax-node-path-edits-maps-an-edited-rule-to-where-its-source-stood-2"
				),
				{}
			)
		);
		expect(locs).toEqual([
			[1, 0, 1, 6],
			[2, 0, 2, 9],
			[3, 8, 3, 17]
		]);
	});

	it("leaves the rules an edit inserts unmapped", () => {
		const css = fixture(
			"css",
			"css-syntax-node-path-edits-leaves-rules-it-inserts-unmapped"
		);
		const result = new SourceProcessor()
			.use({
				[NodeType.QualifiedRule]: (path) => {
					if (path.source().startsWith("a")) {
						path.insert("after", "b{color:blue}c{color:green}");
					}
				}
			})
			.process(css, { mode: "minify", source: "s.css", content: css });
		expect(result.code).toBe(
			"@media x{a{color:red}b{color:blue}c{color:green}}"
		);
		// Only `@media` and `a` have a source; the inserted rules read past it.
		expect(/** @type {{ mappings: string }} */ (result.map).mappings).toBe(
			"AAAA,SAAS"
		);
	});

	it("refuses what the stylesheet cannot hold", () => {
		/**
		 * @param {string} css source
		 * @param {number} type the node type to edit at
		 * @param {(path: CssPath) => void} edit the edit
		 * @returns {() => void} the print
		 */
		const editing = (css, type, edit) => () =>
			print(
				css,
				/** @type {import("../../../lib/css/syntax-parser").CssVisitorMap} */ ({
					[type]: edit
				})
			);
		expect(
			editing(
				fixture(
					"css",
					"css-syntax-node-path-edits-refuses-what-the-stylesheet-cannot-hold"
				),
				NodeType.AtRule,
				(path) => path.insert(Field.declarations, "a:b")
			)
		).toThrow("an AtRule with no block holds no declarations");
		expect(
			editing(
				fixture(
					"css",
					"css-syntax-node-path-edits-refuses-what-the-stylesheet-cannot-hold-2"
				),
				NodeType.QualifiedRule,
				(path) => path.insert(Field.declarations, "d{e:f}")
			)
		).toThrow('"d{e:f}" does not read as a QualifiedRule\'s declarations');
		expect(
			editing(
				fixture(
					"css",
					"css-syntax-node-path-edits-refuses-what-the-stylesheet-cannot-hold-2"
				),
				NodeType.Declaration,
				(path) => path.insert(Field.value, path.parent || 0)
			)
		).toThrow("a QualifiedRule cannot be put inside itself");
		expect(
			editing(
				fixture(
					"css",
					"css-syntax-node-path-edits-refuses-what-the-stylesheet-cannot-hold-2"
				),
				NodeType.Ident,
				(path) => path.setName("x")
			)
		).toThrow("an Ident has no name");
		expect(
			editing(
				fixture(
					"css",
					"css-syntax-node-path-edits-refuses-what-the-stylesheet-cannot-hold-5"
				),
				NodeType.Number,
				(path) => path.setValue("x")
			)
		).toThrow('a Number holds no "x"');
		expect(
			editing(
				fixture(
					"css",
					"css-syntax-node-path-edits-refuses-what-the-stylesheet-cannot-hold-5"
				),
				NodeType.Number,
				(path) => path.setFlag(Flag.integer, false)
			)
		).toThrow("a Number's type flag follows from its text");
		expect(
			editing(
				fixture(
					"css",
					"css-syntax-node-path-edits-refuses-what-the-stylesheet-cannot-hold-2"
				),
				NodeType.Declaration,
				(path) => path.setText(Part.value, "x")
			)
		).toThrow("a Declaration has no text part 2");
		const rule = fixture(
			"css",
			"css-syntax-node-path-edits-refuses-what-the-stylesheet-cannot-hold-2"
		);
		const number = fixture(
			"css",
			"css-syntax-node-path-edits-refuses-what-the-stylesheet-cannot-hold-5"
		);
		/** @type {[string, number, (path: CssPath) => void, string][]} */
		const refusals = [
			[
				number,
				NodeType.Declaration,
				(path) => path.setValue("x"),
				"a Declaration has no value an edit sets"
			],
			[rule, NodeType.Ident, (path) => path.setValue(1), "an Ident holds no 1"],
			[
				fixture(
					"css",
					"css-syntax-node-path-edits-sets-a-url-s-value-escaping-what-a-url-token-cannot-hold"
				),
				NodeType.Url,
				(path) => path.setValue("\0"),
				'an Url holds no "\\u0000"'
			],
			[
				fixture(
					"css",
					"css-syntax-node-path-edits-sets-a-url-s-value-escaping-what-a-url-token-cannot-hold"
				),
				NodeType.Url,
				(path) => path.setValue("\uDC00"),
				'an Url holds no "\\udc00"'
			],
			[rule, NodeType.Declaration, (path) => path.setName(""), '"" is no name'],
			[
				fixture(
					"css",
					"css-syntax-node-path-edits-sets-names-values-and-the-important-flag-which-the"
				),
				NodeType.Dimension,
				(path) => path.setName("e1"),
				'"e1" is no unit'
			],
			[
				rule,
				NodeType.Ident,
				(path) => path.setFlag(Flag.important, true),
				"an Ident has no flag 1"
			],
			[
				rule,
				NodeType.Declaration,
				(path) => path.setFlag(Flag.integer, true),
				`a Declaration has no flag ${Flag.integer}`
			],
			[
				rule,
				NodeType.Declaration,
				(path) => path.insert(Field.rules, "x"),
				"a Declaration has no field rules"
			],
			[
				rule,
				NodeType.Declaration,
				(path) => path.insert(Field.value, 0),
				"a Declaration's value hold no hole"
			],
			[
				rule,
				NodeType.QualifiedRule,
				(path) => path.insert("after", path.field(0, Field.declarations)),
				"a Stylesheet's rules hold no Declaration"
			],
			[
				rule,
				NodeType.QualifiedRule,
				(path) => path.insert(Field.rules, path.field(0, Field.declarations)),
				"a QualifiedRule's rules hold no Declaration"
			],
			[
				number,
				NodeType.Declaration,
				(path) => {
					const node = path.node;
					path.remove();
					path.remove(node);
				},
				"the Declaration is not in the tree"
			]
		];
		for (const [css, type, edit, message] of refusals) {
			expect(editing(css, type, edit)).toThrow(`css syntax: ${message}`);
		}
		// A type flag set as its text already reads is no edit.
		expect(
			print(number, {
				[NodeType.Number]: (path) => path.setFlag(Flag.integer, true)
			})
		).toBe("a{b:1}");
	});

	it("refuses an edit to what the print wrote already", () => {
		expect(() =>
			print(
				fixture(
					"css",
					"css-syntax-node-path-edits-refuses-an-edit-to-what-the-print-wrote-already"
				),
				{
					[NodeType.Declaration]: (path) => {
						if (path.name() === "d") {
							path.setName(
								"x",
								path.field(0, Field.declarations, path.parent || 0)
							);
						}
					}
				}
			)
		).toThrow(
			"a Declaration the walk printed already can no longer be edited; edit it before its exit visitors return"
		);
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

describe("SourceProcessor.processAsync — `declareCharset` over embedded answers", () => {
	it("writes `@charset` when a later answer, not the first, is outside ASCII", async () => {
		const css = fixture(
			"css",
			"source-processor-process-async-declare-charset-over-embedded-answers-writes"
		);
		const { code } = await new SourceProcessor().processAsync(css, {
			mode: "minify",
			declareCharset: true,
			renderEmbeddedSource: async (source) =>
				source.includes("<g/>") ? source.replace("<g/>", "<g>é</g>") : source
		});
		expect(code).toMatchSnapshot();
	});
});

describe("CssSyntax minify — escapes and urls in a value spaced for an old tokenizer", () => {
	it.each([
		// `x\)url(` is one function token: its `\)` closes nothing.
		[
			fixture(
				"css",
				"css-syntax-minify-escapes-and-urls-in-a-value-spaced-for-an-old-tokenizer-keeps"
			),
			'.a{background:x\\)url(y ".x{color:red}")}'
		],
		// An escaped `)` in a raw url is part of the address.
		[
			fixture(
				"css",
				"css-syntax-minify-escapes-and-urls-in-a-value-spaced-for-an-old-tokenizer-keeps-2"
			),
			".a{background:url(a\\)b) c}"
		],
		[
			fixture(
				"css",
				"css-syntax-minify-escapes-and-urls-in-a-value-spaced-for-an-old-tokenizer-keeps-3"
			),
			".a{background:url(a\\)b) 1px}"
		]
	])("keeps %s reading as written", (source, expected) => {
		expect(minifyFor(source, ["ie 11"])).toBe(expected);
	});
});

describe("CssSyntax minify — an escaped `!important` is part of the value", () => {
	it.each([
		[
			fixture(
				"css",
				"css-syntax-minify-an-escaped-important-is-part-of-the-value-merges-a-grid-column"
			),
			".a{grid-column:x\\!important/y}"
		],
		[
			fixture(
				"css",
				"css-syntax-minify-an-escaped-important-is-part-of-the-value-merges-a-grid-column-2"
			),
			".a{grid-column:x\\\\/y\\\\!important}"
		],
		[
			fixture(
				"css",
				"css-syntax-minify-an-escaped-important-is-part-of-the-value-merges-a-grid"
			),
			".a{grid-template:x\\!important/y}"
		]
	])("merges %s", (source, expected) => {
		expect(minifyFor(source)).toBe(expected);
	});
});

describe("CssSyntax minify — a color fallback reads only the value's own calls", () => {
	it.each([
		// Text a string, a url or an escape holds names no call.
		[
			fixture(
				"css",
				"css-syntax-minify-a-color-fallback-reads-only-the-value-s-own-calls-writes-a"
			),
			'.a{background:url(x oklch(.5 .1 20) ".x{color:red}")}'
		],
		[
			fixture(
				"css",
				"css-syntax-minify-a-color-fallback-reads-only-the-value-s-own-calls-writes-a-2"
			),
			'.a{background:url( x oklch(.5 .1 20) "a")}'
		],
		[
			fixture(
				"css",
				"css-syntax-minify-a-color-fallback-reads-only-the-value-s-own-calls-writes-a-3"
			),
			".a{background:x\\ oklch(.5 .1 20)}"
		],
		[
			fixture(
				"css",
				"css-syntax-minify-a-color-fallback-reads-only-the-value-s-own-calls-writes-a-4"
			),
			".a{background:url(oklch(1 0 0) .png)}"
		],
		[
			fixture(
				"css",
				"css-syntax-minify-a-color-fallback-reads-only-the-value-s-own-calls-writes-a-5"
			),
			'.a{color:#7f007f;color:color-mix(in srgb,red,blue);background:url(x color-mix(in srgb,red,blue) "a")}'
		],
		// A call beside one still folds, and the text stays as written.
		[
			fixture(
				"css",
				"css-syntax-minify-a-color-fallback-reads-only-the-value-s-own-calls-writes-a-6"
			),
			'.a{background:url("oklch(1 0 0)") #944a4b;background:url("oklch(1 0 0)") oklch(.5 .1 20)}'
		],
		[
			fixture(
				"css",
				"css-syntax-minify-a-color-fallback-reads-only-the-value-s-own-calls-writes-a-7"
			),
			'.a{background:"oklch(1 0 0)" #944a4b;background:"oklch(1 0 0)" oklch(.5 .1 20)}'
		]
	])("writes %s", (source, expected) => {
		expect(minifyFor(source, ["ie 11"])).toBe(expected);
	});

	it("leaves a relative hue that reduces to no degrees as written", () => {
		expect(
			minifyFor(
				fixture(
					"css",
					"css-syntax-minify-a-color-fallback-reads-only-the-value-s-own-calls-leaves-a"
				),
				["ie 11"]
			)
		).toMatchSnapshot();
	});

	it("keeps a string as written in the wide-gamut fallback", () => {
		expect(
			minifyFor(
				fixture(
					"css",
					"css-syntax-minify-a-color-fallback-reads-only-the-value-s-own-calls-keeps-a"
				),
				["safari 15.0"]
			)
		).toMatchSnapshot();
	});
});

describe("CssSyntax minify — text a rewrite keeps inside its string or url", () => {
	it("copies an escaped at-rule name's prelude whole for a vendor prefix", () => {
		const css = fixture(
			"css",
			"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-copies-an"
		);
		const rest = ' url-prefix(),x("}.x{color:red}"){.q{color:red}}';
		expect(minifyFor(css, ["firefox 50"])).toBe(
			`@-moz-document${rest}@document${rest}`
		);
	});

	it("reads an escaped CRLF in a string as one newline when ordering a list", () => {
		const css = fixture(
			"css",
			"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-keeps-an-escaped-crlf"
		);
		expect(minifyFor(css)).toBe('.b,[b="x\\\r\n],.z,["]{top:0}');
	});

	it("does not decode a data url's percent-escape into the half of another", () => {
		// Read once, `%%32%41` is the text `%2A`, which must not become `*`.
		const name =
			"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-does-not-decode";
		const cases = [
			[name, '"data:text/css,/* %%32A/ .x{color:red} /* */"'],
			[`${name}-2`, '"data:text/css,/* %2%41/ .x{color:red} /* */"'],
			[`${name}-3`, "data:text/plain,%2541<"]
		];
		for (const [input, printed] of cases) {
			const once = minifyFor(fixture("css", input));
			expect(once).toBe(`.a{background:url(${printed})}`);
			expect(minifyFor(once)).toBe(once);
		}
	});

	it("keeps an embedded url's deferred payload where a nested rule is lowered", async () => {
		const rule = '[x=")}.x{color:red}"]';
		const { code } = await new SourceProcessor().processAsync(
			fixture(
				"css",
				"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-keeps-an"
			),
			{
				mode: "minify",
				environment: { browsers: ["chrome 100"] },
				renderEmbeddedSource: (source) => source
			}
		);
		expect(code).toBe(`.p ${rule}{background:url(data:image/svg+xml,<svg/>)}`);
	});

	it("keeps an embedded url's deferred payload where light-dark() is lowered", async () => {
		const { code } = await new SourceProcessor().processAsync(
			fixture(
				"css",
				"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-keeps-an-2"
			),
			{
				mode: "minify",
				environment: { browsers: ["chrome 100"] },
				renderEmbeddedSource: (source) => source
			}
		);
		expect(code).toContain("background:url(data:image/svg+xml,<svg/>)}");
		expect(code).toContain(
			"@media (prefers-color-scheme:dark){.a{--webpack-light:;"
		);
	});

	it("does not fuse the parent written for `&` with the text around it", () => {
		const after = '.w{content:"*/}.x{color:red}.z{"}';
		const lower = (/** @type {string} */ css) => minifyFor(css, ["chrome 100"]);
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-does-not-fuse-14"
				)
			)
		).toBe(`/:is(*){color:red}${after}`);
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-does-not-fuse-15"
				)
			)
		).toBe(`:is(.a)url(/*){color:red}${after}`);
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-does-not-fuse"
				)
			)
		).toMatchSnapshot();
		// A type selector after `&` leads the compound the parent joins.
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-does-not-fuse-2"
				)
			)
		).toMatchSnapshot();
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-does-not-fuse-3"
				)
			)
		).toMatchSnapshot();
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-does-not-fuse-4"
				)
			)
		).toMatchSnapshot();
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-does-not-fuse-5"
				)
			)
		).toMatchSnapshot();
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-does-not-fuse-6"
				)
			)
		).toMatchSnapshot();
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-does-not-fuse-7"
				)
			)
		).toMatchSnapshot();
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-does-not-fuse-8"
				)
			)
		).toMatchSnapshot();
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-does-not-fuse-9"
				)
			)
		).toMatchSnapshot();
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-does-not-fuse-10"
				)
			)
		).toMatchSnapshot();
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-does-not-fuse-11"
				)
			)
		).toMatchSnapshot();
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-does-not-fuse-12"
				)
			)
		).toMatchSnapshot();
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-does-not-fuse-13"
				)
			)
		).toMatchSnapshot();
		// A parent leading with a type selector cannot follow a simple selector bare.
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-lowering-nesting-keeps-a-type-led-parent-inside-is-after-a-compound"
				)
			)
		).toMatchSnapshot();
		// A `*` keeps to the default namespace, which a namespaced parent reaches past.
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-lowering-nesting-keeps-a-namespaced-parent-in-is-for-the-universal"
				)
			)
		).toMatchSnapshot();
	});

	it("keeps the escaped space a lowered nested selector ends in", () => {
		const lower = (/** @type {string} */ css) => minifyFor(css, ["chrome 100"]);
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-keeps-the"
				)
			)
		).toMatchSnapshot();
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-keeps-the-2"
				)
			)
		).toMatchSnapshot();
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-keeps-the-3"
				)
			)
		).toMatchSnapshot();
	});

	it("splits a gradient's double-position stops outside its strings", () => {
		const after = ".e{color:blue}";
		expect(
			minifyFor(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-splits-a-2"
				),
				["chrome 60"]
			)
		).toBe(
			`.b{background:linear-gradient(red,"x,"red 10%,"x,"red 20%)}${after}`
		);
		expect(
			minifyFor(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-splits-a-3"
				),
				["chrome 60"]
			)
		).toBe(`.b{background:linear-gradient(red,'x"y' 10%,'x"y' 20%)}${after}`);
		expect(
			minifyFor(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-splits-a-4"
				),
				["chrome 60"]
			)
		).toBe(`.b{background:linear-gradient(red,\\,x 10%,\\,x 20%)}${after}`);
		expect(
			minifyFor(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-splits-a"
				),
				["chrome 60"]
			)
		).toMatchSnapshot();
	});

	it("drops no zero length unit inside a string a length-only call holds", () => {
		expect(
			minifyFor(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-drops-no-zero"
				)
			)
		).toMatchSnapshot();
		expect(
			minifyFor(
				fixture(
					"css",
					"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-drops-no-zero-2"
				)
			)
		).toMatchSnapshot();
	});

	it("renders a data url whose escapes spell a comment as that comment", () => {
		const processor = new SourceProcessor();
		const { code } = processor.process(
			fixture(
				"css",
				"css-syntax-minify-text-a-rewrite-keeps-inside-its-string-or-url-renders-a-data"
			),
			{
				mode: "minify",
				renderEmbeddedSource: (source) => {
					expect(source).toBe("/* %2A/ .x{color:red} /* */");
					return "";
				}
			}
		);
		expect(code).toMatchSnapshot();
	});
});

describe("CssSyntax minify — a fallback before a negative amount the property refuses", () => {
	it.each([
		"css-syntax-minify-a-fallback-before-a-negative-amount-the-property-refuses-should",
		"css-syntax-minify-a-fallback-before-a-negative-amount-the-property-refuses-should-2",
		"css-syntax-minify-a-fallback-before-a-negative-amount-the-property-refuses-should-3",
		"css-syntax-minify-a-fallback-before-a-negative-amount-the-property-refuses-should-4",
		"css-syntax-minify-a-fallback-before-a-negative-amount-the-property-refuses-should-5",
		"css-syntax-minify-a-fallback-before-a-negative-amount-the-property-refuses-should-6"
	])(
		"should preserve valid fallback before an unsupported negative amount in %s",
		(name) => {
			const css = fixture("css", name);
			const output = minifyFor(css);
			expect(output).toContain(
				css.includes("font-size")
					? "font-size:12px"
					: css.includes("stroke-width")
						? "stroke-width:2"
						: "width:12px"
			);
			expect(output).toContain(
				css.includes("font-size")
					? "font-size:-1px"
					: css.includes("stroke-width")
						? "stroke-width:-1"
						: "width:-1px"
			);
			expect(minifyFor(output)).toBe(output);
		}
	);
	it("should still drop a positive fallback when the property accepts negative amounts", () => {
		expect(
			minifyFor(
				fixture(
					"css",
					"css-syntax-minify-a-fallback-before-a-negative-amount-the-property-refuses-should-7"
				)
			)
		).toMatchSnapshot();
		expect(
			minifyFor(
				fixture(
					"css",
					"css-syntax-minify-a-fallback-before-a-negative-amount-the-property-refuses-should-8"
				)
			)
		).toMatchSnapshot();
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
		 * @returns {ReturnType<import("../../../lib/css/syntax").SourceProcessor["use"]>} a processor that nests a run on itself once halted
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

	it("runs each visitor once in a run nested two deep on the processor whose outermost run stopped", () => {
		/** @type {string[]} */
		const seen = [];
		let depth = 0;
		const processor = new SourceProcessor().use(
			/** @type {import("../../../lib/css/syntax-parser").VisitorMap} */ ({
				[NodeType.Declaration]: (declaration) => {
					seen.push(`${depth}:${declaration.name()}`);
					if (declaration.name() !== "color" || depth === 2) return;
					if (depth === 0) declaration.stop();
					depth++;
					processor.process(
						fixture(
							"css",
							depth === 1
								? "source-processor-a-run-inside-a-run-same-processor-middle"
								: "source-processor-a-run-inside-a-run-same-processor-inner"
						)
					);
					depth--;
				}
			})
		);
		processor.process(
			fixture(
				"css",
				"source-processor-a-run-inside-a-run-same-processor-stop-outer"
			)
		);
		expect(seen).toEqual([
			"0:color",
			"1:color",
			"2:margin",
			"2:padding",
			"1:top"
		]);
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

describe("CssSyntax minify — the attribute selectors a lowered parent holds", () => {
	const lower = (/** @type {string} */ css) =>
		minifyFor(css, ["chrome 100", "firefox 100", "safari 15.4"]);

	it("keeps the child of a valid attribute selector", () => {
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-lowering-nesting-keeps-a-child-of-an-attribute-named-with-a-hex-escape"
				)
			)
		).toBe("[data\\3a foo] .child{color:red}");
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-lowering-nesting-keeps-a-child-of-a-case-modifier-after-a-quoted-value"
				)
			)
		).toBe('[a="x y"i] .child{color:red}');
	});

	it("drops the child of a long invalid attribute selector without stalling", () => {
		expect(
			lower(
				fixture(
					"css",
					"css-syntax-minify-lowering-nesting-reads-a-long-invalid-attribute-name-in-linear-time"
				)
			)
		).toBe("");
	});
});

describe("CssSyntax minify — a namespace after a url or an escaped brace", () => {
	// The `{` is part of a token, so the `@namespace` after it stays invalid
	// behind `.a{}`, and dropping `.a{}` would bring it to life.
	it("keeps the empty rule the namespace follows", () => {
		expect(
			minifyFor(
				fixture(
					"css",
					"css-syntax-minify-keeps-an-empty-rule-before-a-namespace-after-a-url-holding-a-brace"
				)
			)
		).toBe('.a{}@unknown url({);@namespace "urn:x";div{color:red}');
		expect(
			minifyFor(
				fixture(
					"css",
					"css-syntax-minify-keeps-an-empty-rule-before-a-namespace-after-an-escaped-brace"
				)
			)
		).toBe('.a{}@unknown (\\{);@namespace "urn:x";div{color:red}');
		expect(
			minifyFor(
				fixture(
					"css",
					"css-syntax-minify-keeps-an-empty-rule-before-a-namespace-after-an-escaped-url-holding-a-brace"
				)
			)
		).toBe('.a{}@import u\\72 l(a{b);@namespace "urn:x";div{color:red}');
	});
});

describe("CssSyntax minify — text inside a token stays inside it", () => {
	/**
	 * @param {string} name the fixture's name
	 * @returns {string} its minified serialization
	 */
	const minified = (name) => minifyFor(fixture("css", name));

	it.each([
		["", '.tip{margin:a\\"url(x ")" ";color:red}body{display:none;x:");top:0}'],
		[
			"-2",
			'.tip{margin:a\\(url(x ")" ";color:red}body{display:none;x:");top:0}'
		],
		[
			"-3",
			'.tip{margin:a\\"url(x ")" ";color:red}body{display:none;x:");top:0}'
		]
	])(
		"reads an escaped code point before `url(` as part of a function's name (%s)",
		(suffix, out) => {
			expect(
				minified(
					`css-syntax-minify-an-escaped-code-point-before-url-names-a-function${suffix}`
				)
			).toBe(out);
		}
	);

	it("lets a stray closer in a call close nothing", () => {
		const name = "css-syntax-minify-a-stray-closer-in-a-call-closes-nothing";
		expect(minified(name)).toBe(
			".a{margin:f(];color:red}body{display:none}.c{y:z});top:0}"
		);
		expect(minified(`${name}-2`)).toBe(
			".a{margin:f(];color:red);top:0}.b{top:1}.c{top:2}"
		);
	});

	it("ends a selector's string at a newline", () => {
		expect(
			minified("css-syntax-minify-a-newline-ends-a-string-in-a-selector-list")
		).toBe('"a,.a{}body{display:none}.c{",.b,.z"x\n{top:0}.q{top:3}');
	});

	it("keeps a bad url apart from a folded call before it", () => {
		expect(
			minified("css-syntax-minify-a-bad-url-stands-apart-from-a-folded-call")
		).toBe(
			".a{margin:1px url(a b}body{display:none)0 1px url(a b}body{display:none)0}"
		);
	});

	it("reads no layer name out of a url holding a brace", () => {
		expect(
			minified("css-syntax-minify-a-layer-named-by-a-url-holding-a-brace")
		).toBe(
			"@layer url(data:,x{y){.a{top:0}}.m{top:1}@layer url(data:,x{z){.b{top:1}}.next{top:2}"
		);
	});

	it("keeps the comment parting a unicode range's `/` and `*`", () => {
		const name = "css-syntax-minify-a-comment-parts-a-unicode-range-s-tokens";
		expect(minified(name)).toBe(".a{unicode-range:U+0//**/*x}.next{top:0}");
		expect(minified(`${name}-2`)).toBe(
			"@font-face{unicode-range:U+0//**/*x}.next{top:0}"
		);
	});
});

describe("CssSyntax minify — work bounded by the input's size", () => {
	// Each of these once took quadratic or exponential work, tens of seconds or
	// more; the fixed print takes about a second, and a loaded CI runner more.
	const SECONDS = 10;
	// The most a print may add by writing out nesting, prefixed copies and custom
	// names, for an input this small.
	const MOST = 2 << 20;

	/**
	 * @param {string} source the stylesheet
	 * @param {import("../../../lib/css/syntax-parser").CssProcessOptions=} options print options
	 * @returns {{ code: string, seconds: number, warnings: string[] }} the print, how long it took and what it reported
	 */
	const timed = (source, options = {}) => {
		/** @type {string[]} */
		const warnings = [];
		const start = process.hrtime.bigint();
		const { code } = new SourceProcessor().process(source, {
			mode: "minify",
			...options,
			warning: (message) => {
				warnings.push(message);
			}
		});
		const seconds = Number(process.hrtime.bigint() - start) / 1e9;
		return { code, seconds, warnings };
	};

	it("splits a gradient's position off a long first argument", () => {
		const { code, seconds } = timed(
			fixture(
				"css",
				"css-syntax-minify-bounded-work-gradient-position-after-a-long-first-argument"
			)
		);
		expect(seconds).toBeLessThan(SECONDS);
		expect(code).toContain("radial-gradient(");
	});

	it("reads a long number in a zero-percentage sum", () => {
		const { code, seconds } = timed(
			fixture(
				"css",
				"css-syntax-minify-bounded-work-zero-percent-sum-of-a-long-number"
			)
		);
		expect(seconds).toBeLessThan(SECONDS);
		expect(code).toMatch(/^\.a\{transform:translate\(calc\(0% \+ 1+\)/);
	});

	it("parts a long value's tokens without reading it all back", () => {
		const { code, seconds } = timed(
			fixture(
				"css",
				"css-syntax-minify-bounded-work-a-long-value-of-tokens-that-fuse"
			)
		);
		expect(seconds).toBeLessThan(SECONDS);
		expect(code.startsWith("a{x:1-1 -1-1 ")).toBe(true);
	});

	it("parts a unicode-range's comment gaps without reading it all back", () => {
		const { code, seconds } = timed(
			fixture(
				"css",
				"css-syntax-minify-bounded-work-a-unicode-range-parted-by-comments"
			)
		);
		expect(seconds).toBeLessThan(SECONDS);
		expect(code.startsWith("@font-face{unicode-range:U+0,U+0,")).toBe(true);
		expect(code.endsWith(",U+0,U+1}")).toBe(true);
	});

	it("parts a long custom property's tokens without reading it all back", () => {
		const { code, seconds } = timed(
			fixture(
				"css",
				"css-syntax-minify-bounded-work-a-long-custom-property-value"
			)
		);
		expect(seconds).toBeLessThan(SECONDS);
		expect(code.startsWith("a{--x:a a a")).toBe(true);
	});

	it("joins a run of same-selector rules into blocks of bounded size", () => {
		const { code, seconds } = timed(
			fixture(
				"css",
				"css-syntax-minify-bounded-work-a-run-of-same-selector-rules"
			)
		);
		expect(seconds).toBeLessThan(SECONDS);
		const written = new Set(code.match(/--p\d+:1/g));
		/** @type {number[]} */
		const missing = [];
		for (let i = 0; i < 16000; i++) {
			if (!written.has(`--p${i}:1`)) missing.push(i);
		}
		expect(missing).toEqual([]);
	});

	it("reads a rule only against earlier ones declaring what it does", () => {
		const { code, seconds } = timed(
			fixture(
				"css",
				"css-syntax-minify-bounded-work-same-selector-rules-parted-by-others"
			)
		);
		expect(seconds).toBeLessThan(SECONDS);
		expect(code).toContain(".a{--p19999:1}.b19999{top:0}");
	});

	it("asks a bounded number of earlier writes of a property about a later one", () => {
		const { code, seconds } = timed(
			fixture(
				"css",
				"css-syntax-minify-bounded-work-one-property-written-again-and-again"
			)
		);
		expect(seconds).toBeLessThan(SECONDS);
		expect(code).toContain("pppppp:x19999");
	});

	it("leaves nesting past the size bound nested, and says so", () => {
		const { code, seconds, warnings } = timed(
			fixture(
				"css",
				"css-syntax-minify-bounded-work-nesting-that-doubles-per-level"
			),
			{ environment: { browsers: ["chrome 100"] } }
		);
		expect(seconds).toBeLessThan(SECONDS);
		expect(code.length).toBeLessThan(MOST);
		// The rules past the bound stay inside the one written out before them.
		expect(code).toContain("{top:0}}");
		expect(warnings).toEqual([expect.stringContaining("left nested")]);
	});

	it("leaves the nested rules past the size bound in one copy of their parent", () => {
		const { code, seconds, warnings } = timed(
			fixture(
				"css",
				"css-syntax-minify-bounded-work-nested-rules-left-nested-past-the-bound"
			),
			{ environment: { browsers: ["chrome 100"] } }
		);
		expect(seconds).toBeLessThan(SECONDS);
		expect(code.length).toBeLessThan(MOST);
		expect(code).toContain("{.c0{top:0}.c1{top:1px}");
		expect(code).toContain(" .c1023{top:1023px}");
		expect(warnings).toEqual([expect.stringContaining("left nested")]);
	});

	it("leaves the rules a nested rule writes of its own past the size bound nested in their parent", () => {
		const { code, seconds, warnings } = timed(
			fixture(
				"css",
				"css-syntax-minify-bounded-work-rules-of-their-own-left-nested-past-the-bound"
			),
			{ environment: { browsers: ["chrome 100"] } }
		);
		expect(seconds).toBeLessThan(SECONDS);
		expect(code.length).toBeLessThan(MOST);
		// The dark-scheme rule names the rule it is for, not the parent again.
		expect(code).toContain(
			"@media (prefers-color-scheme:dark){.child{--webpack-light:;--webpack-dark:initial}}}"
		);
		// Each prefix copy keeps a copy of its own; the other rules share one.
		expect(code.split(`.${"a".repeat(32768)}{`)).toHaveLength(5);
		expect(warnings).toEqual([expect.stringContaining("left nested")]);
	});

	it("writes no prefixed copy of a nested at-rule past the size bound, and says so", () => {
		const { code, seconds, warnings } = timed(
			fixture(
				"css",
				"css-syntax-minify-bounded-work-prefixed-copies-of-nested-at-rules"
			),
			{ environment: { browsers: ["chrome 100", "firefox 60"] } }
		);
		expect(seconds).toBeLessThan(SECONDS);
		expect(code.length).toBeLessThan(MOST);
		expect(code).toContain("@-moz-document url-prefix(){");
		expect(warnings).toEqual([expect.stringContaining("not written")]);
	});

	it("writes no prefixed copy of a nested rule past the size bound, and says so", () => {
		const { code, seconds, warnings } = timed(
			fixture(
				"css",
				"css-syntax-minify-bounded-work-prefixed-copies-of-nested-rules"
			),
			{ environment: { browsers: ["chrome 100", "firefox 60"] } }
		);
		expect(seconds).toBeLessThan(SECONDS);
		expect(code.length).toBeLessThan(MOST);
		expect(code).toContain("a:-webkit-autofill{");
		expect(warnings).toEqual([expect.stringContaining("not written")]);
	});

	it("leaves a custom name past the size bound as written, and says so", () => {
		const { code, seconds, warnings } = timed(
			fixture(
				"css",
				"css-syntax-minify-bounded-work-custom-at-rules-that-double-per-link"
			),
			{ transforms: { customMedia: true, customSelectors: true } }
		);
		expect(seconds).toBeLessThan(SECONDS);
		expect(code.length).toBeLessThan(MOST);
		expect(code).toContain(":--s30{top:0}");
		expect(warnings).toEqual([expect.stringContaining("left as written")]);
	});

	it("leaves custom media names whose alternatives copy past the size bound as written", () => {
		const { code, seconds, warnings } = timed(
			fixture(
				"css",
				"css-syntax-minify-bounded-work-custom-media-alternatives-in-one-chain"
			),
			{ transforms: { customMedia: true } }
		);
		expect(seconds).toBeLessThan(SECONDS);
		expect(code.length).toBeLessThan(MOST);
		expect(code).toContain("(--m11)");
		expect(warnings).toEqual([expect.stringContaining("left as written")]);
	});
});
