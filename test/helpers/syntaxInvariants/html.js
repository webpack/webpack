/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const {
	builtinEmbeddedRenderer
} = require("../../../lib/html/builtinEmbeddedRenderer");
const {
	SourceProcessor,
	compressionPlugin
} = require("../../../lib/html/syntax");
const {
	A,
	Field,
	Namespace,
	NodeType,
	Part,
	Quote,
	decodeEntities,
	namespaceOf,
	parseHtml,
	pickTransforms,
	readParsedTree,
	takeParsedTree,
	tokenize
} = require("../../../lib/html/syntax-parser");
const { wantedRespelling } = require("../../../tooling/compare-tools-harness");
const { isStackOverflow } = require("../fixture");
const { lifecycleRelation } = require("./lifecycle");
const { markupReadings } = require("./markupReadings");
const {
	cutsAt,
	hasher,
	noticeRelation,
	oneLine,
	pathSpanWalk,
	shrink,
	signed,
	sliceRelation,
	spans,
	thrownText
} = require("./relations");
const { canonicalCss } = require("./xml");

/** @import { HtmlPrintOptions, HtmlTransformOptions } from "../../../lib/html/syntax-printer.js" */
/** @import { HtmlPath } from "../../../lib/html/syntax-parser.js" */

/** @type {HtmlPrintOptions} */
const DEFAULT_OPTIONS = {};

/** @type {HtmlPrintOptions} */
const AGGRESSIVE_OPTIONS = {
	collapseWhitespace: "all",
	mergeStyles: true,
	removeEmptyAttributes: true,
	removeEmptyElements: true,
	removeRedundantAttributes: "all",
	sortAttributes: true,
	sortTokenLists: true,
	removeImpliedTags: true
};

/** @type {HtmlPrintOptions} */
const EMBEDDED_OPTIONS = {
	...AGGRESSIVE_OPTIONS,
	renderEmbeddedSource: builtinEmbeddedRenderer()
};

/** @import { BuiltinEmbeddedRendererOptions as CssOptions } from "../../../lib/html/builtinEmbeddedRenderer.js" */

// `embedded` minifies a `<style>` with no target named, so no lowering inside a
// document ever runs. This names one they all run for.
/** @type {CssOptions} */
const LEGACY_CSS_OPTIONS = {
	environment: { browsers: ["chrome 100", "firefox 100", "safari 15.4"] }
};

/** @type {HtmlPrintOptions} */
const EMBEDDED_LEGACY_OPTIONS = {
	...AGGRESSIVE_OPTIONS,
	renderEmbeddedSource: builtinEmbeddedRenderer(LEGACY_CSS_OPTIONS)
};

/** @typedef {HtmlPrintOptions & { mode?: "minify" | "beautify" | "copy" }} PresetOptions */

/**
 * The option sets the invariants are held over: the two the comparison's own webpack rows run, the two a build runs, where a `<style>` and `style=""` reach the CSS minifier, and the readable print the `beautify` rows run.
 * Each names its CSS options, which `meaning` reads.
 * @type {[string, PresetOptions, CssOptions][]}
 */
const PRESETS = [
	["default", DEFAULT_OPTIONS, {}],
	["aggressive", AGGRESSIVE_OPTIONS, {}],
	["embedded", EMBEDDED_OPTIONS, {}],
	["embedded+legacy", EMBEDDED_LEGACY_OPTIONS, LEGACY_CSS_OPTIONS],
	["beautify", { mode: "beautify" }, {}],
	["copy", { mode: "copy" }, {}]
];

/**
 * @param {PresetOptions & HtmlTransformOptions} options one preset's minimizer options
 * @returns {(html: string) => string} the printer those options name
 */
const printerFor = (options) => {
	const { mode = "minify", ...given } = options;
	if (mode === "copy") {
		return (html) =>
			new SourceProcessor().process(html, { ...given, mode }).code;
	}
	const printOptions = {
		transforms: pickTransforms(options),
		...given,
		mode
	};
	return (html) =>
		/** @type {{ code: string }} */ (
			new SourceProcessor().use(compressionPlugin).process(html, printOptions)
		).code;
};

/**
 * @typedef {object} Site
 * @property {number} start where the attribute's `name=value` text begins
 * @property {number} end where it ends, past a closing delimiter
 * @property {string} name the name as the source spelled it
 * @property {string} value its value, decoded
 * @property {number} tagStart the enclosing open tag's start
 * @property {number} tagEnd its end, past the `>`
 */

/**
 * Where the tokenizer reads on from after an attribute: the state machine's own
 * answer, which a callback replaces by returning one of its own.
 * @param {number} valueStart value start, or -1 for a valueless attribute
 * @param {number} valueEnd value end
 * @param {number} nameEnd name end
 * @param {number} quoteType which delimiter the source used
 * @returns {number} the position to read on from
 */
const afterAttribute = (valueStart, valueEnd, nameEnd, quoteType) => {
	if (valueStart === -1) return nameEnd;
	return quoteType === Quote.None ? valueEnd : valueEnd + 1;
};

/**
 * Whether a name reads as HTML vocabulary rather than as another language's
 * text, which is the printer's own `_isWordSpan` asked of an attribute name.
 * Stated here rather than imported so the sweep keeps a reading of its own.
 * @param {string} name an attribute name as written
 * @returns {boolean} true when the name is a word
 */
const isWordName = (name) => /^[A-Za-z_-][^{}<>]*$/.test(name);

/**
 * Every attribute the tokenizer reports, with the open tag holding it. A close
 * tag's attributes are dropped by the tree builder, so they are dropped here,
 * as is every attribute of a tag carrying template syntax.
 * @param {string} html a document
 * @param {boolean} scripting whether to read a `noscript` as text
 * @returns {Site[]} the sites, in source order
 */
