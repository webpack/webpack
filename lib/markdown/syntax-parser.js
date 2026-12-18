/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const LocConverter = require("../util/LocConverter");
const { resumeVisitors } = require("../util/haltVisitors");
const {
	decodeMarkdownEntities,
	readCharacterReference
} = require("./decode-entities");
const { normalizeMarkdownOptions } = require("./parse-options");
const {
	A,
	COLUMN_FIELDS,
	EMPTY_I32,
	EMPTY_U8,
	Field,
	Flag,
	LIST_ITEMS_FLOOR,
	NodeType,
	Part,
	ReferenceType,
	S,
	SyntaxParser,
	SyntaxTree,
	T,
	activeTrees,
	appendSource,
	checkedOf,
	editedTree,
	growListItems,
	referenceTypeOf,
	returnLent,
	sealChildren,
	swapColumn,
	swapVisitorPath,
	walkNode
} = require("./syntax-core");
const {
	CC_ASTERISK,
	CC_CR,
	CC_GRAVE_ACCENT,
	CC_LEFT_PARENTHESIS,
	CC_LEFT_SQUARE,
	CC_LF,
	CC_LOW_LINE,
	CC_NUMBER_SIGN,
	CC_REVERSE_SOLIDUS,
	CC_RIGHT_PARENTHESIS,
	CC_RIGHT_SQUARE,
	CC_SPACE,
	CC_TAB,
	CC_TILDE,
	TOKEN_NAME,
	TokenType,
	atxHeadingDepth,
	endsHtmlBlock,
	expandLineIndent,
	findDelimiterClose,
	findEmphasis,
	findLinkLabelEnd,
	indentEnd,
	indentWidth,
	interruptsParagraph: interruptsParagraphSource,
	isAsciiPunctuation,
	isBlankLine,
	isBlockQuotePrefix,
	isFenceClose,
	isFootnoteDefinitionLine,
	isHtmlBlockStart,
	isLazyListContinuation,
	isLeftFlanking,
	isLiteralQuotedLine,
	isMarkdownWhitespace,
	isThematicBreak,
	lineOffset,
	normalizeLinkLabel,
	quoteEmission,
	readAutolink,
	readFenceOpen,
	readHtmlBlockTerminator,
	readInlineHtml,
	readLinkDefinition,
	readListMarker,
	readResource,
	setextDepth,
	sliceLine,
	splitLines,
	tokenize: tokenizeSource,
	unchangedLine
} = require("./syntax-tokenizer");

/** @import { DeferredInline, SyntaxPath } from "./syntax-core.js" */
/** @typedef {number} MarkdownNodeRef */
/** @typedef {MarkdownNodeRef} Node */
/** @typedef {"error" | "warning"} ParseErrorSeverity */
/** @import { MarkdownDialect, MarkdownFrontmatterOption } from "./parse-options.js" */
/**
 * @typedef {object} MarkdownParseOptions
 * @property {MarkdownDialect=} dialect `"commonmark"` (default) or `"gfm"`
 * @property {MarkdownFrontmatterOption=} frontmatter recognize YAML/TOML at the document start
 * @property {((input: string, code: string, start: number, end: number, severity: ParseErrorSeverity) => void)=} parseError each parse problem
 */
/**
 * @typedef {object} MarkdownProcessOptions
 * @property {boolean=} tree keep the parsed tree
 * @property {MarkdownDialect=} dialect `"commonmark"` (default) or `"gfm"`
 * @property {MarkdownFrontmatterOption=} frontmatter recognize YAML/TOML at the document start
 * @property {((input: string, code: string, start: number, end: number, severity: ParseErrorSeverity) => void)=} parseError each parse problem
 */
/**
 * @typedef {object} MarkdownPrintOptions
 * @property {"minify" | "beautify"=} mode print mode
 */
/** @typedef {(typeof NodeType)[keyof typeof NodeType]} MarkdownNodeType a `NodeType` member */
/** @typedef {2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26} MarkdownChildType a child of `Field.children` */
/**
 * Markdown's parts by node type, which type each visitor's path.
 * @typedef {{
 * types: MarkdownNodeType,
 * field: typeof Field.children,
 * flag: typeof Flag.ordered | typeof Flag.setext | typeof Flag.spread | typeof Flag.indented | typeof Flag.autolink | typeof Flag.email | typeof Flag.underscore | typeof Flag.task,
 * part: typeof Part.url | typeof Part.title | typeof Part.lang | typeof Part.meta,
 * text: typeof Part.url | typeof Part.title | typeof Part.lang | typeof Part.meta,
 * fields: { 1: typeof Field.children, 2: typeof Field.children, 3: typeof Field.children, 4: never, 5: typeof Field.children, 6: typeof Field.children, 7: typeof Field.children, 8: never, 9: never, 10: typeof Field.children, 11: typeof Field.children, 12: never, 13: typeof Field.children, 14: typeof Field.children, 15: never, 16: never, 17: never, 18: typeof Field.children, 19: typeof Field.children, 20: never, 21: typeof Field.children, 22: typeof Field.children, 23: typeof Field.children, 24: typeof Field.children, 25: typeof Field.children, 26: never },
 * flags: { 1: never, 2: never, 3: typeof Flag.setext, 4: never, 5: never, 6: typeof Flag.ordered | typeof Flag.spread, 7: typeof Flag.spread | typeof Flag.task, 8: typeof Flag.indented, 9: never, 10: typeof Flag.underscore, 11: typeof Flag.underscore, 12: never, 13: typeof Flag.autolink | typeof Flag.email, 14: never, 15: never, 16: never, 17: never, 18: never, 19: never, 20: never, 21: never, 22: never, 23: never, 24: never, 25: never, 26: never },
 * parts: { 1: never, 2: never, 3: never, 4: never, 5: never, 6: never, 7: never, 8: typeof Part.lang | typeof Part.meta, 9: never, 10: never, 11: never, 12: never, 13: typeof Part.url | typeof Part.title, 14: typeof Part.url | typeof Part.title, 15: never, 16: never, 17: typeof Part.url | typeof Part.title, 18: never, 19: never, 20: never, 21: never, 22: never, 23: never, 24: never, 25: never, 26: never },
 * texts: { 1: never, 2: never, 3: never, 4: never, 5: never, 6: never, 7: never, 8: typeof Part.lang | typeof Part.meta, 9: never, 10: never, 11: never, 12: never, 13: typeof Part.url | typeof Part.title, 14: typeof Part.url | typeof Part.title, 15: never, 16: never, 17: typeof Part.url | typeof Part.title, 18: never, 19: never, 20: never, 21: never, 22: never, 23: never, 24: never, 25: never, 26: never },
 * items: { [field: number]: number, 1: MarkdownChildType },
 * }} MarkdownParts
 */
/** @import { EditContext, CompiledVisitorMap as GenericCompiledVisitorMap, PrintContext as GenericPrintContext, KeptTree, VisitorBucket, TypedNodePath } from "../util/SourceProcessor.js" */
/** @import { InlineSearch, Line, LinkResource, QuoteEmission } from "./syntax-tokenizer.js" */
/** @typedef {"_types" | "_starts" | "_ends" | "_flags" | "_listStarts" | "_listLengths" | "_listItems" | "_listItemTop" | "_aux0" | "_aux1" | "_urlStarts" | "_urlEnds" | "_titleStarts" | "_titleEnds" | "_langStarts" | "_langEnds" | "_metaStarts" | "_metaEnds" | "_titleTexts" | "_texts" | "_pendingChildren" | "_nodeCount" | "_nodeCapacity" | "_nodePeak" | "_listItemPeak" | "_nodeGrowHint" | "_listItemGrowHint"} ColumnField */
/** @typedef {SyntaxPath} MarkdownPath */
/**
 * The path a visitor of node type `T` receives, with the run's state `S`.
 * @template [T=number]
 * @template [S=undefined]
 * @typedef {TypedNodePath<MarkdownPath, Node, MarkdownParts, T, S>} MarkdownNodePath
 */
/**
 * A visitor map whose each visitor's path is typed by its node type and run state.
 * @template [S=undefined]
 * @typedef {{
 * 1?: VisitorBucket<MarkdownNodePath<1, S>>,
 * 2?: VisitorBucket<MarkdownNodePath<2, S>>,
 * 3?: VisitorBucket<MarkdownNodePath<3, S>>,
 * 4?: VisitorBucket<MarkdownNodePath<4, S>>,
 * 5?: VisitorBucket<MarkdownNodePath<5, S>>,
 * 6?: VisitorBucket<MarkdownNodePath<6, S>>,
 * 7?: VisitorBucket<MarkdownNodePath<7, S>>,
 * 8?: VisitorBucket<MarkdownNodePath<8, S>>,
 * 9?: VisitorBucket<MarkdownNodePath<9, S>>,
 * 10?: VisitorBucket<MarkdownNodePath<10, S>>,
 * 11?: VisitorBucket<MarkdownNodePath<11, S>>,
 * 12?: VisitorBucket<MarkdownNodePath<12, S>>,
 * 13?: VisitorBucket<MarkdownNodePath<13, S>>,
 * 14?: VisitorBucket<MarkdownNodePath<14, S>>,
 * 15?: VisitorBucket<MarkdownNodePath<15, S>>,
 * 16?: VisitorBucket<MarkdownNodePath<16, S>>,
 * 17?: VisitorBucket<MarkdownNodePath<17, S>>,
 * 18?: VisitorBucket<MarkdownNodePath<18, S>>,
 * 19?: VisitorBucket<MarkdownNodePath<19, S>>,
 * 20?: VisitorBucket<MarkdownNodePath<20, S>>,
 * 21?: VisitorBucket<MarkdownNodePath<21, S>>,
 * 22?: VisitorBucket<MarkdownNodePath<22, S>>,
 * 23?: VisitorBucket<MarkdownNodePath<23, S>>,
 * 24?: VisitorBucket<MarkdownNodePath<24, S>>,
 * 25?: VisitorBucket<MarkdownNodePath<25, S>>,
 * 26?: VisitorBucket<MarkdownNodePath<26, S>>,
 * }} MarkdownVisitorMap
 */
/** @typedef {MarkdownVisitorMap} VisitorMap */
/** @typedef {GenericCompiledVisitorMap<MarkdownPath>} CompiledVisitorMap */
/** @typedef {GenericPrintContext<MarkdownPath, Node, MarkdownPrintOptions>} PrintContext */
const SHRINK_CAPACITY = 65536;

/** @type {SyntaxParser[]} */
const spareTrees = [];
/** @type {SyntaxTree[]} */
const spareColumns = [];

/**
 * Exchange parse state with a spare so a nested run keeps its own.
 * @param {SyntaxParser} other the spare state
 * @returns {void}
 */
const swapState = (other) => {
	const input = S._input;
	S._input = other._input;
	other._input = input;
	const original = S._originalInput;
	S._originalInput = other._originalInput;
	other._originalInput = original;
	const loc = S._locConverter;
	S._locConverter = other._locConverter;
	other._locConverter = loc;
	const parseError = S._parseError;
	S._parseError = other._parseError;
	other._parseError = parseError;
	const seen = S._parseErrorsSeen;
	S._parseErrorsSeen = other._parseErrorsSeen;
	other._parseErrorsSeen = seen;
	const walkNodeId = S._walkNode;
	S._walkNode = other._walkNode;
	other._walkNode = walkNodeId;
	const walkIndex = S._walkIndex;
	S._walkIndex = other._walkIndex;
	other._walkIndex = walkIndex;
	const walkParent = S._walkParent;
	S._walkParent = other._walkParent;
	other._walkParent = walkParent;
	const ancestors = S._walkAncestors;
	S._walkAncestors = other._walkAncestors;
	other._walkAncestors = ancestors;
	const skipped = S._walkSkipped;
	S._walkSkipped = other._walkSkipped;
	other._walkSkipped = skipped;
	const stopped = S._walkStopped;
	S._walkStopped = other._walkStopped;
	other._walkStopped = stopped;
	const visitors = S._walkVisitors;
	S._walkVisitors = other._walkVisitors;
	other._walkVisitors = visitors;
	const halted = S._walkHalted;
	S._walkHalted = other._walkHalted;
	other._walkHalted = halted;
	const context = S._editContext;
	S._editContext = other._editContext;
	other._editContext = context;
	const edited = S._edited;
	S._edited = other._edited;
	other._edited = edited;
	const keptEdited = S._keptEdited;
	S._keptEdited = other._keptEdited;
	other._keptEdited = keptEdited;
	const exiting = S._exiting;
	S._exiting = other._exiting;
	other._exiting = exiting;
	const keptWalkOnly = S._keptWalkOnly;
	S._keptWalkOnly = other._keptWalkOnly;
	other._keptWalkOnly = keptWalkOnly;
	const writer = S._writer;
	S._writer = other._writer;
	other._writer = writer;
	const root = S._root;
	S._root = other._root;
	other._root = root;
	const definitions = S._definitions;
	S._definitions = other._definitions;
	other._definitions = definitions;
	const footnotes = S._footnotes;
	S._footnotes = other._footnotes;
	other._footnotes = footnotes;
	const linkCount = S._linkCount;
	S._linkCount = other._linkCount;
	other._linkCount = linkCount;
	const insideLink = S._insideLink;
	S._insideLink = other._insideLink;
	other._insideLink = insideLink;
	const linkLabelProbe = S._linkLabelProbe;
	S._linkLabelProbe = other._linkLabelProbe;
	other._linkLabelProbe = linkLabelProbe;
	const linkLabelLinks = S._linkLabelLinks;
	S._linkLabelLinks = other._linkLabelLinks;
	other._linkLabelLinks = linkLabelLinks;
	const dialect = S._dialect;
	S._dialect = other._dialect;
	other._dialect = dialect;
	const frontmatter = S._frontmatter;
	S._frontmatter = other._frontmatter;
	other._frontmatter = frontmatter;
};

