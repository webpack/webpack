/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The CSS parser compiled to WebAssembly, behind the API of
 * `lib/css/syntax-parser.js`: the `parseA*` entry points run compiled, and the
 * path `A` reads the tree they build in place, through views over the module's
 * memory. Each facade owns a private copy of the JavaScript module for its path.
 */

const fs = require("fs");
const path = require("path");
const LocConverter = require("../../lib/util/LocConverter");
const { loadFresh } = require("./compare");
const { instantiate } = require("./instantiate");

/** @import { CompiledModule, FieldCopier } from "./instantiate.js" */
/** @typedef {typeof import("../../lib/css/syntax-parser")} CssParserExports */

const ENTRY = path.join(__dirname, "css-parser-entry.js");
const PARSER = path.join(__dirname, "../../lib/css/syntax-parser.js");
const CORE = path.join(__dirname, "../../lib/css/syntax-core.js");
// The printer's streaming and its reading of plain preludes, which no parse
// reaches: each stays refused, a trap.
const STUBS = [
	"consumeAPlainPrelude",
	"heldForLayerGather",
	"streamActivate",
	"streamFinishBlock",
	"streamKeepsDeclarations",
	"streamOnNode"
];
// A parser field's types read as one JavaScript value, copied after each parse.
const SCALARS = new Set([
	"bool",
	"i32",
	"u8",
	"u16",
	"u32",
	"f64",
	"string",
	"string | null",
	"string | undefined"
]);

/**
 * @returns {Promise<CompiledModule>} the entry compiled
 */
const compileCssParser = () =>
	// Loaded here, as only compiling one needs the compiler.
	require("./compile").compile(
		fs.readFileSync(ENTRY, "utf8"),
		"css-parser-entry.js",
		ENTRY,
		{
			stubs: STUBS
		}
	);

/**
 * @param {string} listed node ids, each after a comma
 * @returns {number[]} the nodes
 */
const nodesOf = (listed) =>
	listed === "" ? [] : listed.slice(1).split(",").map(Number);

/**
 * @param {CompiledModule=} compiled the entry compiled before, else compiled here
 * @returns {Promise<CssParserExports>} the parser's exports, its `parseA*` entry points compiled
 */
const loadCssParser = async (compiled) => {
	const module = compiled || (await compileCssParser());
	let wasm = instantiate(module);
	let lentTree = /** @type {Record<string, unknown>} */ (wasm.tree());
	let lentState = /** @type {Record<string, unknown>} */ (wasm.state());
	/**
	 * Runs a call into WebAssembly; a trap ends that instance, as a panic ends
	 * a Rust program, so the next call gets a fresh one.
	 * @template T
	 * @param {() => T} call the call
	 * @returns {T} what it returns
	 */
	const guarded = (call) => {
		try {
			return call();
		} catch (error) {
			if (error instanceof WebAssembly.RuntimeError) {
				wasm = instantiate(module);
				lentTree = /** @type {Record<string, unknown>} */ (wasm.tree());
				lentState = /** @type {Record<string, unknown>} */ (wasm.state());
				copyScalars = copyState();
			}
			throw error;
		}
	};
	/** @type {Map<string, { exports: Record<string, unknown> }>} */
	const modules = new Map();
	const javascript = loadFresh(PARSER, modules);
	// The parse state is the core's, which this copy of the parser loaded.
	const state = /** @type {Record<string, EXPECTED_ANY>} */ (
		/** @type {{ exports: Record<string, unknown> }} */ (modules.get(CORE))
			.exports.S
	);
	const tree = state._tree;
	/**
	 * @param {string} name a column of the tree
	 * @returns {unknown} it, where the compiled parse wrote it
	 */
	const column = (name) => lentTree[name];
	// The tree's columns are read where the compiled parse wrote them.
	for (const { name } of module.classes.SyntaxTree.fields) {
		Object.defineProperty(tree, name, {
			configurable: true,
			get: column.bind(null, name)
		});
	}
	const scalars = new Set(
		module.classes.SyntaxParser.fields
			.filter(({ name, type }) => SCALARS.has(type))
			.map(({ name }) => name)
	);
	const copyState = () =>
		/** @type {FieldCopier} */ (lentState.copier)(scalars);
	let copyScalars = copyState();
	/**
	 * Copies what the compiled parse left in its state, for the path's helpers.
	 */
	const settle = () => {
		copyScalars(lentState, state);
		// The path's own converter, over the same text: a line and column is all it asks.
		state._locConverter = new LocConverter(state._input, "css");
		state.locConverter = state._locConverter;
	};
	/**
	 * @template T
	 * @param {string} name the entry point
	 * @param {(input: string, pos: number, options: Record<string, unknown>) => T} call its compiled call
	 * @returns {(input: unknown, pos?: number, options?: Record<string, unknown>) => T} the entry point, on a source string
	 */
	const entry =
		(name, call) =>
		(input, pos = 0, options = {}) => {
			if (typeof input !== "string") {
				throw new TypeError(
					`${name}: the compiled parser reads a source string, not a token stream`
				);
			}
			const result = guarded(() => call(input, pos, options));
			settle();
			return result;
		};
	return /** @type {CssParserExports} */ ({
		...javascript,
		parseAStylesheet: entry(
			"parseAStylesheet",
			(input, pos, options) =>
				/** @type {number} */ (wasm.stylesheet(input, pos, options))
		),
		parseARule: entry("parseARule", (input, pos, options) => {
			const node = /** @type {number} */ (wasm.rule(input, pos, options));
			return node === 0 ? undefined : node;
		}),
		parseADeclaration: entry("parseADeclaration", (input, pos, options) => {
			const node = /** @type {number} */ (
				wasm.declaration(input, pos, options)
			);
			return node === 0 ? undefined : node;
		}),
		parseAComponentValue: entry(
			"parseAComponentValue",
			(input, pos, options) => {
				const node = /** @type {number} */ (
					wasm.componentValue(input, pos, options)
				);
				return node === 0 ? undefined : node;
			}
		),
		parseAListOfComponentValues: entry(
			"parseAListOfComponentValues",
			(input, pos, options) =>
				nodesOf(
					/** @type {string} */ (wasm.componentValues(input, pos, options))
				)
		),
		parseABlocksContents: entry(
			"parseABlocksContents",
			(input, pos, options) => {
				const [decls, rules] = /** @type {string} */ (
					wasm.blocksContents(input, pos, options)
				).split(";", 2);
				return { decls: nodesOf(decls), rules: nodesOf(rules) };
			}
		)
	});
};

module.exports = { compileCssParser, loadCssParser };
