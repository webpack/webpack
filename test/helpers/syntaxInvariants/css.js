/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// What every other tool assumes when told no target: current engines only.
// Resolved rather than written out, so it does not go stale.
const MODERN_BROWSERS = require("browserslist")(
	"last 1 chrome version, last 1 firefox version, last 1 safari version, last 1 edge version"
);
const { SUBSTITUTION_FUNCTIONS } = require("../../../lib/css/data");
const { SourceProcessor } = require("../../../lib/css/syntax");
const {
	Flag,
	NodeType,
	Part,
	Tokenizer,
	TokenType,
	buildSkipSet,
	parseABlocksContents,
	parseACommaSeparatedListOfComponentValues,
	parseAComponentValue,
	parseADeclaration,
	parseAListOfComponentValues,
	parseARule,
	parseAStylesheet,
	parseAStylesheetsContents,
	pickTransforms,
	readParsedTree,
	takeParsedTree,
	unescapeIdentifier
} = require("../../../lib/css/syntax").parser;
const {
	loaderFor,
	treeDifferences,
	wantedRespelling
} = require("../../../tooling/compare-tools-harness");
const { isStackOverflow } = require("../fixture");
const { canonicalMeaning } = require("./cssMeaning");
const { cssReadings } = require("./cssReadings");
const { lifecycleRelation } = require("./lifecycle");
const {
	hasher,
	meaningRelation,
	movingRespellings,
	noticeRelation,
	oneLine,
	pathSpanWalk,
	remembering,
	shrink,
	signed,
	sliceRelation,
	spans,
	thrownText
} = require("./relations");

/** @import { CssPath, CssPrintOptions, CssTransformOptions } from "../../../lib/css/syntax-parser.js" */
/** @import { MutableToken } from "../../../lib/css/syntax-tokenizer.js" */
/** @typedef {import("../../../tooling/compare-tools-harness").PackageLoader<import("../../../tooling/compare-css-tools").CssPackages>} CssPackageLoader */

/** @type {CssPrintOptions} */
const DEFAULT_OPTIONS = {};

/** @type {CssPrintOptions} */
const TARGET_OPTIONS = { environment: { browsers: MODERN_BROWSERS } };

/** @type {CssPrintOptions} */
const TARGET_VARS_OPTIONS = {
	environment: { browsers: MODERN_BROWSERS },
	rewriteCustomProperties: true
};

// WHY: every engine `MODERN_BROWSERS` names reads nesting, color-mix and the
// rest, so under it the lowerings never run. A pinned pre-nesting target that
// reads `:is()` is the one the nesting lowering needs, and never goes stale.
/** @type {CssPrintOptions} */
const LEGACY_TARGET_OPTIONS = {
	environment: { browsers: ["chrome 100", "firefox 100", "safari 15.4"] }
};

// The option sets the invariants are held over: the ones the comparison's own
// webpack rows are measured with, the legacy target for the lowerings, and the
// readable print the `beautify` rows run.
/** @type {[string, CssPrintOptions & { mode?: "minify" | "beautify" | "copy" }][]} */
const PRESETS = [
	["default", DEFAULT_OPTIONS],
	["target", TARGET_OPTIONS],
	["target+vars", TARGET_VARS_OPTIONS],
	["legacy", LEGACY_TARGET_OPTIONS],
	["beautify", { mode: "beautify" }],
	["copy", { mode: "copy" }]
];

/**
 * @param {CssPrintOptions & CssTransformOptions & { mode?: "minify" | "beautify" | "copy" }} options one preset's minimizer options
 * @returns {(css: string) => string} the printer those options name
 */
const printerFor = (options) => {
	const { mode = "minify", ...given } = options;
	if (mode === "copy") {
		return (css) => new SourceProcessor().process(css, { ...given, mode }).code;
	}
	const printOptions = {
		transforms: pickTransforms(options),
		...given,
		mode
	};
	return (css) =>
		/** @type {{ code: string }} */ (
			new SourceProcessor().process(css, printOptions)
		).code;
};

// Each token type by what a report calls it, read off the exports rather than
// listed, so a type the tokenizer gains is named without editing this.
/** @type {Map<number, string>} */
const TOKEN_TYPE_NAMES = new Map();
for (const [name, value] of Object.entries(TokenType)) {
	TOKEN_TYPE_NAMES.set(
		value,
		name.replace(/\B(?=[A-Z][a-z])/g, " ").toLowerCase()
	);
}

// How much of a stylesheet one cut keeps at most, where the source offers a
// construct that small: the cost is two prints of it under every preset.
const CUT_CONSTRUCT_LIMIT = 2048;

/**
 * The stylesheet cut short inside and just after one token of each type, since
 * the end of the input is where the tokenizer and the parser close what the
 * source left open. Each cut keeps only the top-level construct it falls in,
 * which is all the end of the input can reach — the first one small enough.
 * @param {string} css a stylesheet
 * @returns {[string, string][]} `[where, cut]` for each place it was cut
 */
const cssCuts = (css) => {
	/** @type {Map<number, [number, number, number]>} */
	const first = new Map();
	/** @type {Set<number>} */
	const small = new Set();
	let depth = 0;
	let construct = 0;
	/**
	 * @param {number} type the token's type
	 * @param {number} start where it starts
	 * @param {number} end where it ends
	 */
	const offer = (type, start, end) => {
		if (small.has(type)) return;
		if (end - construct <= CUT_CONSTRUCT_LIMIT) {
			first.set(type, [construct, start, end]);
			small.add(type);
		} else if (!first.has(type)) {
			first.set(type, [construct, start, end]);
		}
	};
	// The stream skips a comment rather than returning it, so its callback is
	// the one place a comment is seen to cut inside.
	const stream = new Tokenizer(css, 0, undefined, (_input, start, end) => {
		offer(TokenType.Comment, start, end);
		return end;
	});
	for (;;) {
		const token = stream.consume();
		const type = token.type;
		if (type === TokenType.EOF) break;
		offer(type, token.start, token.end);
		if (
			type === TokenType.Function ||
			type === TokenType.LeftParenthesis ||
			type === TokenType.LeftSquareBracket ||
			type === TokenType.LeftCurlyBracket
		) {
			depth++;
		} else if (
			depth !== 0 &&
			(type === TokenType.RightParenthesis ||
				type === TokenType.RightSquareBracket ||
				type === TokenType.RightCurlyBracket)
		) {
			depth--;
			if (depth === 0 && type === TokenType.RightCurlyBracket) {
				construct = token.end;
			}
		} else if (depth === 0 && type === TokenType.Semicolon) {
			construct = token.end;
		}
	}
	/** @type {[string, string][]} */
	const cuts = [];
	for (const [type, [from, start, end]] of first) {
		const name = TOKEN_TYPE_NAMES.get(type) || String(type);
		if (end - start > 1) {
			cuts.push([
				`inside a ${name}`,
				css.slice(from, start + ((end - start) >> 1))
			]);
		}
		cuts.push([`after a ${name}`, css.slice(from, end)]);
	}
	return cuts;
};

/**
 * What a stylesheet says, as a flat token stream: whitespace runs collapse to
 * one marker (dropping a comment leaves the run either side of it), so only a
 * token the printer actually rewrote separates two outputs. A respelling is one,
 * which is why `#FFF` -> `#fff` between two passes reads as `differs` here.
 * @param {string} css a stylesheet
 * @returns {string} its stream, as the JSON of every token in order
 */
const tokenStream = (css) => {
	const stream = new Tokenizer(css);
	/** @type {string[]} */
	const out = [];
	for (;;) {
		const token = stream.consume();
		if (token.type === TokenType.EOF) break;
		if (token.type === TokenType.Whitespace) {
			if (out[out.length - 1] !== " ") out.push(" ");
			continue;
		}
		out.push(`${token.type}:${css.slice(token.start, token.end)}`);
	}
	return JSON.stringify(out);
};

/** @type {Record<number, string>} */
const NODE_TYPE_NAMES = {};
for (const [name, type] of Object.entries(NodeType)) {
	NODE_TYPE_NAMES[type] = name;
}

