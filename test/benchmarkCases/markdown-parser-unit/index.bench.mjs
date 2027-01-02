// Both dialects read the same document: GFM adds tables, task lists, footnotes,
// strikethrough and bare URLs, which CommonMark reads as text. Printing is
// `markdown-printer-unit`'s.

import { createRequire } from "module";
import createMarkdown from "../../harness/benchmark/create-markdown.mjs";

/** @import syntax from "../../../lib/markdown/syntax.js" */
/** @import { Bench } from "tinybench" */

const require = createRequire(import.meta.url);

/** @type {typeof syntax} */
const {
	SourceProcessor,
	parser: { NodeType, parseMarkdown, tokenize }
} = require("../../../lib/markdown/syntax.js");

const markdown = createMarkdown(400);

/** @type {("commonmark" | "gfm")[]} */
const DIALECTS = ["commonmark", "gfm"];

const NOOP = () => {};

/**
 * @param {Bench} bench bench
 * @returns {void}
 */
export default (bench) => {
	// Whole-document parse: the main entry.
	for (const dialect of DIALECTS) {
		bench.add(
			`unit benchmark "markdown-parser-unit", parseMarkdown (${dialect})`,
			() => {
				parseMarkdown(markdown, 0, { dialect });
			}
		);
	}

	// Block structure and inline content on their own.
	for (const [name, source] of [
		["long paragraph", "some *emphasis*, `code` and [a](b) ".repeat(4000)],
		["nested lists", "- a\n  - b\n    - c\n      - d\n".repeat(1000)]
	]) {
		bench.add(
			`unit benchmark "markdown-parser-unit", parseMarkdown (${name})`,
			() => {
				parseMarkdown(source);
			}
		);
	}

	// Grammar: parse + visitor walk (SourceProcessor).
	bench.add(
		'unit benchmark "markdown-parser-unit", process (Link+Text visitors)',
		() => {
			new SourceProcessor()
				.use({ [NodeType.Link]: NOOP, [NodeType.Text]: NOOP })
				.process(markdown, { dialect: "gfm" });
		}
	);

	// Tokenizer throughput (push interface).
	bench.add('unit benchmark "markdown-parser-unit", tokenize', () => {
		tokenize(markdown, 0, { enter: NOOP, exit: NOOP });
	});
};
