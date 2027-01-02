// Printing is the other half of `js-parser-unit`: the printer's own parse, then
// the program written back out. `walk` is the floor every mode shares: parse and
// walk, no output. `copy` hands the source back with every literal replaced and
// `beautify` lays the program out for reading. The other three minify: `print`
// neither compresses nor mangles, `mangle` adds renaming, and `minify` is the
// default — compress and mangle. So `mangle - print` is what renaming costs and
// `minify - mangle` what compressing costs. The whole minimizer, workers and
// options included, is `js-minifier-unit`'s.

import fs from "fs";
import { createRequire } from "module";
import { fileURLToPath } from "url";

/** @import syntax from "../../../lib/javascript/syntax.js" */
/** @import { Bench } from "tinybench" */

const require = createRequire(import.meta.url);

/** @type {typeof syntax} */
const {
	SourceProcessor,
	compressionPlugin,
	manglePlugin,
	parser: { NodeType }
} = require("../../../lib/javascript/syntax.js");

/** @type {[string, string, boolean][]} name, source, whether it is a module */
const FIXTURES = [
	[
		"lodash.js",
		fs.readFileSync(require.resolve("lodash/lodash.js"), "utf8"),
		false
	],
	// "three" import condition resolves to build/three.module.js
	[
		"three.module.js",
		fs.readFileSync(fileURLToPath(import.meta.resolve("three")), "utf8"),
		true
	]
];

/** @type {[string, { compress: false | Record<string, never>, mangle: boolean }][]} mode, options */
const MODES = [
	["print", { compress: false, mangle: false }],
	["mangle", { compress: false, mangle: true }],
	["minify", { compress: {}, mangle: true }]
];

/**
 * @param {Bench} bench bench
 * @returns {void}
 */
export default (bench) => {
	for (const [name, source, module] of FIXTURES) {
		/** @type {"module" | "script"} */
		const sourceType = module ? "module" : "script";
		bench.add(`unit benchmark "js-printer-unit", walk (${name})`, () => {
			new SourceProcessor().process(source, { sourceType });
		});
		bench.add(`unit benchmark "js-printer-unit", copy (${name})`, () => {
			new SourceProcessor()
				.use({ [NodeType.Literal]: (path) => path.replaceText("0") })
				.process(source, { mode: "copy", sourceType });
		});
		bench.add(`unit benchmark "js-printer-unit", beautify (${name})`, () => {
			new SourceProcessor().process(source, { mode: "beautify", sourceType });
		});
		for (const [mode, options] of MODES) {
			bench.add(`unit benchmark "js-printer-unit", ${mode} (${name})`, () => {
				const processor = new SourceProcessor();
				// As `jsMinify` applies them
				if (options.compress) processor.use(compressionPlugin);
				if (options.mangle) processor.use(manglePlugin);
				processor.process(source, {
					mode: "minify",
					...options,
					module
				});
			});
		}
	}
};