/**
 * Copy one tree's columns onto another.
 * @param {SyntaxTree} from the source columns
 * @param {SyntaxTree} to the destination columns
 * @returns {void}
 */
const copyColumns = (from, to) => {
	to._types = from._types;
	to._starts = from._starts;
	to._ends = from._ends;
	to._flags = from._flags;
	to._listStarts = from._listStarts;
	to._listLengths = from._listLengths;
	to._listItems = from._listItems;
	to._listItemTop = from._listItemTop;
	to._aux0 = from._aux0;
	to._aux1 = from._aux1;
	to._urlStarts = from._urlStarts;
	to._urlEnds = from._urlEnds;
	to._titleStarts = from._titleStarts;
	to._titleEnds = from._titleEnds;
	to._langStarts = from._langStarts;
	to._langEnds = from._langEnds;
	to._metaStarts = from._metaStarts;
	to._metaEnds = from._metaEnds;
	to._titleTexts = from._titleTexts;
	to._texts = from._texts;
	to._pendingChildren = from._pendingChildren;
	to._nodeCount = from._nodeCount;
	to._nodeCapacity = from._nodeCapacity;
	to._nodePeak = from._nodePeak;
	to._listItemPeak = from._listItemPeak;
	to._nodeGrowHint = from._nodeGrowHint;
	to._listItemGrowHint = from._listItemGrowHint;
	to._source = from._source;
};

/**
 * Exchange column storage with a spare tree.
 * @param {SyntaxTree} other the spare columns
 * @returns {void}
 */
const swapColumns = (other) => {
	const saved = new SyntaxTree();
	copyColumns(T, saved);
	copyColumns(other, T);
	copyColumns(saved, other);
};

/**
 * Grow every node column so `need` ids fit.
 * @param {number} need the next id that must fit
 * @param {boolean=} exact grow to exactly `need` when seeding a parse
 * @returns {void}
 */
const growNodeColumns = (need, exact) => {
	let cap = T._nodeCapacity;
	if (cap === 0) {
		cap = T._nodeGrowHint > 0 ? T._nodeGrowHint : 64;
	}
	while (cap <= need) cap = exact ? need + 1 : cap * 2;
	/** @type {Mutable<Uint8Array<ArrayBuffer>>} */
	const ty = new Uint8Array(cap);
	ty.set(T._types);
	T._types = ty;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const st = new Int32Array(cap);
	st.set(T._starts);
	T._starts = st;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const en = new Int32Array(cap);
	en.set(T._ends);
	T._ends = en;
	/** @type {Mutable<Uint8Array<ArrayBuffer>>} */
	const fl = new Uint8Array(cap);
	fl.set(T._flags);
	T._flags = fl;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const ls = new Int32Array(cap);
	ls.set(T._listStarts);
	T._listStarts = ls;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const ll = new Int32Array(cap);
	ll.set(T._listLengths);
	T._listLengths = ll;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const a0 = new Int32Array(cap);
	a0.set(T._aux0);
	T._aux0 = a0;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const a1 = new Int32Array(cap);
	a1.set(T._aux1);
	T._aux1 = a1;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const us = new Int32Array(cap);
	us.set(T._urlStarts);
	T._urlStarts = us;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const ue = new Int32Array(cap);
	ue.set(T._urlEnds);
	T._urlEnds = ue;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const ts = new Int32Array(cap);
	ts.set(T._titleStarts);
	T._titleStarts = ts;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const te = new Int32Array(cap);
	te.set(T._titleEnds);
	T._titleEnds = te;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const langs = new Int32Array(cap);
	langs.set(T._langStarts);
	T._langStarts = langs;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const lange = new Int32Array(cap);
	lange.set(T._langEnds);
	T._langEnds = lange;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const metaStarts = new Int32Array(cap);
	metaStarts.set(T._metaStarts);
	T._metaStarts = metaStarts;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const metaEnds = new Int32Array(cap);
	metaEnds.set(T._metaEnds);
	T._metaEnds = metaEnds;
	T._nodeCapacity = cap;
};

/**
 * Reset columns before a parse.
 * @returns {void}
 */
const resetColumns = () => {
	T._nodeCount = 0;
	T._listItemTop = LIST_ITEMS_FLOOR;
	T._titleTexts = [];
	T._texts = [];
	T._pendingChildren = [];
	if (T._nodeCapacity === 0) growNodeColumns(64, true);
	if (T._listItems.length === 0) growListItems(LIST_ITEMS_FLOOR);
};

/**
 * Hand the node columns back after a parse that keeps no tree.
 * @returns {void}
 */
const releaseColumns = () => {
	T._types = EMPTY_U8;
	T._starts = EMPTY_I32;
	T._ends = EMPTY_I32;
	T._flags = EMPTY_U8;
	T._listStarts = EMPTY_I32;
	T._listLengths = EMPTY_I32;
	T._listItems = EMPTY_I32;
	T._listItemTop = LIST_ITEMS_FLOOR;
	T._aux0 = EMPTY_I32;
	T._aux1 = EMPTY_I32;
	T._urlStarts = EMPTY_I32;
	T._urlEnds = EMPTY_I32;
	T._titleStarts = EMPTY_I32;
	T._titleEnds = EMPTY_I32;
	T._langStarts = EMPTY_I32;
	T._langEnds = EMPTY_I32;
	T._metaStarts = EMPTY_I32;
	T._metaEnds = EMPTY_I32;
	T._titleTexts = [];
	T._texts = [];
	T._pendingChildren = [];
	T._nodeCapacity = 0;
	T._source = null;
};

/**
 * @param {number} type a `NodeType`
 * @param {number} start where the node starts
 * @param {number} end where it ends
 * @returns {Node} the new leaf id
 */
const makeLeaf = (type, start, end) => {
	const i = T._nodeCount + 1;
	if (i >= T._nodeCapacity) growNodeColumns(i + 1);
	T._types[i] = type;
	T._starts[i] = start;
	T._ends[i] = end;
	T._flags[i] = 0;
	T._listLengths[i] = 0;
	T._urlStarts[i] = -1;
	T._urlEnds[i] = -1;
	T._titleStarts[i] = -1;
	T._titleEnds[i] = -1;
	T._langStarts[i] = -1;
	T._langEnds[i] = -1;
	T._metaStarts[i] = -1;
	T._metaEnds[i] = -1;
	T._aux0[i] = 0;
	T._aux1[i] = 0;
	T._nodeCount = i;
	if (i > T._nodePeak) T._nodePeak = i;
	return i;
};

/**
 * @param {number} type a `NodeType`
 * @param {number} start where the node starts
 * @param {number} end where it ends
 * @returns {Node} the new container id
 */
const makeContainer = (type, start, end) => {
	const i = makeLeaf(type, start, end);
	T._listStarts[i] = 0;
	T._listLengths[i] = 0;
	return i;
};

/**
 * Append `child` to `parent`'s pending children; {@link sealChildren} packs them.
 * @param {Node} parent the container
 * @param {Node} child the child
 * @returns {void}
 */
const appendChild = (parent, child) => {
	/** @type {MutablyBorrowed<number[] | undefined>} */
	let list = T._pendingChildren[parent];
	if (list === undefined) {
		list = [];
		T._pendingChildren[parent] = list;
	}
	list.push(child);
};

/**
 * @param {Node} n node
 * @param {string | number} value its value payload
 * @returns {void}
 */
const setText = (n, value) => {
	T._texts[n] = value;
};

/**
 * Prepare parse state for `input`.
 * @param {string} input source text
 * @param {LocConverter} locConverter line/column converter
 * @param {MarkdownParseOptions=} options parse options
 * @returns {void}
 */
const setupParse = (input, locConverter, options = {}) => {
	returnLent();
	resetColumns();
	const normalized = normalizeMarkdownOptions({
		dialect: options.dialect,
		frontmatter: options.frontmatter
	});
	S._input = input;
	S._originalInput = input;
	S._locConverter = locConverter;
	S._parseError = options.parseError;
	S._parseErrorsSeen = new Set();
	S._walkNode = 0;
	S._walkIndex = 0;
	S._walkParent = 0;
	S._walkAncestors = [];
	S._walkSkipped = false;
	S._walkStopped = false;
	S._root = 0;
	S._definitions = new Set();
	S._footnotes = new Set();
	S._linkCount = 0;
	S._insideLink = false;
	S._linkLabelProbe = false;
	S._linkLabelLinks = new Map();
	S._dialect = normalized.dialect;
	S._frontmatter = normalized.frontmatter;
	S._deferredInlines = [];
};

/**
 * @param {string} name the entry that was called
 * @returns {never} nothing; it always throws
 */
const refuseDuringRun = (name) => {
	throw new Error(
		S._directParseDepth !== 0
			? `markdown syntax: ${name} was called from a markdown parse's callback; call it once the parse returns`
			: `markdown syntax: ${name} was called during a markdown process run; nest the work with a SourceProcessor process instead`
	);
};

/**
 * CommonMark code-span text: line endings become spaces, and one shared
 * surrounding space is dropped when the span is not all spaces.
 * @param {string} raw the bytes between the backtick runs
 * @returns {string} the span's value
 */
const decodeCodeSpan = (raw) => {
	let out = "";
	for (let i = 0; i < raw.length; i++) {
		const cc = raw.charCodeAt(i);
		if (cc === 13) {
			if (raw.charCodeAt(i + 1) === 10) i++;
			out += " ";
		} else if (cc === 10) {
			out += " ";
		} else {
			out += raw.charAt(i);
		}
	}
	if (
		out.length >= 2 &&
		out.charCodeAt(0) === 32 &&
		out.charCodeAt(out.length - 1) === 32
	) {
		let spaces = true;
		for (let i = 0; i < out.length; i++) {
			if (out.charCodeAt(i) !== 32) {
				spaces = false;
				break;
			}
		}
		if (!spaces) out = out.slice(1, -1);
	}
	return out;
};

/**
 * Fill a link/image node's label children and cache nested bracket links.
 * @param {string} text source or joined text
 * @param {Borrowed<Int32Array | null>} sourceAt joined-to-source map
 * @param {number} start opening bracket
 * @param {number} end closing bracket
 * @param {Node} node link, image or scratch container
 * @param {boolean} table whether inline code is in a GFM table
 * @param {boolean} image whether the label belongs to an image
 * @returns {void}
 */
const parseLinkLabel = (text, sourceAt, start, end, node, table, image) => {
	const before = S._linkCount;
	const insideLink = S._insideLink;
	S._insideLink = insideLink || !image;
	try {
		if (sourceAt === null) {
			parseInline(text, start + 1, end, node, table);
		} else {
			parseInlineJoined(text, sourceAt, start + 1, end, node, table);
		}
	} finally {
		S._insideLink = insideLink;
	}
	if (!image) {
		S._linkLabelLinks.set(
			sourceAt === null ? start : sourceAt[start],
			S._linkCount !== before
		);
	}
};

/**
 * Inspect a link label before accepting it or shielding its delimiters.
 * @param {string} text source or joined text
 * @param {Borrowed<Int32Array | null>} sourceAt joined-to-source map
 * @param {number} start opening bracket
 * @param {number} end closing bracket
 * @param {boolean} table whether inline code is in a GFM table
 * @returns {boolean} whether the label contains another bracket link
 */
const linkLabelHasLink = (text, sourceAt, start, end, table) => {
	const labelAt = sourceAt === null ? start : sourceAt[start];
	const known = S._linkLabelLinks.get(labelAt);
	if (known !== undefined) return known;
	// A probe fills these same cache entries without recursively probing.
	if (S._linkLabelProbe) return false;
	const nodeCount = T._nodeCount;
	const listItemTop = T._listItemTop;
	const textsLength = T._texts.length;
	const titleTextsLength = T._titleTexts.length;
	const pendingLength = T._pendingChildren.length;
	const linkCount = S._linkCount;
	S._linkLabelProbe = true;
	try {
		const scratch = makeContainer(
			NodeType.Paragraph,
			sourceAt === null ? start + 1 : sourceAt[start + 1],
			sourceAt === null ? end : sourceAt[end]
		);
		parseLinkLabel(text, sourceAt, start, end, scratch, table, false);
		return S._linkLabelLinks.get(labelAt) === true;
	} finally {
		T._nodeCount = nodeCount;
		T._listItemTop = listItemTop;
		T._texts.length = textsLength;
		T._titleTexts.length = titleTextsLength;
		T._pendingChildren.length = pendingLength;
		S._linkCount = linkCount;
		S._linkLabelProbe = false;
	}
};

