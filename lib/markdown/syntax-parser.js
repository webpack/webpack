/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const LocConverter = require("../util/LocConverter");
const { haltVisitors, resumeVisitors } = require("../util/haltVisitors");
const {
	decodeMarkdownEntities,
	decodeMarkdownEscapes,
	readCharacterReference
} = require("./decode-entities");
const { normalizeMarkdownOptions } = require("./parse-options");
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
	findLinkLabelEnd,
	indentEnd,
	indentWidth,
	isAsciiPunctuation,
	isBlankLine,
	isBlockQuotePrefix,
	isFenceClose,
	isHtmlBlockStart,
	isHtmlTag,
	isLazyListContinuation,
	isThematicBreak,
	normalizeLinkLabel,
	readAutolink,
	readFenceOpen,
	readLinkDefinition,
	readListMarker,
	readResource,
	setextDepth,
	splitLines,
	tokenize: tokenizeSource
} = require("./syntax-tokenizer");

/**
 * @param {number} cc a code point
 * @returns {boolean} whether it is a Unicode word character (ASCII letter/digit)
 */
const isWordChar = (cc) =>
	(cc >= 48 && cc <= 57) || (cc >= 65 && cc <= 90) || (cc >= 97 && cc <= 122);

/**
 * @param {number} cc a code point
 * @returns {boolean} whether it is CommonMark whitespace
 */
const isMarkdownWhitespace = (cc) =>
	cc === CC_SPACE || cc === CC_TAB || cc === CC_LF || cc === CC_CR || cc === 12;

/**
 * Whether a delimiter run at `[runStart, runEnd)` can open emphasis or strong.
 * @param {string} input text
 * @param {number} runStart start of the run
 * @param {number} runEnd end of the run
 * @param {number} end search end
 * @returns {boolean} whether it is left-flanking
 */
const isLeftFlanking = (input, runStart, runEnd, end) => {
	const after = runEnd < end ? input.charCodeAt(runEnd) : -1;
	if (after === -1 || isMarkdownWhitespace(after)) return false;
	const before = runStart > 0 ? input.charCodeAt(runStart - 1) : -1;
	if (!isAsciiPunctuation(after)) return true;
	return (
		before === -1 || isMarkdownWhitespace(before) || isAsciiPunctuation(before)
	);
};

/**
 * Whether a delimiter run at `[runStart, runEnd)` can close emphasis or strong.
 * @param {string} input text
 * @param {number} runStart start of the run
 * @param {number} runEnd end of the run
 * @param {number} end search end
 * @returns {boolean} whether it is right-flanking
 */
const isRightFlanking = (input, runStart, runEnd, end) => {
	const before = runStart > 0 ? input.charCodeAt(runStart - 1) : -1;
	if (before === -1 || isMarkdownWhitespace(before)) return false;
	const after = runEnd < end ? input.charCodeAt(runEnd) : -1;
	if (after === -1 || !isAsciiPunctuation(before)) return true;
	return isMarkdownWhitespace(after) || isAsciiPunctuation(after);
};

/**
 * Find a closing delimiter run of length `open` for `cc` in `[from, end)`.
 * Exact run length only (enough for nested `*` / `**` without stealing).
 * @param {string} input text
 * @param {number} cc delimiter code point
 * @param {number} open opener run length
 * @param {number} from search start
 * @param {number} end search end
 * @returns {number} start of the closer, or -1
 */
const findDelimiterClose = (input, cc, open, from, end) => {
	let k = from;
	while (k < end) {
		if (
			input.charCodeAt(k) === CC_REVERSE_SOLIDUS &&
			k + 1 < end &&
			isAsciiPunctuation(input.charCodeAt(k + 1))
		) {
			k += 2;
			continue;
		}
		if (input.charCodeAt(k) === CC_GRAVE_ACCENT) {
			let runEnd = k + 1;
			while (runEnd < end && input.charCodeAt(runEnd) === CC_GRAVE_ACCENT) {
				runEnd++;
			}
			let search = runEnd;
			while (search < end) {
				if (input.charCodeAt(search) !== CC_GRAVE_ACCENT) {
					search++;
					continue;
				}
				let closeEnd = search + 1;
				while (
					closeEnd < end &&
					input.charCodeAt(closeEnd) === CC_GRAVE_ACCENT
				) {
					closeEnd++;
				}
				if (closeEnd - search === runEnd - k) {
					runEnd = closeEnd;
					break;
				}
				search = closeEnd;
			}
			k = runEnd;
			continue;
		}
		if (input.charCodeAt(k) !== cc) {
			k++;
			continue;
		}
		const closeStart = k;
		let close = 0;
		while (k < end && input.charCodeAt(k) === cc) {
			close++;
			k++;
		}
		if (close === open && isRightFlanking(input, closeStart, k, end)) {
			if (cc === CC_LOW_LINE) {
				const before = closeStart > 0 ? input.charCodeAt(closeStart - 1) : -1;
				const after = k < end ? input.charCodeAt(k) : -1;
				if (isWordChar(before) && isWordChar(after)) continue;
			}
			return closeStart;
		}
	}
	return -1;
};

/**
 * Reference kind stored in `_aux0` for link/image references.
 * @type {{ full: 0, collapsed: 1, shortcut: 2 }}
 */
const ReferenceType = {
	full: 0,
	collapsed: 1,
	shortcut: 2
};

/**
 * mdast-like node types for the CommonMark subset this scaffold builds.
 * @type {{
 * Root: 1,
 * Paragraph: 2,
 * Heading: 3,
 * ThematicBreak: 4,
 * Blockquote: 5,
 * List: 6,
 * ListItem: 7,
 * Code: 8,
 * Text: 9,
 * Emphasis: 10,
 * Strong: 11,
 * InlineCode: 12,
 * Link: 13,
 * Image: 14,
 * Break: 15,
 * Html: 16,
 * Definition: 17,
 * LinkReference: 18,
 * ImageReference: 19,
 * Frontmatter: 20,
 * Delete: 21,
 * Table: 22,
 * TableRow: 23,
 * TableCell: 24,
 * FootnoteDefinition: 25,
 * FootnoteReference: 26,
 * }}
 */
const NodeType = {
	Root: 1,
	Paragraph: 2,
	Heading: 3,
	ThematicBreak: 4,
	Blockquote: 5,
	List: 6,
	ListItem: 7,
	Code: 8,
	Text: 9,
	Emphasis: 10,
	Strong: 11,
	InlineCode: 12,
	Link: 13,
	Image: 14,
	Break: 15,
	Html: 16,
	Definition: 17,
	LinkReference: 18,
	ImageReference: 19,
	Frontmatter: 20,
	Delete: 21,
	Table: 22,
	TableRow: 23,
	TableCell: 24,
	FootnoteDefinition: 25,
	FootnoteReference: 26
};

/**
 * @type {{ children: 1 }}
 */
const Field = {
	children: 1
};

/**
 * @type {{ ordered: 1, setext: 2, spread: 4, indented: 8, autolink: 16, email: 32, underscore: 64, task: 128 }}
 */
const Flag = {
	ordered: 1,
	setext: 2,
	spread: 4,
	indented: 8,
	autolink: 16,
	email: 32,
	underscore: 64,
	task: 128
};

/**
 * @type {{ url: 1, title: 2, lang: 3, meta: 4 }}
 */
const Part = {
	url: 1,
	title: 2,
	lang: 3,
	meta: 4
};

/** @typedef {number} MarkdownNodeRef */
/** @typedef {MarkdownNodeRef} Node */
/** @typedef {"error" | "warning"} ParseErrorSeverity */
/** @import { MarkdownDialect, MarkdownFrontmatterMatter, MarkdownFrontmatterOption } from "./parse-options.js" */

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
/** @import { Line } from "./syntax-tokenizer.js" */

const EMPTY_U8 = new Uint8Array(0);
const EMPTY_I32 = new Int32Array(0);
const SHRINK_CAPACITY = 65536;
const LIST_ITEMS_FLOOR = 64;

/**
 * Parallel columns of the last parse. One node is one integer id.
 */
class SyntaxTree {
	constructor() {
		/** @type {Uint8Array} */
		this._types = EMPTY_U8;
		/** @type {Int32Array} */
		this._starts = EMPTY_I32;
		/** @type {Int32Array} */
		this._ends = EMPTY_I32;
		/** @type {Uint8Array} */
		this._flags = EMPTY_U8;
		/** @type {Int32Array} */
		this._listStarts = EMPTY_I32;
		/** @type {Int32Array} */
		this._listLengths = EMPTY_I32;
		/** @type {Int32Array} */
		this._listItems = EMPTY_I32;
		/** @type {number} */
		this._listItemTop = LIST_ITEMS_FLOOR;
		/** @type {Int32Array} name/lang end, or depth for headings */
		this._aux0 = EMPTY_I32;
		/** @type {Int32Array} value/url start helpers */
		this._aux1 = EMPTY_I32;
		/** @type {Int32Array} */
		this._urlStarts = EMPTY_I32;
		/** @type {Int32Array} */
		this._urlEnds = EMPTY_I32;
		/** @type {Int32Array} */
		this._titleStarts = EMPTY_I32;
		/** @type {Int32Array} */
		this._titleEnds = EMPTY_I32;
		/** @type {Int32Array} */
		this._langStarts = EMPTY_I32;
		/** @type {Int32Array} */
		this._langEnds = EMPTY_I32;
		/** @type {Int32Array} */
		this._metaStarts = EMPTY_I32;
		/** @type {Int32Array} */
		this._metaEnds = EMPTY_I32;
		/** @type {(string | number | undefined)[]} */
		this._texts = [];
		/** @type {(number[] | undefined)[]} children gathered while a node is open */
		this._pendingChildren = [];
		/** @type {number} */
		this._nodeCount = 0;
		/** @type {number} */
		this._nodeCapacity = 0;
		/** @type {number} */
		this._nodePeak = 0;
		/** @type {number} */
		this._listItemPeak = 0;
		/** @type {number} */
		this._nodeGrowHint = 0;
		/** @type {number} */
		this._listItemGrowHint = 0;
		/** @type {{ originalInput: string, input: string, locConverter: LocConverter, spent?: boolean, dialect: MarkdownDialect, frontmatter: MarkdownFrontmatterMatter[], definitions: Set<string>, footnotes: Set<string> } | null} */
		this._source = null;
		/** @type {{ originalInput: string, input: string, locConverter: LocConverter | null, root: number, dialect: MarkdownDialect, frontmatter: MarkdownFrontmatterMatter[], definitions: Set<string>, footnotes: Set<string> } | null} */
		this._parkedSource = null;
	}

