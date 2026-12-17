"use strict";

const path = require("path");
const { markdown } = require("webpack");
const { fixture, fixtures } = require("../../helpers/fixture");
const {
	blockCounter,
	scalingRelation
} = require("../../helpers/syntaxInvariants/relations");
const { SourceProcessor } = require("webpack");
const markdownLanguage = markdown.language;
const { parser } = markdown.syntax;
const { NodeType, Part } = parser;

/** @typedef {typeof NodeType.Definition | typeof NodeType.Link | typeof NodeType.Image} TitleNodeType */
/** @type {[string, TitleNodeType, string, string][]} */
const titleCases = [
	[
		"review-partial-tab-definition-title",
		NodeType.Definition,
		"first\nsecond",
		"first\n\tsecond"
	],
	[
		"review-blockquote-definition-title",
		NodeType.Definition,
		"first\nsecond",
		"first\n> second"
	],
	[
		"review-blockquote-definition-title-crlf",
		NodeType.Definition,
		"first\r\nsecond",
		"first\r\n> second"
	],
	[
		"review-quoted-escaped-title-marker",
		NodeType.Definition,
		"first\n> second",
		"first\n> \\> second"
	],
	[
		"review-quoted-entity-title-marker",
		NodeType.Definition,
		"first\n&gt; second",
		"first\n> &amp;gt; second"
	],
	[
		"review-quoted-inline-link-title",
		NodeType.Link,
		"first\nsecond",
		"first\n> second"
	],
	[
		"review-quoted-inline-image-title",
		NodeType.Image,
		"first\nsecond",
		"first\n> second"
	],
	["review-inline-empty-title", NodeType.Link, "", ""]
];

describe("Markdown logical titles", () => {
	it.each(titleCases)(
		"keeps logical text and physical ranges in %s",
		(name, type, logical, physical) => {
			const source = fixture("markdown", name);
			let seen = 0;
			const { code } = new SourceProcessor(markdownLanguage)
				.use([type], (node) => {
					seen++;
					expect(node.textOf(Part.title)).toBe(logical);
					expect(
						source.slice(node.startOf(Part.title), node.endOf(Part.title))
					).toBe(physical);
				})
				.processSync(source, { mode: "copy" });
			expect(seen).toBe(1);
			expect(code).toBe(source);
		}
	);

	it("preserves parked title spelling and clears it after an edit", () => {
		const tree = new SourceProcessor(markdownLanguage).processSync(
			fixture("markdown", "review-blockquote-definition-title"),
			{ mode: "tree" }
		).tree;
		try {
			new SourceProcessor(markdownLanguage).processSync(
				fixture("markdown", "editor-unrelated")
			);
			const { code } = new SourceProcessor(markdownLanguage)
				.use({
					[NodeType.Definition]: (node) => {
						expect(node.textOf(Part.title)).toBe("first\nsecond");
						new SourceProcessor(markdownLanguage).processSync(
							fixture("markdown", "editor-unrelated"),
							{ mode: "copy" }
						);
						expect(node.textOf(Part.title)).toBe("first\nsecond");
						node.setText(Part.title, "changed title");
						expect(node.textOf(Part.title)).toBe("changed title");
					}
				})
				.processSync(tree, { mode: "beautify" });
			/** @type {(string | null)[]} */
			const titles = [];
			new SourceProcessor(markdownLanguage)
				.use({
					[NodeType.Definition]: (node) => titles.push(node.textOf(Part.title))
				})
				.processSync(code, { mode: "copy" });
			expect(titles).toEqual(["changed title"]);
		} finally {
			tree.release();
		}
	});

	it("rejects blank lines inside an inserted inline title", () => {
		let links = 0;
		new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Text]: (node) => {
					if (node.value() === "old")
						node.replaceWith(
							fixture("markdown", "review-inline-blank-title").trimEnd()
						);
				},
				[NodeType.Link]: () => {
					links++;
				}
			})
			.processSync(fixture("markdown", "editor-old"), { mode: "beautify" });
		expect(links).toBe(0);
	});

	it("scales adjacent multiline definitions during a public print", () => {
		const entry = fixtures("markdown").find(
			(one) => one.name === "review-definition-title-scaling"
		);
		if (entry === undefined || entry.sized === undefined)
			throw new Error("Missing sized definition fixture");
		const build = entry.sized;
		const counter = blockCounter(path.resolve(__dirname, "../../../lib"));
		if (counter === null) return;
		try {
			jest.isolateModules(() => {
				/** @type {typeof import("webpack")} */
				const isolated = require("webpack");
				const syntax = isolated.markdown.syntax;
				/**
				 * @param {number=} size definition count
				 * @returns {void}
				 */
				const print = (size) => {
					const expected = size === undefined ? 32 : size;
					let definitions = 0;
					let references = 0;
					new isolated.SourceProcessor(isolated.markdown.language)
						.use({
							[syntax.parser.NodeType.Definition]: (node) => {
								definitions++;
								expect(node.textOf(syntax.parser.Part.title)).toBe(
									"first\nsecond"
								);
							},
							[syntax.parser.NodeType.LinkReference]: () => {
								references++;
							}
						})
						.processSync(build(size), { mode: "beautify" });
					expect(definitions).toBe(expected);
					expect(references).toBe(expected);
				};
				print();
				expect(
					scalingRelation((size) => counter.count(() => print(size)), 64)
				).toEqual([]);
			});
		} finally {
			counter.stop();
		}
	});
});
