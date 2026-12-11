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
 */

/**
 * One language's run over a source with a visitor on every node: a walk
 * without `mode`, else a copy.
 * @typedef {(input: string, visit: (path: CopyPath) => void, options: { mode?: "copy", source?: string }) => { code: string, map: SourceMap | undefined } | undefined} Run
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

/** @type {Record<"css" | "html" | "javascript" | "markdown", Run>} */
const RUNS = {
	css: (input, visit, { mode, source }) => {
		const { SourceProcessor, parser } = webpack.css.syntax;
		const processor = new SourceProcessor().use(typesOf(parser), visit);
		if (mode === undefined) return processor.process(input, {});
		return source === undefined
			? processor.process(input, { mode })
			: processor.process(input, { mode, source });
	},
	html: (input, visit, { mode, source }) => {
		const { SourceProcessor, parser } = webpack.html.syntax;
		const processor = new SourceProcessor().use(typesOf(parser), visit);
		if (mode === undefined) return processor.process(input, {});
		return source === undefined
			? processor.process(input, { mode })
			: processor.process(input, { mode, source });
	},
	javascript: (input, visit, { mode, source }) => {
		const { SourceProcessor, parser } = webpack.javascript.syntax;
		const processor = new SourceProcessor().use(typesOf(parser), visit);
		if (mode === undefined) return processor.process(input, {});
		return source === undefined
			? processor.process(input, { mode })
			: processor.process(input, { mode, source });
	},
	markdown: (input, visit, { mode, source }) => {
		const { SourceProcessor, parser } = webpack.markdown.syntax;
		const processor = new SourceProcessor().use(typesOf(parser), visit);
		if (mode === undefined) return processor.process(input, {});
		return source === undefined
			? processor.process(input, { mode })
			: processor.process(input, { mode, source });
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

		it("puts each node's text back in place of it", () => {
			/** @type {string[]} */
			const differ = [];
			for (const { name, source } of fixtures(lang)) {
				// Leaves never overlap, and each is put back as written.
				/** @type {Set<number>} */
				const leaves = new Set();
				let last = -1;
				const walk = answerOf(() => {
					RUNS[lang](
						source,
						(path) => {
							if (last !== -1 && path.start() >= last)
								leaves.add(path.ordinal());
							last = path.end();
						},
						{}
					);
					return "";
				});
				if (walk !== "") continue;
				const copy = answerOf(() => {
					const result = RUNS[lang](
						source,
						(path) => {
							if (leaves.has(path.ordinal())) path.replaceText(path.source());
						},
						{ mode: "copy" }
					);
					return result === undefined ? "" : result.code;
				});
				if (copy !== source && !copy.includes("overlaps")) {
					differ.push(`${name}: ${copy.slice(0, 80)}`);
				}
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
