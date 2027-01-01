/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { MarkdownDialect } from "./syntax-core.js" */

// Micromark-shaped token kinds for the CommonMark subset this scaffold reads.
// Names follow micromark's TokenTypeMap; numbers are local to this tokenizer.
/**
 * @type {{
 * lineEnding: 1,
 * lineEndingBlank: 2,
 * atxHeading: 3,
 * atxHeadingSequence: 4,
 * atxHeadingText: 5,
 * thematicBreak: 6,
 * codeFenced: 7,
 * codeFencedFence: 8,
 * codeFencedFenceSequence: 9,
 * codeFencedFenceInfo: 10,
 * codeFencedValue: 11,
 * blockQuote: 12,
 * blockQuotePrefix: 13,
 * listOrdered: 14,
 * listUnordered: 15,
 * listItem: 16,
 * listItemPrefix: 17,
 * listItemMarker: 18,
 * listItemValue: 19,
 * paragraph: 20,
 * chunkText: 21,
 * data: 22,
 * characterEscape: 23,
 * codeText: 24,
 * codeTextSequence: 25,
 * codeTextData: 26,
 * emphasis: 27,
 * strong: 28,
 * attentionSequence: 29,
 * link: 30,
 * labelImage: 31,
 * labelLink: 32,
 * labelMarker: 33,
 * labelText: 34,
 * resource: 35,
 * resourceDestination: 36,
 * resourceTitle: 37,
 * hardBreakEscape: 38,
 * hardBreakTrailing: 39,
 * setextHeading: 40,
 * setextHeadingLine: 41,
 * htmlFlow: 42,
 * htmlText: 43,
 * codeIndented: 44,
 * autolink: 45,
 * autolinkProtocol: 46,
 * autolinkEmail: 47,
 * }}
 */
const TokenType = {
	lineEnding: 1,
	lineEndingBlank: 2,
	atxHeading: 3,
	atxHeadingSequence: 4,
	atxHeadingText: 5,
	thematicBreak: 6,
	codeFenced: 7,
	codeFencedFence: 8,
	codeFencedFenceSequence: 9,
	codeFencedFenceInfo: 10,
	codeFencedValue: 11,
	blockQuote: 12,
	blockQuotePrefix: 13,
	listOrdered: 14,
	listUnordered: 15,
	listItem: 16,
	listItemPrefix: 17,
	listItemMarker: 18,
	listItemValue: 19,
	paragraph: 20,
	chunkText: 21,
	data: 22,
	characterEscape: 23,
	codeText: 24,
	codeTextSequence: 25,
	codeTextData: 26,
	emphasis: 27,
	strong: 28,
	attentionSequence: 29,
	link: 30,
	labelImage: 31,
	labelLink: 32,
	labelMarker: 33,
	labelText: 34,
	resource: 35,
	resourceDestination: 36,
	resourceTitle: 37,
	hardBreakEscape: 38,
	hardBreakTrailing: 39,
	setextHeading: 40,
	setextHeadingLine: 41,
	htmlFlow: 42,
	htmlText: 43,
	codeIndented: 44,
	autolink: 45,
	autolinkProtocol: 46,
	autolinkEmail: 47
};

/** @type {Map<i32, string>} */
const TOKEN_NAME = new Map();
for (const name of Object.keys(TokenType)) {
	TOKEN_NAME.set(
		TokenType[/** @type {keyof typeof TokenType} */ (name)],
		name.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()
	);
}

const CC_TAB = 9;
const CC_LF = 10;
const CC_CR = 13;
const CC_SPACE = 32;
const CC_NUMBER_SIGN = 35;
const CC_LEFT_PARENTHESIS = 40;
const CC_RIGHT_PARENTHESIS = 41;
const CC_ASTERISK = 42;
const CC_PLUS_SIGN = 43;
const CC_HYPHEN_MINUS = 45;
const CC_FULL_STOP = 46;
const CC_DIGIT_0 = 48;
const CC_DIGIT_9 = 57;
const CC_LESS_THAN = 60;
const CC_GREATER_THAN = 62;
const CC_LEFT_SQUARE = 91;
const CC_REVERSE_SOLIDUS = 92;
const CC_RIGHT_SQUARE = 93;
const CC_LOW_LINE = 95;
const CC_GRAVE_ACCENT = 96;
const CC_TILDE = 126;

/**
 * One line of the input, with where it starts and where its ending starts.
 * @typedef {{ start: usize, end: usize, eol: usize, text: string, lazy?: boolean, column?: i32, splitTab?: boolean, openParagraph?: boolean, openLiteral?: i32, sourceAt?: ReadonlyArray<usize> }} Line
 */

/**
 * @param {Borrowed<Line>} line a logical source line
 * @param {usize} index logical offset
 * @returns {usize} original source offset
 */
const lineOffset = (line, index) =>
	line.sourceAt === undefined ? line.start + index : line.sourceAt[index];

/**
 * @param {Borrowed<Line>} line a logical source line
 * @param {usize} start content start
 * @param {usize=} end content end, the line's end where left out
 * @returns {Line} the source-mapped slice
 */
const sliceLine = (line, start, end) => {
	const stop = end === undefined ? line.text.length : end;
	return {
		start: lineOffset(line, start),
		end: lineOffset(line, stop),
		eol: line.eol,
		text: line.text.slice(start, stop),
		lazy: line.lazy,
		column: columnAt(line.text, start, line.column || 0),
		splitTab:
			start === 0
				? line.splitTab
				: line.sourceAt !== undefined &&
					line.sourceAt[start] === line.sourceAt[start - 1],
		openParagraph: line.openParagraph,
		openLiteral: line.openLiteral,
		sourceAt:
			line.sourceAt === undefined
				? undefined
				: line.sourceAt.slice(start, stop + 1)
	};
};

/**
 * `unchangedLine` as compiled code runs it, named by its `CompiledAs` type alone.
 * @param {Borrowed<Line>} line a logical source line
 * @returns {Line} a copy of it, its source offsets copied too
 */
// eslint-disable-next-line no-unused-vars
const copyLine = (line) => ({
	start: line.start,
	end: line.end,
	eol: line.eol,
	text: line.text,
	lazy: line.lazy,
	column: line.column,
	splitTab: line.splitTab,
	openParagraph: line.openParagraph,
	openLiteral: line.openLiteral,
	sourceAt: line.sourceAt === undefined ? undefined : [...line.sourceAt]
});

/**
 * @param {Borrowed<Line>} line a logical source line
 * @returns {CompiledAs<Line, typeof copyLine>} the line itself; compiled code, where each line has one owner, a copy
 */
const unchangedLine = (line) => {
	/** @type {Line} */
	const unchangedSource = line;
	return unchangedSource;
};

/**
 * Expand structural tabs while retaining their original source positions.
 * @param {Borrowed<Line>} line a logical source line
 * @param {usize=} from start of structural whitespace, the line's start where left out
 * @param {usize=} end end of structural whitespace, the line's end where left out
 * @returns {Line} the expanded line
 */
const expandLineIndent = (line, from, end) => {
	const begin = from === undefined ? 0 : from;
	const stop = end === undefined ? line.text.length : end;
	let paddingEnd = begin;
	let hasTab = false;
	while (paddingEnd < stop) {
		const cc = line.text.charCodeAt(paddingEnd);
		if (cc === CC_TAB) hasTab = true;
		else if (cc !== CC_SPACE) break;
		paddingEnd++;
	}
	if (!hasTab) return unchangedLine(line);
	let text = line.text.slice(0, begin);
	/** @type {Mutable<usize[]>} */
	const sourceAt = [];
	for (let i = 0; i < begin; i++) sourceAt.push(lineOffset(line, i));
	let column = columnAt(line.text, begin, line.column || 0);
	let i = begin;
	for (; i < stop; i++) {
		const char = line.text.charAt(i);
		if (char !== " " && char !== "\t") break;
		const width = char === "\t" ? 4 - (column % 4) : 1;
		text += " ".repeat(width);
		for (let j = 0; j < width; j++) sourceAt.push(lineOffset(line, i));
		column += width;
	}
	for (let j = i; j <= line.text.length; j++) {
		sourceAt.push(lineOffset(line, j));
	}
	return { ...line, text: text + line.text.slice(i), sourceAt };
};

/**
 * The literal spelling of a line whose structural tabs were expanded: a tab the
 * container split stays spaces and every later one is a tab again.
 * @param {string} input source text
 * @param {Borrowed<Line>} line a logical source line
 * @returns {string} the line's text for code and HTML
 */
const literalLineText = (input, line) => {
	const { sourceAt, text } = line;
	if (sourceAt === undefined || text.charCodeAt(0) !== CC_SPACE) return text;
	let out = "";
	let i = 0;
	while (i < text.length && text.charCodeAt(i) === CC_SPACE) {
		const from = i;
		const at = sourceAt[i];
		while (i < text.length && sourceAt[i] === at) i++;
		out +=
			input.charCodeAt(at) === CC_TAB && !(from === 0 && line.splitTab)
				? "\t"
				: " ".repeat(i - from);
	}
	return out + text.slice(i);
};

/**
 * Callbacks the public tokenizer fires, micromark enter/exit style.
 * @typedef {object} MarkdownTokenCallbacks
 * @property {((input: string, type: i32, start: usize, end: usize) => void)=} enter open a token spanning `[start, end)`
 * @property {((input: string, type: i32, start: usize, end: usize) => void)=} exit close a token spanning `[start, end)`
 * @property {((input: string, code: string, start: usize, end: usize, severity: "error" | "warning") => void)=} parseError a recoverable parse problem
 */

/**
 * @param {string} input source text
 * @param {usize} from where to start
 * @returns {Line[]} the lines from `from` to the end
 */
const splitLines = (input, from = 0) => {
	/** @type {Mutable<Line[]>} */
	const lines = [];
	let start = from;
	for (let i = from; i < input.length; i++) {
		const cc = input.charCodeAt(i);
		if (cc === CC_LF || cc === CC_CR) {
			const eol = i;
			if (cc === CC_CR && input.charCodeAt(i + 1) === CC_LF) i++;
			lines.push({
				start,
				end: eol,
				eol: i + 1,
				text: input.slice(start, eol)
			});
			start = i + 1;
		}
	}
	if (start < input.length) {
		lines.push({
			start,
			end: input.length,
			eol: input.length,
			text: input.slice(start)
		});
	}
	return lines;
};

/**
 * @param {string} input source text
 * @param {usize} pos where reading starts
 * @returns {usize} where content starts, after a byte order mark
 */
const contentStart = (input, pos) =>
	pos === 0 && input.charCodeAt(0) === 0xfeff ? 1 : pos;

/**
 * A CommonMark autolink starting at `from`, or null.
 * @param {string} input source text
 * @param {usize} from index of `<`
 * @param {usize} end where the search stops
 * @returns {{ end: usize, urlStart: usize, urlEnd: usize, email: boolean } | null} the autolink
 */
const readAutolink = (input, from, end) => {
	if (input.charCodeAt(from) !== CC_LESS_THAN) return null;
	let close = from + 1;
	while (close < end && input.charCodeAt(close) !== CC_GREATER_THAN) {
		const cc = input.charCodeAt(close);
		if (cc <= 32 || cc === CC_LESS_THAN) return null;
		close++;
	}
	if (close >= end || close === from + 1) return null;
	const urlStart = from + 1;
	const urlEnd = close;
	const dest = input.slice(urlStart, urlEnd);
	let colon = -1;
	for (let i = 0; i < dest.length; i++) {
		if (dest.charCodeAt(i) === 58) {
			colon = i;
			break;
		}
	}
	if (colon >= 2 && colon <= 32) {
		const first = dest.charCodeAt(0);
		if ((first >= 65 && first <= 90) || (first >= 97 && first <= 122)) {
			let ok = true;
			for (let i = 1; i < colon; i++) {
				const cc = dest.charCodeAt(i);
				if (!(
					(cc >= 65 && cc <= 90) ||
					(cc >= 97 && cc <= 122) ||
					(cc >= 48 && cc <= 57) ||
					cc === 43 ||
					cc === 45 ||
					cc === 46
				)) {
					ok = false;
					break;
				}
			}
			if (ok) {
				return { end: close + 1, urlStart, urlEnd, email: false };
			}
		}
	}
	const at = dest.indexOf("@");
	if (
		at > 0 &&
		/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(
			dest
		)
	) {
		return { end: close + 1, urlStart, urlEnd, email: true };
	}
	return null;
};

/**
 * @param {string} text a line without its ending
 * @param {i32=} column the source column it starts at, which its tabs count from; 0 where left out
 * @returns {i32} how many columns the spaces and tabs at its start take
 */
const indentWidth = (text, column) => {
	const from = column === undefined ? 0 : column;
	let width = 0;
	for (let i = 0; i < text.length; i++) {
		const cc = text.charCodeAt(i);
		if (cc === CC_SPACE) width++;
		else if (cc === CC_TAB) width += 4 - ((from + width) % 4);
		else break;
	}
	return width;
};

/**
 * @param {string} text a line without its ending
 * @returns {usize} where content after leading spaces and tabs starts
 */
const indentEnd = (text) => {
	let i = 0;
	while (i < text.length) {
		const cc = text.charCodeAt(i);
		if (cc !== CC_SPACE && cc !== CC_TAB) break;
		i++;
	}
	return i;
};

/**
 * @param {string} text a line without its ending
 * @returns {{ marker: string, sequenceEnd: usize, info: string } | null} a fence open, or null
 */
const readFenceOpen = (text) => {
	const indent = indentEnd(text);
	if (indentWidth(text) > 3) return null;
	const marker = text.charCodeAt(indent);
	if (marker !== CC_GRAVE_ACCENT && marker !== CC_TILDE) return null;
	let n = 0;
	let i = indent;
	while (i < text.length && text.charCodeAt(i) === marker) {
		n++;
		i++;
	}
	if (n < 3) return null;
	if (marker === CC_GRAVE_ACCENT && text.includes("`", i)) return null;
	return {
		marker: String.fromCharCode(marker),
		sequenceEnd: i,
		info: text.slice(i).trim()
	};
};

/**
 * @param {string} text a line without its ending
 * @param {string} marker the opening fence marker
 * @param {usize} minLength the opening run length
 * @returns {boolean} whether this line closes that fence
 */
const isFenceClose = (text, marker, minLength) => {
	const indent = indentEnd(text);
	if (indentWidth(text) > 3) return false;
	const cc = marker.charCodeAt(0);
	let n = 0;
	let i = indent;
	while (i < text.length && text.charCodeAt(i) === cc) {
		n++;
		i++;
	}
	if (n < minLength) return false;
	while (i < text.length) {
		const c = text.charCodeAt(i);
		if (c !== CC_SPACE && c !== CC_TAB) return false;
		i++;
	}
	return true;
};