const tokenizedAttributeSites = (html, scripting) => {
	/** @type {Site[]} */
	const sites = [];
	/** @type {Site[]} */
	let pending = [];
	tokenize(html, 0, {
		scripting,
		attribute: (input, nameStart, nameEnd, valueStart, valueEnd, quoteType) => {
			const end = afterAttribute(valueStart, valueEnd, nameEnd, quoteType);
			pending.push({
				start: nameStart,
				end,
				name: input.slice(nameStart, nameEnd),
				value:
					valueStart === -1
						? ""
						: decodeEntities(input.slice(valueStart, valueEnd), true),
				tagStart: -1,
				tagEnd: -1
			});
			return end;
		},
		openTag: (input, start, end) => {
			// One name that is not a word makes the whole tag another language's:
			// `{% endif %}` tokenizes as three attributes, of which `if` is a word
			// and would otherwise be respelled into the statement holding it.
			const templated = pending.some((site) => !isWordName(site.name));
			for (const site of pending) {
				if (templated) continue;
				site.tagStart = start;
				site.tagEnd = end;
				sites.push(site);
			}
			pending = [];
			return end;
		},
		closeTag: (input, start, end) => {
			pending = [];
			return end;
		}
	});
	return sites;
};

/**
 * @param {string} html a document
 * @returns {Set<number>} where each attribute its tree holds starts
 */
const parsedAttributeStarts = (html) => {
	/** @type {Set<number>} */
	const starts = new Set();
	const pending = [parseHtml(html, 0)];
	while (pending.length !== 0) {
		const node = /** @type {number} */ (pending.pop());
		if (A.type(node) === NodeType.Element) {
			for (let i = 0; i < A.fieldCount(Field.attributes, node); i++) {
				starts.add(A.start(A.field(i, Field.attributes, node)));
			}
		}
		pending.push(...A.children(node));
		// A template's children stand in a fragment of their own.
		const content = A.field(0, Field.content, node);
		if (content !== 0) pending.push(content);
	}
	return starts;
};

/**
 * The attributes a reader with scripting on and one with it off both report.
 * Where a `noscript` holds markup, one reads as text what the other reads as
 * an attribute, and respelling that text changes the page the other gets.
 * @param {string} html a document
 * @returns {Site[]} the sites, in source order
 */
const attributeSites = (html) => {
	let sites = tokenizedAttributeSites(html, true);
	if (/<(?:svg|math)[\s\S]*<(?:script|style)/i.test(html)) {
		// Only the tree knows which namespace a `<script>` or `<style>` is in.
		const parsed = parsedAttributeStarts(html);
		sites = sites.filter((site) => parsed.has(site.start));
	}
	if (!/<noscript/i.test(html)) return sites;
	const off = new Set(
		tokenizedAttributeSites(html, false).map(
			(site) => `${site.start}:${site.end}`
		)
	);
	return sites.filter((site) => off.has(`${site.start}:${site.end}`));
};

/**
 * What a document says, as a flat token stream: names folded to lower case and
 * values decoded, so two spellings of one document read identically. Text is
 * decoded wherever it is written, which understates a difference inside a
 * `<script>` rather than reporting an escaping change as a changed document.
 * @param {string} html a document
 * @returns {string} its stream, as the JSON of every token in order
 */
const tokenStream = (html) => {
	/** @type {string[]} */
	const out = [];
	tokenize(html, 0, {
		openTag: (input, start, end, nameStart, nameEnd, selfClosing) => {
			const name = input.slice(nameStart, nameEnd).toLowerCase();
			out.push(`<${name}${selfClosing ? "/" : ""}`);
			return end;
		},
		closeTag: (input, start, end, nameStart, nameEnd) => {
			out.push(`</${input.slice(nameStart, nameEnd).toLowerCase()}`);
			return end;
		},
		attribute: (input, nameStart, nameEnd, valueStart, valueEnd, quoteType) => {
			const name = input.slice(nameStart, nameEnd).toLowerCase();
			const value =
				valueStart === -1
					? ""
					: decodeEntities(input.slice(valueStart, valueEnd), true);
			out.push(` ${name}=${value}`);
			return afterAttribute(valueStart, valueEnd, nameEnd, quoteType);
		},
		text: (input, start, end) => {
			out.push(decodeEntities(input.slice(start, end), false));
			return end;
		},
		comment: (input, start, end, dataStart, dataEnd) => {
			out.push(`<!--${input.slice(dataStart, dataEnd)}`);
			return end;
		},
		doctype: (input, start, end, nameStart, nameEnd) => {
			const name =
				nameStart === -1 ? "" : input.slice(nameStart, nameEnd).toLowerCase();
			out.push(`<!doctype ${name}`);
			return end;
		}
	});
	return JSON.stringify(out);
};