/**
 * Try to parse a link or image (inline resource or reference) at `i`.
 * @param {string} text the text being scanned (source or soft-joined)
 * @param {number} i start offset into `text`
 * @param {number} end where the scan stops
 * @param {Node} parent the container receiving the node
 * @param {(to: number) => void} flushText flush preceding text through `i`
 * @param {Borrowed<Int32Array | null>} sourceAt joined-to-source map, or null when `text` is the source
 * @param {boolean=} table whether inline code is in a GFM table
 * @returns {number} the offset after the construct, or -1
 */
const tryParseLinkOrImage = (
	text,
	i,
	end,
	parent,
	flushText,
	sourceAt,
	table = false
) => {
	/**
	 * @param {number} offset a `text` offset
	 * @returns {number} the source offset
	 */
	const src = (offset) => (sourceAt === null ? offset : sourceAt[offset]);
	const cc = text.charCodeAt(i);
	const image = cc === 33;
	const labelStart = image ? i + 1 : i;
	if (text.charCodeAt(labelStart) !== CC_LEFT_SQUARE) return -1;
	if (
		!image &&
		S._dialect === "gfm" &&
		labelStart + 1 < end &&
		text.charCodeAt(labelStart + 1) === 94
	) {
		const afterCaret = labelStart + 2;
		if (
			afterCaret < end &&
			text.charCodeAt(afterCaret) !== CC_SPACE &&
			text.charCodeAt(afterCaret) !== CC_TAB &&
			text.charCodeAt(afterCaret) !== CC_RIGHT_SQUARE
		) {
			const labelEnd = findLinkLabelEnd(text, labelStart, end);
			if (labelEnd !== -1) {
				const label = text.slice(afterCaret, labelEnd);
				const identifier = normalizeLinkLabel(label);
				if (identifier !== "" && S._footnotes.has(identifier)) {
					flushText(i);
					const node = makeLeaf(
						NodeType.FootnoteReference,
						src(i),
						src(labelEnd + 1)
					);
					setText(node, label);
					appendChild(parent, node);
					return labelEnd + 1;
				}
			}
		}
	}
	const labelEnd = findLinkLabelEnd(text, labelStart, end, true);
	if (labelEnd === -1) return -1;
	const labelText = text.slice(labelStart + 1, labelEnd);
	/**
	 * @param {number} kind Link or Image
	 * @param {number} nodeEnd source end
	 * @param {number} textEnd text end
	 * @param {Borrowed<LinkResource>} resource resource spans in `text`
	 * @returns {number} textEnd
	 */
	const emitInline = (kind, nodeEnd, textEnd, resource) => {
		if (
			!image &&
			linkLabelHasLink(text, sourceAt, labelStart, labelEnd, table)
		) {
			return -1;
		}
		flushText(i);
		const node = makeContainer(kind, src(i), nodeEnd);
		if (!image) S._linkCount++;
		T._urlStarts[node] = src(resource.urlStart);
		T._urlEnds[node] = src(resource.urlEnd);
		T._titleStarts[node] =
			resource.titleStart === -1 ? -1 : src(resource.titleStart);
		T._titleEnds[node] = resource.titleEnd === -1 ? -1 : src(resource.titleEnd);
		if (sourceAt !== null && resource.titleStart !== -1) {
			const titleText = text.slice(resource.titleStart, resource.titleEnd);
			if (
				S._input.slice(T._titleStarts[node], T._titleEnds[node]) !== titleText
			) {
				T._titleTexts[node] = titleText;
			}
		}
		parseLinkLabel(text, sourceAt, labelStart, labelEnd, node, table, image);
		sealChildren(node);
		appendChild(parent, node);
		return textEnd;
	};
	if (
		labelEnd + 1 < end &&
		text.charCodeAt(labelEnd + 1) === CC_LEFT_PARENTHESIS
	) {
		const resource = readResource(text, labelEnd + 1, end);
		if (resource !== null) {
			return emitInline(
				image ? NodeType.Image : NodeType.Link,
				src(resource.end),
				resource.end,
				resource
			);
		}
	}
	/**
	 * @param {string} refLabel the reference label text
	 * @param {number} refKind ReferenceType member
	 * @param {number} textEnd offset after the reference
	 * @returns {number} textEnd when resolved, or -1
	 */
	const emitReference = (refLabel, refKind, textEnd) => {
		const identifier = normalizeLinkLabel(refLabel);
		if (identifier === "" || !S._definitions.has(identifier)) return -1;
		if (
			!image &&
			linkLabelHasLink(text, sourceAt, labelStart, labelEnd, table)
		) {
			return -1;
		}
		flushText(i);
		const kind = image ? NodeType.ImageReference : NodeType.LinkReference;
		const node = makeContainer(kind, src(i), src(textEnd));
		if (!image) S._linkCount++;
		setText(node, refLabel);
		T._aux0[node] = refKind;
		parseLinkLabel(text, sourceAt, labelStart, labelEnd, node, table, image);
		sealChildren(node);
		appendChild(parent, node);
		return textEnd;
	};
	if (labelEnd + 1 < end && text.charCodeAt(labelEnd + 1) === CC_LEFT_SQUARE) {
		if (
			labelEnd + 2 < end &&
			text.charCodeAt(labelEnd + 2) === CC_RIGHT_SQUARE
		) {
			const resolved = emitReference(
				labelText,
				ReferenceType.collapsed,
				labelEnd + 3
			);
			if (resolved !== -1) return resolved;
		} else {
			const secondEnd = findLinkLabelEnd(text, labelEnd + 1, end);
			if (secondEnd !== -1) {
				const resolved = emitReference(
					text.slice(labelEnd + 2, secondEnd),
					ReferenceType.full,
					secondEnd + 1
				);
				if (resolved !== -1) return resolved;
			}
		}
	} else {
		const resolved = emitReference(
			labelText,
			ReferenceType.shortcut,
			labelEnd + 1
		);
		if (resolved !== -1) return resolved;
	}
	return -1;
};

/**
 * @param {string} key a normalized link label
 * @returns {boolean} whether a definition this parse has read defines it
 */
const isDefinedLabel = (key) => S._definitions.has(key);

/**
 * Parse inline content into children of `parent`.
 * @param {string} input the source
 * @param {number} start where the text starts
 * @param {number} end where it ends
 * @param {Node} parent the container receiving children
 * @param {boolean=} table whether inline code is in a GFM table
 * @returns {void}
 */
const parseInline = (input, start, end, parent, table = false) => {
	/** @type {Mutable<InlineSearch>} */
	const inlineSearch = {
		commentFrom: end,
		commentLimit: end,
		commentClose: -1,
		strikethrough: S._dialect === "gfm",
		defines: isDefinedLabel
	};
	/**
	 * @param {number} open a link label's opening bracket
	 * @param {number} close its closing bracket
	 * @returns {boolean} whether the label holds a bracket link
	 */
	const containsLink = (open, close) =>
		linkLabelHasLink(input, null, open, close, table);
	parseInlineSearched(
		input,
		start,
		end,
		parent,
		table,
		inlineSearch,
		containsLink
	);
};

/**
 * Parse inline content into children of `parent`, with the searches of the range it is in.
 * @param {string} input the source
 * @param {number} start where the text starts
 * @param {number} end where it ends
 * @param {Node} parent the container receiving children
 * @param {boolean} table whether inline code is in a GFM table
 * @param {MutablyBorrowed<InlineSearch>} inlineSearch searches shared by this inline range
 * @param {(open: number, close: number) => boolean} containsLink whether the link label between two brackets holds a bracket link
 * @returns {void}
 */
const parseInlineSearched = (
	input,
	start,
	end,
	parent,
	table,
	inlineSearch,
	containsLink
) => {
	/** @type {{ start: number, end: number, parent: Node, after: number }[] | undefined} */
	let stack;
	let i = start;
	let dataStart = start;
	/**
	 * @param {number} to flush text before `to`
	 * @returns {void}
	 */
	const flushText = (to) => {
		if (to > dataStart) {
			const node = makeLeaf(NodeType.Text, dataStart, to);
			setText(node, decodeMarkdownEntities(input.slice(dataStart, to)));
			appendChild(parent, node);
		}
		dataStart = to;
	};
	while (true) {
		if (i >= end) {
			flushText(end);
			const frame = stack === undefined ? undefined : stack.pop();
			if (frame === undefined) break;
			sealChildren(parent);
			appendChild(frame.parent, parent);
			start = frame.start;
			end = frame.end;
			parent = frame.parent;
			i = frame.after;
			dataStart = i;
			continue;
		}
		const cc = input.charCodeAt(i);
		if (cc === 38) {
			const ref = readCharacterReference(input, i);
			if (ref !== null) {
				flushText(i);
				const node = makeLeaf(NodeType.Text, i, ref.end);
				setText(node, ref.value);
				appendChild(parent, node);
				i = ref.end;
				dataStart = i;
				continue;
			}
		}
		if (cc === CC_REVERSE_SOLIDUS && i + 1 < end) {
			const next = input.charCodeAt(i + 1);
			if (next === CC_LF || next === CC_CR) {
				flushText(i);
				const crlf = next === CC_CR && input.charCodeAt(i + 2) === CC_LF;
				const breakEnd = i + (crlf ? 3 : 2);
				appendChild(parent, makeLeaf(NodeType.Break, i, breakEnd));
				i = breakEnd;
				dataStart = i;
				continue;
			}
			if (isAsciiPunctuation(next)) {
				flushText(i);
				const node = makeLeaf(NodeType.Text, i, i + 2);
				setText(node, input.charAt(i + 1));
				appendChild(parent, node);
				i += 2;
				dataStart = i;
				continue;
			}
		}
		if (cc === CC_SPACE) {
			let spaceEnd = i;
			while (spaceEnd < end && input.charCodeAt(spaceEnd) === CC_SPACE) {
				spaceEnd++;
			}
			if (
				spaceEnd - i >= 2 &&
				spaceEnd < end &&
				(input.charCodeAt(spaceEnd) === CC_LF ||
					input.charCodeAt(spaceEnd) === CC_CR)
			) {
				flushText(i);
				let breakEnd = spaceEnd + 1;
				if (
					input.charCodeAt(spaceEnd) === CC_CR &&
					input.charCodeAt(spaceEnd + 1) === CC_LF
				) {
					breakEnd = spaceEnd + 2;
				}
				appendChild(parent, makeLeaf(NodeType.Break, i, breakEnd));
				i = breakEnd;
				dataStart = i;
				continue;
			}
		}
		if (cc === CC_GRAVE_ACCENT) {
			flushText(i);
			let open = 0;
			let j = i;
			while (j < end && input.charCodeAt(j) === CC_GRAVE_ACCENT) {
				open++;
				j++;
			}
			let k = j;
			let closed = false;
			while (k < end) {
				if (input.charCodeAt(k) !== CC_GRAVE_ACCENT) {
					k++;
					continue;
				}
				let close = 0;
				const closeStart = k;
				while (k < end && input.charCodeAt(k) === CC_GRAVE_ACCENT) {
					close++;
					k++;
				}
				if (close === open) {
					const node = makeLeaf(NodeType.InlineCode, i, k);
					setText(
						node,
						decodeCodeSpan(
							table
								? input.slice(j, closeStart).replace(/\\\|/g, "|")
								: input.slice(j, closeStart)
						)
					);
					appendChild(parent, node);
					i = k;
					dataStart = i;
					closed = true;
					break;
				}
			}
			if (!closed) {
				const node = makeLeaf(NodeType.Text, i, j);
				setText(node, input.slice(i, j));
				appendChild(parent, node);
				i = j;
				dataStart = i;
			}
			continue;
		}
		if (cc === 60) {
			const auto = readAutolink(input, i, end);
			if (auto !== null) {
				flushText(i);
				const node = makeContainer(NodeType.Link, i, auto.end);
				T._flags[node] |= Flag.autolink;
				if (auto.email) T._flags[node] |= Flag.email;
				T._urlStarts[node] = auto.urlStart;
				T._urlEnds[node] = auto.urlEnd;
				const label = makeLeaf(NodeType.Text, auto.urlStart, auto.urlEnd);
				setText(label, input.slice(auto.urlStart, auto.urlEnd));
				appendChild(node, label);
				sealChildren(node);
				appendChild(parent, node);
				i = auto.end;
				dataStart = i;
				continue;
			}
			const htmlEnd = readInlineHtml(input, i, end, inlineSearch);
			if (htmlEnd !== -1) {
				flushText(i);
				const node = makeLeaf(NodeType.Html, i, htmlEnd);
				setText(node, input.slice(i, htmlEnd));
				appendChild(parent, node);
				i = htmlEnd;
				dataStart = i;
				continue;
			}
		}
		if (S._dialect === "gfm" && cc === CC_TILDE) {
			let runEnd = i + 1;
			while (runEnd < end && input.charCodeAt(runEnd) === CC_TILDE) runEnd++;
			const width = runEnd - i;
			const close =
				width <= 2 && isLeftFlanking(input, i, runEnd, end, start)
					? findDelimiterClose(
							input,
							cc,
							width,
							runEnd,
							end,
							start,
							inlineSearch,
							containsLink
						)
					: -1;
			if (close > runEnd) {
				flushText(i);
				const node = makeContainer(NodeType.Delete, i, close + width);
				parseInlineSearched(
					input,
					runEnd,
					close,
					node,
					table,
					inlineSearch,
					containsLink
				);
				sealChildren(node);
				appendChild(parent, node);
				i = close + width;
				dataStart = i;
				continue;
			}
			i = runEnd;
			continue;
		}
		if (cc === CC_ASTERISK || cc === CC_LOW_LINE) {
			const pair = findEmphasis(
				input,
				i,
				start,
				end,
				inlineSearch,
				containsLink
			);
			if (pair !== null) {
				flushText(i);
				const width = pair.width;
				const node = makeContainer(
					width === 2 ? NodeType.Strong : NodeType.Emphasis,
					i,
					pair.close + width
				);
				if (cc === CC_LOW_LINE) T._flags[node] |= Flag.underscore;
				if (stack === undefined) stack = [];
				stack.push({ start, end, parent, after: pair.close + width });
				start = i + width;
				end = pair.close;
				parent = node;
				i = start;
				dataStart = i;
				continue;
			}
		}
		if (
			cc === CC_LEFT_SQUARE ||
			(cc === 33 && input.charCodeAt(i + 1) === CC_LEFT_SQUARE)
		) {
			const linkEnd = tryParseLinkOrImage(
				input,
				i,
				end,
				parent,
				flushText,
				null,
				table
			);
			if (linkEnd !== -1) {
				i = linkEnd;
				dataStart = i;
				continue;
			}
		}
		if (S._dialect === "gfm" && !S._insideLink) {
			const literal = readAutolinkLiteral(input, i, end);
			if (literal !== null) {
				flushText(i);
				const node = makeContainer(NodeType.Link, i, literal.end);
				T._flags[node] |= Flag.autolink;
				const isMail = literal.url.startsWith("mailto:");
				if (isMail) T._flags[node] |= Flag.email;
				setText(node, literal.url);
				const shown = isMail
					? literal.url.slice(7)
					: input.slice(i, literal.end);
				const label = makeLeaf(NodeType.Text, i, literal.end);
				setText(label, shown);
				appendChild(node, label);
				sealChildren(node);
				appendChild(parent, node);
				i = literal.end;
				dataStart = i;
				continue;
			}
		}
		i++;
	}
};

