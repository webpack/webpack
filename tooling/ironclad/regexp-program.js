/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Builds the program `regexps.js` runs from a regular expression: its pattern
 * parsed by `@eslint-community/regexpp`, its case folding done here, at
 * compile time, so matching compares code units only.
 */

const vm = require("vm");
const { RegExpParser } = require("@eslint-community/regexpp");
const syntax = require("../../lib/javascript/syntax");
const {
	ANCHORED,
	HEADER,
	OP_ANY,
	OP_ANY_BACK,
	OP_ANY_POINT,
	OP_BACKREF,
	OP_BACKREF_BACK,
	OP_BACKREF_FOLD,
	OP_CHAR,
	OP_CHAR_BACK,
	OP_CHECK,
	OP_CLASS,
	OP_CLASS_BACK,
	OP_CLASS_POINT,
	OP_CLEAR,
	OP_END,
	OP_JUMP,
	OP_LOOK,
	OP_MARK,
	OP_MATCH,
	OP_NOT_WORD_BOUNDARY,
	OP_SAVE,
	OP_SPLIT,
	OP_START,
	OP_WORD_BOUNDARY,
	REGISTER_COUNT,
	SLOT_COUNT,
	UNICODE
} = require("./regexps");
const { MODULE_EXPORT, importOf } = require("./typecheck");

/** @typedef {import("@eslint-community/regexpp").AST.Node} RegExpNode */
/** @typedef {import("@eslint-community/regexpp").AST.Alternative} Alternative */
/** @typedef {import("@eslint-community/regexpp").AST.CapturingGroup} CapturingGroup */
/** @typedef {import("@eslint-community/regexpp").AST.Character} Character */
/** @typedef {import("@eslint-community/regexpp").AST.CharacterClassRange} CharacterClassRange */
/** @typedef {import("@eslint-community/regexpp").AST.EscapeCharacterSet} EscapeCharacterSet */
/** @typedef {import("@eslint-community/regexpp").AST.UnicodePropertyCharacterSet} UnicodePropertyCharacterSet */
/** @typedef {[number, number][]} Ranges */

// The flags a program keeps: global, case-folding, code points, sticky.
const SUPPORTED_FLAGS = ["g", "i", "u", "y"];

const UNITS = 0x10000;
// Every code point, which the `u` flag reads.
const POINTS = 0x110000;

// `\s`: JavaScript's white space and line terminators.
/** @type {Ranges} */
const SPACE = [
	[9, 13],
	[32, 32],
	[0xa0, 0xa0],
	[0x1680, 0x1680],
	[0x2000, 0x200a],
	[0x2028, 0x2029],
	[0x202f, 0x202f],
	[0x205f, 0x205f],
	[0x3000, 0x3000],
	[0xfeff, 0xfeff]
];
/** @type {Ranges} */
const DIGIT = [[48, 57]];
/** @type {Ranges} */
const WORD = [
	[48, 57],
	[65, 90],
	[95, 95],
	[97, 122]
];

/** @type {Uint16Array | undefined} */
let canonical;
/**
 * JavaScript's `Canonicalize` without the `u` flag: what `i` compares.
 * @returns {Uint16Array} each code unit's canonical unit
 */
const canonicalUnits = () => {
	if (canonical !== undefined) return canonical;
	canonical = new Uint16Array(UNITS);
	for (let unit = 0; unit < UNITS; unit++) {
		const upper = String.fromCharCode(unit).toUpperCase();
		const mapped = upper.length === 1 ? upper.charCodeAt(0) : unit;
		// A unit past ASCII never folds into ASCII.
		canonical[unit] = unit >= 128 && mapped < 128 ? unit : mapped;
	}
	return canonical;
};

/**
 * @param {Ranges} ranges ranges of code units
 * @param {number} limit past the last unit or code point, `UNITS` or `POINTS`
 * @returns {Ranges} the ones they leave out
 */