const AMPERSAND = /&/g;
const QUOTATION_MARK = /"/g;
const APOSTROPHE = /'/g;
// The characters the unquoted attribute value state ends on or rejects.
const BARE_UNSAFE = /[\t\n\f\r "'=<>`]/;
const ASCII_NAME = /^[a-z][a-z0-9-]*$/;

/**
 * @param {string} value a decoded value
 * @returns {boolean} whether it holds a C0 control character
 */
const hasControl = (value) => {
	for (const character of value) {
		if (/** @type {number} */ (character.codePointAt(0)) < 0x20) return true;
	}
	return false;
};

/**
 * @param {string} value a decoded value
 * @param {string} delimiter the delimiter it will be written in
 * @returns {string | null} the value as that delimiter's contents, or null for one holding a CR
 */
const escapeQuoted = (value, delimiter) => {
	// A CR here is one the source wrote, which reads as LF, or one a reference
	// spelled, which stays: nothing tells the two apart.
	if (value.includes("\r")) return null;
	const escaped = value.replace(AMPERSAND, "&amp;");
	return delimiter === '"'
		? escaped.replace(QUOTATION_MARK, "&#34;")
		: escaped.replace(APOSTROPHE, "&#39;");
};

/**
 * @param {string} value a decoded value
 * @returns {string | null} the value with no delimiter, or null where it needs one
 */
const bareValue = (value) => {
	if (value === "") return null;
	const escaped = value.replace(AMPERSAND, "&amp;");
	// A trailing `/` would fuse with the tag's `>` into a self-closing flag.
	if (BARE_UNSAFE.test(escaped) || escaped.endsWith("/")) return null;
	return escaped;
};

/**
 * @param {string} value a decoded value
 * @returns {string | null} every character of it as a numeric reference
 */
const asReferences = (value) => {
	// A reference bypasses the preprocessor, so an encoded CR would survive where
	// a written one is folded to LF — a different value, not a respelling of one.
	if (value === "" || hasControl(value)) return null;
	let out = "";
	for (const character of value) {
		const code = /** @type {number} */ (character.codePointAt(0));
		out += `&#x${code.toString(16)};`;
	}
	return out;
};

/**
 * @typedef {object} Respelling
 * @property {string} name how the row is labelled
 * @property {(site: Site, html: string) => string | null} write the attribute's new source text, or null to leave it alone
 * @property {((html: string) => boolean)=} skips whether a document is out of this respelling's reach
 */

/** @type {Respelling[]} */
const RESPELLINGS = [
	{
		name: "quote-double",
		write: (site) => {
			const escaped = escapeQuoted(site.value, '"');
			return escaped === null ? null : `${site.name}="${escaped}"`;
		}
	},
	{
		name: "quote-single",
		write: (site) => {
			const escaped = escapeQuoted(site.value, "'");
			return escaped === null ? null : `${site.name}='${escaped}'`;
		}
	},
	{
		name: "unquote",
		write: (site) => {
			const bare = bareValue(site.value);
			return bare === null ? null : `${site.name}=${bare}`;
		}
	},
	{
		name: "references",
		write: (site) => {
			const referenced = asReferences(site.value);
			return referenced === null ? null : `${site.name}="${referenced}"`;
		}
	},
	{
		// An attribute name is matched case-insensitively in the HTML namespace
		// only, so a document carrying foreign content is left alone whole.
		name: "name-case",
		skips: (html) => /<\s*(?:svg|math)[\s/>]/i.test(html),
		write: (site, html) =>
			ASCII_NAME.test(site.name)
				? `${site.name.toUpperCase()}${html.slice(
						site.start + site.name.length,
						site.end
					)}`
				: null
	}
];

/**
 * @param {string} html a document
 * @param {Site[]} sites the sites to respell
 * @param {Respelling} respelling how to respell them
 * @returns {string} the document, respelled
 */
const respell = (html, sites, respelling) => {
	let out = "";
	let read = 0;
	for (const site of sites) {
		const written = respelling.write(site, html);
		if (written === null) continue;
		out += html.slice(read, site.start) + written;
		read = site.end;
	}
	return out + html.slice(read);
};

// `bytes` is one output longer than the other, `differs` the two saying different
// things — which a missed boolean collapse reads as, not a worse defect than it.
/** @typedef {{ kind: "differs" | "bytes" | "throws", delta: number, mutated: string, note: string }} Finding */

/**
 * Whether respelling these sites moved the output, and how. An output of the
 * same length saying the same thing is not a finding: webpack keeps the source's
 * spelling where nothing beats it, so a delimiter survives on purpose.
 * @param {(html: string) => string} minify the printer under test
 * @param {string} html a document
 * @param {string} minified what it minifies to
 * @param {Site[]} sites the sites to respell
 * @param {Respelling} respelling how to respell them
 * @returns {Finding | null} what moved, or null
 */
const spellingFinding = (minify, html, minified, sites, respelling) => {
	const mutated = respell(html, sites, respelling);
	if (mutated === html) return null;
	// Verified against the tokenizer rather than argued for: a respelling that
	// moved the document is dropped instead of reported.
	if (tokenStream(mutated) !== tokenStream(html)) return null;
	/** @type {string} */
	let answer;
	try {
		answer = minify(mutated);
	} catch (error) {
		return {
			kind: "throws",
			delta: 0,
			mutated,
			note: thrownText(error)
		};
	}
	if (answer === minified) return null;
	const says = tokenStream(answer) !== tokenStream(minified);
	if (!says && answer.length === minified.length) return null;
	return {
		kind: says ? "differs" : "bytes",
		delta: answer.length - minified.length,
		mutated,
		note: ""
	};
};

/**
 * The enclosing tag on its own, where the finding survives being cut out of the
 * page — which is the whole of a repro someone can paste into a test.
 * @param {(html: string) => string} minify the printer under test
 * @param {string} html a document
 * @param {Site[]} sites the sites the finding shrank to
 * @param {Respelling} respelling how they are respelled
 * @returns {{ source: string, minified: string, mutated: string, answer: string } | null} the repro, or null where the page carries it
 */
const reproduce = (minify, html, sites, respelling) => {
	const { tagStart, tagEnd } = sites[0];
	if (sites.some((site) => site.tagStart !== tagStart)) return null;
	const source = html.slice(tagStart, tagEnd);
	// The slice carries the tag's other attributes too, and respelling those
	// would report the whole tag where the bisection named one attribute.
	const blamed = new Set(sites.map((site) => site.start - tagStart));
	try {
		const minified = minify(source);
		const found = spellingFinding(
			minify,
			source,
			minified,
			attributeSites(source).filter((site) => blamed.has(site.start)),
			respelling
		);
		if (found === null) return null;
		return {
			source,
			minified,
			mutated: found.mutated,
			answer: minify(found.mutated)
		};
	} catch (_error) {
		return null;
	}
};

/**
 * The tag in the output a difference falls inside, minified on its own. It is a
 * repro only where minifying that tag alone moves it too.
 * @param {(html: string) => string} minify the printer under test
 * @param {string} minified one pass's output
 * @param {number} at where the second pass first differs
 * @returns {{ source: string, again: string } | null} the repro, or null
 */
const idempotenceRepro = (minify, minified, at) => {
	let found = "";
	tokenize(minified, 0, {
		openTag: (input, start, end) => {
			if (start <= at && at < end) found = input.slice(start, end);
			return end;
		}
	});
	if (found === "") return null;
	try {
		const again = minify(found);
		return again === found ? null : { source: found, again };
	} catch (_error) {
		return null;
	}
};

/** @type {Record<number, string>} */
const NODE_TYPE_NAMES = {};
for (const [name, type] of Object.entries(NodeType)) {
	NODE_TYPE_NAMES[type] = name;
}

/**
 * The sub-ranges an element states: its own opening tag, and the name and value
 * of every attribute the source wrote into that tag. §13.2 merges a second
 * `<html>` or `<body>` tag's attributes onto the element already open, so an
 * attribute can be written outside the tag holding it and is left to the tag it
 * was written in.
 * @param {import("../../../lib/html/syntax-parser").HtmlPath} nodePath the accessor
 * @returns {readonly [string, number, number][] | undefined} each `[name, start, end]`
 */
const htmlInnerRanges = (nodePath) => {
	if (nodePath.type() !== NodeType.Element) return undefined;
	const start = nodePath.range()[0];
	const content = nodePath.rangeOf(Part.content);
	// The parser inserted this element, or the adoption agency cloned it: no tag
	// was written, so it states no offsets to hold.
	if (content === null || content[0] <= start) return undefined;
	const tagEnd = content[0];
	/** @type {[string, number, number][]} */
	const inner = [["opening tag", start, tagEnd]];
	const count = nodePath.fieldCount(Field.attributes);
	for (let index = 0; index < count; index++) {
		const attribute = nodePath.field(index, Field.attributes);
		const name = nodePath.rangeOf(Part.name, attribute);
		// The copy `<selectedcontent>` mirrors of an option's content carries
		// the option's attributes without a source of their own.
		if (name === null) continue;
		const [nameStart, nameEnd] = name;
		if (nameStart < start || nameStart >= tagEnd) continue;
		inner.push(["attribute name", nameStart, nameEnd]);
		const value = nodePath.rangeOf(Part.value, attribute);
		inner.push([
			"attribute value",
			value === null ? -1 : value[0],
			value === null ? -1 : value[1]
		]);
	}
	return inner;
};

/**
 * Hold the parser's ranges to what they claim about the document they came
 * from. HTML owes less here than CSS does, and the two exclusions are §13.2
 * rather than slack — turning them on reports 4031 and 22 findings over the
 * fixtures. An element's end is its start tag's until an end tag is read, so
 * `<html>` in a document omitting `</html>` ends before the `<body>` it holds;
 * and an element left open is closed by the next tag, so `<p>a<p>b` gives two
 * paragraphs whose ranges share those bytes.
 * @param {string} html a document
 * @returns {import("./relations").Report[]} what the ranges broke
 */
const htmlSpans = (html) =>
	spans({
		length: html.length,
		contains: false,
		siblings: false,
		walk: pathSpanWalk({
			length: html.length,
			run: (enter, exit) => {
				/** @type {Record<number, { enter: typeof enter, exit: typeof exit }>} */
				const visitors = {};
				for (const type of Object.values(NodeType)) {
					visitors[type] = { enter, exit };
				}
				new SourceProcessor().use(visitors).process(html, {});
			},
			start: (nodePath) => nodePath.range()[0],
			end: (nodePath) => nodePath.range()[1],
			name: (nodePath) => NODE_TYPE_NAMES[nodePath.type()],
			inner: htmlInnerRanges
		})
	});

/**
 * @typedef {{ what: string, type: number, tag: string, start: number, end: number, size: number, lo: number, hi: number, context: string, rebuilt: boolean, cloned: boolean, tabled: boolean }} NodeRun
 */

// §13.2.4.3's formatting elements: the ones the parser rebuilds, with no tag of
// their own, from the list of active formatting elements.
const FORMATTING_ELEMENTS = new Set(
	"a b big code em font i nobr s small strike strong tt u".split(" ")
);

// What moves a `template` to a table insertion mode (§13.2.6.4.18), which then
// reads the tags in its other children, and no fragment context hands over.
const TABLE_PARTS = new Set(
	"caption col colgroup tbody td tfoot th thead tr".split(" ")
);

/**
 * The fragment context a node's children are read back in: its tag, prefixed
 * with the namespace a foreign one lives in.
 * @param {HtmlPath} nodePath the node
 * @returns {string} the context, or `""` for a node that is not an element
 */
const fragmentContextOf = (nodePath) => {
	if (nodePath.type() !== NodeType.Element) return "";
	const namespace = namespaceOf(nodePath.node);
	if (namespace === Namespace.SVG) return `svg ${nodePath.name()}`;
	if (namespace === Namespace.MathML) return `math ${nodePath.name()}`;
	return nodePath.name();
};

// Reparsing every node costs a parse of its own, so a document would cost its
// size times its depth. Each one is capped at this many times its own bytes.
const SLICE_BUDGET_FACTOR = 4;

/**
 * Every node in one document, in post-order with the size of its subtree —
 * which is what lets a subtree be read as a run rather than walked again. `lo`
 * and `hi` are how far that subtree reaches, `context` the tag the node sat in,
 * which is what the fragment parsing algorithm needs to read it back,
 * `rebuilt` whether it sits inside a formatting element the parser rebuilt,
 * `cloned` whether it is one: a clone wrote no start tag and starts at 0, and
 * `tabled` whether a table part before it left its `template` in a table mode.
 * @param {string} html a document
 * @param {string=} fragmentContext the element to parse it as the contents of
 * @returns {NodeRun[]} each node, children before parents
 */
const htmlNodeRuns = (html, fragmentContext) => {
	/** @type {NodeRun[]} */
	const runs = [];
	/** @typedef {{ held: number, lo: number, hi: number, context: string, rebuilt: boolean, cloned: boolean, tabled: boolean }} Frame */
	/** @type {Frame[]} */
	const stack = [
		{
			held: 0,
			lo: html.length,
			hi: 0,
			context: "",
			rebuilt: false,
			cloned: false,
			tabled: false
		}
	];
	/** @type {Record<number, { enter: (nodePath: HtmlPath) => void, exit: (nodePath: HtmlPath) => void }>} */
	const visitors = {};
	for (const type of Object.values(NodeType)) {
		visitors[type] = {
			enter: (nodePath) => {
				// A rebuilt or adoption-agency clone has no start tag of its own,
				// though an end tag closing it later gives it a range.
				const cloned =
					nodePath.type() === NodeType.Element &&
					nodePath.rangeOf(Part.startTag) === null &&
					namespaceOf(nodePath.node) === Namespace.HTML &&
					FORMATTING_ELEMENTS.has(nodePath.name());
				stack.push({
					held: 0,
					lo: html.length,
					hi: 0,
					context: fragmentContextOf(nodePath),
					rebuilt: stack[stack.length - 1].rebuilt || cloned,
					cloned,
					tabled:
						stack[stack.length - 1].tabled &&
						nodePath.type() !== NodeType.DocumentFragment
				});
			},
			exit: (nodePath) => {
				const frame = /** @type {Frame} */ (stack.pop());
				const type = nodePath.type();
				const tag = type === NodeType.Element ? nodePath.name() : "";
				const start = nodePath.range()[0];
				const end = nodePath.range()[1];
				const size = frame.held + 1;
				const lo = Math.min(frame.lo, start);
				const hi = Math.max(frame.hi, end);
				const parent = stack[stack.length - 1];
				parent.held += size;
				parent.lo = Math.min(parent.lo, lo);
				parent.hi = Math.max(parent.hi, hi);
				if (parent.context === "" && TABLE_PARTS.has(tag)) parent.tabled = true;
				runs.push({
					what: `${NODE_TYPE_NAMES[type]}${tag === "" ? "" : `:${tag}`}`,
					type,
					tag,
					start,
					end,
					size,
					lo,
					hi,
					context: parent.context,
					rebuilt: frame.rebuilt,
					cloned: frame.cloned,
					tabled: frame.tabled
				});
			}
		};
	}
	new SourceProcessor()
		.use(visitors)
		.process(html, fragmentContext === undefined ? {} : { fragmentContext });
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
		out.push(`${one.what}[${one.start - node.start},${one.end - node.start})`);
	}
	return out.join(" ");
};

