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

const { RegExpParser } = require("@eslint-community/regexpp");
const {
	ANCHORED,
	HEADER,
	OP_ANY,
	OP_BACKREF,
	OP_CHAR,
	OP_CHECK,
	OP_CLASS,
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
	SLOT_COUNT
} = require("./regexps");

/** @typedef {import("@eslint-community/regexpp").AST.Node} RegExpNode */
/** @typedef {import("@eslint-community/regexpp").AST.Alternative} Alternative */
/** @typedef {import("@eslint-community/regexpp").AST.CapturingGroup} CapturingGroup */
/** @typedef {import("@eslint-community/regexpp").AST.Character} Character */
/** @typedef {import("@eslint-community/regexpp").AST.CharacterClassRange} CharacterClassRange */
/** @typedef {import("@eslint-community/regexpp").AST.EscapeCharacterSet} EscapeCharacterSet */
/** @typedef {[number, number][]} Ranges */

const UNITS = 0x10000;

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
 * @returns {Ranges} the code units they leave out
 */
const complement = (ranges) => {
	const held = new Uint8Array(UNITS);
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
	for (let unit = 0; unit < UNITS; unit++) {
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
		if (!"giy".includes(flag)) {
			throw new RegExpRefusal(
				`a regular expression's \`${flag}\` flag is not supported yet`
			);
		}
	}
	const ignoreCase = flags.includes("i");
	const pattern = new RegExpParser({ ecmaVersion: 2025 }).parsePattern(
		source,
		0,
		source.length,
		{ unicode: false, unicodeSets: false }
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

	/**
	 * @param {Ranges} ranges the units it holds
	 * @param {boolean} negate whether it matches the units it does not hold
	 */
	const emitClass = (ranges, negate) => {
		const units = normalize(ignoreCase ? foldCase(ranges) : ranges);
		if (!negate && units.length === 1 && units[0][0] === units[0][1]) {
			emit(OP_CHAR, units[0][0]);
			return;
		}
		const at = emit(OP_CLASS, 0, negate ? 1 : 0);
		classes.push([at - HEADER + 1, units]);
	};

	/**
	 * Without the `u` and `v` flags, a class holds characters, ranges and the
	 * `\d`, `\s` and `\w` escapes, and no `\p{…}`.
	 * @param {Character | CharacterClassRange | EscapeCharacterSet} node a set escape or an element of a class
	 * @returns {Ranges} the units it holds
	 */
	const rangesOf = (node) => {
		if (node.type === "Character") return [[node.value, node.value]];
		if (node.type === "CharacterClassRange") {
			return [[node.min.value, node.max.value]];
		}
		const ranges =
			node.kind === "digit" ? DIGIT : node.kind === "space" ? SPACE : WORD;
		return node.negate ? complement(ranges) : ranges;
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
	 */
	const emitDisjunction = (alternatives) => {
		/** @type {number[]} */
		const jumps = [];
		for (let i = 0; i < alternatives.length; i++) {
			const last = i === alternatives.length - 1;
			const split = last ? -1 : emit(OP_SPLIT, 0, 0);
			if (split !== -1) patch(split, 1, here());
			for (const element of alternatives[i].elements) emitElement(element);
			if (!last) {
				jumps.push(emit(OP_JUMP, 0));
				patch(split, 2, here());
			}
		}
		for (const jump of jumps) patch(jump, 1, here());
	};

	/**
	 * @param {RegExpNode} node an element of an alternative
	 */
	const emitElement = (node) => {
		switch (node.type) {
			case "Character":
				emitClass(rangesOf(node), false);
				return;
			case "CharacterClass":
				emitClass(
					node.elements.flatMap((element) =>
						rangesOf(
							/** @type {Character | CharacterClassRange | EscapeCharacterSet} */ (
								element
							)
						)
					),
					node.negate
				);
				return;
			case "CharacterSet":
				if (node.kind === "any") {
					emit(OP_ANY);
					return;
				}
				emitClass(rangesOf(/** @type {EscapeCharacterSet} */ (node)), false);
				return;
			case "Group":
				emitDisjunction(node.alternatives);
				return;
			case "CapturingGroup": {
				const index = /** @type {number} */ (groups.get(node));
				emit(OP_SAVE, index * 2);
				emitDisjunction(node.alternatives);
				emit(OP_SAVE, index * 2 + 1);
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
					case "lookahead": {
						// The body follows the instruction, which continues past it.
						const look = emit(OP_LOOK, node.negate ? 1 : 0, 0, 0);
						patch(look, 2, here());
						emitDisjunction(node.alternatives);
						emit(OP_MATCH);
						patch(look, 3, here());
						return;
					}
					default:
						throw new RegExpRefusal(
							"a lookbehind in a regular expression is not supported yet"
						);
				}
			case "Backreference": {
				if (ignoreCase) {
					throw new RegExpRefusal(
						"a backreference under the `i` flag is not supported yet"
					);
				}
				if (Array.isArray(node.resolved)) {
					throw new RegExpRefusal(
						"a backreference to a name two groups share is not supported yet"
					);
				}
				emit(OP_BACKREF, /** @type {number} */ (groups.get(node.resolved)));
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
					emitElement(node.element);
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
					emitElement(node.element);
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

	emitDisjunction(pattern.alternatives);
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
	const header = [];
	header[SLOT_COUNT] = (groups.size + 1) * 2;
	header[REGISTER_COUNT] = registers;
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

module.exports = { RegExpRefusal, regexpProgram };
