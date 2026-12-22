/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const LocConverter = require("../util/LocConverter");
const {
	haltVisitors,
	haltVisitorsAgain,
	resumeVisitors
} = require("../util/haltVisitors");
const { decodeMarkdownEntities } = require("./decode-entities");
const { Tokenizer, normalizeLinkLabel } = require("./syntax-tokenizer");

/** @import { ColumnField, CompiledVisitorMap, DeferredInline, MarkdownPath, MarkdownProcessOptions, Node, ParseErrorSeverity, PrintContext } from "./syntax-parser.js" */
/** @import { EditContext, KeptTree } from "../util/SourceProcessor.js" */

/**
 * @typedef {"commonmark" | "gfm"} MarkdownDialect
 */
// The parse options, as `syntax-parser.js` declares them: ironclad reads a
// record's fields only through a typedef of the file that reads them.
/**
 * @typedef {object} MarkdownParseOptions
 * @property {MarkdownDialect=} dialect `"commonmark"` (default) or `"gfm"`
 * @property {MarkdownFrontmatterOption=} frontmatter recognize YAML/TOML at the document start
 * @property {((input: string, code: string, start: number, end: number, severity: ParseErrorSeverity) => void)=} parseError each parse problem
 */

/**
 * @typedef {"yaml" | "toml"} MarkdownFrontmatterKind
 */

/**
 * @typedef {{ type: MarkdownFrontmatterKind, marker: string }} MarkdownFrontmatterMatter
 */

/**
 * Frontmatter kinds to recognize at the document start.
 * `true` means YAML (`---`); pass `"toml"` or an array for TOML (`+++`) too.
 * Compiled code takes the kinds listed, which `true` and a kind are short for.
 * @typedef {CompiledAs<boolean | MarkdownFrontmatterKind | MarkdownFrontmatterKind[], MarkdownFrontmatterKind[]>} MarkdownFrontmatterOption
 */

/**
 * @typedef {object} NormalizedMarkdownOptions
 * @property {MarkdownDialect} dialect parse dialect
 * @property {MarkdownFrontmatterMatter[]} frontmatter matters enabled at the document start
 */

/**
 * @param {MarkdownFrontmatterOption=} raw `true` for YAML, or one kind
 * @returns {CompiledAs<MarkdownFrontmatterKind | null, null>} the kind it names, else null; compiled code takes the kinds listed
 */
const kindNamed = (raw) =>
	raw === true ? "yaml" : raw === "yaml" || raw === "toml" ? raw : null;

/**
 * Normalize parse/process options for the markdown SoA parser.
 * @param {MarkdownParseOptions=} options raw options
 * @returns {NormalizedMarkdownOptions} dialect and frontmatter matters
 */
const normalizeMarkdownOptions = (options = {}) => {
	const dialect = options.dialect === "gfm" ? "gfm" : "commonmark";
	/** @type {Mutable<MarkdownFrontmatterMatter[]>} */
	const frontmatter = [];
	const raw = options.frontmatter;
	/**
	 * @param {MarkdownFrontmatterKind} kind yaml or toml
	 * @returns {void}
	 */
	const add = (kind) => {
		for (let i = 0; i < frontmatter.length; i++) {
			if (frontmatter[i].type === kind) return;
		}
		frontmatter.push({
			type: kind,
			marker: kind === "toml" ? "+" : "-"
		});
	};
	if (raw !== undefined && Array.isArray(raw)) {
		for (let i = 0; i < raw.length; i++) {
			const kind = raw[i];
			if (kind === "yaml" || kind === "toml") add(kind);
		}
	} else {
		const kind = kindNamed(raw);
		if (kind !== null) add(kind);
	}
	return { dialect, frontmatter };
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

const EMPTY_U8 = new Uint8Array(0);
const EMPTY_I32 = new Int32Array(0);
const LIST_ITEMS_FLOOR = 64;
const SHRINK_CAPACITY = 65536;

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
		/** @type {(string | undefined)[]} logical title spelling when its physical source span differs */
		this._titleTexts = [];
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
			if (S._lentTree === this && S._grammarDepth === 0) {
				returnLent();
			} else {
				throw new Error(
					"markdown syntax: release() was called on a tree a run is still reading"
				);
			}
		} else if (S._lentTree === this) {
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
		this._titleTexts = [];
		this._texts = [];
		this._pendingChildren = [];
		this._nodeCount = 0;
		this._nodeCapacity = 0;
		this._source = null;
		this._parkedSource = null;
	}
}