/**
 * Report one parse problem, once per code and offset.
 * @param {string} input source text
 * @param {string} code error code
 * @param {number} start where it starts
 * @param {number} end where it ends
 * @param {ParseErrorSeverity} severity how serious it is
 * @returns {void}
 */
const reportParseError = (input, code, start, end, severity) => {
	const report = S._parseError;
	if (report === undefined) return;
	const key = `${code}:${start}`;
	if (S._parseErrorsSeen.has(key)) return;
	S._parseErrorsSeen.add(key);
	report(input, code, start, end, severity);
};

/**
 * Drop `columns` of indent from `line`, keeping offsets in the original source.
 * @param {string} input source text
 * @param {Borrowed<Line>} line the line
 * @param {number} columns how many columns to remove
 * @returns {Line} the shifted line
 */
const dedentLine = (input, line, columns) => {
	if (columns === 0) return unchangedLine(line);
	let column = 0;
	let i = 0;
	while (i < line.text.length && column < columns) {
		const char = line.text.charAt(i);
		if (char !== " " && char !== "\t") break;
		const width = char === "\t" ? 4 - (((line.column || 0) + column) % 4) : 1;
		if (column + width > columns) {
			return sliceLine(expandLineIndent(line, i, i + 1), i + columns - column);
		}
		column += width;
		i++;
	}
	return sliceLine(line, i);
};

/**
 * The content of a block-quote line, after `>` and one optional space.
 * @param {string} input source text
 * @param {Borrowed<Line>} line the quote line
 * @returns {Line} the line the quote contains
 */
const quoteContentLine = (input, line) => {
	const markerEnd = indentEnd(line.text) + 1;
	const expanded = expandLineIndent(line, markerEnd, markerEnd + 1);
	const content = markerEnd + (expanded.text.charAt(markerEnd) === " " ? 1 : 0);
	return sliceLine(expanded, content);
};

/**
 * @param {string} text a line without its ending
 * @param {boolean=} openParagraph whether a paragraph is already open
 * @returns {boolean} whether the line interrupts a paragraph
 */
const interruptsParagraph = (text, openParagraph = true) =>
	interruptsParagraphSource(text, openParagraph, S._dialect);

/**
 * Soft-join paragraph pieces into one string so inline constructs (code spans)
 * can close across lines, with `sourceAt` mapping joined offsets to the source.
 * @param {string} input source text
 * @param {Borrowed<Line[]>} pieces the content lines
 * @param {number} from first piece index
 * @param {number} to exclusive last piece index
 * @param {number} firstEnd end offset of the first piece's content
 * @param {number} lastEnd end offset of the last piece's content
 * @returns {{ joined: string, sourceAt: Int32Array }} the joined text and map
 */
const joinParagraphPieces = (input, pieces, from, to, firstEnd, lastEnd) => {
	let joined = "";
	/** @type {Mutable<number[]>} */
	const map = [];
	for (let p = from; p < to; p++) {
		const piece = pieces[p];
		const end = p === to - 1 ? lastEnd : p === from ? firstEnd : piece.end;
		if (p > from) {
			joined += "\n";
			// WHY: the synthetic soft-break maps to the previous piece's end so
			// an inline that closes there does not extend into the next line.
			const prevEnd = p - 1 === from ? firstEnd : pieces[p - 1].end;
			map.push(prevEnd);
		}
		const length = piece.text.length - (piece.end - end);
		for (let i = 0; i < length; i++) {
			joined += piece.text.charAt(i);
			map.push(lineOffset(piece, i));
		}
	}
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const sourceAt = new Int32Array(map.length + 1);
	for (let i = 0; i < map.length; i++) sourceAt[i] = map[i];
	sourceAt[map.length] = lastEnd;
	return { joined, sourceAt };
};

/**
 * @param {number} at a physical line ending
 * @returns {number} the offset after the line ending
 */
const lineEndingEnd = (at) =>
	at +
	(S._input.charCodeAt(at) === CC_CR && S._input.charCodeAt(at + 1) === CC_LF
		? 2
		: 1);

/**
 * Parse inline text whose indexes are into `joined`, storing source ranges via `sourceAt`.
 * @param {string} joined the soft-joined paragraph text
 * @param {Borrowed<Int32Array>} sourceAt joined offset to source offset
 * @param {number} start joined start
 * @param {number} end joined end
 * @param {Node} parent the container
 * @param {boolean=} table whether inline code is in a GFM table
 * @returns {void}
 */
const parseInlineJoined = (
	joined,
	sourceAt,
	start,
	end,
	parent,
	table = false
) => {
	/** @type {Mutable<InlineSearch>} */
	const inlineSearch = {
		commentFrom: end,
		commentLimit: end,
		commentClose: -1,
		strikethrough: S._dialect === "gfm",
		defines: isDefinedLabel
	};
	/**
	 * @param {number} open a link label's opening bracket
	 * @param {number} close its closing bracket
	 * @returns {boolean} whether the label holds a bracket link
	 */
	const containsLink = (open, close) =>
		linkLabelHasLink(joined, sourceAt, open, close, table);
	/** @type {Mutable<{ start: number, length: number }[]>} */
	const tickRuns = [];
	for (let p = start; p < end;) {
		if (joined.charCodeAt(p) !== CC_GRAVE_ACCENT) {
			p++;
			continue;
		}
		let q = p;
		while (q < end && joined.charCodeAt(q) === CC_GRAVE_ACCENT) q++;
		tickRuns.push({ start: p, length: q - p });
		p = q;
	}
	parseJoinedSearched(
		joined,
		sourceAt,
		start,
		end,
		parent,
		table,
		inlineSearch,
		containsLink,
		tickRuns
	);
};

/**
 * Parse inline text whose indexes are into `joined`, with the searches of the range it is in.
 * @param {string} joined the soft-joined paragraph text
 * @param {Borrowed<Int32Array>} sourceAt joined offset to source offset
 * @param {number} start joined start
 * @param {number} end joined end
 * @param {Node} parent the container
 * @param {boolean} table whether inline code is in a GFM table
 * @param {MutablyBorrowed<InlineSearch>} inlineSearch searches shared by this inline range
 * @param {(open: number, close: number) => boolean} containsLink whether the link label between two brackets holds a bracket link
 * @param {Borrowed<{ start: number, length: number }[]>} tickRuns the backtick runs of the whole range
 * @returns {void}
 */
