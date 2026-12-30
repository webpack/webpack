/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Writes the operations of `lower.js` as the instructions `interpreter.js`
 * runs: words that name registers of the function's frame by their distance in
 * bytes from the first one. A register holds a constant, one of the function's
 * own locals or, past those, what an operation still needs.
 */

/** @import { Code, LoweredFunction } from "./lower.js" */

// The instructions, by what `interpret` of `interpreter.js` takes each number for.
const OPERATIONS = {
	MOVE: 0,
	CONSTANT: 1,
	SET_CONSTANT: 2,
	JUMP: 3,
	JUMP_TRUE: 4,
	JUMP_FALSE: 5,
	JUMP_SAME: 6,
	JUMP_NOT_SAME: 7,
	JUMP_NULLISH: 8,
	JUMP_NOT_NULLISH: 9,
	UNLESS_LESS: 10,
	UNLESS_LESS_OR_EQUAL: 11,
	UNLESS_GREATER: 12,
	UNLESS_GREATER_OR_EQUAL: 13,
	UNLESS_EQUAL: 14,
	UNLESS_NOT_EQUAL: 15,
	SCOPED: 16,
	SET_SCOPED: 17,
	SCOPED_IN: 18,
	SET_SCOPED_IN: 19,
	NEW_SCOPE: 20,
	SCOPE: 21,
	SHARED: 22,
	SET_SHARED: 23,
	CALL: 24,
	CONSTRUCT: 25,
	LIBRARY: 26,
	RUNTIME: 27,
	GET: 28,
	SET: 29,
	DEFINE: 30,
	GLOBAL: 31,
	ADD: 32,
	SUBTRACT: 33,
	MULTIPLY: 34,
	ARITHMETIC: 35,
	COMPARE: 36,
	UNARY: 37,
	NOT: 38,
	TRUTH: 39,
	SAME: 40,
	ARRAY: 41,
	FUNCTION: 42,
	ARGUMENT: 43,
	REST: 44,
	MODE: 45,
	YIELD: 46,
	RETURN: 47,
	THROW: 48,
	COLLECT: 49,
	NUMERIC: 50
};

// The runtime's functions `lower.js` calls by name, in the order `callRuntime` numbers them.
const RUNTIME_CALLS = [
	"addPrivate",
	"addPrivateAccessor",
	"bigIntOfText",
	"callArray",
	"checkReady",
	"checkThis",
	"classPrototype",
	"closeIterator",
	"compilePattern",
	"constructArray",
	"copyProperties",
	"defineData",
	"defineField",
	"defineMember",
	"deleteProperty",
	"deleteValue",
	"fail",
	"get",
	"getPrivate",
	"getPrototype",
	"getSuper",
	"intrinsic",
	"isNullish",
	"isObject",
	"isPrivateIn",
	"isStillIn",
	"iteratorMethod",
	"iteratorTarget",
	"join",
	"keyFor",
	"linkClass",
	"mapArgument",
	"newArray",
	"newObject",
	"newPlain",
	"newPrivate",
	"newRegExp",
	"nextScope",
	"orUndefined",
	"push",
	"pushHole",
	"restOf",
	"returnOf",
	"setExtra",
	"setLiteralPrototype",
	"setPrivate",
	"setSuper",
	"sloppyThis",
	"spread",
	"startIterator",
	"startSlowIterator",
	"stepIterator",
	"superOf",
	"toObject",
	"toPropertyKey",
	"toText",
	"typeOf",
	"skipItem",
	"callSpread"
];

// What a frame holds before its registers.
const CALLEE = -56;
const RECEIVER = -48;
const NEW_TARGET = -40;
const SCOPE = -16;
// How many constants a frame starts with a copy of; the others are read from the code.
const FRAMED_CONSTANTS = 64;
// Where the code's constants start, and a scope's variables.
const CONSTANTS_START = 64;
const SCOPE_SLOTS = 16;
// Words that stand for a constant or a static until their number is known.
const PENDING = 0x40000000;

/** @type {Map<string, number>} */
const ARITHMETIC = new Map([
	["-", 1],
	["*", 2],
	["/", 3],
	["%", 4],
	["**", 5],
	["&", 6],
	["|", 7],
	["^", 8],
	["<<", 9],
	[">>", 10],
	[">>>", 11]
]);

/** @type {Map<string, number>} */
const COMPARISONS = new Map([
	["<", 1],
	["<=", 2],
	[">", 3],
	[">=", 4],
	["===", 5],
	["!==", 6],
	["==", 7],
	["!=", 8],
	["in", 9],
	["instanceof", 10]
]);

