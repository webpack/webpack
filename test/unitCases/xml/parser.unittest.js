"use strict";

const { fixture } = require("../../helpers/fixture");

const {
	A,
	Field,
	decodeXmlEntities,
	escapeXmlAttribute,
	parseHtml: parseHtmlRefs
} = require("../../../lib/html/syntax-parser");

/**
 * @param {import("../../../lib/html/syntax-parser").HtmlElement} element element
 * @param {string} name attribute name
 * @returns {string} the attribute's value as the tree hands it out
 */
const attributeValue = (element, name) =>
	A.value(A.fieldNamed(Field.attributes, name, element));

// What the parser builds and reports for each fixture, under each option a
// fixture's `parse.json` names, is in `invariants.unittest.js`'s snapshot;
// these hold what an accessor answers when read again.
describe("XmlSyntax — parsing", () => {
	it("should forget the entity text a parse that threw decoded", () => {
		const aborted = fixture(
			"xml",
			"xml-syntax-parsing-should-forget-the-entity-text-a-parse-that-threw-decoded"
		);
		expect(() =>
			parseHtmlRefs(aborted, 0, {
				xml: true,
				parseError: (_input, code) => {
					throw new Error(code);
				}
			})
		).toThrow("eof-in-tag");
		const root = A.child(
			1,
			parseHtmlRefs(
				fixture(
					"xml",
					"xml-syntax-parsing-should-forget-the-entity-text-a-parse-that-threw-decoded-2"
				),
				0,
				{ xml: true }
			)
		);
		expect(attributeValue(root, "a")).toBe("NEW");
		expect(A.value(A.child(0, root))).toBe("NEW");
	});

	it("should decode an XML attribute only once per parse", () => {
		const value = "x".repeat(400000);
		const source = fixture(
			"xml",
			"xml-syntax-parsing-should-decode-an-xml-attribute-only-once-per-parse-2"
		);
		const document = parseHtmlRefs(source, 0, { xml: true });
		const attribute = A.fieldNamed(
			Field.attributes,
			"value",
			A.child(1, document)
		);
		for (let i = 0; i < 4; i++) expect(A.value(attribute) === value).toBe(true);
		const next = parseHtmlRefs(
			fixture(
				"xml",
				"xml-syntax-parsing-should-decode-an-xml-attribute-only-once-per-parse"
			),
			0,
			{ xml: true }
		);
		expect(
			A.value(A.fieldNamed(Field.attributes, "value", A.child(0, next)))
		).toBe("next");
	});

	it("should end the name of an entity reference in every code unit alike", () => {
		// What the name of a reference cannot hold: a delimiter, or what `\s` matches.
		const ends = /[\s&;#<>"'=/%]/;
		// What a declaration cannot name an entity with, so nothing resolves it.
		const undeclared = /[\0\t\n\r "'/<=>?[\]]/;
		parseHtmlRefs(
			fixture(
				"xml",
				"xml-syntax-parsing-should-end-the-name-of-an-entity-reference-in-every-code-unit"
			),
			0,
			{ xml: true }
		);
		/** @type {number[]} */
		const unexpected = [];
		const references = fixture(
			"xml",
			"xml-syntax-parsing-should-end-the-name-of-an-entity-reference-in-every-code-unit-references"
		);
		for (let unit = 0; unit < 0x10000; unit++) {
			const character = String.fromCharCode(unit);
			const reference = references.slice(unit * 5, unit * 5 + 5);
			const resolves = !undeclared.test(character) && !ends.test(character);
			if (decodeXmlEntities(reference) !== (resolves ? "1" : reference)) {
				unexpected.push(unit);
			}
		}
		expect(unexpected).toEqual([]);
	});

	it("should keep every attribute of an XML document its columns grow for", () => {
		/**
		 * @param {string} source an XML document
		 * @returns {string[]} every attribute under its root as `name=value`, the root's own first
		 */
		const attributesOf = (source) => {
			// A parser of its own: the columns start empty, so each document grows them.
			/** @type {typeof import("../../../lib/html/syntax-parser") | undefined} */
			let fresh;
			jest.isolateModules(() => {
				fresh = require("../../../lib/html/syntax-parser");
			});
			const parser =
				/** @type {typeof import("../../../lib/html/syntax-parser")} */ (fresh);
			const path = parser.A;
			const root = path.child(0, parser.parseHtml(source, 0, { xml: true }));
			/** @type {string[]} */
			const seen = [];
			const elements = [root, ...path.children(root)];
			for (const element of elements) {
				if (path.type(element) !== parser.NodeType.Element) continue;
				const count = path.fieldCount(parser.Field.attributes, element);
				for (let i = 0; i < count; i++) {
					const attribute = path.field(i, parser.Field.attributes, element);
					seen.push(`${path.name(attribute)}=${path.value(attribute)}`);
				}
			}
			return seen;
		};
		/** @type {string[]} */
		let expected = [];
		// A few past the first capacity: doubling it holds what is predicted.
		for (let i = 0; i < 3000; i++) expected.push(`b=${i}`, `c=${i}x`);
		expect(
			attributesOf(
				fixture(
					"xml",
					"xml-syntax-parsing-should-keep-every-attribute-of-an-xml-document-its-columns-gr-2"
				)
			)
		).toEqual(expected);
		// Three times it, spread evenly: the capacity is read off the ones seen so far.
		for (let i = 3000; i < 6000; i++) expected.push(`b=${i}`, `c=${i}x`);
		expect(
			attributesOf(
				fixture(
					"xml",
					"xml-syntax-parsing-should-keep-every-attribute-of-an-xml-document-its-columns-gr-3"
				)
			)
		).toEqual(expected);
		// All in the first tag, before any token ended: nothing to read a capacity off.
		expected = [];
		for (let i = 0; i < 4200; i++) expected.push(`a${i}=${i}`);
		expect(
			attributesOf(
				fixture(
					"xml",
					"xml-syntax-parsing-should-keep-every-attribute-of-an-xml-document-its-columns-gr-4"
				)
			)
		).toEqual(expected);
		// A dense start before a long text: what it predicts is trusted fourfold only.
		expected = [];
		for (let i = 0; i < 700; i++) {
			expected.push("b=", `c=${i}`, "d=", "e=", "f=", `g=${i}`);
		}
		expected.push("y=1");
		expect(
			attributesOf(
				fixture(
					"xml",
					"xml-syntax-parsing-should-keep-every-attribute-of-an-xml-document-its-columns-gr-5"
				)
			)
		).toEqual(expected);
		// Just under the capacity a release keeps: the headroom stops there.
		expected = [];
		for (let i = 0; i < 31000; i++) expected.push("b=1", "c=2");
		expect(
			attributesOf(
				fixture(
					"xml",
					"xml-syntax-parsing-should-keep-every-attribute-of-an-xml-document-its-columns-gr"
				)
			)
		).toEqual(expected);
	});

	it("should normalize an XML attribute first read after the parse, in any order", () => {
		// Inline: the tab, the line ends and the order of the reads are the test.
		const document = parseHtmlRefs(
			fixture(
				"xml",
				"xml-syntax-parsing-should-normalize-an-xml-attribute-first-read-after-the-parse"
			),
			0,
			{ xml: true }
		);
		const root = A.child(1, document);
		const child = A.child(0, root);
		expect(attributeValue(child, "d")).toBe("6 7");
		expect(attributeValue(root, "c")).toBe("4 5");
		expect(attributeValue(child, "e")).toBe("&");
		expect(attributeValue(root, "a")).toBe("1 2 3");
		expect(attributeValue(root, "b")).toBe("x yA");
		expect(attributeValue(root, "c")).toBe("4 5");
	});

	it("should resolve an XML attribute's references as its start tag is read", () => {
		// A declaration after the tag does not reach back into it, whenever it is read.
		const document = parseHtmlRefs(
			fixture(
				"xml",
				"xml-syntax-parsing-should-resolve-an-xml-attribute-s-references-as-its-start-tag"
			),
			0,
			{ xml: true }
		);
		const root = A.child(0, document);
		// The DOCTYPE stays between the two elements, where it stands.
		const second = A.child(2, root);
		expect(attributeValue(second, "x")).toBe("p q");
		expect(attributeValue(second, "w")).toBe("1\n2");
		expect(attributeValue(second, "v")).toBe("late");
		const first = A.child(0, root);
		expect(attributeValue(first, "w")).toBe("x y");
		expect(attributeValue(first, "v")).toBe("&e;");
		expect(attributeValue(first, "w")).toBe("x y");
	});

	it("should return an XML attribute value holding nothing to escape as it came", () => {
		expect(escapeXmlAttribute("plain value", '"')).toBe("plain value");
		expect(escapeXmlAttribute("it's", '"')).toBe("it's");
		expect(escapeXmlAttribute('say "hi"', "'")).toBe('say "hi"');
		expect(escapeXmlAttribute("a\"b'c<d&e\tf\ng\rh", '"')).toBe(
			"a&quot;b'c&lt;d&amp;e&#9;f&#10;g&#13;h"
		);
		expect(escapeXmlAttribute("a\"b'c", "'")).toBe('a"b&apos;c');
	});

	it("should spend the expansion budget on XML attributes in document order", () => {
		const value = "x".repeat(400000);
		const document = parseHtmlRefs(
			fixture(
				"xml",
				"xml-syntax-parsing-should-spend-the-expansion-budget-on-xml-attributes-in-document"
			),
			0,
			{ xml: true }
		);
		const root = A.child(1, document);
		// Read last to first: the third reference is the one past the budget.
		expect(attributeValue(A.child(2, root), "v")).toBe("&e;");
		expect(attributeValue(A.child(2, root), "p")).toBe("3");
		expect(attributeValue(A.child(1, root), "v") === value).toBe(true);
		expect(attributeValue(A.child(1, root), "p")).toBe("2");
		expect(attributeValue(A.child(0, root), "v") === value).toBe(true);
	});
});
