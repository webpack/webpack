/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The Markdown parser compiled to WebAssembly, behind the API of
 * `lib/markdown/syntax-parser.js`: `parseMarkdown` runs compiled, and the path
 * `A` reads the tree it builds in place, through views over the module's
 * memory. Each facade owns a private copy of the JavaScript module for its path.
 */

const fs = require("fs");
const path = require("path");
const LocConverter = require("../../lib/util/LocConverter");
const { loadFresh } = require("./compare");
const { instantiate } = require("./instantiate");

/** @import { CompiledModule, FieldCopier } from "./instantiate.js" */
/** @import { MarkdownParseOptions } from "../../lib/markdown/syntax-parser.js" */
/** @import { MarkdownFrontmatterKind } from "../../lib/markdown/syntax-core.js" */
/** @typedef {typeof import("../../lib/markdown/syntax-parser")} MarkdownParserExports */

const ENTRY = path.join(__dirname, "markdown-parser-entry.js");
const PARSER = path.join(__dirname, "../../lib/markdown/syntax-parser.js");
const CORE = path.join(__dirname, "../../lib/markdown/syntax-core.js");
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
const compileMarkdownParser = () =>
	// Loaded here, as only compiling one needs the compiler.
	require("./compile").compile(
		fs.readFileSync(ENTRY, "utf8"),
		"markdown-parser-entry.js",
		ENTRY
	);

/**
 * Compiled code takes the frontmatter kinds listed, which `true` and one kind
 * are short for.
 * @param {MarkdownParseOptions} options parse options
 * @returns {MarkdownParseOptions} the same, `frontmatter` listing its kinds
 */
const listedFrontmatter = (options) => {
	const raw = options.frontmatter;
	/** @type {MarkdownFrontmatterKind[] | undefined} */
	const kinds =
		raw === true
			? ["yaml"]
			: raw === "yaml" || raw === "toml"
				? [raw]
				: Array.isArray(raw)
					? raw
					: undefined;
	return { ...options, frontmatter: kinds };
};

/**
 * @param {CompiledModule=} compiled the entry compiled before, else compiled here
 * @returns {Promise<MarkdownParserExports>} the parser's exports, `parseMarkdown` compiled
 */
const loadMarkdownParser = async (compiled) => {
	const module = compiled || (await compileMarkdownParser());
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
	const javascript = /** @type {MarkdownParserExports} */ (
		loadFresh(PARSER, modules)
	);
	// The parse state and tree are the core's, which this copy of the parser loaded.
	const core = /** @type {{ exports: Record<string, EXPECTED_ANY> }} */ (
		modules.get(CORE)
	).exports;
	/** @type {Record<string, unknown>} */
	const state = core.S;
	/** @type {Record<string, unknown>} */
	const tree = core.T;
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
		state._locConverter = new LocConverter(
			/** @type {string} */ (state._input),
			"html"
		);
	};
	return /** @type {MarkdownParserExports} */ ({
		...javascript,
		/**
		 * @param {unknown} input Markdown source
		 * @param {number=} pos where to start
		 * @param {MarkdownParseOptions=} options parse options
		 * @returns {number} the root node
		 */
		parseMarkdown: (input, pos = 0, options = {}) => {
			if (typeof input !== "string") {
				throw new TypeError(
					"parseMarkdown: the compiled parser reads a source string"
				);
			}
			const listed = listedFrontmatter(options);
			const root = guarded(
				() => /** @type {number} */ (wasm.parse(input, pos, listed))
			);
			settle();
			return root;
		}
	});
};

module.exports = { compileMarkdownParser, loadMarkdownParser };
