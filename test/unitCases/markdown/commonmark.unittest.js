"use strict";

const { fixture } = require("../../helpers/fixture");
const { toMdast } = require("../../helpers/markdownMdast");
const {
	parseCommonmark,
	semanticTree
} = require("../../helpers/markdownCommonmark");

describe("independent CommonMark comparison", () => {
	it("retains image destinations, titles and alternative text", () => {
		const source = fixture("markdown", "reference-commonmark-image-fields");
		const expected = parseCommonmark(source);
		expect(
			(expected.children || []).map((node) => (node.children || [])[0])
		).toEqual([
			{
				type: "image",
				url: "one",
				title: "title",
				alt: "first alt code nested"
			},
			{ type: "image", url: "two", title: null, alt: "soft\nline" },
			{ type: "image", url: "three", title: null, alt: "hardline" },
			{ type: "image", url: "four", title: null, alt: "raw <span>html</span>" },
			{ type: "image", url: "", title: null, alt: "" }
		]);
		expect(semanticTree(toMdast(source))).toEqual(expected);
	});

	it.each([
		"formatted-image-alt",
		"spec-nested-image-alt",
		"spec-nested-image-reference-label"
	])("compares the full image in %s", (name) => {
		const source = fixture("markdown", name);
		expect(semanticTree(toMdast(source))).toEqual(parseCommonmark(source));
	});

	it("keeps the first definition across containers and empty destinations", () => {
		const source = fixture("markdown", "reference-commonmark-first-definition");
		const actual = semanticTree(toMdast(source));
		expect(actual).toEqual(parseCommonmark(source));
		const references = (actual.children || [])
			.filter((node) => node.type === "paragraph")
			.map((node) =>
				(node.children || [])
					.filter((child) => child.type !== "text")
					.map((child) => [child.url, child.title])
			);
		expect(references).toEqual([
			[
				["/first", "first"],
				["/first", "first"]
			],
			[
				["", null],
				["", null]
			]
		]);
	});
});
