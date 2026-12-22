"use strict";

const { fixture } = require("../../helpers/fixture");
const { markdown } = require("webpack");
const {
	source: direct
} = require("../../fixtures/markdown/_shared/review-deep-emphasis-direct/fixture");
const {
	source: joined
} = require("../../fixtures/markdown/_shared/review-deep-emphasis-joined/fixture");
const { SourceProcessor, parser } = markdown.syntax;
const { A, Field, NodeType, Part, parseMarkdown } = parser;

/** @import { MarkdownPath } from "../../../lib/markdown/syntax-parser.js" */

// An edit whose result is a print or a visit is a `visit` set in the
// `options.json` of a `test/fixtures/markdown/` fixture; this file holds what
// one processor, tree or walk does to another.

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

describe("Markdown editor ownership", () => {
	it("rejects editing outside a processor", () => {
		const root = parseMarkdown(fixture("markdown", "editor-old").trimEnd());
		expect(() => A.remove(A.child(0, root))).toThrow(/SourceProcessor/);
	});

	it("keeps GFM options for fragments when replaying a kept tree", () => {
		const tree = new SourceProcessor().process(
			fixture("markdown", "editor-body").trimEnd(),
			{
				dialect: "gfm",
				tree: true
			}
		).tree;
		new SourceProcessor().process(
			fixture("markdown", "editor-unrelated").trimEnd()
		);
		const result = new SourceProcessor()
			.use({
				[NodeType.Text]: (path) => {
					if (path.value() === "body") path.replaceWith("~~new~~");
				}
			})
			.process(tree, { mode: "beautify" });
		expect(result.code).toBe("~~new~~");
		expect(() => new SourceProcessor().process(tree)).toThrow(/consumed/);
		tree.release();
	});

	it("rejects kept walk edits without consuming the tree", () => {
		const tree = new SourceProcessor().process(
			fixture("markdown", "editor-body").trimEnd(),
			{ tree: true }
		).tree;
		expect(() =>
			new SourceProcessor()
				.use({ [NodeType.Text]: (path) => path.remove() })
				.process(tree)
		).toThrow(/during its print/);
		expect(new SourceProcessor().process(tree, { mode: "beautify" }).code).toBe(
			"body"
		);
		tree.release();
	});

	it("restores the outer edited walk after a nested processor", () => {
		const result = new SourceProcessor()
			.use({
				[NodeType.Text]: (path) => {
					path.setValue("outer");
					expect(
						new SourceProcessor()
							.use({ [NodeType.Text]: (inner) => inner.setValue("inner") })
							.process(fixture("markdown", "editor-nested").trimEnd(), {
								mode: "beautify"
							}).code
					).toBe("inner");
					expect(path.value()).toBe("outer");
					expect(path.within(NodeType.Paragraph)).toBe(true);
					expect(path.within(NodeType.Heading)).toBe(false);
				}
			})
			.process(fixture("markdown", "editor-original").trimEnd(), {
				mode: "beautify"
			});
		expect(result.code).toBe("outer");
	});

	it("uses kept definitions while parsing an inserted reference", () => {
		const tree = new SourceProcessor().process(
			fixture("markdown", "editor-reference").trimEnd(),
			{
				tree: true
			}
		).tree;
		const result = new SourceProcessor()
			.use({
				[NodeType.Text]: (path) => {
					if (path.value() === "body") path.replaceWith("[label][target]");
				}
			})
			.process(tree, { mode: "beautify" });
		expect(result.code).toBe("[label][target]\n\n[target]: /url");
		tree.release();
	});

	it("rejects changing a node the printer already consumed", () => {
		let first = 0;
		const result = new SourceProcessor()
			.use({
				[NodeType.Text]: (path) => {
					if (first === 0) first = path.node;
					else
						expect(() => path.setValue("changed", first)).toThrow(
							/printed already/
						);
				}
			})
			.process(fixture("markdown", "editor-move-blocks").trimEnd(), {
				mode: "beautify"
			});
		expect(result.code).toBe("first\n\nsecond");
	});

	it("keeps a direct lend reusable after a released-tree replay fails", () => {
		const live = new SourceProcessor().process(
			fixture("markdown", "editor-body").trimEnd(),
			{ tree: true }
		).tree;
		const dead = new SourceProcessor().process(
			fixture("markdown", "editor-plain").trimEnd(),
			{ tree: true }
		).tree;
		dead.release();
		new SourceProcessor()
			.use({ [NodeType.Text]: (path) => path.setValue("changed") })
			.process(fixture("markdown", "editor-old").trimEnd(), {
				mode: "beautify"
			});
		parser.readParsedTree(live);
		expect(() =>
			new SourceProcessor().process(dead, { mode: "beautify" })
		).toThrow(/released/);
		expect(new SourceProcessor().process(live, { mode: "beautify" }).code).toBe(
			"body"
		);
		live.release();
	});

	it("restores a walk-only visitor after visiting children added to an earlier block", () => {
		let first = 0;
		/** @type {(string | number)[]} */
		const seen = [];
		new SourceProcessor()
			.use({
				[NodeType.Paragraph]: (path) => {
					if (first === 0) first = path.node;
				},
				[NodeType.Text]: (path) => {
					seen.push(path.value());
					if (path.value() === "second") {
						path.insert(Field.children, " **late**", first);
						expect(path.value()).toBe("second");
					}
				}
			})
			.process(fixture("markdown", "editor-move-blocks").trimEnd());
		expect(seen).toEqual(["first", "second", " ", "late"]);
	});

	it("rejects moving a block into inline content", () => {
		let second = 0;
		new SourceProcessor()
			.use({
				[NodeType.Root]: (path) => {
					second = path.child(1);
				},
				[NodeType.Text]: (path) => {
					if (path.value() === "first")
						expect(() => path.replaceWith(second)).toThrow(
							/incompatible child/
						);
				}
			})
			.process(fixture("markdown", "editor-move-blocks").trimEnd());
	});

	it("preserves parked title spelling and clears it after an edit", () => {
		const tree = new SourceProcessor().process(
			fixture("markdown", "review-blockquote-definition-title"),
			{ tree: true }
		).tree;
		try {
			new SourceProcessor().process(fixture("markdown", "editor-unrelated"));
			const { code } = new SourceProcessor()
				.use({
					[NodeType.Definition]: (node) => {
						expect(node.textOf(Part.title)).toBe("first\nsecond");
						new SourceProcessor().process(
							fixture("markdown", "editor-unrelated"),
							{ mode: "copy" }
						);
						expect(node.textOf(Part.title)).toBe("first\nsecond");
						node.setText(Part.title, "changed title");
						expect(node.textOf(Part.title)).toBe("changed title");
					}
				})
				.process(tree, { mode: "beautify" });
			/** @type {(string | null)[]} */
			const titles = [];
			new SourceProcessor()
				.use({
					[NodeType.Definition]: (node) => titles.push(node.textOf(Part.title))
				})
				.process(code, { mode: "copy" });
			expect(titles).toEqual(["changed title"]);
		} finally {
			tree.release();
		}
	});

	it("constructs deep emphasis in the public inline edit path", () => {
		const depth = 50000;
		const source = direct(depth);
		let checked = false;
		const { tree } = new SourceProcessor()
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
			.process(fixture("markdown", "editor-old"), { tree: true });
		try {
			expect(checked).toBe(true);
		} finally {
			tree.release();
		}
	});
});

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

	it.each(["enter", "exit"])(
		"restores an unedited outer %s after a nested throw",
		(phase) => {
			const source = fixture("markdown", "review-deep-emphasis-control");
			/** @type {(string | number)[][]} */
			let records = [];
			// The first walk nests nothing, and records what the second one owes.
			let nested = true;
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
			const processor = new SourceProcessor().use({
				[NodeType.Root]: visitors,
				[NodeType.Paragraph]: visitors,
				[NodeType.Strong]: visitors,
				[NodeType.Emphasis]: visitors,
				[NodeType.Text]: visitors
			});
			processor.process(source, { mode: "beautify" });
			const expected = records;
			expect(expected).not.toEqual([]);
			records = [];
			nested = false;
			const result = processor.process(source, { mode: "beautify" });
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
