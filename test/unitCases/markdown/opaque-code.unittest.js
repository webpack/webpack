"use strict";

const { markdown } = require("webpack");
const { fixture } = require("../../helpers/fixture");

const { parser } = markdown.syntax;
const { A, NodeType, TokenType } = parser;

/** @import { Node } from "../../../lib/markdown/syntax-parser.js" */

/** @type {[string, number, number][]} */
const cases = [
	["review-quote-list-lazy-fence", 1, 1],
	["review-quote-opaque-fenced-code", 4, 4],
	["review-quote-opaque-indented-code", 4, 4],
	["review-quote-indented-paragraph-control", 0, 5],
	["review-list-opaque-indented-code", 4, 4],
	["review-list-indented-paragraph-control", 0, 3],
	["review-container-code-fence-boundaries", 3, 3],
	[
		"prettier-tests-format-markdown-blockquote-ignore-code-md-71885e11e928",
		6,
		0
	],
	[
		"prettier-tests-format-markdown-list-html-indent-issue-19986-uneven-indent-md-5360e9976809",
		1,
		0
	]
];

/** @type {Set<number>} */
const inlineKinds = new Set([
	TokenType.htmlText,
	TokenType.emphasis,
	TokenType.strong,
	TokenType.link,
	TokenType.labelImage,
	TokenType.autolink,
	TokenType.codeText,
	TokenType.characterEscape,
	TokenType.hardBreakEscape,
	TokenType.hardBreakTrailing
]);

describe("Markdown literal code in containers", () => {
	it.each(cases)("keeps code opaque in %s", (name, count, inlineCount) => {
		const source = fixture("markdown", name);
		const document = parser.parseMarkdown(source);
		/** @type {[number, number][]} */
		const code = [];
		const pending = [document];
		while (pending.length > 0) {
			const node = pending.pop();
			if (node === undefined) break;
			if (A.type(node) === NodeType.Code) code.push(A.range(node));
			pending.push(...A.children(node));
		}
		expect(code).toHaveLength(count);
		/** @type {[string, number, number][]} */
		const insideCode = [];
		/** @type {Map<number, number>} */
		const outsideCode = new Map();
		const end = parser.tokenize(source, 0, {
			enter: (_input, type, start, end) => {
				if (!inlineKinds.has(type)) return;
				if (code.some(([from, to]) => start < to && end > from)) {
					insideCode.push([parser.TOKEN_NAME.get(type) || "", start, end]);
				} else {
					outsideCode.set(type, (outsideCode.get(type) || 0) + 1);
				}
			}
		});
		expect(end).toBe(source.length);
		expect(insideCode).toEqual([]);
		expect(outsideCode.get(TokenType.htmlText) || 0).toBe(inlineCount * 2);
		expect(outsideCode.get(TokenType.emphasis) || 0).toBe(inlineCount);
		expect(outsideCode.get(TokenType.link) || 0).toBe(inlineCount);
	});
});

it("keeps mixed line endings in an unclosed quoted fence", () => {
	const source = "> ```js\r\n> first\r> second\r\n> last";
	const document = parser.parseMarkdown(source);
	const code = A.child(0, A.child(0, document));
	expect(A.type(code)).toBe(NodeType.Code);
	expect(A.value(code)).toBe("first\rsecond\r\nlast");
});

/** @type {[string, boolean][]} */
const htmlFlowCases = [
	["review-quote-list-html-lazy-fence", false],
	["review-list-html-lazy-fence", false],
	["review-list-html-lazy-leading-indent", false],
	["review-list-html-lazy-partial-indent", false],
	["review-list-html-lazy-nested", false],
	["micromark-lazy-setext-html", true],
	["review-list-html-proper-partial-tab", true]
];

/** @type {Set<number>} */
const htmlFlowParents = new Set([
	NodeType.Root,
	NodeType.Blockquote,
	NodeType.ListItem
]);