// Every part the tree reader gives a position, by name; it answers null for a
// part a node's type does not have.
const PARTS = Object.entries(Part);

/**
 * The sub-ranges a node names, as the span relation reads them.
 * @param {import("../../../lib/css/syntax-parser").CssPath} nodePath the accessor
 * @returns {readonly [string, number, number][] | undefined} each `[name, start, end]`
 */
const cssInnerRanges = (nodePath) => {
	/** @type {[string, number, number][]} */
	const inner = [];
	for (const [name, part] of PARTS) {
		const range = nodePath.rangeOf(part);
		if (range !== null) inner.push([name, range[0], range[1]]);
	}
	return inner.length === 0 ? undefined : inner;
};

/**
 * Hold the parser's ranges to what they claim about the stylesheet they came
 * from. CSS owes every part of the relation: a component value sits inside the
 * declaration that holds it, and two of them never overlap.
 * @param {string} css a stylesheet
 * @returns {import("./relations").Report[]} what the ranges broke
 */
const cssSpans = (css) =>
	spans({
		length: css.length,
		contains: true,
		siblings: true,
		walk: pathSpanWalk({
			length: css.length,
			run: (enter, exit) => {
				/** @type {Record<number, { enter: typeof enter, exit: typeof exit }>} */
				const visitors = {};
				for (const type of Object.values(NodeType)) {
					visitors[type] = { enter, exit };
				}
				new SourceProcessor().use(visitors).process(css, {});
			},
			start: (nodePath) => nodePath.range()[0],
			end: (nodePath) => nodePath.range()[1],
			name: (nodePath) => NODE_TYPE_NAMES[nodePath.type()],
			// A comment reaches the walk from the tokenizer rather than from the
			// tree, so it arrives before the rule holding it has opened.
			structural: (nodePath) => nodePath.type() !== NodeType.Comment,
			inner: cssInnerRanges
		})
	});

// What a node's own source has to be wrapped in to parse on its own. A rule
// stands alone; a declaration needs a rule around it and a component value a
// declaration, which is the offset shift each answer is read back through.
/** @type {Record<number, [string, string]>} */
const CSS_SLICE_CONTEXT = {
	[NodeType.AtRule]: ["", ""],
	[NodeType.QualifiedRule]: ["", ""],
	[NodeType.Declaration]: ["a{", "}"]
};

/** @type {[string, string]} */
const CSS_VALUE_CONTEXT = ["a{b:", "}"];

// Reparsing every node costs a parse of its own, so a stylesheet would cost its
// size times its depth. Each one is capped at this many times its own bytes,
// spent leaves first, which is where a range is most likely to be wrong.
const SLICE_BUDGET_FACTOR = 4;

/**
 * @typedef {{ type: number, start: number, end: number, size: number }} NodeRun
 */

/**
 * Every node in one stylesheet, in post-order with the size of its subtree —
 * which is what lets a subtree be read as a run rather than walked again. A
 * comment is left out: it reaches the walk from the tokenizer, so it would land
 * in whichever node happened to be open.
 * @param {string} css a stylesheet
 * @returns {NodeRun[]} each node, children before parents
 */
const cssNodeRuns = (css) => {
	/** @type {NodeRun[]} */
	const runs = [];
	// How many nodes each open node has collected, so a size is a sum rather
	// than a second descent.
	/** @type {number[]} */
	const held = [0];
	/** @type {Record<number, { enter: () => void, exit: (nodePath: CssPath) => void }>} */
	const visitors = {};
	for (const type of Object.values(NodeType)) {
		visitors[type] = {
			enter: () => {
				held.push(0);
			},
			exit: (nodePath) => {
				const inside = /** @type {number} */ (held.pop());
				if (nodePath.type() === NodeType.Comment) return;
				const size = inside + 1;
				held[held.length - 1] += size;
				runs.push({
					type: nodePath.type(),
					start: nodePath.range()[0],
					end: nodePath.range()[1],
					size
				});
			}
		};
	}
	new SourceProcessor().use(visitors).process(css, {});
	return runs;
};

/**
 * What one node's subtree says: its shape and the offsets inside it, read
 * against the node's own start so the same construct digests the same wherever
 * it was found.
 * @param {readonly NodeRun[]} runs every node in post-order
 * @param {number} at which one to digest
 * @returns {string} its digest
 */
const runDigest = (runs, at) => {
	const node = runs[at];
	/** @type {string[]} */
	const out = [];
	for (let index = at - node.size + 1; index <= at; index++) {
		const one = runs[index];
		out.push(
			`${NODE_TYPE_NAMES[one.type]}[${one.start - node.start},${
				one.end - node.start
			})`
		);
	}
	return out.join(" ");
};

/**
 * Hold each node's own source to the node it came from: the bytes between its
 * offsets, wrapped in the least context that lets them parse, give that node
 * back.
 * @param {string} css a stylesheet
 * @returns {{ reports: import("./relations").Report[], read: number, skipped: number, capped: number, repeats: number }} what broke, how many answered, and what was left out
 */
const cssSlices = (css) => {
	const runs = cssNodeRuns(css);
	/** @type {import("./relations").SliceCandidate[]} */
	const candidates = [];
	let budget = css.length * SLICE_BUDGET_FACTOR;
	let capped = 0;
	let repeats = 0;
	// One shape is one question: a bundle carries the same `Identifier[0,3)`
	// hundreds of thousands of times, and reparsing each one asks nothing the
	// first did not. Spends the budget on the shapes a source actually holds.
	/** @type {Set<string>} */
	const seen = new Set();
	for (let at = 0; at < runs.length; at++) {
		const node = runs[at];
		const said = runDigest(runs, at);
		// Before the budget, not after: a shape already asked about must not spend
		// what is left, or a bundle's millionth identifier crowds out every
		// composite node in it.
		if (seen.has(said)) {
			repeats++;
			continue;
		}
		seen.add(said);
		const text = css.slice(node.start, node.end);
		if (text.length > budget) {
			capped++;
			continue;
		}
		budget -= text.length;
		const [prefix, suffix] = CSS_SLICE_CONTEXT[node.type] || CSS_VALUE_CONTEXT;
		candidates.push({
			what: NODE_TYPE_NAMES[node.type],
			said,
			reparse: () => {
				/** @type {NodeRun[]} */
				let again;
				try {
					again = cssNodeRuns(`${prefix}${text}${suffix}`);
				} catch (_error) {
					return null;
				}
				// The node this slice is meant to be, where the wrapper put it. Read
				// out of its stylesheet the parser can take these bytes for something
				// else, or for nothing: what they lacked is context, not a range.
				const want = again.findIndex(
					(one) =>
						one.type === node.type &&
						one.start === prefix.length &&
						one.end === prefix.length + text.length
				);
				return want === -1 ? null : runDigest(again, want);
			}
		});
	}
	return { ...sliceRelation(candidates), capped, repeats };
};

/**
 * What one parse of a stylesheet amounts to: every node's type and range, the
 * names and values it derived, and the bytes the printer makes of it.
 *
 * WHY: the derived values are the point, not the offsets. An unescaped name or
 * a cached word can come back from the last parse with every offset still
 * right, and printing reads all of them — so the output is digested too, which
 * covers the derived fields a node type does not name here.
 * @param {string} css a stylesheet
 * @param {(css: string) => string} print the printer to read it back out with
 * @returns {string} the digest
 */
const cssPurityDigest = (css, print) => {
	const digest = hasher();
	/** @type {Record<number, { enter: () => void, exit: (nodePath: CssPath) => void }>} */
	const visitors = {};
	const read = (
		/** @type {import("../../../lib/css/syntax-parser").CssPath} */ nodePath
	) => {
		const type = nodePath.type();
		digest.update(`${NODE_TYPE_NAMES[type]}[${nodePath.range().join(",")})`);
		for (const [name, part] of PARTS) {
			const range = nodePath.rangeOf(part);
			if (range !== null) {
				digest.update(`|${name}:${nodePath.source(...range)}`);
			}
		}
		digest.update(`|${nodePath.name()}`);
		digest.update("\n");
	};
	for (const type of Object.values(NodeType)) {
		visitors[type] = { enter: () => {}, exit: read };
	}
	try {
		new SourceProcessor().use(visitors).process(css, {});
		digest.update(print(css));
	} catch (error) {
		// Where the stack runs out is the machine's, not the parser's answer.
		if (isStackOverflow(error)) throw error;
		return `refused: ${/** @type {Error} */ (error).message}`;
	}
	return digest.hex();
};

