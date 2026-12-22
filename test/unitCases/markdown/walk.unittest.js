"use strict";

const { markdown } = require("webpack");
const { fixture } = require("../../helpers/fixture");
const {
	source: direct
} = require("../../fixtures/markdown/_shared/review-deep-emphasis-direct/fixture");
const {
	source: joined
} = require("../../fixtures/markdown/_shared/review-deep-emphasis-joined/fixture");
const { parser, SourceProcessor } = markdown.syntax;
const { A, NodeType } = parser;

/** @import { MarkdownPath } from "../../../lib/markdown/syntax-parser.js" */
/** @typedef {"skip" | "stop-enter" | "stop-exit" | "none"} Action */

/**
 * A bounded recursive model, independent of the production frame loop.
 * @param {string} source the small named control
 * @param {Action} action the requested visitor behavior
 * @param {boolean} printing whether descendants still print
 * @returns {(string | number)[][]} expected callback records
 */
const expectedVisits = (source, action, printing) => {
	const root = parser.parseMarkdown(source);
	/** @type {(string | number)[][]} */
	const records = [];
	let stopped = false;
	/**
	 * @param {number} node current node
	 * @param {number} parent parent node or zero
	 * @param {number} index sibling index
	 * @param {boolean} visits whether callbacks fire
	 * @returns {void}
	 */
	const visit = (node, parent, index, visits) => {
		if (node === 0 || (stopped && !printing)) return;
		const type = A.type(node);
		const target = type === NodeType.Strong && A.start(node) === 0;
		if (visits && !stopped) {
			records.push([
				"enter",
				type,
				A.start(node),
				A.end(node),
				parent === 0 ? 0 : A.type(parent),
				index
			]);
			if (target && action === "stop-enter") stopped = true;
		}
		const skipped = target && action === "skip";
		if (!skipped || printing) {
			const children = A.children(node);
			for (let i = 0; i < children.length; i++)
				visit(children[i], node, i, visits && !skipped);
		}
		if (visits && !stopped) {
			records.push([
				"exit",
				type,
				A.start(node),
				A.end(node),
				parent === 0 ? 0 : A.type(parent),
				index
			]);
			if (target && action === "stop-exit") stopped = true;
		}
	};
	visit(root, 0, 0, true);
	return records;
};

/**
 * @param {MarkdownPath} node the current path
 * @param {string} phase enter or exit
 * @returns {(string | number)[]} one callback record
 */
const recordOf = (node, phase) => [
	phase,
	node.type(),
	node.start(),
	node.end(),
	node.parent === null ? 0 : node.type(node.parent),
	node.index
];

/** @type {[string, (n?: number) => string, string][]} */
const deepCases = [
	["direct", direct, "x"],
	["joined", joined, "x\nx"]
];
/** @type {[boolean, Action][]} */
const controls = [
	[false, "skip"],
	[true, "skip"],
	[false, "stop-enter"],
	[true, "stop-enter"],
	[false, "stop-exit"],
	[true, "stop-exit"]
];