	/**
	 * Hand this tree's storage back.
	 * @returns {void}
	 */
	release() {
		if (activeTrees.has(this)) {
			// WHY: a direct readParsedTree lend is safe to return first; a
			// processor-owned lend must not be cleared under the walk.
			if (lentTree === this && grammarDepth === 0) {
				returnLent();
			} else {
				throw new Error(
					"markdown syntax: release() was called on a tree a run is still reading"
				);
			}
		} else if (lentTree === this) {
			returnLent();
		}
		this._types = EMPTY_U8;
		this._starts = EMPTY_I32;
		this._ends = EMPTY_I32;
		this._flags = EMPTY_U8;
		this._listStarts = EMPTY_I32;
		this._listLengths = EMPTY_I32;
		this._listItems = EMPTY_I32;
		this._listItemTop = LIST_ITEMS_FLOOR;
		this._aux0 = EMPTY_I32;
		this._aux1 = EMPTY_I32;
		this._urlStarts = EMPTY_I32;
		this._urlEnds = EMPTY_I32;
		this._titleStarts = EMPTY_I32;
		this._titleEnds = EMPTY_I32;
		this._langStarts = EMPTY_I32;
		this._langEnds = EMPTY_I32;
		this._metaStarts = EMPTY_I32;
		this._metaEnds = EMPTY_I32;
		this._texts = [];
		this._pendingChildren = [];
		this._nodeCount = 0;
		this._nodeCapacity = 0;
		this._source = null;
		this._parkedSource = null;
	}
}

/**
 * Parse and walk state the hot paths read as a constant.
 */
class SyntaxParser {
	constructor() {
		/** @type {string} */
		this._input = "";
		/** @type {string} */
		this._originalInput = "";
		/** @type {LocConverter | null} */
		this._locConverter = null;
		/** @type {((input: string, code: string, start: number, end: number, severity: ParseErrorSeverity) => void) | undefined} */
		this._parseError = undefined;
		/** @type {Set<string>} */
		this._parseErrorsSeen = new Set();
		/** @type {number} */
		this._walkNode = 0;
		/** @type {number} */
		this._walkIndex = 0;
		/** @type {number} */
		this._walkParent = 0;
		/** @type {number[]} ancestors of the current walk node, root first */
		this._walkAncestors = [];
		/** @type {boolean} */
		this._walkSkipped = false;
		/** @type {boolean} */
		this._walkStopped = false;
		/** @type {CompiledVisitorMap | never[]} */
		this._walkVisitors = [];
		/** @type {import("../util/SourceProcessor").VisitorFn<MarkdownPath>[][] | null} */
		this._walkHalted = null;
		/** @type {EditContext | undefined} */
		this._editContext = undefined;
		/** @type {boolean} */
		this._edited = false;
		/** @type {boolean} */
		this._keptEdited = false;
		/** @type {boolean} */
		this._exiting = false;
		/** @type {boolean} */
		this._keptWalkOnly = false;
		/** @type {PrintContext | undefined} */
		this._writer = undefined;
		/** @type {number} */
		this._root = 0;
		/** @type {Set<string>} normalized labels of definitions seen in this parse */
		this._definitions = new Set();
		/** @type {Set<string>} normalized GFM footnote identifiers seen in this parse */
		this._footnotes = new Set();
		/** @type {MarkdownDialect} */
		this._dialect = "commonmark";
		/** @type {MarkdownFrontmatterMatter[]} */
		this._frontmatter = [];
	}
}

/** @type {SyntaxTree} */
const T = new SyntaxTree();
/** @type {SyntaxParser} */
const S = new SyntaxParser();

let grammarDepth = 0;
let directParseDepth = 0;
/** @type {SyntaxTree | null} a taken tree whose columns `T` currently holds */
let lentTree = null;
/** @type {WeakSet<SyntaxTree>} trees currently lent or parked mid-lend */
const activeTrees = new WeakSet();
let parsedHeld = false;
/** @type {CompiledVisitorMap} empty visitor map while printing under skipChildren */
const EMPTY_VISITORS = [];

/**
 * Paragraph or heading bodies whose inlines wait until every definition is known.
 * @type {{ parent: Node, pieces?: Line[], start?: number, end?: number, input: string }[]}
 */
let deferredInlines = [];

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
	const ty = new Uint8Array(cap);
	ty.set(T._types);
	T._types = ty;
	const st = new Int32Array(cap);
	st.set(T._starts);
	T._starts = st;
	const en = new Int32Array(cap);
	en.set(T._ends);
	T._ends = en;
	const fl = new Uint8Array(cap);
	fl.set(T._flags);
	T._flags = fl;
	const ls = new Int32Array(cap);
	ls.set(T._listStarts);
	T._listStarts = ls;
	const ll = new Int32Array(cap);
	ll.set(T._listLengths);
	T._listLengths = ll;
	const a0 = new Int32Array(cap);
	a0.set(T._aux0);
	T._aux0 = a0;
	const a1 = new Int32Array(cap);
	a1.set(T._aux1);
	T._aux1 = a1;
	const us = new Int32Array(cap);
	us.set(T._urlStarts);
	T._urlStarts = us;
	const ue = new Int32Array(cap);
	ue.set(T._urlEnds);
	T._urlEnds = ue;
	const ts = new Int32Array(cap);
	ts.set(T._titleStarts);
	T._titleStarts = ts;
	const te = new Int32Array(cap);
	te.set(T._titleEnds);
	T._titleEnds = te;
	const langs = new Int32Array(cap);
	langs.set(T._langStarts);
	T._langStarts = langs;
	const lange = new Int32Array(cap);
	lange.set(T._langEnds);
	T._langEnds = lange;
	const metaStarts = new Int32Array(cap);
	metaStarts.set(T._metaStarts);
	T._metaStarts = metaStarts;
	const metaEnds = new Int32Array(cap);
	metaEnds.set(T._metaEnds);
	T._metaEnds = metaEnds;
	T._nodeCapacity = cap;
};

/**
 * Grow the child-id list so `need` slots fit.
 * @param {number} need the next top that must fit
 * @returns {void}
 */
const growListItems = (need) => {
	let cap = T._listItems.length;
	if (cap === 0) {
		cap = T._listItemGrowHint > 0 ? T._listItemGrowHint : LIST_ITEMS_FLOOR;
	}
	while (cap < need) cap *= 2;
	const next = new Int32Array(cap);
	next.set(T._listItems);
	T._listItems = next;
};

/**
 * Reset columns before a parse.
 * @returns {void}
 */
const resetColumns = () => {
	T._nodeCount = 0;
	T._listItemTop = LIST_ITEMS_FLOOR;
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
	let list = T._pendingChildren[parent];
	if (list === undefined) {
		list = [];
		T._pendingChildren[parent] = list;
	}
	list.push(child);
};

/**
 * Pack `node`'s pending children into the flat `_listItems` columns.
 * @param {Node} node the container to seal
 * @returns {void}
 */
const sealChildren = (node) => {
	const list = T._pendingChildren[node];
	T._pendingChildren[node] = undefined;
	if (list === undefined || list.length === 0) {
		T._listStarts[node] = 0;
		T._listLengths[node] = 0;
		return;
	}
	const start = T._listItemTop;
	const end = start + list.length;
	if (end > T._listItems.length) growListItems(end);
	for (let i = 0; i < list.length; i++) T._listItems[start + i] = list[i];
	T._listStarts[node] = start;
	T._listLengths[node] = list.length;
	T._listItemTop = end;
	if (end > T._listItemPeak) T._listItemPeak = end;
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
	const normalized = normalizeMarkdownOptions(options);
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
	S._dialect = normalized.dialect;
	S._frontmatter = normalized.frontmatter;
	deferredInlines = [];
};

/**
 * @param {string} name the entry that was called
 * @returns {never} nothing; it always throws
 */
