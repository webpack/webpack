"use strict";

// A token consumer for the HTML tokenizer, in the subset: every token mixed
// into one checksum, so a document is tokenized inside WebAssembly with no
// call out per token. Compiled with `lib/html/syntax-tokenizer.js` before it.

const { Tokenizer } = require("../../../lib/html/syntax-tokenizer");

/** @typedef {number} i32 */

class ChecksumTokenizer extends Tokenizer {
	constructor() {
		super();
		this.sum = 0;
	}

	/**
	 * @mut this
	 * @param {i32} value what to mix in
	 * @returns {void}
	 */
	mix(value) {
		this.sum = (Math.imul(this.sum, 31) + value) | 0;
	}

	/**
	 * @mut this
	 * @param {string} input input string
	 * @param {i32} start offset of the `<`
	 * @param {i32} end offset past the tag
	 * @param {i32} nameStart offset of the tag name
	 * @param {i32} nameEnd offset past the tag name
	 * @param {boolean} selfClosing whether the tag ends in `/>`
	 * @returns {i32} next position
	 */
	onOpenTag(input, start, end, nameStart, nameEnd, selfClosing) {
		this.mix(1);
		this.mix(start);
		this.mix(end);
		this.mix(nameEnd - nameStart);
		this.mix(selfClosing ? 1 : 0);
		return end;
	}

	/**
	 * @mut this
	 * @param {string} input input string
	 * @param {i32} start offset of the `<`
	 * @param {i32} end offset past the tag
	 * @param {i32} nameStart offset of the tag name
	 * @param {i32} nameEnd offset past the tag name
	 * @returns {i32} next position
	 */
	onCloseTag(input, start, end, nameStart, nameEnd) {
		this.mix(2);
		this.mix(start);
		this.mix(nameEnd - nameStart);
		return end;
	}

	/**
	 * @mut this
	 * @param {string} input input string
	 * @param {i32} start offset of the text
	 * @param {i32} end offset past the text
	 * @returns {void}
	 */
	onText(input, start, end) {
		this.mix(3);
		this.mix(start);
		this.mix(end);
	}

	/**
	 * @mut this
	 * @param {string} input input string
	 * @param {i32} nameStart offset of the attribute name
	 * @param {i32} nameEnd offset past the attribute name
	 * @param {i32} valueStart offset of the value, -1 without one
	 * @param {i32} valueEnd offset past the value, -1 without one
	 * @param {i32} quoteType the value's `QUOTE_*` quote
	 * @param {i32} next offset the tokenizer reads on from by default
	 * @returns {i32} next position
	 */
	onAttribute(input, nameStart, nameEnd, valueStart, valueEnd, quoteType, next) {
		this.mix(4);
		this.mix(nameStart);
		this.mix(valueStart);
		this.mix(valueEnd);
		this.mix(quoteType);
		return next;
	}

	/**
	 * @mut this
	 * @param {string} input input string
	 * @param {i32} start offset of the `<`
	 * @param {i32} end offset past the comment
	 * @param {i32} dataStart offset of the comment's data
	 * @param {i32} dataEnd offset past the comment's data
	 * @returns {i32} next position
	 */
	onComment(input, start, end, dataStart, dataEnd) {
		this.mix(5);
		this.mix(start);
		this.mix(dataEnd - dataStart);
		return end;
	}

	/**
	 * @mut this
	 * @param {string} input input string
	 * @param {i32} start offset of the `<`
	 * @param {i32} end offset past the DOCTYPE
	 * @param {i32} nameStart offset of the name, -1 when missing
	 * @param {i32} nameEnd offset past the name, -1 when missing
	 * @param {i32} publicStart offset of the public identifier, -1 when missing
	 * @param {i32} publicEnd offset past the public identifier, -1 when missing
	 * @param {i32} systemStart offset of the system identifier, -1 when missing
	 * @param {i32} systemEnd offset past the system identifier, -1 when missing
	 * @param {boolean} forceQuirks the token's force-quirks flag
	 * @returns {i32} next position
	 */
	onDoctype(
		input,
		start,
		end,
		nameStart,
		nameEnd,
		publicStart,
		publicEnd,
		systemStart,
		systemEnd,
		forceQuirks
	) {
		this.mix(6);
		this.mix(nameStart);
		this.mix(publicEnd);
		this.mix(systemEnd);
		this.mix(forceQuirks ? 1 : 0);
		return end;
	}