/**
 * What a stylesheet says, token by token, with each one's value as the parser
 * resolves it rather than as the source wrote it: an escape resolved, a string
 * without its delimiters, a number as its value and its unit folded.
 *
 * WHY: this is what a respelling has to be judged against. The raw stream
 * `idempotence` reads would call `8PX` and `8px`, or `"a"` and `'a'`, two
 * different outputs — so every respelling would report the printer for keeping
 * a spelling that says exactly what the other one says.
 * @param {string} css a stylesheet
 * @returns {string} its meaning, as the JSON of every token in order
 */
const tokenMeaning = remembering((css) => {
	const stream = new Tokenizer(css);
	/** @type {string[]} */
	const out = [];
	for (;;) {
		const token = stream.consume();
		if (token.type === TokenType.EOF) break;
		const text = css.slice(token.start, token.end);
		out.push(`${token.type}:${canonicalToken(token.type, text, token)}`);
	}
	return JSON.stringify(out);
});

/**
 * Whether the last character of a token's text is escaped: a backslash run of
 * odd length before it.
 * @param {string} text a token's text
 * @returns {boolean} true where a backslash escapes its last character
 */
const endsEscaped = (text) => {
	let at = text.length - 1;
	while (at > 0 && text[at - 1] === "\\") at--;
	return (text.length - 1 - at) % 2 === 1;
};

/**
 * What CSS Syntax §3.3 preprocesses the input into: NUL is U+FFFD, a newline
 * is LF.
 * @param {string} text source text
 * @returns {string} it, preprocessed
 */
const preprocess = (text) =>
	text.replace(/\0/g, "\uFFFD").replace(/\r\n?|\f/g, "\n");

/**
 * One token's value as the parser resolves it.
 * @param {number} type which token it is
 * @param {string} written the token as the source spelled it
 * @param {MutableToken} token the token, for a dimension's unit
 * @returns {string} its value
 */
const canonicalToken = (type, written, token) => {
	const text = preprocess(written);
	if (type === TokenType.Ident) return unescapeIdentifier(text);
	// The sigil is not part of the name, and an at-rule name is matched
	// case-insensitively where an identifier is not.
	if (type === TokenType.AtKeyword) {
		return unescapeIdentifier(text.slice(1)).toLowerCase();
	}
	if (type === TokenType.Hash) return unescapeIdentifier(text.slice(1));
	if (type === TokenType.Function) {
		return unescapeIdentifier(text.slice(0, -1)).toLowerCase();
	}
	if (type === TokenType.Url) {
		// The tokenizer's content range leaves out the layout around the URL,
		// but not an escaped space ending it: `url(a\ )` is `url(a\20)`.
		return unescapeIdentifier(
			preprocess(
				written.slice(
					token.contentStart - token.start,
					token.contentEnd - token.start
				)
			)
		);
	}
	// Whatever a bad URL held, it is invalid wherever it sits.
	if (type === TokenType.BadUrl) return "";
	if (type === TokenType.String) {
		// A string the input ends in has no closing delimiter to take off, and
		// a `\\` it ends after escapes nothing (§4.3.5), as one before a newline.
		let body = text.slice(1);
		if (
			((body.length > 0 && body.endsWith(text[0])) || body.endsWith("\\")) &&
			!endsEscaped(body)
		) {
			body = body.slice(0, -1);
		}
		return unescapeIdentifier(body.replace(/\\\n/g, ""));
	}
	if (type === TokenType.Dimension) {
		const at = token.unitStart - token.start;
		return `${Number(written.slice(0, at))}${unescapeIdentifier(
			text.slice(at)
		).toLowerCase()}`;
	}
	if (type === TokenType.Number || type === TokenType.Percentage) {
		return String(
			Number(type === TokenType.Percentage ? text.slice(0, -1) : text)
		);
	}
	return text;
};

/**
 * @typedef {object} Site
 * @property {number} start where the token begins
 * @property {number} end where it ends
 * @property {number} type which token it is
 * @property {string} text the token as the source spelled it
 * @property {number} unitStart where a dimension's unit begins, or -1
 */

/**
 * Where a declaration an escape cannot be respelled in sits: a custom property,
 * `@property`'s `initial-value`, `@function`'s `result` and a lone `{}` block
 * are kept as authored, and a `unicode-range` reads its tokens' representations.
 * @param {string} css a stylesheet
 * @returns {[number, number][]} each range, in source order
 */
const opaqueDeclarationRanges = (css) => {
	/** @type {[number, number][]} */
	const ranges = [];
	// The at-rules open around the walk: `result` stays `@function`'s inside a
	// condition nested in it.
	/** @type {string[]} */
	const atRules = [];
	/** @type {Record<number, { enter: (nodePath: CssPath) => void, exit: (nodePath: CssPath) => void }>} */
	const visitors = {
		[NodeType.AtRule]: {
			enter: (nodePath) => {
				atRules.push(nodePath.name().toLowerCase());
			},
			exit: () => {
				atRules.pop();
			}
		},
		[NodeType.Declaration]: {
			enter: () => {},
			exit: (nodePath) => {
				const name = nodePath.name().toLowerCase();
				const first = nodePath.childCount() === 1 ? nodePath.child(0) : -1;
				if (
					name.startsWith("--") ||
					// CSS Syntax 3 §7.1 reads a urange off the source text, and Chromium
					// reads one only from a literal `u`.
					name === "unicode-range" ||
					(name === "initial-value" &&
						atRules[atRules.length - 1] === "property") ||
					(name === "result" && atRules.includes("function")) ||
					(first !== -1 &&
						nodePath.type(first) === NodeType.SimpleBlock &&
						nodePath.value(first) === "{")
				) {
					ranges.push([nodePath.range()[0], nodePath.range()[1]]);
				}
			}
		}
	};
	new SourceProcessor().use(visitors).process(css, {});
	// Visited in the order the walk finishes them, which puts a nested block's
	// declarations after its parent's later ones.
	return ranges.sort((a, b) => a[0] - b[0]);
};

/**
 * Every token a respelling could rewrite, in source order.
 * @param {string} css a stylesheet
 * @returns {Site[]} the sites
 */
const cssSites = (css) => {
	const kept = opaqueDeclarationRanges(css);
	const stream = new Tokenizer(css);
	/** @type {Site[]} */
	const sites = [];
	// Both are in source order, so the ranges are walked alongside the tokens
	// rather than searched for each one: a stylesheet of custom properties holds
	// thousands, and asking every token about all of them is quadratic.
	let range = 0;
	// A container style query compares token streams as written, so the printer
	// keeps each `style()` whole (CSS Conditional 5 §5).
	let containerPrelude = false;
	let styleDepth = 0;
	for (;;) {
		const token = stream.consume();
		if (token.type === TokenType.EOF) break;
		if (styleDepth !== 0) {
			if (
				token.type === TokenType.Function ||
				token.type === TokenType.LeftParenthesis
			) {
				styleDepth++;
			} else if (token.type === TokenType.RightParenthesis) {
				styleDepth--;
			}
			continue;
		}
		if (token.type === TokenType.AtKeyword) {
			containerPrelude =
				unescapeIdentifier(
					css.slice(token.start + 1, token.end)
				).toLowerCase() === "container";
		} else if (
			token.type === TokenType.LeftCurlyBracket ||
			token.type === TokenType.Semicolon
		) {
			containerPrelude = false;
		} else if (
			containerPrelude &&
			token.type === TokenType.Function &&
			unescapeIdentifier(
				css.slice(token.start, token.end - 1)
			).toLowerCase() === "style"
		) {
			styleDepth = 1;
			continue;
		}
		while (range < kept.length && kept[range][1] <= token.start) range++;
		if (range < kept.length && token.start >= kept[range][0]) continue;
		sites.push({
			start: token.start,
			end: token.end,
			type: token.type,
			text: css.slice(token.start, token.end),
			unitStart: token.type === TokenType.Dimension ? token.unitStart : -1
		});
	}
	return sites;
};