const complement = (ranges, limit) => {
	const held = new Uint8Array(limit);
	for (const [low, high] of ranges) held.fill(1, low, high + 1);
	return runsOf(held, 0);
};

/**
 * @param {Uint8Array} marks a mark per code unit
 * @param {number} value the mark wanted
 * @returns {Ranges} the runs of units marked so
 */
const runsOf = (marks, value) => {
	/** @type {Ranges} */
	const out = [];
	for (let unit = 0; unit < marks.length; unit++) {
		if (marks[unit] !== value) continue;
		const last = out[out.length - 1];
		if (last !== undefined && last[1] === unit - 1) last[1] = unit;
		else out.push([unit, unit]);
	}
	return out;
};

/**
 * @param {Ranges} ranges ranges, in any order, perhaps overlapping
 * @returns {Ranges} the same units as sorted, disjoint ranges
 */
const normalize = (ranges) => {
	const sorted = [...ranges].sort((a, b) => a[0] - b[0]);
	/** @type {Ranges} */
	const out = [];
	for (const [low, high] of sorted) {
		const last = out[out.length - 1];
		if (last !== undefined && low <= last[1] + 1) {
			last[1] = Math.max(last[1], high);
		} else {
			out.push([low, high]);
		}
	}
	return out;
};

/**
 * @param {Ranges} ranges a class's units
 * @returns {Ranges} every unit `i` matches to one of them
 */
const foldCase = (ranges) => {
	const units = canonicalUnits();
	const folded = new Uint8Array(UNITS);
	for (const [low, high] of ranges) {
		for (let unit = low; unit <= high; unit++) folded[units[unit]] = 1;
	}
	const held = new Uint8Array(UNITS);
	for (let unit = 0; unit < UNITS; unit++) held[unit] = folded[units[unit]];
	return runsOf(held, 1);
};

// Each `\p{…}`'s code points, by how it is written: Node.js's own tables read them once.
/** @type {Map<string, Ranges>} */
const properties = new Map();
/**
 * @param {string} raw a `\p{…}` escape, as written
 * @returns {Ranges} the code points it holds
 */
const propertyRanges = (raw) => {
	let ranges = properties.get(raw);
	if (ranges === undefined) {
		const test = new RegExp(`^${raw}$`, "u");
		const held = new Uint8Array(POINTS);
		for (let point = 0; point < POINTS; point++) {
			if (test.test(String.fromCodePoint(point))) held[point] = 1;
		}
		ranges = runsOf(held, 1);
		properties.set(raw, ranges);
	}
	return ranges;
};

/**
 * A pattern the matcher does not run yet, with why.
 */
class RegExpRefusal extends Error {}

/**
 * @param {string} source a regular expression's pattern
 * @param {string} flags its flags
 * @returns {number[]} its program's words: the header, the code, then each class's table
 */