describe("Markdown literal HTML flow in lists", () => {
	it.each(htmlFlowCases)(
		"classifies inline and flow HTML in %s",
		(name, expectFlow) => {
			const source = fixture("markdown", name);
			const document = parser.parseMarkdown(source);
			/** @type {[number, number][]} */
			const flow = [];
			/** @type {[number, number][]} */
			const inline = [];
			/** @type {{ node: Node, parent: number }[]} */
			const pending = [{ node: document, parent: NodeType.Root }];
			while (pending.length > 0) {
				const current = pending.pop();
				if (current === undefined) break;
				const type = A.type(current.node);
				if (type === NodeType.Html && htmlFlowParents.has(current.parent)) {
					flow.push(A.range(current.node));
				}
				if (type === NodeType.Html && current.parent === NodeType.Paragraph) {
					inline.push(A.range(current.node));
				}
				for (const node of A.children(current.node)) {
					pending.push({ node, parent: type });
				}
			}
			if (expectFlow) expect(flow.length).toBeGreaterThan(0);
			else {
				expect(flow).toEqual([]);
				expect(inline.length).toBeGreaterThan(0);
			}
			/** @type {[string, number, number][]} */
			const insideFlow = [];
			/** @type {[number, number][]} */
			const inlineTokens = [];
			const end = parser.tokenize(source, 0, {
				enter: (_input, type, start, end) => {
					if (type === TokenType.htmlText) inlineTokens.push([start, end]);
					if (
						inlineKinds.has(type) &&
						flow.some(([from, to]) => start < to && end > from)
					) {
						insideFlow.push([parser.TOKEN_NAME.get(type) || "", start, end]);
					}
				}
			});
			expect(end).toBe(source.length);
			expect(insideFlow).toEqual([]);
			for (const range of inline) expect(inlineTokens).toContainEqual(range);
		}
	);
});

/** @type {{ name: string, code: [number, number][], emphasis: [number, number][], data: [number, number][], lists?: [number, number][] }[]} */
const partialTabCases = [
	{
		name: "spec-empty-list-padding",
		code: [],
		emphasis: [],
		data: [[7, 10]],
		lists: [[0, 11]]
	},
	{
		name: "review-list-padding-control",
		code: [],
		emphasis: [[2, 11]],
		data: [[3, 10]]
	},
	{
		name: "review-list-partial-tab-code",
		code: [[1, 14]],
		emphasis: [],
		data: [[1, 13]]
	},
	{
		name: "review-list-partial-tab-code-boundary",
		code: [[1, 14]],
		emphasis: [[14, 21]],
		data: [
			[1, 13],
			[15, 20]
		],
		lists: [[0, 14]]
	},
	{
		name: "review-quote-list-padding-control",
		code: [],
		emphasis: [[3, 12]],
		data: [
			[1, 3],
			[4, 11]
		]
	},
	{
		name: "review-quote-list-partial-tab-code",
		code: [[2, 16]],
		emphasis: [],
		data: [[1, 15]]
	}
];

describe("Markdown first-line list padding", () => {
	it.each(partialTabCases)("keeps physical ranges in $name", (expected) => {
		const source = fixture("markdown", expected.name);
		const document = parser.parseMarkdown(source);
		/** @type {[number, number][]} */
		const code = [];
		const pending = [document];
		while (pending.length > 0) {
			const node = pending.pop();
			if (node === undefined) break;
			if (A.type(node) === NodeType.Code) code.push(A.range(node));
			pending.push(...A.children(node));
		}
		expect(code).toEqual(expected.code);
		/** @type {[number, number][]} */
		const emphasis = [];
		/** @type {[number, number][]} */
		const data = [];
		/** @type {[number, number][]} */
		const lists = [];
		const end = parser.tokenize(source, 0, {
			enter: (_input, type, start, end) => {
				if (type === TokenType.emphasis) emphasis.push([start, end]);
				if (type === TokenType.data) data.push([start, end]);
				if (type === TokenType.listUnordered) lists.push([start, end]);
			}
		});
		expect(end).toBe(source.length);
		expect(emphasis).toEqual(expected.emphasis);
		expect(data).toEqual(expected.data);
		if (expected.lists !== undefined) expect(lists).toEqual(expected.lists);
	});
});
