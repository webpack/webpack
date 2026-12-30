"use strict";

// What the conformance harnesses call, compiled with the parser: a
// tree-construction case serialized as `test/specCases/html5lib.spectest.js`
// does, the tokenizer reporting to that harness's own callbacks, and an XML
// document in the canonical form `test/specCases/xmlconf.spectest.js` writes.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */
/** @import { HtmlParseOptions } from "../../../lib/html/syntax-parser" */
/** @import { HtmlTokenCallbacks } from "../../../lib/html/syntax-tokenizer" */

const {
	A,
	Field,
	NodeType,
	parseHtml,
	tokenize
} = require("../../../lib/html/syntax-parser");
const serializeHtmlTree = require("../../helpers/serializeHtmlTree");

/**
 * @param {string} input the case's document
 * @param {HtmlParseOptions} options its fragment context and scripting flag
 * @param {boolean} fragment whether it is a fragment case, whose tree is the synthesized root's
 * @returns {string} its tree in html5lib's format
 */
function tree(input, options, fragment) {
	const document = parseHtml(input, 0, options);
	const first = A.child(0, document);
	return serializeHtmlTree(fragment && first !== 0 ? first : document);
}

/**
 * @param {string} input the case's input
 * @param {HtmlTokenCallbacks} callbacks the harness's callbacks, its context element among them
 * @returns {void}
 */
function tokens(input, callbacks) {
	tokenize(input, 0, callbacks);
}

/**
 * @typedef {object} CanonicalAttribute
 * @property {string} name its name
 * @property {string} value its value
 */

/**
 * @param {string} value decoded text
 * @returns {string} the text as the canonical form escapes it
 */
function escapeCanonical(value) {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/\t/g, "&#9;")
		.replace(/\n/g, "&#10;")
		.replace(/\r/g, "&#13;");
}

/**
 * Writes a parsed node in James Clark's canonical form: attributes sorted, empty
 * elements paired, comments, the XML declaration and the DOCTYPE left out.
 * @param {i32} node a node
 * @returns {string} its canonical form
 */
function canonical(node) {
	const type = A.type(node);
	let out = "";
	if (type === NodeType.Element) {
		/** @type {Mutable<CanonicalAttribute[]>} */
		const attributes = [];
		const count = A.fieldCount(Field.attributes, node);
		for (let i = 0; i < count; i++) {
			const attribute = A.field(i, Field.attributes, node);
			attributes.push({ name: A.name(attribute), value: A.value(attribute) });
		}
		attributes.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
		out = `<${A.name(node)}`;
		for (let i = 0; i < attributes.length; i++) {
			out += ` ${attributes[i].name}="${escapeCanonical(attributes[i].value)}"`;
		}
		out += ">";
	} else if (type === NodeType.Text) {
		return escapeCanonical(A.value(node));
	} else if (type === NodeType.ProcessingInstruction) {
		// The XML declaration reaches the tree as an instruction targeting `xml`.
		return A.name(node) === "xml" ? "" : `<?${A.name(node)} ${A.value(node)}?>`;
	} else if (type !== NodeType.Document) {
		return "";
	}
	for (let i = 0, child = A.child(0, node); child !== 0; child = A.child(++i, node)) {
		out += canonical(child);
	}
	return type === NodeType.Element ? `${out}</${A.name(node)}>` : out;
}

/**
 * @param {string} source an XML document
 * @param {HtmlParseOptions} options `{ xml: true }`, from the host, which builds that object
 * @returns {string} the canonical form of what it parses to
 */
function canonicalOf(source, options) {
	return canonical(parseHtml(source, 0, options));
}

module.exports = { canonicalOf, tokens, tree };
