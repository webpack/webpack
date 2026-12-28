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
/** @import { CollectedComment, ReportedComment, SyntaxTree, TreeValue } from "../../lib/javascript/syntax-parser.js" */

const ENTRY = path.join(__dirname, "js-parser-entry.js");
const PARSER = path.join(__dirname, "../../lib/javascript/syntax-parser.js");
// Every function the parser reaches compiles: none stays a trap.
/** @type {string[]} */
const STUBS = [];
// JavaScript's line terminators, `\r\n` one of them.
const LINE_BREAK_REGEXP = /\r\n?|[\n\u2028\u2029]/g;

/**
 * A comment the compiled parse collected, copied out as `LazyComment` shows
 * one: its kind and offsets its own fields, its text and range getters.
 */
class CopiedComment {
	/** @type {string} */
	#value;

	/** @type {[number, number] | undefined} */
	#range;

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
		this.#value = value;
	}

	/**
	 * @returns {string} its text
	 */
	get value() {
		return this.#value;
	}

	/**
	 * @returns {[number, number]} where it starts and ends
	 */
	get range() {
		let range = this.#range;
		if (range === undefined) {
			range = /** @type {[number, number]} */ ([this.start, this.end]);
			this.#range = range;
		}
		return range;
	}
}

/**
 * @returns {Promise<CompiledModule>} the entry compiled
 */
