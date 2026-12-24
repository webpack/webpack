/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const {
	SourceProcessor,
	compressionPlugin
} = require("../../../lib/html/syntax");
const parser = require("../../../lib/html/syntax-parser");
const { markupTokenLine } = require("../fixture");
const { oneLine } = require("./relations");

/** @import { HtmlTokenCallbacks } from "../../../lib/html/syntax-tokenizer.js" */
/** @import { Report } from "./relations.js" */

const {
	A,
	FLAG_FOSTER_REGION,
	Field,
	NodeType,
	Quote,
	decodeEntities,
	decodeXmlEntities,
	escapeAttribute,
	escapeText,
	escapeXmlAttribute,
	isXmlWellFormedText,
	parseHtml,
	tokenize,
	tokenizeXml,
	xmlCharacterData
} = parser;

/** How much of a text a finding shows. */
const SHOWN = 200;

/** Each callback a tokenizer makes, with what its entries of a token line open with. */
const CALLBACKS = /** @type {[keyof HtmlTokenCallbacks, string][]} */ ([
	["text", "text["],
	["comment", "comment["],
	["openTag", "open["],
	["closeTag", "close["],
	["attribute", "attr["],
	["doctype", "doctype["]
]);

/** @type {Record<number, string>} */
const QUOTES = {
	[Quote.None]: "",
	[Quote.Double]: '"',
	[Quote.Single]: "'"
};

const DOUBLE = '"'.charCodeAt(0);
const SINGLE = "'".charCodeAt(0);

/**
 * Whether every way into the tokenizer and parser reads a document alike
 * (`entries`), and what the escape helpers write reads back as it was (`helpers`).
 * @param {string} source a document
 * @param {boolean} xml whether it is XML
 * @returns {Report[]} what is read apart
 */
const markupReadings = (source, xml) => {
	/** @type {Report[]} */
	const reports = [];
	/**
	 * @param {string} relation the relation broken
	 * @param {string} what what broke it
	 * @param {string} expected what was read first
	 * @param {string} got what is read now
	 * @returns {void}
	 */
	const same = (relation, what, expected, got) => {
		if (expected === got) return;
		reports.push({
			relation,
			what,
			repro: `    ${oneLine(expected, SHOWN)}\n    then ${oneLine(got, SHOWN)}`
		});
	};

	const read = xml ? tokenizeXml : tokenize;
	for (const foreign of xml ? [false] : [false, true]) {
		const options = { isForeign: () => foreign };
		/**
		 * @param {keyof HtmlTokenCallbacks=} only the one callback given, every one where absent
		 * @returns {string[]} the token line's entries
		 */
		const line = (only) =>
			markupTokenLine(source, {
				tokenize: (input, pos, callbacks) =>
					read(
						input,
						pos,
						only === undefined
							? callbacks
							: { ...options, [only]: callbacks[only] }
					),
				quotes: QUOTES,
				options
			}).split(" ");
		const full = line();
		const end = full[full.length - 1];
		for (const [name, opens] of CALLBACKS) {
			same(
				"entries",
				`${name} calls with no other callback`,
				[...full.filter((one) => one.startsWith(opens)), end].join(" "),
				line(name).join(" ")
			);
		}
		same("entries", "no callback", end, `end=${read(source, 0, options)}`);
	}

	/** @type {string[]} */
	let errors = [];
	/**
	 * @param {string} _input what it was read from
	 * @param {string} code the error
	 * @param {number} start where it is
	 * @returns {void}
	 */
	const parseError = (_input, code, start) => {
		errors.push(`${code}@${start}`);
	};
	/**
	 * @returns {{ texts: string[], attributes: number[], marked: number }} a parse's text values and attributes, and how many nodes a print's mark is on
	 */
	const parsed = () => {
		/** @type {string[]} */
		const texts = [];
		/** @type {number[]} */
		const attributes = [];
		let marked = 0;
		const work = [parseHtml(source, 0, { xml, parseError })];
		while (work.length > 0) {
			const node = /** @type {number} */ (work.pop());
			if (A.flag(FLAG_FOSTER_REGION, node)) marked++;
			if (A.type(node) === NodeType.Text) texts.push(A.value(node));
			for (let i = 0; i < A.fieldCount(Field.attributes, node); i++) {
				attributes.push(A.field(i, Field.attributes, node));
			}
			for (const child of A.children(node)) work.push(child);
		}
		return { texts, attributes, marked };
	};
	const first = parsed();
	const values = first.attributes.map((one) => A.value(one));
	const backward = [...parsed().attributes]
		.reverse()
		.map((one) => A.value(one));
	same(
		"entries",
		"attribute values read last to first",
		JSON.stringify(values),
		JSON.stringify(backward.reverse())
	);
	/**
	 * @param {{ mode?: undefined, scripting: true } | { mode: "minify" }} options a walk, reading as a print does, or a print
	 * @returns {string} the errors the run reports
	 */
	const errorsOf = (options) => {
		errors = [];
		const processor = new SourceProcessor().use(compressionPlugin);
		if (options.mode === undefined) {
			processor.process(source, { ...options, xml, parseError });
		} else {
			processor.process(source, { ...options, xml, parseError });
		}
		return errors.join();
	};
	same(
		"entries",
		"errors a print reports",
		errorsOf({ scripting: true }),
		errorsOf({ mode: "minify" })
	);
	same("entries", "marks a print left", "0", String(parsed().marked));

	const decoded = new Set([...first.texts, ...values]);
	// XML's own references are declared by the document, which is parsed again.
	parseHtml(source, 0, { xml });
	for (const text of decoded) {
		if (xml) {
			for (const quote of ['"', "'"]) {
				const written = escapeXmlAttribute(text, quote);
				same("helpers", "an XML attribute", text, decodeXmlEntities(written));
				same("helpers", "its quote", "false", String(written.includes(quote)));
				same(
					"helpers",
					"its text",
					"true",
					String(isXmlWellFormedText(written))
				);
			}
			const data = xmlCharacterData(text);
			same(
				"helpers",
				"XML character data",
				text,
				data.startsWith("<![CDATA[")
					? data.slice(9, -3)
					: decodeXmlEntities(data)
			);
			continue;
		}
		same("helpers", "a text", text, decodeEntities(escapeText(text), false));
		for (const quote of [DOUBLE, SINGLE]) {
			for (const minimal of [false, true]) {
				const written = escapeAttribute(text, quote, minimal);
				same("helpers", "an attribute", text, decodeEntities(written, true));
				same(
					"helpers",
					"its quote",
					"false",
					String(written.includes(String.fromCharCode(quote)))
				);
			}
		}
	}
	return reports;
};

module.exports = { markupReadings };