const parseJoinedSearched = (
	joined,
	sourceAt,
	start,
	end,
	parent,
	table,
	inlineSearch,
	containsLink,
	tickRuns
) => {
	/**
	 * @param {number} i joined offset
	 * @returns {number} source offset
	 */
	const src = (i) => sourceAt[i];
	/** @type {{ start: number, end: number, parent: Node, after: number, tickIndex: number }[] | undefined} */
	let stack;
	let i = start;
	let dataStart = start;
	let tickIndex = 0;
	let tickLimit = tickRuns.length;
	// Escaped prefixes can leave an opener inside a recorded run.
	while (tickIndex < tickLimit) {
		const middle = (tickIndex + tickLimit) >>> 1;
		const run = tickRuns[middle];
		if (run.start + run.length <= start) tickIndex = middle + 1;
		else tickLimit = middle;
	}
	/**
	 * @param {number} to flush text before `to`
	 * @returns {void}
	 */
	const flushText = (to) => {
		if (to > dataStart) {
			const node = makeLeaf(NodeType.Text, src(dataStart), src(to));
			setText(node, decodeMarkdownEntities(joined.slice(dataStart, to)));
			appendChild(parent, node);
		}
		dataStart = to;
	};
	while (true) {
		if (i >= end) {
			flushText(end);
			const frame = stack === undefined ? undefined : stack.pop();
			if (frame === undefined) break;
			sealChildren(parent);
			appendChild(frame.parent, parent);
			start = frame.start;
			end = frame.end;
			parent = frame.parent;
			i = frame.after;
			dataStart = i;
			tickIndex = frame.tickIndex;
			continue;
		}
		const cc = joined.charCodeAt(i);
		if (cc === 38) {
			const ref = readCharacterReference(joined, i);
			if (ref !== null) {
				flushText(i);
				const node = makeLeaf(NodeType.Text, src(i), src(ref.end));
				setText(node, ref.value);
				appendChild(parent, node);
				i = ref.end;
				dataStart = i;
				continue;
			}
		}
		if (cc === CC_REVERSE_SOLIDUS && i + 1 < end) {
			const next = joined.charCodeAt(i + 1);
			if (next === CC_LF) {
				flushText(i);
				appendChild(
					parent,
					makeLeaf(NodeType.Break, src(i), lineEndingEnd(src(i + 1)))
				);
				i += 2;
				while (i < end && /[ \t]/.test(joined.charAt(i))) i++;
				dataStart = i;
				continue;
			}
			if (isAsciiPunctuation(next)) {
				flushText(i);
				const node = makeLeaf(NodeType.Text, src(i), src(i + 2));
				setText(node, joined.charAt(i + 1));
				appendChild(parent, node);
				i += 2;
				dataStart = i;
				continue;
			}
		}
		if (cc === CC_LF) {
			let textEnd = i;
			while (textEnd > dataStart && /[ \t]/.test(joined.charAt(textEnd - 1))) {
				textEnd--;
			}
			flushText(textEnd);
			const node = makeLeaf(NodeType.Text, src(i), lineEndingEnd(src(i)));
			setText(node, "\n");
			appendChild(parent, node);
			i++;
			while (i < end && /[ \t]/.test(joined.charAt(i))) i++;
			dataStart = i;
			continue;
		}
		if (cc === CC_SPACE) {
			let spaceEnd = i;
			while (spaceEnd < end && joined.charCodeAt(spaceEnd) === CC_SPACE) {
				spaceEnd++;
			}
			if (
				spaceEnd - i >= 2 &&
				spaceEnd < end &&
				joined.charCodeAt(spaceEnd) === CC_LF
			) {
				flushText(i);
				appendChild(
					parent,
					makeLeaf(NodeType.Break, src(i), lineEndingEnd(src(spaceEnd)))
				);
				i = spaceEnd + 1;
				while (i < end && /[ \t]/.test(joined.charAt(i))) i++;
				dataStart = i;
				continue;
			}
		}
		if (cc === CC_GRAVE_ACCENT) {
			flushText(i);
			while (
				tickIndex < tickRuns.length &&
				tickRuns[tickIndex].start + tickRuns[tickIndex].length <= i
			) {
				tickIndex++;
			}
			const openRun = tickRuns[tickIndex];
			const open = Math.min(openRun.start + openRun.length, end) - i;
			const j = i + open;
			let closed = false;
			for (let r = tickIndex + 1; r < tickRuns.length; r++) {
				const run = tickRuns[r];
				if (run.start >= end) break;
				const runEnd = Math.min(run.start + run.length, end);
				if (runEnd - run.start !== open) continue;
				const node = makeLeaf(NodeType.InlineCode, src(i), src(runEnd));
				setText(
					node,
					decodeCodeSpan(
						table
							? joined.slice(j, run.start).replace(/\\\|/g, "|")
							: joined.slice(j, run.start)
					)
				);
				appendChild(parent, node);
				i = runEnd;
				dataStart = i;
				tickIndex = r + 1;
				closed = true;
				break;
			}
			if (!closed) {
				const node = makeLeaf(NodeType.Text, src(i), src(j));
				setText(node, joined.slice(i, j));
				appendChild(parent, node);
				i = j;
				dataStart = i;
				tickIndex++;
			}
			continue;
		}
		if (cc === 60) {
			const auto = readAutolink(joined, i, end);
			if (auto !== null) {
				flushText(i);
				const node = makeContainer(NodeType.Link, src(i), src(auto.end));
				T._flags[node] |= Flag.autolink;
				if (auto.email) T._flags[node] |= Flag.email;
				T._urlStarts[node] = src(auto.urlStart);
				T._urlEnds[node] = src(auto.urlEnd);
				const label = makeLeaf(
					NodeType.Text,
					src(auto.urlStart),
					src(auto.urlEnd)
				);
				setText(label, joined.slice(auto.urlStart, auto.urlEnd));
				appendChild(node, label);
				sealChildren(node);
				appendChild(parent, node);
				i = auto.end;
				dataStart = i;
				continue;
			}
			const htmlEnd = readInlineHtml(joined, i, end, inlineSearch);
			if (htmlEnd !== -1) {
				flushText(i);
				const node = makeLeaf(NodeType.Html, src(i), src(htmlEnd));
				// Each joined line ending and its indent is the physical line ending.
				let html = "";
				let from = i;
				for (let k = i; k < htmlEnd; k++) {
					if (joined.charCodeAt(k) !== CC_LF) continue;
					const at = src(k);
					html += joined.slice(from, k) + S._input.slice(at, lineEndingEnd(at));
					from = k + 1;
					while (
						from < htmlEnd &&
						(joined.charCodeAt(from) === CC_SPACE ||
							joined.charCodeAt(from) === CC_TAB)
					) {
						from++;
					}
					k = from - 1;
				}
				setText(node, html + joined.slice(from, htmlEnd));
				appendChild(parent, node);
				i = htmlEnd;
				dataStart = i;
				continue;
			}
		}
		if (S._dialect === "gfm" && cc === CC_TILDE) {
			let runEnd = i + 1;
			while (runEnd < end && joined.charCodeAt(runEnd) === CC_TILDE) runEnd++;
			const width = runEnd - i;
			const close =
				width <= 2 && isLeftFlanking(joined, i, runEnd, end, start)
					? findDelimiterClose(
							joined,
							cc,
							width,
							runEnd,
							end,
							start,
							inlineSearch,
							containsLink
						)
					: -1;
			if (close > runEnd) {
				flushText(i);
				const node = makeContainer(NodeType.Delete, src(i), src(close + width));
				parseJoinedSearched(
					joined,
					sourceAt,
					runEnd,
					close,
					node,
					table,
					inlineSearch,
					containsLink,
					tickRuns
				);
				sealChildren(node);
				appendChild(parent, node);
				i = close + width;
				dataStart = i;
				continue;
			}
			i = runEnd;
			continue;
		}
		if (cc === CC_ASTERISK || cc === CC_LOW_LINE) {
			const pair = findEmphasis(
				joined,
				i,
				start,
				end,
				inlineSearch,
				containsLink
			);
			if (pair !== null) {
				flushText(i);
				const width = pair.width;
				const node = makeContainer(
					width === 2 ? NodeType.Strong : NodeType.Emphasis,
					src(i),
					src(pair.close + width)
				);
				if (cc === CC_LOW_LINE) T._flags[node] |= Flag.underscore;
				if (stack === undefined) stack = [];
				stack.push({
					start,
					end,
					parent,
					after: pair.close + width,
					tickIndex
				});
				start = i + width;
				end = pair.close;
				parent = node;
				i = start;
				dataStart = i;
				tickIndex = 0;
				tickLimit = tickRuns.length;
				while (tickIndex < tickLimit) {
					const middle = (tickIndex + tickLimit) >>> 1;
					const run = tickRuns[middle];
					if (run.start + run.length <= start) tickIndex = middle + 1;
					else tickLimit = middle;
				}
				continue;
			}
		}
		if (
			cc === CC_LEFT_SQUARE ||
			(cc === 33 && joined.charCodeAt(i + 1) === CC_LEFT_SQUARE)
		) {
			const linkEnd = tryParseLinkOrImage(
				joined,
				i,
				end,
				parent,
				flushText,
				sourceAt,
				table
			);
			if (linkEnd !== -1) {
				i = linkEnd;
				dataStart = i;
				continue;
			}
		}
		if (S._dialect === "gfm" && !S._insideLink) {
			const literal = readAutolinkLiteral(joined, i, end);
			if (literal !== null) {
				flushText(i);
				const node = makeContainer(NodeType.Link, src(i), src(literal.end));
				T._flags[node] |= Flag.autolink;
				const isMail = literal.url.startsWith("mailto:");
				if (isMail) T._flags[node] |= Flag.email;
				setText(node, literal.url);
				const shown = isMail
					? literal.url.slice(7)
					: joined.slice(i, literal.end);
				const label = makeLeaf(NodeType.Text, src(i), src(literal.end));
				setText(label, shown);
				appendChild(node, label);
				sealChildren(node);
				appendChild(parent, node);
				i = literal.end;
				dataStart = i;
				continue;
			}
		}
		i++;
	}
};

/**
 * Parse the lines of one paragraph or setext heading into `parent`.
 * Soft-joined so inline constructs (code spans) can span lines; hard breaks
 * are recognized only outside those constructs.
 * @param {string} input source text
 * @param {Borrowed<Line[]>} pieces the content lines
 * @param {Node} parent the container
 * @param {boolean=} table whether inline code is in a GFM table
 * @returns {void}
 */
const parseParagraphPieces = (input, pieces, parent, table = false) => {
	if (pieces.length === 0) return;
	const firstEnd = pieces[0].end;
	const last = pieces[pieces.length - 1];
	let lastLength = last.text.length;
	while (lastLength > 0 && /[ \t]/.test(last.text.charAt(lastLength - 1))) {
		lastLength--;
	}
	const lastEnd = lineOffset(last, lastLength);
	const { joined, sourceAt } = joinParagraphPieces(
		input,
		pieces,
		0,
		pieces.length,
		firstEnd,
		lastEnd
	);
	if (joined.length > 0) {
		parseInlineJoined(joined, sourceAt, 0, joined.length, parent, table);
	}
};

/**
 * Parse one fenced code block starting at `index`.
 * @param {string} input source text
 * @param {Borrowed<Line[]>} lines the lines
 * @param {number} index the opening line
 * @param {number} end one past the last line that may belong here
 * @param {Node} parent the container
 * @param {{ marker: string, sequenceEnd: number, info: string }} fence the opening fence
 * @returns {number} the first line after the block
 */
const parseFence = (input, lines, index, end, parent, fence) => {
	const line = lines[index];
	const openLen = fence.sequenceEnd - indentEnd(line.text);
	let j = index + 1;
	while (j < end && !isFenceClose(lines[j].text, fence.marker, openLen)) j++;
	const close = j < end ? lines[j] : null;
	const blockEnd = close !== null ? close.eol : lines[end - 1].eol;
	const node = makeLeaf(NodeType.Code, line.start, blockEnd);
	let langStart = fence.sequenceEnd;
	while (
		langStart < line.text.length &&
		(line.text.charCodeAt(langStart) === CC_SPACE ||
			line.text.charCodeAt(langStart) === CC_TAB)
	) {
		langStart++;
	}
	let langEnd = langStart;
	while (
		langEnd < line.text.length &&
		line.text.charCodeAt(langEnd) !== CC_SPACE &&
		line.text.charCodeAt(langEnd) !== CC_TAB
	) {
		langEnd++;
	}
	if (langEnd > langStart) {
		T._langStarts[node] = lineOffset(line, langStart);
		T._langEnds[node] = lineOffset(line, langEnd);
	}
	let metaStart = langEnd;
	while (
		metaStart < line.text.length &&
		(line.text.charCodeAt(metaStart) === CC_SPACE ||
			line.text.charCodeAt(metaStart) === CC_TAB)
	) {
		metaStart++;
	}
	let metaEnd = line.text.length;
	while (
		metaEnd > metaStart &&
		(line.text.charCodeAt(metaEnd - 1) === CC_SPACE ||
			line.text.charCodeAt(metaEnd - 1) === CC_TAB)
	) {
		metaEnd--;
	}
	if (metaEnd > metaStart) {
		T._metaStarts[node] = lineOffset(line, metaStart);
		T._metaEnds[node] = lineOffset(line, metaEnd);
	}
	// WHY: body lines may be quote-/list-stripped, so a contiguous source
	// slice would put the container prefixes back into the value. Opening
	// fence indent (up to three spaces) is stripped from each body line.
	const fenceIndent = indentWidth(line.text);
	let value = "";
	const bodyEnd = close !== null ? j : end;
	for (let k = index + 1; k < bodyEnd; k++) {
		const body = dedentLine(input, lines[k], fenceIndent);
		value += body.text;
		const ending = input.slice(lines[k].end, lines[k].eol);
		value += ending.length > 0 ? ending : k + 1 < bodyEnd ? "\n" : "";
	}
	setText(node, value);
	T._aux0[node] = fence.marker.charCodeAt(0);
	T._aux1[node] = openLen;
	appendChild(parent, node);
	if (close === null) {
		reportParseError(
			input,
			"unclosed-code-fence",
			line.start,
			blockEnd,
			"error"
		);
	}
	return close !== null ? j + 1 : end;
};

/**
 * Parse one ATX heading.
 * @param {string} input source text
 * @param {Borrowed<Line[]>} lines the lines
 * @param {number} index the heading line
 * @param {Node} parent the container
 * @param {number} depth heading depth, 1 through 6
 * @returns {number} the next line
 */
const parseAtx = (input, lines, index, parent, depth) => {
	const line = lines[index];
	const text = line.text;
	let textStart = indentEnd(text) + depth;
	while (textStart < text.length && /[ \t]/.test(text.charAt(textStart))) {
		textStart++;
	}
	let textEnd = text.length;
	while (textEnd > textStart && /[ \t]/.test(text.charAt(textEnd - 1))) {
		textEnd--;
	}
	let hashRun = textEnd;
	while (
		hashRun > textStart &&
		text.charCodeAt(hashRun - 1) === CC_NUMBER_SIGN
	) {
		hashRun--;
	}
	if (
		hashRun < textEnd &&
		hashRun > 0 &&
		/[ \t]/.test(text.charAt(hashRun - 1))
	) {
		textEnd = hashRun;
		while (textEnd > textStart && /[ \t]/.test(text.charAt(textEnd - 1))) {
			textEnd--;
		}
	}
	const node = makeContainer(NodeType.Heading, line.start, line.eol);
	setText(node, depth);
	if (textEnd > textStart) {
		S._deferredInlines.push({
			parent: node,
			input,
			pieces: [sliceLine(line, textStart, textEnd)]
		});
	} else {
		sealChildren(node);
	}
	appendChild(parent, node);
	return index + 1;
};

/**
 * Drop leading spaces and tabs from a paragraph line, keeping source offsets.
 * @param {Borrowed<Line>} line the line
 * @returns {Line} the content line
 */
const paragraphContentLine = (line) => {
	const content = indentEnd(line.text);
	if (content === 0) return unchangedLine(line);
	return sliceLine(line, content);
};

/**
 * Parse a paragraph, or a setext heading when the next line underlines it.
 * @param {string} input source text
 * @param {Borrowed<Line[]>} lines the lines
 * @param {number} index the first paragraph line
 * @param {number} end one past the last line that may belong here
 * @param {Node} parent the container
 * @returns {number} the first line after the block
 */
