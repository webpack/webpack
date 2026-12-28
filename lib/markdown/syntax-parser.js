/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const LocConverter = require("../util/LocConverter");
const { haltVisitorsAgain, resumeVisitors } = require("../util/haltVisitors");
const {
	decodeMarkdownEntities,
	readCharacterReference
} = require("./decode-entities");
const {
	A,
	COLUMN_FIELDS,
	Field,
	Flag,
	NodeType,
	Part,
	ReferenceType,
	S,
	SyntaxParser,
	SyntaxTree,
	T,
	appendSource,
	checkedOf,
	editedTree,
	getEditContext,
	growNodeColumns,
	lendTree,
	readParsedTree,
	referenceTypeOf,
	refuseDuringRun,
	releaseColumns,
	returnLent,
	sealChildren,
	setupParse,
	swapColumn,
	swapVisitorPath,
	takeParsedTree,
	takeTree,
	walkNode
} = require("./syntax-core");
const {
	CC_ASTERISK,
	CC_CR,
	CC_FULL_STOP,
	CC_GRAVE_ACCENT,
	CC_HYPHEN_MINUS,
	CC_LEFT_PARENTHESIS,
	CC_LEFT_SQUARE,
	CC_LF,
	CC_LOW_LINE,
	CC_NUMBER_SIGN,
	CC_PLUS_SIGN,
	CC_REVERSE_SOLIDUS,
	CC_RIGHT_PARENTHESIS,
	CC_RIGHT_SQUARE,
	CC_SPACE,
	CC_TAB,
	CC_TILDE,
	TOKEN_NAME,
	TokenType,
	Tokenizer,
	atxHeadingDepth,
	codePointAt,
	columnAt,
	contentStart,
	endsHtmlBlock,
	expandLineIndent,
	findDelimiterClose,
	findEmphasis,
	findFootnoteLabelEnd,
	findLinkLabelEnd,
	findLinkTextEnd,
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
	isThematicBreak,
	isWordChar,
	leavesParagraphOpen,
	lineOffset,
	literalLineText,
	normalizeLinkLabel,
	opensTable,
	quoteEmission,
	readAutolink,
	readFenceOpen,
	readHtmlBlockTerminator,
	readInlineHtml,
	readLinkDefinition,
	readListMarker,
	readResource,
	readTableAlignRow,
	setextDepth,
	sliceLine,
	splitLines,
	splitTableRow,
	tokenize: tokenizeSource,
	unchangedLine
} = require("./syntax-tokenizer");

/** @import { MarkdownDialect, MarkdownFrontmatterOption, SyntaxPath } from "./syntax-core.js" */
/** @typedef {number} MarkdownNodeRef */
/** @typedef {MarkdownNodeRef} Node */
/** @typedef {"error" | "warning"} ParseErrorSeverity */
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
 * @property {MarkdownDialect=} dialect dialect of the tree being printed, commonmark by default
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
/** @import { CompiledVisitorMap as GenericCompiledVisitorMap, EditContext, KeptTree, NodeVisits, OpenedRun, PrintContext as GenericPrintContext, VisitorBucket, TypedNodePath } from "../util/SourceProcessor.js" */
/** @import { InlineSearch, Line, QuoteEmission } from "./syntax-tokenizer.js" */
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

/**
 * A paragraph or heading body whose inlines wait until every definition is known.
 * @typedef {{ parent: Node, pieces?: Line[], start?: number, end?: number, input: string, table?: boolean }} DeferredInline
 */

/**
 * CommonMark code-span text: line endings become spaces, and one shared
 * surrounding space is dropped when the span is not all spaces.
 * @param {string} raw the bytes between the backtick runs
 * @returns {string} the span's value
 */