/** @type {Map<string, number>} */
const UNARY = new Map([
	["-", 1],
	["~", 2],
	["++", 3],
	["--", 4],
	["+", 5]
]);

/**
 * What a function's code is made of, for `newCode` of `interpreter.js`.
 * @typedef {object} AssembledFunction
 * @property {unknown[]} constants its constants, then room for its statics, then where its instructions stand in the source
 * @property {number[]} words its handlers, then its instructions
 * @property {number[]} fields its registers, length, flags, starter, handlers, where its source starts and ends, and how many constants its frame holds
 */

/**
 * What the assembler is given to make values with.
 * @typedef {object} AssemblerHost
 * @property {boolean} tellsPlaces whether the code says where in the source its instructions stand
 * @property {(assembled: AssembledFunction) => unknown} makeCode makes a function's code
 * @property {unknown} hole what a static holds before it is made
 * @property {Readonly<Record<string, number>>} intrinsics the places in the table of intrinsics
 */

/**
 * Whether an operation may write where it goes before it has read all it reads.
 * @param {Code} code an operation
 * @returns {boolean} whether it does
 */
const writesEarly = ({ op, items = [], isValue }) =>
	op === "logical" ||
	op === "if" ||
	op === "static" ||
	(op === "seq" && isValue === true && writesEarly(items[items.length - 1]));

/**
 * @param {Code} code an operation
 * @returns {number} where it stands in the source, times four, and what it calls, as `emit.js` has them
 */
const positionOf = ({ op, at = 0, items = [], on, name }) => {
	const place = (at < 0 ? 0 : at) * 4;
	if (op === "construct" || (op === "run" && name === "constructArray")) {
		return place + 2;
	}
	if (op !== "call" && (op !== "run" || name !== "callSpread")) return place;
	return on === undefined && items[1].op === "undefined"
		? place + 1
		: place + 3;
};

/**
 * Writes one function.
 */
class FunctionAssembler {
	/**
	 * @param {LoweredFunction} lowered the function
	 * @param {AssemblerHost} host what makes its values
	 */
	constructor(lowered, host) {
		/** @type {LoweredFunction} */
		this.lowered = lowered;
		/** @type {AssemblerHost} */
		this.host = host;
		/** @type {number[]} */
		this.words = [];
		/** @type {unknown[]} */
		this.constants = [];
		// Where each constant is, by its value; a number apart from the string it writes.
		/** @type {Map<unknown, number>} */
		this.places = new Map();
		/** @type {Map<number, number>} */
		this.statics = new Map();
		// The registers in use, and the most there were.
		/** @type {number} */
		this.used = lowered.locals;
		/** @type {number} */
		this.most = lowered.locals;
		/** @type {{ from: number, to: number, start: number, register: number }[]} */
		this.handlers = [];
		// Each label's place, or the words that wait for it.
		/** @type {Map<string, { place: number, waiting: number[] }>} */
		this.labels = new Map();
		/** @type {number} */
		this.labelCount = 0;
		// From which instruction on the code stands where in the source, in turns.
		/** @type {number[]} */
		this.rows = [0, 0];
	}

	/**
	 * Has the instructions from here on be of an operation.
	 * @param {number} position where it stands, and what it calls, as `positionOf` has them
	 * @returns {number} what they were of before
	 */
	moveTo(position) {
		if (!this.host.tellsPlaces) return 0;
		const { rows, words } = this;
		const last = rows.length - 1;
		const before = rows[last];
		if (position === before) return before;
		if (rows[last - 1] === words.length) rows[last] = position;
		else rows.push(words.length, position);
		return before;
	}

	// Registers and constants

	/**
	 * @returns {number} a register nothing uses, until `used` is put back
	 */
	temporary() {
		return this.temporaries(1);
	}

	/**
	 * @param {number} count how many
	 * @returns {number} the first of as many registers side by side
	 */
	temporaries(count) {
		const first = this.used;
		this.used += count;
		if (this.used > this.most) this.most = this.used;
		return first * 8;
	}

	/**
	 * @param {unknown} value a constant
	 * @returns {number} the register that holds it, as a word to be settled
	 */
	constant(value) {
		// `-0` and `0` are one key.
		const key = value === 0 && 1 / value < 0 ? this : value;
		let place = this.places.get(key);
		if (place === undefined) {
			place = this.constants.length;
			this.constants[place] = value;
			this.places.set(key, place);
		}
		if (place < FRAMED_CONSTANTS) return PENDING + place;
		const register = this.temporary();
		this.words.push(OPERATIONS.CONSTANT, register, CONSTANTS_START + place * 8);
		return register;
	}