const compileJsParser = () =>
	compile(fs.readFileSync(ENTRY, "utf8"), "js-parser-entry.js", ENTRY, {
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
			// Running out of stack leaves the instance mid-parse too, a trap or not.
			if (
				error instanceof WebAssembly.RuntimeError ||
				error instanceof RangeError
			) {
				wasm = instantiate(module);
			}
			throw error;
		}
	};
	const javascript = /** @type {JavascriptParserExports} */ (
		/** @type {unknown} */ (loadFresh(PARSER))
	);
	/**
	 * Runs a parse, giving the error it throws its `pos` and `loc`: only an
	 * error's name and message leave WebAssembly, its message ending in both.
	 * @template T
	 * @param {string} input the source parsed
	 * @param {() => T} call the parse
	 * @returns {T} what it returns
	 */
	const located = (input, call) => {
		try {
			return guarded(call);
		} catch (error) {
			const at =
				error instanceof SyntaxError
					? / \((\d+):(\d+)\)$/.exec(error.message)
					: null;
			if (at !== null) {
				const line = Number(at[1]);
				const column = Number(at[2]);
				let start = 0;
				for (let i = 1; i < line; i++) {
					LINE_BREAK_REGEXP.lastIndex = start;
					LINE_BREAK_REGEXP.exec(input);
					start = LINE_BREAK_REGEXP.lastIndex;
				}
				Object.assign(/** @type {SyntaxError} */ (error), {
					pos: start + column,
					loc: new javascript.ParserPosition(line, column)
				});
			}
			throw error;
		}
	};
	// Counts the parses, so a tree's values are read from its own parse only.
	let parses = 0;
	/**
	 * The values are one union, read a part at a time: a number, a string, a
	 * boolean or a template element's texts.
	 * @param {number} index which value
	 * @returns {TreeValue} it, as the parse on Node.js keeps it
	 */
	const valueAt = (index) => {
		switch (wasm.valueKind(index)) {
			case 1:
				return /** @type {number} */ (wasm.valueNumber(index));
			case 2:
				return /** @type {string} */ (wasm.valueText(index));
			case 3:
				return false;
			case 4:
				return true;
			case 5:
				return {
					raw: /** @type {string} */ (wasm.valueText(index)),
					cooked: /** @type {string | null} */ (wasm.cooked(index))
				};
			default:
				return null;
		}
	};
	/**
	 * Each value is read out of WebAssembly when first asked for: copying them
	 * all cost more than the parse. Node.js clears a tree's values when the
	 * next tree is read, so one read after the next parse throws.
	 * @param {number} count how many the tree holds
	 * @returns {TreeValue[]} them, read on demand
	 */
	const lazyValues = (count) => {
		const parse = parses;
		/** @type {TreeValue[]} */
		const values = [];
		// Holes until read: filling them took a tenth of a large parse.
		values.length = count;
		const read = new Uint8Array(count);
		/**
		 * @param {string | symbol} key a property
		 * @returns {number} the value it indexes, else -1
		 */
		const indexOf = (key) => {
			if (typeof key !== "string") return -1;
			const index = Number(key);
			return Number.isInteger(index) && index >= 0 && index < count
				? index
				: -1;
		};
		return new Proxy(values, {
			get(target, key) {
				const index = indexOf(key);
				if (index !== -1 && read[index] === 0) {
					if (parse !== parses) {
						throw new Error(
							"javascript syntax: a tree's values are gone once the next parse starts"
						);
					}
					target[index] = valueAt(index);
					read[index] = 1;
				}
				return Reflect.get(target, key);
			},
			set(target, key, value) {
				const index = indexOf(key);
				if (index !== -1) read[index] = 1;
				return Reflect.set(target, key, value);
			},
			has(target, key) {
				return indexOf(key) !== -1 || Reflect.has(target, key);
			}
		});
	};
	/**
	 * Compiled code builds no `RegExp` or `bigint`: such a literal's value is
	 * `null` or its digits there, so it is built here, as on Node.js.
	 * @param {SyntaxTree} tree the tree, its values read on demand
	 * @param {string} input the source parsed
	 */
	const builtLiterals = (tree, input) => {
		const literal = javascript.NodeType.Literal;
		const slot = tree._valueSlots[literal];
		const types = tree._types.subarray(0, tree._nodeCount + 1);
		const bases = tree._bases;
		const slots = tree._slots;
		const starts = tree._starts;
		// Ids run from `1`, `0` standing for no node.
		for (
			let node = types.indexOf(literal, 1);
			node !== -1;
			node = types.indexOf(literal, node + 1)
		) {
			const value = slots[bases[node] + slot];
			if (value === 0) continue;
			const start = starts[node];
			const end = tree._ends[node];
			const first = input.charCodeAt(start);
			// A BigInt literal holds its digits there, a `bigint` on Node.js.
			if (first >= 48 && first <= 57) {
				if (input.charCodeAt(end - 1) === 110) {
					tree._values[value - 1] = BigInt(
						/** @type {string} */ (tree._values[value - 1])
					);
				}
				continue;
			}
			if (first !== 47 || tree._values[value - 1] !== null) continue;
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
	return {
		...javascript,
		/**
		 * @param {string} input a program
		 * @param {number=} pos where it starts
		 * @param {import("../../lib/javascript/syntax-parser").JavascriptParseOptions=} options what to read it as
		 * @returns {number | undefined} the program node, none where an error the callback was told of stopped the parse
		 */
		// One function for both overloads: `undefined` only where a callback was given.
		parseProgram: /** @type {JavascriptParserExports["parseProgram"]} */ (
			/** @type {unknown} */ (
				(
					/** @type {string} */ input,
					/** @type {number} */ pos = 0,
					/** @type {import("../../lib/javascript/syntax-parser").JavascriptParseOptions} */ options = {}
				) => {
					const collected = options.comments;
					/** @type {{ type: "Block" | "Line", start: number, end: number, value: string }[]} */
					const lentComments = [];
					const reported = Array.isArray(options.onComment)
						? options.onComment
						: undefined;
					/** @type {ReportedComment[]} */
					const lentReported = [];
					parses++;
					const program = located(
						input,
						() =>
							/** @type {number} */ (
								wasm.parse(
									input,
									pos,
									collected === undefined && reported === undefined
										? options
										: {
												...options,
												...(collected !== undefined && {
													comments: lentComments
												}),
												...(reported !== undefined && {
													onComment: lentReported
												})
											}
								)
							)
					);
					// Copied back in a record's field order; pushed again in acorn's.
					if (reported !== undefined) {
						for (const {
							type,
							value,
							start,
							end,
							loc,
							range
						} of lentReported) {
							/** @type {ReportedComment} */
							const comment = { type, value, start, end };
							if (loc !== undefined) comment.loc = loc;
							if (range !== undefined) comment.range = range;
							reported.push(comment);
						}
					}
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
					// An error the callback was told of stopped the parse: no tree, as on Node.js.
					if (program === -1) return undefined;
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
						/** @type {Record<string, unknown>} */ (
							/** @type {unknown} */ (tree)
						)[name] = lent[name];
					}
					tree._values = lazyValues(tree._valueCount);
					builtLiterals(tree, input);
					if (wasm.hasLegacyAsserts()) {
						/** @type {Set<number>} */
						const marked = new Set();
						for (let node = 1; node <= tree._nodeCount; node++) {
							if (wasm.isLegacyAssert(node)) marked.add(node);
						}
						tree._legacyAsserts = marked;
					}
					javascript.readParsedTree(tree, input);
					return program;
				}
			)
		)
	};
};

module.exports = { compileJsParser, loadJsParser };
