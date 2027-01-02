// Printing is the other half of `typescript-parser-unit`: the full tree, types
// included, walked and written back out. Every fixture runs in all the modes the
// processor has. `walk` is the floor the others share: parse and walk, no
// output. `copy` hands the source back with every literal replaced, `beautify`
// and `minify` print every node. No minify option goes with TypeScript yet, so
// `minify` only drops whitespace.

import fs from "fs";
import { createRequire } from "module";
import path from "path";
import createComponents from "../../harness/benchmark/create-components.mjs";

/** @import syntax from "../../../lib/javascript/syntax.js" */
/** @import { Bench } from "tinybench" */

const require = createRequire(import.meta.url);

/** @type {typeof syntax} */
const {
	SourceProcessor,
	jsxPlugin,
	parser: { NodeType }
} = require("../../../lib/javascript/syntax.js");

/** @type {[string, string, boolean][]} name, source, whether it holds JSX */
const FIXTURES = [
	[
		"zod schemas.ts",
		fs.readFileSync(
			path.join(
				path.dirname(require.resolve("zod/package.json")),
				"src/v4/core/schemas.ts"
			),
			"utf8"
		),
		false
	],
	["components.tsx", createComponents(150, true), true]
];

/** @type {("beautify" | "minify")[]} */
const MODES = ["beautify", "minify"];

/**
 * @param {Bench} bench bench
 * @returns {void}
 */
export default (bench) => {
	for (const [name, source, jsx] of FIXTURES) {
		bench.add(
			`unit benchmark "typescript-printer-unit", walk (${name})`,
			() => {
				new SourceProcessor().process(source, { typescript: true, jsx });
			}
		);
		bench.add(
			`unit benchmark "typescript-printer-unit", copy (${name})`,
			() => {
				new SourceProcessor()
					.use({ [NodeType.Literal]: (path) => path.replaceText('"x"') })
					.process(source, { mode: "copy", typescript: true, jsx });
			}
		);
		for (const mode of MODES) {
			bench.add(
				`unit benchmark "typescript-printer-unit", ${mode} (${name})`,
				() => {
					new SourceProcessor().process(source, {
						mode,
						typescript: true,
						jsx
					});
				}
			);
		}
		if (!jsx) continue;
		// Elements turned into calls, the types around them kept.
		bench.add(
			`unit benchmark "typescript-printer-unit", minify with jsxPlugin (${name})`,
			() => {
				new SourceProcessor()
					.use(jsxPlugin())
					.process(source, { mode: "minify", typescript: true, jsx });
			}
		);
	}
};