const decodeCodeSpan = (raw) => {
	const value = raw.replace(/\r\n?|\n/g, " ");
	return value.startsWith(" ") && value.endsWith(" ") && /[^ ]/.test(value)
		? value.slice(1, -1)
		: value;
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
 * @param {Borrowed<BacktickRun[]>=} ticks backtick runs in the joined paragraph
 * @returns {void}
 */
const parseLinkLabel = (
	text,
	sourceAt,
	start,
	end,
	node,
	table,
	image,
	ticks
) => {
	const before = S._linkCount;
	const insideLink = S._insideLink;
	// Neither a link nor an image description holds an autolink literal.
	S._insideLink = true;
	try {
		if (sourceAt === null) {
			parseInline(text, start + 1, end, node, table);
		} else {
			parseInlineJoined(text, sourceAt, start + 1, end, node, table, ticks);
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
 * Check whether a label needs a probe to rule out a nested bracket link.
 * @param {string} text source or joined text
 * @param {Borrowed<Int32Array | null>} sourceAt joined-to-source map
 * @param {number} start opening bracket
 * @param {number} end closing bracket
 * @returns {boolean | undefined} whether there is a nested link, or undefined to probe
 */
const knownNestedLink = (text, sourceAt, start, end) => {
	const labelAt = sourceAt === null ? start : sourceAt[start];
	const known = S._linkLabelLinks.get(labelAt);
	if (known !== undefined) return known;
	// Only a bracket link can change the count.
	const nested = text.indexOf("[", start + 1);
	if (nested === -1 || nested >= end) return false;
	if (S._linkLabelProbe === 0) return undefined;
	// Probes don't recurse. A skipped check can change delimiter matching.
	S._linkLabelProbe = 2;
	return false;
};

/**
 * Probe a label, retaining its parsed children when it can be committed here.
 * @param {string} text source or joined text
 * @param {Borrowed<Int32Array | null>} sourceAt joined-to-source map
 * @param {number} start opening bracket
 * @param {number} end closing bracket
 * @param {boolean} table whether inline code is in a GFM table
 * @param {Borrowed<BacktickRun[]>=} ticks backtick runs in the joined paragraph
 * @param {{ kind: number, start: number, end: number, textStart: number }=} link node and preceding text to allocate before the label
 * @returns {Node} the retained link, 0 if discarded, or -1 if there was a nested link
 */
const probeLinkLabel = (text, sourceAt, start, end, table, ticks, link) => {
	const nodeCount = T._nodeCount;
	const listItemTop = T._listItemTop;
	const textsLength = T._texts.length;
	const titleTextsLength = T._titleTexts.length;
	const pendingLength = T._pendingChildren.length;
	const linkCount = S._linkCount;
	S._linkLabelProbe = 1;
	let retain = false;
	try {
		let node;
		if (link === undefined) {
			node = makeContainer(
				NodeType.Paragraph,
				sourceAt === null ? start + 1 : sourceAt[start + 1],
				sourceAt === null ? end : sourceAt[end]
			);
		} else {
			// Reserve the same node ids as a regular parse. The parent is
			// untouched until the probe confirms the link.
			if (link.textStart !== -1) {
				makeLeaf(NodeType.Text, link.textStart, link.start);
			}
			node = makeContainer(link.kind, link.start, link.end);
		}
		parseLinkLabel(text, sourceAt, start, end, node, table, false, ticks);
		if (S._linkCount !== linkCount) return -1;
		retain = link !== undefined && S._linkLabelProbe === 1;
		return retain ? node : 0;
	} finally {
		if (!retain) {
			T._nodeCount = nodeCount;
			T._listItemTop = listItemTop;
			T._texts.length = textsLength;
			T._titleTexts.length = titleTextsLength;
			T._pendingChildren.length = pendingLength;
			S._linkCount = linkCount;
		}
		S._linkLabelProbe = 0;
	}
};

/**
 * Inspect a label before shielding its delimiters.
 * @param {string} text source or joined text
 * @param {Borrowed<Int32Array | null>} sourceAt joined-to-source map
 * @param {number} start opening bracket
 * @param {number} end closing bracket
 * @param {boolean} table whether inline code is in a GFM table
 * @param {Borrowed<BacktickRun[]>=} ticks backtick runs in the joined paragraph
 * @returns {boolean} whether the label contains another bracket link
 */
const linkLabelHasLink = (text, sourceAt, start, end, table, ticks) => {
	const known = knownNestedLink(text, sourceAt, start, end);
	return known === undefined
		? probeLinkLabel(text, sourceAt, start, end, table, ticks) === -1
		: known;
};

/**
 * Try to parse a link or image (inline resource or reference) at `i`.
 * @param {string} text the text being scanned (source or soft-joined)
 * @param {number} i start offset into `text`
 * @param {number} end where the scan stops
 * @param {Node} parent the container receiving the node
 * @param {number} dataStart start of text waiting to be flushed
 * @param {(to: number) => void} flushText flush preceding text through `i`
 * @param {Borrowed<Int32Array | null>} sourceAt joined-to-source map, or null when `text` is the source
 * @param {boolean} table whether inline code is in a GFM table
 * @param {Borrowed<BacktickRun[]>=} ticks backtick runs in the joined paragraph
 * @returns {number} the offset after the construct, or -1
 */
const tryParseLinkOrImage = (
	text,
	i,
	end,
	parent,
	dataStart,
	flushText,
	sourceAt,
	table,
	ticks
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
	if (!image && S._dialect === "gfm") {
		const footnoteEnd = findFootnoteLabelEnd(text, labelStart, end);
		if (footnoteEnd !== -1) {
			const label = text.slice(labelStart + 2, footnoteEnd);
			if (S._footnotes.has(normalizeLinkLabel(label))) {
				flushText(i);
				const node = makeLeaf(
					NodeType.FootnoteReference,
					src(i),
					src(footnoteEnd + 1)
				);
				setText(node, label);
				appendChild(parent, node);
				return footnoteEnd + 1;
			}
		}
	}
	const labelEnd = findLinkTextEnd(text, labelStart, end);
	if (labelEnd === -1) return -1;
	const afterLabel = labelEnd + 1;
	const resource =
		afterLabel < end && text.charCodeAt(afterLabel) === CC_LEFT_PARENTHESIS
			? readResource(text, afterLabel, end)
			: null;
	let textEnd;
	let kind;
	/** @type {(typeof ReferenceType)[keyof typeof ReferenceType]} */
	let refKind = ReferenceType.shortcut;
	let refLabel = "";
	if (resource === null) {
		kind = image ? NodeType.ImageReference : NodeType.LinkReference;
		let from = labelStart + 1;
		let to = labelEnd;
		textEnd = afterLabel;
		if (afterLabel < end && text.charCodeAt(afterLabel) === CC_LEFT_SQUARE) {
			const close = findLinkLabelEnd(text, afterLabel, end);
			// Brackets that are no label leave a shortcut reference before them.
			if (close !== -1) {
				textEnd = close + 1;
				refKind = ReferenceType.collapsed;
				if (close > afterLabel + 1) {
					refKind = ReferenceType.full;
					from = afterLabel + 1;
					to = close;
				}
			}
		}
		if (S._definitions.size === 0) return -1;
		// Link text no definition's label could spell needs no lookup.
		if (
			refKind !== ReferenceType.full &&
			findLinkLabelEnd(text, labelStart, afterLabel) !== labelEnd
		) {
			return -1;
		}
		refLabel = text.slice(from, to);
		const identifier = normalizeLinkLabel(refLabel);
		if (identifier === "" || !S._definitions.has(identifier)) return -1;
	} else {
		kind = image ? NodeType.Image : NodeType.Link;
		textEnd = resource.end;
	}

	const known = image
		? false
		: knownNestedLink(text, sourceAt, labelStart, labelEnd);
	if (known === true) return -1;
	const nodeStart = src(i);
	const nodeEnd = src(textEnd);
	let node = 0;
	if (known === undefined) {
		node = probeLinkLabel(text, sourceAt, labelStart, labelEnd, table, ticks, {
			kind,
			start: nodeStart,
			end: nodeEnd,
			textStart: i > dataStart ? src(dataStart) : -1
		});
		if (node === -1) return -1;
	}
	const reused = node !== 0;
	if (reused) {
		if (i > dataStart) {
			const precedingText = node - 1;
			setText(precedingText, decodeMarkdownEntities(text.slice(dataStart, i)));
			appendChild(parent, precedingText);
		}
	} else {
		flushText(i);
		node = makeContainer(kind, nodeStart, nodeEnd);
	}
	if (!image) S._linkCount++;
	if (resource === null) {
		setText(node, refLabel);
		T._aux0[node] = refKind;
	} else {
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
	}
	if (!reused) {
		parseLinkLabel(
			text,
			sourceAt,
			labelStart,
			labelEnd,
			node,
			table,
			image,
			ticks
		);
	}
	sealChildren(node);
	appendChild(parent, node);
	return textEnd;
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
		defines: S._definitions.size === 0 ? undefined : isDefinedLabel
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
	let openBrackets = 0;
	const hasEmail =
		S._dialect === "gfm" &&
		!S._insideLink &&
		input.slice(start, end).includes("@");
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
			// The rest of the run is text, which nothing starting at a space reads.
			i = spaceEnd;
			continue;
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
				dataStart,
				flushText,
				null,
				table
			);
			if (linkEnd !== -1) {
				i = linkEnd;
				dataStart = i;
				continue;
			}
			if (cc === CC_LEFT_SQUARE) openBrackets++;
		}
		if (cc === CC_RIGHT_SQUARE && openBrackets > 0) openBrackets--;
		if (S._dialect === "gfm" && !S._insideLink) {
			const literal = readAutolinkLiteral(
				input,
				i,
				end,
				hasEmail,
				openBrackets > 0
			);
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
 * Measure a container's content from its own column: a leading tab there has a
 * different width than at the start of a line.
 * @param {Line} line a container's content line
 * @returns {Line} the line, its indent expanded when that width differs
 */
const containerContentLine = (line) => {
	if ((line.column || 0) % 4 === 0) return line;
	return expandLineIndent(line);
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
	return containerContentLine(sliceLine(expanded, content));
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
 * @param {Borrowed<Line[]>} pieces the content lines
 * @param {number} lastEnd end offset of the last piece's content
 * @returns {{ joined: string, sourceAt: Int32Array }} the joined text and map
 */
const joinParagraphPieces = (pieces, lastEnd) => {
	const lastIndex = pieces.length - 1;
	const last = pieces[lastIndex];
	const lastLength = last.text.length - (last.end - lastEnd);
	let length = lastLength + lastIndex;
	for (let p = 0; p < lastIndex; p++) length += pieces[p].text.length;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const sourceAt = new Int32Array(length + 1);
	let joined = "";
	let offset = 0;
	for (let p = 0; p <= lastIndex; p++) {
		const piece = pieces[p];
		const content =
			p === lastIndex ? piece.text.slice(0, lastLength) : piece.text;
		joined += content;
		for (let i = 0; i < content.length; i++) {
			sourceAt[offset++] = lineOffset(piece, i);
		}
		if (p < lastIndex) {
			joined += "\n";
			// The synthetic break maps to this line's end so an inline that
			// closes there does not extend into the next line.
			sourceAt[offset++] = piece.end;
		}
	}
	sourceAt[offset] = lastEnd;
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

/** @typedef {{ start: number, length: number }} BacktickRun */

/**
 * Index the paragraph's backtick runs once, for the paragraph and its labels.
 * @param {string} joined the soft-joined paragraph text
 * @returns {BacktickRun[]} the backtick runs
 */
const findBacktickRuns = (joined) => {
	/** @type {Mutable<BacktickRun[]>} */
	const runs = [];
	let start = joined.indexOf("`");
	while (start !== -1) {
		let end = start + 1;
		while (joined.charCodeAt(end) === CC_GRAVE_ACCENT) end++;
		runs.push({ start, length: end - start });
		start = joined.indexOf("`", end);
	}
	return runs;
};

/**
 * Parse inline text whose indexes are into `joined`, storing source ranges via `sourceAt`.
 * @param {string} joined the soft-joined paragraph text
 * @param {Borrowed<Int32Array>} sourceAt joined offset to source offset
 * @param {number} start joined start
 * @param {number} end joined end
 * @param {Node} parent the container receiving children
 * @param {boolean} table whether inline code is in a GFM table
 * @param {Borrowed<BacktickRun[]>=} ticks backtick runs in the joined paragraph, found here when absent
 * @returns {void}
 */
const parseInlineJoined = (
	joined,
	sourceAt,
	start,
	end,
	parent,
	table,
	ticks
) => {
	if (ticks === undefined) {
		parseJoinedRuns(
			joined,
			sourceAt,
			start,
			end,
			parent,
			table,
			findBacktickRuns(joined)
		);
	} else {
		parseJoinedRuns(joined, sourceAt, start, end, parent, table, ticks);
	}
};

/**
 * Parse inline text whose indexes are into `joined`, with the paragraph's backtick runs.
 * @param {string} joined the soft-joined paragraph text
 * @param {Borrowed<Int32Array>} sourceAt joined offset to source offset
 * @param {number} start joined start
 * @param {number} end joined end
 * @param {Node} parent the container receiving children
 * @param {boolean} table whether inline code is in a GFM table
 * @param {Borrowed<BacktickRun[]>} tickRuns backtick runs in the joined paragraph
 * @returns {void}
 */
const parseJoinedRuns = (
	joined,
	sourceAt,
	start,
	end,
	parent,
	table,
	tickRuns
) => {
	/** @type {Mutable<InlineSearch>} */
	const inlineSearch = {
		commentFrom: end,
		commentLimit: end,
		commentClose: -1,
		strikethrough: S._dialect === "gfm",
		defines: S._definitions.size === 0 ? undefined : isDefinedLabel
	};
	/**
	 * @param {number} open a link label's opening bracket
	 * @param {number} close its closing bracket
	 * @returns {boolean} whether the label holds a bracket link
	 */
	const containsLink = (open, close) =>
		linkLabelHasLink(joined, sourceAt, open, close, table, tickRuns);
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
 * @param {Borrowed<BacktickRun[]>} tickRuns backtick runs in the joined paragraph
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
	let openBrackets = 0;
	const hasEmail =
		S._dialect === "gfm" &&
		!S._insideLink &&
		joined.slice(start, end).includes("@");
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
			// The rest of the run is text, which nothing starting at a space reads.
			i = spaceEnd;
			continue;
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
				dataStart,
				flushText,
				sourceAt,
				table,
				tickRuns
			);
			if (linkEnd !== -1) {
				i = linkEnd;
				dataStart = i;
				continue;
			}
			if (cc === CC_LEFT_SQUARE) openBrackets++;
		}
		if (cc === CC_RIGHT_SQUARE && openBrackets > 0) openBrackets--;
		if (S._dialect === "gfm" && !S._insideLink) {
			const literal = readAutolinkLiteral(
				joined,
				i,
				end,
				hasEmail,
				openBrackets > 0
			);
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
 * @param {Borrowed<Line[]>} pieces the content lines
 * @param {Node} parent the container
 * @param {boolean=} table whether inline code is in a GFM table
 * @returns {void}
 */
const parseParagraphPieces = (pieces, parent, table = false) => {
	if (pieces.length === 0) return;
	const last = pieces[pieces.length - 1];
	let lastLength = last.text.length;
	while (lastLength > 0 && /[ \t]/.test(last.text.charAt(lastLength - 1))) {
		lastLength--;
	}
	const lastEnd = lineOffset(last, lastLength);
	const { joined, sourceAt } = joinParagraphPieces(pieces, lastEnd);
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
	const fenceIndent = indentWidth(line.text);
	let value = "";
	let ending = "";
	let j = index + 1;
	for (; j < end; j++) {
		const body = lines[j];
		if (isFenceClose(body.text, fence.marker, openLen)) break;
		if (j > index + 1) value += ending || "\n";
		value += literalLineText(input, dedentLine(input, body, fenceIndent));
		ending = input.slice(body.end, body.eol);
	}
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
	setText(node, value + ending);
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
		if (
			S._dialect === "gfm" &&
			j + 1 < end &&
			!lines[j + 1].lazy &&
			(next.lazy || setextDepth(next.text) === 0) &&
			opensTable(next.text, lines[j + 1].text)
		) {
			break;
		}
		underline = next.lazy ? 0 : setextDepth(next.text);
		if (underline !== 0) break;
		if (!next.lazy && interruptsParagraph(next.text)) break;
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
	const labelEnd = findFootnoteLabelEnd(line.text, indent, line.text.length);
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
	/** @type {Mutable<QuoteEmission[]>} */
	const states = [quoteEmission(false, 0)];
	let openParagraph =
		sub.length > 0 && leavesParagraphOpen(sub[0], states, S._dialect);
	let j = index + 1;
	while (j < end) {
		const next = lines[j];
		if (isBlankLine(next.text)) {
			openParagraph = false;
			isLiteralQuotedLine(next, states, S._dialect);
			let k = j + 1;
			while (k < end && isBlankLine(lines[k].text)) k++;
			if (k >= end) break;
			if (indentWidth(lines[k].text, lines[k].column) >= 4) {
				while (j < k) {
					sub.push(dedentLine(input, lines[j], 4));
					j++;
				}
				continue;
			}
			break;
		}
		if (indentWidth(next.text, next.column) >= 4) {
			/** @type {Mutable<Line>} */
			const body = dedentLine(input, next, 4);
			openParagraph = leavesParagraphOpen(body, states, S._dialect);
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
			sub.push({ ...sliceLine(next, lazyIndent), lazy: true });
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
 * Read the domain of a GFM autolink: `www.` needs a dot after it, and the last
 * two segments of any domain hold no underscore.
 * @param {string} text the text
 * @param {number} from where the domain starts
 * @param {number} end search end
 * @param {boolean} www whether the literal has no scheme
 * @returns {number} the domain's end, as its complement when it is not valid
 */
const readAutolinkDomain = (text, from, end, www) => {
	let i = from;
	let segments = 1;
	let underscoreBefore = false;
	let underscore = false;
	while (i < end) {
		const cc = text.charCodeAt(i);
		if (cc === CC_SPACE || (cc >= CC_TAB && cc <= CC_CR)) break;
		if (i > from && cc === CC_FULL_STOP) {
			segments++;
			underscoreBefore = underscore;
			underscore = false;
		} else if (i > from && cc === CC_LOW_LINE) {
			underscore = true;
		} else if (
			(i === from || cc !== CC_HYPHEN_MINUS) &&
			(cc < 128
				? isAsciiPunctuation(cc)
				: /^[\p{P}\s]/u.test(String.fromCodePoint(codePointAt(text, i, end))))
		) {
			break;
		}
		i++;
	}
	return i > from && !underscoreBefore && !underscore && (!www || segments > 1)
		? i
		: ~i;
};

/**
 * A GFM email autolink literal starting at `i`, or null.
 * @param {string} input source text
 * @param {number} i start offset
 * @param {number} end search end
 * @returns {{ end: number, url: string } | null} the literal
 */
const readEmailLiteral = (input, i, end) => {
	const prev = i > 0 ? input.charCodeAt(i - 1) : -1;
	if (
		isWordChar(prev) ||
		prev === CC_FULL_STOP ||
		prev === CC_HYPHEN_MINUS ||
		prev === CC_PLUS_SIGN ||
		(prev === CC_LOW_LINE && i > 1 && isWordChar(input.charCodeAt(i - 2)))
	) {
		return null;
	}
	const match =
		/^[a-zA-Z0-9._+-]+@[a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9][a-zA-Z0-9_-]*)+/.exec(
			input.slice(i, end)
		);
	return match === null || !/[a-zA-Z]$/.test(match[0])
		? null
		: { end: i + match[0].length, url: `mailto:${match[0]}` };
};

/**
 * A GFM HTTP(S) or `www.` autolink literal starting at `i`, or null.
 * @param {string} input source text
 * @param {number} i start offset
 * @param {number} end search end
 * @returns {{ end: number, url: string } | null} the literal
 */
const readUrlLiteral = (input, i, end) => {
	const initial = input.charCodeAt(i) | 32;
	const www = initial === 119;
	if (!www && initial !== 104) return null;
	const before = i > 0 ? input.charAt(i - 1) : "";
	if (www ? /[^\s*_~(]/.test(before) : /[a-z]/i.test(before)) return null;
	const start = input.slice(i, Math.min(i + 8, end));
	const scheme = www ? /^www\./i.exec(start) : /^https?:\/\//i.exec(start);
	if (scheme === null) return null;
	const from = www ? 0 : scheme[0].length;
	const domain = readAutolinkDomain(input, i + from, end, www);
	// Only trimming all the text after a wrong domain could still correct it.
	if (
		domain < 0 &&
		!/^(?:[?!.,:;*_~'")\]]|&[a-z]+;)*(?:[\s<]|$)/i.test(
			input.slice(~domain, end)
		)
	) {
		return null;
	}
	const link = /** @type {RegExpExecArray} */ (
		/^[^\s<]+/.exec(input.slice(i, end))
	);
	let url = link[0];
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
			last === CC_ASTERISK ||
			last === CC_LOW_LINE ||
			last === CC_TILDE ||
			last === CC_RIGHT_SQUARE ||
			last === 34 ||
			last === 39
		) {
			url = url.slice(0, -1);
			continue;
		}
		break;
	}
	// Trimming what follows `www.` leaves a bare `www`, which still links.
	const bare = www && url.length === 3 && link[0].length > 4;
	return bare || readAutolinkDomain(url, from, url.length, www) >= 0
		? { end: i + url.length, url: www ? `http://${url}` : url }
		: null;
};

/**
 * A GFM autolink literal starting at `i`, or null.
 * @param {string} input source text
 * @param {number} i start offset
 * @param {number} end search end
 * @param {boolean} hasEmail whether the enclosing inline range contains an at sign
 * @param {boolean} bracket whether a `[` before it is still open, which leaves a URL as text
 * @returns {{ end: number, url: string } | null} the literal
 */
const readAutolinkLiteral = (input, i, end, hasEmail, bracket) => {
	const literal = bracket ? null : readUrlLiteral(input, i, end);
	return literal === null && hasEmail
		? readEmailLiteral(input, i, end)
		: literal;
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
		if ((j === index || !next.lazy) && isBlockQuotePrefix(next.text)) {
			/** @type {Mutable<Line>} */
			const body = quoteContentLine(input, next);
			// Inside this quote, one quote fewer is left around an open block.
			const quotes = body.openLiteral;
			if (quotes !== undefined && quotes > 0) body.openLiteral = quotes - 1;
			openParagraph = leavesParagraphOpen(body, states, S._dialect);
			sub.push(body);
			j++;
			continue;
		}
		if (isBlankLine(next.text)) break;
		if (openParagraph && (next.lazy || isLazyQuoteContinuation(next.text))) {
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
	/** @type {Mutable<Line>} */
	const firstLine = containerContentLine(
		dedentLine(
			input,
			sliceLine(line, marker.markerEnd),
			marker.contentColumn - columnAt(line.text, marker.markerEnd)
		)
	);
	const firstContent = firstLine.text;
	/** @type {Mutable<QuoteEmission[]>} */
	const states = [quoteEmission(false, 0)];
	const tracked = firstLine.openParagraph !== undefined;
	let openParagraph = leavesParagraphOpen(firstLine, states, S._dialect);
	/** @type {Mutable<Line[]>} */
	const sub = [firstLine];
	let j = index + 1;
	while (j < end) {
		const next = lines[j];
		if (isBlankLine(next.text)) {
			if (sub.length === 1 && isBlankLine(firstContent)) break;
			openParagraph = false;
			// Blank lines belong to a fence or HTML block that waits for its end.
			if (sub[sub.length - 1].openLiteral === 0) {
				/** @type {Mutable<Line>} */
				const body = dedentLine(input, next, marker.contentColumn);
				body.openLiteral = 0;
				if (!tracked) isLiteralQuotedLine(next, states, S._dialect);
				sub.push(body);
				j++;
				continue;
			}
			if (!tracked) isLiteralQuotedLine(next, states, S._dialect);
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
			if (indentWidth(lines[k].text, lines[k].column) >= marker.contentColumn) {
				while (j < k) {
					sub.push(dedentLine(input, lines[j], marker.contentColumn));
					j++;
				}
				continue;
			}
			break;
		}
		const nextMarker = next.lazy ? null : readListMarker(next.text);
		if (
			nextMarker !== null &&
			nextMarker.ordered === marker.ordered &&
			nextMarker.marker === marker.marker &&
			nextMarker.markerIndent === marker.markerIndent
		) {
			break;
		}
		if (
			next.lazy ||
			indentWidth(next.text, next.column) < marker.contentColumn
		) {
			if (
				openParagraph &&
				(next.lazy ||
					(isLazyListContinuation(next.text) &&
						!(S._dialect === "gfm" && isFootnoteDefinitionLine(next.text))))
			) {
				sub.push({ ...next, lazy: true });
				j++;
				continue;
			}
			break;
		}
		/** @type {Mutable<Line>} */
		const body = containerContentLine(
			dedentLine(input, next, marker.contentColumn)
		);
		openParagraph = leavesParagraphOpen(body, states, S._dialect);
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
			if (k >= end || indentWidth(lines[k].text, lines[k].column) < 4) break;
			// WHY: one lookahead owns the whole blank run; keep each blank's
			// content after the four-column indent (CommonMark excess spaces).
			for (let b = j; b < k; b++) {
				const blank = dedentLine(input, lines[b], 4);
				value += literalLineText(input, blank);
				const ending = input.slice(lines[b].end, lines[b].eol);
				value += ending.length > 0 ? ending : "\n";
			}
			j = k;
			continue;
		}
		if (indentWidth(line.text, line.column) < 4) break;
		const content = dedentLine(input, line, 4);
		value += literalLineText(input, content);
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

/** @typedef {{ source: string, lines: Line[] }} FlowLines */

/**
 * Lend a nested flow's source and lines to the tokenizer state its callbacks read.
 * @param {string} input source text
 * @param {Borrowed<Line[]>} lines the flow's lines
 * @returns {CompiledAs<FlowLines | undefined, undefined>} the outer source and lines; compiled code lends none
 */
const lendFlowLines = (input, lines) => {
	const outer = { source: S._source, lines: S._lines };
	S._source = input;
	// Node.js keeps the lines only while the flow runs, then hands them back.
	S._lines = /** @type {Line[]} */ (lines);
	return outer;
};

/**
 * Give the tokenizer state back the source and lines `lendFlowLines` lent over.
 * @param {FlowLines | undefined} outer what `lendFlowLines` handed back
 * @returns {CompiledAs<void, undefined>} nothing; compiled code lent none
 */
const returnFlowLines = (outer) => {
	if (outer === undefined) return;
	S._source = outer.source;
	S._lines = outer.lines;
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
	const outerLineIndex = S._lineIndex;
	const outer = lendFlowLines(input, lines);
	S._lineIndex = index;
	try {
		// A definition is paragraph content: the line after it continues that
		// paragraph unless it interrupts one, so it opens no list, indented code or
		// HTML block that only starts outside a paragraph.
		let afterDefinition = false;
		while (S._lineIndex < end) {
			const line = lines[S._lineIndex];
			const continues = afterDefinition && !interruptsParagraph(line.text);
			afterDefinition = false;
			if (isBlankLine(line.text)) {
				S._lineIndex++;
				continue;
			}
			const fence = readFenceOpen(line.text);
			if (fence !== null) {
				S._lineIndex = parseFence(
					input,
					lines,
					S._lineIndex,
					end,
					parent,
					fence
				);
				continue;
			}
			if (!continues && isHtmlBlockStart(line.text)) {
				const terminator = readHtmlBlockTerminator(line.text);
				let j = S._lineIndex;
				let value = "";
				while (j < end) {
					const body = lines[j];
					if (terminator === "" && isBlankLine(body.text)) break;
					value +=
						literalLineText(input, body) + input.slice(body.end, body.eol);
					j++;
					if (endsHtmlBlock(terminator, body.text)) break;
				}
				const blockEnd = lines[j - 1].eol;
				const node = makeLeaf(NodeType.Html, line.start, blockEnd);
				setText(node, value);
				appendChild(parent, node);
				S._lineIndex = j;
				continue;
			}
			if (isThematicBreak(line.text)) {
				appendChild(
					parent,
					makeLeaf(NodeType.ThematicBreak, line.start, line.eol)
				);
				S._lineIndex++;
				continue;
			}
			const depth = atxHeadingDepth(line.text);
			if (depth !== 0) {
				S._lineIndex = parseAtx(input, lines, S._lineIndex, parent, depth);
				continue;
			}
			if (isBlockQuotePrefix(line.text)) {
				S._lineIndex = parseQuote(input, lines, S._lineIndex, end, parent);
				continue;
			}
			const list = continues ? null : readListMarker(line.text);
			if (list !== null) {
				S._lineIndex = parseList(input, lines, S._lineIndex, end, parent, list);
				continue;
			}
			if (!continues && indentWidth(line.text, line.column) >= 4) {
				S._lineIndex = parseIndentedCode(
					input,
					lines,
					S._lineIndex,
					end,
					parent
				);
				continue;
			}
			if (S._dialect === "gfm") {
				if (isFootnoteDefinitionLine(line.text)) {
					S._lineIndex = parseFootnoteDefinition(
						input,
						lines,
						S._lineIndex,
						end,
						parent
					);
					continue;
				}
				const afterTable = parseTable(input, lines, S._lineIndex, end, parent);
				if (afterTable !== S._lineIndex) {
					S._lineIndex = afterTable;
					continue;
				}
			}
			const definition = readLinkDefinition(
				input,
				lines,
				S._lineIndex,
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
				S._lineIndex = definition.nextLine;
				afterDefinition = true;
				continue;
			}
			S._lineIndex = parseParagraph(input, lines, S._lineIndex, end, parent);
		}
		return S._lineIndex;
	} finally {
		returnFlowLines(outer);
		S._lineIndex = outerLineIndex;
	}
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
			parseParagraphPieces(item.pieces, item.parent, item.table === true);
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
	if (lines[index + 1].lazy) return index;
	const align = readTableAlignRow(lines[index + 1].text);
	if (align === null) return index;
	const headerCells = splitTableRow(lines[index].text);
	if (headerCells === null || headerCells.length !== align.length) return index;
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
		if (isBlankLine(line.text) || interruptsParagraph(line.text, false)) break;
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
	const lines = S._lines;
	const root = makeContainer(NodeType.Root, pos, input.length);
	let startLine = 0;
	const front = readFrontmatterBlock(input, lines, contentStart(input, pos));
	if (front !== null) {
		appendChild(root, front.node);
		startLine = front.nextLine;
	}
	S._lineIndex = parseFlow(input, lines, startLine, lines.length, root);
	flushDeferredInlines();
	sealChildren(root);
	S._root = root;
	return root;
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

// The Markdown grammar in syntax-core.js drives these parse steps.
const SHRINK_CAPACITY = 65536;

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
		const root = buildTree(S._input, pos);
		S._parsedHeld = true;
		return root;
	} finally {
		S._deferredInlines = [];
		S._release();
		S._directParseDepth--;
	}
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
				buildTree(S._input, 0);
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
 * @experimental exposed as `webpack.markdown.syntax.parser.openRun`; unstable API
 */
const openRun = (input, visits, writer, options, path) => {
	if (S._directParseDepth !== 0) refuseDuringRun("processAsync");
	if (S._grammarDepth === 0) returnLent();
	const parked = { parser: new SyntaxParser(), columns: new SyntaxTree() };
	let outerPath = path;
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

/**
 * @type {import("../util/SourceProcessor").VisitedTree}
 * @experimental exposed as `webpack.markdown.syntax.parser.visitedTree`; unstable API
 */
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
module.exports.Tokenizer = Tokenizer;
module.exports.checkedOf = checkedOf;
module.exports.grammar = grammar;
module.exports.openRun = openRun;
module.exports.parseMarkdown = parseMarkdown;
module.exports.readParsedTree = readParsedTree;
module.exports.referenceTypeOf = referenceTypeOf;
module.exports.takeParsedTree = takeParsedTree;
module.exports.tokenize = tokenize;
module.exports.visitedTree = visitedTree;