const parseParagraph = (input, lines, index, end, parent) => {
	/** @type {Mutable<Line[]>} */
	const pieces = [paragraphContentLine(lines[index])];
	let j = index + 1;
	let underline = 0;
	while (j < end) {
		const next = lines[j];
		if (isBlankLine(next.text)) {
			break;
		}
		if (S._dialect === "gfm" && j + 1 < end) {
			const header = splitTableRow(next.text);
			if (
				header !== null &&
				readTableAlignRow(lines[j + 1].text, header.length) !== null
			) {
				break;
			}
		}
		underline = next.lazy ? 0 : setextDepth(next.text);
		if (underline !== 0) break;
		if (interruptsParagraph(next.text)) break;
		pieces.push(paragraphContentLine(next));
		underline = 0;
		j++;
	}
	if (underline !== 0) {
		const node = makeContainer(
			NodeType.Heading,
			lines[index].start,
			lines[j].eol
		);
		T._flags[node] |= Flag.setext;
		setText(node, underline);
		S._deferredInlines.push({ parent: node, input, pieces });
		appendChild(parent, node);
		return j + 1;
	}
	const node = makeContainer(
		NodeType.Paragraph,
		lines[index].start,
		lines[j - 1].eol
	);
	S._deferredInlines.push({ parent: node, input, pieces });
	appendChild(parent, node);
	return j;
};

/**
 * Parse a GFM footnote definition starting at `index`.
 * Continuations need four spaces of indent after a blank line; a lazy
 * paragraph line may continue without that indent while a paragraph is open.
 * @param {string} input source text
 * @param {Borrowed<Line[]>} lines the lines
 * @param {number} index the definition line
 * @param {number} end one past the last line that may belong here
 * @param {Node} parent the container
 * @returns {number} the first line after the definition
 */
const parseFootnoteDefinition = (input, lines, index, end, parent) => {
	const line = lines[index];
	const indent = indentEnd(line.text);
	const labelEnd = findLinkLabelEnd(line.text, indent, line.text.length);
	const label = line.text.slice(indent + 2, labelEnd);
	const identifier = normalizeLinkLabel(label);
	const contentIndex = labelEnd + 2;
	/** @type {Mutable<Line[]>} */
	const sub = [];
	if (contentIndex < line.text.length) {
		let start = contentIndex;
		while (
			start < line.text.length &&
			(line.text.charCodeAt(start) === CC_SPACE ||
				line.text.charCodeAt(start) === CC_TAB)
		) {
			start++;
		}
		sub.push(sliceLine(line, start));
	}
	let openParagraph = sub.length > 0 && !isBlankLine(sub[0].text);
	let j = index + 1;
	while (j < end) {
		const next = lines[j];
		if (isBlankLine(next.text)) {
			openParagraph = false;
			let k = j + 1;
			while (k < end && isBlankLine(lines[k].text)) k++;
			if (k >= end) break;
			if (indentWidth(lines[k].text) >= 4) {
				while (j < k) {
					sub.push(dedentLine(input, lines[j], 4));
					j++;
				}
				continue;
			}
			break;
		}
		if (indentWidth(next.text) >= 4) {
			const body = dedentLine(input, next, 4);
			openParagraph =
				atxHeadingDepth(body.text) === 0 &&
				readFenceOpen(body.text) === null &&
				!isThematicBreak(body.text) &&
				!isHtmlBlockStart(body.text, openParagraph) &&
				!isBlockQuotePrefix(body.text) &&
				readListMarker(body.text) === null &&
				!isFootnoteDefinitionLine(body.text);
			sub.push(body);
			j++;
			continue;
		}
		if (
			openParagraph &&
			isLazyListContinuation(next.text) &&
			!isFootnoteDefinitionLine(next.text)
		) {
			const lazyIndent = indentEnd(next.text);
			sub.push(sliceLine(next, lazyIndent));
			j++;
			continue;
		}
		break;
	}
	const node = makeContainer(
		NodeType.FootnoteDefinition,
		lineOffset(line, indent),
		lines[j - 1].eol
	);
	setText(node, label);
	if (identifier !== "") S._footnotes.add(identifier);
	if (sub.length > 0) parseFlow(input, sub, 0, sub.length, node);
	sealChildren(node);
	appendChild(parent, node);
	return j;
};

/**
 * A GFM task-list marker at the start of list-item content.
 * @param {string} text item content text
 * @returns {{ checked: boolean, width: number } | null} the marker
 */
const readTaskMarker = (text) => {
	if (text.length < 4) return null;
	if (text.charCodeAt(0) !== CC_LEFT_SQUARE) return null;
	const mid = text.charCodeAt(1);
	if (mid !== CC_SPACE && mid !== 120 && mid !== 88) return null;
	if (text.charCodeAt(2) !== CC_RIGHT_SQUARE) return null;
	const after = text.charCodeAt(3);
	if (after !== CC_SPACE && after !== CC_TAB) return null;
	return { checked: mid !== CC_SPACE, width: 4 };
};

/**
 * A GFM autolink literal starting at `i`, or null.
 * @param {string} input source text
 * @param {number} i start offset
 * @param {number} end search end
 * @returns {{ end: number, url: string } | null} the literal
 */
const readAutolinkLiteral = (input, i, end) => {
	const prev = i > 0 ? input.charCodeAt(i - 1) : -1;
	if (prev !== -1 && !isMarkdownWhitespace(prev) && !isAsciiPunctuation(prev)) {
		return null;
	}
	const slice = input.slice(i, end);
	let match = /^(https?:\/\/[^\s<]+)/i.exec(slice);
	let url = match ? match[1] : null;
	if (url === null) {
		match = /^(www\.[^\s<]+)/i.exec(slice);
		url = match ? match[1] : null;
	}
	if (url === null) {
		match =
			/^([a-zA-Z0-9._+-]+@[a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9][a-zA-Z0-9_-]*)+)/.exec(
				slice
			);
		if (match) {
			url = match[1];
			if (/[a-zA-Z]$/.test(url)) {
				return { end: i + url.length, url: `mailto:${url}` };
			}
			return null;
		}
		return null;
	}
	let parentheses = 0;
	for (let p = 0; p < url.length; p++) {
		const cc = url.charCodeAt(p);
		if (cc === CC_LEFT_PARENTHESIS) parentheses++;
		else if (cc === CC_RIGHT_PARENTHESIS) parentheses--;
	}
	while (url.length > 0) {
		const last = url.charCodeAt(url.length - 1);
		if (last === 59) {
			let start = url.length - 2;
			while (start >= 0) {
				const cc = url.charCodeAt(start);
				if (!((cc >= 65 && cc <= 90) || (cc >= 97 && cc <= 122))) break;
				start--;
			}
			if (start < url.length - 2 && url.charCodeAt(start) === 38) {
				url = url.slice(0, start);
				continue;
			}
		}
		if (last === CC_RIGHT_PARENTHESIS && parentheses < 0) {
			parentheses++;
			url = url.slice(0, -1);
			continue;
		}
		if (
			last === 46 ||
			last === 44 ||
			last === 58 ||
			last === 59 ||
			last === 33 ||
			last === 63 ||
			last === CC_RIGHT_SQUARE ||
			last === 34 ||
			last === 39
		) {
			url = url.slice(0, -1);
			continue;
		}
		break;
	}
	if (url.length === 0) return null;
	const href =
		url.charAt(0) === "w" || url.charAt(0) === "W" ? `http://${url}` : url;
	return { end: i + url.length, url: href };
};

/**
 * Whether a line can lazily continue a block quote paragraph.
 * @param {string} text a line without its ending
 * @returns {boolean} whether it is a lazy quote continuation
 */
const isLazyQuoteContinuation = (text) =>
	!isBlankLine(text) &&
	!isBlockQuotePrefix(text) &&
	atxHeadingDepth(text) === 0 &&
	readFenceOpen(text) === null &&
	!isThematicBreak(text) &&
	!isHtmlBlockStart(text, true) &&
	readListMarker(text) === null;

/**
 * @param {string} text a container's content line
 * @param {boolean=} open whether a paragraph is already open
 * @returns {boolean} whether its innermost block is a paragraph
 */
const opensParagraph = (text, open = false) => {
	while (true) {
		if (isBlockQuotePrefix(text)) {
			text = text.slice(indentEnd(text) + 1).replace(/^[ \t]/, "");
			continue;
		}
		const marker = readListMarker(text);
		if (marker === null || isThematicBreak(text)) break;
		text = text.slice(marker.contentIndex);
	}
	return (
		!isBlankLine(text) &&
		atxHeadingDepth(text) === 0 &&
		readFenceOpen(text) === null &&
		!isThematicBreak(text) &&
		!isHtmlBlockStart(text, open) &&
		(open || indentWidth(text) < 4)
	);
};

/**
 * Parse a block quote and the blocks inside it.
 * @param {string} input source text
 * @param {Borrowed<Line[]>} lines the lines
 * @param {number} index the first quote line
 * @param {number} end one past the last line that may belong here
 * @param {Node} parent the container
 * @returns {number} the first line after the quote
 */
const parseQuote = (input, lines, index, end, parent) => {
	/** @type {Mutable<Line[]>} */
	const sub = [];
	let j = index;
	let openParagraph = false;
	/** @type {Mutable<QuoteEmission[]>} */
	const states = [quoteEmission(false, 0)];
	while (j < end) {
		const next = lines[j];
		if (isBlockQuotePrefix(next.text)) {
			const body = quoteContentLine(input, next);
			isLiteralQuotedLine(body, states);
			openParagraph = states[states.length - 1].paragraph;
			sub.push(body);
			j++;
			continue;
		}
		if (isBlankLine(next.text)) break;
		if (openParagraph && isLazyQuoteContinuation(next.text)) {
			sub.push({ ...next, lazy: true });
			j++;
			continue;
		}
		break;
	}
	const node = makeContainer(
		NodeType.Blockquote,
		lines[index].start,
		lines[j - 1].eol
	);
	parseFlow(input, sub, 0, sub.length, node);
	sealChildren(node);
	appendChild(parent, node);
	return j;
};

/**
 * Parse one list item and the blocks nested in it.
 * @param {string} input source text
 * @param {Borrowed<Line[]>} lines the lines
 * @param {number} index the item's first line
 * @param {number} end one past the last line that may belong here
 * @param {Node} listNode the list
 * @param {NonNullable<ReturnType<typeof readListMarker>>} marker the item's marker
 * @returns {number} the first line after the item
 */
const parseListItem = (input, lines, index, end, listNode, marker) => {
	const line = lines[index];
	const firstLine = dedentLine(
		input,
		sliceLine(line, marker.markerEnd),
		marker.contentColumn - marker.markerEnd
	);
	const firstContent = firstLine.text;
	const firstFence = readFenceOpen(firstContent);
	let openParagraph = opensParagraph(firstContent);
	/** @type {{ marker: string, openLen: number } | null} */
	let inFence =
		firstFence === null
			? null
			: {
					marker: firstFence.marker,
					openLen: firstFence.sequenceEnd - indentEnd(firstContent)
				};
	/** @type {Mutable<Line[]>} */
	const sub = [firstLine];
	let j = index + 1;
	while (j < end) {
		const next = lines[j];
		if (isBlankLine(next.text)) {
			if (sub.length === 1 && isBlankLine(firstContent)) break;
			openParagraph = false;
			let k = j + 1;
			while (k < end && isBlankLine(lines[k].text)) k++;
			if (k >= end) break;
			const look = readListMarker(lines[k].text);
			if (
				look !== null &&
				look.ordered === marker.ordered &&
				look.marker === marker.marker &&
				look.markerIndent === marker.markerIndent
			) {
				break;
			}
			if (indentWidth(lines[k].text) >= marker.contentColumn) {
				while (j < k) {
					sub.push(dedentLine(input, lines[j], marker.contentColumn));
					j++;
				}
				continue;
			}
			break;
		}
		const nextMarker = readListMarker(next.text);
		if (
			nextMarker !== null &&
			nextMarker.ordered === marker.ordered &&
			nextMarker.marker === marker.marker &&
			nextMarker.markerIndent === marker.markerIndent
		) {
			break;
		}
		if (indentWidth(next.text) < marker.contentColumn) {
			if (
				openParagraph &&
				isLazyListContinuation(next.text) &&
				!(S._dialect === "gfm" && isFootnoteDefinitionLine(next.text))
			) {
				sub.push({ ...next, lazy: true });
				j++;
				continue;
			}
			break;
		}
		const body = dedentLine(input, next, marker.contentColumn);
		if (inFence !== null) {
			if (isFenceClose(body.text, inFence.marker, inFence.openLen)) {
				inFence = null;
			}
			openParagraph = false;
		} else {
			const nextFence = readFenceOpen(body.text);
			if (nextFence !== null) {
				inFence = {
					marker: nextFence.marker,
					openLen: nextFence.sequenceEnd - indentEnd(body.text)
				};
				openParagraph = opensParagraph(body.text, openParagraph);
			} else {
				openParagraph = opensParagraph(body.text, openParagraph);
			}
		}
		sub.push(body);
		j++;
	}
	const item = makeContainer(NodeType.ListItem, line.start, lines[j - 1].eol);
	const pendingStart = S._deferredInlines.length;
	parseFlow(input, sub, 0, sub.length, item);
	sealChildren(item);
	const first = T._listItems[T._listStarts[item]];
	if (S._dialect === "gfm" && T._types[first] === NodeType.Paragraph) {
		for (let k = pendingStart; k < S._deferredInlines.length; k++) {
			/** @type {MutablyBorrowed<DeferredInline>} */
			const pending = S._deferredInlines[k];
			if (pending.parent === first && pending.pieces !== undefined) {
				const task = readTaskMarker(pending.pieces[0].text);
				if (task !== null) {
					T._flags[item] |= Flag.task;
					T._aux1[item] = task.checked ? 2 : 1;
					pending.pieces[0] = sliceLine(pending.pieces[0], task.width);
				}
				break;
			}
		}
	}
	if (childrenHaveBlankLine(item)) T._flags[item] |= Flag.spread;
	appendChild(listNode, item);
	return j;
};

