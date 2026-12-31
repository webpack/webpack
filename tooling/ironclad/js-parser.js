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
const { instantiate } = require("./instantiate");

/** @import { CompiledModule, FieldCopier } from "./instantiate.js" */
/** @typedef {typeof import("../../lib/javascript/syntax-parser")} JavascriptParserExports */
/** @import { CollectedComment, ReportedComment, SyntaxTree, Token, TokenType, TreeValue } from "../../lib/javascript/syntax-parser.js" */

const ENTRY = path.join(__dirname, "js-parser-entry.js");
const PARSER = path.join(__dirname, "../../lib/javascript/syntax-parser.js");
// Every function the parser reaches compiles but the full TypeScript parse,
// whose classes are left out: `parseProgram` refuses that before the trap.
const STUBS = ["parseTypeScript"];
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
	// Loaded here, as only compiling one needs the compiler.
	require("./compile").compile(
		fs.readFileSync(ENTRY, "utf8"),
		"js-parser-entry.js",
		ENTRY,
		{
			// Its constructor keeps a closure over `onToken`: known, so it is built once.
			counts: ["(Tokenizer) => void"],
			stubs: STUBS
		}
	);

// The tables of where each node type keeps its fields: constants of the
// library, which a tree made here holds already.
const LAYOUT_FIELDS = new Set([
	"_slotCounts",
	"_fieldSlots",
	"_partSlots",
	"_nameSlots",
	"_valueSlots",
	"_childFrom",
	"_childSlots",
	"_fieldStride",
	"_partStride"
]);

/**
 * @param {CompiledModule=} compiled the entry compiled before, else compiled here
 * @returns {Promise<JavascriptParserExports>} the parser's exports, its `parseProgram` compiled
 */