const refuseDuringRun = (name) => {
	throw new Error(
		directParseDepth !== 0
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
 * A raw inline tag or comment starting at `from`, or -1.
 * @param {string} input source text
 * @param {number} from index of `<`
 * @param {number} end where the search stops
 * @returns {number} the index after the tag, or -1
 */
const readInlineHtml = (input, from, end) => {
	if (input.charCodeAt(from) !== 60) return -1;
	if (input.startsWith("<!--", from)) {
		const close = input.indexOf("-->", from + 4);
		return close === -1 || close >= end ? -1 : close + 3;
	}
	let i = from + 1;
	if (input.charCodeAt(i) === 47) i++;
	const first = input.charCodeAt(i);
	if (!((first >= 65 && first <= 90) || (first >= 97 && first <= 122))) {
		return -1;
	}
	let quote = 0;
	while (i < end) {
		const cc = input.charCodeAt(i);
		if (quote !== 0) {
			if (cc === quote) quote = 0;
		} else if (cc === 34 || cc === 39) {
			quote = cc;
		} else if (cc === 62) {
			return isHtmlTag(input.slice(from, i + 1)) ? i + 1 : -1;
		}
		i++;
	}
	return -1;
};

/**
 * Try to parse a link or image (inline resource or reference) at `i`.
 * @param {string} text the text being scanned (source or soft-joined)
 * @param {number} i start offset into `text`
 * @param {number} end where the scan stops
 * @param {Node} parent the container receiving the node
 * @param {(to: number) => void} flushText flush preceding text through `i`
 * @param {Int32Array | null} sourceAt joined-to-source map, or null when `text` is the source
 * @returns {number} the offset after the construct, or -1
 */
const tryParseLinkOrImage = (text, i, end, parent, flushText, sourceAt) => {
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
	const labelEnd = findLinkLabelEnd(text, labelStart, end);
	if (labelEnd === -1) return -1;
	const labelText = text.slice(labelStart + 1, labelEnd);
	/**
	 * Fill a link/image node's label children.
	 * @param {Node} node the link or image
	 * @returns {void}
	 */
	const fillLabel = (node) => {
		if (sourceAt === null) {
			parseInline(text, labelStart + 1, labelEnd, node);
		} else {
			parseInlineJoined(text, sourceAt, labelStart + 1, labelEnd, node);
		}
	};
	/**
	 * @param {number} kind Link or Image
	 * @param {number} nodeEnd source end
	 * @param {number} textEnd text end
	 * @param {{ urlStart: number, urlEnd: number, titleStart: number, titleEnd: number }} resource resource spans in `text`
	 * @returns {number} textEnd
	 */
	const emitInline = (kind, nodeEnd, textEnd, resource) => {
		flushText(i);
		const node = makeContainer(kind, src(i), nodeEnd);
		T._urlStarts[node] = src(resource.urlStart);
		T._urlEnds[node] = src(resource.urlEnd);
		T._titleStarts[node] =
			resource.titleStart === -1 ? -1 : src(resource.titleStart);
		T._titleEnds[node] = resource.titleEnd === -1 ? -1 : src(resource.titleEnd);
		fillLabel(node);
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
		flushText(i);
		const kind = image ? NodeType.ImageReference : NodeType.LinkReference;
		const node = makeContainer(kind, src(i), src(textEnd));
		setText(node, refLabel);
		T._aux0[node] = refKind;
		fillLabel(node);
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
 * Parse inline content into children of `parent`.
 * @param {string} input the source
 * @param {number} start where the text starts
 * @param {number} end where it ends
 * @param {Node} parent the container receiving children
 * @returns {void}
 */
const parseInline = (input, start, end, parent) => {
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
	while (i < end) {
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
					setText(node, decodeCodeSpan(input.slice(j, closeStart)));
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
			const htmlEnd = readInlineHtml(input, i, end);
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
		if (
			S._dialect === "gfm" &&
			cc === CC_TILDE &&
			i + 1 < end &&
			input.charCodeAt(i + 1) === CC_TILDE
		) {
			let close = i + 2;
			while (close + 1 < end) {
				if (
					input.charCodeAt(close) === CC_TILDE &&
					input.charCodeAt(close + 1) === CC_TILDE
				) {
					break;
				}
				close++;
			}
			if (
				close + 1 < end &&
				input.charCodeAt(close) === CC_TILDE &&
				close > i + 2
			) {
				flushText(i);
				const node = makeContainer(NodeType.Delete, i, close + 2);
				parseInline(input, i + 2, close, node);
				sealChildren(node);
				appendChild(parent, node);
				i = close + 2;
				dataStart = i;
				continue;
			}
		}
		if (cc === CC_ASTERISK || cc === CC_LOW_LINE) {
			let n = 0;
			let j = i;
			while (j < end && input.charCodeAt(j) === cc) {
				n++;
				j++;
			}
			const prev = i > start ? input.charCodeAt(i - 1) : -1;
			const after = j < end ? input.charCodeAt(j) : -1;
			const underscoreInsideWord =
				cc === CC_LOW_LINE && isWordChar(prev) && isWordChar(after);
			if (
				!underscoreInsideWord &&
				n >= 1 &&
				n <= 3 &&
				isLeftFlanking(input, i, j, end)
			) {
				const closeAt = findDelimiterClose(input, cc, n, j, end);
				if (closeAt !== -1) {
					flushText(i);
					if (n === 3) {
						const outer = makeContainer(NodeType.Emphasis, i, closeAt + n);
						if (cc === CC_LOW_LINE) T._flags[outer] |= Flag.underscore;
						const inner = makeContainer(NodeType.Strong, i + 1, closeAt + 2);
						if (cc === CC_LOW_LINE) T._flags[inner] |= Flag.underscore;
						parseInline(input, j, closeAt, inner);
						sealChildren(inner);
						appendChild(outer, inner);
						sealChildren(outer);
						appendChild(parent, outer);
					} else {
						const kind = n === 2 ? NodeType.Strong : NodeType.Emphasis;
						const node = makeContainer(kind, i, closeAt + n);
						if (cc === CC_LOW_LINE) T._flags[node] |= Flag.underscore;
						parseInline(input, j, closeAt, node);
						sealChildren(node);
						appendChild(parent, node);
					}
					i = closeAt + n;
					dataStart = i;
					continue;
				}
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
				null
			);
			if (linkEnd !== -1) {
				i = linkEnd;
				dataStart = i;
				continue;
			}
		}
		if (S._dialect === "gfm") {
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
	flushText(end);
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
 * @param {Line} line the line
 * @param {number} columns how many columns to remove
 * @returns {Line} the shifted line
 */
const dedentLine = (input, line, columns) => {
	let column = 0;
	let i = 0;
	const text = line.text;
	while (i < text.length && column < columns) {
		const cc = text.charCodeAt(i);
		if (cc === CC_SPACE) {
			column++;
			i++;
		} else if (cc === CC_TAB) {
			const next = column + 4 - (column % 4);
			if (next > columns) break;
			column = next;
			i++;
		} else {
			break;
		}
	}
	const start = line.start + i;
	return {
		start,
		end: line.end,
		eol: line.eol,
		text: input.slice(start, line.end)
	};
};

/**
 * The content of a block-quote line, after `>` and one optional space.
 * @param {string} input source text
 * @param {Line} line the quote line
 * @returns {Line} the line the quote contains
 */
const quoteContentLine = (input, line) => {
	const indent = indentEnd(line.text);
	let content = indent + 1;
	if (
		content < line.text.length &&
		(line.text.charCodeAt(content) === CC_SPACE ||
			line.text.charCodeAt(content) === CC_TAB)
	) {
		content++;
	}
	const start = line.start + content;
	return {
		start,
		end: line.end,
		eol: line.eol,
		text: input.slice(start, line.end)
	};
};

/**
 * A blank line standing in for a gap inside a container.
 * @param {Line} line the original blank line
 * @returns {Line} an empty line at its ending
 */
const blankPiece = (line) => ({
	start: line.eol,
	end: line.eol,
	eol: line.eol,
	text: ""
});

/**
 * Whether `text` starts a block that ends a paragraph.
 * @param {string} text a line without its ending
 * @param {boolean=} openParagraph whether a paragraph is already open
 * @returns {boolean} whether the line interrupts a paragraph
 */
const interruptsParagraph = (text, openParagraph = true) =>
	readFenceOpen(text) !== null ||
	isThematicBreak(text) ||
	atxHeadingDepth(text) !== 0 ||
	isHtmlBlockStart(text, openParagraph) ||
	isBlockQuotePrefix(text) ||
	readListMarker(text) !== null ||
	(S._dialect === "gfm" && isFootnoteDefinitionLine(text));

/**
 * Soft-join paragraph pieces into one string so inline constructs (code spans)
 * can close across lines, with `sourceAt` mapping joined offsets to the source.
 * @param {string} input source text
 * @param {Line[]} pieces the content lines
 * @param {number} from first piece index
 * @param {number} to exclusive last piece index
 * @param {number} firstEnd end offset of the first piece's content
 * @param {number} lastEnd end offset of the last piece's content
 * @returns {{ joined: string, sourceAt: Int32Array }} the joined text and map
 */
const joinParagraphPieces = (input, pieces, from, to, firstEnd, lastEnd) => {
	let joined = "";
	/** @type {number[]} */
	const map = [];
	for (let p = from; p < to; p++) {
		const piece = pieces[p];
		const start = piece.start;
		const end = p === from ? firstEnd : p === to - 1 ? lastEnd : piece.end;
		if (p > from) {
			joined += "\n";
			// WHY: the synthetic soft-break maps to the previous piece's end so
			// an inline that closes there does not extend into the next line.
			const prevEnd = p - 1 === from ? firstEnd : pieces[p - 1].end;
			map.push(prevEnd);
		}
		for (let i = start; i < end; i++) {
			joined += input.charAt(i);
			map.push(i);
		}
	}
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
 * @param {Int32Array} sourceAt joined offset to source offset
 * @param {number} start joined start
 * @param {number} end joined end
 * @param {Node} parent the container
 * @returns {void}
 */
const parseInlineJoined = (joined, sourceAt, start, end, parent) => {
	/**
	 * @param {number} i joined offset
	 * @returns {number} source offset
	 */
	const src = (i) => sourceAt[i];
	/** @type {{ start: number, length: number }[]} backtick runs in [start, end) */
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
	let i = start;
	let dataStart = start;
	let tickIndex = 0;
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
	while (i < end) {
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
			const open = openRun.start + openRun.length - i;
			const j = i + open;
			let closed = false;
			for (let r = tickIndex + 1; r < tickRuns.length; r++) {
				const run = tickRuns[r];
				if (run.length !== open) continue;
				const node = makeLeaf(
					NodeType.InlineCode,
					src(i),
					src(run.start + run.length)
				);
				setText(node, decodeCodeSpan(joined.slice(j, run.start)));
				appendChild(parent, node);
				i = run.start + run.length;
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
			const htmlEnd = readInlineHtml(joined, i, end);
			if (htmlEnd !== -1) {
				flushText(i);
				const node = makeLeaf(NodeType.Html, src(i), src(htmlEnd));
				setText(node, joined.slice(i, htmlEnd));
				appendChild(parent, node);
				i = htmlEnd;
				dataStart = i;
				continue;
			}
		}
		if (
			S._dialect === "gfm" &&
			cc === CC_TILDE &&
			i + 1 < end &&
			joined.charCodeAt(i + 1) === CC_TILDE
		) {
			let close = i + 2;
			while (close + 1 < end) {
				if (
					joined.charCodeAt(close) === CC_TILDE &&
					joined.charCodeAt(close + 1) === CC_TILDE
				) {
					break;
				}
				close++;
			}
			if (
				close + 1 < end &&
				joined.charCodeAt(close) === CC_TILDE &&
				close > i + 2
			) {
				flushText(i);
				const node = makeContainer(NodeType.Delete, src(i), src(close + 2));
				parseInlineJoined(joined, sourceAt, i + 2, close, node);
				sealChildren(node);
				appendChild(parent, node);
				i = close + 2;
				dataStart = i;
				continue;
			}
		}
		if (cc === CC_ASTERISK || cc === CC_LOW_LINE) {
			let n = 0;
			let j = i;
			while (j < end && joined.charCodeAt(j) === cc) {
				n++;
				j++;
			}
			const prev = i > start ? joined.charCodeAt(i - 1) : -1;
			const after = j < end ? joined.charCodeAt(j) : -1;
			const underscoreInsideWord =
				cc === CC_LOW_LINE && isWordChar(prev) && isWordChar(after);
			if (
				!underscoreInsideWord &&
				n >= 1 &&
				n <= 3 &&
				isLeftFlanking(joined, i, j, end)
			) {
				const closeAt = findDelimiterClose(joined, cc, n, j, end);
				if (closeAt !== -1) {
					flushText(i);
					if (n === 3) {
						const outer = makeContainer(
							NodeType.Emphasis,
							src(i),
							src(closeAt + n)
						);
						if (cc === CC_LOW_LINE) T._flags[outer] |= Flag.underscore;
						const inner = makeContainer(
							NodeType.Strong,
							src(i + 1),
							src(closeAt + 2)
						);
						if (cc === CC_LOW_LINE) T._flags[inner] |= Flag.underscore;
						parseInlineJoined(joined, sourceAt, j, closeAt, inner);
						sealChildren(inner);
						appendChild(outer, inner);
						sealChildren(outer);
						appendChild(parent, outer);
					} else {
						const kind = n === 2 ? NodeType.Strong : NodeType.Emphasis;
						const node = makeContainer(kind, src(i), src(closeAt + n));
						if (cc === CC_LOW_LINE) T._flags[node] |= Flag.underscore;
						parseInlineJoined(joined, sourceAt, j, closeAt, node);
						sealChildren(node);
						appendChild(parent, node);
					}
					i = closeAt + n;
					dataStart = i;
					continue;
				}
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
				sourceAt
			);
			if (linkEnd !== -1) {
				i = linkEnd;
				dataStart = i;
				continue;
			}
		}
		if (S._dialect === "gfm") {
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
	flushText(end);
};

/**
 * Parse the lines of one paragraph or setext heading into `parent`.
 * Soft-joined so inline constructs (code spans) can span lines; hard breaks
 * are recognized only outside those constructs.
 * @param {string} input source text
 * @param {Line[]} pieces the content lines
 * @param {Node} parent the container
 * @returns {void}
 */
const parseParagraphPieces = (input, pieces, parent) => {
	if (pieces.length === 0) return;
	const firstEnd = pieces[0].end;
	const lastEnd = pieces[pieces.length - 1].end;
	const { joined, sourceAt } = joinParagraphPieces(
		input,
		pieces,
		0,
		pieces.length,
		firstEnd,
		lastEnd
	);
	if (joined.length > 0) {
		parseInlineJoined(joined, sourceAt, 0, joined.length, parent);
	}
};

/**
 * Parse one fenced code block starting at `index`.
 * @param {string} input source text
 * @param {Line[]} lines the lines
 * @param {number} index the opening line
 * @param {number} end one past the last line that may belong here
 * @param {Node} parent the container
 * @param {{ marker: string, sequenceEnd: number }} fence the opening fence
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
	let langStart = line.start + fence.sequenceEnd;
	while (
		langStart < line.end &&
		(input.charCodeAt(langStart) === CC_SPACE ||
			input.charCodeAt(langStart) === CC_TAB)
	) {
		langStart++;
	}
	let langEnd = langStart;
	while (
		langEnd < line.end &&
		input.charCodeAt(langEnd) !== CC_SPACE &&
		input.charCodeAt(langEnd) !== CC_TAB
	) {
		langEnd++;
	}
	if (langEnd > langStart) {
		T._langStarts[node] = langStart;
		T._langEnds[node] = langEnd;
	}
	let metaStart = langEnd;
	while (
		metaStart < line.end &&
		(input.charCodeAt(metaStart) === CC_SPACE ||
			input.charCodeAt(metaStart) === CC_TAB)
	) {
		metaStart++;
	}
	let metaEnd = line.end;
	while (
		metaEnd > metaStart &&
		(input.charCodeAt(metaEnd - 1) === CC_SPACE ||
			input.charCodeAt(metaEnd - 1) === CC_TAB)
	) {
		metaEnd--;
	}
	if (metaEnd > metaStart) {
		T._metaStarts[node] = metaStart;
		T._metaEnds[node] = metaEnd;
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
 * @param {Line[]} lines the lines
 * @param {number} index the heading line
 * @param {Node} parent the container
 * @param {number} depth heading depth, 1 through 6
 * @returns {number} the next line
 */
const parseAtx = (input, lines, index, parent, depth) => {
	const line = lines[index];
	const indent = indentEnd(line.text);
	const seqEnd = line.start + indent + depth;
	let textStart = seqEnd;
	while (
		textStart < line.end &&
		(input.charCodeAt(textStart) === CC_SPACE ||
			input.charCodeAt(textStart) === CC_TAB)
	) {
		textStart++;
	}
	let textEnd = line.end;
	while (
		textEnd > textStart &&
		(input.charCodeAt(textEnd - 1) === CC_SPACE ||
			input.charCodeAt(textEnd - 1) === CC_TAB)
	) {
		textEnd--;
	}
	let hashRun = textEnd;
	while (
		hashRun > textStart &&
		input.charCodeAt(hashRun - 1) === CC_NUMBER_SIGN
	) {
		hashRun--;
	}
	if (
		hashRun < textEnd &&
		hashRun > textStart &&
		(input.charCodeAt(hashRun - 1) === CC_SPACE ||
			input.charCodeAt(hashRun - 1) === CC_TAB)
	) {
		textEnd = hashRun;
		while (
			textEnd > textStart &&
			(input.charCodeAt(textEnd - 1) === CC_SPACE ||
				input.charCodeAt(textEnd - 1) === CC_TAB)
		) {
			textEnd--;
		}
	}
	const node = makeContainer(NodeType.Heading, line.start, line.eol);
	setText(node, depth);
	if (textEnd > textStart) {
		deferredInlines.push({
			parent: node,
			input,
			start: textStart,
			end: textEnd
		});
	} else {
		sealChildren(node);
	}
	appendChild(parent, node);
	return index + 1;
};

/**
 * Drop at most three indent columns from a paragraph line (CommonMark).
 * @param {string} input source text
 * @param {Line} line the line
 * @returns {Line} the content line
 */
const paragraphContentLine = (input, line) => {
	const width = indentWidth(line.text);
	if (width === 0 || width >= 4) return line;
	return dedentLine(input, line, width);
};

/**
 * Parse a paragraph, or a setext heading when the next line underlines it.
 * @param {string} input source text
 * @param {Line[]} lines the lines
 * @param {number} index the first paragraph line
 * @param {number} end one past the last line that may belong here
 * @param {Node} parent the container
 * @returns {number} the first line after the block
 */
const parseParagraph = (input, lines, index, end, parent) => {
	/** @type {Line[]} */
	const pieces = [paragraphContentLine(input, lines[index])];
	let j = index + 1;
	let underline = 0;
	while (j < end) {
		const next = lines[j];
		if (isBlankLine(next.text)) break;
		underline = setextDepth(next.text);
		if (underline !== 0) break;
		if (interruptsParagraph(next.text)) break;
		pieces.push(paragraphContentLine(input, next));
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
		deferredInlines.push({ parent: node, input, pieces });
		appendChild(parent, node);
		return j + 1;
	}
	const node = makeContainer(
		NodeType.Paragraph,
		lines[index].start,
		lines[j - 1].eol
	);
	deferredInlines.push({ parent: node, input, pieces });
	appendChild(parent, node);
	return j;
};

/**
 * Whether `text` opens a GFM footnote definition (`[^label]:`).
 * @param {string} text a line without its ending
 * @returns {boolean} whether it is a footnote definition line
 */
const isFootnoteDefinitionLine = (text) => {
	const indent = indentEnd(text);
	if (indent > 3) return false;
	if (text.charCodeAt(indent) !== CC_LEFT_SQUARE) return false;
	if (text.charCodeAt(indent + 1) !== 94) return false;
	const afterCaret = indent + 2;
	if (
		afterCaret >= text.length ||
		text.charCodeAt(afterCaret) === CC_SPACE ||
		text.charCodeAt(afterCaret) === CC_TAB ||
		text.charCodeAt(afterCaret) === CC_RIGHT_SQUARE
	) {
		return false;
	}
	const labelEnd = findLinkLabelEnd(text, indent, text.length);
	if (labelEnd === -1) return false;
	return labelEnd + 1 < text.length && text.charCodeAt(labelEnd + 1) === 58;
};

/**
 * Parse a GFM footnote definition starting at `index`.
 * Continuations need four spaces of indent after a blank line; a lazy
 * paragraph line may continue without that indent while a paragraph is open.
 * @param {string} input source text
 * @param {Line[]} lines the lines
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
	/** @type {Line[]} */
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
		sub.push({
			start: line.start + start,
			end: line.end,
			eol: line.eol,
			text: line.text.slice(start)
		});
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
					sub.push(blankPiece(lines[j]));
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
			sub.push({
				start: next.start + lazyIndent,
				end: next.end,
				eol: next.eol,
				text: next.text.slice(lazyIndent)
			});
			j++;
			continue;
		}
		break;
	}
	const node = makeContainer(
		NodeType.FootnoteDefinition,
		line.start + indent,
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
		match = /^([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/.exec(slice);
		if (match) {
			url = match[1];
			while (
				url.length > 0 &&
				isAsciiPunctuation(url.charCodeAt(url.length - 1))
			) {
				url = url.slice(0, -1);
			}
			if (url.includes("@")) {
				return { end: i + url.length, url: `mailto:${url}` };
			}
			return null;
		}
		return null;
	}
	while (url.length > 0) {
		const last = url.charCodeAt(url.length - 1);
		if (
			last === 46 ||
			last === 44 ||
			last === 58 ||
			last === 59 ||
			last === 33 ||
			last === 63 ||
			last === CC_RIGHT_SQUARE ||
			last === CC_RIGHT_PARENTHESIS ||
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
	!isHtmlBlockStart(text) &&
	readListMarker(text) === null;

/**
 * Parse a block quote and the blocks inside it.
 * @param {string} input source text
 * @param {Line[]} lines the lines
 * @param {number} index the first quote line
 * @param {number} end one past the last line that may belong here
 * @param {Node} parent the container
 * @returns {number} the first line after the quote
 */
const parseQuote = (input, lines, index, end, parent) => {
	/** @type {Line[]} */
	const sub = [];
	let j = index;
	let openParagraph = false;
	/** @type {{ marker: string, length: number } | null} */
	let fence = null;
	while (j < end) {
		const next = lines[j];
		if (isBlockQuotePrefix(next.text)) {
			const body = quoteContentLine(input, next);
			if (fence !== null) {
				if (isFenceClose(body.text, fence.marker, fence.length)) fence = null;
				openParagraph = false;
			} else {
				const opening = readFenceOpen(body.text);
				if (opening !== null) {
					fence = {
						marker: opening.marker,
						length: opening.sequenceEnd - indentEnd(body.text)
					};
				}
				openParagraph =
					!isBlankLine(body.text) &&
					!interruptsParagraph(body.text, openParagraph) &&
					indentWidth(body.text) < 4 &&
					setextDepth(body.text) === 0;
			}
			sub.push(body);
			j++;
			continue;
		}
		if (isBlankLine(next.text)) {
			openParagraph = false;
			let k = j + 1;
			while (k < end && isBlankLine(lines[k].text)) k++;
			if (k < end && isBlockQuotePrefix(lines[k].text)) {
				while (j < k) {
					sub.push(blankPiece(lines[j]));
					j++;
				}
				continue;
			}
			break;
		}
		if (openParagraph && isLazyQuoteContinuation(next.text)) {
			const indent = indentEnd(next.text);
			sub.push({
				start: next.start + indent,
				end: next.end,
				eol: next.eol,
				text: next.text.slice(indent)
			});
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
 * @param {Line[]} lines the lines
 * @param {number} index the item's first line
 * @param {number} end one past the last line that may belong here
 * @param {Node} listNode the list
 * @param {NonNullable<ReturnType<typeof readListMarker>>} marker the item's marker
 * @returns {number} the first line after the item
 */
const parseListItem = (input, lines, index, end, listNode, marker) => {
	const line = lines[index];
	const firstContent = line.text.slice(marker.contentIndex);
	const firstFence = readFenceOpen(firstContent);
	let openParagraph =
		firstFence === null &&
		atxHeadingDepth(firstContent) === 0 &&
		!isThematicBreak(firstContent) &&
		!isHtmlBlockStart(firstContent) &&
		!isBlockQuotePrefix(firstContent) &&
		readListMarker(firstContent) === null;
	/** @type {{ marker: string, openLen: number } | null} */
	let inFence =
		firstFence === null
			? null
			: {
					marker: firstFence.marker,
					openLen: firstFence.sequenceEnd - indentEnd(firstContent)
				};
	/** @type {Line[]} */
	const sub = [
		{
			start: line.start + marker.contentIndex,
			end: line.end,
			eol: line.eol,
			text: firstContent
		}
	];
	let j = index + 1;
	while (j < end) {
		const next = lines[j];
		if (isBlankLine(next.text)) {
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
					sub.push(blankPiece(lines[j]));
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
				const indent = indentEnd(next.text);
				sub.push({
					start: next.start + indent,
					end: next.end,
					eol: next.eol,
					text: next.text.slice(indent)
				});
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
				openParagraph = false;
			} else {
				openParagraph =
					atxHeadingDepth(body.text) === 0 &&
					!isThematicBreak(body.text) &&
					!isHtmlBlockStart(body.text, openParagraph) &&
					!isBlockQuotePrefix(body.text) &&
					readListMarker(body.text) === null;
			}
		}
		sub.push(body);
		j++;
	}
	const item = makeContainer(NodeType.ListItem, line.start, lines[j - 1].eol);
	if (S._dialect === "gfm" && sub.length > 0) {
		const task = readTaskMarker(sub[0].text);
		if (task !== null) {
			T._flags[item] |= Flag.task;
			T._aux1[item] = task.checked ? 2 : 1;
			sub[0] = {
				start: sub[0].start + task.width,
				end: sub[0].end,
				eol: sub[0].eol,
				text: sub[0].text.slice(task.width)
			};
		}
	}
	parseFlow(input, sub, 0, sub.length, item);
	sealChildren(item);
	if (childrenHaveBlankLine(item)) T._flags[item] |= Flag.spread;
	appendChild(listNode, item);
	return j;
};

/**
 * Parse a list of items that share `first`'s marker column and kind.
 * @param {string} input source text
 * @param {Line[]} lines the lines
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
		if (isBlankLine(line.text)) {
			let k = j + 1;
			while (k < end && isBlankLine(lines[k].text)) k++;
			if (k >= end) break;
			const look = readListMarker(lines[k].text);
			if (
				look === null ||
				look.ordered !== first.ordered ||
				look.marker !== first.marker ||
				look.markerIndent !== first.markerIndent
			) {
				break;
			}
			sawBlankBetweenItems = true;
			j = k;
			continue;
		}
		const marker = readListMarker(line.text);
		if (
			marker === null ||
			marker.ordered !== first.ordered ||
			marker.marker !== first.marker ||
			marker.markerIndent !== first.markerIndent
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
 * @param {Line[]} lines the lines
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
 * @param {Line[]} lines the lines
 * @param {number} index the first line
 * @param {number} end one past the last line
 * @param {Node} parent the container
 * @returns {number} the first line not consumed
 */
const parseFlow = (input, lines, index, end, parent) => {
	while (index < end) {
		const line = lines[index];
		if (isBlankLine(line.text)) {
			index++;
			continue;
		}
		const fence = readFenceOpen(line.text);
		if (fence !== null) {
			index = parseFence(input, lines, index, end, parent, fence);
			continue;
		}
		if (isHtmlBlockStart(line.text)) {
			let j = index + 1;
			while (j < end && !isBlankLine(lines[j].text)) j++;
			const blockEnd = lines[j - 1].eol;
			const node = makeLeaf(NodeType.Html, line.start, blockEnd);
			setText(node, input.slice(line.start, blockEnd));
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
		const list = readListMarker(line.text);
		if (list !== null) {
			index = parseList(input, lines, index, end, parent, list);
			continue;
		}
		if (indentWidth(line.text) >= 4) {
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
		const definition = readLinkDefinition(input, lines, index, end);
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
			if (!S._definitions.has(definition.identifier)) {
				S._definitions.add(definition.identifier);
			}
			appendChild(parent, node);
			index = definition.nextLine;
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
	const pending = deferredInlines;
	deferredInlines = [];
	for (let i = 0; i < pending.length; i++) {
		const item = pending[i];
		if (item.pieces !== undefined) {
			parseParagraphPieces(item.input, item.pieces, item.parent);
		} else if (item.start !== undefined && item.end !== undefined) {
			parseInline(item.input, item.start, item.end, item.parent);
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
const isFrontmatterFence = (text, marker) => {
	if (text.length < 3) return false;
	for (let i = 0; i < text.length; i++) {
		if (text.charAt(i) !== marker) return false;
	}
	return true;
};

/**
 * Read YAML/TOML frontmatter at the document start when enabled.
 * @param {string} input source text
 * @param {Line[]} lines the lines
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
 * @param {number[]=} spans where each trimmed cell starts and ends in `text`, filled in when given
 * @returns {string[] | null} cell texts, or null when not a row
 */
const splitTableRow = (text, spans) => {
	let line = text;
	const indent = indentEnd(line);
	if (indentWidth(line) > 3) return null;
	line = line.slice(indent);
	let base = indent;
	if (line.charAt(0) === "|") {
		line = line.slice(1);
		base++;
	}
	if (line.charAt(line.length - 1) === "|") {
		let slashes = 0;
		while (line.charAt(line.length - 2 - slashes) === "\\") slashes++;
		// An escaped pipe is the last cell's text, not the row's end.
		if (slashes % 2 === 0) line = line.slice(0, -1);
	}
	/** @type {string[]} */
	const cells = [];
	let cur = "";
	let cellStart = 0;
	/**
	 * @param {number} to where the cell's raw text ends in `line`
	 * @returns {void}
	 */
	const endCell = (to) => {
		cells.push(cur.trim());
		if (spans === undefined) return;
		let from = cellStart;
		// Trimmed as `trim()` trims the decoded text.
		while (from < to && line.charAt(from).trim() === "") from++;
		while (to > from && line.charAt(to - 1).trim() === "") to--;
		spans.push(base + from, base + to);
	};
	for (let i = 0; i < line.length; i++) {
		const cc = line.charCodeAt(i);
		if (cc === CC_REVERSE_SOLIDUS && i + 1 < line.length) {
			cur += line.charAt(i + 1);
			i++;
			continue;
		}
		if (cc === 124) {
			endCell(i);
			cur = "";
			cellStart = i + 1;
			continue;
		}
		cur += line.charAt(i);
	}
	endCell(line.length);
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
	if (cells === null || cells.length !== columns) return null;
	/** @type {("left" | "right" | "center" | null)[]} */
	const align = [];
	for (let i = 0; i < cells.length; i++) {
		const cell = cells[i].replace(/\s+/g, "");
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
 * @param {Line[]} lines the lines
 * @param {number} index header row
 * @param {number} end one past the last line
 * @param {Node} parent the container
 * @returns {number} the first line after the table, or `index` when it is not a table
 */
const parseTable = (input, lines, index, end, parent) => {
	if (S._dialect !== "gfm" || index + 1 >= end) return index;
	/** @type {number[]} */
	const headerSpans = [];
	const headerCells = splitTableRow(lines[index].text, headerSpans);
	if (headerCells === null || headerCells.length === 0) return index;
	const align = readTableAlignRow(lines[index + 1].text, headerCells.length);
	if (align === null) return index;
	const table = makeContainer(
		NodeType.Table,
		lines[index].start,
		lines[index + 1].eol
	);
	setText(table, align.map((a) => (a === null ? "" : a)).join(","));
	/**
	 * @param {string[]} cells cell texts
	 * @param {number[]} spans where each cell is written in the line
	 * @param {Line} line the source line
	 * @returns {void}
	 */
	const emitRow = (cells, spans, line) => {
		const row = makeContainer(NodeType.TableRow, line.start, line.eol);
		for (let c = 0; c < headerCells.length; c++) {
			const raw = c < cells.length ? cells[c] : "";
			// A cell the row leaves out stands empty where the row ends.
			const start = c < cells.length ? line.start + spans[2 * c] : line.end;
			const end = c < cells.length ? line.start + spans[2 * c + 1] : line.end;
			const cell = makeContainer(NodeType.TableCell, start, end);
			if (raw.length > 0) {
				const textNode = makeLeaf(NodeType.Text, start, end);
				setText(textNode, decodeMarkdownEntities(raw));
				appendChild(cell, textNode);
			}
			sealChildren(cell);
			appendChild(row, cell);
		}
		sealChildren(row);
		appendChild(table, row);
	};
	emitRow(headerCells, headerSpans, lines[index]);
	let j = index + 2;
	while (j < end) {
		const line = lines[j];
		if (isBlankLine(line.text)) break;
		/** @type {number[]} */
		const spans = [];
		const cells = splitTableRow(line.text, spans);
		if (cells === null) break;
		emitRow(cells, spans, line);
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
	if (grammarDepth !== 0 || directParseDepth !== 0) {
		refuseDuringRun("parseMarkdown");
	}
	directParseDepth++;
	try {
		returnLent();
		const text = input;
		const locConverter = new LocConverter(text, "html");
		setupParse(text, locConverter, options);
		parsedHeld = false;
		return buildTree(text, pos);
	} finally {
		directParseDepth--;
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

/** @typedef {"_types" | "_starts" | "_ends" | "_flags" | "_listStarts" | "_listLengths" | "_listItems" | "_listItemTop" | "_aux0" | "_aux1" | "_urlStarts" | "_urlEnds" | "_titleStarts" | "_titleEnds" | "_langStarts" | "_langEnds" | "_metaStarts" | "_metaEnds" | "_texts" | "_pendingChildren" | "_nodeCount" | "_nodeCapacity" | "_nodePeak" | "_listItemPeak" | "_nodeGrowHint" | "_listItemGrowHint"} ColumnField */

/** @type {ColumnField[]} */
const COLUMN_FIELDS = [
	"_types",
	"_starts",
	"_ends",
	"_flags",
	"_listStarts",
	"_listLengths",
	"_listItems",
	"_listItemTop",
	"_aux0",
	"_aux1",
	"_urlStarts",
	"_urlEnds",
	"_titleStarts",
	"_titleEnds",
	"_langStarts",
	"_langEnds",
	"_metaStarts",
	"_metaEnds",
	"_texts",
	"_pendingChildren",
	"_nodeCount",
	"_nodeCapacity",
	"_nodePeak",
	"_listItemPeak",
	"_nodeGrowHint",
	"_listItemGrowHint"
];

/**
 * Exchange one column field of `T` with the same field of `other`.
 * @template {ColumnField} K
 * @param {SyntaxTree} other the other tree
 * @param {K} key the field
 * @returns {void}
 */
const swapColumn = (other, key) => {
	const value = T[key];
	T[key] = other[key];
	other[key] = value;
};

/**
 * Give `T` back its own columns where `readParsedTree` lent it a tree.
 * @returns {void}
 */
const returnLent = () => {
	if (lentTree === null) return;
	const tree = lentTree;
	for (let i = 0; i < COLUMN_FIELDS.length; i++) {
		swapColumn(tree, COLUMN_FIELDS[i]);
	}
	const parked = tree._parkedSource;
	if (parked !== null) {
		S._input = parked.input;
		S._originalInput = parked.originalInput;
		S._locConverter = parked.locConverter;
		S._root = parked.root;
		S._dialect = parked.dialect;
		S._frontmatter = parked.frontmatter;
		S._definitions = parked.definitions;
		S._footnotes = parked.footnotes;
		tree._parkedSource = null;
	}
	activeTrees.delete(tree);
	lentTree = null;
};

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
	parsedHeld = true;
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
	if (grammarDepth !== 0 || directParseDepth !== 0) {
		refuseDuringRun("takeParsedTree");
	}
	if (lentTree !== null) {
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
	lentTree = tree;
	activeTrees.add(tree);
	S._dialect = tree._source.dialect;
	S._frontmatter = tree._source.frontmatter;
	S._definitions = tree._source.definitions;
	S._footnotes = tree._source.footnotes;
	S._input = tree._source.input;
	S._originalInput = tree._source.originalInput;
	S._locConverter = tree._source.locConverter;
	S._root = 1;
	parsedHeld = false;
};

/**
 * Lend a taken tree back to `A` until the next parse.
 * @experimental exposed as `webpack.markdown.syntax.parser.readParsedTree`; unstable API
 * @param {SyntaxTree} tree a tree `takeParsedTree` returned
 * @returns {void}
 */
const readParsedTree = (tree) => {
	if (grammarDepth !== 0 || directParseDepth !== 0) {
		refuseDuringRun("readParsedTree");
	}
	lendTree(tree);
};

/** @type {typeof import("./syntax-editor") | undefined} */
let editor;
/** @returns {typeof import("./syntax-editor")} the lazily loaded editor */
const getEditor = () => editor || (editor = require("./syntax-editor"));

/** @type {typeof import("../util/SourceProcessor").TextEdits | undefined} */
let textEdits;

/**
 * Only a copy run's visitor edits text, which no other run makes.
 * @returns {typeof import("../util/SourceProcessor").TextEdits} the edits a copy run records
 */
const getTextEdits = () =>
	textEdits || (textEdits = require("../util/SourceProcessor").TextEdits);

/**
 * Append edit source without moving any existing source range.
 * @param {string} text the new source
 * @returns {number} its starting offset
 */
const appendSource = (text) => {
	const at = S._input.length + 1;
	S._input += `\n${text}`;
	S._originalInput = S._input;
	S._locConverter = new LocConverter(S._input, "html");
	return at;
};

/** @type {import("./syntax-editor").MarkdownEditedTree} */
const editedTree = {
	valueOf: (n) => A.value(n),
	flagOf: (flag, n) => A.flag(flag, n),
	type: (n) => T._types[n],
	children: (n) => A.children(n),
	value: (n, value) => {
		S._keptEdited = true;
		T._texts[n] = value;
		// A changed text value no longer has a reusable source spelling.
		if (T._types[n] === NodeType.Text) {
			T._starts[n] = T._ends[n] = appendSource("");
		}
	},
	part: (n, part, text) => {
		S._keptEdited = true;
		const start = appendSource(text);
		const end = start + text.length;
		if (part === Part.url) {
			T._urlStarts[n] = start;
			T._urlEnds[n] = end;
		} else if (part === Part.title) {
			T._titleStarts[n] = start;
			T._titleEnds[n] = end;
		} else if (part === Part.lang) {
			T._langStarts[n] = start;
			T._langEnds[n] = end;
		} else {
			T._metaStarts[n] = start;
			T._metaEnds[n] = end;
		}
	},
	flag: (flag, on, n) => {
		S._keptEdited = true;
		if (on) T._flags[n] |= flag;
		else T._flags[n] &= ~flag;
	},
	write: (n, items) => {
		S._keptEdited = true;
		T._pendingChildren[n] = items;
		sealChildren(n);
	},
	parse: (inline, text) => {
		const at = appendSource(text);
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
	}
};

/** @type {import("./syntax-editor").WalkSteps} */
const walkSteps = {
	language: "markdown",
	written: (node) =>
		/** @type {EditContext} */ (S._editContext).isPrinted(node)
			? "its exit visitors return"
			: null,
	root: () => S._root,
	size: () => T._nodeCount,
	isNode: (n) => n > 0 && n <= T._nodeCount,
	childrenOf: (n) => A.children(n),
	current: () => S._walkNode,
	exiting: () => S._exiting,
	printing: () => S._writer !== undefined,
	halted: () => S._walkStopped && S._writer === undefined,
	began: () => {
		S._edited = true;
	},
	enter: (node, index, visits) => {
		S._walkNode = node;
		S._walkIndex = index;
		S._walkSkipped = false;
		if (visits) enterNode(node);
		return !S._walkSkipped;
	},
	exit: (node, index, visits) => {
		S._walkNode = node;
		S._walkIndex = index;
		if (visits && !S._walkStopped) exitNode(node);
	},
	print: (node, index) => {
		S._walkNode = node;
		S._walkIndex = index;
		const writer = /** @type {PrintContext} */ (S._writer);
		writer.printNode(node, visitorPath);
		if (node === S._root) {
			const at = /** @type {LocConverter} */ (S._locConverter).get(
				T._starts[node]
			);
			writer.take(node, T._starts[node], at.line - 1, at.column);
		}
	},
	suspend: () => {
		const node = S._walkNode;
		const index = S._walkIndex;
		const exiting = S._exiting;
		return () => {
			S._walkNode = node;
			S._walkIndex = index;
			S._exiting = exiting;
		};
	}
};

/**
 * @param {string} member the editing path member
 * @returns {EditContext} the active run's edits
 */
const editWalk = (member) => {
	getTextEdits().refuseTreeEdit("markdown", member);
	if (grammarDepth === 0) {
		throw new Error(
			`markdown syntax: path.${member}() edits only a SourceProcessor run`
		);
	}
	if (S._keptWalkOnly) {
		throw new Error(
			"markdown syntax: edit a kept tree only during its print, which consumes it"
		);
	}
	if (S._editContext === undefined) {
		const { EditContext } = require("../util/SourceProcessor");

		S._editContext = new EditContext(
			getEditor().editableTreeOf(editedTree, walkSteps),
			[]
		);
	}
	S._editContext.start();
	return S._editContext;
};

/**
 * The path object visitors and printers receive.
 */
class SyntaxPath {
	/**
	 * @returns {Node} the current node
	 */
	get node() {
		return S._walkNode;
	}

	/**
	 * @returns {Node | null} the parent, or null at the root
	 */
	get parent() {
		const parents = S._edited
			? /** @type {EditContext} */ (S._editContext).parents
			: S._walkAncestors;
		return parents.length === 0 ? null : parents[parents.length - 1];
	}

	/**
	 * @returns {number} the current child's index
	 */
	get index() {
		return S._walkIndex;
	}

	/**
	 * Do not descend into this node's children.
	 * @returns {void}
	 */
	skipChildren() {
		S._walkSkipped = true;
	}

	/**
	 * Stop the walk.
	 * @returns {void}
	 */
	stop() {
		if (S._walkStopped) return;
		S._walkStopped = true;
		if (S._walkHalted === null) {
			S._walkHalted = haltVisitors(S._walkVisitors);
		}
	}

	/**
	 * @param {number} type a `NodeType`
	 * @returns {boolean} whether an ancestor of the current node has that type
	 */
	within(type) {
		const ancestors = S._edited
			? /** @type {EditContext} */ (S._editContext).parents
			: S._walkAncestors;
		for (let i = 0; i < ancestors.length; i++) {
			if (T._types[ancestors[i]] === type) return true;
		}
		return false;
	}

	/**
	 * @param {Node=} n node
	 * @returns {number} its `NodeType`
	 */
	type(n = S._walkNode) {
		return T._types[n];
	}

	/**
	 * @param {Node=} n node
	 * @returns {[number, number]} `[start, end]`
	 */
	range(n = S._walkNode) {
		return [T._starts[n], T._ends[n]];
	}

	/**
	 * @param {Node=} n node
	 * @returns {number} start offset
	 */
	start(n = S._walkNode) {
		return T._starts[n];
	}

	/**
	 * @param {Node=} n node
	 * @returns {number} end offset
	 */
	end(n = S._walkNode) {
		return T._ends[n];
	}

	/**
	 * @param {Node=} n node
	 * @returns {[number, number, number, number]} line/column range
	 */
	loc(n = S._walkNode) {
		const lc = /** @type {LocConverter} */ (S._locConverter);
		const s = lc.get(T._starts[n]);
		const line = s.line;
		const column = s.column;
		const e = lc.get(T._ends[n]);
		return [line, column, e.line, e.column];
	}

	/**
	 * @param {Node | number=} n node, or the start offset when `end` is given
	 * @param {number=} end end offset, to read the input between two offsets
	 * @returns {string} the node's source, or the input between the offsets
	 */
	source(n, end) {
		if (end !== undefined) {
			return S._originalInput.slice(/** @type {number} */ (n), end);
		}
		const i = n === undefined ? S._walkNode : n;
		return S._originalInput.slice(T._starts[i], T._ends[i]);
	}

	/**
	 * @param {Node=} n node
	 * @returns {string} its name (a code fence language today)
	 */
	name(n = S._walkNode) {
		const type = T._types[n];
		if (type === NodeType.Code && T._langStarts[n] >= 0) {
			return decodeMarkdownEscapes(
				decodeMarkdownEntities(S._input.slice(T._langStarts[n], T._langEnds[n]))
			);
		}
		if (
			type === NodeType.Definition ||
			type === NodeType.LinkReference ||
			type === NodeType.ImageReference ||
			type === NodeType.FootnoteDefinition ||
			type === NodeType.FootnoteReference
		) {
			const label = T._texts[n];
			return typeof label === "string" ? normalizeLinkLabel(label) : "";
		}
		if (type === NodeType.Frontmatter) {
			return T._aux0[n] === 43 ? "toml" : "yaml";
		}
		return "";
	}

	/**
	 * @param {Node=} n node
	 * @returns {string | number} its value
	 */
	value(n = S._walkNode) {
		const type = T._types[n];
		if (type === NodeType.Heading) {
			const v = T._texts[n];
			return typeof v === "number" ? v : 0;
		}
		if (type === NodeType.List) {
			if ((T._flags[n] & Flag.ordered) === 0) return "";
			const v = T._texts[n];
			return typeof v === "number" ? v : 1;
		}
		if (
			type === NodeType.Text ||
			type === NodeType.InlineCode ||
			type === NodeType.Code ||
			type === NodeType.Html ||
			type === NodeType.Definition ||
			type === NodeType.LinkReference ||
			type === NodeType.ImageReference ||
			type === NodeType.Frontmatter ||
			type === NodeType.Table ||
			type === NodeType.FootnoteDefinition ||
			type === NodeType.FootnoteReference
		) {
			const v = T._texts[n];
			return v === undefined ? "" : v;
		}
		return "";
	}

	/**
	 * An id is never reused within a parse, so the node is its own number.
	 * @param {Node=} n node
	 * @returns {number} the node's place in parse order, the same in every parse of the same input with the same options
	 */
	ordinal(n = S._walkNode) {
		return n;
	}

	/**
	 * Puts text where the node is in a `mode: "copy"` run's output; the tree, and
	 * so what later visitors read, stays as parsed.
	 * @param {string} text the text
	 * @param {Node=} n node
	 * @returns {void}
	 */
	replaceText(text, n = S._walkNode) {
		getTextEdits().record(
			"markdown",
			"replaceText",
			this.start(n),
			this.end(n),
			text
		);
	}

	/**
	 * Puts text just before or after the node in a `mode: "copy"` run's output.
	 * @param {"before" | "after"} where which side of the node
	 * @param {string} text the text
	 * @param {Node=} n node
	 * @returns {void}
	 */
	insertText(where, text, n = S._walkNode) {
		const at = where === "before" ? this.start(n) : this.end(n);
		getTextEdits().record("markdown", "insertText", at, at, text);
	}

	/**
	 * @param {Node=} n node
	 * @returns {number} child count
	 */
	childCount(n = S._walkNode) {
		return T._listLengths[n];
	}

	/**
	 * @param {number} i child index
	 * @param {Node=} n node
	 * @returns {Node} the child, or 0 past the end
	 */
	child(i, n = S._walkNode) {
		if (i < 0 || i >= T._listLengths[n]) return 0;
		return T._listItems[T._listStarts[n] + i];
	}

	/**
	 * @param {Node=} n node
	 * @returns {Node[]} every child
	 */
	children(n = S._walkNode) {
		/** @type {Node[]} */
		const out = [];
		const start = T._listStarts[n];
		const length = T._listLengths[n];
		for (let i = 0; i < length; i++) out.push(T._listItems[start + i]);
		return out;
	}

	/**
	 * @param {number} field a `Field`
	 * @param {Node=} n node
	 * @returns {number} how many items the field holds
	 */
	fieldCount(field, n = S._walkNode) {
		return field === Field.children ? T._listLengths[n] : 0;
	}

	/**
	 * @param {number} i item index
	 * @param {number} field a `Field`
	 * @param {Node=} n node
	 * @returns {Node} the item, or 0
	 */
	field(i, field, n = S._walkNode) {
		if (field !== Field.children) return 0;
		return A.child(i, n);
	}

	/**
	 * @param {number} field a `Field`
	 * @param {string} name the decoded name to look for
	 * @param {Node=} n node
	 * @returns {Node} the first child of that field with this name, or 0
	 */
	fieldNamed(field, name, n = S._walkNode) {
		if (field !== Field.children) return 0;
		const count = T._listLengths[n];
		const start = T._listStarts[n];
		for (let i = 0; i < count; i++) {
			const child = T._listItems[start + i];
			if (A.name(child) === name) return child;
		}
		return 0;
	}

	/**
	 * @param {number} flag a `Flag`
	 * @param {Node=} n node
	 * @returns {boolean} whether it is set
	 */
	flag(flag, n = S._walkNode) {
		return (T._flags[n] & flag) !== 0;
	}

	/**
	 * @param {number} part a `Part`
	 * @param {Node=} n node
	 * @returns {[number, number] | null} its range
	 */
	rangeOf(part, n = S._walkNode) {
		const start = A.startOf(part, n);
		return start === -1 ? null : [start, A.endOf(part, n)];
	}

	/**
	 * @param {number} part a `Part`
	 * @param {Node=} n node
	 * @returns {number} where it starts, or -1
	 */
	startOf(part, n = S._walkNode) {
		if (part === Part.url) return T._urlStarts[n];
		if (part === Part.title) return T._titleStarts[n];
		if (part === Part.lang) return T._langStarts[n];
		if (part === Part.meta) return T._metaStarts[n];
		return -1;
	}

	/**
	 * @param {number} part a `Part`
	 * @param {Node=} n node
	 * @returns {number} where it ends, or -1
	 */
	endOf(part, n = S._walkNode) {
		if (part === Part.url) return T._urlEnds[n];
		if (part === Part.title) return T._titleEnds[n];
		if (part === Part.lang) return T._langEnds[n];
		if (part === Part.meta) return T._metaEnds[n];
		return -1;
	}

	/**
	 * @param {number} part a `Part`
	 * @param {Node=} n node
	 * @returns {string | null} its text
	 */
	textOf(part, n = S._walkNode) {
		const start = A.startOf(part, n);
		if (start === -1) {
			// WHY: GFM autolink literals stash the resolved href in `_texts`.
			if (
				part === Part.url &&
				T._types[n] === NodeType.Link &&
				typeof T._texts[n] === "string"
			) {
				return T._texts[n];
			}
			return null;
		}
		const raw = S._input.slice(start, A.endOf(part, n));
		if (
			part === Part.lang ||
			part === Part.meta ||
			part === Part.url ||
			part === Part.title
		) {
			return decodeMarkdownEscapes(decodeMarkdownEntities(raw));
		}
		return raw;
	}

	/**
	 * @param {string | Node | (string | Node)[]} replacement Markdown or nodes
	 * @param {Node=} n the node replaced
	 * @returns {Node[]} the replacement nodes
	 */
	replaceWith(replacement, n = S._walkNode) {
		return editWalk("replaceWith").replaceWith(replacement, n);
	}

	/**
	 * @param {"before" | "after" | number} where a sibling position or Field
	 * @param {string | Node | (string | Node)[]} nodes Markdown or nodes
	 * @param {Node=} n the node
	 * @returns {Node[]} the inserted nodes
	 */
	insert(where, nodes, n = S._walkNode) {
		return editWalk("insert").insert(where, nodes, n);
	}

	/**
	 * @param {Node=} n the node removed
	 * @returns {void}
	 */
	remove(n = S._walkNode) {
		editWalk("remove").remove(n);
	}

	/**
	 * @param {string | number} value the decoded value, heading depth or list start
	 * @param {Node=} n the node
	 * @returns {void}
	 */
	setValue(value, n = S._walkNode) {
		const ctx = editWalk("setValue");
		getEditor().setValue(editedTree, ctx, value, n);
	}

	/**
	 * @param {number} flag a Flag
	 * @param {boolean} on whether it is set
	 * @param {Node=} n the node
	 * @returns {void}
	 */
	setFlag(flag, on, n = S._walkNode) {
		const ctx = editWalk("setFlag");
		getEditor().setFlag(editedTree, ctx, flag, on, n);
	}

	/**
	 * @param {number} part a Part
	 * @param {string} text its decoded text
	 * @param {Node=} n the node
	 * @returns {void}
	 */
	setText(part, text, n = S._walkNode) {
		const ctx = editWalk("setText");
		getEditor().setText(editedTree, ctx, part, text, n);
	}

	/**
	 * @param {string} name a code fence language
	 * @param {Node=} n the code block
	 * @returns {void}
	 */
	setName(name, n = S._walkNode) {
		const ctx = editWalk("setName");
		getEditor().setText(editedTree, ctx, Part.lang, name, n);
	}
}

const A = new SyntaxPath();
/** @type {SyntaxPath} */
let visitorPath = A;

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

/**
 * Fire enter visitors for `node`.
 * @param {Node} node the node
 * @returns {void}
 */
const enterNode = (node) => {
	S._walkNode = node;
	S._exiting = false;
	const bucket = S._walkVisitors[T._types[node]];
	if (bucket === undefined) return;
	S._walkNode = node;
	const enter = bucket.enter;
	if (enter !== undefined) {
		for (let i = 0; i < enter.length; i++) enter[i](visitorPath);
	}
};

/**
 * Fire exit visitors for `node`.
 * @param {Node} node the node
 * @returns {void}
 */
const exitNode = (node) => {
	S._walkNode = node;
	S._exiting = true;
	const bucket = S._walkVisitors[T._types[node]];
	if (bucket === undefined) return;
	S._walkNode = node;
	const exit = bucket.exit;
	if (exit !== undefined) {
		for (let i = 0; i < exit.length; i++) exit[i](visitorPath);
	}
};

/**
 * Walk `node` and its children, printing when `writer` is set.
 * @param {Node} node the node
 * @param {Node} parent its parent
 * @param {number} index its index in the parent
 * @param {PrintContext | undefined} writer the print context
 * @returns {void}
 */
const walkNode = (node, parent, index, writer) => {
	if (node === 0) return;
	if (S._walkStopped && writer === undefined) return;
	const outerParent = S._walkParent;
	const outerIndex = S._walkIndex;
	S._walkParent = parent;
	S._walkIndex = index;
	S._walkSkipped = false;
	if (parent !== 0) S._walkAncestors.push(parent);
	enterNode(node);
	if (S._edited) {
		throw /** @type {EditContext} */ (S._editContext).unwind(
			node,
			false,
			!S._walkSkipped
		);
	}
	if (S._walkStopped && writer === undefined) {
		if (parent !== 0) S._walkAncestors.pop();
		S._walkParent = outerParent;
		S._walkIndex = outerIndex;
		return;
	}
	const skipped = S._walkSkipped;
	S._walkSkipped = false;
	// WHY: a print still writes what the node holds (docs/syntax.md); only
	// descendant visitors stay quiet under skipChildren().
	if (!skipped || writer !== undefined) {
		const outerVisitors = S._walkVisitors;
		if (skipped) S._walkVisitors = EMPTY_VISITORS;
		const start = T._listStarts[node];
		const length = T._listLengths[node];
		for (let i = 0; i < length; i++) {
			walkNode(T._listItems[start + i], node, i, writer);
			if (S._walkStopped && writer === undefined) break;
		}
		if (skipped) S._walkVisitors = outerVisitors;
	}
	if (!S._walkStopped) exitNode(node);
	if (S._edited) {
		throw /** @type {EditContext} */ (S._editContext).unwind(
			node,
			true,
			!skipped
		);
	}
	if (writer !== undefined) {
		S._walkNode = node;
		S._walkParent = parent;
		S._walkIndex = index;
		writer.printNode(node, visitorPath);
		if (parent === 0) {
			const lc = /** @type {LocConverter} */ (S._locConverter);
			const at = lc.get(T._starts[node]);
			writer.take(node, T._starts[node], at.line - 1, at.column);
		}
	}
	if (parent !== 0) S._walkAncestors.pop();
	S._walkParent = outerParent;
	S._walkIndex = outerIndex;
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
	if (grammarDepth === 0) {
		if (directParseDepth !== 0) refuseDuringRun("process");
		parsedHeld = false;
	}
	/** @type {SyntaxParser | undefined} */
	let parked;
	/** @type {SyntaxTree | undefined} */
	let parkedColumns;
	/** @type {SyntaxTree | null} the outer run's lent tree while nested */
	let parkedLent = null;
	if (grammarDepth !== 0) {
		parked = spareTrees[grammarDepth - 1];
		parkedColumns = spareColumns[grammarDepth - 1];
		if (parked === undefined || parkedColumns === undefined) {
			parked = new SyntaxParser();
			parkedColumns = new SyntaxTree();
			spareTrees.push(parked);
			spareColumns.push(parkedColumns);
		}
		// WHY: park the outer lend without returnLent; a nested setupParse
		// must not hand the outer kept tree the nested run's spare columns.
		parkedLent = lentTree;
		lentTree = null;
		swapTrees(parked, parkedColumns);
	}
	grammarDepth++;
	const outerPath = visitorPath;
	visitorPath = path;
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
			if (lentTree === kept && grammarDepth === 1) {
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
		if (S._keptEdited && lentTree !== null && lentTree._source !== null) {
			lentTree._source.spent = true;
		}
		const context = /** @type {EditContext | undefined} */ (S._editContext);
		if (context !== undefined) context.reset();
		S._editContext = undefined;
		S._edited = false;
		S._keptEdited = false;
		S._writer = undefined;
		visitorPath = outerPath;
		grammarDepth--;
		// WHY: return only this run's lend before restoring the parent; the
		// outer lend was parked above and must not be returned here.
		returnLent();
		if (parked !== undefined && parkedColumns !== undefined) {
			swapTrees(parked, parkedColumns);
			lentTree = parkedLent;
		} else if (
			!parsedHeld &&
			options.tree !== true &&
			T._nodeCapacity > SHRINK_CAPACITY
		) {
			T._nodeGrowHint = T._nodePeak + 1;
			releaseColumns();
		}
	}
};

/**
 * The mdast `referenceType` for a link or image reference node.
 * @param {Node} n the node
 * @returns {"full" | "collapsed" | "shortcut"} the kind
 */
const referenceTypeOf = (n) => {
	const kind = T._aux0[n];
	if (kind === ReferenceType.collapsed) return "collapsed";
	if (kind === ReferenceType.shortcut) return "shortcut";
	return "full";
};

/**
 * GFM task-list checked state for a list item.
 * @param {Node} n the list item
 * @returns {boolean | null} true/false for a task item, otherwise null
 */
const checkedOf = (n) => {
	if (T._types[n] !== NodeType.ListItem || (T._flags[n] & Flag.task) === 0) {
		return null;
	}
	return T._aux1[n] === 2;
};

module.exports = {
	A,
	Field,
	Flag,
	NodeType,
	Parser: SyntaxParser,
	Part,
	ReferenceType,
	SyntaxTree,
	TOKEN_NAME,
	TokenType,
	_S: S,
	_T: T,
	checkedOf,
	grammar,
	parseMarkdown,
	readParsedTree,
	referenceTypeOf,
	takeParsedTree,
	tokenize
};