// §13.2.4.2's button scope: the elements a `p` above them is out of scope behind,
// as fragment contexts name them.
const BUTTON_SCOPE = new Set([
	"applet",
	"button",
	"caption",
	"html",
	"marquee",
	"object",
	"table",
	"td",
	"template",
	"th",
	"math annotation-xml",
	"math mi",
	"math mn",
	"math mo",
	"math ms",
	"math mtext",
	"svg desc",
	"svg foreignObject",
	"svg title"
]);

/**
 * Whether a node's subtree has a `table` inside a `p` in button scope, which only
 * quirks mode builds; a fragment parse is never in quirks mode, so it can't read
 * it back.
 * @param {readonly NodeRun[]} runs every node in post-order
 * @param {number} at the node
 * @returns {boolean} whether the subtree depends on the document's mode
 */
const holdsQuirksTable = (runs, at) => {
	for (let index = at - runs[at].size + 1; index <= at; index++) {
		if (runs[index].tag !== "table") continue;
		if (runs[index].context === "p") return true;
		// Post-order lists the ancestors inside the subtree nearest first, and
		// each one's `context` names the next one up.
		let name = runs[index].context;
		for (let ancestor = index + 1; ancestor <= at; ancestor++) {
			if (ancestor - runs[ancestor].size + 1 > index) continue;
			if (name === "p") return true;
			if (BUTTON_SCOPE.has(name)) break;
			name = runs[ancestor].context;
		}
	}
	return false;
};

