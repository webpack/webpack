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

/**
 * Wrap only attribute boundaries; values and document text stay opaque.
 * @param {string} source the serialized start tag
 * @param {boolean} xml whether to read XML attributes
 * @param {import("../util/printDoc").LayoutOptions} options layout settings
 * @returns {string} the formatted tag, or its original uncertain spelling
 */
const formatStartTag = (source, xml, options) => {
	if (source === "") return source;
	/** @type {import("../util/printDoc").Doc[]} */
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