	// Labels

	/**
	 * @returns {string} a label of its own
	 */
	label() {
		return `:${this.labelCount++}`;
	}

	/**
	 * Adds the place of a label as the last word of an instruction.
	 * @param {string} name the label
	 * @returns {void}
	 */
	target(name) {
		let label = this.labels.get(name);
		if (label === undefined) {
			label = { place: -1, waiting: [] };
			this.labels.set(name, label);
		}
		if (label.place === -1) label.waiting.push(this.words.length);
		this.words.push(label.place * 4);
	}

	/**
	 * @param {string} name a label whose place is here
	 * @returns {void}
	 */
	place(name) {
		const label = this.labels.get(name);
		const place = this.words.length;
		if (label === undefined) {
			this.labels.set(name, { place, waiting: [] });
			return;
		}
		label.place = place;
		for (const at of label.waiting) this.words[at] = place * 4;
	}

	/**
	 * @param {string} name a label
	 * @returns {void}
	 */
	jump(name) {
		this.words.push(OPERATIONS.JUMP);
		this.target(name);
	}

	// Values

	/**
	 * @param {Code} code an operation
	 * @param {Code[]} after what runs before its value is used
	 * @returns {number} the register its value is in, a new one unless it has its own
	 */
	operand(code, after = []) {
		switch (code.op) {
			case "undefined":
				return this.constant(undefined);
			case "null":
				return this.constant(null);
			case "hole":
				return this.constant(this.host.hole);
			case "int":
			case "number":
				return this.constant(code.index);
			case "boolean":
				return this.constant(code.index === 1);
			case "string":
				return this.constant(code.name);
			case "constant":
				return this.constant(code.value);
			case "noScope":
				return this.constant(0);
			case "receiver":
				return RECEIVER;
			case "newTarget":
				return NEW_TARGET;
			case "callee":
				return CALLEE;
			case "scope":
				if (code.hops === 0) {
					return code.from === -1
						? SCOPE
						: /** @type {number} */ (code.from) * 8;
				}
				break;
			case "local": {
				const index = /** @type {number} */ (code.index);
				if (after.every((next) => !this.sets(next, index))) return index * 8;
				break;
			}
		}
		const register = this.temporary();
		this.into(code, register);
		return register;
	}

	/**
	 * @param {Code} code an operation
	 * @param {number} index a local
	 * @returns {boolean} whether it sets the local
	 */
	sets(code, index) {
		if (
			(code.op === "setLocal" || code.op === "newScope" || code.op === "try") &&
			code.index === index
		) {
			return true;
		}
		const { items } = code;
		return items !== undefined && items.some((item) => this.sets(item, index));
	}

	/**
	 * @param {Code[]} items operations, run in order
	 * @returns {number} the first of the registers side by side that hold their values
	 */
	list(items) {
		const first = this.temporaries(items.length);
		for (let i = 0; i < items.length; i++) {
			this.into(items[i], first + i * 8);
		}
		return first;
	}

	/**
	 * Writes an operation of two operands.
	 * @param {number} operation the instruction
	 * @param {Code[]} items its operands
	 * @param {number} register where the result goes
	 * @returns {void}
	 */
	pair(operation, [left, right], register) {
		const first = this.operand(left, [right]);
		const second = this.operand(right);
		this.words.push(operation, register, first, second);
	}

	/**
	 * @param {Code} code an operation
	 * @param {number} register where its value goes
	 * @returns {void}
	 */
	into(code, register) {
		const { used } = this;
		const before = this.moveTo(positionOf(code));
		this.write(code, register);
		this.moveTo(before);
		this.used = used;
	}