const regexpProgram = (source, flags) => {
	for (const flag of flags) {
		if (!SUPPORTED_FLAGS.includes(flag)) {
			throw new RegExpRefusal(
				`a regular expression's \`${flag}\` flag is not supported yet`
			);
		}
	}
	const ignoreCase = flags.includes("i");
	const unicode = flags.includes("u");
	// Under `u`, `i` folds by Unicode's simple case folding, which is not here.
	if (ignoreCase && unicode) {
		throw new RegExpRefusal(
			"a regular expression's `i` and `u` flags together are not supported yet"
		);
	}
	const limit = unicode ? POINTS : UNITS;
	const pattern = new RegExpParser({ ecmaVersion: 2025 }).parsePattern(
		source,
		0,
		source.length,
		{ unicode, unicodeSets: false }
	);
	// Each capturing group's number, in the order its `(` comes.
	/** @type {Map<CapturingGroup, number>} */
	const groups = new Map();
	/**
	 * @param {RegExpNode} node a node
	 */
	const number = (node) => {
		if (node.type === "CapturingGroup") groups.set(node, groups.size + 1);
		for (const child of childrenOf(node)) number(child);
	};
	number(pattern);

	/** @type {number[]} */
	const code = [];
	// Each class's ranges, by the index of the operand its table's address goes in.
	/** @type {[number, Ranges][]} */
	const classes = [];
	let registers = 0;
	/**
	 * @param {...number} words an instruction
	 * @returns {number} where it is
	 */
	const emit = (...words) => {
		const at = HEADER + code.length;
		code.push(...words);
		return at;
	};
	/**
	 * @param {number} at an instruction's address
	 * @param {number} operand which of its operands
	 * @param {number} value what it holds
	 */
	const patch = (at, operand, value) => {
		code[at - HEADER + operand] = value;
	};
	const here = () => HEADER + code.length;

	// Where the fold table's address goes, in each backreference under `i`.
	/** @type {number[]} */
	const folds = [];

	/**
	 * @param {Ranges} ranges the units, or code points under `u`, it holds
	 * @param {boolean} negate whether it matches the ones it does not hold
	 * @param {boolean} backward whether it reads leftward, in a lookbehind
	 */
	const emitClass = (ranges, negate, backward) => {
		const units = normalize(ignoreCase ? foldCase(ranges) : ranges);
		if (!negate && units.length === 1 && units[0][0] === units[0][1]) {
			const [[point]] = units;
			// A code point past the first plane is its surrogate pair, in order.
			if (point >= UNITS) {
				emit(OP_CHAR, 0xd800 + ((point - UNITS) >> 10));
				emit(OP_CHAR, 0xdc00 + ((point - UNITS) & 0x3ff));
				return;
			}
			emit(backward ? OP_CHAR_BACK : OP_CHAR, point);
			return;
		}
		const at = emit(
			backward ? OP_CLASS_BACK : unicode ? OP_CLASS_POINT : OP_CLASS,
			0,
			negate ? 1 : 0
		);
		classes.push([at - HEADER + 1, units]);
	};

	/**
	 * Without the `v` flag, a class holds characters, ranges, the `\d`, `\s`
	 * and `\w` escapes, and under `u` the `\p{…}` ones.
	 * @param {Character | CharacterClassRange | EscapeCharacterSet | UnicodePropertyCharacterSet} node a set escape or an element of a class
	 * @returns {Ranges} the units, or code points under `u`, it holds
	 */
	const rangesOf = (node) => {
		if (node.type === "Character") return [[node.value, node.value]];
		if (node.type === "CharacterClassRange") {
			return [[node.min.value, node.max.value]];
		}
		const ranges =
			node.kind === "property"
				? propertyRanges(node.negate ? `\\p${node.raw.slice(2)}` : node.raw)
				: node.kind === "digit"
					? DIGIT
					: node.kind === "space"
						? SPACE
						: WORD;
		return node.negate ? complement(ranges, limit) : ranges;
	};

	/**
	 * @param {RegExpNode} node a node
	 * @returns {[number, number]} the first and last capturing group inside it, `[0, -1]` for none
	 */
	const groupsIn = (node) => {
		let first = 0;
		let last = -1;
		/**
		 * @param {RegExpNode} inner a node
		 */
		const visit = (inner) => {
			const index =
				inner.type === "CapturingGroup" ? groups.get(inner) : undefined;
			if (index !== undefined) {
				if (first === 0) first = index;
				last = index;
			}
			for (const child of childrenOf(inner)) visit(child);
		};
		visit(node);
		return [first, last];
	};

	/**
	 * @param {Alternative[]} alternatives a disjunction's alternatives
	 * @param {boolean} backward whether it reads leftward, in a lookbehind: each alternative's elements last first
	 */
	const emitDisjunction = (alternatives, backward) => {
		/** @type {number[]} */
		const jumps = [];
		for (let i = 0; i < alternatives.length; i++) {
			const last = i === alternatives.length - 1;
			const split = last ? -1 : emit(OP_SPLIT, 0, 0);
			if (split !== -1) patch(split, 1, here());
			const { elements } = alternatives[i];
			const ordered = backward ? [...elements].reverse() : elements;
			for (const element of ordered) emitElement(element, backward);
			if (!last) {
				jumps.push(emit(OP_JUMP, 0));
				patch(split, 2, here());
			}
		}
		for (const jump of jumps) patch(jump, 1, here());
	};

	/**
	 * @param {RegExpNode} node an element of an alternative
	 * @param {boolean} backward whether it reads leftward, in a lookbehind
	 */
	const emitElement = (node, backward) => {
		switch (node.type) {
			case "Character":
				emitClass(rangesOf(node), false, backward);
				return;
			case "CharacterClass":
				emitClass(
					node.elements.flatMap((element) =>
						rangesOf(
							/** @type {Character | CharacterClassRange | EscapeCharacterSet | UnicodePropertyCharacterSet} */ (
								element
							)
						)
					),
					node.negate,
					backward
				);
				return;
			case "CharacterSet":
				if (node.kind === "any") {
					emit(backward ? OP_ANY_BACK : unicode ? OP_ANY_POINT : OP_ANY);
					return;
				}
				emitClass(
					rangesOf(
						/** @type {EscapeCharacterSet | UnicodePropertyCharacterSet} */ (
							node
						)
					),
					false,
					backward
				);
				return;
			case "Group":
				emitDisjunction(node.alternatives, backward);
				return;
			case "CapturingGroup": {
				const index = /** @type {number} */ (groups.get(node));
				// Read leftward, a group meets its end first.
				emit(OP_SAVE, index * 2 + (backward ? 1 : 0));
				emitDisjunction(node.alternatives, backward);
				emit(OP_SAVE, index * 2 + (backward ? 0 : 1));
				return;
			}
			case "Assertion":
				switch (node.kind) {
					case "start":
						emit(OP_START);
						return;
					case "end":
						emit(OP_END);
						return;
					case "word":
						emit(node.negate ? OP_NOT_WORD_BOUNDARY : OP_WORD_BOUNDARY);
						return;
					default: {
						// A lookbehind's body reads leftward from the position, a lookahead's rightward.
						const behind = node.kind === "lookbehind";
						if (behind && unicode) {
							throw new RegExpRefusal(
								"a lookbehind under the `u` flag is not supported yet"
							);
						}
						// The body follows the instruction, which continues past it.
						const look = emit(OP_LOOK, node.negate ? 1 : 0, 0, 0);
						patch(look, 2, here());
						emitDisjunction(node.alternatives, behind);
						emit(OP_MATCH);
						patch(look, 3, here());
						return;
					}
				}
			case "Backreference": {
				if (Array.isArray(node.resolved)) {
					throw new RegExpRefusal(
						"a backreference to a name two groups share is not supported yet"
					);
				}
				const group = /** @type {number} */ (groups.get(node.resolved));
				if (!ignoreCase) {
					emit(backward ? OP_BACKREF_BACK : OP_BACKREF, group);
					return;
				}
				if (backward) {
					throw new RegExpRefusal(
						"a backreference under the `i` flag in a lookbehind is not supported yet"
					);
				}
				const at = emit(OP_BACKREF_FOLD, group, 0);
				folds.push(at - HEADER + 2);
				return;
			}
			case "Quantifier": {
				const [first, last] = groupsIn(node.element);
				// Each iteration starts with the groups inside it unset, as JavaScript's does.
				const clear = () => {
					if (first !== 0) emit(OP_CLEAR, first * 2, last * 2 + 2);
				};
				for (let i = 0; i < node.min; i++) {
					clear();
					emitElement(node.element, backward);
				}
				if (node.max === node.min) return;
				const register = registers++;
				/**
				 * One more iteration, taken or not as the quantifier is greedy or lazy.
				 * @returns {number} its split, whose way out the caller points past the loop
				 */
				const optional = () => {
					const split = emit(OP_SPLIT, 0, 0);
					patch(split, node.greedy ? 1 : 2, here());
					emit(OP_MARK, register);
					clear();
					emitElement(node.element, backward);
					emit(OP_CHECK, register);
					return split;
				};
				if (node.max === Infinity) {
					const split = optional();
					emit(OP_JUMP, split);
					patch(split, node.greedy ? 2 : 1, here());
					return;
				}
				/** @type {number[]} */
				const splits = [];
				for (let i = node.min; i < node.max; i++) splits.push(optional());
				for (const split of splits) patch(split, node.greedy ? 2 : 1, here());
			}
		}
	};

	emitDisjunction(pattern.alternatives, false);
	emit(OP_MATCH);
	// Each class's table after the code: an ASCII bitmap, then the ranges past it.
	for (const [operand, units] of classes) {
		code[operand] = here();
		const bits = [0, 0, 0, 0];
		/** @type {number[]} */
		const beyond = [];
		for (const [low, high] of units) {
			for (let unit = low; unit <= Math.min(high, 127); unit++) {
				bits[unit >> 5] |= 1 << (unit & 31);
			}
			if (high >= 128) beyond.push(Math.max(low, 128), high);
		}
		code.push(...bits, beyond.length / 2, ...beyond);
	}
	// One fold table, shared by each backreference under `i`: the units past ASCII `i` changes.
	if (folds.length > 0) {
		const table = here();
		const units = canonicalUnits();
		/** @type {number[]} */
		const pairs = [];
		for (let unit = 128; unit < UNITS; unit++) {
			if (units[unit] !== unit) pairs.push(unit, units[unit]);
		}
		code.push(pairs.length / 2, ...pairs);
		for (const operand of folds) code[operand] = table;
	}
	const header = [];
	header[SLOT_COUNT] = (groups.size + 1) * 2;
	header[REGISTER_COUNT] = registers;
	header[UNICODE] = unicode ? 1 : 0;
	header[ANCHORED] = pattern.alternatives.every((alternative) => {
		const [element] = alternative.elements;
		return (
			element !== undefined &&
			element.type === "Assertion" &&
			element.kind === "start"
		);
	})
		? 1
		: 0;
	return [...header, ...code];
};