/**
 * Parse a list of items that share `first`'s marker kind.
 * @param {string} input source text
 * @param {Borrowed<Line[]>} lines the lines
 * @param {number} index the first item
 * @param {number} end one past the last line that may belong here
 * @param {Node} parent the container
 * @param {NonNullable<ReturnType<typeof readListMarker>>} first the first item's marker
 * @returns {number} the first line after the list
 */
const parseList = (input, lines, index, end, parent, first) => {
	const listNode = makeContainer(
		NodeType.List,
		lines[index].start,
		lines[index].eol
	);
	if (first.ordered) {
		T._flags[listNode] |= Flag.ordered;
		setText(listNode, first.value);
	}
	let j = index;
	let sawBlankBetweenItems = false;
	while (j < end) {
		const line = lines[j];
		if (isThematicBreak(line.text)) break;
		if (isBlankLine(line.text)) {
			let k = j + 1;
			while (k < end && isBlankLine(lines[k].text)) k++;
			if (k >= end) break;
			const look = readListMarker(lines[k].text);
			if (
				look === null ||
				isThematicBreak(lines[k].text) ||
				look.ordered !== first.ordered ||
				look.marker !== first.marker
			) {
				break;
			}
			sawBlankBetweenItems = true;
			j = k;
			continue;
		}
		let marker = readListMarker(line.text);
		if (marker !== null) {
			marker = readListMarker(expandLineIndent(line, marker.markerEnd).text);
		}
		if (
			marker === null ||
			marker.ordered !== first.ordered ||
			marker.marker !== first.marker
		) {
			break;
		}
		j = parseListItem(input, lines, j, end, listNode, marker);
	}
	sealChildren(listNode);
	if (sawBlankBetweenItems) T._flags[listNode] |= Flag.spread;
	const length = T._listLengths[listNode];
	if (length > 0) {
		const last = T._listItems[T._listStarts[listNode] + length - 1];
		T._ends[listNode] = T._ends[last];
	}
	appendChild(parent, listNode);
	return j;
};

/**
 * Whether consecutive children of `n` have a blank line between them.
 * @param {Node} n a container
 * @returns {boolean} whether the container is loose
 */
const childrenHaveBlankLine = (n) => {
	const count = T._listLengths[n];
	const start = T._listStarts[n];
	for (let i = 0; i < count - 1; i++) {
		const a = T._listItems[start + i];
		const b = T._listItems[start + i + 1];
		const between = S._originalInput.slice(T._ends[a], T._starts[b]);
		if (between.includes("\n")) return true;
	}
	return false;
};

/**
 * Parse one indented code block starting at `index`.
 * @param {string} input source text
 * @param {Borrowed<Line[]>} lines the lines
 * @param {number} index the first indented line
 * @param {number} end one past the last line that may belong here
 * @param {Node} parent the container
 * @returns {number} the first line after the block
 */
const parseIndentedCode = (input, lines, index, end, parent) => {
	let j = index;
	let value = "";
	while (j < end) {
		const line = lines[j];
		if (isBlankLine(line.text)) {
			let k = j + 1;
			while (k < end && isBlankLine(lines[k].text)) k++;
			if (k >= end || indentWidth(lines[k].text) < 4) break;
			// WHY: one lookahead owns the whole blank run; keep each blank's
			// content after the four-column indent (CommonMark excess spaces).
			for (let b = j; b < k; b++) {
				const blank = dedentLine(input, lines[b], 4);
				value += blank.text;
				const ending = input.slice(lines[b].end, lines[b].eol);
				value += ending.length > 0 ? ending : "\n";
			}
			j = k;
			continue;
		}
		if (indentWidth(line.text) < 4) break;
		const content = dedentLine(input, line, 4);
		value += content.text;
		const ending = input.slice(line.end, line.eol);
		value += ending.length > 0 ? ending : "\n";
		j++;
	}
	const node = makeLeaf(NodeType.Code, lines[index].start, lines[j - 1].eol);
	T._flags[node] |= Flag.indented;
	setText(node, value);
	appendChild(parent, node);
	return j;
};

/**
 * Parse flow content into `parent`.
 * @param {string} input source text
 * @param {Borrowed<Line[]>} lines the lines
 * @param {number} index the first line
 * @param {number} end one past the last line
 * @param {Node} parent the container
 * @returns {number} the first line not consumed
 */
const parseFlow = (input, lines, index, end, parent) => {
	// A definition is paragraph content: the line after it continues that
	// paragraph unless it interrupts one, so it opens no list, indented code or
	// HTML block that only starts outside a paragraph.
	let afterDefinition = false;
	while (index < end) {
		const line = lines[index];
		const continues = afterDefinition && !interruptsParagraph(line.text);
		afterDefinition = false;
		if (isBlankLine(line.text)) {
			index++;
			continue;
		}
		const fence = readFenceOpen(line.text);
		if (fence !== null) {
			index = parseFence(input, lines, index, end, parent, fence);
			continue;
		}
		if (!continues && isHtmlBlockStart(line.text)) {
			const terminator = readHtmlBlockTerminator(line.text);
			let j = index;
			let value = "";
			while (j < end) {
				const body = lines[j];
				if (terminator === "" && isBlankLine(body.text)) break;
				value += body.text + input.slice(body.end, body.eol);
				j++;
				if (endsHtmlBlock(terminator, body.text)) break;
			}
			const blockEnd = lines[j - 1].eol;
			const node = makeLeaf(NodeType.Html, line.start, blockEnd);
			setText(node, value);
			appendChild(parent, node);
			index = j;
			continue;
		}
		if (isThematicBreak(line.text)) {
			appendChild(
				parent,
				makeLeaf(NodeType.ThematicBreak, line.start, line.eol)
			);
			index++;
			continue;
		}
		const depth = atxHeadingDepth(line.text);
		if (depth !== 0) {
			index = parseAtx(input, lines, index, parent, depth);
			continue;
		}
		if (isBlockQuotePrefix(line.text)) {
			index = parseQuote(input, lines, index, end, parent);
			continue;
		}
		const list = continues ? null : readListMarker(line.text);
		if (list !== null) {
			index = parseList(input, lines, index, end, parent, list);
			continue;
		}
		if (!continues && indentWidth(line.text) >= 4) {
			index = parseIndentedCode(input, lines, index, end, parent);
			continue;
		}
		if (S._dialect === "gfm") {
			const afterTable = parseTable(input, lines, index, end, parent);
			if (afterTable !== index) {
				index = afterTable;
				continue;
			}
			if (isFootnoteDefinitionLine(line.text)) {
				index = parseFootnoteDefinition(input, lines, index, end, parent);
				continue;
			}
		}
		const definition = readLinkDefinition(
			input,
			lines,
			index,
			end,
			S._dialect,
			continues
		);
		if (definition !== null) {
			const node = makeLeaf(
				NodeType.Definition,
				definition.start,
				definition.end
			);
			setText(node, definition.label);
			T._urlStarts[node] = definition.urlStart;
			T._urlEnds[node] = definition.urlEnd;
			T._titleStarts[node] = definition.titleStart;
			T._titleEnds[node] = definition.titleEnd;
			if (
				definition.titleText !== null &&
				input.slice(definition.titleStart, definition.titleEnd) !==
					definition.titleText
			) {
				T._titleTexts[node] = definition.titleText;
			}
			if (!S._definitions.has(definition.identifier)) {
				S._definitions.add(definition.identifier);
			}
			appendChild(parent, node);
			index = definition.nextLine;
			afterDefinition = true;
			continue;
		}
		index = parseParagraph(input, lines, index, end, parent);
	}
	return index;
};

/**
 * Parse every deferred paragraph or heading body now that definitions are known.
 * @returns {void}
 */
const flushDeferredInlines = () => {
	const pending = S._deferredInlines;
	S._deferredInlines = [];
	for (let i = 0; i < pending.length; i++) {
		const item = pending[i];
		if (item.pieces !== undefined) {
			parseParagraphPieces(
				item.input,
				item.pieces,
				item.parent,
				item.table === true
			);
		} else if (item.start !== undefined && item.end !== undefined) {
			parseInline(
				item.input,
				item.start,
				item.end,
				item.parent,
				item.table === true
			);
		}
		sealChildren(item.parent);
	}
};

/**
 * Whether `text` is an opening or closing frontmatter fence for `marker`.
 * @param {string} text a line without its ending
 * @param {string} marker `-` or `+`
 * @returns {boolean} whether it is a fence line
 */
const isFrontmatterFence = (text, marker) =>
	text.slice(0, 3) === marker.repeat(3) && /^[ \t]*$/.test(text.slice(3));

/**
 * Read YAML/TOML frontmatter at the document start when enabled.
 * @param {string} input source text
 * @param {Borrowed<Line[]>} lines the lines
 * @param {number} pos document start offset
 * @returns {{ node: Node, nextLine: number } | null} the frontmatter node
 */
const readFrontmatterBlock = (input, lines, pos) => {
	const matters = S._frontmatter;
	if (matters.length === 0 || lines.length === 0) return null;
	const first = lines[0];
	if (first.start !== pos) return null;
	for (let m = 0; m < matters.length; m++) {
		const matter = matters[m];
		if (!isFrontmatterFence(first.text, matter.marker)) continue;
		let close = -1;
		for (let j = 1; j < lines.length; j++) {
			if (isFrontmatterFence(lines[j].text, matter.marker)) {
				close = j;
				break;
			}
		}
		if (close === -1) return null;
		let value = "";
		for (let j = 1; j < close; j++) {
			if (j > 1) value += "\n";
			value += lines[j].text;
		}
		const node = makeLeaf(NodeType.Frontmatter, first.start, lines[close].eol);
		setText(node, value);
		T._aux0[node] = matter.marker.charCodeAt(0);
		return { node, nextLine: close + 1 };
	}
	return null;
};

/**
 * Split a GFM table row on unescaped pipes, trimming cell text.
 * @param {string} text a table row line
 * @returns {{ start: number, end: number }[] | null} raw cell spans, or null
 */
const splitTableRow = (text) => {
	if (indentWidth(text) > 3) return null;
	let start = indentEnd(text);
	let end = text.length;
	while (end > start && /[ \t]/.test(text.charAt(end - 1))) end--;
	if (text.charAt(start) === "|") start++;
	/** @type {Mutable<{ start: number, end: number }[]>} */
	const cells = [];
	/**
	 * @param {number} stop cell end
	 * @returns {void}
	 */
	const push = (stop) => {
		while (start < stop && /[ \t]/.test(text.charAt(start))) start++;
		let trimmed = stop;
		while (trimmed > start && /[ \t]/.test(text.charAt(trimmed - 1))) trimmed--;
		cells.push({ start, end: trimmed });
	};
	let escaped = false;
	for (let i = start; i < end; i++) {
		const char = text.charAt(i);
		if (char === "|" && !escaped) {
			push(i);
			start = i + 1;
		}
		escaped = char === "\\" && !escaped;
	}
	if (start < end || text.charAt(end - 1) !== "|") push(end);
	return cells.length > 0 ? cells : null;
};

/**
 * Whether `text` is a GFM table delimiter row for `columns` cells.
 * @param {string} text a line
 * @param {number} columns expected cell count
 * @returns {("left" | "right" | "center" | null)[] | null} alignments, or null
 */
const readTableAlignRow = (text, columns) => {
	const cells = splitTableRow(text);
	if (cells === null || cells.length !== columns || !/[|:]/.test(text)) {
		return null;
	}
	/** @type {Mutable<("left" | "right" | "center" | null)[]>} */
	const align = [];
	for (let i = 0; i < cells.length; i++) {
		const cell = text.slice(cells[i].start, cells[i].end);
		if (!/^:?-+:?$/.test(cell)) return null;
		const left = cell.charAt(0) === ":";
		const right = cell.charAt(cell.length - 1) === ":";
		align.push(
			left && right ? "center" : right ? "right" : left ? "left" : null
		);
	}
	return align;
};

/**
 * Parse a GFM pipe table starting at `index`.
 * @param {string} input source text
 * @param {Borrowed<Line[]>} lines the lines
 * @param {number} index header row
 * @param {number} end one past the last line
 * @param {Node} parent the container
 * @returns {number} the first line after the table, or `index` when it is not a table
 */