/**
 * Whether a node's range holds the source of a node outside its subtree that a
 * rebuilt formatting element took in: the list of active formatting elements
 * decided where that one went, and no fragment context carries that list.
 * @param {readonly NodeRun[]} runs every node in post-order
 * @param {readonly number[]} rebuilt every node inside a rebuilt element, by start
 * @param {number} at the node
 * @returns {boolean} whether a node in its range went where the list put it
 */
const holdsRebuiltContent = (runs, rebuilt, at) => {
	const node = runs[at];
	const first = at - node.size + 1;
	let lo = 0;
	let hi = rebuilt.length;
	while (lo < hi) {
		const mid = (lo + hi) >>> 1;
		if (runs[rebuilt[mid]].start < node.start) lo = mid + 1;
		else hi = mid;
	}
	for (let i = lo; i < rebuilt.length; i++) {
		const index = rebuilt[i];
		if (runs[index].start >= node.end) break;
		if (index < first || index > at) return true;
	}
	return false;
};

/**
 * Hold each node's own source to the node it came from: the bytes between its
 * offsets, read back as the contents of the element they sat in, give that node
 * back.
 *
 * The context is the whole point here. §13.2 decides what a tag means from the
 * insertion mode it is read in, so `<td>x</td>` on its own is not a cell at all
 * — the parser drops it and foster-parents the text. Handing the enclosing tag
 * to the fragment parsing algorithm is the spec's own answer to that, and it is
 * what the browser does for `innerHTML`.
 *
 * Four shapes are left out rather than normalized: an element the parser
 * inserted or cloned wrote no tag to slice, an element whose end is its
 * start tag's — §13.2 leaves it there until an end tag is read — has a range
 * that does not hold its own children, so there is no slice to reparse, and
 * neither the list a rebuilt formatting element's contents depend on nor the
 * table mode a `template` is left in is a fragment context's to hand over.
 * @param {string} html a document
 * @returns {{ reports: import("./relations").Report[], read: number, skipped: number, capped: number, repeats: number }} what broke, how many answered, and what was left out
 */
const htmlSlices = (html) => {
	const runs = htmlNodeRuns(html);
	/** @type {number[]} */
	const rebuilt = [];
	for (let at = 0; at < runs.length; at++) {
		if (runs[at].rebuilt && runs[at].end > runs[at].start) rebuilt.push(at);
	}
	rebuilt.sort((a, b) => runs[a].start - runs[b].start);
	/** @type {import("./relations").SliceCandidate[]} */
	const candidates = [];
	let budget = html.length * SLICE_BUDGET_FACTOR;
	let capped = 0;
	let repeats = 0;
	let skipped = 0;
	/** @type {Set<string>} */
	const seen = new Set();
	for (let at = 0; at < runs.length; at++) {
		const node = runs[at];
		// No tag to slice, no range holding its own subtree, or nothing to be the
		// contents of: each is the document saying where the node came from.
		if (
			node.end <= node.start ||
			node.cloned ||
			node.tabled ||
			node.start > node.lo ||
			node.end < node.hi ||
			node.context === "" ||
			holdsQuirksTable(runs, at) ||
			holdsRebuiltContent(runs, rebuilt, at)
		) {
			skipped++;
			continue;
		}
		const said = runDigest(runs, at);
		if (seen.has(said)) {
			repeats++;
			continue;
		}
		seen.add(said);
		const text = html.slice(node.start, node.end);
		if (text.length > budget) {
			capped++;
			continue;
		}
		budget -= text.length;
		candidates.push({
			what: node.what,
			said,
			reparse: () => {
				/** @type {NodeRun[]} */
				let again;
				try {
					again = htmlNodeRuns(text, node.context);
				} catch (_error) {
					return null;
				}
				// A clone starts at 0, so it can span the whole slice as well.
				const want = again.findIndex(
					(one) =>
						!one.cloned &&
						one.what === node.what &&
						one.start === 0 &&
						one.end === text.length
				);
				return want === -1 ? null : runDigest(again, want);
			}
		});
	}
	const answered = sliceRelation(candidates);
	return { ...answered, skipped: answered.skipped + skipped, capped, repeats };
};