/**
 * One character of an identifier written as the escape §4.3.7 resolves to the
 * same character, which is the spelling a minifier comparing raw text misses.
 * @param {string} name an identifier, or the name part of one
 * @returns {string | null} it with its first ASCII letter escaped, or null
 */
const asEscaped = (name) => {
	const at = name.search(/[a-z]/i);
	if (at === -1) return null;
	const code = name.charCodeAt(at).toString(16);
	// The space ends the escape, so the character after it stays its own.
	return `${name.slice(0, at)}\\${code} ${name.slice(at + 1)}`;
};

/**
 * @param {string} text a string token as written, delimiters included
 * @param {string} quote the delimiter to write it with
 * @returns {string | null} the same string under that delimiter, or null
 */
const asQuoted = (text, quote) => {
	const had = text[0];
	if (had !== '"' && had !== "'") return null;
	if (had === quote) return null;
	// Unterminated at end of input: re-delimiting it would close it.
	if (text.length < 2 || text[text.length - 1] !== had) return null;
	const body = text.slice(1, -1);
	// Already escaped for the old delimiter, and the new one is not escaped at
	// all: both would have to be rewritten, so leave those alone.
	if (body.includes("\\") || body.includes(quote)) return null;
	return `${quote}${body}${quote}`;
};

/**
 * @typedef {object} Respelling
 * @property {string} name how the row is labelled
 * @property {(site: Site) => string | null} write the token's new source text, or null to leave it alone
 */

/**
 * Each writes the same value a different way, which the spec says in so many
 * words: §4.3.7 for an escape, an ASCII case-insensitive match for a unit and
 * an at-rule name.
 *
 * WHY: an identifier is deliberately not case-respelled, though a property name
 * and a keyword are case-insensitive too. Which of those an identifier is
 * depends on where it sits, and a class, an id, a custom property, a font
 * family and a counter name are all case-sensitive — so a case respelling there
 * would report the printer for keeping a distinction the source made.
 * @type {Respelling[]}
 */
const CSS_RESPELLINGS = [
	{
		name: "escape",
		write: (site) =>
			site.type === TokenType.Ident ? asEscaped(site.text) : null
	},
	{
		name: "quote-double",
		write: (site) =>
			site.type === TokenType.String ? asQuoted(site.text, '"') : null
	},
	{
		name: "quote-single",
		write: (site) =>
			site.type === TokenType.String ? asQuoted(site.text, "'") : null
	},
	{
		name: "leading-zero",
		write: (site) => {
			if (site.type !== TokenType.Number && site.type !== TokenType.Dimension) {
				return null;
			}
			const written = site.text.replace(/^([+-]?)\./, "$10.");
			return written === site.text ? null : written;
		}
	},
	{
		name: "unit-case",
		write: (site) => {
			if (site.unitStart === -1) return null;
			const unit = site.text.slice(site.unitStart - site.start);
			const upper = unit.toUpperCase();
			return upper === unit
				? null
				: `${site.text.slice(0, site.unitStart - site.start)}${upper}`;
		}
	},
	{
		name: "at-keyword-case",
		write: (site) => {
			if (site.type !== TokenType.AtKeyword) return null;
			const upper = site.text.toUpperCase();
			return upper === site.text ? null : upper;
		}
	}
];

// A divergence the printer has not answered for yet, with what it is. Read by
// the report and the gate: an entry matching nothing is itself a finding, so
// the fix retires its entry rather than leaving it to rot.
/** @type {import("../../../tooling/compare-tools-harness").Expected[]} */
const EXPECTED = [
	{
		relation: "respelling escape",
		contains: "-> \\7a ",
		source: ["test/configCases/css/minify-css/minimize", "Tachyons 4"],
		why: "`*zoom: 1` is no declaration but the star hack an engine drops, which the printer writes back as authored, escape included"
	},
	{
		relation: "respelling escape",
		contains: "-> \\76 ",
		source: "parsing/cases/declaration.css",
		why: "`prop: {value}{value}` is no declaration: it reparses as a rule whose selector `prop:` is invalid, which the printer writes back as authored"
	},
	{
		relation: "agreement",
		contains: "css-tree unparsed module.exports = ",
		source: "entry/depend-on-non-js/",
		why: "JavaScript saved as `.css` opens no `{}` block, so the spec drops it as a rule without one; css-tree keeps it as raw text"
	},
	{
		relation: "agreement",
		contains: "css-tree unparsed \\, tool nothing",
		source: [
			"parsing/cases/revers-solidus.css",
			"css/import-media-trailing-backslash/b.css"
		],
		why: "a lone `\\` opens no `{}` block, so the spec drops it as a rule without one; css-tree keeps it as raw text"
	},
	{
		relation: "agreement",
		contains: "css-tree unparsed .dangling, tool nothing",
		source: "css/unclosed-at-module-end/a5.css",
		why: "a selector the input ends in opens no `{}` block, so the spec drops it as a rule without one; css-tree keeps it as raw text"
	},
	{
		relation: "agreement",
		contains: "css-tree unparsed <<<PRETTIER_RANGE_END>>>, tool nothing",
		source:
			"prettier-tests-format-css-range-issue2267-css-67c6134d0207/original.css",
		why: "Prettier's range marker after the last rule opens no `{}` block, so the spec drops it as a rule without one; css-tree keeps it as raw text"
	},
	{
		relation: "agreement",
		contains: "css-tree rule color: red; .class, tool nothing",
		source: "css/css-modules/style.module.css",
		why: "an unknown at-rule's block holds declarations and rules, as any block does; css-tree reads it as rules alone"
	},
	{
		relation: "agreement",
		contains: "/@unknown[3]/.class[1]: css-tree nothing, tool rule .class",
		source: "css/css-modules/style.module.css",
		why: "an unknown at-rule's block holds declarations and rules, as any block does; css-tree reads it as rules alone"
	},
	{
		relation: "agreement",
		contains: "css-tree test: (1, 2) [3, 4], { 1: 2}, tool rule test:",
		source: "css/css-modules/style.module.css",
		why: "a value holding a `{}` block beside anything else is no declaration but a rule (§5.4.5); css-tree keeps the declaration"
	},
	{
		relation: "agreement",
		contains:
			"css-tree rule result: var(--wide); @media (width < 700px), tool result: var(--wide)",
		source: "css/css-modules/style.module.css",
		why: "a `@function` body holds declarations and conditional rules, as a style rule's block does; css-tree reads it as rules alone"
	},
	{
		relation: "agreement",
		contains: "css-tree unparsed color: red;, tool color: red",
		source: "parsing/cases/at-rule.css",
		why: "an unknown at-rule's block holds declarations and rules, as any block does; css-tree reads it as rules alone"
	},
	{
		relation: "agreement",
		contains: "css-tree f: (1) [2], { g: h }, tool rule f: (1) [2],",
		source: "minify-nested-idempotent/style.css",
		why: "a value holding a `{}` block beside anything else is no declaration but a rule (§5.4.5); css-tree keeps the declaration"
	},
	{
		relation: "agreement",
		contains: "css-tree prop: {value}{value}, tool rule prop:",
		source: "parsing/cases/declaration.css",
		why: "a value holding a `{}` block beside anything else is no declaration but a rule (§5.4.5); css-tree keeps the declaration"
	},
	{
		relation: "agreement",
		contains: "css-tree rule *zoom: 1; .t11, tool rule .t11",
		source: "minimize-dead-rules/style.css",
		why: "`*zoom: 1;` in a block opens no identifier and ends at its `;`, so the spec drops it; css-tree reads it into the next rule's selector"
	},
	{
		relation: "agreement",
		contains: "css-tree unparsed url('./inline.png')",
		source: "no-extra-runtime-with-asset-modules/style.css",
		why: "a statement opening with `url(` rather than an identifier and ending at its `;` is dropped by the spec; css-tree keeps it as raw text"
	},
	{
		relation: "agreement",
		contains: "css-tree @0media \\;, tool @0media\uFFFD;",
		source: "css/escape-at-end-of-input.css",
		why: "a `\\` the input ends after is a valid escape (§4.3.8) of EOF, U+FFFD in the at-rule's name (§4.3.7); css-tree reads it as its prelude"
	}
];

