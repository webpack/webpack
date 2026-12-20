/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore malignmark

const {
	fill,
	group,
	hardline,
	ifBreak,
	indent,
	join,
	line,
	printDoc,
	softline
} = require("../util/printDoc");
const {
	HTML_ATTRIBUTES,
	HTML_ELEMENTS,
	MATHML_TEXT_INTEGRATION,
	SRCSET_ATTRIBUTES,
	TOKEN_LIST_ATTRIBUTES,
	VOID
} = require("./data");
const {
	asciiLowercase,
	attributeQuote,
	collapseWhitespaceRuns,
	decodeEntities,
	escapeAttribute,
	isEventHandlerAttribute,
	isFormatIgnored,
	parseSrcset,
	stripAsciiWhitespace
} = require("./syntax-core");
const { QUOTE_NONE, tokenize, tokenizeXml } = require("./syntax-tokenizer");

/** @import { Doc, LayoutOptions } from "../util/printDoc.js" */
/** @typedef {{ text: string, document: Doc, groupId?: symbol }} Layout */

const WHITESPACE_REGEXP = /[\t\n\r\f ]/;
const LINE_TERMINATOR_REGEXP = /[\r\n\u2028\u2029]/;
const CANONICAL_OPEN_TAG_REGEXP =
	/^<[A-Za-z_][A-Za-z0-9_:.-]*(?: [A-Za-z_:][A-Za-z0-9_:.-]*=(?:"[^"]*"|'[^']*'))+\/?>$/;
const TEMPLATE_REGEXP = /\{[{%]|\$\{|\[\[|#\{/;
const QUOTE_REFERENCE_REGEXP = /&(?:quot|apos);/g;

/**
 * @param {string} raw authored value
 * @returns {string} named quote references decoded; numeric references retained
 */
const namedQuotes = (raw) =>
	raw.replace(QUOTE_REFERENCE_REGEXP, (reference) =>
		decodeEntities(reference, true)
	);

/**
 * @param {string} raw authored value
 * @param {string} quote chosen delimiter
 * @returns {string} value with quote references normalized and other references retained
 */
const quoteContents = (raw, quote) =>
	namedQuotes(raw).replace(
		quote === '"' ? /"/g : /'/g,
		quote === '"' ? "&quot;" : "&#39;"
	);

/**
 * @param {string} raw authored value
 * @param {string=} quote fixed delimiter for an embedded language
 * @returns {Layout} quoted value
 */
const quotedValue = (
	raw,
	quote = String.fromCharCode(attributeQuote(namedQuotes(raw), '"'))
) => {
	const text = `${quote}${quoteContents(raw, quote)}${quote}`;
	return { text, document: text };
};

/**
 * @param {string[]} flat flat entries
 * @param {string[]} broken entries with alignment
 * @param {string} separator flat separator
 * @param {string} terminator broken entry terminator
 * @returns {Layout} an attribute value with breaks inside its quotes
 */
const listValue = (flat, broken, separator, terminator) => {
	const raw = flat.join(separator);
	const quote = String.fromCharCode(attributeQuote(namedQuotes(raw), '"'));
	const entries = flat.map((entry, index) =>
		ifBreak(
			`${quoteContents(broken[index], quote)}${index + 1 < flat.length || terminator === ";" ? terminator : ""}`,
			quoteContents(entry, quote)
		)
	);
	return {
		text: `${quote}${quoteContents(raw, quote)}${quote}`,
		document: [
			quote,
			group([
				indent([softline, join(ifBreak(line, separator), entries)]),
				softline
			]),
			quote
		]
	};
};

/**
 * @param {string} raw permission-policy value
 * @returns {Layout} normalized directives or the original uncertain value
 */
const permissionValue = (raw) => {
	const value = decodeEntities(raw, true);
	/** @type {string[]} */
	const directives = [];
	for (const directive of value.split(";")) {
		const trimmed = stripAsciiWhitespace(directive);
		if (trimmed === "") continue;
		const tokens = trimmed.split(/[\t\n\r\f ]+/);
		if (
			tokens.some(
				(token) => token.includes("'") && !/^'[^'\t\n\r\f ]*'$/.test(token)
			)
		) {
			return quotedValue(raw);
		}
		directives.push(escapeAttribute(tokens.join(" "), 34, false));
	}
	return directives.length === 0
		? quotedValue("")
		: listValue(directives, directives, "; ", ";");
};

/**
 * @param {string} raw srcset value
 * @returns {Layout} parsed candidates or the original uncertain value
 */
const sourceSetValue = (raw) => {
	/** @type {ReturnType<typeof parseSrcset>} */
	let parsed;
	try {
		parsed = parseSrcset(raw);
	} catch (_error) {
		return quotedValue(raw);
	}
	/** @type {{ url: string, descriptor: string, decimal: number }[]} */
	const candidates = [];
	let urlWidth = 0;
	let decimalWidth = 0;
	for (let i = 0; i < parsed.length; i++) {
		const url = parsed[i][0];
		let descriptor = raw.slice(
			parsed[i][2],
			i + 1 < parsed.length ? parsed[i + 1][1] : raw.length
		);
		const comma = descriptor.indexOf(",");
		if (comma !== -1) descriptor = descriptor.slice(0, comma);
		descriptor = stripAsciiWhitespace(descriptor);
		if (
			descriptor !== "" &&
			!/^(?:\d+w|(?:\d+(?:\.\d+)?|\.\d+)x)$/.test(descriptor)
		) {
			return quotedValue(raw);
		}
		const dot = descriptor.indexOf(".");
		const decimal = dot === -1 ? Math.max(0, descriptor.length - 1) : dot;
		urlWidth = Math.max(urlWidth, url.length);
		decimalWidth = Math.max(decimalWidth, decimal);
		candidates.push({ url, descriptor, decimal });
	}
	const flat = candidates.map(({ url, descriptor }) =>
		descriptor === "" ? url : `${url} ${descriptor}`
	);
	const broken = candidates.map(({ url, descriptor, decimal }) =>
		descriptor === ""
			? url
			: `${url}${" ".repeat(urlWidth - url.length + 1 + decimalWidth - decimal)}${descriptor}`
	);
	return listValue(flat, broken, ", ", ",");
};

/**
 * @param {string} element HTML element name
 * @param {string} name attribute name
 * @param {string} raw raw value
 * @param {string=} quote fixed delimiter for an embedded language
 * @returns {Layout} its value layout
 */
const attributeValue = (element, name, raw, quote) => {
	if (TEMPLATE_REGEXP.test(raw)) return quotedValue(raw);
	const on = TOKEN_LIST_ATTRIBUTES.get(name);
	if (
		on !== undefined &&
		(on === null || on.has(element)) &&
		stripAsciiWhitespace(raw) !== ""
	) {
		return quotedValue(collapseWhitespaceRuns(stripAsciiWhitespace(raw)));
	}
	const scope = HTML_ATTRIBUTES.get(name);
	if (
		SRCSET_ATTRIBUTES.has(name) &&
		scope !== undefined &&
		(scope === null || scope.has(element))
	) {
		return sourceSetValue(raw);
	}
	if (element === "iframe" && name === "allow") return permissionValue(raw);
	return quotedValue(raw, quote);
};

/**
 * @param {string} source serialized start tag
 * @param {boolean} html whether it belongs to the HTML namespace
 * @param {boolean=} hug whether brackets stay attached to adjacent text
 * @param {symbol=} groupId a depth-local opening tag group
 * @returns {Layout} flat serialization and tag document
 */
const createStartTag = (source, html, hug, groupId) => {
	const head = /^<([A-Za-z][A-Za-z0-9_:.-]*)(?=[\t\n\r\f />])/.exec(source);
	if (head === null) return { text: source, document: source };
	const lower = asciiLowercase(head[1]);
	const known = html && HTML_ELEMENTS.has(lower);
	const opener = `<${known ? lower : head[1]}`;
	/** @type {string[]} */
	const attributes = [];
	/** @type {Doc[]} */
	const documents = [];
	let last = head[0].length;
	let closer = "";
	let error = false;
	let multiline = false;
	tokenize(source, 0, {
		attribute: (input, nameStart, nameEnd, valueStart, valueEnd, quote) => {
			if (!/^[\t\n\r\f ]+$/.test(input.slice(last, nameStart))) error = true;
			const sourceName = input.slice(nameStart, nameEnd);
			if (!/^[A-Za-z_:][A-Za-z0-9_:.-]*$/.test(sourceName)) error = true;
			const name = asciiLowercase(sourceName);
			const scope = HTML_ATTRIBUTES.get(name);
			const printedName =
				known &&
				(scope === null ||
					(scope !== undefined && scope.has(lower)) ||
					name.startsWith("data-") ||
					name.startsWith("aria-"))
					? name
					: sourceName;
			if (valueStart === -1) {
				attributes.push(printedName);
				documents.push(printedName);
			} else {
				const raw = input.slice(valueStart, valueEnd);
				const delimiter =
					name === "style" || isEventHandlerAttribute(lower, name)
						? '"'
						: undefined;
				const value = html
					? attributeValue(lower, name, raw, delimiter)
					: quotedValue(raw, delimiter);
				attributes.push(`${printedName}=${value.text}`);
				documents.push([`${printedName}=`, value.document]);
				if (
					typeof value.document === "string" &&
					LINE_TERMINATOR_REGEXP.test(value.text)
				) {
					multiline = true;
				}
			}
			last =
				valueStart === -1 ? nameEnd : valueEnd + (quote === QUOTE_NONE ? 0 : 1);
			return last;
		},
		openTag: (input, start, end, _nameStart, nameEnd) => {
			if (start !== 0 || end !== input.length || closer !== "") error = true;
			const tail = input.slice(attributes.length === 0 ? nameEnd : last);
			if (!/^[\t\n\r\f ]*\/?>$/.test(tail)) error = true;
			closer = html && VOID.has(lower) ? "/>" : tail.trim();
			return end;
		},
		parseError: () => {
			error = true;
		}
	});
	if (error || closer === "") return { text: source, document: source };
	const separator = closer === "/>" ? " " : "";
	const text = `${opener}${attributes.length === 0 ? "" : ` ${attributes.join(" ")}`}${separator}${closer}`;
	if (attributes.length === 0 && !hug) return { text, document: text };
	const headDocuments = [
		opener,
		attributes.length === 0
			? ""
			: indent([multiline ? hardline : line, join(line, documents)])
	];
	const document = hug
		? [group(headDocuments), ifBreak(indent(softline), "", { groupId }), closer]
		: [...headDocuments, ifBreak(softline, separator), closer];
	return {
		text,
		groupId: hug ? groupId : undefined,
		document: hug ? document : group(document)
	};
};

/**
 * Lay out serialized HTML while preserving every content byte. Breaks stay
 * inside tag syntax; preformatted descendants and CDATA-like payloads stay raw.
 * @param {string} source serialized HTML
 * @param {LayoutOptions=} options layout settings
 * @returns {string} laid-out HTML
 */
const formatMarkup = (source, options = {}) => {
	const width = options.printWidth === undefined ? 80 : options.printWidth;
	const size = options.tabWidth === undefined ? 2 : options.tabWidth;
	// Deeper indentation cannot fit and makes compact nested input quadratic.
	const indentationLimit = Number.isFinite(width)
		? Math.max(0, width - size)
		: 80;
	/** @type {Doc[]} */
	const root = [];
	/** @type {{ name: string, namespace: string, html: boolean, mathText: boolean, preserve: boolean, ignored: boolean, groupId?: symbol, documents: Doc[], parts: Doc[], document: Doc[] }[]} */
	const stack = [
		{
			name: "",
			namespace: "html",
			html: true,
			mathText: false,
			preserve: false,
			ignored: false,
			documents: root,
			parts: root,
			document: root
		}
	];
	let last = 0;
	let ignoreAfter = -1;
	// Siblings reuse identities: the renderer's group map stays bounded by depth.
	/** @type {symbol[]} */
	const groupIds = [];
	const current = () => stack[stack.length - 1];
	/** @param {number} start token start */
	const before = (start) => {
		current().documents.push(source.slice(last, start));
	};
	tokenize(source, 0, {
		scripting: true,
		comment: (_input, start, end) => {
			if (
				source.startsWith("<!--", start) &&
				source.slice(end - 3, end) === "-->" &&
				isFormatIgnored(source.slice(start + 4, end - 3))
			) {
				ignoreAfter = end;
			}
			if (!source.startsWith("<![CDATA[", start)) return end;
			const close = source.indexOf("]]>", start + 9);
			return close === -1 ? end : close + 3;
		},
		openTag: (_input, start, end, nameStart, nameEnd, selfClosing) => {
			before(start);
			const name = asciiLowercase(source.slice(nameStart, nameEnd));
			const parent = current();
			let namespace = parent.namespace;
			if (parent.mathText && (name === "mglyph" || name === "malignmark")) {
				namespace = "math";
			}
			if (namespace === "html" && (name === "svg" || name === "math")) {
				namespace = name;
			}
			const ignored =
				parent.ignored ||
				(ignoreAfter >= 0 &&
					/^[\t\n\r\f ]*$/.test(source.slice(ignoreAfter, start)));
			const preserved = parent.preserve || ignored;
			ignoreAfter = -1;
			const html = namespace === "html";
			const tag = source.slice(start, end);
			const canWrap = stack.length * Math.max(1, size) <= indentationLimit;
			const hug =
				canWrap &&
				!selfClosing &&
				!(html && VOID.has(name)) &&
				source[end] !== undefined &&
				!/[\t\n\r\f ]/.test(source[end]) &&
				!source.startsWith("</", end);
			if (hug && groupIds[stack.length] === undefined) {
				groupIds[stack.length] = Symbol("html-tag");
			}
			const layout = preserved
				? undefined
				: createStartTag(
						tag,
						namespace === "html",
						hug,
						groupIds[stack.length]
					);
			const opening =
				layout === undefined ? tag : canWrap ? layout.document : layout.text;
			if (
				(namespace === "html" && VOID.has(name)) ||
				(namespace !== "html" && selfClosing)
			) {
				parent.documents.push(opening);
			} else {
				/** @type {Doc[]} */
				const children = [];
				const id = canWrap && layout !== undefined ? layout.groupId : undefined;
				/** @type {Doc[]} */
				const parts = [
					opening,
					stack.length * size <= indentationLimit ? indent(children) : children
				];
				const document = [id === undefined ? parts : group(parts, { id })];
				parent.documents.push(document);
				if (
					namespace === "svg" &&
					(name === "foreignobject" || name === "desc" || name === "title")
				) {
					namespace = "html";
				}
				const mathText =
					namespace === "math" && MATHML_TEXT_INTEGRATION.has(name);
				if (mathText) {
					namespace = "html";
				}
				stack.push({
					name,
					namespace,
					html,
					mathText,
					preserve:
						preserved ||
						(namespace === "html" &&
							(name === "pre" || name === "listing" || name === "textarea")),
					groupId: id,
					ignored,
					documents: children,
					parts,
					document
				});
			}
			last = end;
			return end;
		},
		closeTag: (_input, start, end, nameStart, nameEnd) => {
			if (source[end - 1] !== ">") return end;
			before(start);
			const name = asciiLowercase(source.slice(nameStart, nameEnd));
			const frame = current();
			const parentPreserved =
				stack.length > 1 && stack[stack.length - 2].preserve;
			let token = source.slice(start, end);
			if (
				!frame.ignored &&
				!parentPreserved &&
				frame.html &&
				HTML_ELEMENTS.has(name)
			) {
				token = `</${name}>`;
			}
			if (stack.length > 1 && frame.name === name) {
				stack.pop();
				const parent = current();
				const adjacent = source[end] === "<" && !source.startsWith("</", end);
				const groupId =
					adjacent && parent.groupId !== undefined
						? parent.groupId
						: frame.groupId;
				if (
					frame.preserve ||
					groupId === undefined ||
					stack.length * size > indentationLimit
				) {
					frame.parts.push(token);
				} else {
					frame.parts.push(token.slice(0, -1));
					frame.document.push(ifBreak(softline, "", { groupId }), ">");
				}
			} else {
				frame.documents.push(token);
			}
			last = end;
			return end;
		}
	});
	current().documents.push(source.slice(last));
	return printDoc(root, options);
};

/**
 * Wrap XML attribute boundaries without rewriting their values.
 * @param {string} source serialized start tag
 * @param {boolean} xml whether to read XML
 * @param {LayoutOptions=} options layout settings
 * @param {boolean=} html whether names belong to HTML
 * @returns {string} formatted start tag
 */
const formatStartTag = (source, xml, options = {}, html = false) => {
	if (!xml) return printDoc(createStartTag(source, html).document, options);
	if (!WHITESPACE_REGEXP.test(source)) return source;
	const width = options.printWidth === undefined ? 80 : options.printWidth;
	if (
		source.length <= width &&
		!LINE_TERMINATOR_REGEXP.test(source) &&
		CANONICAL_OPEN_TAG_REGEXP.test(source)
	) {
		return source;
	}
	/** @type {string[]} */
	const attributes = [];
	let opener = "";
	let closer = "";
	let last = 0;
	let error = false;
	let unquotedValue = false;
	tokenizeXml(source, 0, {
		attribute: (input, nameStart, nameEnd, valueStart, valueEnd, quote) => {
			if (last === 0) {
				const head = /^<[^\t\n\r\f />]+/.exec(source);
				last = head === null ? 0 : head[0].length;
			}
			if (!/^[\t\n\r\f ]+$/.test(input.slice(last, nameStart))) error = true;
			const end =
				valueStart === -1 ? nameEnd : valueEnd + (quote === QUOTE_NONE ? 0 : 1);
			attributes.push(input.slice(nameStart, end));
			unquotedValue = valueStart !== -1 && quote === QUOTE_NONE;
			last = end;
			return end;
		},
		openTag: (input, start, end, _nameStart, nameEnd) => {
			if (start !== 0 || end !== input.length || opener !== "") error = true;
			opener = input.slice(start, nameEnd);
			closer = input.slice(last === 0 ? nameEnd : last);
			if (!/^[\t\n\r\f ]*\/?>$/.test(closer)) error = true;
			closer = closer.trim();
			return end;
		},
		parseError: () => {
			error = true;
		}
	});
	if (error || opener === "" || attributes.length === 0) return source;
	const separator = closer === "/>" && unquotedValue ? " " : "";
	const flat = `${opener} ${attributes.join(" ")}${separator}${closer}`;
	if (flat.length <= width && !LINE_TERMINATOR_REGEXP.test(flat)) return flat;
	const id = Symbol("attributes");
	return printDoc(
		[
			group([opener, indent([line, fill(join(line, attributes))])], { id }),
			ifBreak(softline, separator, { groupId: id }),
			closer
		],
		options
	);
};

formatStartTag.formatMarkup = formatMarkup;

module.exports = formatStartTag;