/**
 * Markdown's tokenizer and semantic parse, walk and print state.
 * Hot paths read the active parser through the constant `S`.
 * @experimental exposed as `webpack.markdown.syntax.parser.Parser`; unstable API
 */
class SyntaxParser extends Tokenizer {
	constructor() {
		super();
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
		/** @type {number} bracket links made while parsing inline content */
		this._linkCount = 0;
		/** @type {boolean} whether the current label belongs to a link */
		this._insideLink = false;
		/** @type {number} zero outside a probe, one during it, two if it skipped a nested probe */
		this._linkLabelProbe = 0;
		/** @type {Map<number, boolean>} whether each label contains a bracket link */
		this._linkLabelLinks = new Map();
		/** @type {MarkdownDialect} */
		this._dialect = "commonmark";
		/** @type {MarkdownFrontmatterMatter[]} */
		this._frontmatter = [];
		/** @type {DeferredInline[]} bodies waiting for every definition */
		this._deferredInlines = [];
		this._grammarDepth = 0;
		this._directParseDepth = 0;
		/** whether `T` holds the tree of a direct parse, to take */
		this._parsedHeld = false;
		/** @type {SyntaxTree | null} a taken tree whose columns `T` currently holds */
		this._lentTree = null;
	}
}

/** @type {Mutable<SyntaxTree>} */
const T = new SyntaxTree();
/** @type {Mutable<SyntaxParser>} */
const S = new SyntaxParser();

/** @type {WeakSet<SyntaxTree>} trees currently lent or parked mid-lend */
const activeTrees = new WeakSet();
/** @type {CompiledVisitorMap} empty visitor map while printing under skipChildren */
const EMPTY_VISITORS = [];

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
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const next = new Int32Array(cap);
	next.set(T._listItems);
	T._listItems = next;
};

/**
 * Pack `node`'s pending children into the flat `_listItems` columns.
 * @param {Node} node the container to seal
 * @returns {void}
 */