const loadJsParser = async (compiled) => {
	const module = compiled || (await compileJsParser());
	let wasm = instantiate(module);
	// Copies a tree's fields, made from the instance's first tree.
	/** @type {ReturnType<FieldCopier> | undefined} */
	let copyTree;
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
				copyTree = undefined;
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
	// Each token type of the library by its label, which the compiled one's says too.
	/** @type {Map<string, TokenType>} */
	const typesByLabel = new Map(
		Object.values(javascript.tokTypes).map((type) => [type.label, type])
	);
	/**
	 * A token the compiled parse gave, as `onToken` receives one on Node.js. The
	 * `bigint` and `RegExp` compiled code builds none of are built here.
	 * @param {Token} given it, its fields read or copied out of WebAssembly
	 * @returns {Token} the token
	 */
	const tokenOf = ({ type, value, start, end, loc, range }) => {
		/** @type {Token} */
		const token = Object.create(javascript.Token.prototype);
		const { label } = type;
		token.type = /** @type {TokenType} */ (typesByLabel.get(label));
		token.value = value === undefined ? undefined : value;
		if (label === "num" && typeof value === "string") {
			token.value = BigInt(value);
		} else if (label === "regexp") {
			const { pattern, flags } =
				/** @type {{ pattern: string, flags: string }} */ (value);
			/** @type {RegExp | null} */
			let built = null;
			try {
				built = new RegExp(pattern, flags);
			} catch (_err) {
				// V8 builds none: the token holds `null`, as on Node.js.
			}
			token.value = { pattern, flags, value: built };
		}
		token.start = start;
		token.end = end;
		if (loc !== undefined) token.loc = loc;
		if (range !== undefined) token.range = range;
		return token;
	};
	/**
	 * Each value is read out of WebAssembly when first asked for: copying them
	 * all cost more than the parse. Node.js clears a tree's values when the
	 * next tree is read, so one read after the next parse throws.
	 * @param {number} count how many the tree holds
	 * @param {Map<number, TreeValue>} built those built here, by index
	 * @returns {TreeValue[]} them, read on demand
	 */
	const lazyValues = (count, built) => {
		const parse = parses;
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
		/** @type {TreeValue[]} */
		const values = [];
		return new Proxy(values, {
			get(target, key) {
				// Its room is made on the first access: a parse alone needs none.
				if (target.length === 0) target.length = count;
				const index = indexOf(key);
				// No value is `undefined`: a hole is one not read yet.
				if (index !== -1 && target[index] === undefined) {
					if (parse !== parses) {
						throw new Error(
							"javascript syntax: a tree's values are gone once the next parse starts"
						);
					}
					const known = built.get(index);
					target[index] = known === undefined ? valueAt(index) : known;
				}
				return Reflect.get(target, key);
			},
			set(target, key, value) {
				if (target.length === 0) target.length = count;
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
	 * @param {SyntaxTree} tree the tree
	 * @param {string} input the source parsed
	 * @returns {Map<number, TreeValue>} the values built, by index
	 */
	const builtLiterals = (tree, input) => {
		/** @type {Map<number, TreeValue>} */
		const built = new Map();
		const literal = javascript.NodeType.Literal;
		const slot = tree._valueSlots[literal];
		for (
			let node = /** @type {number} */ (wasm.nextUnbuilt(0, literal));
			node !== 0;
			node = /** @type {number} */ (wasm.nextUnbuilt(node, literal))
		) {
			const index = tree._slots[tree._bases[node] + slot] - 1;
			const start = tree._starts[node];
			// A BigInt literal holds its digits there, a `bigint` on Node.js.
			if (input.charCodeAt(start) !== 47) {
				built.set(index, BigInt(/** @type {string} */ (valueAt(index))));
				continue;
			}
			const text = input.slice(start, tree._ends[node]);
			const close = text.lastIndexOf("/");
			try {
				built.set(
					index,
					new RegExp(text.slice(1, close), text.slice(close + 1))
				);
			} catch (_err) {
				// V8 builds none: the literal holds `null`, as acorn's does.
			}
		}
		return built;
	};
	// The tree's fields copied as they are; a rebuild callback is the editor's,
	// unset after a parse.
	const copied = new Set(
		module.classes.SyntaxTree.fields
			.filter(
				({ name, type }) =>
					type !== null &&
					!type.includes("=>") &&
					name !== "_values" &&
					name !== "_legacyAsserts" &&
					!LAYOUT_FIELDS.has(name)
			)
			.map(({ name }) => name)
	);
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
					if (options.typescript === true) {
						throw new Error(
							'js-parser: the compiled parser writes no TypeScript tree; read the JavaScript alone with `typescript: "strip"`'
						);
					}
					const collected = options.comments;
					/** @type {{ type: "Block" | "Line", start: number, end: number, value: string }[]} */
					const lentComments = [];
					const reported = Array.isArray(options.onComment)
						? options.onComment
						: undefined;
					/** @type {ReportedComment[]} */
					const lentReported = [];
					const { onToken } = options;
					/** @type {Token[]} */
					const lentTokens = [];
					parses++;
					/** @type {number} */
					let program;
					try {
						program = located(
							input,
							() =>
								/** @type {number} */ (
									wasm.parse(
										input,
										pos,
										collected === undefined &&
											reported === undefined &&
											!onToken
											? options
											: {
													...options,
													...(collected !== undefined && {
														comments: lentComments
													}),
													...(reported !== undefined && {
														onComment: lentReported
													}),
													...(onToken && {
														onToken: Array.isArray(onToken)
															? lentTokens
															: (/** @type {Token} */ token) => {
																	onToken(tokenOf(token));
																}
													})
												}
									)
								)
						);
					} finally {
						// Those before an error are given too, as on Node.js.
						if (Array.isArray(onToken)) {
							for (const token of lentTokens) onToken.push(tokenOf(token));
						}
					}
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
					if (copyTree === undefined) {
						copyTree = /** @type {FieldCopier} */ (lent.copier)(copied);
					}
					copyTree(
						lent,
						/** @type {Record<string, unknown>} */ (
							/** @type {unknown} */ (tree)
						)
					);
					tree._values = lazyValues(
						tree._valueCount,
						builtLiterals(tree, input)
					);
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
