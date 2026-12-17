"use strict";

const { answerOf, fixture, fixtures } = require("../helpers/fixture");
const webpack = require("../..");

/** @typedef {import("../../lib/util/SourceProcessor").SourceMap} SourceMap */

/**
 * The `path` members a copy's visitor reads and edits through.
 * @typedef {object} CopyPath
 * @property {() => number} ordinal the node's place in parse order
 * @property {() => number} type the node's type
 * @property {() => number} start where it starts
 * @property {() => number} end where it ends
 * @property {() => string} source its text
 * @property {(text: string) => void} replaceText puts text where the node is
 * @property {(where: "before" | "after", text: string) => void} insertText puts text beside the node
 * @property {() => string} name the node's name
 * @property {() => number} childCount how many children it has
 * @property {() => void} remove takes the node out of the tree
 */

/**
 * One language's run over a source with a visitor on every node: a walk
 * without `mode`, else a copy.
 * @typedef {(input: string, visit: ((path: CopyPath) => void) | { enter?: (path: CopyPath) => void, exit?: (path: CopyPath) => void }, options: { mode?: "copy", source?: string }) => { code: string, map: SourceMap | undefined } | undefined} Run
 */

/**
 * @param {{ NodeType: Record<string, number | string> }} parser a language's parser
 * @returns {number[]} every node type it has
 */
const typesOf = (parser) => [
	...new Set(
		Object.values(parser.NodeType).filter(
			/** @returns {value is number} */
			(value) => typeof value === "number"
		)
	)
];

/** @type {Record<"css" | "html" | "javascript" | "markdown" | "xml", Run>} */
const RUNS = {
	css: (input, visit, { mode, source }) => {
		const { SourceProcessor } = webpack;
		const cssLanguage = webpack.css.language;
		const { parser } = webpack.css.syntax;
		const processor = new SourceProcessor(cssLanguage).use(
			typesOf(parser),
			visit
		);
		if (mode === undefined) return processor.processSync(input, {});
		return source === undefined
			? processor.processSync(input, { mode })
			: processor.processSync(input, { mode, source });
	},
	html: (input, visit, { mode, source }) => {
		const { SourceProcessor } = webpack;
		const htmlLanguage = webpack.html.language;
		const { parser } = webpack.html.syntax;
		const processor = new SourceProcessor(htmlLanguage).use(
			typesOf(parser),
			visit
		);
		if (mode === undefined) return processor.processSync(input, {});
		return source === undefined
			? processor.processSync(input, { mode })
			: processor.processSync(input, { mode, source });
	},
	javascript: (input, visit, { mode, source }) => {
		const { SourceProcessor } = webpack;
		const javascriptLanguage = webpack.javascript.language;
		const { parser } = webpack.javascript.syntax;
		const processor = new SourceProcessor(javascriptLanguage).use(
			typesOf(parser),
			visit
		);
		if (mode === undefined) return processor.processSync(input, {});
		return source === undefined
			? processor.processSync(input, { mode })
			: processor.processSync(input, { mode, source });
	},
	markdown: (input, visit, { mode, source }) => {
		const { SourceProcessor } = webpack;
		const markdownLanguage = webpack.markdown.language;
		const { parser } = webpack.markdown.syntax;
		const processor = new SourceProcessor(markdownLanguage).use(
			typesOf(parser),
			visit
		);
		if (mode === undefined) return processor.processSync(input, {});
		return source === undefined
			? processor.processSync(input, { mode })
			: processor.processSync(input, { mode, source });
	},
	xml: (input, visit, { mode, source }) => {
		const { SourceProcessor } = webpack;
		const htmlLanguage = webpack.html.language;
		const { parser } = webpack.html.syntax;
		const processor = new SourceProcessor(htmlLanguage).use(
			typesOf(parser),
			visit
		);
		if (mode === undefined) return processor.processSync(input, { xml: true });
		return source === undefined
			? processor.processSync(input, { mode, xml: true })
			: processor.processSync(input, { mode, source, xml: true });
	}
};

const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

/**
 * Decodes a map's mappings into the source line each generated line starts on.
 * @param {string} mappings the VLQ `mappings` field
 * @returns {(number | null)[]} per generated line, the source line its first mapping names
 */
const firstSourceLines = (mappings) => {
	/** @type {(number | null)[]} */
	const lines = [];
	let sourceLine = 0;
	for (const line of mappings.split(";")) {
		let first = null;
		for (const segment of line === "" ? [] : line.split(",")) {
			/** @type {number[]} */
			const fields = [];
			let value = 0;
			let shift = 0;
			for (const char of segment) {
				const digit = B64.indexOf(char);
				value += (digit & 31) << shift;
				if (digit & 32) {
					shift += 5;
				} else {
					fields.push(value & 1 ? -(value >>> 1) : value >>> 1);
					value = 0;
					shift = 0;
				}
			}
			sourceLine += fields[2];
			if (first === null) first = sourceLine;
		}
		lines.push(first);
	}
	return lines;
};