/**
 * What one parse of a document amounts to: every node's type and range, every
 * tag and attribute name and value it derived, and the bytes the printer makes
 * of it.
 *
 * WHY: the names are the point, not the offsets. `parseHtml` interns a tag or
 * attribute name a document spells for the first time as a slice of that
 * document, and drops those entries on the next parse — so a name from the
 * previous document would come back with every offset still right. Reading the
 * names back is what would catch that, and printing reads the rest.
 * @param {string} html a document
 * @param {(html: string) => string} print the printer to read it back out with
 * @returns {string} the digest
 */
const htmlPurityDigest = (html, print) => {
	const digest = hasher();
	/** @type {Record<number, { enter: () => void, exit: (nodePath: HtmlPath) => void }>} */
	const visitors = {};
	const read = (/** @type {HtmlPath} */ nodePath) => {
		const type = nodePath.type();
		digest.update(`${NODE_TYPE_NAMES[type]}[${nodePath.range().join(",")})`);
		if (type === NodeType.Element) {
			digest.update(`|<${nodePath.name()}>|${namespaceOf(nodePath.node)}`);
			const count = nodePath.fieldCount(Field.attributes);
			for (let index = 0; index < count; index++) {
				const attribute = nodePath.field(index, Field.attributes);
				digest.update(
					`|${nodePath.name(attribute)}=${nodePath.value(attribute)}`
				);
			}
		}
		digest.update("\n");
	};
	for (const type of Object.values(NodeType)) {
		visitors[type] = { enter: () => {}, exit: read };
	}
	try {
		new SourceProcessor().use(visitors).process(html, {});
		digest.update(print(html));
	} catch (error) {
		// Where the stack runs out is the machine's, not the parser's answer.
		if (isStackOverflow(error)) throw error;
		return `refused: ${/** @type {Error} */ (error).message}`;
	}
	return digest.hex();
};

/**
 * Every respelling this document's output depends on.
 * @param {(html: string) => string} minify the printer under test
 * @param {string} html the document
 * @param {string} minified what it minifies to
 * @returns {import("./relations").Report[]} what moved, and the smallest repro found for each
 */
const sweepRespellings = (minify, html, minified) => {
	/** @type {import("./relations").Report[]} */
	const reports = [];
	const sites = attributeSites(html);
	for (const respelling of RESPELLINGS) {
		if (!wantedRespelling(respelling.name)) continue;
		if (respelling.skips !== undefined && respelling.skips(html)) continue;
		/**
		 * @param {Site[]} subset the sites to respell
		 * @returns {Finding | null} what moved
		 */
		const holds = (subset) =>
			spellingFinding(minify, html, minified, subset, respelling);
		const found = holds(sites);
		if (found === null) continue;
		const carried =
			found.kind === "throws" ? sites : shrink(holds, sites, found.kind);
		// Read off the sites that were kept, so the byte count is the repro's and
		// not every respelled attribute's added up.
		const blamed = (carried === sites ? found : holds(carried)) || found;
		const repro =
			blamed.kind === "throws"
				? null
				: reproduce(minify, html, carried, respelling);
		reports.push({
			relation: `respelling ${respelling.name}`,
			what:
				blamed.kind === "throws"
					? `threw: ${blamed.note}`
					: `${blamed.kind}, ${signed(blamed.delta)}`,
			repro:
				repro === null
					? `    ${oneLine(
							html.slice(carried[0].tagStart, carried[0].tagEnd),
							80
						)}   (only in the page)`
					: `    ${oneLine(repro.source, 76)}  ->  ${oneLine(
							repro.minified,
							76
						)}\n    ${oneLine(repro.mutated, 76)}  ->  ${oneLine(
							repro.answer,
							76
						)}`
		});
	}
	return reports;
};

// Elements an empty, attribute-less one of which renders nothing, so it splits
// no word: inline ones, and the metadata ones, which are `display: none`. One
// with attributes is kept, and its edges are edges.
const EMPTY_INLINE_ELEMENTS = new Set(
	"a abbr b base bdi bdo cite code data del dfn em i ins kbd label link mark meta s samp script small span strong style sub sup time u var".split(
		" "
	)
);

/**
 * What a document says, read by webpack's own parser: the words of its text and
 * each `<style>` sheet in its canonical CSS form, plus, where `tree` is set, every
 * element with its namespace and attribute names, in order. Attribute values,
 * whitespace, comments and `<script>` bodies are left out, as the printer and its
 * renderers respell those by contract (`type=IMAGE` → `image`, a `srcset`'s spaces).
 * @param {string} html a document
 * @param {boolean} tree whether the element tree is read too
 * @param {CssOptions} cssOptions the options the sheets are minified with
 * @param {boolean=} edgesDrop whether whitespace at every element's edge may go, as `collapseWhitespace: "all"` drops it
 * @param {boolean=} sheetsDrop whether a `<style>` whose sheet minifies to nothing may go, as a renderer under `removeEmptyElements` drops it
 * @returns {{ said: string[], sheets: string[] }} what it says, and each non-empty sheet
 */