describe("Markdown iterative walk", () => {
	it("preserves the root path and kept trees when no visitors or printer are registered", () => {
		const source = fixture("markdown", "editor-unrelated");
		const processor = new SourceProcessor();
		processor.process(source);
		expect(A.type()).toBe(NodeType.Root);
		expect(A.range()).toEqual([0, source.length]);

		const { tree } = processor.process(source, { tree: true });
		try {
			processor.process(tree);
			const options = /** @type {const} */ ({
				mode: "beautify",
				source: "input.md"
			});
			expect(processor.process(tree, options)).toEqual(
				processor.process(source, options)
			);
		} finally {
			tree.release();
		}
	});

	it.each(deepCases)(
		"walks and prints every Strong in %s content",
		(_name, build, expectedText) => {
			const depth = 50000;
			const source = build(depth);
			let entered = 0;
			let exited = 0;
			let current = 0;
			let deepest = 0;
			let text = "";
			const processor = new SourceProcessor().use({
				[NodeType.Strong]: {
					enter: (node) => {
						if (
							node.start() !== current * 2 ||
							node.end() !== source.length - 1 - current * 2 ||
							node.index !== 0
						)
							throw new Error("Incorrect Strong enter position");
						entered++;
						current++;
						deepest = Math.max(deepest, current);
					},
					exit: (node) => {
						current--;
						if (
							node.start() !== current * 2 ||
							node.end() !== source.length - 1 - current * 2 ||
							node.index !== 0
						)
							throw new Error("Incorrect Strong exit position");
						exited++;
					}
				},
				[NodeType.Text]: (node) => {
					text += String(node.value());
				}
			});
			const { tree } = processor.process(source, { tree: true });
			try {
				expect({ entered, exited, current, deepest, text }).toEqual({
					entered: depth,
					exited: depth,
					current: 0,
					deepest: depth,
					text: expectedText
				});
				new SourceProcessor().process(fixture("markdown", "editor-unrelated"));
				entered = exited = current = deepest = 0;
				text = "";
				const result = processor.process(tree, { mode: "beautify" });
				expect({ entered, exited, current, deepest, text }).toEqual({
					entered: depth,
					exited: depth,
					current: 0,
					deepest: depth,
					text: expectedText
				});
				// Exact equality stays scalar if the large output is incorrect.
				expect(result.code === source.trimEnd()).toBe(true);
			} finally {
				tree.release();
			}
		}
	);

	it.each(controls)(
		"keeps callback order with print %s and action %s",
		(printing, action) => {
			const source = fixture("markdown", "review-deep-emphasis-control");
			const expected = expectedVisits(source, action, printing);
			/** @type {(string | number)[][]} */
			const records = [];
			let stopped = false;
			let afterStop = 0;
			/**
			 * @param {MarkdownPath} node current path
			 * @returns {void}
			 */
			const enter = (node) => {
				records.push(recordOf(node, "enter"));
				if (node.type() === NodeType.Strong && node.start() === 0) {
					if (action === "skip") node.skipChildren();
					if (action === "stop-enter") {
						stopped = true;
						node.stop();
					}
				}
			};
			/**
			 * @param {MarkdownPath} node current path
			 * @returns {void}
			 */
			const exit = (node) => {
				records.push(recordOf(node, "exit"));
				if (
					node.type() === NodeType.Strong &&
					node.start() === 0 &&
					action === "stop-exit"
				) {
					stopped = true;
					node.stop();
				}
			};
			const visitors = { enter, exit };
			const processor = new SourceProcessor().use({
				[NodeType.Root]: visitors,
				[NodeType.Paragraph]: visitors,
				[NodeType.Strong]: visitors,
				[NodeType.Emphasis]: visitors,
				[NodeType.Text]: visitors
			});
			processor.use({
				[NodeType.Strong]: {
					enter: () => {
						if (stopped) afterStop++;
					},
					exit: () => {
						if (stopped) afterStop++;
					}
				}
			});
			if (printing)
				expect(processor.process(source, { mode: "beautify" }).code).toBe(
					source.trimEnd()
				);
			else expect(processor.process(source)).toBeUndefined();
			expect(records).toEqual(expected);
			expect(afterStop).toBe(0);
		}
	);

	it.each(["enter", "exit"])(
		"restores an unedited outer %s after a nested throw",
		(phase) => {
			const source = fixture("markdown", "review-deep-emphasis-control");
			const expected = expectedVisits(source, "none", true);
			/** @type {(string | number)[][]} */
			const records = [];
			let nested = false;
			const failure = new Error("nested walk failure");
			/**
			 * @param {MarkdownPath} node current path
			 * @param {string} currentPhase current callback phase
			 * @returns {void}
			 */
			const record = (node, currentPhase) => {
				records.push(recordOf(node, currentPhase));
				if (nested || currentPhase !== phase || node.type() !== NodeType.Strong)
					return;
				nested = true;
				const before = [
					node.node,
					node.parent,
					node.index,
					node.within(NodeType.Strong)
				];
				expect(() =>
					new SourceProcessor()
						.use({
							[NodeType.Text]: () => {
								throw failure;
							}
						})
						.process(fixture("markdown", "editor-nested"))
				).toThrow(failure);
				expect([
					node.node,
					node.parent,
					node.index,
					node.within(NodeType.Strong)
				]).toEqual(before);
			};
			/**
			 * @param {MarkdownPath} node current path
			 * @returns {void}
			 */
			const enter = (node) => record(node, "enter");
			/**
			 * @param {MarkdownPath} node current path
			 * @returns {void}
			 */
			const exit = (node) => record(node, "exit");
			const visitors = { enter, exit };
			const result = new SourceProcessor()
				.use({
					[NodeType.Root]: visitors,
					[NodeType.Paragraph]: visitors,
					[NodeType.Strong]: visitors,
					[NodeType.Emphasis]: visitors,
					[NodeType.Text]: visitors
				})
				.process(source, { mode: "beautify" });
			expect(result.code).toBe(source.trimEnd());
			expect(nested).toBe(true);
			expect(records).toEqual(expected);
		}
	);

	it.each(["enter", "exit"])(
		"resumes an edited kept tree after a Text %s",
		(phase) => {
			const source = fixture(
				"markdown",
				"review-deep-emphasis-control"
			).trimEnd();
			const { tree } = new SourceProcessor().process(
				fixture("markdown", "editor-old"),
				{ tree: true }
			);
			let strong = 0;
			/**
			 * @param {MarkdownPath} node current path
			 * @returns {void}
			 */
			const replace = (node) => {
				if (node.value() === "old") node.replaceWith(source);
			};
			try {
				const result = new SourceProcessor()
					.use({
						[NodeType.Text]:
							phase === "enter" ? { enter: replace } : { exit: replace },
						[NodeType.Strong]: () => {
							strong++;
						}
					})
					.process(tree, { mode: "beautify" });
				expect(result.code).toBe(source);
				expect(strong).toBe(4);
				expect(() => new SourceProcessor().process(tree)).toThrow(/consumed/);
			} finally {
				tree.release();
			}
		}
	);

	it("passes a zero child and retains the later sibling index", () => {
		const source = fixture("markdown", "editor-first").trimEnd();
		const { tree } = new SourceProcessor()
			.use({
				[NodeType.Root]: (node) => {
					node.insert("before", 0, node.child(0));
				}
			})
			.process(source, { tree: true });
		/** @type {number[]} */
		const seen = [];
		try {
			new SourceProcessor()
				.use({ [NodeType.Paragraph]: (node) => seen.push(node.index) })
				.process(tree);
			expect(seen).toEqual([1]);
			expect(
				new SourceProcessor().process(tree, { mode: "beautify" }).code
			).toBe(`\n\n${source}`);
		} finally {
			tree.release();
		}
	});
});