const parseTable = (input, lines, index, end, parent) => {
	if (S._dialect !== "gfm" || index + 1 >= end) return index;
	const headerCells = splitTableRow(lines[index].text);
	if (headerCells === null || headerCells.length === 0) return index;
	const align = readTableAlignRow(lines[index + 1].text, headerCells.length);
	if (align === null) return index;
	const table = makeContainer(
		NodeType.Table,
		lines[index].start,
		lines[index + 1].eol
	);
	let alignment = "";
	for (let i = 0; i < align.length; i++) {
		const side = align[i];
		alignment += i === 0 ? "" : ",";
		if (side !== null) alignment += side;
	}
	setText(table, alignment);
	/**
	 * @param {Borrowed<{ start: number, end: number }[]>} cells raw cell spans
	 * @param {Borrowed<Line>} line the source line
	 * @returns {void}
	 */
	const emitRow = (cells, line) => {
		const row = makeContainer(NodeType.TableRow, line.start, line.eol);
		for (let c = 0; c < headerCells.length; c++) {
			const spanStart = c < cells.length ? cells[c].start : line.text.length;
			const spanEnd = c < cells.length ? cells[c].end : line.text.length;
			const start = lineOffset(line, spanStart);
			const stop = lineOffset(line, spanEnd);
			const cell = makeContainer(NodeType.TableCell, start, stop);
			if (stop > start) {
				S._deferredInlines.push({
					parent: cell,
					input,
					pieces: [
						{
							start,
							end: stop,
							eol: line.eol,
							text: line.text.slice(spanStart, spanEnd),
							sourceAt:
								line.sourceAt === undefined
									? undefined
									: line.sourceAt.slice(spanStart, spanEnd + 1)
						}
					],
					table: true
				});
			} else {
				sealChildren(cell);
			}
			appendChild(row, cell);
		}
		sealChildren(row);
		appendChild(table, row);
	};
	emitRow(headerCells, lines[index]);
	let j = index + 2;
	while (j < end) {
		const line = lines[j];
		if (isBlankLine(line.text) || interruptsParagraph(line.text)) break;
		const cells = splitTableRow(line.text);
		if (cells === null) break;
		emitRow(cells, line);
		T._ends[table] = line.eol;
		j++;
	}
	sealChildren(table);
	appendChild(parent, table);
	return j;
};

/**
 * Build the SoA tree for `input` from `pos`.
 * @param {string} input source text
 * @param {number} pos where to start
 * @returns {Node} the Root id
 */
const buildTree = (input, pos) => {
	const lines = splitLines(input, pos);
	const root = makeContainer(NodeType.Root, pos, input.length);
	let startLine = 0;
	const front = readFrontmatterBlock(input, lines, pos);
	if (front !== null) {
		appendChild(root, front.node);
		startLine = front.nextLine;
	}
	parseFlow(input, lines, startLine, lines.length, root);
	flushDeferredInlines();
	sealChildren(root);
	S._root = root;
	return root;
};

/**
 * Parse a markdown document into the shared SoA tree.
 * @experimental exposed as `webpack.markdown.syntax.parser.parseMarkdown`; unstable API
 * @param {string} input source text
 * @param {number=} pos where to start
 * @param {MarkdownParseOptions=} options parse options
 * @returns {Node} the Root node id
 */
const parseMarkdown = (input, pos = 0, options = {}) => {
	if (S._grammarDepth !== 0 || S._directParseDepth !== 0) {
		refuseDuringRun("parseMarkdown");
	}
	S._directParseDepth++;
	try {
		returnLent();
		const text = input;
		const locConverter = new LocConverter(text, "html");
		setupParse(text, locConverter, options);
		S._parsedHeld = false;
		return buildTree(text, pos);
	} finally {
		S._directParseDepth--;
	}
};

/**
 * Read markdown tokens from `pos`, as the tokenizer does.
 * @experimental exposed as `webpack.markdown.syntax.parser.tokenize`; unstable API
 * @param {string} input source text
 * @param {number=} pos where to start
 * @param {import("./syntax-tokenizer").MarkdownTokenCallbacks=} callbacks token callbacks
 * @returns {number} where reading stopped
 */
const tokenize = (input, pos = 0, callbacks = {}) =>
	tokenizeSource(input, pos, callbacks);

/**
 * Move the columns `T` holds into a tree the caller owns.
 * @returns {SyntaxTree} the taken tree
 */
const takeTree = () => {
	returnLent();
	const tree = new SyntaxTree();
	for (let i = 0; i < COLUMN_FIELDS.length; i++) {
		swapColumn(tree, COLUMN_FIELDS[i]);
	}
	tree._source = {
		originalInput: S._originalInput,
		input: S._input,
		dialect: S._dialect,
		frontmatter: S._frontmatter,
		definitions: S._definitions,
		footnotes: S._footnotes,
		locConverter: /** @type {LocConverter} */ (S._locConverter)
	};
	S._parsedHeld = true;
	T._nodeCount = 0;
	T._listItemTop = LIST_ITEMS_FLOOR;
	return tree;
};

/**
 * Move the last parse's tree out so the next parse does not overwrite it.
 * @experimental exposed as `webpack.markdown.syntax.parser.takeParsedTree`; unstable API
 * @returns {SyntaxTree} the taken tree
 */
const takeParsedTree = () => {
	if (S._grammarDepth !== 0 || S._directParseDepth !== 0) {
		refuseDuringRun("takeParsedTree");
	}
	if (S._lentTree !== null) {
		throw new Error(
			"markdown syntax: takeParsedTree was called while a kept tree is lent; call it before readParsedTree or after that walk returns"
		);
	}
	return takeTree();
};

/**
 * Lend a taken tree's columns to `T` until {@link returnLent}.
 * @param {SyntaxTree} tree a tree `takeParsedTree` returned
 * @returns {void}
 */
const lendTree = (tree) => {
	if (tree._source !== null && tree._source.spent) {
		throw new Error(
			"markdown syntax: a print consumed this edited tree; release it"
		);
	}
	if (tree._source === null) {
		throw new Error(
			"markdown syntax: readParsedTree was given a released tree"
		);
	}
	if (activeTrees.has(tree)) {
		throw new Error(
			"markdown syntax: readParsedTree was given a tree that is already in use by another process run"
		);
	}
	returnLent();
	for (let i = 0; i < COLUMN_FIELDS.length; i++) {
		swapColumn(tree, COLUMN_FIELDS[i]);
	}
	tree._parkedSource = {
		originalInput: S._originalInput,
		input: S._input,
		locConverter: S._locConverter,
		root: S._root,
		dialect: S._dialect,
		frontmatter: S._frontmatter,
		definitions: S._definitions,
		footnotes: S._footnotes
	};
	S._lentTree = tree;
	activeTrees.add(tree);
	S._dialect = tree._source.dialect;
	S._frontmatter = tree._source.frontmatter;
	S._definitions = tree._source.definitions;
	S._footnotes = tree._source.footnotes;
	S._input = tree._source.input;
	S._originalInput = tree._source.originalInput;
	S._locConverter = tree._source.locConverter;
	S._root = 1;
	S._parsedHeld = false;
};

/**
 * Lend a taken tree back to `A` until the next parse.
 * @experimental exposed as `webpack.markdown.syntax.parser.readParsedTree`; unstable API
 * @param {SyntaxTree} tree a tree `takeParsedTree` returned
 * @returns {void}
 */
const readParsedTree = (tree) => {
	if (S._grammarDepth !== 0 || S._directParseDepth !== 0) {
		refuseDuringRun("readParsedTree");
	}
	lendTree(tree);
};

/**
 * @param {SyntaxParser} parked the outer run's state
 * @param {SyntaxTree} parkedColumns the outer run's columns
 * @returns {void}
 */
const swapTrees = (parked, parkedColumns) => {
	swapState(parked);
	swapColumns(parkedColumns);
};

/**
 * The markdown `SourceProcessor` grammar.
 * @param {string | KeptTree} input source text, or a kept tree
 * @param {CompiledVisitorMap} visitors compiled visitors
 * @param {PrintContext | undefined} writer print context
 * @param {MarkdownProcessOptions} options process options
 * @param {MarkdownPath=} path the processor's path
 * @returns {SyntaxTree | undefined} a kept tree when asked
 */
const grammar = (input, visitors, writer, options, path = A) => {
	if (S._grammarDepth === 0) {
		if (S._directParseDepth !== 0) refuseDuringRun("process");
		S._parsedHeld = false;
	}
	/** @type {SyntaxParser | undefined} */
	let parked;
	/** @type {SyntaxTree | undefined} */
	let parkedColumns;
	/** @type {SyntaxTree | null} the outer run's lent tree while nested */
	let parkedLent = null;
	if (S._grammarDepth !== 0) {
		parked = spareTrees[S._grammarDepth - 1];
		parkedColumns = spareColumns[S._grammarDepth - 1];
		if (parked === undefined || parkedColumns === undefined) {
			parked = new SyntaxParser();
			parkedColumns = new SyntaxTree();
			spareTrees.push(parked);
			spareColumns.push(parkedColumns);
		}
		// WHY: park the outer lend without returnLent; a nested setupParse
		// must not hand the outer kept tree the nested run's spare columns.
		parkedLent = S._lentTree;
		S._lentTree = null;
		swapTrees(parked, parkedColumns);
	}
	S._grammarDepth++;
	const outerPath = swapVisitorPath(path);
	S._editContext = undefined;
	S._edited = false;
	S._keptEdited = false;
	S._writer = writer;
	S._keptWalkOnly = typeof input !== "string" && writer === undefined;
	try {
		const kept =
			typeof input === "string" ? null : /** @type {SyntaxTree} */ (input);
		if (kept !== null) {
			// WHY: readParsedTree leaves a direct lend; return it before
			// reborrowing. An outer process still owns activeTrees entries.
			if (S._lentTree === kept && S._grammarDepth === 1) {
				returnLent();
			}
			lendTree(kept);
		} else {
			const text = /** @type {string} */ (input);
			const locConverter = new LocConverter(text, "html");
			setupParse(text, locConverter, options);
			buildTree(text, 0);
		}
		S._walkAncestors.length = 0;
		S._walkVisitors = visitors;
		S._walkStopped = false;
		try {
			walkNode(S._root, 0, 0, writer);
		} catch (error) {
			const context = /** @type {EditContext | undefined} */ (S._editContext);
			if (context === undefined || !context.isUnwind(error)) throw error;
			context.resume();
		}
		if (options.tree === true && kept === null) {
			return takeTree();
		}
		return undefined;
	} finally {
		if (S._walkHalted !== null) {
			resumeVisitors(S._walkHalted);
			S._walkHalted = null;
		}
		if (S._keptEdited && S._lentTree !== null && S._lentTree._source !== null) {
			S._lentTree._source.spent = true;
		}
		const context = /** @type {EditContext | undefined} */ (S._editContext);
		if (context !== undefined) context.reset();
		S._editContext = undefined;
		S._edited = false;
		S._keptEdited = false;
		S._writer = undefined;
		swapVisitorPath(outerPath);
		S._grammarDepth--;
		// WHY: return only this run's lend before restoring the parent; the
		// outer lend was parked above and must not be returned here.
		returnLent();
		if (parked !== undefined && parkedColumns !== undefined) {
			swapTrees(parked, parkedColumns);
			S._lentTree = parkedLent;
		} else if (
			!S._parsedHeld &&
			options.tree !== true &&
			T._nodeCapacity > SHRINK_CAPACITY
		) {
			T._nodeGrowHint = T._nodePeak + 1;
			releaseColumns();
		}
	}
};

/**
 * Give the walk's edits the parse their new text goes through.
 * @returns {CompiledAs<void, undefined>} nothing; compiled code skips it
 */
const installEditParsing = () => {
	editedTree.parse = (inline, text) => {
		const at = appendSource(text);
		S._linkLabelLinks.clear();
		const root = makeContainer(NodeType.Root, at, at + text.length);
		if (inline) {
			parseInline(S._input, at, at + text.length, root);
		} else {
			const lines = splitLines(S._input, at);
			parseFlow(S._input, lines, 0, lines.length, root);
			flushDeferredInlines();
		}
		sealChildren(root);
		return A.children(root);
	};
};

installEditParsing();

module.exports.A = A;
module.exports.Field = Field;
module.exports.Flag = Flag;
module.exports.NodeType = NodeType;
module.exports.Parser = SyntaxParser;
module.exports.Part = Part;
module.exports.ReferenceType = ReferenceType;
module.exports.SyntaxTree = SyntaxTree;
module.exports.TOKEN_NAME = TOKEN_NAME;
module.exports.TokenType = TokenType;
module.exports.checkedOf = checkedOf;
module.exports.grammar = grammar;
module.exports.parseMarkdown = parseMarkdown;
module.exports.readParsedTree = readParsedTree;
module.exports.referenceTypeOf = referenceTypeOf;
module.exports.takeParsedTree = takeParsedTree;
module.exports.tokenize = tokenize;