/**
 * @param {string} css a stylesheet
 * @param {Site[]} sites the sites to respell
 * @param {Respelling} respelling how to respell them
 * @returns {string} the stylesheet, respelled
 */
const respell = (css, sites, respelling) => {
	let out = "";
	let read = 0;
	for (const site of sites) {
		const written = respelling.write(site);
		if (written === null) continue;
		out += css.slice(read, site.start) + written;
		read = site.end;
	}
	return out + css.slice(read);
};

/** @typedef {{ kind: "differs" | "bytes" | "throws", delta: number, note: string }} Finding */

/**
 * Whether respelling these sites moved the output, and how. An output of the
 * same length saying the same thing is not a finding: webpack keeps the
 * source's spelling where nothing beats it.
 * @param {(css: string) => string} minify the printer under test
 * @param {string} css a stylesheet
 * @param {string} minified what it minifies to
 * @param {Site[]} sites the sites to respell
 * @param {Respelling} respelling how to respell them
 * @returns {Finding | null} what moved, or null
 */
const spellingFinding = (minify, css, minified, sites, respelling) => {
	const mutated = respell(css, sites, respelling);
	if (mutated === css) return null;
	// Verified against the tokenizer rather than argued for: a respelling that
	// moved the stylesheet is dropped instead of reported.
	if (tokenMeaning(mutated) !== tokenMeaning(css)) return null;
	/** @type {string} */
	let answer;
	try {
		answer = minify(mutated);
	} catch (error) {
		return { kind: "throws", delta: 0, note: thrownText(error) };
	}
	if (answer === minified) return null;
	const says = tokenMeaning(answer) !== tokenMeaning(minified);
	if (!says && answer.length === minified.length) return null;
	return {
		kind: says ? "differs" : "bytes",
		delta: answer.length - minified.length,
		note: ""
	};
};

/**
 * What the report shows for a set of sites: how they were written, and how the
 * respelling writes them, each cut to a line around the first place they part.
 * @param {Site[]} sites the sites carrying the finding
 * @param {Respelling} respelling how they are respelled
 * @returns {string} the repro
 */
const reproOf = (sites, respelling) => {
	const from = sites.map((site) => site.text).join(" ");
	const to = sites.map((site) => respelling.write(site) || site.text).join(" ");
	// Shown from where they part rather than from the start, which for sites
	// past the line is the same prefix twice with the respelling itself cut off
	// — where the entry answering for it, read off this string, misses it too.
	let at = 0;
	while (at < from.length && at < to.length && from[at] === to[at]) at++;
	const start = at < 60 ? 0 : at - 16;
	const cut = (/** @type {string} */ text) =>
		start === 0 ? text : `…${text.slice(start)}`;
	return `    ${oneLine(cut(from), 76)}\n      -> ${oneLine(cut(to), 76)}`;
};

/**
 * Every respelling this stylesheet's output depends on.
 * @param {(css: string) => string} minify the printer under test
 * @param {string} css a stylesheet
 * @param {string} minified what it minifies to
 * @returns {import("./relations").Report[]} what moved, and the smallest repro found for each
 */
const sweepRespellings = (minify, css, minified) => {
	/** @type {import("./relations").Report[]} */
	const reports = [];
	const sites = cssSites(css);
	const moving = movingRespellings({
		respellings: CSS_RESPELLINGS.filter((one) => wantedRespelling(one.name)),
		sites,
		respell: (respelling) => respell(css, sites, respelling),
		says: tokenMeaning,
		minify,
		source: css,
		printed: minified
	});
	for (const respelling of moving) {
		/**
		 * @param {Site[]} subset the sites to respell
		 * @returns {Finding | null} what moved
		 */
		const holds = (subset) =>
			spellingFinding(minify, css, minified, subset, respelling);
		const found = holds(sites);
		if (found === null) continue;
		const relation = `respelling ${respelling.name}`;
		// Bisecting costs a minify of the whole stylesheet per step, and it is
		// there to name a repro for something that needs looking at. A divergence
		// already answered for needs none, so the sites it was found over stand.
		const answered = EXPECTED.some(
			(entry) =>
				entry.relation === relation &&
				reproOf(sites, respelling).includes(entry.contains)
		);
		const carried =
			found.kind === "throws" || answered
				? sites
				: shrink(holds, sites, found.kind);
		const blamed = (carried === sites ? found : holds(carried)) || found;
		reports.push({
			relation,
			what:
				blamed.kind === "throws"
					? `threw: ${blamed.note}`
					: `${blamed.kind}, ${signed(blamed.delta)}`,
			repro: reproOf(carried, respelling)
		});
	}
	return reports;
};

/**
 * The legal notices a stylesheet carries, read off webpack's own tokenizer, so
 * a quote in an unquoted `url()` opens no string that hides the next one: a
 * `/*!` comment, or one naming `@license` or `@preserve`, as the JavaScript minifier keeps.
 * @param {string} css a stylesheet
 * @returns {number} how many it holds
 */
const legalNotices = (css) => {
	let count = 0;
	const stream = new Tokenizer(css, 0, undefined, (input, start, end) => {
		if (
			input[start + 2] === "!" ||
			/@(?:license|preserve)/i.test(input.slice(start, end))
		) {
			count++;
		}
		return end;
	});
	while (stream.consume().type !== TokenType.EOF);
	return count;
};

/**
 * Whether the printed stylesheet keeps every legal notice its source carries,
 * which a license may require kept as written.
 * @param {string} css the stylesheet
 * @param {string} printed what a preset printed of it
 * @returns {import("./relations").Report[]} one finding where it carries fewer
 */
const noticeReports = (css, printed) =>
	noticeRelation(legalNotices, css, printed);

/** @typedef {InstanceType<typeof import("../../../tooling/compare-tools-harness").TreeEvents>} TreeEvents */

/**
 * webpack's and css-tree's tree readers, as the comparison holds one to the
 * other; `null` where css-tree is not installed, as it comes with the corpus.
 * @type {{ reference: (css: string) => TreeEvents, tree: (css: string) => TreeEvents } | null | undefined}
 */
let agreementReaders;

/**
 * Whether webpack's parser reads a stylesheet to the tree css-tree does, as
 * `yarn test:invariants:css` asks of its corpus. A stylesheet css-tree rejects
 * or webpack's parser has too little stack for answers nothing.
 * @param {string} css a stylesheet
 * @returns {import("./relations").Report[] | null} one per difference, null where css-tree is not installed
 */
const agreementReports = (css) => {
	if (agreementReaders === undefined) {
		// Lazily: the comparison script reads this file as it loads.
		const {
			CACHE,
			TREE_READERS
		} = require("../../../tooling/compare-css-tools");

		try {
			/** @type {CssPackageLoader} */
			const load = loaderFor(CACHE);
			load("css-tree");
			agreementReaders = {
				reference: /** @type {(css: string) => TreeEvents} */ (
					TREE_READERS.get("css-tree")
				),
				tree: /** @type {(css: string) => TreeEvents} */ (
					TREE_READERS.get("webpack")
				)
			};
		} catch (_error) {
			agreementReaders = null;
		}
	}
	if (agreementReaders === null) return null;
	/** @type {TreeEvents} */
	let theirs;
	try {
		theirs = agreementReaders.reference(css);
	} catch (_error) {
		return [];
	}
	/** @type {TreeEvents} */
	let tree;
	try {
		tree = agreementReaders.tree(css);
	} catch (error) {
		if (isStackOverflow(error)) return [];
		throw error;
	}
	return treeDifferences(theirs, tree, "css-tree").map((difference) => ({
		relation: "agreement",
		what: "webpack's tree reads apart from css-tree's",
		repro: `    ${difference}`
	}));
};

// What separates two selectors' parts without being one: whitespace beside
// these, or An+B's sign, is layout; between two compounds it is a combinator.
const LAYOUT_SPACE =
	/^(?:Comma|Colon|Semicolon|Declaration|QualifiedRule|AtRule)\b|^Delim [>+~-]$/;