/**
 * @param {RegExpNode} node a node
 * @returns {RegExpNode[]} the nodes directly inside it
 */
const childrenOf = (node) => {
	switch (node.type) {
		case "Pattern":
		case "Group":
		case "CapturingGroup":
			return node.alternatives;
		case "Alternative":
			return node.elements;
		case "Assertion":
			return node.kind === "lookahead" || node.kind === "lookbehind"
				? node.alternatives
				: [];
		case "Quantifier":
			return [node.element];
		default:
			return [];
	}
};

const { Field, NodeType, Part } = syntax.parser;

/**
 * A module-level `new Map(…)` or `new Set(…)` built from other tables, its
 * entries known when the program compiles, as Rust's `build.rs` writes one.
 * @typedef {object} FoldedTable
 * @property {"map" | "set"} kind which
 * @property {[string | number | boolean, string | number | boolean | undefined][]} entries each key, with its value for a map
 */

/**
 * What folding a file's `new RegExp(…)`, `new Map(…)` and `new Set(…)` constants gives.
 * @typedef {object} FoldedConstants
 * @property {Map<string, RegExp | string>} regexps each regular expression's value, or why it is not known when the program compiles
 * @property {Map<string, FoldedTable | string>} tables each table's entries, or why they are not known when the program compiles
 * @property {Set<string>} compileTimeOnly each module-level constant, function or import only they read, which the program need not hold
 */

