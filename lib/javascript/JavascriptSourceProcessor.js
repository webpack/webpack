/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { SourceProcessor } = require("../util/SourceProcessor");

/** @import { JavascriptPath, JavascriptPrintContext, JavascriptProcessOptions, JavascriptVisitors, TreeValue } from "./syntax-parser.js" */
/** @import { AnyParts, KeptTree, NodeVisits, OpenedRun, PrintOptions, TreePlugin, VisitorMap } from "../util/SourceProcessor.js" */
/** @import { NodePrintOptions } from "./syntax-printer.js" */
/** @import { JsxPlugin } from "./syntax-jsx-plugin.js" */

/**
 * A plugin of a print, which `use` applies and which reads the one of the
 * process options it names, or none; what it does to the tree is webpack's own.
 * @typedef {TreePlugin<never, never> & { option?: "compress" | "mangle" }} JavascriptPlugin
 */

/**
 * @param {JavascriptPlugin} plugin a plugin
 * @returns {boolean} whether it reads no process option, as the JSX one
 */
const readsNoOption = (plugin) => plugin.option === undefined;

/**
 * The JavaScript grammar behind the minifier's entry: a print with plugins or
 * naming `minify` options has them read, and its source wrapped, before the
 * minify run reads it; any other run is the parser's.
 * @param {string | KeptTree} input the source, or a tree `tree: true` kept
 * @param {JavascriptVisitors} visitors compiled visitor map
 * @param {JavascriptPrintContext | undefined} writer the print context, when printing
 * @param {JavascriptProcessOptions} options process options
 * @param {JavascriptPath | undefined} path the processor's own path, handed to the visitors
 * @param {JavascriptPlugin[]} plugins the plugins `use` applied, in the order they run
 * @param {NodeVisits=} visits visitors to wait for, which go over the tree before it prints
 * @returns {Generator<PromiseLike<void>, KeptTree | undefined, void>} the kept tree's handle, where `tree: true` asked for one
 */
function* grammarSteps(
	input,
	visitors,
	writer,
	options,
	path,
	plugins,
	visits
) {
	const { parser } = require("./syntax");

	if (
		writer === undefined &&
		(options.tree !== true || typeof input !== "string")
	) {
		return visits === undefined
			? parser.grammar(input, visitors, writer, options, path)
			: yield* parser.grammarSteps(
					input,
					visitors,
					writer,
					options,
					path,
					visits
				);
	}

	const minify = require("./terser-option-names");

	if (writer !== undefined && plugins.some(readsNoOption)) {
		if (!plugins.every(readsNoOption) || minify.readsMinifyOptions(options)) {
			throw new TypeError(
				"A print with `jsxPlugin` takes no minify option or other plugin yet"
			);
		}
		yield* parser.walkReadSteps(
			() => {
				const read = parser.readForPlugins(
					/** @type {string | { release: () => void }} */ (input),
					options
				);
				try {
					for (const plugin of plugins) {
						/** @type {JsxPlugin} */ (plugin).apply(
							read,
							/** @type {never} */ (undefined)
						);
					}
				} catch (error) {
					read.tree.release();
					throw error;
				}
				return { ...read, inlined: undefined };
			},
			visitors,
			writer,
			options,
			path,
			visits
		);
		return undefined;
	}

	if (
		!minify.readsMinifyOptions(options) &&
		(writer === undefined || plugins.length === 0)
	) {
		return visits === undefined
			? parser.grammar(input, visitors, writer, options, path)
			: yield* parser.grammarSteps(
					input,
					visitors,
					writer,
					options,
					path,
					visits
				);
	}
	if (options.typescript || options.jsx) {
		throw new TypeError(
			`A ${options.typescript ? "TypeScript" : "JSX"} source prints with no minify option or plugin yet`
		);
	}
	// A minify print reads the source its own way, so a tree kept for one is
	// parsed only if something walks it.
	if (writer === undefined) {
		return parser.keepSource(/** @type {string} */ (input), options.sourceType);
	}
	const read = minify.readMinifyOptions(options, plugins);
	// WHY: a kept tree holds no tokens and the plugins rewrite the tree they
	// print, so a minify reads the kept source its own way, leaving the kept
	// tree for the next run.
	let text =
		typeof input === "string"
			? input
			: parser.keptSource(/** @type {{ release: () => void }} */ (input));
	const wrapper = minify.wrapperOf(read);
	if (wrapper.prefix !== "") {
		text = minify.wrapSource(text, wrapper);
		/** @type {NodePrintOptions} */
		const wrapped = {
			mapsFrom: {
				offset: wrapper.prefix.length,
				trailing: wrapper.suffix.length
			}
		};
		writer.options = { ...writer.options, ...wrapped };
	}
	yield* require("./syntax-printer").minifyRunSteps(
		text,
		visitors,
		writer,
		read,
		path,
		plugins,
		visits
	);
	return undefined;
}