	/**
	 * @param {Code} code an operation that gives a value
	 * @param {number} register where that goes
	 * @returns {void}
	 */
	write(code, register) {
		const { words } = this;
		const { op, items = [], name = "", index = 0 } = code;
		switch (op) {
			case "seq":
				for (let i = 0; i < items.length - 1; i++) this.run(items[i]);
				this.into(items[items.length - 1], register);
				return;
			case "if": {
				const otherwise = this.label();
				const end = this.label();
				this.jumpUnless(items[0], otherwise);
				this.into(items[1], register);
				this.jump(end);
				this.place(otherwise);
				this.into(items[2], register);
				this.place(end);
				return;
			}
			case "logical": {
				const end = this.label();
				this.into(items[0], register);
				words.push(
					name === "&&"
						? OPERATIONS.JUMP_FALSE
						: name === "||"
							? OPERATIONS.JUMP_TRUE
							: OPERATIONS.JUMP_NOT_NULLISH,
					register
				);
				this.target(end);
				this.into(items[1], register);
				this.place(end);
				return;
			}
			case "static": {
				const end = this.label();
				let place = this.statics.get(index);
				if (place === undefined) {
					place = this.statics.size;
					this.statics.set(index, place);
				}
				const at = PENDING * 1.5 + place;
				words.push(OPERATIONS.CONSTANT, register, at);
				words.push(
					OPERATIONS.JUMP_NOT_SAME,
					register,
					this.constant(this.host.hole)
				);
				this.target(end);
				this.into(items[0], register);
				words.push(OPERATIONS.SET_CONSTANT, register, at);
				this.place(end);
				return;
			}
			case "shared":
				words.push(OPERATIONS.SHARED, register, index);
				return;
			case "scope":
				words.push(
					OPERATIONS.SCOPE,
					register,
					code.from === -1 ? SCOPE : /** @type {number} */ (code.from) * 8,
					/** @type {number} */ (code.hops)
				);
				return;
			case "scoped":
				this.variable(OPERATIONS.SCOPED, code, register);
				return;
			case "argument":
				words.push(OPERATIONS.ARGUMENT, register, index);
				return;
			case "rest":
				words.push(OPERATIONS.REST, register, index);
				return;
			case "mode":
				words.push(OPERATIONS.MODE, register);
				return;
			case "yield":
				words.push(OPERATIONS.YIELD, register, this.operand(items[0]), index);
				return;
			case "truth":
				words.push(OPERATIONS.TRUTH, register, this.operand(items[0]));
				return;
			case "not":
				words.push(OPERATIONS.NOT, register, this.operand(items[0]));
				return;
			case "numeric":
				words.push(OPERATIONS.NUMERIC, register, this.operand(items[0]));
				return;
			case "same":
				this.pair(OPERATIONS.SAME, items, register);
				return;
			case "equals":
				this.pair(OPERATIONS.COMPARE, items, register);
				words.push(/** @type {number} */ (COMPARISONS.get("===")));
				return;
			case "less":
				this.pair(OPERATIONS.COMPARE, items, register);
				words.push(/** @type {number} */ (COMPARISONS.get("<")));
				return;
			case "unary":
				words.push(
					OPERATIONS.UNARY,
					register,
					this.operand(items[0]),
					/** @type {number} */ (UNARY.get(name))
				);
				return;
			case "binary": {
				const comparison = COMPARISONS.get(name);
				if (comparison !== undefined) {
					this.pair(OPERATIONS.COMPARE, items, register);
					words.push(comparison);
				} else if (name === "+") {
					this.pair(OPERATIONS.ADD, items, register);
				} else if (name === "-") {
					this.pair(OPERATIONS.SUBTRACT, items, register);
				} else if (name === "*") {
					this.pair(OPERATIONS.MULTIPLY, items, register);
				} else {
					this.pair(OPERATIONS.ARITHMETIC, items, register);
					words.push(/** @type {number} */ (ARITHMETIC.get(name)));
				}
				return;
			}
			case "run": {
				const which = RUNTIME_CALLS.indexOf(name);
				if (which === -1) throw new Error(`no number for ${name}`);
				const first = this.list(items);
				words.push(OPERATIONS.RUNTIME, register, first, which);
				return;
			}
			case "library": {
				const first = this.list(items);
				words.push(
					OPERATIONS.LIBRARY,
					register,
					first,
					items.length,
					this.host.intrinsics[name]
				);
				return;
			}
			case "call": {
				const first = this.list(items);
				words.push(
					OPERATIONS.CALL,
					register,
					first,
					items.length - 2,
					this.constant(name)
				);
				return;
			}
			case "construct": {
				const first = this.list(items);
				words.push(
					OPERATIONS.CONSTRUCT,
					register,
					first,
					items.length - 2,
					this.constant(name)
				);
				return;
			}
			case "array": {
				const first = this.list(items);
				words.push(OPERATIONS.ARRAY, register, first, items.length);
				return;
			}
			case "function": {
				const target = /** @type {LoweredFunction} */ (code.target);
				const made = assemble(target, this.host);
				const place = this.constants.length;
				// One of its own, read from the code alone.
				this.constants[place] = made;
				const scope = this.operand(items[0], [items[1]]);
				const own = this.operand(items[1]);
				words.push(
					OPERATIONS.FUNCTION,
					register,
					CONSTANTS_START + place * 8,
					scope,
					own
				);
				return;
			}
			case "global":
				words.push(
					OPERATIONS.GLOBAL,
					register,
					this.operand(items[0]),
					code.isValue ? 1 : 0
				);
				return;
			case "getMember":
			case "getIndex":
				this.pair(OPERATIONS.GET, items, register);
				return;
		}
		const held = this.operand(code);
		if (held !== register) words.push(OPERATIONS.MOVE, register, held);
	}