/**
 * @param {string} text a line without its ending
 * @returns {i32} ATX heading depth 1-6, or 0
 */
const atxHeadingDepth = (text) => {
	const indent = indentEnd(text);
	if (indentWidth(text) > 3) return 0;
	let depth = 0;
	let i = indent;
	while (
		i < text.length &&
		text.charCodeAt(i) === CC_NUMBER_SIGN &&
		depth < 7
	) {
		depth++;
		i++;
	}
	if (depth === 0 || depth > 6) return 0;
	if (i < text.length) {
		const cc = text.charCodeAt(i);
		if (cc !== CC_SPACE && cc !== CC_TAB) return 0;
	}
	return depth;
};

/**
 * @param {string} text a line without its ending
 * @returns {boolean} whether the line is a thematic break
 */
const isThematicBreak = (text) => {
	const indent = indentEnd(text);
	if (indentWidth(text) > 3) return false;
	const marker = text.charCodeAt(indent);
	if (
		marker !== CC_ASTERISK &&
		marker !== CC_HYPHEN_MINUS &&
		marker !== CC_LOW_LINE
	) {
		return false;
	}
	let count = 0;
	for (let i = indent; i < text.length; i++) {
		const cc = text.charCodeAt(i);
		if (cc === CC_SPACE || cc === CC_TAB) continue;
		if (cc !== marker) return false;
		count++;
	}
	return count >= 3;
};

/**
 * A list item's marker: where it sits, and where its content starts.
 * @typedef {{ ordered: boolean, markerEnd: usize, value: i32, marker: string, contentIndex: usize, markerIndent: i32, contentColumn: i32 }} ListMarker
 */

/**
 * @param {string} text a line without its ending
 * @returns {ListMarker | null} a list marker, or null
 */
const readListMarker = (text) => {
	const indent = indentEnd(text);
	if (indentWidth(text) > 3) return null;
	const cc = text.charCodeAt(indent);
	if (cc === CC_ASTERISK || cc === CC_HYPHEN_MINUS || cc === CC_PLUS_SIGN) {
		const after = text.charCodeAt(indent + 1);
		if (after !== CC_SPACE && after !== CC_TAB && indent + 1 !== text.length) {
			return null;
		}
		const markerEnd = indent + 1;
		const contentIndex = listContentIndex(text, markerEnd);
		return {
			ordered: false,
			markerEnd,
			value: 1,
			marker: String.fromCharCode(cc),
			contentIndex,
			markerIndent: indentWidth(text),
			contentColumn: listContentColumn(text, markerEnd)
		};
	}
	if (cc < CC_DIGIT_0 || cc > CC_DIGIT_9) return null;
	let i = indent;
	let value = 0;
	while (i < text.length) {
		const d = text.charCodeAt(i);
		if (d < CC_DIGIT_0 || d > CC_DIGIT_9) break;
		value = value * 10 + (d - CC_DIGIT_0);
		i++;
		if (i - indent > 9) return null;
	}
	if (i === indent) return null;
	const mark = text.charCodeAt(i);
	if (mark !== CC_FULL_STOP && mark !== CC_RIGHT_PARENTHESIS) return null;
	const after = text.charCodeAt(i + 1);
	if (after !== CC_SPACE && after !== CC_TAB && i + 1 !== text.length) {
		return null;
	}
	const markerEnd = i + 1;
	const contentIndex = listContentIndex(text, markerEnd);
	return {
		ordered: true,
		markerEnd,
		value,
		marker: String.fromCharCode(mark),
		contentIndex,
		markerIndent: indentWidth(text),
		contentColumn: listContentColumn(text, markerEnd)
	};
};

/**
 * @param {string} text a line without its ending
 * @returns {boolean} whether the line opens a block quote
 */
const isBlockQuotePrefix = (text) => {
	const indent = indentEnd(text);
	if (indentWidth(text) > 3) return false;
	return text.charCodeAt(indent) === CC_GREATER_THAN;
};

/**
 * @param {string} text a line without its ending
 * @returns {boolean} whether the line is blank
 */
const isBlankLine = (text) => {
	for (let i = 0; i < text.length; i++) {
		const cc = text.charCodeAt(i);
		if (cc !== CC_SPACE && cc !== CC_TAB) return false;
	}
	return true;
};

/**
 * Column of `index` in `text`, tabs advancing to the next multiple of four.
 * @param {string} text a line without its ending
 * @param {usize} index an offset in `text`
 * @param {i32=} initial original starting column
 * @returns {i32} the column
 */
const columnAt = (text, index, initial = 0) => {
	let column = initial;
	const stop = index < text.length ? index : text.length;
	for (let i = 0; i < stop; i++) {
		const cc = text.charCodeAt(i);
		if (cc === CC_TAB) column += 4 - (column % 4);
		else column++;
	}
	return column;
};

/**
 * @param {string} text a list line
 * @param {usize} markerEnd marker end
 * @returns {i32} content column after CommonMark padding
 */
const listContentColumn = (text, markerEnd) => {
	let i = markerEnd;
	while (i < text.length && /[ \t]/.test(text.charAt(i))) i++;
	const column = columnAt(text, markerEnd);
	const padding = columnAt(text, i) - column;
	return (
		column + (i === text.length || padding === 0 || padding > 4 ? 1 : padding)
	);
};

/**
 * Where a list item's content starts after its marker, CommonMark padding rules.
 * @param {string} text a line without its ending
 * @param {usize} markerEnd index just after the marker
 * @returns {usize} the content index in `text`
 */
const listContentIndex = (text, markerEnd) => {
	let i = markerEnd;
	let columns = 0;
	const startColumn = columnAt(text, markerEnd);
	while (i < text.length) {
		const cc = text.charCodeAt(i);
		if (cc === CC_SPACE) columns++;
		else if (cc === CC_TAB) columns += 4 - ((startColumn + columns) % 4);
		else break;
		i++;
		if (columns > 4) return markerEnd + 1;
	}
	if (columns === 0) return markerEnd;
	return i;
};

/**
 * @param {string} text a line without its ending
 * @returns {i32} setext depth 1 or 2, or 0 when the line is not an underline
 */
const setextDepth = (text) => {
	const indent = indentEnd(text);
	if (indentWidth(text) > 3 || indent >= text.length) return 0;
	const marker = text.charCodeAt(indent);
	if (marker !== 61 && marker !== CC_HYPHEN_MINUS) return 0;
	let i = indent;
	while (i < text.length && text.charCodeAt(i) === marker) i++;
	while (i < text.length) {
		const cc = text.charCodeAt(i);
		if (cc !== CC_SPACE && cc !== CC_TAB) return 0;
		i++;
	}
	return marker === 61 ? 1 : 2;
};

/**
 * @param {string} text a complete opening or closing tag
 * @returns {boolean} whether CommonMark accepts its name and attributes
 */