/**
 * The JavaScript grammar, run whole (see `grammarSteps`).
 * @param {string | KeptTree} input the source, or a tree `tree: true` kept
 * @param {JavascriptVisitors} visitors compiled visitor map
 * @param {JavascriptPrintContext | undefined} writer the print context, when printing
 * @param {JavascriptProcessOptions} options process options
 * @param {JavascriptPath | undefined} path the processor's own path, handed to the visitors
 * @param {JavascriptPlugin[]} plugins the plugins `use` applied, in the order they run
 * @returns {KeptTree | undefined} the kept tree's handle, where `tree: true` asked for one
 */
const grammar = (input, visitors, writer, options, path, plugins) =>
	/** @type {KeptTree | undefined} */ (
		grammarSteps(input, visitors, writer, options, path, plugins).next().value
	);

/**
 * @param {string | KeptTree} input the source, or a tree `tree: true` kept
 * @param {NodeVisits} visits the visitors
 * @param {JavascriptPrintContext} writer the print context
 * @param {JavascriptProcessOptions} options process options
 * @param {JavascriptPath} path the run's own path
 * @param {JavascriptPlugin[]} plugins the plugins `use` applied, in the order they run
 * @returns {Generator<PromiseLike<void>, void, void>} the run `openRun` takes
 */
function* printVisited(input, visits, writer, options, path, plugins) {
	yield* grammarSteps(input, [], writer, options, path, plugins, visits);
}

/**
 * Opens a run printing `input` once `visits` went over its tree, its state parked while a visitor is waited for.
 * @param {string | KeptTree} input the source, or a tree `tree: true` kept
 * @param {NodeVisits} visits the visitors
 * @param {JavascriptPrintContext} writer the print context
 * @param {JavascriptProcessOptions} options process options
 * @param {JavascriptPath} path the run's own path
 * @param {JavascriptPlugin[]} plugins the plugins `use` applied, in the order they run
 * @returns {OpenedRun} the run
 */
const openRun = (input, visits, writer, options, path, plugins) => {
	require("./syntax").parser.throwIfWalking();
	return require("./syntax-core").openWalk(
		printVisited(input, visits, writer, options, path, plugins)
	);
};

/**
 * The JavaScript visitor map, each path carrying the run's `state`.
 * @template [S=undefined]
 * @typedef {VisitorMap<JavascriptPath & { readonly state: S }>} JavascriptVisitorMap
 */

/**
 * The generic visitor coordinator (`util/SourceProcessor`) bound to the
 * JavaScript `grammar`, which walks the `SyntaxTree` a parse writes.
 * `process(src, { mode: "minify" })` returns `{ code, map }`, printed by the
 * same walk as `minify` prints a source it neither compresses nor mangles,
 * comments left out; without `mode` it only walks. A print compresses and
 * mangles only with `use(compressionPlugin)` and `use(manglePlugin)`, which its
 * `compress` and `mangle` options configure, or turn off with false. Usage:
 *
 * ```
 * new JavascriptSourceProcessor().use({ [NodeType.CallExpression]: (path) => {} }).process(source, { sourceType: "module" });
 * ```
 * @experimental exposed as `webpack.javascript.syntax.SourceProcessor`; unstable API
 * @template [TState=undefined] what `process` hands every visitor as `path.state`, none by default
 * @extends {SourceProcessor<JavascriptPath, number, TreeValue | undefined, JavascriptProcessOptions, PrintOptions, AnyParts, TState, JavascriptVisitorMap<TState>, JavascriptPlugin>}
 */
class JavascriptSourceProcessor extends SourceProcessor {
	constructor() {
		// The printer is not named here but asked for on the first print, so a
		// walk that only fires visitors never loads it.
		super(
			grammar,
			undefined,
			() => require("./syntax-printer").getNodePrinter(),
			require("./syntax").parser.A,
			require("./syntax-core").visitedTree,
			openRun
		);
		/** @type {JavascriptPlugin[] | undefined} */
		this._plugins = [];
	}
}

module.exports = JavascriptSourceProcessor;
