// TypeScript is read two ways. `full` writes the types into the tree, as a tool
// that prints or inspects them needs; `strip` steps over them, as a build with
// `experiments.typescript` does. Each runs over a `.ts` and, for `full` and
// `strip` alike, a `.tsx` source, where `<` may open a type or an element.
// Printing is `typescript-printer-unit`'s and plain JSX `jsx-parser-unit`'s.

import fs from "fs";
import { createRequire } from "module";
import path from "path";
import createComponents from "../../harness/benchmark/create-components.mjs";

/** @import syntax from "../../../lib/javascript/syntax.js" */
/** @import { Bench } from "tinybench" */

const require = createRequire(import.meta.url);

/** @type {typeof syntax} */
const JavascriptParser = require("../../../lib/javascript/JavascriptParser.js");
const {
	SourceProcessor,
	parser: { NodeType, parseProgram }
} = require("../../../lib/javascript/syntax.js");
const {
	blankTypeScript
} = require("../../../lib/typescript/blankTypeScript.js");

// Real-world ~175 KiB of type-heavy TypeScript, resolved through package.json
// as the package's `exports` names no source file.
const schemas = fs.readFileSync(
	path.join(
		path.dirname(require.resolve("zod/package.json")),
		"src/v4/core/schemas.ts"
	),
	"utf8"
);

/** @type {[string, string, boolean][]} name, source, whether it holds JSX */
const FIXTURES = [
	["zod schemas.ts", schemas, false],
	["components.tsx", createComponents(150, true), true]
];

/** @type {[string, true | "strip"][]} name, the `typescript` option */
const READS = [
	["full", true],
	["strip", "strip"]
];

const NOOP = () => {};

/**
 * @param {Bench} bench bench
 * @returns {void}
 */
export default (bench) => {
	for (const [name, source, jsx] of FIXTURES) {
		for (const [read, typescript] of READS) {
			// The parse alone.
			bench.add(
				`unit benchmark "typescript-parser-unit", parseProgram ${read} (${name})`,
				() => {
					parseProgram(source, 0, { typescript, jsx });
				}
			);
		}
		// Grammar: parse + visitor walk (SourceProcessor).
		bench.add(
			`unit benchmark "typescript-parser-unit", process full (${name}, Identifier+TSTypeReference visitors)`,
			() => {
				new SourceProcessor()
					.use({
						[NodeType.Identifier]: NOOP,
						[NodeType.TSTypeReference]: NOOP
					})
					.process(source, { typescript: true, jsx });
			}
		);
	}

	// What a build pays for a TypeScript module: the parse and webpack's own walk,
	// then the types blanked out of the source it emits.
	// The parser asks the module what file it reads, and keeps the ranges on it.
	const module = { nameForCondition: () => "/schemas.ts", buildInfo: {} };
	bench.add(
		'unit benchmark "typescript-parser-unit", JavascriptParser (zod schemas.ts)',
		() => {
			new JavascriptParser("module", { typescript: true }).parse(schemas, {
				module
			});
		}
	);
	/** @type {number[]} */
	const ranges = [];
	parseProgram(schemas, 0, { typescript: "strip", typeRanges: ranges });
	bench.add(
		'unit benchmark "typescript-parser-unit", blankTypeScript (zod schemas.ts)',
		() => {
			blankTypeScript(schemas, ranges);
		}
	);
};