const htmlMeaning = (html, tree, cssOptions, edgesDrop, sheetsDrop) => {
	/** @type {string[]} */
	const said = [];
	/** @type {string[]} */
	const sheets = [];
	/** @type {string[]} */
	const open = [];
	// Text a comment splits is one run, as the DOM's text content reads it.
	let run = "";
	/**
	 * @returns {void} the run's words said, and the run emptied
	 */
	const flush = () => {
		const words = run.replace(/\s+/g, " ").trim();
		if (words !== "") for (const word of words.split(" ")) said.push(word);
		run = "";
	};
	// An inline element splits the run only once something is found inside it.
	let pending = false;
	const settle = () => {
		if (pending) flush();
		pending = false;
	};
	/** @type {Record<number, { enter: (nodePath: HtmlPath) => void, exit: (nodePath: HtmlPath) => void }>} */
	const visitors = {
		[NodeType.Element]: {
			enter: (nodePath) => {
				settle();
				if (
					!tree &&
					EMPTY_INLINE_ELEMENTS.has(nodePath.name()) &&
					nodePath.fieldCount(Field.attributes) === 0
				) {
					pending = true;
				} else {
					flush();
				}
				open.push(nodePath.name());
				if (!tree) return;
				/** @type {string[]} */
				const names = [];
				const count = nodePath.fieldCount(Field.attributes);
				for (let index = 0; index < count; index++) {
					names.push(nodePath.name(nodePath.field(index, Field.attributes)));
				}
				said.push(
					`<${namespaceOf(nodePath.node)}:${nodePath.name()} ${names
						.sort()
						.join(" ")}>`
				);
			},
			exit: (nodePath) => {
				if (pending) pending = false;
				else flush();
				open.pop();
				if (tree) said.push(`</${nodePath.name()}>`);
			}
		},
		[NodeType.Text]: {
			enter: (nodePath) => {
				// Whitespace an empty inline element holds sits at both its edges.
				if (pending && edgesDrop && /^\s*$/.test(nodePath.value())) return;
				const parent = open[open.length - 1];
				const text = nodePath.value();
				if (parent === "style") {
					const css = canonicalCss(text, cssOptions);
					// A sheet that says nothing leaves a dropped `<style>` as empty as none.
					if (css === "" && sheetsDrop) return;
					settle();
					if (css !== "") sheets.push(css);
					return;
				}
				settle();
				if (parent === "script") return;
				run += text;
			},
			exit: () => {}
		}
	};
	new SourceProcessor().use(visitors).process(html, {});
	flush();
	return { said, sheets };
};

/**
 * Whether the output's sheets say what the source's do, in order. An output
 * sheet may stand for several consecutive source sheets merged into one, and is
 * matched against them joined only then, so an open value can't swallow a sheet.
 * @param {string[]} source the source's canonical sheets
 * @param {string[]} output the output's canonical sheets
 * @param {CssOptions} cssOptions the options the sheets are minified with
 * @returns {boolean} true when every source sheet is accounted for
 */
const sameSheets = (source, output, cssOptions) => {
	let at = 0;
	for (const sheet of output) {
		let joined = "";
		do {
			if (at === source.length) return false;
			joined += source[at++];
		} while (canonicalCss(joined, cssOptions) !== sheet);
	}
	return at === source.length;
};

/**
 * Whether the printed document says what its source does (`meaning`): the
 * same words, its sheets the same canonical CSS and, where no option removes
 * elements or attributes, the same element tree.
 * @param {string} html the document
 * @param {string} printed what the preset printed of it
 * @param {HtmlPrintOptions} options the preset's printer options
 * @param {CssOptions} cssOptions the preset's CSS options
 * @returns {import("./relations").Report[]} what it says otherwise
 */
const meaningReports = (html, printed, options, cssOptions) => {
	// The tree is held only where no option removes elements or attributes,
	// which every other preset's options name.
	const tree =
		!options.removeEmptyElements &&
		!options.removeEmptyAttributes &&
		!options.removeRedundantAttributes &&
		!options.mergeStyles;
	const edgesDrop = options.collapseWhitespace === "all";
	const sheetsDrop =
		options.removeEmptyElements === true &&
		options.renderEmbeddedSource !== undefined;
	const before = htmlMeaning(html, tree, cssOptions, edgesDrop, sheetsDrop);
	const after = htmlMeaning(printed, tree, cssOptions, edgesDrop, sheetsDrop);
	let at = 0;
	while (at < before.said.length && before.said[at] === after.said[at]) at++;
	if (at < before.said.length || at < after.said.length) {
		return [
			{
				relation: "meaning",
				what: "the minified document says something else",
				repro: `    ${oneLine(
					before.said.slice(at, at + 4).join(" "),
					76
				)}  ->  ${oneLine(after.said.slice(at, at + 4).join(" "), 76)}`
			}
		];
	}
	if (!sameSheets(before.sheets, after.sheets, cssOptions)) {
		return [
			{
				relation: "meaning",
				what: "a minified stylesheet says something else",
				repro: `    ${oneLine(before.sheets.join(" "), 76)}  ->  ${oneLine(
					after.sheets.join(" "),
					76
				)}`
			}
		];
	}
	return [];
};