const isHtmlTag = (text) =>
	/^<(?:\/[a-z][a-z0-9-]*[ \t\r\n]*|[a-z][a-z0-9-]*(?:[ \t\r\n]+[a-z_:][a-z0-9_.:-]*(?:[ \t\r\n]*=[ \t\r\n]*(?:[^ \t\r\n"'=<>`]+|'[^']*'|"[^"]*"))?)*[ \t\r\n]*\/?)>$/i.test(
		text
	);

/**
 * Distinguish block tags from complete generic tags that cannot interrupt paragraphs.
 * @param {string} text a line without its ending
 * @param {boolean=} interrupt whether a paragraph is already open
 * @returns {boolean} whether the line opens raw HTML
 */
const isHtmlBlockStart = (text, interrupt = false) => {
	const indent = indentEnd(text);
	if (text.charCodeAt(indent) !== CC_LESS_THAN || indentWidth(text) > 3) {
		return false;
	}
	if (
		text.startsWith("<!--", indent) ||
		text.startsWith("<?", indent) ||
		text.startsWith("<![CDATA[", indent) ||
		/^<![a-z]/i.test(text.slice(indent))
	) {
		return true;
	}
	const tag = text.slice(indent);
	if (
		/^<(?:script|pre|style|textarea)(?:[ \t>]|$)/i.test(tag) ||
		/^<\/?(?:address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul)(?:[ \t]|\/?>|$)/i.test(
			tag
		)
	) {
		return true;
	}
	return !interrupt && isHtmlTag(tag.replace(/[ \t]+$/, ""));
};

// The terminator of a raw text block: any of its four end tags, in any case.
const RAW_HTML_END = "</>";

/**
 * Read the terminator of an accepted HTML block opening.
 * @param {string} text the opening line without its ending
 * @returns {string} an explicit ending, `RAW_HTML_END` for a raw text block, or `""` for a blank line
 */
const readHtmlBlockTerminator = (text) => {
	const opening = text.slice(indentEnd(text));
	const rawTag = /^<(script|pre|style|textarea)(?:[ \t>]|$)/i.exec(opening);
	return rawTag !== null
		? RAW_HTML_END
		: opening.startsWith("<!--")
			? "-->"
			: opening.startsWith("<?")
				? "?>"
				: opening.startsWith("<![CDATA[")
					? "]]>"
					: /^<![a-z]/i.test(opening)
						? ">"
						: "";
};

/**
 * @param {string} terminator what `readHtmlBlockTerminator` read
 * @param {string} text a line without its ending
 * @returns {boolean} whether the line ends the HTML block; a blank line's block, never
 */
const endsHtmlBlock = (terminator, text) =>
	terminator === RAW_HTML_END
		? /<\/(?:script|pre|style|textarea)>/i.test(text)
		: terminator !== "" && text.includes(terminator);

/**
 * An inline link or image destination's spans, through its closing `)`.
 * @typedef {{ end: usize, urlStart: usize, urlEnd: usize, titleStart: isize, titleEnd: isize }} LinkResource
 */

/** @type {string | null} input the resource cache was built for */
let resourceCacheInput = null;
/** @type {Map<number, LinkResource | null>} */
let resourceCache = new Map();
/** @type {Int32Array | null} next `)` index from each offset, or -1 */
let nextCloseParen = null;
/** @type {Int32Array | null} next `>` index from each offset, or -1 */
let nextGreaterThan = null;

/**
 * Build next-`)` / next-`>` tables once per input so failed link scans stay linear.
 * @param {string} input source text
 * @returns {void}
 */
const ensureResourceIndexes = (input) => {
	if (resourceCacheInput === input && nextCloseParen !== null) return;
	resourceCacheInput = input;
	resourceCache = new Map();
	const n = input.length;
	nextCloseParen = new Int32Array(n + 1);
	nextGreaterThan = new Int32Array(n + 1);
	nextCloseParen[n] = -1;
	nextGreaterThan[n] = -1;
	let nextParen = -1;
	let nextGt = -1;
	for (let i = n - 1; i >= 0; i--) {
		const cc = input.charCodeAt(i);
		if (cc === CC_RIGHT_PARENTHESIS) nextParen = i;
		if (cc === CC_GREATER_THAN) nextGt = i;
		nextCloseParen[i] = nextParen;
		nextGreaterThan[i] = nextGt;
	}
};

/**
 * An inline link or image destination, from the `(` through the closing `)`.
 * Results are cached per `(input, open, end)` so consecutive failed `[x](...`
 * candidates do not each rescan the same suffix. Next-`)` / next-`>` indexes
 * make a miss without a closer O(1) after one O(n) preprocess.
 * @param {string} input source text
 * @param {usize} open index of `(`
 * @param {usize} end where the search stops
 * @returns {CompiledAs<LinkResource | null, typeof readResourceUncached>} the resource, or null; compiled code reads it uncached
 */
const readResource = (input, open, end) => {
	ensureResourceIndexes(input);
	const cacheKey = open * 0x100000000 + end;
	if (resourceCache.has(cacheKey)) {
		return /** @type {LinkResource | null} */ (resourceCache.get(cacheKey));
	}
	const closeAt = /** @type {Int32Array} */ (nextCloseParen)[open + 1];
	if (closeAt === -1 || closeAt >= end) {
		resourceCache.set(cacheKey, null);
		return null;
	}
	const result = readResourceUncached(input, open, end);
	resourceCache.set(cacheKey, result);
	return result;
};

// The last `)` looked for: in `closerInput`, none stands between the two offsets.
let closerInput = "";
/** @type {usize} */
let closerFrom = 0;
/** @type {isize} */
let closerAt = 0;

/**
 * Remembers the last one found, so that failed links in a row stay linear in
 * compiled code, which has no index.
 * @param {string} input source text
 * @param {usize} from where to look from
 * @returns {isize} the next `)`, or -1
 */
const nextCloserOf = (input, from) => {
	if (
		from < closerFrom ||
		(closerAt !== -1 && from > closerAt) ||
		closerInput !== input
	) {
		closerInput = input;
		closerFrom = from;
		closerAt = input.indexOf(")", from);
	}
	return closerAt;
};

/**
 * @param {string} input source text
 * @param {usize} open index of `(`
 * @param {usize} end where the search stops
 * @returns {LinkResource | null} the resource, or null
 */
const readResourceUncached = (input, open, end) => {
	const closer = nextCloserOf(input, open + 1);
	if (closer === -1 || closer >= end) return null;
	let i = open + 1;
	while (i < end) {
		const cc = input.charCodeAt(i);
		if (cc !== CC_SPACE && cc !== CC_TAB && cc !== CC_LF && cc !== CC_CR) {
			break;
		}
		if (cc === CC_CR && input.charCodeAt(i + 1) === CC_LF) i++;
		i++;
	}
	if (i >= end) return null;
	let urlStart = i;
	let urlEnd = i;
	if (input.charCodeAt(i) !== CC_RIGHT_PARENTHESIS) {
		// Without the index, as in compiled code, the read below finds no `>` either.
		if (input.charCodeAt(i) === CC_LESS_THAN && nextGreaterThan !== null) {
			const hinted = nextGreaterThan[i + 1];
			if (hinted === -1 || hinted >= end) return null;
		}
		const destination = readLinkDestination(input, i, end);
		if (destination === null) return null;
		urlStart = destination.urlStart;
		urlEnd = destination.urlEnd;
		i = destination.next;
	}
	let titleStart = -1;
	let titleEnd = -1;
	let j = i;
	/**
	 * Skip spaces, tabs and line endings at `j`.
	 * @returns {void}
	 */
	const skipSpace = () => {
		while (j < end) {
			const cc = input.charCodeAt(j);
			if (cc !== CC_SPACE && cc !== CC_TAB && cc !== CC_LF && cc !== CC_CR) {
				break;
			}
			if (cc === CC_CR && input.charCodeAt(j + 1) === CC_LF) j++;
			j++;
		}
	};
	skipSpace();
	if (j > i && j < end) {
		const quote = input.charCodeAt(j);
		const closing =
			quote === CC_LEFT_PARENTHESIS
				? CC_RIGHT_PARENTHESIS
				: quote === 34 || quote === 39
					? quote
					: 0;
		if (closing !== 0) {
			let k = j + 1;
			let afterLineEnding = false;
			while (k < end && input.charCodeAt(k) !== closing) {
				const cc = input.charCodeAt(k);
				if (cc === CC_LF || cc === CC_CR) {
					if (afterLineEnding) return null;
					afterLineEnding = true;
					if (cc === CC_CR && input.charCodeAt(k + 1) === CC_LF) k++;
					k++;
					continue;
				}
				if (cc !== CC_SPACE && cc !== CC_TAB) afterLineEnding = false;
				if (
					cc === CC_REVERSE_SOLIDUS &&
					k + 1 < end &&
					input.charCodeAt(k + 1) !== CC_LF &&
					input.charCodeAt(k + 1) !== CC_CR
				) {
					k += 2;
					continue;
				}
				if (quote === CC_LEFT_PARENTHESIS && cc === CC_LEFT_PARENTHESIS) {
					return null;
				}
				k++;
			}
			if (k >= end || input.charCodeAt(k) !== closing) return null;
			titleStart = j + 1;
			titleEnd = k;
			j = k + 1;
			skipSpace();
		}
	}
	if (j >= end || input.charCodeAt(j) !== CC_RIGHT_PARENTHESIS) return null;
	return { end: j + 1, urlStart, urlEnd, titleStart, titleEnd };
};

/**
 * Find the `]` that closes a reference label opened at `open`. A label holds no
 * unescaped bracket and at most 999 characters.
 * @param {string} input source text
 * @param {usize} open index of `[`
 * @param {usize} end where the search stops
 * @returns {isize} index of the closing `]`, or -1
 */
const findLinkLabelEnd = (input, open, end) => {
	const limit = Math.min(end, open + MAX_LABEL_LENGTH + 2);
	for (let i = open + 1; i < limit; i++) {
		const cc = input.charCodeAt(i);
		if (cc === CC_REVERSE_SOLIDUS) i++;
		else if (cc === CC_LEFT_SQUARE) return -1;
		else if (cc === CC_RIGHT_SQUARE) return i;
	}
	return -1;
};

/**
 * What `findLinkTextEnd` read in one input: where each `[` it passed closes.
 */
class LinkTextCache {
	constructor() {
		/** @type {string | null} the input it was built for */
		this.input = null;
		/** @type {Map<usize, { close: isize, end: usize }>} */
		this.ends = new Map();
		/** @type {InlineSearch} */
		this.search = { commentFrom: 0, commentLimit: -1, commentClose: -1 };
		// A scan that stopped at the depth limit: where, its end and outermost `[`.
		this.stoppedAt = -1;
		this.stoppedEnd = -1;
		this.outermost = 0;
	}
}

/** @type {Mutable<LinkTextCache>} */
const linkTexts = new LinkTextCache();
/** @type {Mutable<usize[]>} the `[` a scan has open, from `linkTexts.outermost` on */
const openBrackets = [];

/**
 * Find the `]` that closes a link's text opened at `open`, past nested brackets,
 * code spans and HTML. One scan answers for every bracket it passes.
 * @param {string} input source text
 * @param {usize} open index of `[`
 * @param {usize} end where the search stops
 * @returns {isize} index of the closing `]`, or -1
 */
const findLinkTextEnd = (input, open, end) => {
	if (linkTexts.input !== input) {
		linkTexts.input = input;
		linkTexts.ends = new Map();
		linkTexts.search = { commentFrom: 0, commentLimit: -1, commentClose: -1 };
		linkTexts.stoppedAt = -1;
	}
	const cached = linkTexts.ends.get(open);
	if (cached !== undefined) {
		if (cached.end === end) return cached.close;
		if (end < cached.end && cached.close !== -1 && cached.close < end) {
			return cached.close;
		}
	}
	let outermost = linkTexts.outermost + 1;
	let i = linkTexts.stoppedAt;
	// The next bracket's scan passes what the stopped one did, one less deep.
	if (
		i === -1 ||
		linkTexts.stoppedEnd !== end ||
		outermost >= openBrackets.length ||
		openBrackets[outermost] !== open
	) {
		// Emptied only where a scan left some: V8 frees the storage with it.
		if (openBrackets.length !== 0) openBrackets.length = 0;
		openBrackets.push(open);
		outermost = 0;
		i = open + 1;
	}
	linkTexts.stoppedAt = -1;
	while (i < end) {
		const cc = input.charCodeAt(i);
		if (cc === CC_REVERSE_SOLIDUS) {
			i += 2;
			continue;
		}
		if (cc === CC_LESS_THAN) {
			const auto = readAutolink(input, i, end);
			const after =
				auto === null
					? readInlineHtml(input, i, end, linkTexts.search)
					: auto.end;
			if (after !== -1) {
				i = after;
				continue;
			}
		}
		if (cc === CC_GRAVE_ACCENT) {
			let after = i + 1;
			while (after < end && input.charCodeAt(after) === cc) after++;
			for (let k = after; k < end;) {
				if (input.charCodeAt(k) !== cc) {
					k++;
					continue;
				}
				let close = k + 1;
				while (close < end && input.charCodeAt(close) === cc) close++;
				if (close - k === after - i) {
					after = close;
					break;
				}
				k = close;
			}
			i = after;
			continue;
		}
		if (cc === CC_LEFT_SQUARE) {
			// The parser descends once per bracket, so the outermost stays text.
			if (openBrackets.length - outermost === MAX_LABEL_DEPTH) {
				linkTexts.stoppedAt = i;
				linkTexts.stoppedEnd = end;
				linkTexts.outermost = outermost;
				linkTexts.ends.set(open, { close: -1, end });
				return -1;
			}
			openBrackets.push(i);
		} else if (cc === CC_RIGHT_SQUARE) {
			linkTexts.ends.set(openBrackets[openBrackets.length - 1], {
				close: i,
				end
			});
			openBrackets.pop();
			if (openBrackets.length === outermost) return i;
			// Brackets in a nested destination or title belong to that link.
			if (input.charCodeAt(i + 1) === CC_LEFT_PARENTHESIS) {
				const resource = readResource(input, i + 1, end);
				if (resource !== null) {
					i = resource.end;
					continue;
				}
			}
		}
		i++;
	}
	for (let k = outermost; k < openBrackets.length; k++) {
		linkTexts.ends.set(openBrackets[k], { close: -1, end });
	}
	return -1;
};

/**
 * Normalize a link label for definition lookup using micromark's casing rules.
 * Trim/collapse Markdown whitespace, then lowercase, uppercase and lowercase.
 * @param {string} label the raw label
 * @returns {string} the identifier
 */
const normalizeLinkLabel = (label) => {
	let out = "";
	let space = false;
	let started = false;
	for (let i = 0; i < label.length; i++) {
		const cc = label.charCodeAt(i);
		if (cc === CC_SPACE || cc === CC_TAB || cc === CC_LF || cc === CC_CR) {
			if (started) space = true;
			continue;
		}
		if (space) {
			out += " ";
			space = false;
		}
		started = true;
		out += label.charAt(i);
	}
	return out.toLowerCase().toUpperCase().toLowerCase();
};

/**
 * Skip spaces and tabs at `pos` in `input` up to `end`.
 * @param {string} input source text
 * @param {usize} pos start offset
 * @param {usize} end stop offset
 * @returns {usize} the first non-space offset
 */
const skipSpacesTabs = (input, pos, end) => {
	let i = pos;
	while (i < end) {
		const cc = input.charCodeAt(i);
		if (cc !== CC_SPACE && cc !== CC_TAB) break;
		i++;
	}
	return i;
};

/**
 * Whether a backslash at `at` escapes the punctuation after it.
 * @param {string} input source text
 * @param {usize} at index of a possible backslash
 * @param {usize} end where the search stops
 * @returns {boolean} whether two characters form one escape
 */
const isCharacterEscape = (input, at, end) =>
	input.charCodeAt(at) === CC_REVERSE_SOLIDUS &&
	at + 1 < end &&
	isAsciiPunctuation(input.charCodeAt(at + 1));

/** Nested parentheses a raw destination may hold, as in cmark and micromark. */
const MAX_DESTINATION_DEPTH = 32;
/** CommonMark's limit on the characters of a reference label. */
const MAX_LABEL_LENGTH = 999;
/** How many brackets deep link text can nest. */
const MAX_LABEL_DEPTH = 500;

/**
 * Read a link destination starting at `pos` (angle-bracket or raw).
 * @param {string} input source text
 * @param {usize} pos where the destination starts
 * @param {usize} end where the search stops
 * @returns {{ urlStart: usize, urlEnd: usize, next: usize } | null} the destination
 */
const readLinkDestination = (input, pos, end) => {
	if (pos >= end) return null;
	if (input.charCodeAt(pos) === CC_LESS_THAN) {
		let k = pos + 1;
		while (k < end) {
			if (isCharacterEscape(input, k, end)) {
				k += 2;
				continue;
			}
			const cc = input.charCodeAt(k);
			if (cc === CC_LF || cc === CC_CR || cc === CC_LESS_THAN) return null;
			if (cc === CC_GREATER_THAN) {
				return { urlStart: pos + 1, urlEnd: k, next: k + 1 };
			}
			k++;
		}
		return null;
	}
	let i = pos;
	let depth = 0;
	while (i < end) {
		if (isCharacterEscape(input, i, end)) {
			i += 2;
			continue;
		}
		const cc = input.charCodeAt(i);
		if (cc === CC_SPACE || cc === CC_TAB || cc === CC_LF || cc === CC_CR) break;
		// A NUL reads as U+FFFD; no other control character may stand here.
		if ((cc < CC_SPACE && cc !== 0) || cc === 127) return null;
		if (cc === CC_LEFT_PARENTHESIS) {
			if (++depth > MAX_DESTINATION_DEPTH) return null;
		} else if (cc === CC_RIGHT_PARENTHESIS) {
			if (depth === 0) break;
			depth--;
		}
		i++;
	}
	if (i === pos || depth !== 0) return null;
	return { urlStart: pos, urlEnd: i, next: i };
};

/**
 * Read an optional link title starting at `pos`.
 * @param {string} input source text
 * @param {usize} pos where a title may start
 * @param {usize} end where the search stops
 * @returns {{ titleStart: isize, titleEnd: isize, next: usize } | null} the title
 */
const readLinkTitle = (input, pos, end) => {
	if (pos >= end) return null;
	const quote = input.charCodeAt(pos);
	const closing =
		quote === CC_LEFT_PARENTHESIS
			? CC_RIGHT_PARENTHESIS
			: quote === 34 || quote === 39
				? quote
				: 0;
	if (closing === 0) return null;
	let k = pos + 1;
	while (k < end) {
		const cc = input.charCodeAt(k);
		if (cc === CC_REVERSE_SOLIDUS && k + 1 < end) {
			k += 2;
			continue;
		}
		if (quote === CC_LEFT_PARENTHESIS && cc === CC_LEFT_PARENTHESIS) {
			return null;
		}
		if (cc === closing) {
			return { titleStart: pos + 1, titleEnd: k, next: k + 1 };
		}
		k++;
	}
	return null;
};

/**
 * Find the end of a GFM footnote label, which holds no whitespace.
 * @param {string} text the text
 * @param {usize} open offset of its `[`
 * @param {usize} end one past the last offset it may use
 * @returns {isize} offset of its `]`, or -1 where no `[^label]` starts at `open`
 */
const findFootnoteLabelEnd = (text, open, end) => {
	if (
		text.charCodeAt(open) !== CC_LEFT_SQUARE ||
		text.charCodeAt(open + 1) !== 94
	) {
		return -1;
	}
	const labelEnd = findLinkLabelEnd(text, open, end);
	if (labelEnd <= open + 2) return -1;
	for (let i = open + 2; i < labelEnd; i++) {
		const cc = text.charCodeAt(i);
		if (cc === CC_SPACE || cc === CC_TAB || cc === CC_LF || cc === CC_CR) {
			return -1;
		}
	}
	return labelEnd;
};

/**
 * Whether `text` opens a GFM footnote definition (`[^label]:`).
 * @param {string} text a line without its ending
 * @returns {boolean} whether it is a footnote definition line
 */
const isFootnoteDefinitionLine = (text) => {
	const indent = indentEnd(text);
	if (indentWidth(text) > 3) return false;
	const labelEnd = findFootnoteLabelEnd(text, indent, text.length);
	if (labelEnd === -1) return false;
	return labelEnd + 1 < text.length && text.charCodeAt(labelEnd + 1) === 58;
};

/**
 * Whether `text` starts a block that ends a paragraph.
 * @param {string} text a line without its ending
 * @param {boolean=} openParagraph whether a paragraph is already open
 * @param {MarkdownDialect=} dialect the Markdown dialect
 * @returns {boolean} whether the line interrupts a paragraph
 */
const interruptsParagraph = (
	text,
	openParagraph = true,
	dialect = "commonmark"
) => {
	const list = readListMarker(text);
	return (
		readFenceOpen(text) !== null ||
		isThematicBreak(text) ||
		atxHeadingDepth(text) !== 0 ||
		isHtmlBlockStart(text, openParagraph) ||
		isBlockQuotePrefix(text) ||
		(list !== null &&
			(!openParagraph ||
				((!list.ordered || list.value === 1) &&
					!isBlankLine(text.slice(list.contentIndex))))) ||
		(dialect === "gfm" && isFootnoteDefinitionLine(text))
	);
};

/**
 * Whether a line cannot continue the paragraph a definition is part of.
 * @param {Borrowed<Line>} line the line after the definition's first
 * @param {MarkdownDialect} dialect the Markdown dialect
 * @returns {boolean} whether the definition stops before it
 */
const interruptsDefinition = (line, dialect) =>
	isBlankLine(line.text) ||
	(!line.lazy &&
		(setextDepth(line.text) !== 0 ||
			interruptsParagraph(line.text, true, dialect)));

/**
 * Read a definition title from logical lines without crossing another block.
 * @param {string} input source text
 * @param {Borrowed<Line[]>} lines the logical lines
 * @param {usize} index the title's first line
 * @param {usize} end the exclusive line boundary
 * @param {usize} pos physical offset of the opening delimiter
 * @param {MarkdownDialect} dialect the Markdown dialect
 * @returns {{ titleStart: isize, titleEnd: isize, titleText: string | null, next: usize, line: usize } | null} logical spelling and physical spans
 */
const readDefinitionTitle = (input, lines, index, end, pos, dialect) => {
	const first = lines[index];
	const single = readLinkTitle(input, pos, first.end);
	if (single !== null) {
		return {
			titleStart: single.titleStart,
			titleEnd: single.titleEnd,
			titleText: null,
			next: single.next,
			line: index
		};
	}
	const opening =
		first.sourceAt === undefined
			? pos - first.start
			: first.sourceAt.indexOf(pos);
	if (opening < 0) return null;
	const quote = first.text.charCodeAt(opening);
	const closing =
		quote === CC_LEFT_PARENTHESIS
			? CC_RIGHT_PARENTHESIS
			: quote === 34 || quote === 39
				? quote
				: 0;
	if (closing === 0) return null;
	const titleStart = lineOffset(first, opening + 1);
	let titleText = "";
	let escaped = false;
	for (let lineIndex = index; lineIndex < end; lineIndex++) {
		const line = lines[lineIndex];
		if (lineIndex !== index) {
			if (interruptsDefinition(line, dialect)) return null;
			const previous = lines[lineIndex - 1];
			titleText += input.slice(previous.end, previous.eol);
		}
		const from = lineIndex === index ? opening + 1 : indentEnd(line.text);
		for (let at = from; at < line.text.length; at++) {
			const cc = line.text.charCodeAt(at);
			if (escaped) {
				escaped = false;
			} else if (cc === CC_REVERSE_SOLIDUS) {
				escaped = true;
			} else if (quote === CC_LEFT_PARENTHESIS && cc === CC_LEFT_PARENTHESIS) {
				return null;
			} else if (cc === closing) {
				titleText += line.text.slice(from, at);
				return {
					titleStart,
					titleEnd: lineOffset(line, at),
					titleText,
					next: lineOffset(line, at + 1),
					line: lineIndex
				};
			}
		}
		titleText += line.text.slice(from);
		// A trailing backslash escapes the line ending, not the next line's first character.
		escaped = false;
	}
	return null;
};

/**
 * A link reference definition starting at `lines[index]`, or null.
 * @param {string} input source text
 * @param {Borrowed<Line[]>} lines the lines
 * @param {usize} index the candidate first line
 * @param {usize} end one past the last line that may belong here
 * @param {MarkdownDialect=} dialect the Markdown dialect
 * @param {boolean=} continues whether the line continues a definition's paragraph, which takes any indent
 * @returns {{ nextLine: usize, start: usize, end: usize, label: string, identifier: string, urlStart: usize, urlEnd: usize, titleStart: isize, titleEnd: isize, titleText: string | null } | null} the definition
 */
const readLinkDefinition = (
	input,
	lines,
	index,
	end,
	dialect = "commonmark",
	continues = false
) => {
	if (index >= end) return null;
	const line = lines[index];
	const indent = indentEnd(line.text);
	if (
		(!continues && indentWidth(line.text, line.column) > 3) ||
		line.text.charCodeAt(indent) !== CC_LEFT_SQUARE
	) {
		return null;
	}
	const labelOpen = lineOffset(line, indent);
	let i = labelOpen;
	let labelLine = index;
	let labelText = line.text.slice(indent);
	let labelClose = findLinkLabelEnd(labelText, 0, labelText.length);
	while (labelClose === -1 && labelText.length <= 1000 && labelLine + 1 < end) {
		const next = lines[labelLine + 1];
		if (interruptsDefinition(next, dialect)) return null;
		labelText += `\n${next.text}`;
		labelLine++;
		labelClose = findLinkLabelEnd(labelText, 0, labelText.length);
	}
	if (labelClose === -1) return null;
	const label = labelText.slice(1, labelClose);
	if (normalizeLinkLabel(label) === "") return null;
	if (labelText.charAt(labelClose + 1) !== ":") return null;
	let consumed = labelClose + 2;
	for (let k = index; k < labelLine; k++) {
		consumed -= lines[k].text.length - (k === index ? indent : 0) + 1;
	}
	if (labelLine === index) consumed += indent;
	let lineIndex = labelLine;
	let segmentEnd = lines[lineIndex].end;
	i = skipSpacesTabs(input, lineOffset(lines[lineIndex], consumed), segmentEnd);
	if (i >= segmentEnd) {
		if (
			lineIndex + 1 >= end ||
			interruptsDefinition(lines[lineIndex + 1], dialect)
		) {
			return null;
		}
		lineIndex++;
		i = lines[lineIndex].start;
		segmentEnd = lines[lineIndex].end;
		i = skipSpacesTabs(input, i, segmentEnd);
	}
	const dest = readLinkDestination(input, i, segmentEnd);
	if (dest === null) return null;
	i = dest.next;
	let titleStart = -1;
	let titleEnd = -1;
	/** @type {string | null} */
	let titleText = null;
	const afterDest = skipSpacesTabs(input, i, segmentEnd);
	if (afterDest < segmentEnd) {
		if (afterDest === i) return null;
		const title = readDefinitionTitle(
			input,
			lines,
			lineIndex,
			end,
			afterDest,
			dialect
		);
		if (title === null) return null;
		lineIndex = title.line;
		segmentEnd = lines[lineIndex].end;
		titleStart = title.titleStart;
		titleEnd = title.titleEnd;
		titleText = title.titleText;
		i = skipSpacesTabs(input, title.next, segmentEnd);
		if (i < segmentEnd) return null;
	} else if (lineIndex + 1 < end) {
		const next = lines[lineIndex + 1];
		const titlePos = skipSpacesTabs(input, next.start, next.end);
		const title = readDefinitionTitle(
			input,
			lines,
			lineIndex + 1,
			end,
			titlePos,
			dialect
		);
		if (title !== null) {
			const afterTitle = skipSpacesTabs(
				input,
				title.next,
				lines[title.line].end
			);
			if (afterTitle >= lines[title.line].end) {
				titleStart = title.titleStart;
				titleEnd = title.titleEnd;
				titleText = title.titleText;
				lineIndex = title.line;
				i = afterTitle;
				segmentEnd = lines[lineIndex].end;
			}
		}
	}
	const defEnd = lineIndex === index ? lines[index].eol : lines[lineIndex].eol;
	return {
		nextLine: lineIndex + 1,
		start: labelOpen,
		end: defEnd,
		label,
		identifier: normalizeLinkLabel(label),
		urlStart: dest.urlStart,
		urlEnd: dest.urlEnd,
		titleStart,
		titleEnd,
		titleText
	};
};

/**
 * ASCII punctuation CommonMark may escape with a backslash.
 * @param {i32} cc a code point
 * @returns {boolean} whether a backslash may escape it
 */
const isAsciiPunctuation = (cc) =>
	(cc >= 33 && cc <= 47) ||
	(cc >= 58 && cc <= 64) ||
	(cc >= 91 && cc <= 96) ||
	(cc >= 123 && cc <= 126);

/**
 * @param {i32} cc a code point
 * @returns {boolean} whether it is a Unicode word character (ASCII letter/digit)
 */
const isWordChar = (cc) =>
	(cc >= 48 && cc <= 57) || (cc >= 65 && cc <= 90) || (cc >= 97 && cc <= 122);

/**
 * @param {i32} cc a code point
 * @returns {boolean} whether it is CommonMark whitespace
 */
const isMarkdownWhitespace = (cc) =>
	cc >= 0 && /[\p{Zs}\t\n\f\r]/u.test(String.fromCodePoint(cc));

/**
 * @param {i32} cc a code point
 * @returns {boolean} whether it is delimiter punctuation or a symbol
 */
const isDelimiterPunctuation = (cc) =>
	cc >= 0 && /[\p{P}\p{S}]/u.test(String.fromCodePoint(cc));

/**
 * @param {string} input text
 * @param {usize} at the first UTF-16 offset
 * @param {usize} end the exclusive boundary
 * @returns {i32} the code point without reading beyond end, or -1
 */
const codePointAt = (input, at, end) => {
	if (at >= end) return -1;
	const first = input.charCodeAt(at);
	if (first >= 0xd800 && first <= 0xdbff && at + 1 < end) {
		const second = input.charCodeAt(at + 1);
		if (second >= 0xdc00 && second <= 0xdfff) {
			return (first - 0xd800) * 0x400 + second - 0xdc00 + 0x10000;
		}
	}
	return first;
};

/**
 * @param {string} input text
 * @param {usize} at the offset after the code point
 * @param {usize} start the inclusive boundary
 * @returns {i32} the previous code point, or -1
 */
const codePointBefore = (input, at, start) => {
	if (at <= start) return -1;
	let before = at - 1;
	const last = input.charCodeAt(before);
	if (last >= 0xdc00 && last <= 0xdfff && before > start) {
		const first = input.charCodeAt(before - 1);
		if (first >= 0xd800 && first <= 0xdbff) before--;
	}
	return codePointAt(input, before, at);
};

/**
 * Whether a delimiter run at `[runStart, runEnd)` can open emphasis or strong.
 * @param {string} input text
 * @param {usize} runStart start of the run
 * @param {usize} runEnd end of the run
 * @param {usize} end search end
 * @param {usize=} start logical input start
 * @returns {boolean} whether it is left-flanking
 */
const isLeftFlanking = (input, runStart, runEnd, end, start = 0) => {
	const after = codePointAt(input, runEnd, end);
	if (after === -1 || isMarkdownWhitespace(after)) return false;
	const before = codePointBefore(input, runStart, start);
	if (!isDelimiterPunctuation(after)) return true;
	return (
		before === -1 ||
		isMarkdownWhitespace(before) ||
		isDelimiterPunctuation(before)
	);
};

/**
 * Whether a delimiter run at `[runStart, runEnd)` can close emphasis or strong.
 * @param {string} input text
 * @param {usize} runStart start of the run
 * @param {usize} runEnd end of the run
 * @param {usize} end search end
 * @param {usize=} start logical input start
 * @returns {boolean} whether it is right-flanking
 */
const isRightFlanking = (input, runStart, runEnd, end, start = 0) => {
	const before = codePointBefore(input, runStart, start);
	if (before === -1 || isMarkdownWhitespace(before)) return false;
	const after = codePointAt(input, runEnd, end);
	if (after === -1 || !isDelimiterPunctuation(before)) return true;
	return isMarkdownWhitespace(after) || isDelimiterPunctuation(after);
};

/**
 * A resolved reference suffix, including a shortcut's label close.
 * @param {string} input inline source
 * @param {usize} open label opening bracket
 * @param {usize} labelEnd label closing bracket
 * @param {usize} end inline boundary
 * @param {Borrowed<InlineSearch>} search the searches whose `defines` tells which labels are defined
 * @returns {isize} the reference end, or -1
 */
const readReferenceEnd = (input, open, labelEnd, end, search) => {
	let close = labelEnd;
	let from = open + 1;
	let to = labelEnd;
	if (input.charCodeAt(labelEnd + 1) === CC_LEFT_SQUARE) {
		const fullEnd = findLinkLabelEnd(input, labelEnd + 1, end);
		if (fullEnd !== -1) close = fullEnd;
		if (close > labelEnd + 2) {
			from = labelEnd + 2;
			to = close;
		}
	}
	// Link text no definition's label could spell needs no lookup.
	return (to !== labelEnd ||
		findLinkLabelEnd(input, open, labelEnd + 1) === labelEnd) &&
		search.defines !== undefined &&
		search.defines(normalizeLinkLabel(input.slice(from, to)))
		? close + 1
		: -1;
};

/**
 * Stands in where no link label holds a bracket link, as in the tokenizer's own runs.
 * @returns {boolean} false
 */
const noBracketLinks = () => false;

/**
 * Resolve attention and enabled GFM deletion runs in closing order. Attention
 * consumes from inside each run and uses CommonMark's rule of three.
 * @param {string} input text
 * @param {usize} at the opener offset
 * @param {usize} start logical input start
 * @param {usize} end exclusive boundary
 * @param {MutablyBorrowed<InlineSearch>} search searches shared by this inline range
 * @param {(open: usize, close: usize) => boolean} containsLink whether the link label between two brackets holds a bracket link
 * @returns {{ close: usize, width: usize } | null} a copy of its matching pair
 */
const findEmphasis = (input, at, start, end, search, containsLink) => {
	if (search.emphasis === undefined) {
		const strikethrough = search.strikethrough === true;
		// Tilde runs no pair can close, marked once the scan no longer lends `search`.
		/** @type {Mutable<usize[]>} */
		const unclosed = [];
		/** @type {Mutable<{ start: usize, marker: i32, length: usize, remaining: usize, right: usize, opens: boolean, closes: boolean, before: isize, after: isize }[]>} */
		const runs = [];
		// A run at either end of a link's text has its bracket for a neighbor.
		const inLabel =
			start > 0 &&
			input.charCodeAt(start - 1) === CC_LEFT_SQUARE &&
			input.charCodeAt(end) === CC_RIGHT_SQUARE;
		const from = inLabel ? start - 1 : start;
		const to = inLabel ? end + 1 : end;
		// Earlier inline spans have already consumed their delimiter markers.
		for (let i = at; i < end;) {
			const cc = input.charCodeAt(i);

			if (
				cc === CC_REVERSE_SOLIDUS &&
				i + 1 < end &&
				isAsciiPunctuation(input.charCodeAt(i + 1))
			) {
				i += 2;
				continue;
			}
			const labelStart = cc === 33 ? i + 1 : i;
			if (input.charCodeAt(labelStart) === CC_LEFT_SQUARE) {
				const labelEnd = findLinkTextEnd(input, labelStart, end);
				if (
					labelEnd !== -1 &&
					input.charCodeAt(labelEnd + 1) === CC_LEFT_PARENTHESIS
				) {
					const resource = readResource(input, labelEnd + 1, end);
					if (
						resource !== null &&
						(cc === 33 || !containsLink(labelStart, labelEnd))
					) {
						i = resource.end;
						continue;
					}
				}
				if (labelEnd !== -1 && search.defines !== undefined) {
					const referenceEnd = readReferenceEnd(
						input,
						labelStart,
						labelEnd,
						end,
						search
					);
					if (
						referenceEnd !== -1 &&
						(cc === 33 || !containsLink(labelStart, labelEnd))
					) {
						i = referenceEnd;
						continue;
					}
				}
			}
			if (cc === CC_LESS_THAN) {
				const auto = readAutolink(input, i, end);
				const after =
					auto === null ? readInlineHtml(input, i, end, search) : auto.end;
				if (after !== -1) {
					i = after;
					continue;
				}
			}
			if (cc === CC_GRAVE_ACCENT) {
				let after = i + 1;
				while (after < end && input.charCodeAt(after) === cc) after++;
				for (let k = after; k < end;) {
					if (input.charCodeAt(k) !== cc) {
						k++;
						continue;
					}
					let close = k + 1;
					while (close < end && input.charCodeAt(close) === cc) close++;
					if (close - k === after - i) {
						after = close;
						break;
					}
					k = close;
				}
				i = after;
				continue;
			}
			if (cc === CC_TILDE) {
				let after = i + 1;
				while (after < end && input.charCodeAt(after) === CC_TILDE) after++;
				if (!strikethrough || after - i > 2) {
					i = after;
					continue;
				}
				unclosed.push(i);
			}
			if (cc !== CC_ASTERISK && cc !== CC_LOW_LINE && cc !== CC_TILDE) {
				i++;
				continue;
			}
			let after = i + 1;
			while (after < end && input.charCodeAt(after) === cc) after++;
			let left = isLeftFlanking(input, i, after, to, from);
			let right = isRightFlanking(input, i, after, to, from);
			// In GFM attention also reads past the deletion markers beside it.
			if (strikethrough && cc !== CC_TILDE) {
				let runStart = i;
				while (
					runStart > start &&
					input.charCodeAt(runStart - 1) === CC_TILDE
				) {
					runStart--;
				}
				let runEnd = after;
				while (runEnd < end && input.charCodeAt(runEnd) === CC_TILDE) runEnd++;
				if (runStart !== i || runEnd !== after) {
					left = left || isLeftFlanking(input, runStart, runEnd, to, from);
					right = right || isRightFlanking(input, runStart, runEnd, to, from);
				}
			}
			const before = runs.length - 1;
			if (before >= 0) runs[before].after = runs.length;
			runs.push({
				start: i,
				marker: cc,
				length: after - i,
				remaining: after - i,
				right: after,
				opens:
					left &&
					(cc !== CC_LOW_LINE ||
						!right ||
						isDelimiterPunctuation(codePointBefore(input, i, from))),
				closes:
					right &&
					(cc !== CC_LOW_LINE ||
						!left ||
						isDelimiterPunctuation(codePointAt(input, after, to))),
				before,
				after: -1
			});
			i = after;
		}
		/**
		 * @param {usize} index a delimiter removed from the active chain
		 * @returns {void}
		 */
		const remove = (index) => {
			const before = runs[index].before;
			const after = runs[index].after;
			if (before >= 0) runs[before].after = after;
			if (after >= 0) runs[after].before = before;
		};
		search.emphasis = new Map();
		/** @type {MutablyBorrowed<Map<usize, { close: usize, width: usize }>>} */
		const pairs = search.emphasis;
		if (strikethrough) {
			if (search.delimiters === undefined) search.delimiters = new Map();
			/** @type {MutablyBorrowed<Map<usize, isize>>} */
			const deletions = search.delimiters;
			for (let k = 0; k < unclosed.length; k++) deletions.set(unclosed[k], -1);
		}
		/** @type {Mutable<Map<i32, isize>>} */
		const bottoms = new Map();
		for (let i = 0; i < runs.length; i++) {
			const closer = runs[i];
			if (!closer.closes) continue;
			// A run's marker, length, start and side never change; its counts do.
			const marker = closer.marker;
			const length = closer.length;
			const closerStart = closer.start;
			const closerOpens = closer.opens;
			const deletion = marker === CC_TILDE;
			// The rule of three uses original lengths after a run is partly consumed.
			const key =
				marker * 6 + (deletion ? length : length % 3) + (closerOpens ? 3 : 0);
			while (runs[i].remaining > 0) {
				const bottom = bottoms.get(key);
				let openerIndex = runs[i].before;
				while (openerIndex > (bottom === undefined ? -1 : bottom)) {
					const opener = runs[openerIndex];
					if (
						opener.opens &&
						opener.marker === marker &&
						(deletion
							? opener.length === length
							: !(
									(opener.closes || closerOpens) &&
									(opener.length + length) % 3 === 0 &&
									(opener.length % 3 !== 0 || length % 3 !== 0)
								))
					) {
						break;
					}
					openerIndex = opener.before;
				}
				if (openerIndex <= (bottom === undefined ? -1 : bottom)) {
					bottoms.set(key, runs[i].before);
					if (!closerOpens) remove(i);
					break;
				}
				const remaining = runs[i].remaining;
				const openerRemaining = runs[openerIndex].remaining;
				const openerRight = runs[openerIndex].right;
				const width = deletion
					? length
					: openerRemaining >= 2 && remaining >= 2
						? 2
						: 1;
				// A tilde run is only scanned with strikethrough on, so `delimiters` is set.
				if (deletion && search.delimiters !== undefined) {
					search.delimiters.set(runs[openerIndex].start, closerStart);
				} else {
					pairs.set(openerRight - width, {
						close: closerStart + length - remaining,
						width
					});
				}
				runs[openerIndex].right = openerRight - width;
				runs[openerIndex].remaining = openerRemaining - width;
				runs[i].remaining = remaining - width;
				// Delimiters between a matched pair cannot cross its boundary.
				runs[openerIndex].after = i;
				runs[i].before = openerIndex;
				if (openerRemaining === width) {
					remove(/** @type {usize} */ (openerIndex));
				}
				if (remaining === width) remove(i);
			}
		}
	}
	const pair = search.emphasis.get(at);
	return pair !== undefined && pair.close + pair.width <= end
		? { close: pair.close, width: pair.width }
		: null;
};

/**
 * Find a closing delimiter run of length `open` for `cc` in `[from, end)`.
 * Exact run length only (enough for nested `*` / `**` without stealing).
 * @param {string} input text
 * @param {i32} cc delimiter code point
 * @param {usize} open opener run length
 * @param {usize} from search start
 * @param {usize} end search end
 * @param {usize} start logical input start
 * @param {MutablyBorrowed<InlineSearch>} inlineSearch cached searches for this inline range
 * @param {(open: usize, close: usize) => boolean} containsLink whether the link label between two brackets holds a bracket link
 * @returns {isize} start of the closer, or -1
 */
const findDelimiterClose = (
	input,
	cc,
	open,
	from,
	end,
	start,
	inlineSearch,
	containsLink
) => {
	if (cc === CC_TILDE && inlineSearch.strikethrough) {
		if (inlineSearch.delimiters === undefined) {
			inlineSearch.delimiters = new Map();
		}
		// Build both kinds of pair before looking up either one.
		findEmphasis(input, from - open, start, end, inlineSearch, containsLink);
		const close = inlineSearch.delimiters.get(from - open);
		return close === undefined || close + open > end ? -1 : close;
	}
	let k = from;
	if (inlineSearch.delimiters === undefined) {
		inlineSearch.delimiters = new Map();
	}
	// Narrower retries at the same run end have distinct opener starts.
	const openStart = from - open;
	const known = inlineSearch.delimiters.get(openStart);
	if (known !== undefined && (known === -1 || known + open <= end)) {
		return known;
	}
	/** @type {Mutable<{ start: usize, closes: boolean, valid: boolean, match: isize }[]>} */
	const runs = [{ start: openStart, closes: false, valid: false, match: -1 }];
	/** @type {Mutable<usize[]>} */
	const openers = [0];
	/** @type {Mutable<{ start: usize, after: usize }[]>} */
	const tails = [];
	while (k < end) {
		if (
			input.charCodeAt(k) === CC_REVERSE_SOLIDUS &&
			k + 1 < end &&
			isAsciiPunctuation(input.charCodeAt(k + 1))
		) {
			k += 2;
			continue;
		}
		const labelStart = input.charCodeAt(k) === 33 ? k + 1 : k;
		if (input.charCodeAt(labelStart) === CC_LEFT_SQUARE) {
			const labelEnd = findLinkTextEnd(input, labelStart, end);
			if (
				labelEnd !== -1 &&
				input.charCodeAt(labelEnd + 1) === CC_LEFT_PARENTHESIS
			) {
				const resource = readResource(input, labelEnd + 1, end);
				if (
					resource !== null &&
					(input.charCodeAt(k) === 33 || !containsLink(labelStart, labelEnd))
				) {
					k = resource.end;
					continue;
				}
			}
			if (labelEnd !== -1 && inlineSearch.defines !== undefined) {
				const referenceEnd = readReferenceEnd(
					input,
					labelStart,
					labelEnd,
					end,
					inlineSearch
				);
				if (
					referenceEnd !== -1 &&
					(input.charCodeAt(k) === 33 || !containsLink(labelStart, labelEnd))
				) {
					k = referenceEnd;
					continue;
				}
			}
		}
		if (input.charCodeAt(k) === CC_LESS_THAN) {
			const auto = readAutolink(input, k, end);
			const htmlEnd =
				auto === null ? readInlineHtml(input, k, end, inlineSearch) : auto.end;
			if (htmlEnd !== -1) {
				k = htmlEnd;
				continue;
			}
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
		if (close > open) {
			// Wider runs do not balance this search, but their tails can be retried.
			tails.push({ start: k - open, after: runs.length });
			continue;
		}
		if (
			close === open &&
			isLeftFlanking(input, closeStart, k, end, start) &&
			!isRightFlanking(input, closeStart, k, end, start)
		) {
			openers.push(runs.length);
			runs.push({ start: closeStart, closes: false, valid: false, match: -1 });
		}
		if (close === open && isRightFlanking(input, closeStart, k, end, start)) {
			const before = closeStart > start ? input.charCodeAt(closeStart - 1) : -1;
			const after = k < end ? input.charCodeAt(k) : -1;
			const invalidUnderscore =
				cc === CC_LOW_LINE && isWordChar(before) && isWordChar(after);
			const index = runs.length;
			runs.push({
				start: closeStart,
				closes: true,
				valid: !invalidUnderscore,
				match: -1
			});
			if (openers.length > 0) {
				const nested = openers[openers.length - 1];
				openers.pop();
				runs[nested].match = index;
			}
		}
	}
	/** @type {MutablyBorrowed<Map<usize, isize>>} */
	const matches = inlineSearch.delimiters;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const next = new Int32Array(runs.length + 1);
	next.fill(-1);
	// Bounded retries retain pairs already registered by a wider range.
	for (let i = runs.length - 1; i >= 0; i--) {
		const run = runs[i];
		if (!matches.has(run.start)) matches.set(run.start, next[i + 1]);
		// Invalid underscore closes balance nested runs but cannot close this run.
		next[i] = run.closes
			? run.valid
				? run.start
				: next[i + 1]
			: run.match === -1
				? -1
				: next[run.match + 1];
	}
	for (const tail of tails) {
		if (!matches.has(tail.start)) matches.set(tail.start, next[tail.after]);
	}
	return next[1];
};

/**
 * Cached comment and delimiter searches within one inline source range.
 * @typedef {{ commentFrom: usize, commentLimit: isize, commentClose: isize, strikethrough?: boolean, delimiters?: Map<usize, isize>, emphasis?: Map<usize, { close: usize, width: usize }>, defines?: (key: string) => boolean, htmlCloses?: Map<string, { from: usize, limit: usize, close: isize }> }} InlineSearch
 */

/**
 * Find one special HTML terminator without rescanning a known suffix.
 * @param {string} input inline source
 * @param {usize} from first content offset
 * @param {usize} end inline boundary
 * @param {string} terminator required closer
 * @param {MutablyBorrowed<InlineSearch>=} search cached searches for this range
 * @returns {isize} the end after the closer, or -1
 */
const readSpecialHtmlEnd = (input, from, end, terminator, search) => {
	let close = -1;
	let cached = false;
	if (search !== undefined && search.htmlCloses !== undefined) {
		const known = search.htmlCloses.get(terminator);
		if (
			known !== undefined &&
			from >= known.from &&
			end <= known.limit &&
			(known.close === -1 || from <= known.close)
		) {
			close = known.close;
			cached = true;
		}
	}
	if (!cached) {
		const offset = input.slice(from, end).indexOf(terminator);
		close = offset === -1 ? -1 : from + offset;
		if (search !== undefined) {
			if (search.htmlCloses === undefined) search.htmlCloses = new Map();
			search.htmlCloses.set(terminator, { from, limit: end, close });
		}
	}
	return close === -1 || close + terminator.length > end
		? -1
		: close + terminator.length;
};

/**
 * A raw inline tag or comment starting at `from`, or -1.
 * @param {string} input source text
 * @param {usize} from index of `<`
 * @param {usize} end where the search stops
 * @param {MutablyBorrowed<InlineSearch>=} search cached comment search for this input
 * @returns {isize} the index after the tag, or -1
 */
const readInlineHtml = (input, from, end, search) => {
	if (input.charCodeAt(from) !== 60) return -1;
	if (input.startsWith("<!--", from)) {
		if (from + 5 <= end && input.startsWith("<!-->", from)) return from + 5;
		if (from + 6 <= end && input.startsWith("<!--->", from)) return from + 6;
		const begin = from + 4;
		let close = -1;
		if (
			search !== undefined &&
			begin >= search.commentFrom &&
			end <= search.commentLimit &&
			(search.commentClose === -1 || begin <= search.commentClose)
		) {
			close = search.commentClose;
		} else {
			for (let i = begin; i + 2 < end; i++) {
				if (
					input.charCodeAt(i) === 45 &&
					input.charCodeAt(i + 1) === 45 &&
					input.charCodeAt(i + 2) === 62
				) {
					close = i;
					break;
				}
			}
			if (search !== undefined) {
				search.commentFrom = begin;
				search.commentLimit = end;
				search.commentClose = close;
			}
		}
		return close === -1 || close + 3 > end ? -1 : close + 3;
	}
	if (input.startsWith("<?", from)) {
		return readSpecialHtmlEnd(input, from + 2, end, "?>", search);
	}
	if (input.startsWith("<![CDATA[", from)) {
		return readSpecialHtmlEnd(input, from + 9, end, "]]>", search);
	}
	// Nothing below fits in the input's last two characters.
	if (from + 2 >= input.length) return -1;
	const declaration = input.charCodeAt(from + 2);
	if (
		input.startsWith("<!", from) &&
		((declaration >= 65 && declaration <= 90) ||
			(declaration >= 97 && declaration <= 122))
	) {
		return readSpecialHtmlEnd(input, from + 3, end, ">", search);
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
		} else if (cc === 60) {
			return -1;
		} else if (cc === 62) {
			return isHtmlTag(input.slice(from, i + 1)) ? i + 1 : -1;
		}
		i++;
	}
	return -1;
};

/**
 * Whether `text` can lazily continue a list-item paragraph (CommonMark).
 * @param {string} text a line's content
 * @returns {boolean} whether it is a lazy continuation
 */
const isLazyListContinuation = (text) =>
	atxHeadingDepth(text) === 0 &&
	readFenceOpen(text) === null &&
	!isThematicBreak(text) &&
	!isHtmlBlockStart(text, true) &&
	!isBlockQuotePrefix(text) &&
	readListMarker(text) === null;

/**
 * Drop continuation indent while retaining partial tabs and source offsets.
 * @param {Borrowed<Line>} line the continuation line
 * @param {i32} columns indent columns to remove
 * @returns {Line} the source-mapped content
 */
const contentLineAfterIndent = (line, columns) => {
	const expanded = expandLineIndent(line);
	return sliceLine(expanded, Math.min(columns, indentEnd(expanded.text)));
};

/**
 * Keep visual padding left inside a first-line tab after its list marker.
 * @param {Borrowed<Line>} line the list's first source line
 * @param {Borrowed<ListMarker>} marker its marker
 * @returns {Line} the source-mapped first content line
 */
const listContentLine = (line, marker) =>
	contentLineAfterIndent(
		sliceLine(line, marker.markerEnd),
		marker.contentColumn - marker.markerEnd
	);

/**
 * Split a GFM table row on unescaped pipes, trimming cell text.
 * @param {string} text a table row line
 * @returns {{ start: usize, end: usize }[] | null} raw cell spans, or null
 */
const splitTableRow = (text) => {
	if (indentWidth(text) > 3) return null;
	let start = indentEnd(text);
	let end = text.length;
	while (end > start && /[ \t]/.test(text.charAt(end - 1))) end--;
	if (text.charAt(start) === "|") start++;
	/** @type {Mutable<{ start: usize, end: usize }[]>} */
	const cells = [];
	/**
	 * @param {usize} stop cell end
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
	return cells;
};

/**
 * Read the alignments in a GFM table delimiter row.
 * @param {string} text a line
 * @returns {("left" | "right" | "center" | null)[] | null} alignments, or null
 */
const readTableAlignRow = (text) => {
	// Reject prose before splitting either the delimiter or the header.
	if (!/^[ \t|:-]+$/.test(text) || !/[|:]/.test(text)) return null;
	// A list item opens before its line can be read as a delimiter row.
	if (readListMarker(text) !== null) return null;
	const cells = splitTableRow(text);
	if (cells === null) return null;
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
	return align.length > 0 ? align : null;
};

/**
 * @param {string} header the line before
 * @param {string} text a possible delimiter row
 * @returns {boolean} whether the two lines open a GFM table
 */
const opensTable = (header, text) => {
	const align = readTableAlignRow(text);
	if (align === null) return false;
	const cells = splitTableRow(header);
	return cells !== null && cells.length === align.length;
};

/**
 * Opaque blocks and paragraph state while emitting a quoted container.
 * @typedef {{ quote: boolean, columns: i32, paragraph: boolean, table: boolean, header: string, fence: ReturnType<typeof readFenceOpen>, fenceLength: usize, html: string | null }} QuoteEmission
 */

/**
 * @param {boolean} quote whether this view removes a quote prefix
 * @param {i32} columns list continuation indent, or zero
 * @returns {QuoteEmission} the initial emission state
 */
const quoteEmission = (quote, columns) => ({
	quote,
	columns,
	paragraph: false,
	table: false,
	header: "",
	fence: null,
	fenceLength: 0,
	html: null
});

/**
 * @param {Borrowed<Line>} line a quoted line
 * @returns {Line} the source-mapped content after its quote marker
 */
const quoteContentLine = (line) => {
	const markerEnd = indentEnd(line.text) + 1;
	const expanded = expandLineIndent(line, markerEnd);
	return sliceLine(
		expanded,
		markerEnd + (expanded.text.charAt(markerEnd) === " " ? 1 : 0)
	);
};

/**
 * Track only the container views needed to keep code and HTML literal.
 * Emission retains the original physical line and its callback offsets.
 * @param {Borrowed<Line>} line content after the outer quote marker
 * @param {MutablyBorrowed<QuoteEmission[]>} states the active nested container views
 * @param {MarkdownDialect=} dialect the Markdown dialect
 * @returns {boolean} whether this line is opaque to inline tokenization
 */
const isLiteralQuotedLine = (line, states, dialect = "commonmark") => {
	let level = 0;
	while (true) {
		/** @type {MutablyBorrowed<QuoteEmission>} */
		const view = states[level];
		if (view.fence !== null || view.html !== null) {
			states.length = level + 1;
			break;
		}
		const child = states[level + 1];
		if (child !== undefined) {
			if (child.quote && isBlockQuotePrefix(line.text)) {
				line = quoteContentLine(line);
			} else if (
				child.quote &&
				states[states.length - 1].paragraph &&
				!isBlankLine(line.text) &&
				isLazyListContinuation(line.text)
			) {
				// A lazy line continues the innermost paragraph without another marker.
				return false;
			} else if (
				!child.quote &&
				(isBlankLine(line.text) ||
					indentWidth(line.text, line.column) >= child.columns)
			) {
				line = contentLineAfterIndent(line, child.columns);
			} else if (
				!child.quote &&
				states[states.length - 1].paragraph &&
				isLazyListContinuation(line.text)
			) {
				// Lazy text stays in the open list paragraph.
				return false;
			} else {
				states.length = level + 1;
				continue;
			}
			level++;
			continue;
		}
		if (isBlockQuotePrefix(line.text)) {
			view.paragraph = false;
			states.push(quoteEmission(true, 0));
			line = quoteContentLine(line);
			level++;
			continue;
		}
		const marker = readListMarker(line.text);
		if (
			marker !== null &&
			!isThematicBreak(line.text) &&
			(!view.paragraph || interruptsParagraph(line.text))
		) {
			view.paragraph = false;
			states.push(quoteEmission(false, marker.contentColumn));
			line = listContentLine(line, marker);
			level++;
			continue;
		}
		if (dialect === "gfm" && isFootnoteDefinitionLine(line.text)) {
			const colon = findLinkLabelEnd(
				line.text,
				indentEnd(line.text),
				line.text.length
			);
			view.paragraph = false;
			states.push(quoteEmission(false, 4));
			line = sliceLine(line, colon + 2);
			line = sliceLine(line, indentEnd(line.text));
			level++;
			continue;
		}
		break;
	}
	/** @type {MutablyBorrowed<QuoteEmission>} */
	const state = states[level];
	const text = line.text;
	if (isBlankLine(text)) {
		state.paragraph = false;
		state.table = false;
		if (state.html === "") state.html = null;
		return state.fence !== null || state.html !== null;
	}
	if (state.fence !== null) {
		if (isFenceClose(text, state.fence.marker, state.fenceLength)) {
			state.fence = null;
		}
		return true;
	}
	if (state.html !== null) {
		if (endsHtmlBlock(state.html, text)) state.html = null;
		return true;
	}
	if (!state.paragraph && indentWidth(text) >= 4) return true;
	state.fence = readFenceOpen(text);
	if (state.fence !== null) {
		state.fenceLength = state.fence.sequenceEnd - indentEnd(text);
		state.paragraph = false;
		return true;
	}
	if (isHtmlBlockStart(text, state.paragraph)) {
		state.html = readHtmlBlockTerminator(text);
		if (endsHtmlBlock(state.html, text)) state.html = null;
		state.paragraph = false;
		return true;
	}
	if (dialect === "gfm") {
		if (state.paragraph && opensTable(state.header, text)) {
			state.table = true;
			state.paragraph = false;
			return false;
		}
		if (state.table && !interruptsParagraph(text, false, dialect)) return false;
		state.table = false;
		state.header = text;
	}
	state.paragraph =
		(!state.paragraph || setextDepth(text) === 0) &&
		atxHeadingDepth(text) === 0 &&
		!isThematicBreak(text);
	return false;
};

/**
 * How many quotes hold the innermost block when blank lines do not end it: a
 * fence, or HTML waiting for its terminator. At 0 a blank line belongs to it.
 * @param {Borrowed<QuoteEmission[]>} states the active nested container views
 * @returns {i32} the quotes around the open block, or -1 without one
 */
const openLiteralQuotes = (states) => {
	const innermost = states[states.length - 1];
	if (
		innermost.fence === null &&
		(innermost.html === null || innermost.html === "")
	) {
		return -1;
	}
	let quotes = 0;
	for (const state of states) {
		if (state.quote) quotes++;
	}
	return quotes;
};

/**
 * Record on a container's line what is open after it. The outermost container
 * tracks it once; the line carries the answer to the containers inside it.
 * @param {MutablyBorrowed<Line>} line the line's content in the container
 * @param {MutablyBorrowed<QuoteEmission[]>} states the container's tracked states
 * @param {MarkdownDialect=} dialect the Markdown dialect
 * @returns {boolean} whether a paragraph is open, so a lazy line may follow
 */
const leavesParagraphOpen = (line, states, dialect) => {
	if (line.openParagraph === undefined) {
		isLiteralQuotedLine(line, states, dialect);
		line.openParagraph = states[states.length - 1].paragraph;
		line.openLiteral = openLiteralQuotes(states);
	}
	return line.openParagraph;
};

/**
 * Markdown's block and inline tokenizer, with per-run state and token handlers.
 * @experimental exposed as `webpack.markdown.syntax.parser.Tokenizer`; unstable API
 */
class Tokenizer {
	constructor() {
		this._source = "";
		/** @type {Line[]} */
		this._lines = [];
		this._lineIndex = 0;
		this._tokenizing = false;
	}

	/**
	 * Prepare a source and its line cursor for tokenization or semantic parsing.
	 * @param {string} input source text
	 * @param {usize=} pos where to start reading
	 * @returns {this} the reset tokenizer
	 */
	reset(input, pos = 0) {
		this._prepare(input, pos);
		return this;
	}

	/**
	 * Point the line cursor at the first line of `input` from `pos`.
	 * @param {string} input source text
	 * @param {usize} pos where to start reading
	 * @returns {void}
	 */
	_prepare(input, pos) {
		this._source = input;
		this._lines = splitLines(input, contentStart(input, pos));
		this._lineIndex = 0;
	}

	/**
	 * Release the current source and line cursor.
	 * @returns {void}
	 */
	_release() {
		this._source = "";
		this._lines = [];
		this._lineIndex = 0;
		this._tokenizing = false;
		closerInput = "";
		// Compiled code compares two equal inputs unit by unit, once a bracket.
		if (linkTexts.input !== null) {
			linkTexts.input = null;
			linkTexts.ends = new Map();
			linkTexts.stoppedAt = -1;
			openBrackets.length = 0;
		}
	}

	/**
	 * Reject a nested run before it can replace the active source and cursor.
	 * @returns {void}
	 */
	_startTokenization() {
		if (this._tokenizing) {
			throw new Error("Markdown tokenizer is already tokenizing");
		}
		this._tokenizing = true;
	}

	/**
	 * Open a token spanning the original source.
	 * @param {string} input original source
	 * @param {i32} type a token kind
	 * @param {usize} start where the token starts
	 * @param {usize} end where the token ends
	 * @returns {void}
	 */
	onEnter(input, type, start, end) {}

	/**
	 * Close a token spanning the original source.
	 * @param {string} input original source
	 * @param {i32} type a token kind
	 * @param {usize} start where the token starts
	 * @param {usize} end where the token ends
	 * @returns {void}
	 */
	onExit(input, type, start, end) {}

	/**
	 * Report a recoverable tokenization problem.
	 * @param {string} input original source
	 * @param {string} code parse problem code
	 * @param {usize} start where the problem starts
	 * @param {usize} end where the problem ends
	 * @param {"error" | "warning"} severity problem severity
	 * @returns {void}
	 */
	onParseError(input, code, start, end, severity) {}

	/**
	 * Tokenize a source and release it even when a handler throws.
	 * @param {string} input source text
	 * @param {usize=} pos where to start reading
	 * @returns {usize} where reading stopped
	 * @throws {Error} when this instance is already tokenizing
	 */
	tokenize(input, pos = 0) {
		this._startTokenization();
		try {
			this.reset(input, pos);
			return this._tokenize();
		} finally {
			this._release();
		}
	}

	/**
	 * Tokenize one inline range and release its source afterwards.
	 * @param {string} input source text
	 * @param {usize} start where the text starts
	 * @param {usize} end where the text ends
	 * @param {MutablyBorrowed<InlineSearch>=} inlineSearch searches shared by this inline range
	 * @returns {void}
	 * @throws {Error} when this instance is already tokenizing
	 */
	tokenizeText(input, start, end, inlineSearch) {
		this._startTokenization();
		try {
			this._source = input;
			this._tokenizeText(start, end, inlineSearch);
		} finally {
			this._release();
		}
	}

	/**
	 * Emit enter then exit for a leaf token.
	 * @param {i32} type a `TokenType`
	 * @param {usize} start where it starts
	 * @param {usize} end where it ends
	 * @returns {void}
	 */
	_leaf(type, start, end) {
		const input = this._source;
		this.onEnter(input, type, start, end);
		this.onExit(input, type, start, end);
	}

	/**
	 * Emit opaque content without interpreting inline Markdown.
	 * @param {usize} start the physical content start
	 * @param {usize} end the physical content end
	 * @returns {void}
	 */
	_tokenizeLiteralText(start, end) {
		const input = this._source;

		this.onEnter(input, TokenType.chunkText, start, end);

		this._leaf(TokenType.data, start, end);

		this.onExit(input, TokenType.chunkText, start, end);
	}

	/**
	 * Tokenize inline (text) content of a paragraph, heading or similar.
	 * @param {usize} start where the text starts
	 * @param {usize} end where it ends
	 * @param {MutablyBorrowed<InlineSearch>=} inlineSearch searches shared by this inline range
	 * @returns {void}
	 */
	_tokenizeText(
		start,
		end,
		inlineSearch = { commentFrom: end, commentLimit: end, commentClose: -1 }
	) {
		const input = this._source;

		this.onEnter(input, TokenType.chunkText, start, end);

		/** @type {{ start: usize, end: usize, tokenStart: usize, kind: i32, close: usize, after: usize }[] | undefined} */
		let stack;
		let i = start;
		let dataStart = start;
		/**
		 * @param {usize} to flush data before `to`
		 * @returns {void}
		 */
		const flushData = (to) => {
			if (to > dataStart) this._leaf(TokenType.data, dataStart, to);
			dataStart = to;
		};
		while (true) {
			if (i >= end) {
				flushData(end);

				this.onExit(input, TokenType.chunkText, start, end);

				const frame = stack === undefined ? undefined : stack.pop();
				if (frame === undefined) break;
				this._leaf(TokenType.attentionSequence, frame.close, frame.after);

				this.onExit(input, frame.kind, frame.tokenStart, frame.after);

				start = frame.start;
				end = frame.end;
				i = frame.after;
				dataStart = i;
				continue;
			}
			const cc = input.charCodeAt(i);
			if (cc === CC_REVERSE_SOLIDUS && i + 1 < end) {
				const next = input.charCodeAt(i + 1);
				if (next === CC_LF || next === CC_CR) {
					flushData(i);
					const crlf = next === CC_CR && input.charCodeAt(i + 2) === CC_LF;
					const breakEnd = i + (crlf ? 3 : 2);
					this._leaf(TokenType.hardBreakEscape, i, breakEnd);
					i = breakEnd;
					dataStart = i;
					continue;
				}
				if (isAsciiPunctuation(next)) {
					flushData(i);
					this._leaf(TokenType.characterEscape, i, i + 2);
					i += 2;
					dataStart = i;
					continue;
				}
			}
			if (
				cc === CC_SPACE &&
				i + 2 < end &&
				input.charCodeAt(i + 1) === CC_SPACE &&
				(input.charCodeAt(i + 2) === CC_LF || input.charCodeAt(i + 2) === CC_CR)
			) {
				flushData(i);
				let breakEnd = i + 3;
				if (
					input.charCodeAt(i + 2) === CC_CR &&
					input.charCodeAt(i + 3) === CC_LF
				) {
					breakEnd = i + 4;
				}
				this._leaf(TokenType.hardBreakTrailing, i, breakEnd);
				i = breakEnd;
				dataStart = i;
				continue;
			}
			if (cc === CC_LESS_THAN) {
				const auto = readAutolink(input, i, end);
				if (auto !== null) {
					flushData(i);

					this.onEnter(input, TokenType.autolink, i, auto.end);

					this._leaf(
						auto.email ? TokenType.autolinkEmail : TokenType.autolinkProtocol,
						auto.urlStart,
						auto.urlEnd
					);

					this.onExit(input, TokenType.autolink, i, auto.end);

					i = auto.end;
					dataStart = i;
					continue;
				}
				const htmlEnd = readInlineHtml(input, i, end, inlineSearch);
				if (htmlEnd !== -1) {
					flushData(i);
					this._leaf(TokenType.htmlText, i, htmlEnd);
					i = htmlEnd;
					dataStart = i;
					continue;
				}
			}
			if (cc === CC_GRAVE_ACCENT) {
				flushData(i);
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
						this.onEnter(input, TokenType.codeText, i, k);

						this._leaf(TokenType.codeTextSequence, i, j);
						if (closeStart > j) {
							this._leaf(TokenType.codeTextData, j, closeStart);
						}
						this._leaf(TokenType.codeTextSequence, closeStart, k);

						this.onExit(input, TokenType.codeText, i, k);

						i = k;
						dataStart = i;
						closed = true;
						break;
					}
				}
				if (!closed) {
					this._leaf(TokenType.data, i, j);
					i = j;
					dataStart = i;
				}
				continue;
			}
			if (cc === CC_ASTERISK || cc === CC_LOW_LINE) {
				const pair = findEmphasis(
					input,
					i,
					start,
					end,
					inlineSearch,
					noBracketLinks
				);
				if (pair !== null) {
					flushData(i);
					const { width } = pair;
					const kind = width === 2 ? TokenType.strong : TokenType.emphasis;
					const tokenEnd = pair.close + width;

					this.onEnter(input, kind, i, tokenEnd);

					this._leaf(TokenType.attentionSequence, i, i + width);
					if (stack === undefined) stack = [];
					stack.push({
						start,
						end,
						tokenStart: i,
						kind,
						close: pair.close,
						after: tokenEnd
					});
					start = i + width;
					end = pair.close;
					i = start;
					dataStart = i;

					this.onEnter(input, TokenType.chunkText, start, end);

					continue;
				}
			}
			if (
				cc === CC_LEFT_SQUARE ||
				(cc === 33 && input.charCodeAt(i + 1) === CC_LEFT_SQUARE)
			) {
				const image = cc === 33;
				const labelStart = image ? i + 1 : i;
				flushData(i);
				const labelEnd = findLinkTextEnd(input, labelStart, end);
				if (
					labelEnd !== -1 &&
					labelEnd < end &&
					input.charCodeAt(labelEnd + 1) === CC_LEFT_PARENTHESIS
				) {
					const resource = readResource(input, labelEnd + 1, end);
					if (resource !== null) {
						const linkEnd = resource.end;

						this.onEnter(
							input,
							image ? TokenType.labelImage : TokenType.link,
							i,
							linkEnd
						);

						if (image) {
							this._leaf(TokenType.labelMarker, i, i + 1);
						}

						this.onEnter(input, TokenType.labelLink, labelStart, labelEnd + 1);

						this._leaf(TokenType.labelMarker, labelStart, labelStart + 1);

						this.onEnter(input, TokenType.labelText, labelStart + 1, labelEnd);

						if (labelEnd > labelStart + 1) {
							this._tokenizeText(labelStart + 1, labelEnd);
						}

						this.onExit(input, TokenType.labelText, labelStart + 1, labelEnd);

						this._leaf(TokenType.labelMarker, labelEnd, labelEnd + 1);

						this.onExit(input, TokenType.labelLink, labelStart, labelEnd + 1);

						this.onEnter(input, TokenType.resource, labelEnd + 1, linkEnd);

						this._leaf(
							TokenType.resourceDestination,
							resource.urlStart,
							resource.urlEnd
						);
						if (resource.titleStart !== -1) {
							this._leaf(
								TokenType.resourceTitle,
								resource.titleStart,
								/** @type {usize} */ (resource.titleEnd)
							);
						}

						this.onExit(input, TokenType.resource, labelEnd + 1, linkEnd);

						this.onExit(
							input,
							image ? TokenType.labelImage : TokenType.link,
							i,
							linkEnd
						);

						i = linkEnd;
						dataStart = i;
						continue;
					}
				}
			}
			i++;
		}
	}

	/**
	 * Tokenize one list whose items share `list`'s marker kind.
	 * Nested lists are tokenized relative to each item's content column.
	 * @param {Line[]} lines document lines
	 * @param {usize} start first list item line
	 * @param {usize} end one past the last line that may belong here
	 * @param {{ ordered: boolean, markerIndent: i32, contentColumn: i32, markerEnd: usize, contentIndex: usize, value: i32, marker: string }} list the opening marker
	 * @returns {usize} the first line after the list
	 */
	_tokenizeListBlock(lines, start, end, list) {
		const input = this._source;
		const kind = list.ordered ? TokenType.listOrdered : TokenType.listUnordered;
		/** @type {usize[]} item start indexes */
		const itemStarts = [];
		/** @type {usize[]} inclusive item end indexes */
		const itemEnds = [];
		let item = start;
		while (item < end) {
			const itemLine = lines[item];
			if (isThematicBreak(itemLine.text)) break;
			if (isBlankLine(itemLine.text)) {
				let k = item + 1;
				while (k < end && isBlankLine(lines[k].text)) k++;
				if (k >= end) break;
				const sibling = readListMarker(lines[k].text);
				if (
					sibling !== null &&
					!isThematicBreak(lines[k].text) &&
					sibling.ordered === list.ordered &&
					sibling.marker === list.marker &&
					indentWidth(lines[k].text) === sibling.markerIndent
				) {
					item = k;
					continue;
				}
				break;
			}
			const itemMarker = readListMarker(itemLine.text);
			if (
				itemMarker === null ||
				itemMarker.ordered !== list.ordered ||
				itemMarker.marker !== list.marker ||
				indentWidth(itemLine.text) !== itemMarker.markerIndent
			) {
				break;
			}
			const firstLine = listContentLine(itemLine, itemMarker);
			const firstContent = firstLine.text;
			const states = [quoteEmission(false, 0)];
			const tracked = firstLine.openParagraph !== undefined;
			let openParagraph = leavesParagraphOpen(firstLine, states);
			let openLiteral = firstLine.openLiteral;
			let itemEnd = item;
			let look = item + 1;
			while (look < end) {
				const cont = lines[look];
				if (isBlankLine(cont.text)) {
					if (look === item + 1 && isBlankLine(firstContent)) break;
					let k = look + 1;
					while (k < end && isBlankLine(lines[k].text)) k++;
					// A fence or HTML block still open holds the blank lines after it.
					openParagraph = false;
					if (openLiteral === 0) {
						itemEnd = k - 1;
						look = k;
						continue;
					}
					if (!tracked) isLiteralQuotedLine(cont, states);
					if (k >= end) break;
					const sibling = readListMarker(lines[k].text);
					if (
						sibling !== null &&
						sibling.ordered === list.ordered &&
						sibling.marker === list.marker &&
						sibling.markerIndent < itemMarker.contentColumn &&
						indentWidth(lines[k].text) === sibling.markerIndent
					) {
						break;
					}
					if (
						indentWidth(lines[k].text, lines[k].column) >=
						itemMarker.contentColumn
					) {
						itemEnd = k - 1;
						look = k;
						continue;
					}
					break;
				}
				const nested = readListMarker(cont.text);
				if (
					nested !== null &&
					nested.ordered === list.ordered &&
					nested.marker === list.marker &&
					nested.markerIndent < itemMarker.contentColumn &&
					indentWidth(cont.text) === nested.markerIndent
				) {
					break;
				}
				if (indentWidth(cont.text, cont.column) >= itemMarker.contentColumn) {
					const content = contentLineAfterIndent(
						cont,
						itemMarker.contentColumn
					);
					openParagraph = leavesParagraphOpen(content, states);
					openLiteral = content.openLiteral;
					// Lists nested in this one read the line's own copy.
					cont.openParagraph = openParagraph;
					cont.openLiteral = openLiteral;
					itemEnd = look;
					look++;
					continue;
				}
				if (openParagraph && isLazyListContinuation(cont.text)) {
					itemEnd = look;
					look++;
					continue;
				}
				break;
			}
			itemStarts.push(item);
			itemEnds.push(itemEnd);
			item = itemEnd + 1;
		}
		if (itemStarts.length === 0) return start;
		const blockEnd = lines[itemEnds[itemEnds.length - 1]].eol;

		this.onEnter(input, kind, lines[start].start, blockEnd);

		for (let s = 0; s < itemStarts.length; s++) {
			const itemIndex = itemStarts[s];
			const itemEnd = itemEnds[s];
			const itemLine = lines[itemIndex];
			const itemMarker =
				/** @type {NonNullable<ReturnType<typeof readListMarker>>} */ (
					readListMarker(itemLine.text)
				);
			const indent = indentEnd(itemLine.text);

			this.onEnter(
				input,
				TokenType.listItem,
				itemLine.start,
				lines[itemEnd].eol
			);

			this.onEnter(
				input,
				TokenType.listItemPrefix,
				lineOffset(itemLine, indent),
				lineOffset(itemLine, itemMarker.markerEnd)
			);

			if (itemMarker.ordered) {
				this._leaf(
					TokenType.listItemValue,
					lineOffset(itemLine, indent),
					lineOffset(itemLine, itemMarker.markerEnd - 1)
				);
			}
			this._leaf(
				TokenType.listItemMarker,
				lineOffset(itemLine, itemMarker.markerEnd - 1),
				lineOffset(itemLine, itemMarker.markerEnd)
			);

			this.onExit(
				input,
				TokenType.listItemPrefix,
				lineOffset(itemLine, indent),
				lineOffset(itemLine, itemMarker.markerEnd)
			);

			let c = itemIndex + 1;
			const relativeStart = c;
			const firstLine = listContentLine(itemLine, itemMarker);
			const firstContent = firstLine.text;
			let fence = readFenceOpen(firstContent);
			let fenceLength =
				fence === null ? 0 : fence.sequenceEnd - indentEnd(firstContent);
			/** @type {string | undefined} */
			let html =
				fence === null && isHtmlBlockStart(firstContent)
					? readHtmlBlockTerminator(firstContent)
					: undefined;
			const firstOpaque =
				fence !== null || html !== undefined || indentWidth(firstContent) >= 4;
			if (html !== undefined && endsHtmlBlock(html, firstContent)) {
				html = undefined;
			}
			let emissionParagraph =
				!isBlankLine(firstContent) &&
				!firstOpaque &&
				fence === null &&
				atxHeadingDepth(firstContent) === 0 &&
				!isThematicBreak(firstContent) &&
				!isHtmlBlockStart(firstContent) &&
				!isBlockQuotePrefix(firstContent) &&
				readListMarker(firstContent) === null;
			const firstStart = firstLine.start;
			if (firstStart < itemLine.end && !isBlankLine(firstContent)) {
				const emit = firstOpaque
					? this._tokenizeLiteralText
					: this._tokenizeText;
				emit.call(this, firstStart, itemLine.end);
			}
			/** @type {Line[] | undefined} one logical view shared by nested siblings */
			let relative;
			while (c <= itemEnd) {
				const cont = lines[c];
				if (isBlankLine(cont.text)) {
					emissionParagraph = false;
					if (html === "") html = undefined;
					this._leaf(TokenType.lineEndingBlank, cont.start, cont.eol);
					c++;
					continue;
				}
				const nestedLine = contentLineAfterIndent(
					cont,
					itemMarker.contentColumn
				);
				let opaque =
					fence !== null ||
					html !== undefined ||
					(!emissionParagraph &&
						indentWidth(nestedLine.text, nestedLine.column) >= 4);
				if (fence !== null) {
					if (isFenceClose(nestedLine.text, fence.marker, fenceLength)) {
						fence = null;
					}
				} else {
					if (html === undefined) {
						fence = readFenceOpen(nestedLine.text);
						if (fence !== null) {
							opaque = true;
							fenceLength = fence.sequenceEnd - indentEnd(nestedLine.text);
						} else if (isHtmlBlockStart(nestedLine.text, emissionParagraph)) {
							opaque = true;
							html = readHtmlBlockTerminator(nestedLine.text);
						}
					}
					if (html !== undefined && endsHtmlBlock(html, nestedLine.text)) {
						html = undefined;
					}
				}
				const setext =
					!opaque &&
					emissionParagraph &&
					indentWidth(cont.text, cont.column) >= itemMarker.contentColumn &&
					setextDepth(nestedLine.text) !== 0;
				emissionParagraph =
					!opaque &&
					!setext &&
					atxHeadingDepth(nestedLine.text) === 0 &&
					!isThematicBreak(nestedLine.text) &&
					!isHtmlBlockStart(nestedLine.text, emissionParagraph) &&
					!isBlockQuotePrefix(nestedLine.text) &&
					readListMarker(nestedLine.text) === null;
				// A possible setext underline belongs to its preceding content.
				if (
					!opaque &&
					indentWidth(cont.text, cont.column) >= itemMarker.contentColumn &&
					isThematicBreak(nestedLine.text) &&
					!setext
				) {
					this._leaf(TokenType.thematicBreak, nestedLine.start, cont.eol);
					c++;
					continue;
				}
				const nested =
					!opaque &&
					indentWidth(cont.text, cont.column) >= itemMarker.contentColumn
						? readListMarker(nestedLine.text)
						: null;
				if (nested !== null) {
					if (relative === undefined) {
						relative = lines
							.slice(relativeStart, itemEnd + 1)
							.map((line) =>
								contentLineAfterIndent(line, itemMarker.contentColumn)
							);
					}
					c =
						relativeStart +
						this._tokenizeListBlock(
							relative,
							c - relativeStart,
							relative.length,
							nested
						);
					continue;
				}
				const textStart = contentLineAfterIndent(
					cont,
					itemMarker.contentColumn
				).start;
				if (textStart < cont.end) {
					const emit = opaque ? this._tokenizeLiteralText : this._tokenizeText;
					emit.call(this, textStart, cont.end);
				}
				c++;
			}

			this.onExit(
				input,
				TokenType.listItem,
				itemLine.start,
				lines[itemEnd].eol
			);

			if (s + 1 < itemStarts.length) {
				for (let gap = itemEnd + 1; gap < itemStarts[s + 1]; gap++) {
					const blank = lines[gap];
					this._leaf(TokenType.lineEndingBlank, blank.start, blank.eol);
				}
			}
		}

		this.onExit(input, kind, lines[start].start, blockEnd);

		return itemEnds[itemEnds.length - 1] + 1;
	}

	/**
	 * Scan the prepared source through its block and inline content.
	 * @returns {usize} where reading stopped
	 */
	_tokenize() {
		const input = this._source;
		const lines = this._lines;
		while (this._lineIndex < lines.length) {
			const line = lines[this._lineIndex];
			if (isBlankLine(line.text)) {
				this._leaf(TokenType.lineEndingBlank, line.start, line.eol);
				this._lineIndex++;
				continue;
			}
			const fence = readFenceOpen(line.text);
			if (fence !== null) {
				let j = this._lineIndex + 1;
				while (
					j < lines.length &&
					!isFenceClose(
						lines[j].text,
						fence.marker,
						fence.sequenceEnd - indentEnd(line.text)
					)
				) {
					j++;
				}
				const close = j < lines.length ? lines[j] : null;
				const blockEnd =
					close !== null ? close.eol : lines[lines.length - 1].eol;

				this.onEnter(input, TokenType.codeFenced, line.start, blockEnd);

				this.onEnter(input, TokenType.codeFencedFence, line.start, line.eol);

				this._leaf(
					TokenType.codeFencedFenceSequence,
					line.start + indentEnd(line.text),
					line.start + fence.sequenceEnd
				);
				if (fence.info) {
					this._leaf(
						TokenType.codeFencedFenceInfo,
						line.start + fence.sequenceEnd,
						line.end
					);
				}

				this.onExit(input, TokenType.codeFencedFence, line.start, line.eol);

				if (j > this._lineIndex + 1) {
					this._leaf(
						TokenType.codeFencedValue,
						lines[this._lineIndex + 1].start,
						close !== null ? close.start : blockEnd
					);
				}
				if (close !== null) {
					this.onEnter(
						input,
						TokenType.codeFencedFence,
						close.start,
						close.eol
					);

					this._leaf(
						TokenType.codeFencedFenceSequence,
						close.start + indentEnd(close.text),
						close.end
					);

					this.onExit(input, TokenType.codeFencedFence, close.start, close.eol);
				}

				this.onExit(input, TokenType.codeFenced, line.start, blockEnd);

				if (close === null) {
					this.onParseError(
						input,
						"unclosed-code-fence",
						line.start,
						blockEnd,
						"error"
					);
				}
				this._lineIndex = close !== null ? j + 1 : lines.length;
				continue;
			}
			if (isHtmlBlockStart(line.text)) {
				const terminator = readHtmlBlockTerminator(line.text);
				let j = this._lineIndex + 1;
				if (terminator === "") {
					while (j < lines.length && !isBlankLine(lines[j].text)) j++;
				} else {
					while (
						j < lines.length &&
						!endsHtmlBlock(terminator, lines[j - 1].text)
					) {
						j++;
					}
				}
				const blockEnd = lines[j - 1].eol;
				this._leaf(TokenType.htmlFlow, line.start, blockEnd);
				this._lineIndex = j;
				continue;
			}
			if (isThematicBreak(line.text)) {
				this._leaf(TokenType.thematicBreak, line.start, line.eol);
				this._lineIndex++;
				continue;
			}
			const depth = atxHeadingDepth(line.text);
			if (depth !== 0) {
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
						input.charCodeAt(textEnd - 1) === CC_TAB ||
						input.charCodeAt(textEnd - 1) === CC_NUMBER_SIGN)
				) {
					if (input.charCodeAt(textEnd - 1) === CC_NUMBER_SIGN) {
						let k = textEnd - 1;
						while (k >= textStart && input.charCodeAt(k) === CC_NUMBER_SIGN) {
							k--;
						}
						if (
							k === textStart - 1 ||
							input.charCodeAt(k) === CC_SPACE ||
							input.charCodeAt(k) === CC_TAB
						) {
							textEnd = k + 1;
							while (
								textEnd > textStart &&
								(input.charCodeAt(textEnd - 1) === CC_SPACE ||
									input.charCodeAt(textEnd - 1) === CC_TAB)
							) {
								textEnd--;
							}
						}
						break;
					}
					textEnd--;
				}

				this.onEnter(input, TokenType.atxHeading, line.start, line.eol);

				this._leaf(TokenType.atxHeadingSequence, line.start + indent, seqEnd);
				if (textEnd > textStart) {
					this.onEnter(input, TokenType.atxHeadingText, textStart, textEnd);

					this._tokenizeText(textStart, textEnd);

					this.onExit(input, TokenType.atxHeadingText, textStart, textEnd);
				}

				this.onExit(input, TokenType.atxHeading, line.start, line.eol);

				this._lineIndex++;
				continue;
			}
			if (isBlockQuotePrefix(line.text)) {
				let j = this._lineIndex;
				const scanStates = [quoteEmission(false, 0)];
				while (j < lines.length) {
					const next = lines[j];
					if (isBlockQuotePrefix(next.text)) {
						isLiteralQuotedLine(quoteContentLine(next), scanStates);
						j++;
						continue;
					}
					if (!isBlankLine(next.text)) {
						if (
							!scanStates[scanStates.length - 1].paragraph ||
							!isLazyListContinuation(next.text)
						) {
							break;
						}
						j++;
						continue;
					}
					let k = j + 1;
					while (k < lines.length && isBlankLine(lines[k].text)) k++;
					if (k < lines.length && isBlockQuotePrefix(lines[k].text)) {
						scanStates.length = 1;
						scanStates[0] = quoteEmission(false, 0);
						j = k;
						continue;
					}
					break;
				}
				const blockEnd = lines[j - 1].eol;

				this.onEnter(input, TokenType.blockQuote, line.start, blockEnd);

				const states = [quoteEmission(false, 0)];
				for (let q = this._lineIndex; q < j; q++) {
					const quoted = lines[q];
					if (isBlankLine(quoted.text)) {
						states.length = 1;
						states[0] = quoteEmission(false, 0);
						this._leaf(TokenType.lineEndingBlank, quoted.start, quoted.eol);
						continue;
					}
					if (!isBlockQuotePrefix(quoted.text)) {
						this._tokenizeText(quoted.start, quoted.end);
						continue;
					}
					const indent = indentEnd(quoted.text);
					let content = indent + 1;
					if (
						content < quoted.text.length &&
						(quoted.text.charCodeAt(content) === CC_SPACE ||
							quoted.text.charCodeAt(content) === CC_TAB)
					) {
						content++;
					}
					this._leaf(
						TokenType.blockQuotePrefix,
						quoted.start + indent,
						quoted.start + content
					);
					const literal = isLiteralQuotedLine(quoteContentLine(quoted), states);
					if (quoted.start + content < quoted.end) {
						const emit = literal
							? this._tokenizeLiteralText
							: this._tokenizeText;
						emit.call(this, quoted.start + content, quoted.end);
					}
				}

				this.onExit(input, TokenType.blockQuote, line.start, blockEnd);

				this._lineIndex = j;
				continue;
			}
			if (indentWidth(line.text, line.column) >= 4) {
				let j = this._lineIndex;
				while (j < lines.length) {
					const next = lines[j];
					if (isBlankLine(next.text)) {
						let k = j + 1;
						while (k < lines.length && isBlankLine(lines[k].text)) k++;
						if (
							k >= lines.length ||
							indentWidth(lines[k].text, lines[k].column) < 4
						) {
							break;
						}
						j = k;
						continue;
					}
					if (indentWidth(next.text, next.column) < 4) break;
					j++;
				}
				this._leaf(TokenType.codeIndented, line.start, lines[j - 1].eol);
				this._lineIndex = j;
				continue;
			}
			const list = readListMarker(line.text);
			if (list !== null && indentWidth(line.text) === list.markerIndent) {
				this._lineIndex = this._tokenizeListBlock(
					lines,
					this._lineIndex,
					lines.length,
					list
				);
				continue;
			}
			let j = this._lineIndex + 1;
			let underline = 0;
			while (j < lines.length) {
				const next = lines[j];
				if (isBlankLine(next.text)) break;
				underline = setextDepth(next.text);
				if (underline !== 0) break;
				if (interruptsParagraph(next.text)) break;
				underline = 0;
				j++;
			}
			if (underline !== 0) {
				const headEnd = lines[j].eol;

				this.onEnter(input, TokenType.setextHeading, line.start, headEnd);

				this._tokenizeText(line.start, lines[j - 1].end);
				this._leaf(TokenType.setextHeadingLine, lines[j].start, lines[j].eol);

				this.onExit(input, TokenType.setextHeading, line.start, headEnd);

				this._lineIndex = j + 1;
				continue;
			}
			const paraEnd = lines[j - 1].eol;

			this.onEnter(input, TokenType.paragraph, line.start, paraEnd);

			this._tokenizeText(line.start, lines[j - 1].end);

			this.onExit(input, TokenType.paragraph, line.start, paraEnd);

			this._lineIndex = j;
		}
		return input.length;
	}
}