// Whitespace before a pseudo-class is a combinator still: `.a :hover` is not `.a:hover`.
const LAYOUT_SPACE_BEFORE =
	/^(?:Comma|Semicolon|Declaration|QualifiedRule|AtRule)\b|^Delim [>+~-]$/;
// Outside a selector, whitespace beside these is what a math function needs.
const SIGN = /^Delim [+-]$/;
// An at-rule's block items follow its prelude: whitespace before one ends it.
const BLOCK_ITEM = /^(?:Declaration|QualifiedRule|AtRule)\b/;

/**
 * Whether whitespace beside a part says something outside a selector: a sign
 * needs it, and a substitution may stand for one.
 * @param {MeaningNode} part a node's part
 * @returns {boolean} true where the whitespace beside it is kept
 */
const readsSpace = (part) => {
	if (SIGN.test(part[0])) return true;
	if (!part[0].startsWith("Function ")) return false;
	const name = part[0].slice("Function ".length);
	// A custom function (`--name()`) substitutes what it returns too.
	return SUBSTITUTION_FUNCTIONS.has(name) || name.startsWith("--");
};

/** @typedef {[string, ...MeaningPart[]]} MeaningNode a node's head, then its parts */
/** @typedef {" " | MeaningNode} MeaningPart a node, or a whitespace run */

/**
 * Read a valid An+B prefix independently of its signed-number token boundaries.
 * @param {CssPath} nodePath the selector function
 * @param {MeaningPart[]} children its component-value facts
 * @returns {MeaningPart[] | undefined} the formula and unchanged selector tail, or no answer for invalid syntax
 */
const nthMeaning = (nodePath, children) => {
	if (!/^nth-(?:last-)?(?:child|of-type)$/i.test(nodePath.name())) return;
	let prefix = "";
	let hasOf = false;
	let end = -1;
	for (let i = 0; i < nodePath.childCount(); i++) {
		const child = nodePath.child(i);
		const type = nodePath.type(child);
		if (type === NodeType.Comment) continue;
		if (
			end !== -1 &&
			nodePath.source(end, nodePath.start(child)).includes("/*")
		) {
			prefix += " ";
		}
		const source = nodePath.source(...nodePath.range(child));
		end = nodePath.end(child);
		if (type === NodeType.Ident && /^of$/i.test(source)) {
			hasOf = true;
			break;
		}
		prefix += source;
	}
	if (hasOf && !/[ \t\r\n\f]$/.test(prefix)) return;
	const formula = prefix.replace(/^[ \t\r\n\f]+|[ \t\r\n\f]+$/g, "");
	if (
		!/^(?:odd|even|[+-]?\d+|[+-]?\d*n(?:[ \t\r\n\f]*[+-][ \t\r\n\f]*\d+)?)$/i.test(
			formula
		)
	) {
		return;
	}
	/** @type {MeaningPart[]} */
	const parts = [[`An+B ${formula.replace(/[ \t\r\n\f]/g, "").toLowerCase()}`]];
	if (hasOf) {
		const at = children.findIndex(
			(child) => child !== " " && /^Ident of$/i.test(child[0])
		);
		if (at === -1) return;
		parts.push(" ", ...withLayout(children.slice(at), true));
	}
	return parts;
};

/**
 * Read an attribute matcher's decoded value independently of its quote spelling.
 * @param {MeaningPart[]} parts the bracket's children without whitespace
 * @returns {MeaningPart[]} the validated value role, or the unchanged parts
 */
const attributeMeaning = (parts) => {
	const equals = parts.findIndex(
		(part) => part !== " " && part[0] === "Delim ="
	);
	if (equals < 1 || equals + 1 >= parts.length || parts.length > equals + 3) {
		return parts;
	}
	const head = parts.slice(0, equals);
	const operator = head[head.length - 1];
	if (operator !== " " && /^Delim [~|^$*]$/.test(operator[0])) head.pop();
	const validName =
		head.length === 1 && head[0] !== " " && head[0][0].startsWith("Ident ");
	const namespaced =
		(head.length === 2 || head.length === 3) &&
		head[head.length - 2] !== " " &&
		head[head.length - 2][0] === "Delim |" &&
		head[head.length - 1] !== " " &&
		head[head.length - 1][0].startsWith("Ident ") &&
		(head.length === 2 ||
			(head[0] !== " " && /^(?:Ident |Delim \*$)/.test(head[0][0])));
	if (!validName && !namespaced) return parts;
	const value = parts[equals + 1];
	if (
		value === " " ||
		value.length !== 1 ||
		!/^(?:Ident|String) /.test(value[0])
	) {
		return parts;
	}
	if (parts.length === equals + 3) {
		const flag = parts[equals + 2];
		if (flag === " " || !/^Ident [iIsS]$/.test(flag[0])) return parts;
	}
	const normalized = [...parts];
	normalized[equals + 1] = [
		`AttributeValue ${value[0].slice(value[0].indexOf(" ") + 1)}`
	];
	return normalized;
};

/**
 * What a stylesheet means, as webpack's parser reads it: every rule, at-rule,
 * declaration and component value, each token's value as the parser resolves
 * it and comments left out.
 *
 * WHY: whitespace is kept in a style rule's prelude, between two of its parts,
 * where `a b` and `a.b` differ. In a value or an at-rule's prelude two tokens
 * mean the same apart or juxtaposed, as a comment between them prints as a
 * space, but for a `+` or `-`: `calc(1px+ 2px)` is invalid, and a custom
 * property keeps the space for the `calc()` it is substituted into. A `var()`
 * may stand for a sign, so the space beside one is kept as well. A space
 * before a block's first item ends a prelude: `@a+ {}` is `@a+{}`.
 * @param {string} css a stylesheet
 * @returns {string} its meaning, as the JSON of each node's head and parts
 */