// A comment's data that is code rather than a comment: a downlevel conditional
// comment drives IE's branching and `#` opens a server-side include.
const KEPT_COMMENT = /^\s*(?:\[if|\[endif|<!\[|#)/;

/**
 * The comments a document carries that no minifier may drop, read by webpack's
 * own parser: each conditional comment or server-side include, and each
 * `<?…?>` a server reads as a template tag, which the tree holds as a
 * processing instruction.
 * @param {string} html a document
 * @returns {number} how many it carries
 */
const keptComments = (html) => {
	let count = 0;
	new SourceProcessor()
		.use({
			[NodeType.Comment]: {
				enter: (nodePath) => {
					if (KEPT_COMMENT.test(nodePath.value())) count++;
				},
				exit: () => {}
			},
			[NodeType.ProcessingInstruction]: {
				enter: () => {
					count++;
				},
				exit: () => {}
			}
		})
		.process(html, {});
	return count;
};

/**
 * Whether the printed document keeps every comment its source carries that
 * is code rather than a comment (`notices`).
 * @param {string} html the document
 * @param {string} printed what a preset printed of it
 * @returns {import("./relations").Report[]} one finding where it carries fewer
 */
const noticeReports = (html, printed) =>
	noticeRelation(keptComments, html, printed);

// Where a cut lands, by the construct it interrupts: each pattern ends where the
// document is cut, just inside what the end of the input then has to close.
/** @type {[string, RegExp][]} */
const HTML_CUTS = [
	["in a start tag's name", /<[a-z]/gi],
	["in an end tag's name", /<\/[a-z]/gi],
	["in an attribute's name", /<[a-z][^\s<>]*\s+[a-z]/gi],
	["after an attribute's =", /<[a-z][^\s<>]*\s+[a-z-]+=/gi],
	["in a double-quoted value", /[=]"[^"]/g],
	["in a single-quoted value", /[=]'[^']/g],
	["in an unquoted value", /[=][a-z0-9]/gi],
	["before a tag's >", /<[a-z][^<>]*(?=>)/gi],
	["between a tag's / and >", /<[a-z][^<>]*\/(?=>)/gi],
	["in a comment", /<!--./g],
	["in a doctype", /<!doctype/gi],
	["in a character reference", /&[a-z#]/gi],
	["in a <style> body", /<style[^>]*>[^<]/gi],
	["in a <script> body", /<script[^>]*>[^<]/gi],
	["in escapable raw text", /<(?:textarea|title)[^>]*>[^<]/gi],
	["in foreign content", /<(?:svg|math)[^>]*>/gi],
	["in a CDATA section", /<!\[CDATA\[./g],
	["in a style attribute", /style="[^"]/gi]
];

/**
 * Each element of a document where it starts, its attributes and children. The
 * end is left out: text a parse skips closes its element a whitespace run early.
 * @param {string} html a document
 * @param {import("../../../lib/html/syntax-parser").HtmlAstSkip=} skip what the parse leaves out
 * @returns {string[]} one line per element, in document order
 */
const elementsOf = (html, skip) => {
	/** @type {string[]} */
	const out = [];
	const pending = [parseHtml(html, 0, { skip })];
	while (pending.length !== 0) {
		const node = /** @type {number} */ (pending.pop());
		const children = A.children(node);
		if (A.type(node) === NodeType.Element) {
			/** @type {string[]} */
			const attributes = [];
			for (let i = 0; i < A.fieldCount(Field.attributes, node); i++) {
				const attribute = A.field(i, Field.attributes, node);
				attributes.push(
					`${A.name(attribute)}[${A.start(attribute)},${A.end(attribute)}]`
				);
			}
			const inner = children.filter(
				(child) => A.type(child) === NodeType.Element
			).length;
			out.push(
				`${A.name(node)}[${A.start(node)}] ${attributes.join(
					" "
				)} holding ${inner}`
			);
		}
		for (let i = children.length - 1; i >= 0; i--) pending.push(children[i]);
	}
	return out;
};

/**
 * Whether a parse told to skip text, comments or the doctype still builds the
 * elements a full one does.
 * @param {string} html a document
 * @returns {import("./relations").Report[]} the first difference under each skip
 */
const skipReports = (html) => {
	const full = elementsOf(html);
	/** @type {import("./relations").Report[]} */
	const reports = [];
	for (const skip of [
		{ text: true },
		{ comments: true },
		{ doctype: true },
		{ text: true, comments: true, doctype: true }
	]) {
		const got = elementsOf(html, skip);
		const length = Math.max(full.length, got.length);
		for (let i = 0; i < length; i++) {
			if (full[i] === got[i]) continue;
			reports.push({
				relation: "skip",
				what: `${Object.keys(skip).join("+")} moves an element`,
				repro: `    ${full[i]}\n      -> ${got[i]}`
			});
			break;
		}
	}
	return reports;
};

/**
 * @param {InstanceType<typeof SourceProcessor>} processor a processor
 * @returns {import("./lifecycle").LifecycleProcessor} it, as the relation runs it
 */
const lifecycleProcessor = (processor) => ({
	use: (types, visitor) => {
		processor.use(types, visitor);
	},
	process: (input, options) =>
		processor.process(/** @type {string} */ (input), options)
});

/** @type {import("./lifecycle").LifecycleSyntax} */
const LIFECYCLE = {
	create: () =>
		lifecycleProcessor(new SourceProcessor().use(compressionPlugin)),
	plain: () => lifecycleProcessor(new SourceProcessor()),
	direct: {
		enums: require("../../../lib/html/syntax-parser"),
		parse: (input, options) => parseHtml(input, 0, options),
		take: takeParsedTree,
		read: (tree) => {
			readParsedTree(
				/** @type {NonNullable<ReturnType<typeof takeParsedTree>>} */ (tree)
			);
		}
	},
	inside: [
		(input) => {
			new SourceProcessor().process(input, { fragmentContext: "textarea" });
		}
	],
	language: "html",
	refused: [
		(input) => {
			parseHtml(input);
		},
		() => {
			takeParsedTree();
		}
	],
	types: NodeType,
	probe: "<ul><li a=1>x<li>y</ul><!--c-->"
};

/** @type {import("./index").SyntaxInvariants} */
const invariants = {
	printers: () =>
		PRESETS.map(([name, options, cssOptions]) => {
			const minify = printerFor(options);
			return {
				name,
				minify,
				says: tokenStream,
				repro: (printed, at) => idempotenceRepro(minify, printed, at),
				keeps: (html, printed) => [
					...meaningReports(html, printed, options, cssOptions),
					...noticeReports(html, printed)
				]
			};
		}),
	spans: htmlSpans,
	streams: true,
	readings: (html) => markupReadings(html, false),
	lifecycle: (html) => lifecycleRelation(LIFECYCLE, html),
	slices: (html) => htmlSlices(html).reports,
	digest: (html) => htmlPurityDigest(html, printerFor(PRESETS[0][1])),
	respellings: (printer, html, printed) =>
		sweepRespellings(printer.minify, html, printed),
	cuts: (html) => cutsAt(html, HTML_CUTS)
};

// The invariants, plus the presets and printers the comparison script runs.
module.exports = {
	...invariants,
	AGGRESSIVE_OPTIONS,
	DEFAULT_OPTIONS,
	EMBEDDED_LEGACY_OPTIONS,
	EMBEDDED_OPTIONS,
	HTML_CUTS,
	PRESETS,
	htmlPurityDigest,
	htmlSlices,
	htmlSpans,
	htmlMeaning,
	idempotenceRepro,
	meaningReports,
	noticeReports,
	printerFor,
	sameSheets,
	skipReports,
	sweepRespellings,
	tokenStream
};