	/**
	 * Writes an instruction that reads or writes a variable of a scope.
	 * @param {number} operation the instruction for the function's own scope, whose next but one takes another
	 * @param {Code} code the operation
	 * @param {number} register where its value is, or goes
	 * @returns {void}
	 */
	variable(operation, { from, hops, slot }, register) {
		const at = SCOPE_SLOTS + /** @type {number} */ (slot) * 8;
		if (from === -1) {
			this.words.push(operation, register, /** @type {number} */ (hops), at);
			return;
		}
		this.words.push(
			operation + 2,
			register,
			/** @type {number} */ (hops),
			at,
			/** @type {number} */ (from) * 8
		);
	}

	// Statements

	/**
	 * @param {Code} code an operation whose value, if any, nothing takes
	 * @returns {void}
	 */
	run(code) {
		const { used } = this;
		const before = this.moveTo(positionOf(code));
		this.statement(code);
		this.moveTo(before);
		this.used = used;
	}

	/**
	 * @param {Code} code an operation
	 * @returns {void}
	 */
	statement(code) {
		const { words } = this;
		const { op, items = [], name = "", index = 0 } = code;
		switch (op) {
			case "seq":
				for (const item of items) this.run(item);
				return;
			case "drop":
				this.run(items[0]);
				return;
			case "hold":
			case "local":
			case "undefined":
			case "string":
			case "number":
				return;
			case "if": {
				const otherwise = this.label();
				this.jumpUnless(items[0], otherwise);
				this.run(items[1]);
				if (items.length > 2) {
					const end = this.label();
					this.jump(end);
					this.place(otherwise);
					this.run(items[2]);
					this.place(end);
				} else {
					this.place(otherwise);
				}
				return;
			}
			case "block":
				this.run(items[0]);
				this.place(name);
				return;
			case "loop":
				this.place(name);
				words.push(OPERATIONS.COLLECT);
				this.run(items[0]);
				return;
			case "break":
				this.jump(name);
				return;
			case "try": {
				const from = words.length;
				this.run(items[0]);
				const to = words.length;
				const end = this.label();
				this.jump(end);
				this.handlers.push({
					from,
					to,
					start: words.length,
					register: index * 8
				});
				this.run(items[1]);
				this.place(end);
				return;
			}
			case "return":
				words.push(OPERATIONS.RETURN, this.operand(items[0]));
				return;
			case "throw":
				words.push(OPERATIONS.THROW, this.operand(items[0]));
				return;
			case "setLocal":
				if (writesEarly(items[0])) {
					const held = this.temporary();
					this.into(items[0], held);
					words.push(OPERATIONS.MOVE, index * 8, held);
				} else {
					this.into(items[0], index * 8);
				}
				return;
			case "setScoped":
				this.variable(OPERATIONS.SET_SCOPED, code, this.operand(items[0]));
				return;
			case "setShared":
				words.push(OPERATIONS.SET_SHARED, this.operand(items[0]), index);
				return;
			case "newScope":
				words.push(
					OPERATIONS.NEW_SCOPE,
					index * 8,
					this.operand(items[0]),
					/** @type {number} */ (code.slot)
				);
				return;
			case "setMember":
			case "setIndex":
			case "defineMember": {
				const [object, key, value] = items;
				const target = this.operand(object, [key, value]);
				const property = this.operand(key, [value]);
				const held = this.operand(value);
				if (op === "defineMember") {
					words.push(OPERATIONS.DEFINE, target, property, held);
				} else {
					words.push(
						OPERATIONS.SET,
						target,
						property,
						held,
						code.isValue ? 1 : 0
					);
				}
				return;
			}
		}
		this.into(code, this.temporary());
	}