/**
 * Adapt token handlers to the callback object accepted by `tokenize`.
 */
class CallbackTokenizer extends Tokenizer {
	/**
	 * @param {MarkdownTokenCallbacks} callbacks token callbacks
	 */
	constructor(callbacks) {
		super();
		this._callbacks = callbacks;
	}

	/**
	 * Open a token spanning the original source.
	 * @param {string} input original source
	 * @param {i32} type a token kind
	 * @param {usize} start where the token starts
	 * @param {usize} end where the token ends
	 * @returns {void}
	 */
	onEnter(input, type, start, end) {
		const callbacks = this._callbacks;
		if (callbacks.enter !== undefined) callbacks.enter(input, type, start, end);
	}

	/**
	 * Close a token spanning the original source.
	 * @param {string} input original source
	 * @param {i32} type a token kind
	 * @param {usize} start where the token starts
	 * @param {usize} end where the token ends
	 * @returns {void}
	 */
	onExit(input, type, start, end) {
		const callbacks = this._callbacks;
		if (callbacks.exit !== undefined) callbacks.exit(input, type, start, end);
	}

	/**
	 * Report a recoverable tokenization problem.
	 * @param {string} input original source
	 * @param {string} code parse problem code
	 * @param {usize} start where the problem starts
	 * @param {usize} end where the problem ends
	 * @param {"error" | "warning"} severity problem severity
	 * @returns {void}
	 */
	onParseError(input, code, start, end, severity) {
		const callbacks = this._callbacks;
		if (callbacks.parseError !== undefined) {
			callbacks.parseError(input, code, start, end, severity);
		}
	}
}