for (const lang of /** @type {(keyof typeof RUNS)[]} */ (Object.keys(RUNS))) {
	describe(`${lang} copy`, () => {
		it("gives the source back as written, numbering nodes as a walk does", () => {
			/** @type {string[]} */
			const differ = [];
			for (const { name, source } of fixtures(lang)) {
				/** @type {number[]} */
				const walked = [];
				const walk = answerOf(() => {
					RUNS[lang](source, (path) => walked.push(path.ordinal()), {});
					return "";
				});
				if (walk !== "") continue;
				/** @type {number[]} */
				const copied = [];
				const copy = answerOf(() => {
					const result = RUNS[lang](
						source,
						(path) => copied.push(path.ordinal()),
						{ mode: "copy" }
					);
					return result === undefined ? "" : result.code;
				});
				if (copy !== source) differ.push(`${name}: output`);
				if (copied.join() !== walked.join()) differ.push(`${name}: ordinals`);
			}
			expect(differ).toEqual([]);
		});

		it("inserts text before and after a node", () => {
			const { source } = /** @type {{ source: string }} */ (
				fixtures(lang).find(
					({ source }) =>
						answerOf(() => {
							RUNS[lang](source, () => {}, {});
							return "";
						}) === ""
				)
			);
			let start = -1;
			let end = -1;
			const result = RUNS[lang](
				source,
				(path) => {
					if (start !== -1) return;
					start = path.start();
					end = path.end();
					path.insertText("before", "[[");
					path.insertText("after", "]]");
				},
				{ mode: "copy" }
			);
			expect(result && result.code).toBe(
				`${source.slice(0, start)}[[${source.slice(start, end)}]]${source.slice(
					end
				)}`
			);
		});

		it("refuses a tree edit, keeping each node's range on the input", () => {
			const { source } = /** @type {{ source: string }} */ (
				fixtures(lang).find(
					({ source }) =>
						answerOf(() => {
							RUNS[lang](source, () => {}, {});
							return "";
						}) === ""
				)
			);
			expect(() =>
				RUNS[lang](source, (path) => path.remove(), { mode: "copy" })
			).toThrow(
				`${lang} syntax: path.remove() edits the tree, which a \`mode: "copy"\` run keeps as parsed`
			);
		});

		it("puts each node's text back in place of it", () => {
			/** @type {string[]} */
			const differ = [];
			for (const { name, source } of fixtures(lang)) {
				/** @type {number[]} ordinal, start and end per node, in visit order */
				const nodes = [];
				/** @type {Map<number, number>} */
				const at = new Map();
				const walk = answerOf(() => {
					RUNS[lang](
						source,
						{
							enter: (path) => {
								at.set(path.ordinal(), nodes.length);
								nodes.push(path.ordinal(), path.start(), -1);
							},
							exit: (path) => {
								const i = /** @type {number} */ (at.get(path.ordinal()));
								nodes[i + 2] = path.end();
							}
						},
						{}
					);
					return "";
				});
				if (walk !== "") continue;
				// A leaf holds no node after it; leaves that overlap none picked are put back.
				/** @type {Set<number>} */
				const leaves = new Set();
				let pickedEnd = 0;
				for (let i = 0; i < nodes.length; i += 3) {
					const end = nodes[i + 2];
					const leaf = i + 3 >= nodes.length || nodes[i + 4] >= end;
					if (leaf && nodes[i + 1] >= pickedEnd) {
						leaves.add(nodes[i]);
						pickedEnd = end;
					}
				}
				const copy = answerOf(() => {
					const result = RUNS[lang](
						source,
						{
							exit: (path) => {
								if (leaves.has(path.ordinal())) {
									path.replaceText(path.source());
								}
							}
						},
						{ mode: "copy" }
					);
					return result === undefined ? "" : result.code;
				});
				if (copy !== source) differ.push(`${name}: ${copy.slice(0, 80)}`);
			}
			expect(differ).toEqual([]);
		});
	});
}