// Each file's folded module-level constants, by its source.
/** @type {Map<string, FoldedConstants>} */
const folded = new Map();

/**
 * @param {unknown} value a `Map` or `Set`, of the sandbox's realm
 * @returns {FoldedTable} its entries
 */
const foldedTable = (value) => {
	/** @type {FoldedTable["entries"]} */
	const entries = [];
	const kind =
		Object.prototype.toString.call(value) === "[object Map]" ? "map" : "set";
	for (const entry of /** @type {Iterable<unknown>} */ (value)) {
		const [key, item] =
			kind === "map"
				? /** @type {[unknown, unknown]} */ (entry)
				: [entry, undefined];
		for (const part of kind === "map" ? [key, item] : [key]) {
			if (
				typeof part !== "string" &&
				typeof part !== "number" &&
				typeof part !== "boolean"
			) {
				throw new Error("it holds what is no string, number or boolean");
			}
		}
		entries.push([
			/** @type {string | number | boolean} */ (key),
			/** @type {string | number | boolean | undefined} */ (item)
		]);
	}
	return { kind, entries };
};

/**
 * Evaluates each module-level `const x = new RegExp(…)`, and each `new Map(…)`
 * or `new Set(…)` built from what is not a list written in place, when the
 * program compiles, as Node.js does when it loads the file: in a sandbox
 * holding only the module-level constants and functions it reads, each
 * evaluated the same way, and what it imports, loaded by Node.js's `require`.
 * @param {string} code a file's source
 * @param {string} filename its absolute path, which its `require`s resolve from
 * @returns {FoldedConstants} each one's value, and what only they read
 */
