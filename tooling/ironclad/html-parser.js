/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The HTML parser compiled to WebAssembly, behind the API of
 * `lib/html/syntax-parser.js`: `parseHtml` and `tokenize` run compiled, and the
 * path `A` reads the tree they build in place, through views over the module's
 * memory. Each facade owns a private copy of the JavaScript module for its path.
 */

const fs = require("fs");
const path = require("path");
const { loadFresh } = require("./compare");
const { instantiate } = require("./instantiate");

/** @import { CompiledModule, FieldCopier } from "./instantiate.js" */
/** @typedef {typeof import("../../lib/html/syntax-parser")} HtmlParserExports */

const ENTRY = path.join(__dirname, "html-parser-entry.js");
const PARSER = path.join(__dirname, "../../lib/html/syntax-parser.js");
const CORE = path.join(__dirname, "../../lib/html/syntax-core.js");
// The tree walkers no parse reaches: they stay refused, a trap each.
const STUBS = ["enterNode", "exitNode", "walkRun"];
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
// What the path keeps for itself between reads, never the parse's.
const OWN_FIELDS = new Set(["_input", "_cursorEpoch"]);

/**
 * @returns {Promise<CompiledModule>} the entry compiled
 */
const compileHtmlParser = () =>
	// Loaded here, as only compiling one needs the compiler.
	require("./compile").compile(
		fs.readFileSync(ENTRY, "utf8"),
		"html-parser-entry.js",
		ENTRY,
		{
			stubs: STUBS
		}
	);

/**
 * @param {CompiledModule=} compiled the entry compiled before, else compiled here
 * @returns {Promise<HtmlParserExports>} the parser's exports, its parse and tokenizer compiled
 */
const loadHtmlParser = async (compiled) => {
	const module = compiled || (await compileHtmlParser());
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
	const path = /** @type {HtmlParserExports["A"]} */ (javascript.A);
	const valueOf = path.value;
	/**
	 * @param {number=} node a node, the current one when left out
	 * @returns {string} its value; an XML attribute's decoded where its entities are
	 */
	path.value = (node) =>
		node !== undefined && node < 0 && state._xmlMode
			? /** @type {string} */ (wasm.attributeValue(node))
			: valueOf.call(path, node);
	state._piTargets = {
		/**
		 * @param {number} node a processing instruction
		 * @returns {string | undefined} its target
		 */
		get: (node) => /** @type {string | undefined} */ (wasm.piTarget(node))
	};
	const scalars = new Set(
		module.classes.SyntaxParser.fields
			.filter(({ name, type }) => SCALARS.has(type) && !OWN_FIELDS.has(name))
			.map(({ name }) => name)
	);
	const copyState = () =>
		/** @type {FieldCopier} */ (lentState.copier)(scalars);
	let copyScalars = copyState();
	/**
	 * Copies what the compiled parse left in its state, for the path's helpers.
	 * @param {string} input the source parsed
	 */
	const settle = (input) => {
		copyScalars(lentState, state);
		state._input = input;
		// `loc` makes its own on first use, over this source.
		state._locConverter = undefined;
		// What the path decoded and kept read the tree that is gone.
		state._xmlAttributeValues.length = 0;
		// Every cursor the path kept reads a tree that is gone.
		state._cursorEpoch = (state._cursorEpoch + 1) | 0;
	};
	return /** @type {HtmlParserExports} */ ({
		...javascript,
		/**
		 * @param {string} input HTML or XML source
		 * @param {number=} pos where to start
		 * @param {Record<string, unknown>=} options parse options
		 * @returns {number} the document node
		 */
		parseHtml: (input, pos = 0, options = {}) => {
			const document = guarded(
				() => /** @type {number} */ (wasm.parse(input, pos, options))
			);
			settle(input);
			return document;
		},
		/**
		 * @param {string} input HTML source
		 * @param {number=} pos where to start
		 * @param {Record<string, unknown>=} callbacks what each token is reported to
		 * @returns {number} where it stopped
		 */
		tokenize: (input, pos = 0, callbacks = {}) =>
			guarded(() => /** @type {number} */ (wasm.tokens(input, pos, callbacks)))
	});
};

module.exports = { compileHtmlParser, loadHtmlParser };
