"use strict";

const { markdown } = require("webpack");
const { fixture } = require("../../helpers/fixture");
const {
	source: direct
} = require("../../fixtures/markdown/_shared/review-deep-emphasis-direct/fixture");
const {
	source: joined
} = require("../../fixtures/markdown/_shared/review-deep-emphasis-joined/fixture");
const { SourceProcessor } = require("webpack");
const markdownLanguage = markdown.language;
const { parser } = markdown.syntax;

/** @type {[string, (n?: number) => string, string][]} */
const cases = [
	["direct", direct, "x"],
	["joined", joined, "x\nx"]
];

/**
 * Check tokens without recursively walking or serializing their nesting.
 * @param {string} source the fixture source
 * @returns {{ strong: number, emphasis: number, deepest: number }} formatting counts
 */
const tokensOf = (source) => {
	/** @type {[number, number, number][]} */
	const stack = [];
	let depth = 0;
	let deepest = 0;
	let strong = 0;
	let emphasis = 0;
	const end = parser.tokenize(source, 0, {
		enter: (_input, type, start, end) => {
			const parent = stack[stack.length - 1];
			if (parent !== undefined && (start < parent[1] || end > parent[2])) {
				throw new Error("Token range leaves its parent");
			}
			stack.push([type, start, end]);
			if (type === parser.TokenType.strong) {
				strong++;
				depth++;
				deepest = Math.max(deepest, depth);
			} else if (type === parser.TokenType.emphasis) {
				emphasis++;
			}
		},
		exit: (_input, type, start, end) => {
			const opened = stack.pop();
			if (
				opened === undefined ||
				opened[0] !== type ||
				opened[1] !== start ||
				opened[2] !== end
			) {
				throw new Error("Token exit does not match its enter");
			}
			if (type === parser.TokenType.strong) depth--;
		}
	});
	expect(end).toBe(source.length);
	expect(stack).toEqual([]);
	expect(depth).toBe(0);
	return { strong, emphasis, deepest };
};

describe("Markdown deep emphasis", () => {
	it("constructs deep emphasis in the public inline edit path", () => {
		const depth = 50000;
		const source = direct(depth);
		let checked = false;
		const { tree } = new SourceProcessor(markdownLanguage)
			.use({
				[parser.NodeType.Text]: (node) => {
					if (node.value() !== "old") return;
					const replacements = node.replaceWith(source);
					let child = replacements[0];
					const offset = parser.A.start(child);
					for (let index = 0; index < depth; index++) {
						if (
							parser.A.type(child) !== parser.NodeType.Strong ||
							parser.A.start(child) !== offset + index * 2 ||
							parser.A.end(child) !== offset + source.length - 1 - index * 2 ||
							parser.A.fieldCount(parser.Field.children, child) !== 1
						) {
							throw new Error(`Incorrect edited Strong at depth ${index}`);
						}
						child = parser.A.child(0, child);
					}
					expect(parser.A.type(child)).toBe(parser.NodeType.Text);
					expect(parser.A.value(child)).toBe("x");
					checked = true;
					// Construction is this case's subject; the recursive walk stops here.
					node.stop();
				}
			})
			.processSync(fixture("markdown", "editor-old"), { mode: "tree" });
		try {
			expect(checked).toBe(true);
		} finally {
			tree.release();
		}
	});
	it.each(cases)(
		"constructs every nested Strong node for %s content",
		(_name, build, text) => {
			const depth = 50000;
			const source = build(depth);
			const root = parser.parseMarkdown(source);
			const paragraph = parser.A.child(0, root);
			expect(parser.A.type(paragraph)).toBe(parser.NodeType.Paragraph);
			let node = parser.A.child(0, paragraph);
			for (let index = 0; index < depth; index++) {
				if (
					parser.A.type(node) !== parser.NodeType.Strong ||
					parser.A.start(node) !== index * 2 ||
					parser.A.end(node) !== source.length - 1 - index * 2
				) {
					throw new Error(`Incorrect Strong node at depth ${index}`);
				}
				if (index + 1 < depth) {
					if (parser.A.fieldCount(parser.Field.children, node) !== 1) {
						throw new Error(`Strong chain branches at depth ${index}`);
					}
					node = parser.A.child(0, node);
				}
			}
			const children = parser.A.children(node);
			expect(children.map((child) => parser.A.type(child))).toEqual(
				Array.from(text, () => parser.NodeType.Text)
			);
			expect(children.map((child) => parser.A.value(child)).join("")).toBe(
				text
			);
			expect(
				children.map((child) => [parser.A.start(child), parser.A.end(child)])
			).toEqual(
				Array.from(text, (_character, index) => [
					depth * 2 + index,
					depth * 2 + index + 1
				])
			);
		}
	);

	it.each(cases)("emits every nested token for %s content", (_name, build) => {
		const depth = 50000;
		expect(tokensOf(build(depth))).toEqual({
			strong: depth,
			emphasis: 0,
			deepest: depth
		});
	});

	it("keeps mixed nested nodes and their siblings", () => {
		const root = parser.parseMarkdown(
			fixture("markdown", "review-deep-emphasis-control")
		);
		const children = parser.A.children(parser.A.child(0, root));
		expect(children.map((node) => parser.A.type(node))).toEqual([
			parser.NodeType.Strong,
			parser.NodeType.Text,
			parser.NodeType.Emphasis,
			parser.NodeType.Text,
			parser.NodeType.Strong,
			parser.NodeType.Text
		]);
		expect(parser.A.type(parser.A.child(0, children[0]))).toBe(
			parser.NodeType.Strong
		);
		expect(parser.A.type(parser.A.child(0, children[2]))).toBe(
			parser.NodeType.Strong
		);
		expect(parser.A.type(parser.A.child(0, children[4]))).toBe(
			parser.NodeType.Emphasis
		);
		expect(parser.A.flag(parser.Flag.underscore, children[4])).toBe(true);
	});

	it("keeps mixed nested token order and their siblings", () => {
		expect(
			tokensOf(fixture("markdown", "review-deep-emphasis-control"))
		).toEqual({
			strong: 4,
			emphasis: 2,
			deepest: 2
		});
	});
});