	/**
	 * @mut this
	 * @param {string} input input string
	 * @param {string} code WHATWG parse-error code (kebab-case)
	 * @param {i32} start string offset where the error starts
	 * @param {i32} end string offset where the error ends
	 * @param {"warning" | "error"} severity error severity
	 * @returns {void}
	 */
	onParseError(input, code, start, end, severity) {
		this.mix(7);
		this.mix(code.length);
		this.mix(code.charCodeAt(code.length - 1));
		this.mix(start);
		this.mix(severity.length);
	}

	/**
	 * @mut this
	 * @param {string} input input string
	 * @param {i32} start offset of the `<`
	 * @param {i32} end offset past the tag
	 * @param {i32} nameStart offset of the tag name
	 * @param {i32} nameEnd offset past the tag name
	 * @param {boolean} selfClosing whether the tag ends in `/>`
	 * @returns {void}
	 */
	onXmlOpenTag(input, start, end, nameStart, nameEnd, selfClosing) {
		this.mix(8);
		this.mix(start);
		this.mix(end);
		this.mix(selfClosing ? 1 : 0);
	}

	/**
	 * @mut this
	 * @param {string} input input string
	 * @param {i32} start offset of the `<`
	 * @param {i32} end offset past the tag
	 * @param {i32} nameStart offset of the tag name
	 * @param {i32} nameEnd offset past the tag name
	 * @returns {void}
	 */
	onXmlCloseTag(input, start, end, nameStart, nameEnd) {
		this.mix(9);
		this.mix(start);
	}

	/**
	 * @mut this
	 * @param {string} input input string
	 * @param {i32} start offset of the text
	 * @param {i32} end offset past the text
	 * @returns {void}
	 */
	onXmlText(input, start, end) {
		this.mix(10);
		this.mix(end - start);
	}

	/**
	 * @mut this
	 * @param {string} input input string
	 * @param {i32} nameStart offset of the attribute name
	 * @param {i32} nameEnd offset past the attribute name
	 * @param {i32} valueStart offset of the value, -1 without one
	 * @param {i32} valueEnd offset past the value, -1 without one
	 * @param {i32} quoteType the value's `QUOTE_*` quote
	 * @returns {void}
	 */
	onXmlAttribute(input, nameStart, nameEnd, valueStart, valueEnd, quoteType) {
		this.mix(11);
		this.mix(nameStart);
		this.mix(valueEnd);
		this.mix(quoteType);
	}

	/**
	 * @mut this
	 * @param {string} input input string
	 * @param {i32} start offset of the `<`
	 * @param {i32} end offset past the comment
	 * @param {i32} dataStart offset of the comment's data
	 * @param {i32} dataEnd offset past the comment's data
	 * @returns {void}
	 */
	onXmlComment(input, start, end, dataStart, dataEnd) {
		this.mix(12);
		this.mix(dataEnd - dataStart);
	}

	/**
	 * @mut this
	 * @param {string} input input string
	 * @param {i32} start offset of the `<`
	 * @param {i32} end offset past the DOCTYPE
	 * @param {i32} nameStart offset of the name, -1 when missing
	 * @param {i32} nameEnd offset past the name, -1 when missing
	 * @param {i32} publicStart offset of the public identifier, -1 when missing
	 * @param {i32} publicEnd offset past the public identifier, -1 when missing
	 * @param {i32} systemStart offset of the system identifier, -1 when missing
	 * @param {i32} systemEnd offset past the system identifier, -1 when missing
	 * @param {boolean} forceQuirks always false in XML
	 * @param {i32} subsetStart offset of the internal subset, -1 without one
	 * @param {i32} subsetEnd offset past the internal subset, -1 without one
	 * @returns {void}
	 */
	onXmlDoctype(
		input,
		start,
		end,
		nameStart,
		nameEnd,
		publicStart,
		publicEnd,
		systemStart,
		systemEnd,
		forceQuirks,
		subsetStart,
		subsetEnd
	) {
		this.mix(13);
		this.mix(nameEnd);
		this.mix(subsetEnd);
	}
}

/**
 * @param {string} input an HTML document
 * @returns {i32} the checksum of its tokens
 */
const checksum = (input) => {
	/** @mut */
	const tokenizer = new ChecksumTokenizer();
	tokenizer.tokenize(input, 0);
	return tokenizer.sum;
};

/**
 * @param {string} input an XML document
 * @returns {i32} the checksum of its tokens
 */
const checksumXml = (input) => {
	/** @mut */
	const tokenizer = new ChecksumTokenizer();
	tokenizer.tokenizeXml(input, 0);
	return tokenizer.sum;
};

/**
 * @param {string} input a document
 * @returns {i32} its length: a call doing nothing but take the input, to time the copy in
 */
const inputLength = (input) => input.length;

module.exports.checksum = checksum;
module.exports.inputLength = inputLength;
module.exports.checksumXml = checksumXml;
