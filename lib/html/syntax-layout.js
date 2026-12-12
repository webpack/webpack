/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const {
	fill,
	group,
	ifBreak,
	indent,
	join,
	line,
	printDoc,
	softline
} = require("../util/printDoc");
const { QUOTE_NONE, tokenize, tokenizeXml } = require("./syntax-tokenizer");

const WHITESPACE_REGEXP = /[\t\n\r\f ]/;
const LINE_TERMINATOR_REGEXP = /[\r\n\u2028\u2029]/;
const CANONICAL_OPEN_TAG_REGEXP =
	/^<[A-Za-z_][A-Za-z0-9_:.-]*(?: [A-Za-z_:][A-Za-z0-9_:.-]*=(?:"[^"]*"|'[^']*'))+\/?>$/;
const CANONICAL_HTML_OPEN_TAG_REGEXP =
	/^<[A-Za-z][A-Za-z0-9_:.-]*(?: [A-Za-z_:][A-Za-z0-9_:.-]*(?:=(?:"[^"]*"|'[^']*'|[^\t\n\r\f "'`=<>]+))?)+>$/;

/**
 * Wrap only attribute boundaries; values and document text stay opaque.
 * @param {string} source the serialized start tag
 * @param {boolean} xml whether to read XML attributes
 * @param {import("../util/printDoc").LayoutOptions=} options layout settings
 * @returns {string} the formatted tag, or its original uncertain spelling
 */
const formatStartTag = (source, xml, options = {}) => {
	if (!WHITESPACE_REGEXP.test(source)) return source;
	const width = options.printWidth === undefined ? 80 : options.printWidth;
	// These tags already have the spelling their flat document would produce.
	if (
		source.length <= width &&
		!LINE_TERMINATOR_REGEXP.test(source) &&
		(xml || source.endsWith("/>")
			? CANONICAL_OPEN_TAG_REGEXP
			: CANONICAL_HTML_OPEN_TAG_REGEXP
		).test(source)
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
	(xml ? tokenizeXml : tokenize)(source, 0, {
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
		openTag: (input, start, end, nameStart, nameEnd) => {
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
	// Without a separator, `/` would become part of an unquoted HTML value.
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

module.exports = formatStartTag;