const cssMeaning = (css) => {
	/** @type {MeaningPart[][]} */
	const lists = [[]];
	// Whether each open node reads its whitespace, which a selector does.
	/** @type {boolean[]} */
	const spaced = [false];
	const sensitive = [false];
	const customs = [false];
	const supports = [false];
	const testedValues = [false];
	const selectorPayloads = [true];
	const mathPayloads = [false];
	/** @type {Record<number, { enter: (nodePath: CssPath) => void, exit: (nodePath: CssPath) => void }>} */
	const visitors = {};
	for (const type of Object.values(NodeType)) {
		visitors[type] = {
			enter: (nodePath) => {
				const kind = nodePath.type();
				mathPayloads.push(
					kind === NodeType.Function
						? /^calc$/i.test(nodePath.name())
						: kind === NodeType.SimpleBlock &&
								nodePath.value() === "(" &&
								mathPayloads[mathPayloads.length - 1]
				);
				selectorPayloads.push(
					selectorPayloads[selectorPayloads.length - 1] &&
						(kind !== NodeType.Function ||
							/^(?:is|where|has|not|nth-(?:last-)?(?:child|of-type)|global|local|host(?:-context)?|slotted|selector|cue|element)$/i.test(
								nodePath.name()
							))
				);
				const condition = supports[supports.length - 1];
				const owner =
					kind === NodeType.Function &&
					nodePath.parent !== null &&
					nodePath.type(nodePath.parent) === NodeType.AtRule
						? nodePath.name(nodePath.parent).toLowerCase()
						: "";
				const importedSupports =
					owner === "import" && /^supports$/i.test(nodePath.name());
				const styleTest =
					owner === "container" && /^style$/i.test(nodePath.name());
				let declarationTest = false;
				if (
					(condition &&
						kind === NodeType.SimpleBlock &&
						nodePath.value() === "(") ||
					importedSupports ||
					styleTest
				) {
					const tokens = nodePath
						.children()
						.filter(
							(child) =>
								nodePath.type(child) !== NodeType.Whitespace &&
								nodePath.type(child) !== NodeType.Comment
						);
					declarationTest =
						tokens.length >= 3 &&
						nodePath.type(tokens[0]) === NodeType.Ident &&
						nodePath.type(tokens[1]) === NodeType.Colon &&
						!unescapeIdentifier(
							nodePath.source(...nodePath.range(tokens[0]))
						).startsWith("--");
				}
				testedValues.push(declarationTest);
				supports.push(
					kind === NodeType.AtRule
						? /^supports$/i.test(nodePath.name())
						: (importedSupports ||
								(condition && kind === NodeType.SimpleBlock)) &&
								!declarationTest
				);
				let authoredNames = sensitive[sensitive.length - 1];
				if (
					kind === NodeType.AtRule &&
					nodePath.name().toLowerCase() === "font-feature-values"
				) {
					authoredNames = true;
				}
				if (kind === NodeType.QualifiedRule) {
					const parts = nodePath.children();
					if (
						parts.length !== 0 &&
						nodePath.type(parts[0]) === NodeType.Whitespace
					) {
						parts.shift();
					}
					if (
						parts.length !== 0 &&
						nodePath.type(parts[parts.length - 1]) === NodeType.Whitespace
					) {
						parts.pop();
					}
					if (
						parts.length === 2 &&
						nodePath.type(parts[0]) === NodeType.Colon &&
						((nodePath.type(parts[1]) === NodeType.Function &&
							/^import$/i.test(nodePath.name(parts[1]))) ||
							(nodePath.type(parts[1]) === NodeType.Ident &&
								/^export$/i.test(
									unescapeIdentifier(
										nodePath.source(...nodePath.range(parts[1]))
									)
								)))
					) {
						authoredNames = true;
					}
				}
				sensitive.push(authoredNames);
				customs.push(
					kind === NodeType.Declaration
						? nodePath.name().startsWith("--")
						: customs[customs.length - 1]
				);
				lists.push([]);
				// An attribute selector's `[]` reads none: `[ a = b ]` is `[a=b]`.
				spaced.push(
					kind === NodeType.QualifiedRule ||
						(kind === NodeType.SimpleBlock &&
							nodePath.value() === "(" &&
							nodePath.parent !== null &&
							nodePath.type(nodePath.parent) === NodeType.AtRule &&
							/^scope$/i.test(nodePath.name(nodePath.parent))) ||
						(condition &&
							kind === NodeType.Function &&
							/^selector$/i.test(nodePath.name())) ||
						(kind !== NodeType.Declaration &&
							kind !== NodeType.AtRule &&
							spaced[spaced.length - 1] &&
							!(kind === NodeType.SimpleBlock && nodePath.value() === "["))
				);
			},
			exit: (nodePath) => {
				const children = /** @type {MeaningPart[]} */ (lists.pop());
				const selectorPayload = selectorPayloads.pop();
				const mathPayload = mathPayloads.pop();
				const selector = /** @type {boolean} */ (spaced.pop());
				const authoredNames = /** @type {boolean} */ (sensitive.pop());
				const custom = customs.pop();
				const declarationTest = testedValues.pop();
				supports.pop();
				const kind = nodePath.type();
				const siblings = lists[lists.length - 1];
				if (kind === NodeType.Comment) return;
				if (kind === NodeType.Whitespace) {
					siblings.push(" ");
					return;
				}
				const property =
					kind === NodeType.Declaration ? nodePath.name().toLowerCase() : "";
				const owner =
					nodePath.parent === null
						? ""
						: nodePath.name(nodePath.parent).toLowerCase();
				const components =
					(kind === NodeType.Declaration ||
						(kind === NodeType.Function &&
							nodePath.within(NodeType.Declaration))) &&
					!authoredNames &&
					!custom &&
					property !== "composes" &&
					property !== "compose-with" &&
					!(owner === "property" && property === "initial-value") &&
					!(owner === "function" && property === "result");
				if (
					kind === NodeType.SimpleBlock &&
					nodePath.value() === "{" &&
					!authoredNames &&
					nodePath.within(NodeType.Declaration)
				) {
					// Optional, and laying the block out writes it.
					dropLastTerminator(children);
				}
				let parts = withLayout(children, selector, mathPayload, components);
				if (
					selectorPayload &&
					kind === NodeType.SimpleBlock &&
					nodePath.value() === "[" &&
					spaced[spaced.length - 1] &&
					!nodePath.within(NodeType.Declaration)
				) {
					parts = attributeMeaning(parts);
				}
				if (kind === NodeType.Function && selector) {
					parts = nthMeaning(nodePath, children) || parts;
				}
				if (declarationTest) {
					const colon = children.findIndex(
						(child) => child !== " " && child[0] === "Colon :"
					);
					parts = [
						...withLayout(children.slice(0, colon + 1), false),
						...withLayout(children.slice(colon + 1), false, false, true)
					];
				}
				let head = meaningHead(nodePath, kind, parts.length, authoredNames);
				const previous = siblings[siblings.length - 1];
				const ident = head.slice("Ident ".length);
				if (
					kind === NodeType.Ident &&
					selector &&
					selectorPayload &&
					previous !== undefined &&
					previous !== " " &&
					previous[0] === "Colon :" &&
					!ident.startsWith("--") &&
					!/^(?:import|export)$/i.test(ident)
				) {
					head = `Ident ${ident.replace(/[A-Z]/g, (char) =>
						char.toLowerCase()
					)}`;
				}
				siblings.push([head, ...parts]);
			}
		};
	}
	new SourceProcessor().use(visitors).process(css, {});
	return JSON.stringify(withLayout(lists[0], false));
};

/**
 * @param {CssPath} nodePath the node leaving the walk
 * @param {number} kind its type
 * @param {number} children how many parts it holds
 * @param {boolean} authoredNames whether declarations carry case-sensitive mapping names
 * @returns {string} what it says, its parts aside
 */
const meaningHead = (nodePath, kind, children, authoredNames) => {
	const name = NODE_TYPE_NAMES[kind];
	if (kind === NodeType.Declaration) {
		const written = nodePath.name();
		// A custom property's name is case-sensitive, every other one is not.
		const said =
			written.startsWith("--") || authoredNames
				? written
				: written.toLowerCase();
		return `${name} ${said}${
			nodePath.flag(Flag.important) ? " !important" : ""
		}`;
	}
	if (kind === NodeType.AtRule || kind === NodeType.Function) {
		const written = nodePath.name();
		const protectedName =
			written.startsWith("--") ||
			(kind === NodeType.AtRule && written.toLowerCase() === "charset") ||
			(kind === NodeType.Function &&
				!nodePath.within(NodeType.Declaration) &&
				written.toLowerCase() === "import");
		return `${name} ${
			protectedName ? unescapeIdentifier(written) : written.toLowerCase()
		}`;
	}
	if (kind === NodeType.SimpleBlock) return `${name} ${nodePath.value()}`;
	if (children !== 0 || kind === NodeType.QualifiedRule) return name;
	const text = nodePath.source(...nodePath.range());
	const token = new Tokenizer(text).consume();
	return `${name} ${canonicalToken(token.type, text, token)}`;
};

/**
 * Drops each `;` after the last declaration of a `{}` value.
 * @param {MeaningPart[]} children the block's parts, a space for each whitespace run
 * @returns {void}
 */
const dropLastTerminator = (children) => {
	let last = children.length - 1;
	while (
		last > 0 &&
		(children[last] === " " || children[last][0] === "Semicolon ;")
	) {
		last--;
	}
	children.length = last + 1;
};

/**
 * Whitespace as what it says: in a selector one space between two of its parts,
 * none at either end or beside a part that separates on its own; elsewhere one
 * beside a sign or a substitution alone.
 * @param {MeaningPart[]} children a node's parts, a space for each whitespace run
 * @param {boolean} selector whether the node reads its whitespace as a selector does
 * @param {boolean=} math whether multiplication and division delimiters separate math operands
 * @param {boolean=} components whether this list holds ordinary outer value components
 * @returns {MeaningPart[]} them, with only the spaces that say something
 */
