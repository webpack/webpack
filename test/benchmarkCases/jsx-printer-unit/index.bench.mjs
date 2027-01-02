// Printing is the other half of `jsx-parser-unit`. Every mode the processor has
// runs without a plugin, which writes the elements back as JSX, and both that
// print nodes run with `jsxPlugin`, which turns them into calls: `minify with
// jsxPlugin - minify` is what the rewrite costs. `walk` is the floor they share:
// parse and walk, no output. A copy keeps the source but for the visitors'
// edits, here to every literal, so it has no plugin to measure.

import { createRequire } from "module";
import createComponents from "../../harness/benchmark/create-components.mjs";

/** @import syntax from "../../../lib/javascript/syntax.js" */
/** @import { JsxPluginOptions } from "../../../lib/javascript/syntax-jsx-plugin.js" */
/** @import { Bench } from "tinybench" */

const require = createRequire(import.meta.url);

/** @type {typeof syntax} */
const {
	SourceProcessor,
	jsxPlugin,
	parser: { NodeType }
} = require("../../../lib/javascript/syntax.js");

const source = createComponents(200, false);

/** @type {[string, "beautify" | "minify", JsxPluginOptions][]} name, mode, plugin options */
const PLUGIN_RUNS = [
	["beautify with jsxPlugin (automatic)", "beautify", {}],
	["minify with jsxPlugin (automatic)", "minify", {}],
	["minify with jsxPlugin (classic)", "minify", { runtime: "classic" }],
	["minify with jsxPlugin (development)", "minify", { development: true }]
];

/**
 * @param {Bench} bench bench
 * @returns {void}
 */
export default (bench) => {
	bench.add('unit benchmark "jsx-printer-unit", walk', () => {
		new SourceProcessor().process(source, { jsx: true });
	});
	bench.add('unit benchmark "jsx-printer-unit", copy', () => {
		new SourceProcessor()
			.use({ [NodeType.Literal]: (path) => path.replaceText('"x"') })
			.process(source, { mode: "copy", jsx: true });
	});
	bench.add('unit benchmark "jsx-printer-unit", beautify', () => {
		new SourceProcessor().process(source, { mode: "beautify", jsx: true });
	});
	bench.add('unit benchmark "jsx-printer-unit", minify', () => {
		new SourceProcessor().process(source, { mode: "minify", jsx: true });
	});

	for (const [name, mode, options] of PLUGIN_RUNS) {
		bench.add(`unit benchmark "jsx-printer-unit", ${name}`, () => {
			new SourceProcessor()
				.use(jsxPlugin(options))
				.process(source, { mode, jsx: true });
		});
	}
};