const sealChildren = (node) => {
	const list = T._pendingChildren[node];
	if (list === undefined || list.length === 0) {
		T._pendingChildren[node] = undefined;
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
	T._pendingChildren[node] = undefined;
	T._listItemTop = end;
	if (end > T._listItemPeak) T._listItemPeak = end;
};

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
	"_titleTexts",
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
 * @returns {CompiledAs<void, undefined>} nothing; compiled code lends no tree
 */
const returnLent = () => {
	if (S._lentTree === null) return;
	const tree = S._lentTree;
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
	S._lentTree = null;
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

/**
 * Stands in for a hook `syntax-parser.js` installs as it loads.
 * @returns {never} nothing; it always throws
 */
const parserNotLoaded = () => {
	throw new Error("markdown syntax: the parser has not loaded");
};

/**
 * The parse steps installed by `syntax-parser.js`.
 * @typedef {object} ParseSteps
 * @property {(input: string, pos: number) => Node} buildTree parse the prepared source
 */
/** @type {ParseSteps} */
const parseSteps = {
	buildTree: parserNotLoaded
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
			if (n < T._titleTexts.length) T._titleTexts[n] = undefined;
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
	parse: parserNotLoaded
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
	place: (node, index, exiting) => {
		S._walkNode = node;
		S._walkIndex = index;
		S._exiting = exiting;
	},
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
 * @returns {EditContext} the run's edits, made on first use
 */
const getEditContext = () => {
	if (S._editContext === undefined) {
		const { EditContext } = require("../util/SourceProcessor");

		S._editContext = new EditContext(
			getEditor().editableTreeOf(editedTree, walkSteps),
			[]
		);
	}
	return S._editContext;
};

/**
 * @param {string} member the editing path member
 * @returns {EditContext} the active run's edits
 */
const editWalk = (member) => {
	getTextEdits().refuseTreeEdit("markdown", member);
	if (S._grammarDepth === 0) {
		throw new Error(
			`markdown syntax: path.${member}() edits only a SourceProcessor run`
		);
	}
	if (S._keptWalkOnly) {
		throw new Error(
			"markdown syntax: edit a kept tree only during its print, which consumes it"
		);
	}
	const context = getEditContext();
	context.start();
	return context;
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
			return decodeMarkdownEntities(
				S._input.slice(T._langStarts[n], T._langEnds[n]),
				true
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
	 * @experimental exposed on Markdown syntax paths; unstable API
	 * @param {Node=} n the list item
	 * @returns {boolean | null} checked state, or null for a regular item
	 */
	checked(n = S._walkNode) {
		return checkedOf(n);
	}

	/**
	 * @experimental exposed on Markdown syntax paths; unstable API
	 * @param {Node=} n the link or image reference
	 * @returns {"full" | "collapsed" | "shortcut"} the reference kind
	 */
	referenceType(n = S._walkNode) {
		return referenceTypeOf(n);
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
		const logical = part === Part.title ? T._titleTexts[n] : undefined;
		const raw =
			logical === undefined ? S._input.slice(start, A.endOf(part, n)) : logical;
		if (
			part === Part.url &&
			(T._flags[n] & Flag.autolink) !== 0 &&
			start < T._ends[n]
		) {
			return raw;
		}
		if (
			part === Part.lang ||
			part === Part.meta ||
			part === Part.url ||
			part === Part.title
		) {
			return decodeMarkdownEntities(raw, true);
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

/**
 * Hand the visitors another path, as a run starts or ends.
 * @param {SyntaxPath} path the path the visitors are handed from now on
 * @returns {SyntaxPath} the path they were handed until now
 */
const swapVisitorPath = (path) => {
	const outer = visitorPath;
	visitorPath = path;
	return outer;
};

/**
 * Kept out of the loops firing visitors: inline, those cost a walk nothing.
 * @template T
 * @param {T} error what the visitor the walk is at threw
 * @returns {T} it, naming the node
 */
const locateError = (error) =>
	require("../util/locateVisitorError")(error, visitorPath, NodeType);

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
	const e = bucket.enter;
	try {
		for (let i = 0; i < e.length; i++) e[i](visitorPath);
	} catch (error) {
		throw locateError(error);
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
	const x = bucket.exit;
	try {
		for (let i = 0; i < x.length; i++) x[i](visitorPath);
	} catch (error) {
		throw locateError(error);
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
	/** @type {{ node: Node, parent: Node, index: number, start: number, length: number, next: number, skipped: boolean, visitors: CompiledVisitorMap | never[] }[] | undefined} */
	let stack;
	let entering = true;
	let start = 0;
	let length = 0;
	let next = 0;
	let skipped = false;
	let visitors = S._walkVisitors;
	while (true) {
		if (entering) {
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
			if (!S._walkStopped || writer !== undefined) {
				skipped = S._walkSkipped;
				S._walkSkipped = false;
				visitors = S._walkVisitors;
				// A print still writes skipped children while muting their visitors.
				if (skipped && writer !== undefined) S._walkVisitors = EMPTY_VISITORS;
				start = T._listStarts[node];
				length = !skipped || writer !== undefined ? T._listLengths[node] : 0;
				next = 0;
				entering = false;
			}
		}
		if (!entering) {
			if (next < length && (!S._walkStopped || writer !== undefined)) {
				const childIndex = next++;
				const child = T._listItems[start + childIndex];
				if (child === 0) continue;
				if (stack === undefined) stack = [];
				stack.push({
					node,
					parent,
					index,
					start,
					length,
					next,
					skipped,
					visitors
				});
				parent = node;
				node = child;
				index = childIndex;
				entering = true;
				continue;
			}
			if (skipped) S._walkVisitors = visitors;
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
		}
		if (parent !== 0) S._walkAncestors.pop();
		const frame = stack === undefined ? undefined : stack.pop();
		if (frame === undefined) {
			S._walkParent = outerParent;
			S._walkIndex = outerIndex;
			return;
		}
		node = frame.node;
		parent = frame.parent;
		index = frame.index;
		start = frame.start;
		length = frame.length;
		next = frame.next;
		skipped = frame.skipped;
		visitors = frame.visitors;
		S._walkParent = parent;
		S._walkIndex = index;
		entering = false;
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

/**
 * Point the parser at `input` through its tokenizer's `reset`; compiled code
 * sets the lines without `reset`, which returns `this`.
 * @ironclad S._prepare(input,pos)
 * @param {string} input source text
 * @param {number} pos where to start reading
 * @returns {void}
 */
const resetLines = (input, pos) => {
	// A subclass of the tokenizer may wrap `reset`: the parse goes through it.
	S.reset(input, pos);
};

/**
 * Prepare parse state for `input`.
 * @param {string} input source text
 * @param {LocConverter} locConverter line/column converter
 * @param {MarkdownParseOptions=} options parse options
 * @param {number=} pos where to start reading
 * @returns {void}
 */
const setupParse = (input, locConverter, options = {}, pos = 0) => {
	returnLent();
	resetColumns();
	const normalized = normalizeMarkdownOptions(options);
	// One character for one keeps every offset valid in the original source.
	S._input = input.includes("\0") ? input.replace(/\0/g, "\uFFFD") : input;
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
	S._linkLabelProbe = 0;
	S._linkLabelLinks = new Map();
	S._dialect = normalized.dialect;
	S._frontmatter = normalized.frontmatter;
	S._deferredInlines = [];
	resetLines(input, pos);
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
		setupParse(text, locConverter, options, pos);
		S._parsedHeld = false;
		const root = parseSteps.buildTree(S._input, pos);
		S._parsedHeld = true;
		return root;
	} finally {
		S._deferredInlines = [];
		S._release();
		S._directParseDepth--;
	}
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
	T._nodeCount = 0;
	T._listItemTop = LIST_ITEMS_FLOOR;
	return tree;
};

/**
 * Move the last parse's tree out so the next parse does not overwrite it.
 * @experimental exposed as `webpack.markdown.syntax.parser.takeParsedTree`; unstable API
 * @returns {SyntaxTree | null} the taken tree, null where there is none to take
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
	if (!S._parsedHeld) return null;
	S._parsedHeld = false;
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

/** @typedef {{ parser: SyntaxParser, columns: SyntaxTree }} ParkedRun */
/** @type {ParkedRun[]} spares for successive depths of nested processing */
const spareRuns = [];

// The run counters stay in S. Its lent tree is parked separately.
/** @type {(keyof SyntaxParser)[]} */
const TREE_FIELDS = [
	"_source",
	"_lines",
	"_lineIndex",
	"_deferredInlines",
	"_input",
	"_originalInput",
	"_locConverter",
	"_parseError",
	"_parseErrorsSeen",
	"_walkNode",
	"_walkIndex",
	"_walkParent",
	"_walkAncestors",
	"_walkSkipped",
	"_walkStopped",
	"_walkVisitors",
	"_walkHalted",
	"_editContext",
	"_edited",
	"_keptEdited",
	"_exiting",
	"_keptWalkOnly",
	"_writer",
	"_root",
	"_definitions",
	"_footnotes",
	"_linkCount",
	"_insideLink",
	"_linkLabelProbe",
	"_linkLabelLinks",
	"_dialect",
	"_frontmatter"
];

/**
 * Exchange one field of the active parser with the spare parser.
 * @template {keyof SyntaxParser} K
 * @param {SyntaxParser} parked the spare parser
 * @param {K} key the field to exchange
 * @returns {void}
 */
const swapField = (parked, key) => {
	const value = S[key];
	S[key] = parked[key];
	parked[key] = value;
};

/**
 * Exchange a nested run's parser state and columns with the active run's.
 * @param {ParkedRun} parked the spare parser and columns
 * @returns {void}
 */
const swapTrees = (parked) => {
	for (const key of TREE_FIELDS) swapField(parked.parser, key);
	for (const key of COLUMN_FIELDS) swapColumn(parked.columns, key);
};

/**
 * Parse or borrow the tree, walk it, and clean up the walk.
 * @param {string | KeptTree} input source text, or a kept tree
 * @param {CompiledVisitorMap} visitors compiled visitors
 * @param {PrintContext | undefined} writer print context
 * @param {MarkdownProcessOptions} options process options
 * @param {NodeVisits=} visits visitors to wait for, which go over the tree before it prints
 * @returns {Generator<PromiseLike<void>, SyntaxTree | undefined, void>} a kept tree when asked
 */
function* runGrammar(input, visitors, writer, options, visits) {
	const fromSource = typeof input === "string";
	S._editContext = undefined;
	S._edited = false;
	S._keptEdited = false;
	S._writer = writer;
	S._keptWalkOnly = !fromSource && writer === undefined;
	try {
		if (fromSource) {
			const locConverter = new LocConverter(input, "html");
			try {
				setupParse(input, locConverter, options);
				parseSteps.buildTree(S._input, 0);
			} finally {
				S._deferredInlines = [];
				S._release();
			}
		} else {
			const kept = /** @type {SyntaxTree} */ (input);
			// WHY: readParsedTree leaves a direct lend; return it before
			// reborrowing. An outer process still owns activeTrees entries.
			if (S._lentTree === kept && S._grammarDepth === 1) {
				returnLent();
			}
			lendTree(kept);
		}
		if (writer !== undefined) {
			// A kept tree supplies its own dialect. The caller still owns the options.
			writer.options = Object.create(writer.options, {
				dialect: { value: S._dialect, enumerable: true }
			});
		}
		S._walkAncestors.length = 0;
		S._walkVisitors = visitors;
		S._walkStopped = false;
		if (writer === undefined && visitors.length === 0) {
			// Preserve the public path's position after a walk with no callbacks.
			S._walkNode = S._root;
			S._exiting = true;
			S._walkSkipped = false;
		} else {
			let edited = false;
			if (visits !== undefined) {
				const context = getEditContext();
				S._walkAncestors = context.parents;
				edited = yield* context.visit(visits, S._root);
				S._walkAncestors = [];
			}
			try {
				if (edited) getEditContext().walkAgain();
				else walkNode(S._root, 0, 0, writer);
			} catch (error) {
				const context = /** @type {EditContext | undefined} */ (S._editContext);
				if (context === undefined || !context.isUnwind(error)) throw error;
				context.resume();
			}
		}
		return options.tree === true && fromSource ? takeTree() : undefined;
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
		S._deferredInlines = [];
	}
}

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
	/** @type {ParkedRun | undefined} */
	let parked;
	/** @type {SyntaxTree | null} */
	let parkedLent = null;
	const depth = S._grammarDepth;
	if (depth === 0) {
		if (S._directParseDepth !== 0) refuseDuringRun("process");
		S._parsedHeld = false;
	} else {
		parked = spareRuns[depth - 1];
		if (parked === undefined) {
			parked = { parser: new SyntaxParser(), columns: new SyntaxTree() };
			spareRuns.push(parked);
		}
		// Keep the outer lend active while the nested run borrows its own tree.
		parkedLent = S._lentTree;
		S._lentTree = null;
		swapTrees(parked);
		// A nested run on the same processor shares the lists a `stop()` emptied.
		if (parked.parser._walkHalted !== null) {
			resumeVisitors(parked.parser._walkHalted);
		}
	}
	S._grammarDepth++;
	const outerPath = swapVisitorPath(path);
	try {
		return /** @type {SyntaxTree | undefined} */ (
			runGrammar(input, visitors, writer, options).next().value
		);
	} finally {
		swapVisitorPath(outerPath);
		S._grammarDepth--;
		// WHY: return only this run's lend before restoring the parent; the
		// outer lend was parked above and must not be returned here.
		returnLent();
		if (parked !== undefined) {
			if (parked.parser._walkHalted !== null) {
				haltVisitorsAgain(parked.parser._walkHalted);
			}
			swapTrees(parked);
			S._lentTree = parkedLent;
		} else if (options.tree !== true && T._nodeCapacity > SHRINK_CAPACITY) {
			T._nodeGrowHint = T._nodePeak + 1;
			releaseColumns();
		}
	}
};

/**
 * @param {string | KeptTree} input source text, or a kept tree
 * @param {NodeVisits} visits the visitors
 * @param {PrintContext} writer print context
 * @param {MarkdownProcessOptions} options process options
 * @returns {Generator<PromiseLike<void>, void, void>} the run
 */
function* printVisited(input, visits, writer, options) {
	try {
		yield* runGrammar(input, [], writer, options, visits);
	} finally {
		returnLent();
	}
}

/**
 * Opens a run printing `input` once `visits` went over its tree, its state parked while a visitor is waited for.
 * @param {string | KeptTree} input source text, or a tree `tree: true` kept
 * @param {NodeVisits} visits the visitors
 * @param {PrintContext} writer the print context to build output into
 * @param {MarkdownProcessOptions} options process options
 * @param {MarkdownPath} path the run's own path
 * @returns {OpenedRun} the run
 */
const openRun = (input, visits, writer, options, path) => {
	if (S._directParseDepth !== 0) refuseDuringRun("processAsync");
	if (S._grammarDepth === 0) returnLent();
	const parked = { parser: new SyntaxParser(), columns: new SyntaxTree() };
	let outerPath = visitorPath;
	/** @type {SyntaxTree | null} */
	let lent = null;
	/**
	 * Exchange the run's state with the one in place.
	 * @returns {void}
	 */
	const swap = () => {
		const outerLent = S._lentTree;
		S._lentTree = lent;
		lent = outerLent;
		swapTrees(parked);
	};
	return {
		steps: printVisited(input, visits, writer, options),
		resume: () => {
			swap();
			S._grammarDepth++;
			outerPath = swapVisitorPath(path);
		},
		suspend: () => {
			swapVisitorPath(outerPath);
			S._grammarDepth--;
			swap();
		}
	};
};

/** @type {import("../util/SourceProcessor").VisitedTree} */
const visitedTree = {
	nodeTypes: NodeType,
	encloses: (node) =>
		(S._edited
			? /** @type {EditContext} */ (S._editContext).parents
			: S._walkAncestors
		).includes(node),
	edits: () => {
		const ctx = S._editContext;
		return ctx !== undefined && ctx.marks !== null ? ctx : undefined;
	}
};

module.exports.A = A;
module.exports.COLUMN_FIELDS = COLUMN_FIELDS;
module.exports.EMPTY_I32 = EMPTY_I32;
module.exports.EMPTY_U8 = EMPTY_U8;
module.exports.Field = Field;
module.exports.Flag = Flag;
module.exports.LIST_ITEMS_FLOOR = LIST_ITEMS_FLOOR;
module.exports.NodeType = NodeType;
module.exports.Part = Part;
module.exports.ReferenceType = ReferenceType;
module.exports.S = S;
module.exports.SyntaxParser = SyntaxParser;
module.exports.SyntaxPath = SyntaxPath;
module.exports.SyntaxTree = SyntaxTree;
module.exports.T = T;
module.exports.activeTrees = activeTrees;
module.exports.appendChild = appendChild;
module.exports.appendSource = appendSource;
module.exports.checkedOf = checkedOf;
module.exports.editedTree = editedTree;
module.exports.grammar = grammar;
module.exports.growListItems = growListItems;
module.exports.makeContainer = makeContainer;
module.exports.makeLeaf = makeLeaf;
module.exports.normalizeMarkdownOptions = normalizeMarkdownOptions;
module.exports.openRun = openRun;
module.exports.parseMarkdown = parseMarkdown;
module.exports.parseSteps = parseSteps;
module.exports.readParsedTree = readParsedTree;
module.exports.referenceTypeOf = referenceTypeOf;
module.exports.returnLent = returnLent;
module.exports.sealChildren = sealChildren;
module.exports.setText = setText;
module.exports.swapColumn = swapColumn;
module.exports.swapVisitorPath = swapVisitorPath;
module.exports.takeParsedTree = takeParsedTree;
module.exports.visitedTree = visitedTree;
module.exports.walkNode = walkNode;
