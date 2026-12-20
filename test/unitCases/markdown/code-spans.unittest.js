"use strict";

const { markdown } = require("webpack");
const { fixture } = require("../../helpers/fixture");

const { parser } = markdown.syntax;
const { A, NodeType } = parser;

/** @import { Node } from "../../../lib/markdown/syntax-parser.js" */

describe("Markdown code span continuation indentation", () => {
	it("keeps physical ranges after partial tabs in an ordered list", () => {
		const source = fixture("markdown", "micromark-code-span-tab-range");
		const document = parser.parseMarkdown(source);
		/** @type {Node[]} */
		const spans = [];
		const pending = [document];
		while (pending.length > 0) {
			const node = pending.pop();
			if (node === undefined) break;
			if (A.type(node) === NodeType.InlineCode) spans.push(node);
			pending.push(...A.children(node));
		}
		expect(spans).toHaveLength(1);
		expect(A.value(spans[0])).toBe("a b");
		expect(A.range(spans[0])).toEqual([
			source.indexOf("`"),
			source.lastIndexOf("`") + 1
		]);
	});
});
