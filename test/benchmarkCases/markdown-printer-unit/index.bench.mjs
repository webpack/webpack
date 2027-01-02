// Printing is the other half of `markdown-parser-unit`: the same walk, but every
// node also serializes. `walk` is the floor every mode shares: parse and walk, no
// output. Without a plugin a print writes Markdown; `htmlPlugin` writes HTML
// instead and `sanitizePlugin` makes that safe, so `html, sanitized - html` is
// what sanitizing costs. A copy keeps the source but for the visitors'
// edits, here to every text, and refuses both.

import { createRequire } from "module";
import createMarkdown from "../../harness/benchmark/create-markdown.mjs";

/** @import syntax from "../../../lib/markdown/syntax.js" */
/** @import { Bench } from "tinybench" */

const require = createRequire(import.meta.url);

/** @type {typeof syntax} */
const {
	SourceProcessor,
	htmlPlugin,
	parser: { NodeType },
	sanitizePlugin
} = require("../../../lib/markdown/syntax.js");

const source = createMarkdown(400);
/** @type {"gfm"} */
const dialect = "gfm";

/** @type {("beautify" | "minify")[]} */
const MODES = ["beautify", "minify"];

/**
 * @param {Bench} bench bench
 * @returns {void}
 */
export default (bench) => {
	bench.add('unit benchmark "markdown-printer-unit", walk', () => {
		new SourceProcessor().process(source, { dialect });
	});
	bench.add('unit benchmark "markdown-printer-unit", copy', () => {
		new SourceProcessor()
			.use({ [NodeType.Text]: (path) => path.replaceText("text") })
			.process(source, { mode: "copy", dialect });
	});
	for (const mode of MODES) {
		bench.add(`unit benchmark "markdown-printer-unit", ${mode}`, () => {
			new SourceProcessor().process(source, { mode, dialect });
		});
		bench.add(`unit benchmark "markdown-printer-unit", ${mode} (html)`, () => {
			new SourceProcessor().use(htmlPlugin).process(source, { mode, dialect });
		});
	}
	bench.add(
		'unit benchmark "markdown-printer-unit", minify (sanitized)',
		() => {
			new SourceProcessor()
				.use(sanitizePlugin)
				.process(source, { mode: "minify", dialect });
		}
	);
	bench.add(
		'unit benchmark "markdown-printer-unit", minify (html, sanitized)',
		() => {
			new SourceProcessor()
				.use([sanitizePlugin, htmlPlugin])
				.process(source, { mode: "minify", dialect });
		}
	);
};