const foldConstants = (code, filename) => {
	const known = folded.get(code);
	if (known !== undefined) return known;
	/** @type {Map<string, RegExp | string>} */
	const regexps = new Map();
	/** @type {Map<string, { text: string, names: Set<string> }>} */
	const constants = new Map();
	// Each name a `require` gives, with the file and the export it reads; `""` for the whole export.
	/** @type {Map<string, [string, string]>} */
	const imported = new Map();
	/** @type {string[]} */
	const made = [];
	/** @type {Map<string, FoldedTable | string>} */
	const tables = new Map();
	// Every name the rest of the file reads: its other statements, a property's name included.
	/** @type {Set<string>} */
	const elsewhere = new Set();
	new syntax.SourceProcessor()
		.use({
			[NodeType.Program]: (site) => {
				/**
				 * @param {number} node a node
				 * @param {Set<string>} names collects every name it reads, a property's included
				 */
				const collect = (node, names) => {
					if (site.type(node) === NodeType.Identifier) {
						names.add(site.name(node));
					}
					// A path's children leave out the empty slots: none is `0`.
					for (let k = 0; k < site.childCount(node); k++) {
						collect(site.child(k, node), names);
					}
				};
				const count = site.fieldCount(Field.body, site.node);
				for (let i = 0; i < count; i++) {
					const statement = site.field(i, Field.body, site.node);
					if (site.type(statement) === NodeType.FunctionDeclaration) {
						/** @type {Set<string>} */
						const names = new Set();
						collect(statement, names);
						constants.set(site.name(site.field(0, Field.id, statement)), {
							text: site.source(site.start(statement), site.end(statement)),
							names
						});
						continue;
					}
					if (
						site.type(statement) !== NodeType.VariableDeclaration ||
						site.textOf(Part.kind, statement) !== "const"
					) {
						collect(statement, elsewhere);
						continue;
					}
					const declarators = site.fieldCount(Field.declarations, statement);
					for (let j = 0; j < declarators; j++) {
						const declarator = site.field(j, Field.declarations, statement);
						const id = site.field(0, Field.id, declarator);
						const init = site.field(0, Field.init, declarator);
						const required = importOf(site, declarator, filename);
						if (required !== null) {
							for (const [name, local] of required.names) {
								imported.set(local, [required.filename, name]);
							}
							continue;
						}
						if (site.type(id) !== NodeType.Identifier) {
							collect(declarator, elsewhere);
							continue;
						}
						/** @type {Set<string>} */
						const names = new Set();
						collect(init, names);
						constants.set(site.name(id), {
							text: site.source(site.start(init), site.end(init)),
							names
						});
						const callee =
							site.type(init) === NodeType.NewExpression
								? site.field(0, Field.callee, init)
								: 0;
						if (
							callee !== 0 &&
							site.type(callee) === NodeType.Identifier &&
							site.name(callee) === "RegExp"
						) {
							made.push(site.name(id));
						}
						// A table built from others; one from a list written in place is compiled.
						const built =
							callee !== 0 && site.fieldCount(Field.arguments, init) === 1
								? site.field(0, Field.arguments, init)
								: 0;
						if (
							built !== 0 &&
							site.type(built) !== NodeType.ArrayExpression &&
							site.type(callee) === NodeType.Identifier &&
							(site.name(callee) === "Map" || site.name(callee) === "Set")
						) {
							made.push(site.name(id));
							tables.set(site.name(id), "");
						}
					}
				}
			}
		})
		.process(code, { sourceType: "script" });
	// Each constant's value, once evaluated; `undefined` for one that cannot be.
	/** @type {Map<string, unknown>} */
	const values = new Map();
	/** @type {Set<string>} */
	const evaluating = new Set();
	// Each constant, function and import a fold read.
	/** @type {Set<string>} */
	const reached = new Set();
	/**
	 * @param {string} name a module-level constant
	 * @returns {unknown} its value
	 */
	const evaluate = (name) => {
		if (values.has(name)) return values.get(name);
		const constant = /** @type {{ text: string, names: Set<string> }} */ (
			constants.get(name)
		);
		evaluating.add(name);
		/** @type {Record<string, unknown>} */
		const sandbox = {};
		reached.add(name);
		for (const used of constant.names) {
			const from = imported.get(used);
			if (from !== undefined) {
				reached.add(used);

				const exports = require(from[0]);

				sandbox[used] = from[1] === MODULE_EXPORT ? exports : exports[from[1]];
				continue;
			}
			if (constants.has(used) && !evaluating.has(used)) {
				try {
					sandbox[used] = evaluate(used);
				} catch (_err) {
					// Read only if this one needs it, where it fails in its turn.
				}
			}
		}
		evaluating.delete(name);
		const value = vm.runInNewContext(`(${constant.text})`, sandbox, {
			timeout: 1000
		});
		values.set(name, value);
		return value;
	};
	for (const name of made) {
		try {
			if (tables.has(name)) {
				tables.set(name, foldedTable(evaluate(name)));
				continue;
			}
			const value = /** @type {RegExp} */ (evaluate(name));
			// The sandbox's `RegExp` is another realm's: this one is made here.
			regexps.set(name, new RegExp(value.source, value.flags));
		} catch (err) {
			(tables.has(name) ? tables : regexps).set(
				name,
				/** @type {Error} */ (err).message
			);
		}
	}
	// What runs reads: the rest of the file, and each constant or function it keeps.
	const needed = new Set(elsewhere);
	for (const [name, constant] of constants) {
		if (!reached.has(name) && !made.includes(name)) {
			for (const used of constant.names) needed.add(used);
		}
	}
	for (let grew = true; grew;) {
		grew = false;
		for (const name of needed) {
			const constant = constants.get(name);
			// A folded `new RegExp` is compiled from its value: what it read is not needed.
			if (constant === undefined || !reached.has(name) || made.includes(name)) {
				continue;
			}
			for (const used of constant.names) {
				if (!needed.has(used)) {
					needed.add(used);
					grew = true;
				}
			}
		}
	}
	const result = {
		regexps,
		tables,
		compileTimeOnly: new Set(
			[...reached].filter((name) => !needed.has(name) && !made.includes(name))
		)
	};
	folded.set(code, result);
	return result;
};

module.exports = { RegExpRefusal, foldConstants, regexpProgram };