/**
 * Read markdown tokens from `pos` to the end, firing enter/exit like micromark.
 * @experimental exposed as `webpack.markdown.syntax.parser.tokenize`; unstable API
 * @param {string} input source text
 * @param {usize=} pos where to start reading
 * @param {MarkdownTokenCallbacks=} callbacks what to call for each token
 * @returns {usize} where reading stopped
 */
const tokenize = (input, pos = 0, callbacks = {}) =>
	new CallbackTokenizer(callbacks).tokenize(input, pos);

/**
 * Tokenize inline (text) content of a paragraph, heading or similar.
 * @param {string} input the source
 * @param {usize} start where the text starts
 * @param {usize} end where it ends
 * @param {MarkdownTokenCallbacks} callbacks the callbacks
 * @param {MutablyBorrowed<InlineSearch>=} inlineSearch searches shared by this inline range
 * @returns {void}
 */
const tokenizeText = (input, start, end, callbacks, inlineSearch) =>
	new CallbackTokenizer(callbacks).tokenizeText(
		input,
		start,
		end,
		inlineSearch
	);

module.exports = {
	CC_ASTERISK,
	CC_CR,
	CC_DIGIT_0,
	CC_DIGIT_9,
	CC_FULL_STOP,
	CC_GRAVE_ACCENT,
	CC_GREATER_THAN,
	CC_HYPHEN_MINUS,
	CC_LEFT_PARENTHESIS,
	CC_LEFT_SQUARE,
	CC_LESS_THAN,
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
	interruptsParagraph,
	isAsciiPunctuation,
	isBlankLine,
	isBlockQuotePrefix,
	isFenceClose,
	isFootnoteDefinitionLine,
	isHtmlBlockStart,
	isHtmlTag,
	isLazyListContinuation,
	isLeftFlanking,
	isLiteralQuotedLine,
	isMarkdownWhitespace,
	isThematicBreak,
	isWordChar,
	leavesParagraphOpen,
	lineOffset,
	listContentIndex,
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
	tokenize,
	tokenizeText,
	unchangedLine
};