const withLayout = (children, selector, math = false, components = false) => {
	/** @type {MeaningPart[]} */
	const out = [];
	for (let index = 0; index < children.length; index++) {
		const child = children[index];
		if (child === " ") {
			const before = out[out.length - 1];
			let after = index + 1;
			while (after < children.length && children[after] === " ") after++;
			const next = /** @type {MeaningNode} */ (children[after]);
			const componentSpace =
				components &&
				before !== undefined &&
				before !== " " &&
				next !== undefined &&
				/^(?:String|Ident|Hash|Number|Dimension|Percentage|Function|Url|SimpleBlock)\b/.test(
					before[0]
				) &&
				/^(?:String|Ident|Hash|Number|Dimension|Percentage|Function|Url|SimpleBlock)\b/.test(
					next[0]
				) &&
				(/^String\b/.test(before[0]) ||
					/^String\b/.test(next[0]) ||
					(/^(?:Function|Url)\b/.test(before[0]) &&
						/^(?:Function|Url)\b/.test(next[0])));
			if (
				before === undefined ||
				before === " " ||
				after === children.length ||
				(selector
					? LAYOUT_SPACE.test(before[0]) || LAYOUT_SPACE_BEFORE.test(next[0])
					: /^Comma\b|^Delim \/$/.test(before[0]) ||
						/^Comma\b|^Delim \/$/.test(next[0]) ||
						BLOCK_ITEM.test(next[0]) ||
						componentSpace ||
						(math &&
							(/^Delim [*/]$/.test(before[0]) ||
								/^Delim [*/]$/.test(next[0]))) ||
						(!readsSpace(before) && !readsSpace(next)))
			) {
				continue;
			}
		}
		out.push(child);
	}
	return out;
};

/**
 * Whether a readable print says what its stylesheet does (`meaning`). Only the
 * print laying out is held to it: a minifier rewrites values by contract, and
 * what its output computes needs an engine to tell.
 * @param {string} css the stylesheet
 * @param {string} printed what the preset printed of it
 * @param {CssPrintOptions & { mode?: "minify" | "beautify" | "copy" }} options the preset's options
 * @returns {import("./relations").Report[]} what it says otherwise
 */
const meaningReports = (css, printed, options) => {
	if (options.mode !== "beautify") return [];
	const before = cssMeaning(css);
	const after = cssMeaning(printed);
	if (
		before !== after &&
		before.replace(/[A-Z]/g, (char) => char.toLowerCase()) ===
			after.replace(/[A-Z]/g, (char) => char.toLowerCase())
	) {
		/** @type {import("../../../tooling/compare-tools-harness").PackageLoader<{ "css-tree": import("./cssMeaning").Reference }>} */
		const load = loaderFor(__dirname);
		try {
			const reference = load("css-tree");
			if (
				canonicalMeaning(reference, css) ===
				canonicalMeaning(reference, printed)
			) {
				return [];
			}
			// Validate formatting separately before asking the independent grammar
			// about casing; unsupported raw syntax can otherwise obscure that change.
			const control = /** @type {{ code: string }} */ (
				new SourceProcessor().process(css, {
					...options,
					mode: "beautify",
					transforms: { ...options.transforms, foldCase: false }
				})
			).code;
			if (
				cssMeaning(control) === before &&
				canonicalMeaning(reference, control) ===
					canonicalMeaning(reference, printed)
			) {
				return [];
			}
		} catch (_error) {
			// An unsupported reference grammar leaves the original finding intact.
		}
	}
	return meaningRelation(before, after);
};

/** @type {[string, import("../../../lib/css/syntax-parser").SkipOptions][]} */
const SKIPS = [
	["prelude", { selectorPrelude: true }],
	...["Ident", "Number", "Whitespace", "Function"].map(
		(name) =>
			/** @type {[string, import("../../../lib/css/syntax-parser").SkipOptions]} */ ([
				name,
				{
					types: buildSkipSet([
						NodeType[/** @type {keyof typeof NodeType} */ (name)]
					])
				}
			])
	)
];

/**
 * What a walk sees of a stylesheet's structure, sorted: how soon a block
 * streams, and so the order it is walked in, follows the nodes kept.
 * @param {string} css a stylesheet
 * @param {import("../../../lib/css/syntax-parser").SkipOptions=} skip what the parse leaves out
 * @returns {{ rules: string[], values: string[] }} each rule, and each declaration and the urls in it, by where it starts
 */
const structureOf = (css, skip) => {
	/** @type {string[]} */
	const rules = [];
	/** @type {string[]} */
	const values = [];
	new SourceProcessor()
		.use({
			[NodeType.AtRule]: (path) => {
				rules.push(`@${path.name()}[${path.start()}]`);
			},
			[NodeType.QualifiedRule]: (path) => {
				rules.push(`rule[${path.start()}]`);
			},
			[NodeType.Declaration]: (path) => {
				values.push(`${path.name()}[${path.start()}]`);
			},
			[NodeType.Url]: (path) => {
				if (path.within(NodeType.Declaration)) {
					values.push(`url[${path.start()}] ${path.value()}`);
				}
			}
		})
		.process(css, { skip });
	return { rules: rules.sort(), values: values.sort() };
};

/**
 * Whether a parse told to skip selector preludes, or leaves of one type, still
 * reads the rules a full one does, and under the first their declarations.
 * @param {string} css a stylesheet
 * @returns {import("./relations").Report[]} the first difference under each skip
 */
const skipReports = (css) => {
	const full = structureOf(css);
	/** @type {import("./relations").Report[]} */
	const reports = [];
	for (const [name, skip] of SKIPS) {
		const got = structureOf(css, skip);
		/** @type {("rules" | "values")[]} */
		const parts = name === "prelude" ? ["rules", "values"] : ["rules"];
		for (const part of parts) {
			const length = Math.max(full[part].length, got[part].length);
			for (let i = 0; i < length; i++) {
				if (full[part][i] === got[part][i]) continue;
				reports.push({
					relation: "skip",
					what: `${name} moves ${part}`,
					repro: `    ${full[part][i]}\n      -> ${got[part][i]}`
				});
				break;
			}
		}
	}
	return reports;
};

/** @type {import("./lifecycle").LifecycleSyntax} */
const LIFECYCLE = {
	create: () => {
		const processor = new SourceProcessor();
		return {
			use: (types, visitor) => {
				processor.use(types, visitor);
			},
			process: (input, options) =>
				processor.process(/** @type {string} */ (input), options)
		};
	},
	direct: {
		enums: require("../../../lib/css/syntax").parser,
		parse: (input, options) => parseAStylesheet(input, 0, options),
		take: takeParsedTree,
		read: (tree) => {
			readParsedTree(
				/** @type {NonNullable<ReturnType<typeof takeParsedTree>>} */ (tree)
			);
		}
	},
	language: "css",
	refused: [
		parseAStylesheet,
		parseAStylesheetsContents,
		parseABlocksContents,
		parseARule,
		parseADeclaration,
		parseAComponentValue,
		parseAListOfComponentValues,
		parseACommaSeparatedListOfComponentValues,
		() => takeParsedTree()
	].map((parse) => (input) => {
		parse(input);
	}),
	types: NodeType,
	probe: "@media print{a{color:red}}/*x*/b{top:0}"
};

/** @type {import("./index").SyntaxInvariants} */
const invariants = {
	printers: () =>
		PRESETS.map(([name, options]) => ({
			name,
			minify: printerFor(options),
			says: tokenStream,
			keeps: (css, printed) => [
				...noticeReports(css, printed),
				...meaningReports(css, printed, options)
			]
		})),
	spans: cssSpans,
	readings: cssReadings,
	lifecycle: (css) => lifecycleRelation(LIFECYCLE, css),
	slices: (css) => cssSlices(css).reports,
	digest: (css) => cssPurityDigest(css, printerFor(PRESETS[0][1])),
	respellings: (printer, css, printed) =>
		sweepRespellings(printer.minify, css, printed),
	cuts: cssCuts
};

module.exports = {
	...invariants,
	CSS_RESPELLINGS,
	DEFAULT_OPTIONS,
	EXPECTED,
	MODERN_BROWSERS,
	PRESETS,
	TARGET_OPTIONS,
	TARGET_VARS_OPTIONS,
	agreementReports,
	cssCuts,
	cssMeaning,
	cssPurityDigest,
	cssSlices,
	cssSpans,
	meaningReports,
	noticeReports,
	printerFor,
	skipReports,
	sweepRespellings,
	tokenStream
};