	/**
	 * Goes elsewhere unless a condition holds.
	 * @param {Code} code the condition
	 * @param {string} label where
	 * @returns {void}
	 */
	jumpUnless(code, label) {
		const { used } = this;
		const before = this.moveTo(positionOf(code));
		this.condition(code, label);
		this.moveTo(before);
		this.used = used;
	}

	/**
	 * @param {Code} code a condition
	 * @param {string} label where to go when it does not hold
	 * @returns {void}
	 */
	condition(code, label) {
		const { words } = this;
		const { op, items = [], name = "" } = code;
		switch (op) {
			case "truth":
				this.condition(items[0], label);
				return;
			case "not": {
				const [inner] = items;
				if (inner.op === "same") {
					const [left, right] = /** @type {Code[]} */ (inner.items);
					const first = this.operand(left, [right]);
					const second = this.operand(right);
					words.push(OPERATIONS.JUMP_SAME, first, second);
				} else {
					words.push(OPERATIONS.JUMP_TRUE, this.operand(inner));
				}
				this.target(label);
				return;
			}
			case "same": {
				const first = this.operand(items[0], [items[1]]);
				const second = this.operand(items[1]);
				words.push(OPERATIONS.JUMP_NOT_SAME, first, second);
				this.target(label);
				return;
			}
			case "logical":
				if (name === "&&") {
					this.jumpUnless(items[0], label);
					this.jumpUnless(items[1], label);
					return;
				}
				break;
			case "run":
				if (name === "isNullish") {
					words.push(OPERATIONS.JUMP_NOT_NULLISH, this.operand(items[0]));
					this.target(label);
					return;
				}
				break;
			case "less":
			case "equals":
			case "binary": {
				const comparison = COMPARISONS.get(
					op === "less" ? "<" : op === "equals" ? "===" : name
				);
				if (comparison !== undefined && comparison <= 6) {
					const first = this.operand(items[0], [items[1]]);
					const second = this.operand(items[1]);
					words.push(OPERATIONS.UNLESS_LESS + comparison - 1, first, second);
					this.target(label);
					return;
				}
			}
		}
		words.push(OPERATIONS.JUMP_FALSE, this.operand(code));
		this.target(label);
	}

	// The function

	/**
	 * @returns {AssembledFunction} the function
	 */
	assemble() {
		const { lowered, words, constants, host, handlers, statics, rows } = this;
		this.run(lowered.code);
		words.push(OPERATIONS.RETURN, this.constant(undefined));
		const framed =
			constants.length < FRAMED_CONSTANTS ? constants.length : FRAMED_CONSTANTS;
		const registers = this.most + framed;
		const firstStatic = constants.length;
		for (let i = 0; i < statics.size; i++) constants.push(host.hole);
		let places = "";
		for (let i = 0; i < rows.length && host.tellsPlaces; i += 2) {
			let passed = i === 0 ? 0 : rows[i] - rows[i - 2];
			const position = rows[i + 1];
			// Too far for one unit.
			for (; passed > 65535; passed -= 65535) {
				const last = rows[i - 1];
				places += String.fromCharCode(65535, last >>> 16, last & 65535);
			}
			places += String.fromCharCode(passed, position >>> 16, position & 65535);
		}
		// In a list, as a text among the constants is kept as a name.
		constants.push(host.tellsPlaces ? [places] : undefined);
		/** @type {number[]} */
		const all = [];
		for (const { from, to, start, register } of handlers) {
			all.push(from * 4, to * 4, start * 4, register);
		}
		for (let i = 0; i < words.length; i++) {
			const word = words[i];
			all.push(
				word < PENDING
					? word
					: word < PENDING * 1.5
						? (this.most + word - PENDING) * 8
						: CONSTANTS_START + (firstStatic + word - PENDING * 1.5) * 8
			);
		}
		const [start, end] = lowered.source;
		return {
			constants,
			words: all,
			fields: [
				registers,
				lowered.length,
				lowered.flags,
				lowered.starter === null ? 0 : host.intrinsics[lowered.starter],
				handlers.length,
				start,
				end,
				framed
			]
		};
	}
}

/**
 * @param {LoweredFunction} lowered a function
 * @param {AssemblerHost} host what makes its values
 * @returns {unknown} its code, as `host` makes it
 */
const assemble = (lowered, host) =>
	host.makeCode(new FunctionAssembler(lowered, host).assemble());

module.exports = { OPERATIONS, RUNTIME_CALLS, assemble };
