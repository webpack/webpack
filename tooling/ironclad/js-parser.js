/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The JavaScript parser compiled to WebAssembly, behind the API of
 * `lib/javascript/syntax-parser.js`: `parseProgram` runs compiled, and the path
 * `A` reads the tree it builds in place, through views over the module's
 * memory. Each facade owns a private copy of the JavaScript module for its path.
 */

const fs = require("fs");
const path = require("path");
const { loadFresh } = require("./compare");
const { compile, instantiate } = require("./compile");

/** @import { CompiledModule } from "./compile.js" */
/** @typedef {typeof import("../../lib/javascript/syntax-parser")} JavascriptParserExports */
/** @import { CollectedComment, SyntaxTree, TreeValue } from "../../lib/javascript/syntax-parser.js" */

const ENTRY = path.join(__dirname, "js-parser-entry.js");
const PARSER = path.join(__dirname, "../../lib/javascript/syntax-parser.js");
// Comments pushed onto an `onComment` array and the parse-error callback: no
// parse through the facade reaches them, so they stay refused, a trap each.
const STUBS = ["Tokenizer.collectComment", "reportParseError"];

const kValue = Symbol("value");
const kRange = Symbol("range");

/**
 * A comment the compiled parse collected, copied out as `LazyComment` shows
 * one: its kind and offsets its own fields, its text and range getters.
 */
class CopiedComment {
	/**
	 * @param {"Block" | "Line"} type its kind
	 * @param {number} start where it starts
	 * @param {number} end where it ends
	 * @param {string} value its text
	 */
	constructor(type, start, end, value) {
		this.type = type;
		this.start = start;
		this.end = end;
		/** @type {string} */
		this[kValue] = value;
		/** @type {[number, number] | undefined} */
		this[kRange] = undefined;
	}

	/**
	 * @returns {string} its text
	 */
	get value() {
		return this[kValue];
	}

	/**
	 * @returns {[number, number]} where it starts and ends
	 */
	get range() {
		let range = this[kRange];
		if (range === undefined) {
			range = /** @type {[number, number]} */ ([this.start, this.end]);
			this[kRange] = range;
		}
		return range;
	}
}

/**
 * @returns {Promise<CompiledModule>} the entry compiled
 */
const compileJsParser = () =>
	compile(fs.readFileSync(ENTRY, "utf8"), "js-parser-entry.js", ENTRY, {
		optimize: true,
		stubs: STUBS
	});

/**
 * @param {CompiledModule=} compiled the entry compiled before, else compiled here
 * @returns {Promise<JavascriptParserExports>} the parser's exports, its `parseProgram` compiled
 */
const loadJsParser = async (compiled) => {
	const module = compiled || (await compileJsParser());
	let wasm = instantiate(module);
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
			if (error instanceof WebAssembly.RuntimeError) wasm = instantiate(module);
			throw error;
		}
	};
	/**
	 * The values are one union, read a part at a time: a number, a string, a
	 * boolean or a template element's texts.
	 * @param {number} count how many the tree holds
	 * @returns {TreeValue[]} them, as the parse on Node.js keeps them
	 */
	const valuesOf = (count) => {
		/** @type {TreeValue[]} */
		const values = [];
		for (let i = 0; i < count; i++) {
			switch (wasm.valueKind(i)) {
				case 1:
					values.push(/** @type {number} */ (wasm.valueNumber(i)));
					break;
				case 2:
					values.push(/** @type {string} */ (wasm.valueText(i)));
					break;
				case 3:
					values.push(false);
					break;
				case 4:
					values.push(true);
					break;
				case 5:
					values.push({
						raw: /** @type {string} */ (wasm.valueText(i)),
						cooked: /** @type {string | null} */ (wasm.cooked(i))
					});
					break;
				default:
					values.push(null);
			}
		}
		return values;
	};
	/**
	 * Compiled code builds no `RegExp` or `bigint`: such a literal's value is
	 * `null` or its digits there, so it is built here, as on Node.js.
	 * @param {SyntaxTree} tree the tree, its values read
	 * @param {string} input the source parsed
	 */
	const builtLiterals = (tree, input) => {
		for (let node = 0; node < tree._nodeCount; node++) {
			const slot = tree._valueSlots[tree._types[node]];
			if (slot === -1) continue;
			const value = tree._slots[tree._bases[node] + slot];
			if (value === 0) continue;
			const held = tree._values[value - 1];
			const start = tree._starts[node];
			const end = tree._ends[node];
			const first = input.charCodeAt(start);
			// A BigInt literal holds its digits there, a `bigint` on Node.js.
			if (typeof held === "string") {
				if (first >= 48 && first <= 57 && input.charCodeAt(end - 1) === 110) {
					tree._values[value - 1] = BigInt(held);
				}
				continue;
			}
			if (held !== null || first !== 47) continue;
			const text = input.slice(start, end);
			const close = text.lastIndexOf("/");
			try {
				tree._values[value - 1] = new RegExp(
					text.slice(1, close),
					text.slice(close + 1)
				);
			} catch (_err) {
				// V8 builds none: the literal holds `null`, as acorn's does.
			}
		}
	};
	const javascript = /** @type {JavascriptParserExports} */ (
		/** @type {unknown} */ (loadFresh(PARSER))
	);
	return {
		...javascript,
		/**
		 * @param {string} input a program
		 * @param {number=} pos where it starts
		 * @param {import("../../lib/javascript/syntax-parser").JavascriptParseOptions=} options what to read it as
		 * @returns {number} the program node
		 */
		parseProgram: (input, pos = 0, options = {}) => {
			const collected = options.comments;
			/** @type {{ type: "Block" | "Line", start: number, end: number, value: string }[]} */
			const lentComments = [];
			const program = guarded(
				() =>
					/** @type {number} */ (
						wasm.parse(
							input,
							pos,
							collected === undefined
								? options
								: { ...options, comments: lentComments }
						)
					)
			);
			if (collected !== undefined) {
				for (const { type, start, end, value } of lentComments) {
					collected.push(
						/** @type {CollectedComment} */ (
							/** @type {unknown} */ (
								new CopiedComment(type, start, end, value)
							)
						)
					);
				}
			}
			const lent = /** @type {Record<string, unknown>} */ (wasm.tree());
			// The path reads a tree of its own module whose columns are the compiled
			// parse's; its values are copied once, as each read of them copies all.
			const tree = new javascript.SyntaxTree();
			for (const { name, type } of module.classes.SyntaxTree.fields) {
				// A rebuild callback is the editor's, unset after a parse.
				if (
					type === null ||
					type.includes("=>") ||
					name === "_values" ||
					name === "_legacyAsserts"
				) {
					continue;
				}
				/** @type {Record<string, unknown>} */ (/** @type {unknown} */ (tree))[
					name
				] = lent[name];
			}
			tree._values = valuesOf(tree._valueCount);
			builtLiterals(tree, input);
			if (wasm.hasLegacyAsserts()) {
				/** @type {Set<number>} */
				const marked = new Set();
				for (let node = 0; node < tree._nodeCount; node++) {
					if (wasm.isLegacyAssert(node)) marked.add(node);
				}
				tree._legacyAsserts = marked;
			}
			javascript.readParsedTree(tree, input);
			return program;
		}
	};
};

module.exports = { compileJsParser, loadJsParser };
