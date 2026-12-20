"use strict";

const {
	normalizeInlineCodeValue,
	stripPositions
} = require("../../helpers/markdownMdast");

describe("markdownMdast helpers", () => {
	it("normalizes only line endings in inlineCode values", () => {
		expect(normalizeInlineCodeValue("one\ntwo")).toBe("one two");
		expect(normalizeInlineCodeValue("one\r\ntwo")).toBe("one two");
		expect(normalizeInlineCodeValue("one\rtwo")).toBe("one two");
		expect(normalizeInlineCodeValue("  ")).toBe("  ");
		expect(normalizeInlineCodeValue(" a ")).toBe(" a ");
		expect(normalizeInlineCodeValue(" a ")).not.toBe(
			normalizeInlineCodeValue("a")
		);
	});

	it("keeps significant inlineCode padding when stripping positions", () => {
		const padded = stripPositions({
			type: "inlineCode",
			value: " a ",
			position: { start: {}, end: {} }
		});
		const plain = stripPositions({ type: "inlineCode", value: "a" });
		expect(padded).toEqual({ type: "inlineCode", value: " a " });
		expect(padded).not.toEqual(plain);
	});
});