describe("css copy", () => {
	const big = fixture(
		"css",
		"kept-tree-a-block-past-the-stream-threshold-prints-again-and-again"
	);

	it("edits inside a block the walk streams", () => {
		const result = RUNS.css(
			big,
			(path) => {
				const text = path.source();
				if (text.startsWith("margin:")) {
					path.replaceText(text.replace("margin", "padding"));
				}
			},
			{ mode: "copy" }
		);
		expect(result && result.code).toBe(big.replace(/margin/g, "padding"));
	});

	it("edits a rule a streamed walk enters before its block closes", () => {
		const result = RUNS.css(
			big,
			(path) => {
				if (path.type() === webpack.css.syntax.parser.NodeType.AtRule) {
					if (path.start() === 0) path.replaceText("@media x{}");
					else path.insertText("after", "/*l*/");
				}
			},
			{ mode: "copy" }
		);
		const layer = big.indexOf("@layer");
		const z = big.indexOf(".z{");
		expect(result && result.code).toBe(
			`@media x{}${big.slice(layer, z)}/*l*/${big.slice(z)}`
		);
	});

	it("inserts beside a node, before a replacement of it", () => {
		const result = RUNS.css(
			big,
			(path) => {
				if (path.source() === "z") {
					path.insertText("after", "2");
					path.replaceText("y");
					path.insertText("before", "1");
				}
			},
			{ mode: "copy" }
		);
		expect(result && result.code.slice(-9)).toBe(".1y2{a:b}");
	});

	it("maps each line of the copy to the line it came from", () => {
		const source = fixture(
			"css",
			"source-processor-mode-css-walks-without-printing-when-none-is-asked-for"
		);
		const edited = RUNS.css(
			source,
			(path) => {
				if (path.ordinal() === 1) path.insertText("before", "/*\n*/");
			},
			{ mode: "copy", source: "a.css" }
		);
		const map = /** @type {SourceMap} */ (edited && edited.map);
		// The inserted comment's two lines map to where it went in, then each
		// copied line to its own; the empty line after the last newline has none.
		expect(edited && edited.code).toBe(`/*\n*/${source}`);
		expect(firstSourceLines(map.mappings)).toEqual([0, 0, 1, 2]);
	});

	it("refuses overlapping edits", () => {
		expect(() =>
			RUNS.css(
				big,
				(path) => {
					if (path.source() === ".z{a:b}") path.replaceText("");
					if (path.source() === "b") path.replaceText("c");
				},
				{ mode: "copy" }
			)
		).toThrow(/overlaps/);
	});

	it("refuses a text edit outside a copy, and in a run nested in one", () => {
		expect(() => RUNS.css(big, (path) => path.replaceText(""), {})).toThrow(
			'css syntax: path.replaceText() edits only in a `mode: "copy"` run'
		);
		expect(() =>
			RUNS.css(
				big,
				() => {
					RUNS.css("a{}", (inner) => inner.insertText("after", "x"), {});
				},
				{ mode: "copy" }
			)
		).toThrow(
			'css syntax: path.insertText() edits only in a `mode: "copy"` run'
		);
	});
});

describe("html copy", () => {
	it("edits an element a streamed walk enters before it closes", () => {
		const source = fixture(
			"html",
			"source-processor-a-run-inside-a-run-streamed-outer"
		);
		const result = RUNS.html(
			source,
			(path) => {
				if (path.name() === "div") {
					path.replaceText("<div></div>");
					path.insertText("after", "!");
				}
			},
			{ mode: "copy" }
		);
		expect(result && result.code).toBe("<div></div>!<em>end</em>");
	});

	it("edits the document as the whole input", () => {
		const source = fixture(
			"html",
			"tokenize-should-tokenize-and-roundtrip-basic-html"
		);
		const { NodeType } = webpack.html.syntax.parser;
		const result = RUNS.html(
			source,
			(path) => {
				if (path.type() === NodeType.Document) {
					path.insertText("before", "<!--a-->");
					path.insertText("after", "<!--b-->");
				}
			},
			{ mode: "copy" }
		);
		expect(result && result.code).toBe(`<!--a-->${source}<!--b-->`);
	});
});

describe("markdown copy", () => {
	it("edits a cell ending in an escaped pipe, the pipe included", () => {
		const source = fixture(
			"markdown",
			"gfm-table-a-cell-ending-in-an-escaped-pipe"
		);
		const { SourceProcessor } = webpack;
		const markdownLanguage = webpack.markdown.language;
		const { parser } = webpack.markdown.syntax;
		const result = new SourceProcessor(markdownLanguage)
			.use([parser.NodeType.TableCell], (path) => {
				if (path.source() === "A\\|") path.replaceText("X");
			})
			.processSync(source, { mode: "copy", dialect: "gfm" });
		expect(result.code).toBe(source.replace(/A\\\|/g, "X"));
	});

	it("edits one table cell, a cell the row leaves out included", () => {
		const source = fixture(
			"markdown",
			"prettier-tests-format-markdown-table-empty-md-5eefdd9468d9"
		);
		const { SourceProcessor } = webpack;
		const markdownLanguage = webpack.markdown.language;
		const { parser } = webpack.markdown.syntax;
		const result = new SourceProcessor(markdownLanguage)
			.use([parser.NodeType.TableCell], (path) => {
				const text = path.source();
				if (text === "Bar") path.replaceText("Baz");
				else if (text === "") path.insertText("before", " Z");
			})
			.processSync(source, { mode: "copy", dialect: "gfm" });
		expect(result.code).toBe(
			source.replace("Bar", "Baz").replace(/\|\n/g, "| Z\n")
		);
	});
});
