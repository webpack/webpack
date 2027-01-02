// JSX is read by the JavaScript parser with `jsx` on. `.tsx` sources are
// `typescript-parser-unit`'s and printing is `jsx-printer-unit`'s.

import { createRequire } from "module";
import createComponents from "../../harness/benchmark/create-components.mjs";

/** @import syntax from "../../../lib/javascript/syntax.js" */
/** @import { Bench } from "tinybench" */

const require = createRequire(import.meta.url);

/** @type {typeof syntax} */
const {
	SourceProcessor,
	parser: { NodeType, parseProgram }
} = require("../../../lib/javascript/syntax.js");

const components = createComponents(200, false);

// One element holding many, and one path of them 20 deep: together they
// separate the cost of a sibling from the cost of a level.
const SIBLINGS = `<ul>${'<li className="a">text &amp; more</li>'.repeat(
	8000
)}</ul>;`;
const NESTED = `${"<div>".repeat(20)}<br />${"</div>".repeat(20)};\n`.repeat(
	400
);

const NOOP = () => {};

/**
 * @param {Bench} bench bench
 * @returns {void}
 */
export default (bench) => {
	for (const [name, source] of [
		["components.jsx", components],
		["flat siblings", SIBLINGS],
		["deep nesting", NESTED]
	]) {
		bench.add(
			`unit benchmark "jsx-parser-unit", parseProgram (${name})`,
			() => {
				parseProgram(source, 0, { jsx: true });
			}
		);
	}

	// Grammar: parse + visitor walk (SourceProcessor).
	bench.add(
		'unit benchmark "jsx-parser-unit", process (components.jsx, JSXElement+JSXAttribute visitors)',
		() => {
			new SourceProcessor()
				.use({
					[NodeType.JSXElement]: NOOP,
					[NodeType.JSXAttribute]: NOOP
				})
				.process(components, { jsx: true });
		}
	);
};
