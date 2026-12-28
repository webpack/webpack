"use strict";

const { markdown } = require("webpack");
const documentTools = require("../../lib/util/printDoc");
const {
	SourceProcessor: GenericSourceProcessor
} = require("../../lib/util/SourceProcessor");
const { fixture } = require("../helpers/fixture");

const { SourceProcessor, parser, printer } = markdown.syntax;
const { A, Field, NodeType, Part } = parser;

/** @import { MarkdownPath, MarkdownParseOptions, MarkdownPrintOptions } from "../../lib/markdown/syntax-parser.js" */
/** @typedef {GenericSourceProcessor<MarkdownPath, number, string | number, MarkdownParseOptions, MarkdownPrintOptions>} TestProcessor */

// An edit whose result is a print or a visit is a `visit` set in the
// `options.json` of a `test/fixtures/markdown/` fixture; this file holds what
// one processor, tree or walk does to another.

describe("Markdown editor ownership", () => {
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

	it("spells out a tab a plugin leaves opening the line before a link", () => {
		for (const mode of /** @type {const} */ (["beautify", "minify"])) {
			const { code } = new SourceProcessor()
				.use({
					[NodeType.Text]: (path) => {
						if (path.within(NodeType.Paragraph) && path.value() === "x ") {
							path.setValue("\t");
						}
					}
				})
				.process(fixture("markdown", "editor-text-before-a-link").trimEnd(), {
					mode
				});
			expect(code.trimEnd()).toBe("&#9;<https://example.com>");
		}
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

describe("Markdown printer", () => {
	it.each([
		"atx-heading-paragraph-emphasis-and-fenced-code",
		"review-soft-break-crlf",
		"gfm-table-a-cell-ending-in-an-escaped-pipe",
		"frontmatter-yaml"
	])("lays out %s once, with the minified code and source map", (name) => {
		const source = fixture("markdown", name);
		const options = {
			dialect: /** @type {const} */ ("gfm"),
			frontmatter: /** @type {MarkdownParseOptions["frontmatter"]} */ ([
				"yaml",
				"toml"
			]),
			source: "input.md"
		};
		const expected = new SourceProcessor().process(source, {
			...options,
			mode: "minify"
		});
		const render = jest.spyOn(documentTools, "printDoc");
		try {
			const actual = new SourceProcessor().process(source, {
				...options,
				mode: "beautify"
			});
			expect(render).toHaveBeenCalledTimes(1);
			expect(actual.code).toBe(expected.code);
			expect(actual.map).toEqual(expected.map);
		} finally {
			render.mockRestore();
		}
	});

	it("discards a child document when a printer replaces its text", () => {
		const source = fixture("markdown", "setext-heading");
		const processor = /** @type {TestProcessor} */ (
			new GenericSourceProcessor(parser.grammar, (path, writer) => {
				const text = printer.printer(path, writer);
				return path.type() === parser.NodeType.Heading
					? text.replace("Heading", "Updated")
					: text;
			})
		);
		const { code } = processor.process(source, { mode: "beautify" });
		expect(code.startsWith("Updated\n===\n\n")).toBe(true);
		expect(code).not.toContain("Heading");
	});

	it("prints with a custom path and the writer's dialect", () => {
		const { NodeType } = parser;
		/** @type {number} */
		let type = NodeType.ListItem;
		const unused = () => {
			throw new Error("unexpected access while printing");
		};
		/** @type {Parameters<typeof printer.printer>[0]} */
		const path = {
			checked: () => true,
			child: unused,
			childCount: unused,
			field: (i) => i + 101,
			fieldCount: () => (type === NodeType.Root ? 2 : 1),
			flag: unused,
			index: 0,
			loc: unused,
			name: unused,
			node: 100,
			parent: null,
			range: unused,
			referenceType: () => "collapsed",
			source: unused,
			textOf: unused,
			type: (n = 100) => (n === 100 ? type : NodeType.Definition),
			value: () => (type === NodeType.Root ? "^next" : "label")
		};
		/** @type {Parameters<typeof printer.printer>[1]} */
		const writer = {
			get: (n) => {
				if (type !== NodeType.Root) return "label";
				return n === 101 ? "[first]: /first" : "[^next]: /next";
			},
			getDocument: unused,
			options: { dialect: "gfm", mode: "minify" },
			printedAs: unused,
			printedDocument: unused
		};
		expect(printer.printer(path, writer)).toBe("[x] label");
		type = NodeType.LinkReference;
		expect(printer.printer(path, writer)).toBe("[label][]");
		type = NodeType.Root;
		expect(printer.printer(path, writer)).toBe(
			"[first]: /first\n    [^next]: /next"
		);
		writer.options.dialect = "commonmark";
		expect(printer.printer(path, writer)).toBe(
			"[first]: /first\n\n[^next]: /next"
		);
	});

	it.each(/** @type {const} */ (["minify", "beautify"]))(
		"keeps the tree's dialect when printing in %s mode",
		(mode) => {
			const source = fixture("markdown", "definition-continues-paragraph-gfm");
			const processor = new SourceProcessor();
			const expected = processor.process(source, { dialect: "gfm", mode });
			const { tree } = processor.process(source, {
				dialect: "gfm",
				tree: true
			});
			try {
				const options = Object.freeze({ dialect: "commonmark", mode });
				expect(processor.process(tree, options)).toEqual(expected);
			} finally {
				tree.release();
			}
		}
	);
});
