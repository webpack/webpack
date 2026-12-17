"use strict";

const { fixtures } = require("../helpers/fixture");
const webpack = require("../..");

/** @typedef {import("../../lib/css/syntax-parser").CssProcessOptions["skip"]} CssSkip */

/**
 * A walk where `mode` is absent, else a print in that mode; `skip` is CSS's;
 * `types` are the node types visited, every one when absent.
 * @typedef {{ mode?: "minify" | "beautify", skip?: CssSkip, types?: number[] }} RunOptions
 */

/**
 * One language's run over a source, handing every node it visits to `visit`.
 * @typedef {(input: string, options: RunOptions, visit: (ordinal: number, node: string) => void) => void} Run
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

/**
 * @param {{ NodeType: Record<string, number | string> }} parser a language's parser
 * @returns {Set<number>} its comment node types
 */
const commentTypesOf = (parser) => {
	/** @type {Set<number>} */
	const types = new Set();
	for (const [name, value] of Object.entries(parser.NodeType)) {
		if (/Comment/.test(name) && typeof value === "number") types.add(value);
	}
	return types;
};

/** @type {Record<"css" | "html" | "javascript" | "markdown", Run>} */
const RUNS = {
	css: (input, { mode, skip, types }, visit) => {
		const { SourceProcessor } = webpack;
		const cssLanguage = webpack.css.language;
		const { parser } = webpack.css.syntax;
		const processor = new SourceProcessor(cssLanguage).use(
			types || typesOf(parser),
			(path) => {
				visit(path.ordinal(), `${path.type()}:${path.start()}-${path.end()}`);
			}
		);
		if (mode === undefined) processor.processSync(input, { skip });
		else processor.processSync(input, { mode, skip });
	},
	html: (input, { mode, types }, visit) => {
		const { SourceProcessor } = webpack;
		const htmlLanguage = webpack.html.language;
		const { parser } = webpack.html.syntax;
		const processor = new SourceProcessor(htmlLanguage).use(
			types || typesOf(parser),
			(path) => {
				visit(path.ordinal(), `${path.type()}:${path.start()}-${path.end()}`);
			}
		);
		if (mode === undefined) processor.processSync(input, {});
		else processor.processSync(input, { mode });
	},
	javascript: (input, { mode, types }, visit) => {
		const { SourceProcessor } = webpack;
		const javascriptLanguage = webpack.javascript.language;
		const { parser } = webpack.javascript.syntax;
		const processor = new SourceProcessor(javascriptLanguage).use(
			types || typesOf(parser),
			(path) => {
				visit(path.ordinal(), `${path.type()}:${path.start()}-${path.end()}`);
			}
		);
		if (mode === undefined) processor.processSync(input, {});
		else processor.processSync(input, { mode });
	},
	markdown: (input, { mode, types }, visit) => {
		const { SourceProcessor } = webpack;
		const markdownLanguage = webpack.markdown.language;
		const { parser } = webpack.markdown.syntax;
		const processor = new SourceProcessor(markdownLanguage).use(
			types || typesOf(parser),
			(path) => {
				visit(path.ordinal(), `${path.type()}:${path.start()}-${path.end()}`);
			}
		);
		if (mode === undefined) processor.processSync(input, {});
		else processor.processSync(input, { mode });
	}
};

/**
 * Each node a run visits, by its ordinal.
 * @param {Run} run the language's run
 * @param {string} input the source
 * @param {RunOptions} options the run's options
 * @returns {Map<number, string> | string} the nodes, or why the run gave none: `refused:` and the parser's `SyntaxError`, else `throws:` and any other error, two nodes sharing an ordinal among them
 */
const nodesOf = (run, input, options) => {
	/** @type {Map<number, string>} */
	const nodes = new Map();
	try {
		run(input, options, (ordinal, node) => {
			if (nodes.has(ordinal)) throw new Error(`duplicate ordinal ${ordinal}`);
			nodes.set(ordinal, node);
		});
	} catch (err) {
		const error = /** @type {Error} */ (err);
		return `${error instanceof SyntaxError ? "refused" : "throws"}: ${
			error.message
		}`;
	}
	return nodes;
};

/**
 * Where two runs of the same kind number a node differently.
 * @param {Map<number, string> | string} first the nodes one run visited
 * @param {Map<number, string> | string} second the nodes the same run visited again
 * @returns {string | undefined} the first difference, or why a run failed; undefined when both agree or the parser refuses the input alike in both
 */
const differenceOf = (first, second) => {
	if (typeof first === "string" || typeof second === "string") {
		// Only the parser refusing an input, the same way twice, skips a fixture;
		// where it runs out of stack depends on the stack, so no position is read.
		const refusal = /^refused: ([\s\S]*?)(?: \(\d+:\d+\))?$/;
		const one = typeof first === "string" ? refusal.exec(first) : null;
		const two = typeof second === "string" ? refusal.exec(second) : null;
		if (one !== null && two !== null && one[1] === two[1]) return undefined;
		return `${typeof first === "string" ? first : "nodes"} != ${
			typeof second === "string" ? second : "nodes"
		}`;
	}
	if (first.size !== second.size) return `${first.size} != ${second.size}`;
	for (const [ordinal, node] of first) {
		if (second.get(ordinal) !== node) return `${ordinal} ${node}`;
	}
};

for (const lang of /** @type {(keyof typeof RUNS)[]} */ (Object.keys(RUNS))) {
	describe(`${lang} ordinal`, () => {
		it("numbers every node once, the same again in a run with the same options", () => {
			/** @type {string[]} */
			const differ = [];
			for (const { name, source, options } of fixtures(lang)) {
				// A print builds nodes to print that a walk drops, so each mode is
				// held to itself.
				for (const set of [
					{},
					...options.map((each) => ({ mode: each.mode }))
				]) {
					const difference = differenceOf(
						nodesOf(RUNS[lang], source, set),
						nodesOf(RUNS[lang], source, set)
					);
					if (difference !== undefined) {
						differ.push(`${name} ${JSON.stringify(set)}: ${difference}`);
					}
				}
			}
			expect(differ).toEqual([]);
		});

		it("numbers a node the same whether or not a run visits comments", () => {
			const comments = commentTypesOf(webpack[lang].syntax.parser);
			const types = typesOf(webpack[lang].syntax.parser).filter(
				(type) => !comments.has(type)
			);
			/** @type {string[]} */
			const differ = [];
			for (const { name, source } of fixtures(lang)) {
				const all = nodesOf(RUNS[lang], source, {});
				if (typeof all !== "string") {
					for (const [ordinal, node] of all) {
						if (comments.has(Number(node.split(":")[0]))) all.delete(ordinal);
					}
				}
				const difference = differenceOf(
					all,
					nodesOf(RUNS[lang], source, { types })
				);
				if (difference !== undefined) differ.push(`${name}: ${difference}`);
			}
			expect(differ).toEqual([]);
		});
	});
}

describe("css ordinal", () => {
	it("is the same in two walks skipping the same node types", () => {
		const { NodeType, buildSkipSet } = webpack.css.syntax.parser;
		const skip = {
			types: buildSkipSet([NodeType.Ident, NodeType.Whitespace])
		};
		/** @type {string[]} */
		const differ = [];
		for (const { name, source } of fixtures("css")) {
			const difference = differenceOf(
				nodesOf(RUNS.css, source, { skip }),
				nodesOf(RUNS.css, source, { skip })
			);
			if (difference !== undefined) differ.push(`${name}: ${difference}`);
		}
		expect(differ).toEqual([]);
	});
});
