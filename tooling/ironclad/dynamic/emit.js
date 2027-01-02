/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Writes a lowered program as WebAssembly. Every value a function still needs
 * while something else may run the collector is in its frame, on a stack in
 * linear memory; the collector moves nothing, so locals hold the same values.
 * A generator goes on by running from its start again with everything up to its
 * stop skipped: see `guard`.
 */

const { TYPED_ARRAYS, typedMethod } = require("./declared");
const { isShortLoop, visit } = require("./inline");
const { INTRINSICS } = require("./intrinsics");
const { FAIL_CLASS_CALL, FAIL_NOT_DEFINED } = require("./lower");
const { APART } = require("./optimize");
const { addPassiveData } = require("./segments");

/** @typedef {import("binaryen").default.ExpressionRef} ExpressionRef */
/** @typedef {import("binaryen").default.Module} BinaryenModule */
/** @typedef {import("binaryen").default.Type} Type */
/** @import { Builtin, GivenKind } from "./declared.js" */
/** @import { Code, LoweredFunction, LoweredProgram } from "./lower.js" */
/** @typedef {typeof import("binaryen").default} Binaryen */

/**
 * What an expression gives: `value` a dynamic value, `bits` one as an `f64`,
 * where arithmetic takes and leaves it, `number` a number as an `f64`, `long`
 * a number that is an integer an `f64` holds exactly as an `i64`, `bool` and
 * `int` an `i32`, `scope` a cell's address, `none` nothing.
 * @typedef {"value" | "bits" | "number" | "long" | "bool" | "int" | "scope" | "none"} Kind
 */

/** @typedef {{ expression: ExpressionRef, kind: Kind }} Emitted */

/** @typedef {"object" | "string" | "unknown" | undefined} Sure what something always is, when that is known */

/** @typedef {[number, number]} Range the least and the greatest integer something can be */

/** @typedef {{ parameters: Kind[], returns: Kind, collects: boolean, throws?: boolean }} RuntimeSignature */

/**
 * Where a call stands in the source, for `error.stack`.
 * @typedef {object} Site
 * @property {number} function the place of the function it is in
 * @property {number} at where in that one's file, `-1` where that is not known
 * @property {number} kind what it calls, one of `SITE_*`
 * @property {string} on for a method, the class of what it is called on, `""` when that is not known
 * @property {string} method the name it is called by, `""` for none
 * @property {number} parent the call that site was put in place of, `-1` for none
 */

/**
 * The runtime as a module sees it.
 * @typedef {object} RuntimeLink
 * @property {Map<string, RuntimeSignature>} signatures each function's types, and whether it may run the program or collect, and throw
 * @property {(name: string) => string} nameOf a function's name in this module
 */

// Fixed addresses: see `cells.js`.
const DYNAMIC_STATE = 352;
const COLLECT_DUE = DYNAMIC_STATE;
const STACK_TOP = 356;
const STACK_LIMIT = 360;
const ENTRY_LIMIT = DYNAMIC_STATE + 156;
const REMEMBERED_NEXT = DYNAMIC_STATE + 196;
const REMEMBERED_END = DYNAMIC_STATE + 200;
const LIKELY_METHOD = DYNAMIC_STATE + 96;
const INTRINSICS_AT = 424;
const EPOCH = 432;
// An object's fields, a function's place and scope, and a scope's own.
const OBJECT_SHAPE = 8;
const OBJECT_SLOTS = 12;
const OBJECT_SLOT_CAPACITY = 16;
const OBJECT_CLASS = 32;
const OBJECT_DATA = 40;
const CLASS_ARRAY = 1;
const FUNCTION_SCOPE = 44;
const SCOPE_PARENT = 8;
const SCOPE_SLOTS = 16;
const IS_CALLABLE = 2;
// The place in the table of what functions of other realms are called through,
// and whether one of those runs.
const CROSSING = DYNAMIC_STATE + 276;
const IS_ABROAD = DYNAMIC_STATE + 284;
// A coroutine's fields: see `newCoroutine`.
const STATE_PLACE = 16;
const STATE_THIS = 32;
const STATE_ARGS = 40;
const STATE_MODE = 48;
const STATE_VALUE = 56;
const STATE_STOP = 64;
const STATE_FRAME = 72;
const ELEMENTS = 20;
const ELEMENT_COUNT = 24;
const MARK = 1;
const FLAGS = 2;
const IS_VIEW = 16384;
const HAS_HOOKS = 16;
const IS_PROTOTYPE = 8;
const ACCESSOR_GETTER = 8;
// A string's units, its length, and the first of them: see `strings.js`.
const STRING_FLAT = 8;
const STRING_LENGTH = 12;
const BIGINT_COUNT = 8;
const TEXT_WIDTH = 8;
const TEXT_UNITS = 12;
// What a typed array has past its slots, and a buffer: see `buffers.js`.
const VIEW_CELL = 88;
const VIEW_OFFSET = 92;
const VIEW_LENGTH = 96;
const BUFFER_BYTES = 8;
const BUFFER_MAXIMUM = 16;
const IS_DETACHED = 1;
const IS_IMMUTABLE = 2;

// An inline cache: a shape and a slot's offset, then a shape, the epoch and
// what a property found or added past the object itself needs.
const CACHE_BYTES = 24;
const SMALLEST_FRAME = 40;
// More locals than this seldom live at once, once Binaryen has shared them.
const MOST_LOCALS = 48;
// A cold function calls through another one, which takes the engine's stack too.
const SMALLEST_COLD_FRAME = 96;

const tagged = (/** @type {number} */ tag) => BigInt(tag) << BigInt(48);
const TAG_BIGINT = 0x7ff2;
const TAG_BOOLEAN = 0x7ff3;
const TAG_SYMBOL = 0x7ff5;
const TAG_STRING = 0x7ff6;
const TAG_OBJECT = 0x7ff7;
const INTERNAL = tagged(0x7ff1);
const BOOLEAN = tagged(0x7ff3);
const EMPTY = tagged(0x7ff4);
const STRING = tagged(0x7ff6);
const OBJECT = tagged(0x7ff7);
const UNDEFINED = EMPTY + BigInt(1);
const NULL = EMPTY + BigInt(2);
const HOLE = EMPTY + BigInt(3);
// `CALL_RECORD` and `GAP` of `cells.js`.
const CALL_RECORD = EMPTY + BigInt(8);
const GAP = 16;

// The parameters of every function: its cell, `this`, `new.target`, how many
// arguments and where they are.
const CALLEE = 0;
const RECEIVER = 1;
const NEW_TARGET = 2;
const COUNT = 3;
const ARGS = 4;
const PARAMETERS = 5;
// Those of a function called by its name in the module: its cell, `this`, then
// each argument.
const DIRECT_PARAMETERS = 2;
// What the call at a site is of: nothing the source calls, a function alone, a
// class with `new`, or a method.
const SITE_OTHER = 0;
const SITE_PLAIN = 1;
const SITE_NEW = 2;
const SITE_METHOD = 3;
// The line of the first site for Binaryen, which starts at line 1 and leaves
// out what stands where it is already.
const FIRST_LINE = 2;
const MOST_COLUMNS = 1000;
// The most arguments of a method called by its name in the module.
const MOST_ARGUMENTS = 4;
// How many methods of one name a call is tried on before the table is used.
const MOST_CANDIDATES = 4;
// The runtime's flag of a class's constructor.
const IS_CLASS = 128;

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

const UNARY = new Map([
	["-", 1],
	["~", 2],
	["++", 3],
	["--", 4]
]);

// The words `typeof` gives that a tag alone tells.
const TYPE_TAGS = new Map([
	["bigint", tagged(0x7ff2)],
	["boolean", BOOLEAN],
	["symbol", tagged(0x7ff5)],
	["string", STRING]
]);

/** @type {Map<string, Builtin>} */
const BUILTINS = new Map([
	["abs", { intrinsic: "MATH_ABS", counts: [1], number: "abs" }],
	[
		"charCodeAt",
		{
			intrinsic: "STRING_CODE_AT",
			counts: [1],
			quick: "quickCodeAt",
			isText: true
		}
	],
	["floor", { intrinsic: "MATH_FLOOR", counts: [1], number: "floor" }],
	["imul", { intrinsic: "MATH_IMUL", counts: [2], quick: "quickImul" }],
	["max", { intrinsic: "MATH_MAX", counts: [2], number: "max" }],
	["min", { intrinsic: "MATH_MIN", counts: [2], number: "min" }],
	["pop", { intrinsic: "ARRAY_POP", counts: [0], quick: "quickPop" }],
	["push", { intrinsic: "ARRAY_PUSH", counts: [1], quick: "quickPush" }],
	[
		"slice",
		{
			intrinsic: "STRING_SLICE",
			counts: [1, 2],
			quick: "quickSlice",
			isText: true
		}
	],
	["sqrt", { intrinsic: "MATH_SQRT", counts: [1], number: "sqrt" }]
]);

// The methods likely called on a string, some of which arrays have too: a site
// that calls one remembers where it is for either.
const TEXT_METHODS = new Set([
	"charAt",
	"codePointAt",
	"endsWith",
	"includes",
	"indexOf",
	"lastIndexOf",
	"match",
	"padStart",
	"repeat",
	"replace",
	"slice",
	"split",
	"startsWith",
	"substring",
	"toLowerCase",
	"toUpperCase",
	"trim"
]);

// How the elements of a typed array of integers are read and written in place:
// how many bytes each has, and whether they have a sign.
/** @type {Map<string, { size: 1 | 2 | 4, isSigned: boolean }>} */
const ELEMENT_LAYOUTS = new Map([
	["Int8Array", { size: 1, isSigned: true }],
	["Uint8Array", { size: 1, isSigned: false }],
	["Int16Array", { size: 2, isSigned: true }],
	["Uint16Array", { size: 2, isSigned: false }],
	["Int32Array", { size: 4, isSigned: true }],
	["Uint32Array", { size: 4, isSigned: false }]
]);

// The most units a string has: `MAXIMUM_LENGTH` of `cells.js`.
/** @type {Range} */
const LENGTH_RANGE = [0, 536870888];
// The operators that convert both operands to 32 bits.
const BITWISE = new Set(["&", "|", "^", "<<", ">>", ">>>"]);
/** @type {Range} */
const INT_RANGE = [-2147483648, 2147483647];
// How far a variable that only small steps change can get, as a program would
// take hours to: by steps of one, then by any; past twice the latter an `f64`
// skips integers.
const FAR = 8796093022208;
const FARTHEST = 4503599627370496;
const LONGEST_STEP = 1024;

const COMPARISONS = new Map([
	["<", 1],
	["<=", 2],
	[">", 3],
	[">=", 4]
]);

// How many typed arrays and strings a function remembers the places of.
const MOST_REMEMBERED = 6;

// Added to an integer an `f64` holds, it leaves it in the last bits: adding is
// far cheaper than V8's code for `trunc_sat`, and the result is looked at anyway.
const LAST_BITS = 6755399441055744;
// The exponent of the sum, unless the integer is too great.
const LAST_BITS_EXPONENT = BigInt(0x433);

// What holds of two numbers when each one does not.
const OPPOSITES = new Map([
	["<", ">="],
	["<=", ">"],
	[">", "<="],
	[">=", "<"]
]);

/**
 * A typed array or a string whose place in memory is known until something
 * else runs: the locals holding it, where its elements start and how many it
 * has, none once that is forgotten.
 * @typedef {object} Remembered
 * @property {number} value the local holding it
 * @property {number} start the local with where they start, of a string its units
 * @property {number} count the local with how many
 */

/**
 * How a function is called by its name in the module, its arguments as they are.
 * @typedef {object} DirectShape
 * @property {("value" | "number")[]} parameters what each argument is
 * @property {"value" | "number"} returns what it returns
 * @property {boolean} usesCallee whether it reads its own cell
 */

/**
 * Names in one module.
 * @typedef {object} ModuleNames
 * @property {string} prefix what its functions and globals start with
 * @property {string} table the table functions are called through
 * @property {string} tag the tag a value is thrown with
 * @property {string} memory the memory
 * @property {number} tableBase where its functions start in the table
 * @property {number} cold how many of its functions, the first ones, are worth more code to run faster only in their loops
 * @property {number=} base where its values are in memory, when that is fixed: see `reserve` of `cells.js`
 * @property {boolean} isShared whether other realms run it too, so that what it calls may be of another
 * @property {boolean} isPlain whether Binaryen leaves it as it is written
 * @property {boolean=} hasSites whether it notes where each call stands in the source, as Binaryen's debug information
 */

/**
 * Writes one program into a module.
 */
class ProgramEmitter {
	/**
	 * @param {BinaryenModule} module the module
	 * @param {Binaryen} binaryen Binaryen
	 * @param {LoweredProgram} program the program
	 * @param {RuntimeLink} runtime the runtime it calls
	 * @param {ModuleNames} names its names
	 */
	constructor(module, binaryen, program, runtime, names) {
		/** @type {BinaryenModule} */
		this.module = module;
		/** @type {Binaryen} */
		this.binaryen = binaryen;
		/** @type {LoweredProgram} */
		this.program = program;
		/** @type {RuntimeLink} */
		this.runtime = runtime;
		/** @type {ModuleNames} */
		this.names = names;
		/** @type {number} */
		this.caches = 0;
		/** @type {number} */
		this.labels = 0;
		// The functions called by their names in the module.
		/** @type {Map<LoweredFunction, DirectShape>} */
		this.direct = new Map();
		/** @type {Map<string, LoweredFunction[]>} */
		this.methods = new Map();
		// The global with the address of the program's values, unless it is fixed.
		/** @type {string} */
		this.base = `${names.prefix}base`;
		/** @type {boolean} */
		this.hasColdCall = false;
		/** @type {boolean} */
		this.hasColdStore = false;
		/** @type {boolean} */
		this.hasColdArgument = false;
		// How many values each of those that give a cold function its frame takes.
		/** @type {Set<number>} */
		this.coldEnters = new Set();
		/** @type {boolean} */
		this.hasCodeReader = false;
		/** @type {Set<string>} */
		this.keepers = new Set();
		/** @type {Set<LoweredFunction>} */
		this.getterReaders = new Set();
		// Where the calls stand, and the place of each among them.
		/** @type {Site[]} */
		this.sites = [];
		/** @type {Map<string, number>} */
		this.sitePlaces = new Map();
		// The sites that call a function by its name in the module, by its place.
		/** @type {Map<number, Set<number>>} */
		this.callers = new Map();
		// The functions it calls that may throw and are none of the source's own.
		/** @type {Set<string>} */
		this.throwing = new Set();
		// Those of them that it adds, each with the calls in it and the sites it
		// is called at.
		/** @type {Map<string, { added: number, calls: ExpressionRef[], sites: Set<number> }>} */
		this.helpers = new Map();
		// Where each function stops, by its place: the sites of its stops in order.
		/** @type {Map<number, number[]>} */
		this.stops = new Map();
		/** @type {number} */
		this.siteFile = names.hasSites ? module.addDebugInfoFileName("") : -1;
		/** @type {number} */
		this.stringBytes = (program.strings.length + program.keys.length) * 8;
		/** @type {number} */
		this.staticBytes = program.statics * 8;
		// The place of each literal, by its text.
		/** @type {Map<string, number>} */
		this.literals = new Map(program.strings.map((text, i) => [text, i]));
		/** @type {Type} */
		this.signature = binaryen.createType([
			binaryen.i32,
			binaryen.i64,
			binaryen.i64,
			binaryen.i32,
			binaryen.i32
		]);
	}

	/**
	 * @param {bigint} value a 64-bit integer
	 * @returns {ExpressionRef} the constant
	 */
	word(value) {
		const { i64 } =
			/** @type {{ i64: { const(value: bigint): ExpressionRef } }} */ (
				/** @type {unknown} */ (this.module)
			);
		return i64.const(BigInt.asIntN(64, value));
	}

	/**
	 * @returns {ExpressionRef} where the program's values are
	 */
	baseAt() {
		const { module, names } = this;
		return names.base === undefined
			? module.global.get(this.base, this.binaryen.i32)
			: module.i32.const(names.base);
	}

	/**
	 * @returns {number} how many bytes its literals, statics and caches take, once all is written
	 */
	size() {
		return this.stringBytes + this.staticBytes + this.caches * CACHE_BYTES;
	}

	/**
	 * @returns {string} a label nothing else has
	 */
	label() {
		return `emitted${this.labels++}`;
	}

	/**
	 * @param {number} index a function's place in the program
	 * @returns {string} its name in the module
	 */
	functionName(index) {
		return `${this.names.prefix}${index}:${this.program.functions[index].name}`;
	}

	/**
	 * @param {LoweredFunction} lowered a function
	 * @param {Code} code an operation of it, or of one put in it
	 * @returns {number} the site of that
	 */
	siteOf(lowered, code) {
		const { op, at = -1, by, on = "", method = "", items = [] } = code;
		const run = op === "run" ? code.name : "";
		const parent = by === undefined ? -1 : this.siteOf(lowered, by.call);
		const { index } = by === undefined ? lowered : by.target;
		const isCall = op === "call" || run === "callSpread";
		const kind =
			op === "construct" || run === "constructArray"
				? SITE_NEW
				: !isCall
					? SITE_OTHER
					: method === "" && on === "" && items[1].op === "undefined"
						? SITE_PLAIN
						: SITE_METHOD;
		const key = `${index} ${at} ${kind} ${parent}`;
		let place = this.sitePlaces.get(key);
		if (place === undefined) {
			place = this.sites.length;
			this.sitePlaces.set(key, place);
			this.sites.push({ function: index, at, kind, on, method, parent });
		}
		return place;
	}

	/**
	 * Notes a function that does what an operation of the source does.
	 * @param {string} name its name
	 * @param {number} added it as Binaryen has it
	 * @param {ExpressionRef[]} calls the calls in it that may throw
	 * @returns {void}
	 */
	addHelper(name, added, calls) {
		if (this.siteFile === -1) return;
		this.helpers.set(name, { added, calls, sites: new Set() });
		const { binaryen, names } = this;
		for (const call of calls) {
			const { target } = /** @type {import("binaryen").default.CallInfo} */ (
				binaryen.getExpressionInfo(call)
			);
			if (typeof target === "string" && !target.startsWith(names.prefix)) {
				this.throwing.add(target);
			}
		}
	}

	/**
	 * Has each such function stay one where it is called, unless that is once:
	 * put there, what it calls stands where it was called.
	 * @returns {void}
	 */
	placeHelpers() {
		for (const [name, { added, calls, sites }] of this.helpers) {
			if (sites.size !== 1) {
				this.throwing.add(name);
				continue;
			}
			const [site] = sites;
			for (const call of calls) {
				this.module.setDebugLocation(
					added,
					call,
					this.siteFile,
					site + FIRST_LINE,
					0
				);
			}
		}
	}

	/**
	 * Adds the program's functions, its literals and what starts it.
	 * @returns {string} the function that runs it, given nothing
	 */
	emit() {
		const { module, binaryen, names, program } = this;
		if (names.base === undefined) {
			module.addGlobal(this.base, binaryen.i32, true, module.i32.const(0));
		}
		this.findDirect();
		for (const lowered of program.functions) {
			const shape = this.direct.get(lowered);
			if (shape !== undefined) {
				const given = this.isCold(lowered)
					? []
					: findGiven(lowered, shape.parameters.length);
				new FunctionEmitter(this, lowered, { shape, given }).emit();
				if (given.some(Boolean)) {
					new FunctionEmitter(this, lowered, { shape, isOther: true }).emit();
				}
				this.emitEntry(lowered, shape);
			} else {
				new FunctionEmitter(this, lowered).emit();
			}
		}
		this.placeHelpers();
		return this.emitStart(names);
	}

	/**
	 * Finds the functions that calls may name, and what each one takes and
	 * returns: a number when everything given to it is one.
	 * @returns {void}
	 */
	findDirect() {
		/** @type {Set<LoweredFunction>} */
		const targets = new Set();
		/** @type {Set<string>} */
		const names = new Set();
		/** @type {LoweredFunction[]} */
		const callers = [];
		for (const lowered of this.program.functions) {
			let isCaller = false;
			visit(lowered.code, ({ op, target, likely, items = [] }) => {
				if (op !== "call" && op !== "construct" && op !== "readGetter") return;
				if (target !== undefined) {
					targets.add(target);
					isCaller = true;
				} else if (likely !== undefined) {
					targets.add(likely);
				} else if (op === "call" && items[0].op === "getMember") {
					const { name = "" } = /** @type {Code[]} */ (items[0].items)[1];
					if (items.length - 2 <= MOST_ARGUMENTS) names.add(name);
				}
			});
			if (isCaller) callers.push(lowered);
		}
		for (const lowered of this.program.functions) {
			const { name, flags, isEscaping } = lowered;
			if (
				names.has(name) &&
				isEscaping &&
				(flags & IS_CLASS) === 0 &&
				!this.isCold(lowered)
			) {
				const known = this.methods.get(name);
				if (known === undefined) this.methods.set(name, [lowered]);
				else known.push(lowered);
			}
		}
		for (const [name, found] of this.methods) {
			if (found.length > MOST_CANDIDATES) this.methods.delete(name);
			else for (const lowered of found) targets.add(lowered);
		}
		for (const lowered of targets) {
			const shape =
				(this.isCold(lowered) && lowered.isEscaping) ||
				this.program.recordsCalls
					? null
					: shapeOf(lowered);
			if (shape !== null) this.direct.set(lowered, shape);
		}
		for (const [name, found] of this.methods) {
			const kept = found.filter((lowered) => this.direct.has(lowered));
			if (kept.length === 0) this.methods.delete(name);
			else this.methods.set(name, kept);
		}
		const inferred = new Set([...callers, ...this.direct.keys()]);
		for (let changes = -1; changes !== 0;) {
			changes = 0;
			for (const lowered of inferred) changes += this.inferShapes(lowered);
		}
	}

	/**
	 * Takes back what was hoped of a function and of those it calls: that each
	 * argument and what it returns are numbers.
	 * @param {LoweredFunction} lowered a function
	 * @returns {number} how much was taken back
	 */
	inferShapes(lowered) {
		const shape = this.direct.get(lowered);
		const emitter = new FunctionEmitter(this, lowered, { shape });
		let changes = 0;
		emitter.inferKinds();
		visit(lowered.code, ({ op, target, items = [] }) => {
			if (
				op === "return" &&
				shape !== undefined &&
				shape.returns === "number" &&
				!isNumeric(emitter.kindOf(items[0]))
			) {
				shape.returns = "value";
				changes++;
			}
			const called = target && this.direct.get(target);
			if (op !== "call" || called === undefined) return;
			for (const [i, kind] of called.parameters.entries()) {
				const arg = items[i + 2];
				if (
					kind === "number" &&
					(arg === undefined || !isNumeric(emitter.kindOf(arg)))
				) {
					called.parameters[i] = "value";
					changes++;
				}
			}
		});
		return changes;
	}

	/**
	 * Adds what the table has for a function called by its name too: it takes
	 * the arguments from memory.
	 * @param {LoweredFunction} lowered the function
	 * @param {DirectShape} shape how it is called by its name
	 * @returns {void}
	 */
	emitEntry(lowered, shape) {
		const { module, binaryen } = this;
		const { i32, i64, f64 } = binaryen;
		const isCalled = lowered.isEscaping && !shape.parameters.includes("number");
		const result = module.call(
			this.directName(lowered.index),
			[
				module.local.get(CALLEE, i32),
				module.local.get(RECEIVER, i64),
				...shape.parameters.map((_kind, i) =>
					module.if(
						module.i32.gt_s(module.local.get(COUNT, i32), module.i32.const(i)),
						module.i64.load(i * 8, 8, module.local.get(ARGS, i32)),
						this.word(UNDEFINED)
					)
				)
			],
			shape.returns === "number" ? f64 : i64
		);
		const refuses = (lowered.flags & IS_CLASS) !== 0;
		module.addFunction(
			this.functionName(lowered.index),
			this.signature,
			i64,
			[],
			!isCalled
				? module.unreachable()
				: module.block(
						null,
						[
							...(refuses
								? [
										module.if(
											module.i64.eq(
												module.local.get(NEW_TARGET, i64),
												this.word(UNDEFINED)
											),
											module.call(
												this.runtime.nameOf("fail"),
												[
													module.i32.const(FAIL_CLASS_CALL),
													module.i64.or(
														module.i64.extend_u(module.local.get(CALLEE, i32)),
														this.word(OBJECT)
													),
													this.word(UNDEFINED)
												],
												binaryen.none
											)
										)
									]
								: []),
							shape.returns === "number"
								? module.i64.reinterpret(result)
								: result
						],
						i64
					)
		);
	}

	/**
	 * @param {number} index a function's place in the program
	 * @returns {string} the name it is called by
	 */
	directName(index) {
		return `${this.functionName(index)}*`;
	}

	/**
	 * @param {number} index a function's place in the program
	 * @returns {string} the name of the one it calls when it is not given what its types say
	 */
	otherName(index) {
		return `${this.functionName(index)}?`;
	}

	/**
	 * @param {LoweredFunction} lowered a function
	 * @returns {boolean} whether it calls the runtime for all it does outside its loops, as a file's own code, which runs once
	 */
	isCold({ index }) {
		return index < this.names.cold || this.program.entries.includes(index);
	}

	/**
	 * @param {number} given how many values the frame starts with, which nothing else keeps
	 * @returns {string} the function that gives a cold function its frame, of a size that is a multiple of 16, as much of it zero as it is told
	 */
	coldEnter(given) {
		const { module, binaryen, names } = this;
		const { i32, i64, none } = binaryen;
		const name = `${names.prefix}enter${given === 0 ? "" : given}`;
		if (this.coldEnters.has(given)) return name;
		this.coldEnters.add(given);
		const int = (/** @type {number} */ value) => module.i32.const(value);
		const end = () => module.local.get(2 + given, i32);
		const at = () => module.local.get(3 + given, i32);
		const frame = () => module.i32.load(0, 4, int(STACK_TOP));
		module.addFunction(
			name,
			binaryen.createType([
				i32,
				i32,
				...Array.from({ length: given }, () => i64)
			]),
			i32,
			[i32, i32],
			module.block(
				null,
				[
					module.local.set(3 + given, frame()),
					module.local.set(
						2 + given,
						module.i32.add(at(), module.local.get(1, i32))
					),
					module.if(
						module.i32.gt_u(
							module.i32.add(at(), module.local.get(0, i32)),
							module.i32.load(0, 4, int(STACK_LIMIT))
						),
						module.block(null, [
							module.call(this.runtime.nameOf("failStack"), [], none),
							module.unreachable()
						])
					),
					module.loop(
						"clear",
						module.block(null, [
							module.v128.store(
								0,
								8,
								at(),
								module.v128.const(Array.from({ length: 16 }, () => 0))
							),
							module.br_if(
								"clear",
								module.i32.lt_u(
									module.local.tee(
										3 + given,
										module.i32.add(at(), int(16)),
										i32
									),
									end()
								)
							)
						])
					),
					module.local.set(
						3 + given,
						module.i32.sub(module.local.get(0, i32), module.local.get(1, i32))
					),
					// The rest holds nothing: see `leaveGap` of `cells.js`.
					module.if(
						at(),
						module.i64.store(
							0,
							8,
							end(),
							module.i64.add(
								module.i64.extend_u(at()),
								this.word(EMPTY + BigInt(GAP - 8))
							)
						)
					),
					module.i32.store(0, 4, int(STACK_TOP), module.i32.add(end(), at())),
					// Nothing but the callee's locals has what a call by name gave it.
					...Array.from({ length: given }, (_item, i) =>
						module.i64.store(
							i * 8,
							8,
							module.i32.sub(end(), module.local.get(1, i32)),
							module.local.get(2 + i, i64)
						)
					),
					module.if(
						module.i32.load(0, 4, int(COLLECT_DUE)),
						module.call(this.runtime.nameOf("collect"), [], none)
					),
					module.i32.sub(end(), module.local.get(1, i32))
				],
				i32
			)
		);
		return name;
	}

	/**
	 * @returns {string} the function that gives a scope's variable a value where that is cold, given the scope and where the variable is in it
	 */
	coldStore() {
		const { module, binaryen, names } = this;
		const { i32, i64, none } = binaryen;
		const name = `${names.prefix}store${APART}`;
		if (this.hasColdStore) return name;
		this.hasColdStore = true;
		const cell = () => module.local.get(0, i32);
		module.addFunction(
			name,
			binaryen.createType([i32, i32, i64]),
			none,
			[],
			module.block(null, [
				module.if(
					module.i32.load8_u(MARK, 1, cell()),
					module.call(this.runtime.nameOf("remember"), [cell()], none)
				),
				module.i64.store(
					0,
					8,
					module.i32.add(cell(), module.local.get(1, i32)),
					module.local.get(2, i64)
				)
			])
		);
		return name;
	}

	/**
	 * @returns {string} the function that gives an argument where that is cold: of how many, where they are, and which one
	 */
	coldArgument() {
		const { module, binaryen, names } = this;
		const { i32, i64 } = binaryen;
		const name = `${names.prefix}argument${APART}`;
		if (this.hasColdArgument) return name;
		this.hasColdArgument = true;
		const index = () => module.local.get(2, i32);
		module.addFunction(
			name,
			binaryen.createType([i32, i32, i32]),
			i64,
			[],
			module.if(
				module.i32.gt_s(module.local.get(0, i32), index()),
				module.i64.load(
					0,
					8,
					module.i32.add(
						module.local.get(1, i32),
						module.i32.shl(index(), module.i32.const(3))
					)
				),
				this.word(UNDEFINED)
			)
		);
		return name;
	}

	/**
	 * @returns {string} the function that calls a value where a call is cold, given how the source names that too
	 */
	coldCall() {
		const { module, binaryen, names } = this;
		const { i32, i64 } = binaryen;
		const name = `${names.prefix}call`;
		if (this.hasColdCall) return name;
		this.hasColdCall = true;
		const callee = () => module.local.get(0, i64);
		const cell = () => module.i32.wrap(callee());
		const place = module.i32.load(OBJECT_DATA, 4, cell());
		const refusal = module.call(
			this.runtime.nameOf("failCall"),
			[callee(), module.local.get(2, i64)],
			binaryen.none
		);
		const call = module.call_indirect(
			names.table,
			names.isShared
				? module.if(
						module.i32.load(0, 4, module.i32.const(IS_ABROAD)),
						module.i32.load(0, 4, module.i32.const(CROSSING)),
						place
					)
				: place,
			[
				cell(),
				module.local.get(1, i64),
				this.word(UNDEFINED),
				module.local.get(3, i32),
				module.local.get(4, i32)
			],
			this.signature,
			i64
		);
		const added = module.addFunction(
			name,
			binaryen.createType([i64, i64, i64, i32, i32]),
			i64,
			[],
			module.block(
				null,
				[
					module.if(
						module.i32.eqz(
							module.if(
								module.i64.eq(
									module.i64.shr_u(callee(), this.word(BigInt(48))),
									this.word(BigInt(0x7ff7))
								),
								module.i32.and(
									module.i32.load16_u(FLAGS, 2, cell()),
									module.i32.const(IS_CALLABLE)
								),
								module.i32.const(0)
							)
						),
						refusal
					),
					call
				],
				i64
			)
		);
		this.addHelper(name, added, [refusal, call]);
		return name;
	}

	/**
	 * @param {string} target a function of the runtime, as this module names it
	 * @param {Type[]} types what it takes
	 * @param {Type} result what it gives
	 * @param {number} count how many values are kept while it runs
	 * @returns {string} the function that does that, given those after its arguments
	 */
	keeper(target, types, result, count) {
		const { module, binaryen, names, runtime } = this;
		const { i32, i64, none } = binaryen;
		const name = `${names.prefix}keep${count}:${target}`;
		if (this.keepers.has(name)) return name;
		this.keepers.add(name);
		const top = types.length + count;
		const [size, protect] = /** @type {[number, string]} */ (
			KEEPERS.find(([most]) => most >= count)
		);
		const call = module.call(
			target,
			types.map((type, i) => module.local.get(i, type)),
			result
		);
		const leave = module.i32.store(
			0,
			4,
			module.i32.const(STACK_TOP),
			module.local.get(top, i32)
		);
		const enter = module.local.set(
			top,
			module.call(
				runtime.nameOf(protect),
				Array.from({ length: size }, (_, i) =>
					i < count
						? module.local.get(types.length + i, i64)
						: this.word(BigInt(0))
				),
				i32
			)
		);
		// What this takes of the engine's stack, as the runtime says it of its own.
		const past = () => module.i32.load(0, 4, module.i32.const(STACK_TOP));
		const leaveGap = module.block(null, [
			module.i64.store(
				0,
				8,
				past(),
				this.word(EMPTY + BigInt(GAP + KEEPER_FRAME - 8))
			),
			module.i32.store(
				0,
				4,
				module.i32.const(STACK_TOP),
				module.i32.add(past(), module.i32.const(KEEPER_FRAME))
			)
		]);
		const added = module.addFunction(
			name,
			binaryen.createType([
				...types,
				...Array.from({ length: count }, () => i64)
			]),
			result,
			result === none ? [i32] : [i32, result],
			result === none
				? module.block(null, [enter, leaveGap, call, leave])
				: module.block(
						null,
						[
							enter,
							leaveGap,
							module.local.set(top + 1, call),
							leave,
							module.local.get(top + 1, result)
						],
						result
					)
		);
		this.addHelper(name, added, [call]);
		return name;
	}

	/**
	 * @returns {string} the function that calls `charCodeAt` where the unit is not read in place: given the callee, what it is called on, the position and how the source names it
	 */
	codeReader() {
		const { module, binaryen, names } = this;
		const { i32, i64 } = binaryen;
		const name = `${names.prefix}codeAt`;
		if (this.hasCodeReader) return name;
		this.hasCodeReader = true;
		const get = (/** @type {number} */ local) => module.local.get(local, i64);
		const isBuiltin = module.i64.eq(
			get(0),
			module.i64.load(
				INTRINSICS.STRING_CODE_AT * 8,
				8,
				module.i32.load(0, 4, module.i32.const(INTRINSICS_AT))
			)
		);
		const isText = module.i64.eq(
			module.i64.shr_u(get(1), this.word(BigInt(48))),
			this.word(STRING >> BigInt(48))
		);
		const call = module.call(
			this.runtime.nameOf("callMethod"),
			[
				get(0),
				get(1),
				get(3),
				module.i32.const(1),
				get(2),
				...Array.from({ length: MOST_ARGUMENTS - 1 }, () =>
					this.word(UNDEFINED)
				)
			],
			i64
		);
		const added = module.addFunction(
			name,
			binaryen.createType([i64, i64, i64, i64]),
			i64,
			[i32],
			module.if(
				module.i32.ge_s(
					module.local.tee(
						4,
						module.if(
							module.i32.and(isBuiltin, isText),
							module.call(
								this.runtime.nameOf("quickCodeAt"),
								[get(1), module.f64.reinterpret(get(2))],
								i32
							),
							module.i32.const(-1)
						),
						i32
					),
					module.i32.const(0)
				),
				module.i64.reinterpret(
					module.f64.convert_s.i32(module.local.get(4, i32))
				),
				call
			)
		);
		this.addHelper(name, added, [call]);
		return name;
	}

	/**
	 * @param {LoweredFunction} target a getter
	 * @returns {string} the function that reads a property a type says is that: given the object, the name and a cache
	 */
	getterReader(target) {
		const { module, binaryen, names } = this;
		const { i32, i64, f64 } = binaryen;
		const name = `${names.prefix}get:${target.index}`;
		if (this.getterReaders.has(target)) return name;
		this.getterReaders.add(target);
		const shape = /** @type {DirectShape} */ (this.direct.get(target));
		const object = () => module.local.get(0, i64);
		const cache = () => module.local.get(2, i32);
		const cached = (/** @type {number} */ offset) =>
			module.i32.load(offset, 4, cache());
		const isKnown = module.if(
			module.if(
				module.i64.eq(
					module.i64.shr_u(object(), this.word(BigInt(48))),
					this.word(OBJECT >> BigInt(48))
				),
				module.i32.and(
					module.i32.eq(
						module.i32.load(OBJECT_SHAPE, 4, module.i32.wrap(object())),
						cached(8)
					),
					module.i32.eq(
						cached(12),
						module.i32.load(0, 4, module.i32.const(EPOCH))
					)
				),
				module.i32.const(0)
			),
			module.i32.eq(
				module.i32.load(ACCESSOR_GETTER, 4, module.i32.load(0, 4, cached(16))),
				cached(20)
			),
			module.i32.const(0)
		);
		const called = module.call(
			this.directName(target.index),
			[
				module.local.get(3, i32),
				object(),
				...shape.parameters.map(() => this.word(UNDEFINED))
			],
			shape.returns === "number" ? f64 : i64
		);
		const result =
			shape.returns === "number" ? module.i64.reinterpret(called) : called;
		const top = () => module.i32.load(0, 4, module.i32.const(STACK_TOP));
		const move = (/** @type {number} */ bytes) =>
			module.i32.store(
				0,
				4,
				module.i32.const(STACK_TOP),
				module.i32.add(top(), module.i32.const(bytes))
			);
		// It may take itself off the object, and still read its scope.
		const made = !shape.usesCallee
			? result
			: module.block(
					null,
					[
						module.i64.store(
							0,
							8,
							top(),
							module.i64.or(
								module.i64.extend_u(module.local.get(3, i32)),
								this.word(OBJECT)
							)
						),
						move(8),
						module.local.set(4, result),
						move(-8),
						module.local.get(4, i64)
					],
					i64
				);
		const read = module.call(
			this.runtime.nameOf("getCached"),
			[object(), module.local.get(1, i64), module.i32.const(0)],
			i64
		);
		const added = module.addFunction(
			name,
			binaryen.createType([i64, i64, i32]),
			i64,
			[i32, i64],
			module.if(
				module.local.tee(
					3,
					module.if(
						isKnown,
						cached(20),
						module.if(
							module.i64.ne(
								module.local.tee(
									4,
									module.call(
										this.runtime.nameOf("findGetter"),
										[
											object(),
											module.local.get(1, i64),
											module.i32.const(target.index + names.tableBase),
											cache()
										],
										i64
									),
									i64
								),
								this.word(UNDEFINED)
							),
							module.i32.wrap(module.local.get(4, i64)),
							module.i32.const(0)
						)
					),
					i32
				),
				made,
				read
			)
		);
		this.addHelper(name, added, [called, read]);
		return name;
	}

	/**
	 * @returns {string[]} the program's functions, in the order of the table
	 */
	tableFunctions() {
		return this.program.functions.map(({ index }) => this.functionName(index));
	}

	/**
	 * @returns {Uint8Array} the literals, as `makeLiterals` reads them
	 */
	literalBytes() {
		/** @type {number[]} */
		const bytes = [];
		for (const text of [...this.program.strings, ...this.program.keys]) {
			let isWide = false;
			for (let i = 0; i < text.length; i++) {
				if (text.charCodeAt(i) > 255) isWide = true;
			}
			const word = (text.length | (isWide ? 0x80000000 : 0)) >>> 0;
			for (let i = 0; i < 4; i++) bytes.push((word >>> (i * 8)) & 255);
			for (let i = 0; i < text.length; i++) {
				const unit = text.charCodeAt(i);
				bytes.push(unit & 255);
				if (isWide) bytes.push(unit >>> 8);
			}
			while (bytes.length % 4 !== 0) bytes.push(0);
		}
		return new Uint8Array(bytes);
	}

	/**
	 * @param {ModuleNames} names the module's names
	 * @returns {string} the function that makes the literals
	 */
	emitStart(names) {
		const { module, binaryen, program } = this;
		const { i32 } = binaryen;
		const start = `${names.prefix}start`;
		const literals = program.strings.length + program.keys.length;
		const values = literals + program.statics;
		const cacheBytes = this.caches * CACHE_BYTES;
		const bytes = this.literalBytes();
		const at = (/** @type {number} */ offset) =>
			module.i32.add(this.baseAt(), module.i32.const(offset));
		const call = (
			/** @type {string} */ name,
			/** @type {ExpressionRef[]} */ args,
			/** @type {Type} */ type
		) => module.call(this.runtime.nameOf(name), args, type);
		const data = this.addData(bytes);
		module.addFunction(
			start,
			binaryen.none,
			binaryen.none,
			[i32],
			module.block(null, [
				...(names.base === undefined
					? [
							module.global.set(
								this.base,
								call("newStatics", [module.i32.const(this.size())], i32)
							)
						]
					: []),
				call(
					"startStatics",
					[at(0), module.i32.const(values), module.i32.const(cacheBytes)],
					binaryen.none
				),
				...(bytes.length === 0
					? []
					: [
							module.local.set(
								0,
								call("newBlock", [module.i32.const(bytes.length)], i32)
							),
							data(module.local.get(0, i32)),
							call(
								"makeLiterals",
								[module.local.get(0, i32), module.i32.const(literals), at(0)],
								binaryen.none
							),
							call("freeBlock", [module.local.get(0, i32)], binaryen.none)
						])
			])
		);
		return start;
	}

	/**
	 * @param {Uint8Array} bytes the literals
	 * @returns {(to: ExpressionRef) => ExpressionRef} copies them to an address
	 */
	addData(bytes) {
		const { module, names } = this;
		const name = `${names.prefix}literals`;
		if (bytes.length > 0) {
			addPassiveData(module, this.binaryen, name, bytes);
		}
		return (to) =>
			module.memory.init(
				name,
				to,
				module.i32.const(0),
				module.i32.const(bytes.length)
			);
	}
}

/**
 * @param {Code} code an operation
 * @returns {boolean} whether it gives the same whenever it runs
 */
const isConstant = ({ op }) =>
	op === "undefined" ||
	op === "null" ||
	op === "hole" ||
	op === "number" ||
	op === "int" ||
	op === "boolean" ||
	op === "string" ||
	op === "noScope";

/**
 * @param {Code} code an operation
 * @returns {boolean} whether it reads what the caller gave, and keeps alive itself
 */
const isGiven = ({ op }) =>
	op === "argument" ||
	op === "receiver" ||
	op === "newTarget" ||
	op === "callee";

// When an operation may run the collector: never, only in a case that is rare,
// where what lives past it is kept at that moment, or as it always does.
const NEVER = 0;
const RARELY = 1;
const OFTEN = 2;

// How many values the runtime's functions keep at once.
const KEEPERS = /** @type {const} */ ([
	[1, "protect"],
	[2, "protectTwo"],
	[4, "protectFour"]
]);

// The runtime's functions that only throw.
const NEVER_RETURNS = new Set(["fail", "failCall", "failStack"]);
// How many values one function keeps with a call, and a third of what it takes of
// the engine's stack: see `keeping`.
const MOST_KEPT = 4;
const KEEPER_FRAME = 48;

/**
 * @param {Kind} kind what an expression gives
 * @returns {boolean} whether it is a number, whatever holds it
 */
const isNumeric = (kind) =>
	kind === "number" || kind === "long" || kind === "int";

/**
 * @param {Range} first a range
 * @param {Range} second another
 * @returns {Range} the least one with both
 */
const hull = (first, second) => [
	Math.min(first[0], second[0]),
	Math.max(first[1], second[1])
];

/**
 * @param {number} old how far something could get
 * @param {number} next how far it can once it took one more step
 * @returns {number} how far it can with any number of them
 */
const farthest = (old, next) => {
	if (next <= old) return old;
	// It may take the value of one that takes steps of one.
	return old <= FAR && (next - old <= 1 || next === FAR) ? FAR : FARTHEST;
};

/**
 * @param {string} operator an arithmetic operator
 * @param {Range} left what its first operand can be
 * @param {Range} right what its second can be
 * @returns {Range | undefined} what it gives when that is always an integer, never `-0`
 */
const combine = (operator, left, right) => {
	/** @type {Range | undefined} */
	let range;
	switch (operator) {
		case "+":
			range = [left[0] + right[0], left[1] + right[1]];
			break;
		case "-":
			range = [left[0] - right[1], left[1] - right[0]];
			break;
		case "*": {
			// Zero times what is below it is `-0`.
			if (!(left[0] >= 0 && right[0] >= 0) && left[0] <= 0 && right[0] <= 0) {
				return undefined;
			}
			const products = left.flatMap((a) => right.map((b) => a * b));
			range = [Math.min(...products), Math.max(...products)];
			break;
		}
		case "%":
			if (left[0] >= 0 && right[0] > 0) range = [0, right[1] - 1];
			break;
	}
	return range !== undefined &&
		range[0] >= -2 * FARTHEST &&
		range[1] <= 2 * FARTHEST
		? range
		: undefined;
};

/**
 * @param {Code} code an operation
 * @returns {boolean} whether it most likely gives a number, and as an `f64`
 */
const isArithmetic = ({ op, items = [], name = "" }) =>
	op === "numeric" ||
	op === "unary" ||
	(op === "binary" &&
		(name === "+" || ARITHMETIC.has(name)) &&
		items.every((item) => item.op !== "string"));

/**
 * @param {Code} code an operation
 * @returns {boolean} whether its types say that it gives a number
 */
const givesNumber = ({ op, items = [], type }) => {
	if (op === "seq") {
		return items.length > 0 && givesNumber(items[items.length - 1]);
	}
	if (type === undefined) return false;
	if (op === "getIndex") return ELEMENT_LAYOUTS.has(type);
	if (op === "getMember") {
		return (
			items[1].name === "length" && (type === "string" || type === "array")
		);
	}
	return (
		op === "call" &&
		type === "string" &&
		items[0].op === "getMember" &&
		/^(?:charCodeAt|indexOf)$/.test(
			/** @type {Code[]} */ (items[0].items)[1].name || ""
		)
	);
};

/**
 * @param {Code} code an operation
 * @returns {boolean} whether it calls `charCodeAt` on what is said to be a string
 */
const isCodeAt = ({ op, items = [], type }) =>
	op === "call" &&
	type === "string" &&
	items.length === 3 &&
	items[0].op === "getMember" &&
	/** @type {Code[]} */ (items[0].items)[1].name === "charCodeAt";

/**
 * @param {Code} one an operation
 * @param {Code} other another
 * @returns {boolean} whether they are written alike, wherever they stand
 */
const isAlike = (one, other) => {
	const { items = [] } = one;
	const { items: others = [] } = other;
	return (
		one.op === other.op &&
		one.name === other.name &&
		one.index === other.index &&
		one.slot === other.slot &&
		one.from === other.from &&
		one.hops === other.hops &&
		one.target === other.target &&
		items.length === others.length &&
		// Of what the runtime does with one value only that has to differ.
		(items.every((item, i) => isAlike(item, others[i])) ||
			(one.op === "run" && items.length === 1))
	);
};

/**
 * @param {Code} code an operation
 * @returns {boolean} whether it is a constructor's check that `new` called it
 */
const asksForNew = ({ op, items = [] }) =>
	op === "same" && items[0].op === "newTarget" && items[1].op === "undefined";

// What may run before a function's last parameter is bound, collecting nothing.
const STARTS = new Set([
	"callee",
	"hole",
	"if",
	"int",
	"local",
	"newScope",
	"newTarget",
	"noScope",
	"null",
	"same",
	"scope",
	"scoped",
	"seq",
	"setLocal",
	"setScoped",
	"undefined"
]);

/**
 * @param {LoweredFunction} lowered a function
 * @returns {DirectShape | null} how it is called by its name in the module, `null` when it needs its arguments in memory or stops and goes on
 */
const shapeOf = (lowered) => {
	const { code, isResumable, isEscaping } = lowered;
	let arity = 0;
	let isAble = !isResumable;
	let usesCallee = false;
	// Nothing but its locals keeps what it is given once something else runs.
	let hasStarted = false;
	// How often `new.target` is read other than to see that it is there.
	let targets = 0;
	visit(code, (inner) => {
		const { op, name = "", index = 0, from, of } = inner;
		if (asksForNew(inner)) targets--;
		if (op === "argument" || op === "receiver") {
			if (hasStarted) isAble = false;
			if (op === "argument") arity = Math.max(arity, index + 1);
		} else if (
			!STARTS.has(op) &&
			!(op === "run" && (name === "fail" || name === "sloppyThis"))
		) {
			hasStarted = true;
		}
		if (op === "newTarget") targets++;
		if (
			op === "rest" ||
			(op === "intrinsicCall" && name.startsWith("argument"))
		) {
			isAble = false;
		}
		if (
			op === "callee" ||
			((op === "scope" || op === "scoped" || op === "setScoped") &&
				from === -1 &&
				of === undefined)
		) {
			usesCallee = true;
		}
	});
	return isAble && targets === 0
		? {
				parameters: Array.from({ length: arity }, () =>
					isEscaping ? "value" : "number"
				),
				returns: completes(code) ? "value" : "number",
				usesCallee
			}
		: null;
};

/**
 * @param {Code} code an operation
 * @returns {boolean} whether it may end other than by a jump, a `return` or a `throw`
 */
const completes = ({ op, items = [], name = "" }) => {
	switch (op) {
		case "return":
		case "throw":
		case "break":
			return false;
		case "seq":
			return items.every(completes);
		case "if":
			return items.length < 3 || completes(items[1]) || completes(items[2]);
		case "try":
			return items.some(completes);
		case "block": {
			let isLeft = completes(items[0]);
			visit(items[0], (inner) => {
				if (inner.op === "break" && inner.name === name) isLeft = true;
			});
			return isLeft;
		}
		case "loop":
			return completes(items[0]);
	}
	return true;
};

/**
 * Finds the parameters worth a look as a function starts: strings and integers
 * its loops ask again and again what they are.
 * @param {LoweredFunction} lowered a function
 * @param {number} count how many parameters it is called with
 * @returns {(GivenKind | undefined)[]} what it looks for, `undefined` for one left as it is
 */
const findGiven = ({ code, isResumable, given = [] }, count) => {
	const said = given.slice(0, count);
	if (isResumable || !said.some(Boolean)) return [];
	// The parameter each local is given first.
	/** @type {Map<number, number>} */
	const parameterOf = new Map();
	const isAsked = said.map(() => false);
	const isPlace = said.map(() => false);
	/**
	 * @param {Code} item an operation
	 * @returns {number} the parameter it most likely gives, `-1` for none
	 */
	const from = ({ op, index = 0, items = [], isValue }) => {
		if (op === "argument") return index;
		if (op === "local") {
			const parameter = parameterOf.get(index);
			return parameter === undefined ? -1 : parameter;
		}
		return op === "numeric" || (op === "seq" && isValue)
			? from(items[items.length - 1])
			: -1;
	};
	/**
	 * @param {Code} inner an operation
	 * @param {boolean} isInLoop whether a loop repeats it
	 * @returns {void}
	 */
	const walk = (inner, isInLoop) => {
		const { op, index = 0, items = [], name = "" } = inner;
		if (op === "setLocal") {
			const parameter = from(items[0]);
			if (parameter !== -1 && !parameterOf.has(index)) {
				parameterOf.set(index, parameter);
			}
		} else if (isInLoop) {
			const isIndexed = op === "getIndex" || op === "setIndex";
			const isRead = isCodeAt(inner);
			const asked = isRead
				? items.slice(1)
				: isIndexed
					? [items[1]]
					: op === "unary" || op === "binary"
						? items
						: op === "getMember" && items[1].name === "length"
							? [items[0]]
							: [];
			for (const item of asked) isAsked[from(item)] = true;
			if (isIndexed || isRead) isPlace[from(items[isRead ? 2 : 1])] = true;
			if (BITWISE.has(name)) {
				for (const item of items) isPlace[from(item)] = true;
			}
		}
		for (const item of items) walk(item, isInLoop || op === "loop");
	};
	walk(code, false);
	return said.map((kind, i) =>
		!isAsked[i]
			? undefined
			: kind === "number"
				? isPlace[i]
					? "int"
					: undefined
				: kind
	);
};

/**
 * Finds the locals read after something that may collect, walking a function
 * from its end. A set of locals is a bit for each one.
 */
class Liveness {
	/**
	 * @param {(code: Code) => number} collects when an operation may collect, beside those it runs
	 */
	constructor(collects) {
		/** @type {(code: Code) => number} */
		this.collects = collects;
		// The locals read after each operation that collects rarely.
		/** @type {Map<Code, bigint>} */
		this.rare = new Map();
		/** @type {Map<string, bigint>} */
		this.labels = new Map();
		// What the handler of the `try` around reads.
		/** @type {bigint} */
		this.thrown = BigInt(0);
		/** @type {bigint} */
		this.kept = BigInt(0);
	}

	/**
	 * @param {Code} code a function's code
	 * @returns {bigint} the locals live across a collection
	 */
	run(code) {
		this.walk(code, BigInt(0));
		return this.kept;
	}

	/**
	 * @param {Code} code an operation
	 * @param {bigint} live the locals read after it
	 * @returns {void}
	 */
	keep(code, live) {
		const when = this.collects(code);
		if (when === OFTEN) {
			this.kept |= live;
		} else if (when === RARELY) {
			this.rare.set(code, (this.rare.get(code) || BigInt(0)) | live);
		}
	}

	/**
	 * @param {Code} code an operation
	 * @param {bigint} after the locals read after it
	 * @returns {bigint} those read from its start on
	 */
	walk(code, after) {
		return this.walkOperation(code, after) | this.thrown;
	}

	/**
	 * @param {Code} code an operation
	 * @param {bigint} after the locals read after it
	 * @returns {bigint} those read from its start on
	 */
	walkOperation(code, after) {
		const { op, items = [], index = 0, name = "", from: scope = -1 } = code;
		const from = code.of === undefined ? scope : code.of;
		const own =
			op === "local" || op === "setLocal" || op === "newScope" || op === "try"
				? BigInt(1) << BigInt(index)
				: BigInt(0);
		const cell = from >= 0 ? BigInt(1) << BigInt(from) : BigInt(0);
		switch (op) {
			case "local":
				return after | own;
			case "scope":
			case "scoped":
				return after | cell;
			case "setLocal":
				return this.walk(items[0], after & ~own);
			case "setScoped":
				return this.walk(items[0], after | cell);
			case "seq": {
				let live = after;
				for (let i = items.length - 1; i >= 0; i--) {
					live = this.walk(items[i], live);
				}
				return live;
			}
			case "if": {
				const then = this.walk(items[1], after);
				const otherwise = items.length > 2 ? this.walk(items[2], after) : after;
				return this.walk(items[0], then | otherwise);
			}
			case "logical":
				return this.walk(items[0], after | this.walk(items[1], after));
			case "static":
				return after | this.walk(items[0], after);
			case "block":
				this.labels.set(name, after);
				return this.walk(items[0], after);
			case "loop": {
				let live = BigInt(0);
				for (;;) {
					this.labels.set(name, live);
					const next = this.walk(items[0], after) | live;
					if (next === live) break;
					live = next;
				}
				// It may collect each time round.
				this.keep(code, live);
				return live;
			}
			case "break":
				return /** @type {bigint} */ (this.labels.get(name));
			case "try": {
				const handler = this.walk(items[1], after) & ~own;
				const { thrown } = this;
				this.thrown = handler;
				const live = this.walk(items[0], after);
				this.thrown = thrown;
				return live;
			}
			case "return":
				return this.walk(items[0], BigInt(0));
			case "throw":
				return this.walk(items[0], this.thrown);
		}
		let live = after;
		if (op === "newScope") live &= ~own;
		this.keep(code, live | this.thrown);
		// A local among the operands is read once they all have run.
		for (const item of items) {
			if (item.op === "local") {
				live |= BigInt(1) << BigInt(/** @type {number} */ (item.index));
			}
		}
		for (let i = items.length - 1; i >= 0; i--) {
			live = this.walk(items[i], live);
		}
		return live;
	}
}

/**
 * Writes one function.
 */
class FunctionEmitter {
	/**
	 * @param {ProgramEmitter} program the program it is part of
	 * @param {LoweredFunction} lowered the function
	 * @param {{ isFrameless?: boolean, shape?: DirectShape, given?: (GivenKind | undefined)[], isOther?: boolean }=} options whether it is known to keep nothing in a frame, how it is called by its name when that is what is written, what its parameters are seen to be first, and whether it is what runs when they are not
	 */
	constructor(
		program,
		lowered,
		{ isFrameless = false, shape, given = [], isOther = false } = {}
	) {
		/** @type {ProgramEmitter} */
		this.program = program;
		/** @type {DirectShape | undefined} */
		this.shape = shape;
		/** @type {number} */
		this.parameters =
			shape === undefined
				? PARAMETERS
				: DIRECT_PARAMETERS + shape.parameters.length;
		/** @type {(GivenKind | undefined)[]} */
		this.given = given;
		/** @type {boolean} */
		this.isOther = isOther;
		// The locals with the parameters that are integers.
		/** @type {number[]} */
		this.words = [];
		// What each local always is.
		/** @type {Sure[]} */
		this.sure = [];
		/** @type {boolean} */
		this.isFrameless = isFrameless;
		// Whether something but a value kept needs the frame.
		/** @type {boolean} */
		this.needsFrame = lowered.isResumable;
		/** @type {LoweredFunction} */
		this.lowered = lowered;
		/** @type {BinaryenModule} */
		this.module = program.module;
		/** @type {Binaryen} */
		this.binaryen = program.binaryen;
		/** @type {Type[]} */
		this.types = [];
		// What each local of the lowered function holds.
		/** @type {("value" | "bits" | "number" | "long" | "scope")[]} */
		this.kinds = [];
		// What each one that is always an integer can be.
		/** @type {(Range | undefined)[]} */
		this.ranges = [];
		/** @type {Map<Code, Range | undefined>} */
		this.known = new Map();
		// Each one's place in the frame, `-1` for none.
		/** @type {number[]} */
		this.homes = [];
		/** @type {number} */
		this.slots = 0;
		// Free places of the frame, below `slots`.
		/** @type {number} */
		this.depth = 0;
		// The lowered local and what it holds, where the frame keeps it.
		/** @type {{ local: number, slot: number, kind: Kind }[]} */
		this.kept = [];
		/** @type {number} */
		this.frame = this.addLocal(program.binaryen.i32);
		// Where the frame ends.
		/** @type {number} */
		this.top = this.addLocal(program.binaryen.i32);
		/** @type {number} */
		this.firstLocal = 0;
		/** @type {number} */
		this.resuming = lowered.isResumable
			? this.addLocal(program.binaryen.i32)
			: -1;
		/** @type {number} */
		this.state = lowered.isResumable ? this.addLocal(program.binaryen.i32) : -1;
		// The stops each operation holds, as the first one's number and the one past the last.
		/** @type {Map<Code, [number, number]>} */
		this.stops = new Map();
		/** @type {number} */
		this.stopCount = 0;
		/** @type {WeakMap<Code, number>} */
		this.collecting = new WeakMap();
		// The locals read after each operation that collects rarely.
		/** @type {Map<Code, bigint>} */
		this.rare = new Map();
		// The locals of WebAssembly holding operands that wait for the others.
		/** @type {{ local: number, kind: Kind }[]} */
		this.pending = [];
		// Whether each local may hold a cell that has no place in the frame.
		/** @type {boolean[]} */
		this.isLoose = [];
		// Whether what is written next is best given as an `f64`.
		/** @type {boolean} */
		this.wantsBits = false;
		// Whether what is written now calls the runtime for all it does, as what
		// makes an error does too, and whether the function starts so.
		/** @type {boolean} */
		this.isCold = isOther || program.isCold(lowered);
		/** @type {boolean} */
		this.startsCold = this.isCold;
		// The typed arrays and strings remembered in the loop being written, by
		// what gives them, and those of each loop that remembers any.
		/** @type {Map<string, Remembered>} */
		this.remembered = new Map();
		/** @type {Map<Code, Map<string, Remembered>>} */
		this.remembering = new Map();
		/** @type {Map<string, number>} */
		this.shared = new Map();
		// What the one thing a local is given is, `null` for more than one.
		/** @type {(Code | null)[]} */
		this.origins = [];
		// The operation being written, and the calls written, each with the one it is of.
		/** @type {Code | null} */
		this.writing = null;
		/** @type {{ call: ExpressionRef, code: Code }[]} */
		this.marks = [];
		// The operations of branches Binaryen may make one of, which then stand
		// in two places: better in none.
		/** @type {Set<Code>} */
		this.unsure = new Set();
	}

	/**
	 * Notes that a call is of the operation being written.
	 * @param {ExpressionRef} call a call, or what throws
	 * @returns {ExpressionRef} it
	 */
	mark(call) {
		const { program, writing, unsure } = this;
		if (program.siteFile !== -1 && writing !== null) {
			this.marks.push({
				call,
				code: unsure.has(writing) ? { ...writing, at: -1 } : writing
			});
		}
		return call;
	}

	/**
	 * @param {number} added the function as Binaryen has it, whose calls are given their sites
	 * @returns {void}
	 */
	writeSites(added) {
		const { program, lowered, module } = this;
		for (const [i, { call, code }] of this.marks.entries()) {
			// The column only tells one call from another that follows it at once.
			module.setDebugLocation(
				added,
				call,
				program.siteFile,
				program.siteOf(lowered, code) + FIRST_LINE,
				i % MOST_COLUMNS
			);
		}
	}

	/**
	 * @param {boolean} isCold whether some code is
	 * @param {() => Emitted} write writes it
	 * @returns {Emitted} it
	 */
	writeAs(isCold, write) {
		const before = this.isCold;
		this.isCold = isCold;
		const emitted = write();
		this.isCold = before;
		return emitted;
	}

	/**
	 * @param {Type} type a type
	 * @returns {number} a new local of WebAssembly
	 */
	addLocal(type) {
		this.types.push(type);
		return this.parameters + this.types.length - 1;
	}

	// Constants and conversions

	/**
	 * @param {number} value an integer
	 * @returns {ExpressionRef} the constant
	 */
	int(value) {
		return this.module.i32.const(value);
	}

	/**
	 * @param {number} index a local of WebAssembly
	 * @param {Kind=} kind what it holds
	 * @returns {ExpressionRef} its value
	 */
	get(index, kind = "value") {
		return this.module.local.get(index, this.typeOf(kind));
	}

	/**
	 * @param {Kind} kind what an expression gives
	 * @returns {Type} its type
	 */
	typeOf(kind) {
		const { binaryen } = this;
		if (kind === "value" || kind === "long") return binaryen.i64;
		if (kind === "number" || kind === "bits") return binaryen.f64;
		return kind === "none" ? binaryen.none : binaryen.i32;
	}

	/**
	 * @param {ExpressionRef} value a value
	 * @param {bigint} tag a tag, in place
	 * @returns {ExpressionRef} whether it has it
	 */
	hasTag(value, tag) {
		const { module } = this;
		return module.i64.eq(
			module.i64.shr_u(value, this.program.word(BigInt(48))),
			this.program.word(tag >> BigInt(48))
		);
	}

	/**
	 * @param {ExpressionRef} value a value
	 * @returns {ExpressionRef} whether it is a number
	 */
	isNumber(value) {
		const { module } = this;
		return module.i64.ge_u(
			module.i64.sub(value, this.program.word(INTERNAL)),
			this.program.word(tagged(7))
		);
	}

	/**
	 * @param {Emitted} emitted an expression
	 * @param {Kind} to what is wanted of it
	 * @returns {ExpressionRef} it converted
	 */
	convert({ expression, kind }, to) {
		const { module } = this;
		if (kind === to) return expression;
		if (to === "none") return module.drop(expression);
		if (to === "bits") {
			return kind === "value"
				? this.toBits(expression)
				: this.convert({ expression, kind }, "number");
		}
		if (to === "value") {
			if (kind === "number" || kind === "bits") {
				return module.i64.reinterpret(expression);
			}
			if (kind === "bool") {
				return module.i64.or(
					module.i64.extend_u(expression),
					this.program.word(BOOLEAN)
				);
			}
			if (kind === "scope") {
				return module.i64.or(
					module.i64.extend_u(expression),
					this.program.word(INTERNAL)
				);
			}
			if (kind === "int") {
				return module.i64.reinterpret(module.f64.convert_s.i32(expression));
			}
			if (kind === "long") {
				return module.i64.reinterpret(module.f64.convert_s.i64(expression));
			}
			return module.block(
				null,
				[expression, this.program.word(UNDEFINED)],
				this.binaryen.i64
			);
		}
		if (to === "scope") return module.i32.wrap(expression);
		if (to === "long" && kind === "int") {
			return module.i64.extend_s(expression);
		}
		if (to === "int" && kind === "long") return module.i32.wrap(expression);
		if (to === "number" && kind === "bits") return expression;
		const value = this.convert({ expression, kind }, "value");
		if (to === "number") return this.toBits(value);
		if (to === "long") {
			return module.i64.trunc_s_sat.f64(module.f64.reinterpret(value));
		}
		if (to === "bool") {
			return module.i64.eq(value, this.program.word(BOOLEAN + BigInt(1)));
		}
		return module.i32.trunc_s_sat.f64(module.f64.reinterpret(value));
	}

	/**
	 * A value as an `f64`, read as one in each case that gives it: moving it
	 * from one register to another costs as much as an addition.
	 * @param {ExpressionRef} value an expression that gives a value, used up
	 * @returns {ExpressionRef} the same value as an `f64`
	 */
	toBits(value) {
		const { module, binaryen } = this;
		const { f64 } = module;
		const info = binaryen.getExpressionInfo(value);
		if (info.id === binaryen.IfId) {
			const { condition, ifTrue, ifFalse } =
				/** @type {import("binaryen").default.IfInfo} */ (info);
			return module.if(condition, this.toBits(ifTrue), this.toBits(ifFalse));
		}
		if (info.id === binaryen.BlockId) {
			const { name, children } =
				/** @type {import("binaryen").default.BlockInfo} */ (info);
			const last = children[children.length - 1];
			return name
				? f64.reinterpret(value)
				: module.block(
						null,
						[...children.slice(0, -1), this.toBits(last)],
						binaryen.f64
					);
		}
		if (info.id === binaryen.LoadId) {
			const { offset, align, ptr } =
				/** @type {import("binaryen").default.LoadInfo} */ (info);
			return f64.load(offset, align, ptr);
		}
		if (info.id === binaryen.UnaryId) {
			const unary = /** @type {import("binaryen").default.UnaryInfo} */ (info);
			if (unary.op === binaryen.ReinterpretFloat64) return unary.value;
		}
		return f64.reinterpret(value);
	}

	/**
	 * @param {string} name a function of the runtime
	 * @param {ExpressionRef[]} args its arguments
	 * @returns {Emitted} the call
	 */
	call(name, args) {
		const signature = this.program.runtime.signatures.get(name);
		if (signature === undefined) {
			throw new Error(`the runtime has no \`${name}\``);
		}
		const called = this.program.runtime.nameOf(name);
		const expression = this.module.call(
			called,
			args,
			this.typeOf(signature.returns)
		);
		if (signature.throws) {
			this.mark(expression);
			this.program.throwing.add(called);
		}
		if (NEVER_RETURNS.has(name) && signature.returns === "none") {
			// So told, the engine puts it past the rest, whose registers it leaves.
			return {
				expression: this.module.block(
					null,
					[expression, this.module.unreachable()],
					this.binaryen.none
				),
				kind: "none"
			};
		}
		return { expression, kind: signature.returns };
	}

	// Analysis

	/**
	 * @param {Code} code an operation
	 * @returns {number} when running it, or what it runs, may run the collector
	 */
	collects(code) {
		const known = this.collecting.get(code);
		if (known !== undefined) return known;
		const when = Math.max(
			this.collectsItself(code),
			...(code.items || []).map((item) => this.collects(item))
		);
		this.collecting.set(code, when);
		return when;
	}

	/**
	 * @param {Code} code an operation
	 * @returns {number} when it may run the collector, what it runs left out
	 */
	collectsItself({ op, items = [], name = "", isRare = false }) {
		// Where all goes through the runtime, no case of it is rare.
		const rarely = this.startsCold ? OFTEN : RARELY;
		switch (op) {
			case "call":
				return isRare ? rarely : OFTEN;
			case "readGetter":
			case "construct":
			case "library":
			case "yield":
				return OFTEN;
			case "getMember":
				return this.isTextLength(op, items) ? NEVER : rarely;
			case "loop":
			case "global":
			case "getIndex":
			case "setMember":
			case "setIndex":
				return rarely;
			case "numeric":
			case "unary":
			case "binary":
				return name === "===" ||
					name === "!==" ||
					items.every((item) => isNumeric(this.kindOf(item)))
					? NEVER
					: name === "in" || name === "instanceof"
						? OFTEN
						: rarely;
			case "run":
			case "intrinsicCall": {
				if (name === "keyFor") return rarely;
				const signature = this.program.runtime.signatures.get(name);
				return name === "call" ||
					name === "construct" ||
					(signature !== undefined && signature.collects)
					? OFTEN
					: NEVER;
			}
		}
		return NEVER;
	}

	/**
	 * A call of the runtime with values kept until it is done, by a function that
	 * does both: such calls are many and seldom run, so they are to take little
	 * room between what does run.
	 * @param {ExpressionRef} expression the call
	 * @param {Kind} kind what it gives
	 * @param {ExpressionRef[]} values what is kept
	 * @returns {ExpressionRef | null} it, `null` for more than one call or too many values
	 */
	keeping(expression, kind, values) {
		const { binaryen, program } = this;
		if (values.length > MOST_KEPT) return null;
		if (binaryen.getExpressionId(expression) !== binaryen.CallId) return null;
		const { target, operands } =
			/** @type {import("binaryen").default.CallInfo} */ (
				binaryen.getExpressionInfo(expression)
			);
		const types = operands.map((operand) =>
			binaryen.getExpressionType(operand)
		);
		if (types.includes(binaryen.unreachable)) return null;
		// Its place in the source is that of the one written instead.
		this.marks = this.marks.filter(({ call }) => call !== expression);
		return this.callOf(
			program.keeper(target, types, this.typeOf(kind), values.length),
			[...operands, ...values],
			this.typeOf(kind)
		);
	}

	/**
	 * What an operation does in the rare case that may run the collector, with
	 * all that lives past it kept until it is done.
	 * @param {Code} code the operation
	 * @param {Emitted} emitted what it does then
	 * @returns {ExpressionRef} that, giving the same
	 */
	rarely(code, { expression, kind }) {
		const { module, binaryen } = this;
		const forget = this.forget();
		const live = this.rare.get(code) || BigInt(0);
		const values = this.pending.map(({ local, kind: held }) =>
			this.convert({ expression: this.get(local, held), kind: held }, "value")
		);
		for (const [i, isLoose] of this.isLoose.entries()) {
			if (isLoose && (live & (BigInt(1) << BigInt(i))) !== BigInt(0)) {
				values.push(
					this.convert(
						{
							expression: this.get(this.localOf(i), this.kinds[i]),
							kind: this.kinds[i]
						},
						"value"
					)
				);
			}
		}
		if (values.length === 0) {
			return this.forgetting({ expression, kind }).expression;
		}
		const kept = this.keeping(expression, kind, values);
		if (kept !== null) {
			return this.forgetting({ expression: kept, kind }).expression;
		}
		const top = this.addLocal(binaryen.i32);
		/** @type {ExpressionRef[]} */
		const steps = [];
		for (let i = 0; i < values.length;) {
			const [count, name] = /** @type {[number, string]} */ (
				KEEPERS.find(([most]) => most >= values.length - i) || KEEPERS[2]
			);
			const held = this.call(
				name,
				Array.from({ length: count }, (_, k) =>
					i + k < values.length ? values[i + k] : this.program.word(BigInt(0))
				)
			).expression;
			steps.push(i === 0 ? module.local.set(top, held) : module.drop(held));
			i += count;
		}
		const leave = module.i32.store(
			0,
			4,
			this.int(STACK_TOP),
			module.local.get(top, binaryen.i32)
		);
		if (kind === "none") {
			return module.block(null, [...steps, expression, leave, ...forget]);
		}
		const result = this.addLocal(this.typeOf(kind));
		return module.block(
			null,
			[
				...steps,
				module.local.set(result, expression),
				leave,
				...forget,
				this.get(result, kind)
			],
			this.typeOf(kind)
		);
	}

	/**
	 * @returns {ExpressionRef[]} what forgets each place remembered
	 */
	forget() {
		const { module } = this;
		return Array.from(this.remembered.values(), ({ count }) =>
			module.local.set(count, this.int(0))
		);
	}

	/**
	 * @param {Emitted} emitted what may run anything
	 * @returns {Emitted} it, forgetting each place remembered
	 */
	forgetting({ expression, kind }) {
		const forget = this.forget();
		if (forget.length === 0) return { expression, kind };
		const { module } = this;
		if (kind === "none") {
			return { expression: module.block(null, [expression, ...forget]), kind };
		}
		const result = this.addLocal(this.typeOf(kind));
		return {
			expression: module.block(
				null,
				[
					module.local.set(result, expression),
					...forget,
					this.get(result, kind)
				],
				this.typeOf(kind)
			),
			kind
		};
	}

	/**
	 * Finds the short loops that call nothing, but where a type is wrong, and the typed
	 * arrays and strings each reads: where those are is found once.
	 * @returns {void}
	 */
	findRemembered() {
		const { code, locals, isResumable, isTyped } = this.lowered;
		if (isResumable || isTyped !== true) return;
		/** @type {(Code | null | undefined)[]} */
		const origins = Array.from({ length: locals }, () => undefined);
		visit(code, ({ op, index = 0, items = [] }) => {
			if (op === "setLocal") {
				origins[index] = origins[index] === undefined ? items[0] : null;
			}
		});
		this.origins = origins.map((origin) =>
			origin === undefined ? null : origin
		);
		const find = (/** @type {Code} */ inner) => {
			if (!isShortLoop(inner) || this.callsWithin(inner)) {
				for (const item of inner.items || []) find(item);
				return;
			}
			/** @type {Map<string, Remembered>} */
			const known = new Map();
			visit(inner, (read) => {
				const { op, items = [], type = "" } = read;
				const isView =
					(op === "getIndex" || op === "setIndex") && ELEMENT_LAYOUTS.has(type);
				if (!isView && !isCodeAt(read)) return;
				const key = this.sourceOf(items[isView ? 0 : 1]);
				if (key === "" || known.has(key) || known.size === MOST_REMEMBERED) {
					return;
				}
				known.set(key, {
					value: this.addLocal(this.binaryen.i64),
					start: this.addLocal(this.binaryen.i32),
					count: this.addLocal(this.binaryen.i32)
				});
			});
			if (known.size > 0) this.remembering.set(inner, known);
		};
		find(code);
	}

	/**
	 * @param {Code} code a loop
	 * @returns {boolean} whether it calls what may run anything, other than in a rare case
	 */
	callsWithin(code) {
		let calls = false;
		visit(code, (inner) => {
			// The one call of these is read in place.
			if (!isCodeAt(inner) && this.collectsItself(inner) === OFTEN) {
				calls = true;
			}
		});
		return calls;
	}

	/**
	 * @param {Code} code what gives a value
	 * @param {number=} depth how many reads were followed so far
	 * @returns {string} a name it likely gives the same value by each time, `""` for none
	 */
	sourceOf(code, depth = 0) {
		const { op, items = [], index = 0, from, hops, slot } = code;
		switch (op) {
			case "local": {
				const origin = this.origins[index] || null;
				const key =
					origin === null || depth > 3 ? "" : this.sourceOf(origin, depth + 1);
				return key === "" ? `local ${index}` : key;
			}
			case "receiver":
			case "argument":
			case "shared":
				return `${op} ${index}`;
			case "scoped":
				return `scoped ${code.of} ${from} ${hops} ${slot}`;
			case "run":
				return code.name === "checkReady" ? this.sourceOf(items[0], depth) : "";
			case "getMember": {
				const key = depth > 3 ? "" : this.sourceOf(items[0], depth + 1);
				return key === "" ? "" : `${key}.${items[1].name}`;
			}
		}
		return "";
	}

	/**
	 * What an operation gives, without writing it.
	 * @param {Code} code the operation
	 * @returns {Kind} its kind
	 */
	kindOf(code) {
		const { op, items = [], name = "" } = code;
		switch (op) {
			case "number":
				return "number";
			case "int":
			case "sharedAddress":
				return "int";
			case "boolean":
			case "truth":
			case "not":
			case "same":
			case "equals":
			case "less":
			case "isFunction":
				return "bool";
			case "local":
				return this.kinds[/** @type {number} */ (code.index)];
			case "scope":
			case "noScope":
				return "scope";
			case "mode":
				return "number";
			case "seq":
				return code.isValue ? this.kindOf(items[items.length - 1]) : "none";
			case "if": {
				if (!code.isValue) return "none";
				const then = this.kindOf(items[1]);
				const other = this.kindOf(items[2]);
				return then === other && (then === "number" || then === "bool")
					? then
					: isNumeric(then) && isNumeric(other)
						? this.rangeOf(code) === undefined
							? "number"
							: "long"
						: "value";
			}
			case "argument":
				return this.shape === undefined
					? "value"
					: this.given[/** @type {number} */ (code.index)] === "int"
						? "int"
						: this.shape.parameters[/** @type {number} */ (code.index)];
			case "getMember":
				return this.isTextLength(op, items) ? "int" : "value";
			case "call": {
				const direct = code.target && this.program.direct.get(code.target);
				return direct ? direct.returns : "value";
			}
			case "numeric":
				return isNumeric(this.kindOf(items[0]))
					? this.kindOf(items[0])
					: "value";
			case "unary":
				if (isNumeric(this.kindOf(items[0]))) {
					return name === "~"
						? "int"
						: this.rangeOf(code) === undefined
							? "number"
							: "long";
				}
				return name === "+" ? "number" : "value";
			case "binary": {
				if (COMPARISONS.has(name) || /^[=!]=|^in/.test(name)) return "bool";
				if (items.some((item) => !isNumeric(this.kindOf(item)))) {
					return "value";
				}
				return BITWISE.has(name) && name !== ">>>"
					? "int"
					: this.rangeOf(code) === undefined
						? "number"
						: "long";
			}
			case "run": {
				const signature = this.program.runtime.signatures.get(name);
				return signature === undefined ? "value" : signature.returns;
			}
			case "drop":
			case "hold":
			case "setLocal":
			case "setScoped":
			case "setShared":
			case "newScope":
			case "block":
			case "loop":
			case "break":
			case "try":
			case "return":
			case "throw":
			case "setMember":
			case "setIndex":
			case "defineMember":
				return "none";
		}
		return "value";
	}

	/**
	 * @param {Code} code an operation
	 * @returns {Range | undefined} what it can give, when that is always an integer and never `-0`
	 */
	rangeOf(code) {
		if (this.known.has(code)) return this.known.get(code);
		const range = this.findRange(code);
		this.known.set(code, range);
		return range;
	}

	/**
	 * @param {Code} code an operation
	 * @returns {Range | undefined} what `rangeOf` says, computed
	 */
	findRange(code) {
		const { op, items = [], name = "", index = 0 } = code;
		switch (op) {
			case "number":
				return Number.isSafeInteger(index) && !Object.is(index, -0)
					? [index, index]
					: undefined;
			case "int":
				return INT_RANGE;
			case "argument":
				return this.given[index] === "int" ? INT_RANGE : undefined;
			case "getMember":
				return this.isTextLength(op, items) ? LENGTH_RANGE : undefined;
			case "local":
				return this.ranges[index];
			case "numeric":
				return this.rangeOf(items[0]);
			case "seq":
				return code.isValue ? this.rangeOf(items[items.length - 1]) : undefined;
			case "run":
				return this.kindOf(code) === "int" ? INT_RANGE : undefined;
			case "if": {
				if (!code.isValue) return undefined;
				const then = this.rangeOf(items[1]);
				const otherwise = this.rangeOf(items[2]);
				return then && otherwise && hull(then, otherwise);
			}
			case "unary": {
				if (!isNumeric(this.kindOf(items[0]))) return undefined;
				if (name === "~") return INT_RANGE;
				const range = this.rangeOf(items[0]);
				if (range === undefined || name === "+") return range;
				if (name === "-") {
					return range[0] > 0 || range[1] < 0
						? [-range[1], -range[0]]
						: undefined;
				}
				return combine(name === "++" ? "+" : "-", range, [1, 1]);
			}
			case "binary": {
				if (items.some((item) => !isNumeric(this.kindOf(item)))) {
					return undefined;
				}
				const [left, right] = items.map((item) => this.rangeOf(item));
				if (name === "&") {
					const masks = [left, right].filter(
						(range) =>
							range !== undefined && range[0] >= 0 && range[1] <= INT_RANGE[1]
					);
					return masks.length === 0
						? INT_RANGE
						: [
								0,
								Math.min(
									...masks.map((range) => /** @type {Range} */ (range)[1])
								)
							];
				}
				if (name === ">>>") {
					return right !== undefined && right[0] === right[1]
						? [0, 4294967295 >>> right[0]]
						: [0, 4294967295];
				}
				if (BITWISE.has(name)) return INT_RANGE;
				return left && right && combine(name, left, right);
			}
		}
		return undefined;
	}

	/**
	 * @param {Code} code an operation
	 * @returns {Sure} what it always gives, `"unknown"` while that depends on a local not looked at yet
	 */
	sureOf({ op, items = [], index = 0, isValue, isObject, name = "" }) {
		if (isObject === true) return "object";
		switch (op) {
			case "string":
				return "string";
			case "array":
			case "construct":
			case "function":
			case "object":
				return "object";
			case "argument":
				return this.given[index] === "string" ? "string" : undefined;
			case "local":
				return this.sure[index];
			case "seq":
				return isValue === true
					? this.sureOf(items[items.length - 1])
					: undefined;
			case "if":
				return isValue === true
					? this.sureOfBoth(items[1], items[2])
					: undefined;
			case "logical":
				return this.sureOfBoth(items[0], items[1]);
			case "binary": {
				if (name !== "+") return undefined;
				const kinds = items.map((item) => this.sureOf(item));
				return kinds.includes("string")
					? "string"
					: kinds.includes("unknown")
						? "unknown"
						: undefined;
			}
			case "run":
				return name === "checkReady" ? this.sureOf(items[0]) : undefined;
		}
		return undefined;
	}

	/**
	 * @param {Code} one an operation
	 * @param {Code} other another
	 * @returns {Sure} what each always gives
	 */
	sureOfBoth(one, other) {
		const first = this.sureOf(one);
		const second = this.sureOf(other);
		return first === "unknown" || first === second
			? second
			: second === "unknown"
				? first
				: undefined;
	}

	/**
	 * Finds what each local always is, from what it is given.
	 * @param {Code[][]} given that
	 * @param {("value" | "bits" | "number" | "long" | "scope")[]} kinds what each one holds, `number` for one that is only ever given a value
	 * @returns {void}
	 */
	inferSure(given, kinds) {
		const { isResumable } = this.lowered;
		const { sure } = this;
		for (const [i, codes] of given.entries()) {
			sure[i] =
				!isResumable && codes.length > 0 && kinds[i] === "number"
					? "unknown"
					: undefined;
		}
		for (let isDone = false; !isDone;) {
			isDone = true;
			for (const [i, codes] of given.entries()) {
				for (const code of codes) {
					const old = sure[i];
					if (old === undefined) break;
					const next = this.sureOf(code);
					if (next === "unknown" || next === old) continue;
					sure[i] = old === "unknown" ? next : undefined;
					isDone = false;
				}
			}
		}
		for (const [i, kind] of sure.entries()) {
			if (kind === "unknown") sure[i] = undefined;
		}
	}

	/**
	 * @param {Code} code an operation
	 * @returns {boolean} whether what it gives is always a string
	 */
	isText(code) {
		return this.sureOf(code) === "string";
	}

	/**
	 * @param {Code} code an operation
	 * @returns {boolean} whether what it gives is always an object
	 */
	isObject(code) {
		return this.sureOf(code) === "object";
	}

	/**
	 * @param {string} op an operation
	 * @param {Code[]} items what it runs
	 * @returns {boolean} whether it reads the length of what is always a string
	 */
	isTextLength(op, items) {
		return (
			op === "getMember" && items[1].name === "length" && this.isText(items[0])
		);
	}

	/**
	 * Finds what each local holds: a number when all it is given are numbers.
	 * @returns {void}
	 */
	inferKinds() {
		/** @type {Code[][]} */
		const given = Array.from({ length: this.lowered.locals }, () => []);
		/** @type {("value" | "bits" | "number" | "long" | "scope")[]} */
		const kinds = given.map(() => "number");
		// The locals holding what a `try` caught.
		/** @type {Set<number>} */
		const isThrown = new Set();
		visit(this.lowered.code, ({ op, index = 0, items = [] }) => {
			if (op === "setLocal") {
				given[index].push(items[0]);
			} else if (op === "newScope") {
				kinds[index] = "scope";
			} else if (op === "try") {
				kinds[index] = "value";
				isThrown.add(index);
			}
		});
		this.kinds = kinds;
		this.ranges = kinds.map(() => undefined);
		this.inferSure(given, kinds);
		for (let isDone = false; !isDone;) {
			isDone = true;
			this.known.clear();
			for (const [i, kind] of kinds.entries()) {
				if (kind !== "number") continue;
				if (
					given[i].length === 0 ||
					given[i].some((code) => !isNumeric(this.kindOf(code)))
				) {
					kinds[i] = "value";
					isDone = false;
				}
			}
		}
		for (const [i, codes] of given.entries()) {
			if (
				kinds[i] === "value" &&
				this.sure[i] === undefined &&
				codes.some((code) => isArithmetic(code) || givesNumber(code)) &&
				!isThrown.has(i)
			) {
				kinds[i] = "bits";
			}
		}
		this.inferRanges(given);
		this.known.clear();
	}

	/**
	 * Finds the numbers that are always integers: what each one can be grows
	 * from nothing, to the farthest at once when it does not stay.
	 * @param {Code[][]} given what each local is given
	 * @returns {void}
	 */
	inferRanges(given) {
		const { kinds, ranges } = this;
		const isOut = kinds.map((kind) => kind !== "number");
		for (let round = 0, isDone = false; !isDone; round++) {
			isDone = true;
			this.known.clear();
			for (const [i, codes] of given.entries()) {
				if (isOut[i]) continue;
				let range = ranges[i];
				for (const code of codes) {
					const next = this.rangeOf(code);
					if (next !== undefined) {
						range = range === undefined ? next : hull(range, next);
					} else if (this.isSettled(code, isOut)) {
						isOut[i] = true;
					}
				}
				const old = ranges[i];
				if (!isOut[i] && range !== undefined) {
					if (
						range[0] < -FARTHEST - LONGEST_STEP ||
						range[1] > FARTHEST + LONGEST_STEP
					) {
						isOut[i] = true;
					} else if (old !== undefined && round > 2) {
						range = [-farthest(-old[0], -range[0]), farthest(old[1], range[1])];
					}
				}
				if (isOut[i]) {
					// What was found from it is found again.
					ranges.fill(undefined);
					round = -1;
					isDone = false;
					break;
				}
				if (
					range !== undefined &&
					(old === undefined || range[0] !== old[0] || range[1] !== old[1])
				) {
					ranges[i] = range;
					isDone = false;
					this.known.clear();
				}
			}
		}
		for (const [i, range] of ranges.entries()) {
			if (range !== undefined) kinds[i] = "long";
		}
	}

	/**
	 * @param {Code} code an operation without a range so far
	 * @param {boolean[]} isOut the locals that are no integers
	 * @returns {boolean} whether it has none because of more than a local whose own is not known yet
	 */
	isSettled(code, isOut) {
		const { op, items = [], index = 0 } = code;
		if (op === "local") return isOut[index];
		const parts =
			op === "seq"
				? items.slice(-1)
				: op === "if"
					? items.slice(1)
					: op === "numeric" || op === "unary" || op === "binary"
						? items
						: [];
		const unknown = parts.filter((item) => this.rangeOf(item) === undefined);
		return (
			unknown.length === 0 ||
			unknown.some((item) => this.isSettled(item, isOut))
		);
	}

	/**
	 * Finds which locals the frame must keep: those holding a cell that are read
	 * after something that may collect. An argument is kept by the caller.
	 * @returns {boolean[]} whether each one is among them
	 */
	findKept() {
		const { code, locals, isResumable } = this.lowered;
		if (isResumable) return Array.from({ length: locals }, () => true);
		/** @type {boolean[]} */
		const holdsCell = Array.from({ length: locals }, () => false);
		const visit = (/** @type {Code} */ item) => {
			const index = /** @type {number} */ (item.index);
			if (item.op === "newScope" || item.op === "try") {
				holdsCell[index] = true;
			} else if (item.op === "setLocal") {
				const [value] = /** @type {Code[]} */ (item.items);
				const kind = this.kindOf(value);
				if (
					!isConstant(value) &&
					// A caller by the name keeps the cell alone.
					(!isGiven(value) ||
						(this.shape !== undefined && value.op !== "callee")) &&
					!isNumeric(kind) &&
					kind !== "bool"
				) {
					holdsCell[index] = true;
				}
			}
			for (const inner of item.items || []) visit(inner);
		};
		visit(code);
		const liveness = new Liveness((item) => this.collectsItself(item));
		const kept = liveness.run(code);
		const isKept = holdsCell.map(
			(holds, i) => holds && (kept & (BigInt(1) << BigInt(i))) !== BigInt(0)
		);
		this.rare = liveness.rare;
		this.isLoose = holdsCell.map((holds, i) => holds && !isKept[i]);
		return isKept;
	}

	/**
	 * Numbers the stops of a coroutine, in the order they are written.
	 * @param {Code} code an operation
	 * @returns {void}
	 */
	numberStops(code) {
		const from = this.stopCount;
		for (const item of code.items || []) this.numberStops(item);
		if (code.op === "yield") this.stopCount++;
		if (this.stopCount > from) {
			if (this.stops.has(code)) {
				throw new Error("a stop is lowered once and written twice");
			}
			this.stops.set(code, [from + 1, this.stopCount + 1]);
		}
	}

	// Coroutines

	/**
	 * @param {Code} code an operation
	 * @returns {boolean} whether it holds a stop
	 */
	hasStop(code) {
		return this.stops.has(code);
	}

	/**
	 * @param {Code} code an operation with a stop
	 * @returns {ExpressionRef} whether the function goes on from there
	 */
	resumesIn(code) {
		const { module } = this;
		const [from, to] = /** @type {[number, number]} */ (this.stops.get(code));
		return module.i32.lt_u(
			module.i32.sub(
				module.local.get(this.resuming, this.binaryen.i32),
				this.int(from)
			),
			this.int(to - from)
		);
	}

	/**
	 * Makes a block jumps may leave. Binaryen looks through one made with its
	 * name for those, all of it each time when a `switch` nests one a clause.
	 * @param {string} name its label
	 * @param {ExpressionRef} body what is in it, giving nothing
	 * @returns {ExpressionRef} the block
	 */
	target(name, body) {
		const { Block, Expression, none } =
			/** @type {Binaryen & { Block: { setName: (block: ExpressionRef, name: string) => void }, Expression: { setType: (expression: ExpressionRef, type: Type) => void } }} */ (
				this.binaryen
			);
		const block = this.module.block(null, [body]);
		Block.setName(block, name);
		Expression.setType(block, none);
		return block;
	}

	/**
	 * @returns {ExpressionRef} whether the function runs, rather than looks for its stop
	 */
	runs() {
		return this.module.i32.eqz(
			this.module.local.get(this.resuming, this.binaryen.i32)
		);
	}

	/**
	 * Leaves code out while the function looks for the stop it goes on from.
	 * @param {Code | null} code the operation, `null` for one without a stop
	 * @param {ExpressionRef} expression it, giving nothing
	 * @returns {ExpressionRef} it guarded
	 */
	guard(code, expression) {
		const { module } = this;
		return module.if(
			code === null || !this.hasStop(code)
				? this.runs()
				: module.i32.or(this.runs(), this.resumesIn(code)),
			expression
		);
	}

	// The frame

	/**
	 * @returns {number} a place in the frame, given back by lowering `depth`
	 */
	slot() {
		// A coroutine finds each place again as it goes on, so none is used twice.
		const slot = this.depth++;
		if (this.depth > this.slots) this.slots = this.depth;
		return slot;
	}

	/**
	 * @param {number} slot a place in the frame
	 * @param {ExpressionRef} value the value it keeps
	 * @returns {ExpressionRef} what stores it
	 */
	store(slot, value) {
		return this.module.i64.store(
			slot * 8,
			8,
			this.module.local.get(this.frame, this.binaryen.i32),
			value
		);
	}

	/**
	 * @param {number} slot a place in the frame
	 * @returns {ExpressionRef} its address
	 */
	address(slot) {
		const { module } = this;
		return module.i32.add(
			module.local.get(this.frame, this.binaryen.i32),
			this.int(slot * 8)
		);
	}

	/**
	 * Evaluates some operations in order, each kept where those after it cannot
	 * lose it: in the frame when they may collect.
	 * @param {Code[]} items the operations
	 * @param {Kind[]} wanted what is wanted of each
	 * @returns {{ before: ExpressionRef[], values: ExpressionRef[] }} what runs first, and their values
	 */
	operands(items, wanted) {
		const { module } = this;
		const waiting = this.pending.length;
		const { isResumable } = this.lowered;
		const plan = items.map((item, i) => {
			const after = items.slice(i + 1);
			if (isConstant(item)) return "none";
			if (after.some((next) => this.hasStop(next))) return "frame";
			const when = Math.max(NEVER, ...after.map((next) => this.collects(next)));
			const kind = wanted[i];
			const holdsCell = kind === "value" || kind === "bits" || kind === "scope";
			const place =
				!holdsCell || when === NEVER
					? "local"
					: when === OFTEN || isResumable
						? "frame"
						: "pending";
			if (item.op === "local") {
				// It has its place already, unless what follows changes it.
				return after.some((next) =>
					this.sets(next, /** @type {number} */ (item.index))
				)
					? place
					: "none";
			}
			return place === "local" ? "stack" : place;
		});
		// What is left on WebAssembly's stack runs after all that is kept.
		const last = Math.max(
			plan.lastIndexOf("frame"),
			plan.lastIndexOf("local"),
			plan.lastIndexOf("pending")
		);
		/** @type {ExpressionRef[]} */
		const before = [];
		const values = items.map((item, i) => {
			const kind = wanted[i];
			const value = this.as(item, kind);
			if (plan[i] === "none" || i > last) return value;
			const local = this.addLocal(this.typeOf(kind));
			/** @type {ExpressionRef} */
			let step = module.local.set(local, value);
			if (plan[i] === "pending") {
				this.pending.push({ local, kind });
			} else if (plan[i] === "frame") {
				const slot = this.slot();
				this.kept.push({ local, slot, kind });
				step = module.block(null, [
					step,
					this.store(
						slot,
						this.convert({ expression: this.get(local, kind), kind }, "value")
					)
				]);
			}
			before.push(isResumable ? this.guard(item, step) : step);
			return this.get(local, kind);
		});
		this.pending.length = waiting;
		return { before, values };
	}

	/**
	 * @param {Code} code an operation
	 * @param {number} index a local
	 * @returns {boolean} whether it sets the local
	 */
	sets(code, index) {
		return (
			((code.op === "setLocal" ||
				code.op === "newScope" ||
				code.op === "try") &&
				code.index === index) ||
			(code.items || []).some((item) => this.sets(item, index))
		);
	}

	/**
	 * @param {ExpressionRef[]} before what runs first
	 * @param {Emitted} emitted what gives the value
	 * @returns {Emitted} both
	 */
	after(before, emitted) {
		if (before.length === 0) return emitted;
		return {
			expression: this.module.block(
				null,
				[...before, emitted.expression],
				this.typeOf(emitted.kind)
			),
			kind: emitted.kind
		};
	}

	/**
	 * Gives back the places of the frame an operation took.
	 * @param {() => Emitted} make writes the operation
	 * @returns {Emitted} it
	 */
	scoped(make) {
		const { depth } = this;
		const made = make();
		if (!this.lowered.isResumable) this.depth = depth;
		return made;
	}

	// Operations

	/**
	 * @param {Code} code an operation
	 * @param {Kind} kind what is wanted of it
	 * @returns {ExpressionRef} it, converted
	 */
	as(code, kind) {
		this.wantsBits = kind === "bits" || kind === "number";
		return this.convert(this.write(code), kind);
	}

	/**
	 * @param {number} index a local of the lowered function
	 * @param {ExpressionRef} value its new value, of its kind
	 * @returns {ExpressionRef} what sets it, in the frame too
	 */
	setLocal(index, value) {
		const { module } = this;
		const local = this.localOf(index);
		const kind = this.kinds[index];
		const home = this.homes[index];
		if (home === -1) return module.local.set(local, value);
		return this.store(
			home,
			this.convert(
				{
					expression: module.local.tee(local, value, this.typeOf(kind)),
					kind
				},
				"value"
			)
		);
	}

	/**
	 * @param {number} index a local of the lowered function
	 * @returns {number} the one of WebAssembly it is
	 */
	localOf(index) {
		return this.firstLocal + index;
	}

	/**
	 * @param {Code} code a `scoped` or `setScoped`
	 * @returns {ExpressionRef} the cell the variable is in
	 */
	cell({ from = -1, hops = 0, of }) {
		const { module } = this;
		let cell =
			from === -1
				? module.i32.load(
						FUNCTION_SCOPE,
						4,
						of === undefined
							? module.local.get(CALLEE, this.binaryen.i32)
							: module.i32.wrap(
									this.convert(
										{
											expression: this.get(this.localOf(of), this.kinds[of]),
											kind: this.kinds[of]
										},
										"value"
									)
								)
					)
				: this.get(this.localOf(from), "scope");
		for (let i = 0; i < hops; i++) {
			cell = module.i32.load(SCOPE_PARENT, 4, cell);
		}
		return cell;
	}

	/**
	 * @returns {number} where a new inline cache is, from the program's values
	 */
	newCache() {
		const { program } = this;
		return (
			program.stringBytes + program.staticBytes + program.caches++ * CACHE_BYTES
		);
	}

	/**
	 * @param {number} place where an inline cache is
	 * @returns {ExpressionRef} its address
	 */
	cacheAt(place) {
		const { program, module } = this;
		return module.i32.add(program.baseAt(), this.int(place));
	}

	/**
	 * @param {number} place where an inline cache is
	 * @param {number} offset a word's place in it
	 * @returns {ExpressionRef} the word
	 */
	cached(place, offset) {
		const { program, module } = this;
		return module.i32.load(place + offset, 4, program.baseAt());
	}

	/**
	 * @param {Code} code an operation
	 * @returns {Emitted} it as WebAssembly
	 */
	write(code) {
		const before = this.writing;
		if (code.at !== undefined) this.writing = code.at === -1 ? null : code;
		const emitted = this.scoped(() => this.writeOperation(code));
		this.writing = before;
		return emitted;
	}

	/**
	 * @param {Code} code an operation
	 * @returns {Emitted} it as WebAssembly
	 */
	writeOperation(code) {
		const { module, program, binaryen, wantsBits } = this;
		const { op, items = [], name = "", index = 0 } = code;
		this.wantsBits = false;
		/** @type {(expression: ExpressionRef) => Emitted} */
		const value = (expression) => ({ expression, kind: "value" });
		/** @type {(expression: ExpressionRef) => Emitted} */
		const none = (expression) => ({ expression, kind: "none" });
		switch (op) {
			case "undefined":
				return value(program.word(UNDEFINED));
			case "null":
				return value(program.word(NULL));
			case "hole":
				return value(program.word(HOLE));
			case "int":
				return { expression: this.int(index), kind: "int" };
			case "number":
				return { expression: module.f64.const(index), kind: "number" };
			case "boolean":
				return { expression: this.int(index), kind: "bool" };
			case "string":
				return value(module.i64.load(index * 8, 8, program.baseAt()));
			case "static": {
				const at = program.stringBytes + index * 8;
				const held = this.addLocal(binaryen.i64);
				const base = () => program.baseAt();
				return value(
					module.block(
						null,
						[
							module.if(
								module.i64.eq(
									module.local.tee(
										held,
										module.i64.load(at, 8, base()),
										binaryen.i64
									),
									program.word(HOLE)
								),
								module.block(null, [
									module.local.set(held, this.as(items[0], "value")),
									module.i64.store(at, 8, base(), this.get(held))
								])
							),
							this.get(held)
						],
						binaryen.i64
					)
				);
			}
			case "shared":
				return value(
					module.i64.load(program.stringBytes + index * 8, 8, program.baseAt())
				);
			case "setShared": {
				const held = this.addLocal(binaryen.i64);
				return none(
					module.block(null, [
						module.local.set(held, this.as(items[0], "value")),
						module.i64.store(
							program.stringBytes + index * 8,
							8,
							program.baseAt(),
							this.get(held)
						)
					])
				);
			}
			case "sharedAddress":
				return {
					expression: module.i32.add(
						program.baseAt(),
						this.int(program.stringBytes + index * 8)
					),
					kind: "int"
				};
			case "noScope":
				return { expression: this.int(0), kind: "scope" };
			case "scope":
				return { expression: this.cell(code), kind: "scope" };
			case "newScope":
				return none(
					this.setLocal(
						index,
						this.call("newScope", [
							this.as(items[0], "scope"),
							this.int(/** @type {number} */ (code.slot)),
							program.word(UNDEFINED)
						]).expression
					)
				);
			case "scoped":
				return value(
					module.i64.load(
						SCOPE_SLOTS + /** @type {number} */ (code.slot) * 8,
						8,
						this.cell(code)
					)
				);
			case "setScoped": {
				if (this.isCold && !isNumeric(this.kindOf(items[0]))) {
					const held = this.addLocal(binaryen.i64);
					return none(
						module.block(null, [
							module.local.set(held, this.as(items[0], "value")),
							module.call(
								program.coldStore(),
								[
									this.cell(code),
									this.int(SCOPE_SLOTS + /** @type {number} */ (code.slot) * 8),
									this.get(held)
								],
								binaryen.none
							)
						])
					);
				}
				const held = this.addLocal(binaryen.i64);
				const cell = this.addLocal(binaryen.i32);
				return none(
					module.block(null, [
						module.local.set(held, this.as(items[0], "value")),
						module.local.set(cell, this.cell(code)),
						this.touch(cell, items[0]),
						module.i64.store(
							SCOPE_SLOTS + /** @type {number} */ (code.slot) * 8,
							8,
							module.local.get(cell, binaryen.i32),
							this.get(held)
						)
					])
				);
			}
			case "local":
				return {
					expression: this.get(this.localOf(index), this.kinds[index]),
					kind: this.kinds[index]
				};
			case "setLocal":
				return none(this.setLocal(index, this.as(items[0], this.kinds[index])));
			case "receiver":
				return value(module.local.get(RECEIVER, binaryen.i64));
			case "newTarget":
				return value(module.local.get(NEW_TARGET, binaryen.i64));
			case "callee":
				return value(
					module.i64.or(
						module.i64.extend_u(module.local.get(CALLEE, binaryen.i32)),
						program.word(OBJECT)
					)
				);
			case "argument":
				if (this.given[index] === "int") {
					return {
						expression: module.local.get(this.words[index], binaryen.i32),
						kind: "int"
					};
				}
				if (this.shape !== undefined) {
					const kind = this.shape.parameters[index];
					return {
						expression: this.get(DIRECT_PARAMETERS + index, kind),
						kind
					};
				}
				if (this.isCold) {
					return value(
						module.call(
							program.coldArgument(),
							[
								module.local.get(COUNT, binaryen.i32),
								module.local.get(ARGS, binaryen.i32),
								this.int(index)
							],
							binaryen.i64
						)
					);
				}
				return value(
					module.if(
						module.i32.gt_s(
							module.local.get(COUNT, binaryen.i32),
							this.int(index)
						),
						module.i64.load(index * 8, 8, module.local.get(ARGS, binaryen.i32)),
						program.word(UNDEFINED)
					)
				);
			case "rest":
				return this.call("restArray", [
					module.local.get(COUNT, binaryen.i32),
					module.local.get(ARGS, binaryen.i32),
					this.int(index)
				]);
			case "mode":
				return {
					expression: module.f64.load(
						STATE_MODE,
						8,
						module.local.get(this.state, binaryen.i32)
					),
					kind: "number"
				};
			case "drop":
				return none(this.as(items[0], "none"));
			case "hold":
				return none(this.store(this.slot(), this.as(items[0], "value")));
			case "seq":
				return this.writeSequence(code);
			case "if":
				return this.writeIf(code);
			case "logical":
				return this.writeLogical(code);
			case "block":
				return none(this.target(name, this.as(items[0], "none")));
			case "loop":
				return this.writeAs(false, () => none(this.writeLoop(code)));
			case "break":
				return none(module.br(name));
			case "try":
				return this.writeTry(code);
			case "return":
				return none(this.writeReturn(items[0]));
			case "throw":
				return this.writeAs(true, () =>
					none(module.throw(program.names.tag, [this.as(items[0], "value")]))
				);
			case "yield":
				return this.writeYield(code);
			case "truth":
				return { expression: this.truth(items[0]), kind: "bool" };
			case "not":
				return {
					expression: module.i32.eqz(this.as(items[0], "bool")),
					kind: "bool"
				};
			case "same": {
				if (this.shape !== undefined && asksForNew(code)) {
					return { expression: this.int(0), kind: "bool" };
				}
				const { before, values } = this.operands(items, ["value", "value"]);
				return this.after(before, {
					expression: module.i64.eq(values[0], values[1]),
					kind: "bool"
				});
			}
			case "equals":
				return this.writeEquals(code, true);
			case "less": {
				const { before, values } = this.operands(items, ["number", "number"]);
				return this.after(before, {
					expression: module.f64.lt(values[0], values[1]),
					kind: "bool"
				});
			}
			case "numeric":
				return isNumeric(this.kindOf(items[0]))
					? this.write(items[0])
					: this.numberOr(items[0], (held) => ({
							expression: this.rarely(code, this.call("toNumeric", [held])),
							kind: "value"
						}));
			case "unary":
				return this.writeUnary(code);
			case "binary":
				return this.writeBinary(code);
			case "run":
				return this.writeRun(code);
			case "intrinsicCall":
				return this.writeIntrinsic(name, items);
			case "library":
				return this.writeCall(
					this.call("intrinsic", [this.int(INTRINSICS[name])]).expression,
					program.word(UNDEFINED),
					items,
					null
				);
			case "getter":
				return value(this.writeGetter(code));
			case "readGetter":
				return this.writeReadGetter(code);
			case "isFunction":
				return {
					expression: this.isFunctionOf(
						this.as(items[0], "value"),
						/** @type {LoweredFunction} */ (code.target)
					),
					kind: "bool"
				};
			case "call": {
				const [callee, receiver, ...args] = items;
				if (code.isRare && args.length <= MOST_ARGUMENTS) {
					return this.writeRareCall(code);
				}
				const shape = code.target && program.direct.get(code.target);
				if (code.target !== undefined && shape) {
					return this.writeDirectCall(code.target, shape, items);
				}
				const likely =
					code.likely !== undefined && program.direct.has(code.likely)
						? code.likely
						: undefined;
				if (
					callee.op !== "getMember" &&
					likely !== undefined &&
					args.length <= MOST_ARGUMENTS &&
					!this.isCold &&
					!this.hasStop(code)
				) {
					return this.writeMethodCall([likely], undefined, items, name);
				}
				if (callee.op === "getMember" && !this.isCold && !this.hasStop(code)) {
					const { name: method = "" } = /** @type {Code[]} */ (callee.items)[1];
					const candidates =
						likely === undefined ? program.methods.get(method) || [] : [likely];
					const known =
						typedMethod(code.type, method, args.length) || BUILTINS.get(method);
					if (isCodeAt(code)) return this.writeCodeAt(items, name);
					const builtin =
						known !== undefined && known.counts.includes(args.length)
							? known
							: undefined;
					if (
						candidates.length === 1 &&
						builtin === undefined &&
						args.length <= MOST_ARGUMENTS
					) {
						return this.writeLikelyCall(candidates[0], items, name);
					}
					if (
						(candidates.length > 0 && args.length <= MOST_ARGUMENTS) ||
						builtin !== undefined
					) {
						return this.writeMethodCall(
							candidates,
							builtin,
							items,
							name,
							code.type !== undefined
						);
					}
				}
				return this.writeCall(callee, receiver, args, { name });
			}
			case "construct": {
				const shape = code.target && program.direct.get(code.target);
				return code.target !== undefined &&
					shape &&
					!this.isCold &&
					!this.hasStop(code)
					? this.writeDirectConstruct(code.target, shape, items)
					: this.writeConstruct(items, name);
			}
			case "array": {
				const { steps, from } = this.storeAll(items);
				return this.after(
					steps,
					this.call("newArray", [this.int(items.length), this.address(from)])
				);
			}
			case "object": {
				const { steps, from } = this.storeAll(items);
				return this.after(
					steps,
					this.call("newLiteral", [
						this.int(items.length),
						this.address(from),
						this.cacheAt((program.program.strings.length + index) * 8),
						this.cacheAt(this.newCache())
					])
				);
			}
			case "function": {
				const target = /** @type {LoweredFunction} */ (code.target);
				const { before, values } = this.operands(items, ["scope", "value"]);
				return this.after(
					before,
					this.call("newFunction", [
						this.int(target.index + program.names.tableBase),
						values[0],
						values[1],
						this.int(target.length),
						this.int(target.flags)
					])
				);
			}
			case "global":
				return this.writeGlobal(code);
			case "getMember":
				return this.writeGetMember(code);
			case "setMember":
				return this.writeSetMember(code);
			case "defineMember": {
				const { before, values } = this.operands(items, [
					"value",
					"value",
					"value"
				]);
				return this.after(
					before,
					this.call("defineCached", [...values, this.cacheAt(this.newCache())])
				);
			}
			case "getIndex":
				return this.writeGetIndex(code, wantsBits);
			case "setIndex":
				return this.writeSetIndex(code);
		}
		throw new Error(`no code for \`${op}\``);
	}

	/**
	 * @param {Code} code a `loop`
	 * @returns {ExpressionRef} it
	 */
	writeLoop(code) {
		const { module } = this;
		const { name = "", items = [] } = code;
		const around = this.remembered;
		const own = this.remembering.get(code);
		if (own !== undefined) this.remembered = own;
		const before = own === undefined ? [] : this.forget();
		const written = module.loop(
			name,
			module.block(null, [...this.poll(code), this.as(items[0], "none")])
		);
		this.remembered = around;
		return before.length === 0
			? written
			: module.block(null, [...before, written]);
	}

	/**
	 * @param {Code | null} code the loop that polls, `null` where nothing lives yet
	 * @returns {ExpressionRef[]} what collects when a collection is due
	 */
	poll(code) {
		const { module } = this;
		const collect = this.call("collect", []);
		return [
			module.if(
				module.i32.load(0, 4, this.int(COLLECT_DUE)),
				code === null ? collect.expression : this.rarely(code, collect)
			)
		];
	}

	/**
	 * Adds what a function goes to when a collection is due as it starts, or the
	 * stack has no room: that collects, with all it was given kept, and calls the
	 * function again. In place it would cost each call the registers.
	 * @param {number} bytes how many bytes the function's frame takes
	 * @returns {void}
	 */
	emitAgain(bytes) {
		const { module, binaryen, program, shape } = this;
		const { i32, i64 } = binaryen;
		const types = this.parameterTypes();
		const held = types.length;
		const parameters = types.map((type, i) => module.local.get(i, type));
		const result = this.typeOf(shape === undefined ? "value" : shape.returns);
		// What is called through the table is kept by who calls it.
		const kept =
			shape === undefined
				? []
				: [
						RECEIVER,
						...shape.parameters.flatMap((kind, i) =>
							kind === "value" ? DIRECT_PARAMETERS + i : []
						)
					];
		module.addFunction(
			`${this.name()}+`,
			binaryen.createType(types),
			result,
			[i32],
			module.block(
				null,
				[
					module.local.set(held, module.i32.load(0, 4, this.int(STACK_TOP))),
					...kept.map((local) =>
						module.drop(this.call("protect", [this.get(local)]).expression)
					),
					module.call(
						program.runtime.nameOf("startAgain"),
						[module.i32.add(module.local.get(held, i32), this.int(bytes))],
						binaryen.none
					),
					module.i32.store(
						0,
						4,
						this.int(STACK_TOP),
						module.local.get(held, i32)
					),
					module.call(this.name(), parameters, result)
				],
				result === i64 ? i64 : binaryen.f64
			)
		);
	}

	/**
	 * @returns {string} the function's name in the module
	 */
	name() {
		const { program, lowered, shape, isOther } = this;
		return shape === undefined
			? program.functionName(lowered.index)
			: isOther
				? program.otherName(lowered.index)
				: program.directName(lowered.index);
	}

	/**
	 * @returns {Type[]} what the function takes in the module
	 */
	parameterTypes() {
		const { binaryen, shape } = this;
		const { i32, i64 } = binaryen;
		return shape === undefined
			? [i32, i64, i64, i32, i32]
			: [i32, i64, ...shape.parameters.map((kind) => this.typeOf(kind))];
	}

	/**
	 * @param {Code} code a `seq`
	 * @returns {Emitted} it
	 */
	writeSequence({ items = [], isValue = false }) {
		const { module } = this;
		/** @type {ExpressionRef[]} */
		const parts = [];
		const { isResumable } = this.lowered;
		/** @type {ExpressionRef[]} */
		let run = [];
		const flush = () => {
			if (run.length > 0) parts.push(this.guard(null, module.block(null, run)));
			run = [];
		};
		const count = isValue ? items.length - 1 : items.length;
		// Without a stop in it, it runs as a whole or not at all.
		const needsGuards = isResumable && items.some((item) => this.hasStop(item));
		for (let i = 0; i < count; i++) {
			const part = this.as(items[i], "none");
			if (!needsGuards) {
				parts.push(part);
			} else if (this.hasStop(items[i])) {
				flush();
				parts.push(this.guard(items[i], part));
			} else {
				run.push(part);
			}
		}
		flush();
		if (!isValue) {
			return { expression: module.block(null, parts), kind: "none" };
		}
		return this.after(parts, this.write(items[count]));
	}

	/**
	 * @param {Code} code an `if`
	 * @returns {Emitted} it
	 */
	writeIf(code) {
		const { module } = this;
		const [test, then, otherwise] = /** @type {Code[]} */ (code.items);
		const kind = this.kindOf(code);
		let condition = this.as(test, "bool");
		if (this.hasStop(then) || (otherwise && this.hasStop(otherwise))) {
			// Going on from inside a branch, that branch is taken again.
			condition = module.if(
				this.hasStop(then) ? this.resumesIn(then) : this.int(0),
				this.int(1),
				otherwise && this.hasStop(otherwise)
					? module.if(this.resumesIn(otherwise), this.int(0), condition)
					: condition
			);
		}
		if (otherwise === undefined) {
			return {
				expression: module.if(condition, this.as(then, "none")),
				kind: "none"
			};
		}
		const { siteFile, names } = this.program;
		if (siteFile !== -1 && !names.isPlain && isAlike(then, otherwise)) {
			for (const branch of [then, otherwise]) {
				visit(branch, (inner) => this.unsure.add(inner));
			}
		}
		return {
			expression: module.if(
				condition,
				this.as(then, kind),
				this.as(otherwise, kind)
			),
			kind
		};
	}

	/**
	 * @param {Code} code a `logical`
	 * @returns {Emitted} it
	 */
	writeLogical({ items = [], name = "" }) {
		const { module, binaryen } = this;
		const [left, right] = items;
		const local = this.addLocal(binaryen.i64);
		const test = (/** @type {ExpressionRef} */ value) =>
			name === "??"
				? this.isNullish(value)
				: name === "&&"
					? this.truthOf(value)
					: module.i32.eqz(this.truthOf(value));
		if (!this.hasStop(right) && !this.hasStop(left)) {
			return {
				expression: module.if(
					test(module.local.tee(local, this.as(left, "value"), binaryen.i64)),
					this.as(right, "value"),
					this.get(local)
				),
				kind: "value"
			};
		}
		const slot = this.slot();
		this.kept.push({ local, slot, kind: "value" });
		const keep = (/** @type {Code} */ code) =>
			module.block(null, [
				module.local.set(local, this.as(code, "value")),
				this.store(slot, this.get(local))
			]);
		const condition = this.hasStop(right)
			? module.i32.or(this.resumesIn(right), test(this.get(local)))
			: test(this.get(local));
		return {
			expression: module.block(
				null,
				[
					this.guard(left, keep(left)),
					module.if(condition, keep(right)),
					this.get(local)
				],
				binaryen.i64
			),
			kind: "value"
		};
	}

	/**
	 * @param {Code} code a `try`: its body, then what runs once it throws
	 * @returns {Emitted} it
	 */
	writeTry(code) {
		const { module, binaryen, program } = this;
		const [body, handler] = /** @type {Code[]} */ (code.items);
		const index = /** @type {number} */ (code.index);
		const done = program.label();
		const thrown = this.addLocal(binaryen.i64);
		let attempt = module.try(
			"",
			module.block(null, [this.as(body, "none"), module.br(done)]),
			[program.names.tag],
			[
				module.block(null, [
					// The value thrown is taken before anything else runs.
					module.local.set(thrown, module.i64.pop()),
					this.setLocal(index, this.get(thrown)),
					...this.forget(),
					this.restoreStack()
				])
			]
		);
		if (this.hasStop(handler)) {
			attempt = module.if(module.i32.eqz(this.resumesIn(handler)), attempt);
		}
		return {
			expression: module.block(done, [attempt, this.as(handler, "none")]),
			kind: "none"
		};
	}

	/**
	 * @returns {ExpressionRef} what puts the stack's top back at the end of this frame
	 */
	restoreStack() {
		const { module } = this;
		this.needsFrame = true;
		const set = module.i32.store(
			0,
			4,
			this.int(STACK_TOP),
			module.local.get(this.top, this.binaryen.i32)
		);
		return set;
	}

	/**
	 * @param {Code} code what gives what the function returns
	 * @returns {ExpressionRef} what returns it
	 */
	writeReturn(code) {
		const { module, binaryen } = this;
		const kind = this.shape === undefined ? "value" : this.shape.returns;
		const held = this.addLocal(this.typeOf(kind));
		return module.block(null, [
			module.local.set(held, this.as(code, kind)),
			...(this.lowered.isResumable
				? [
						module.f64.store(
							STATE_STOP,
							8,
							module.local.get(this.state, binaryen.i32),
							module.f64.const(0)
						)
					]
				: []),
			this.leave(),
			module.return(this.get(held, kind))
		]);
	}

	/**
	 * @returns {ExpressionRef} what gives the frame back
	 */
	leave() {
		const { module } = this;
		if (this.isFrameless) return module.nop();
		return module.i32.store(
			0,
			4,
			this.int(STACK_TOP),
			module.local.get(this.frame, this.binaryen.i32)
		);
	}

	/**
	 * @param {Code} code a `yield`
	 * @returns {Emitted} what the coroutine is resumed with
	 */
	writeYield(code) {
		const { module, binaryen } = this;
		const [operand] = /** @type {Code[]} */ (code.items);
		const [, to] = /** @type {[number, number]} */ (this.stops.get(code));
		const id = to - 1;
		if (this.program.siteFile !== -1) {
			const { program, lowered } = this;
			const stops = program.stops.get(lowered.index) || [];
			stops[id] = program.siteOf(lowered, code);
			program.stops.set(lowered.index, stops);
		}
		const held = this.addLocal(binaryen.i64);
		const state = () => module.local.get(this.state, binaryen.i32);
		return {
			expression: module.if(
				module.i32.eq(
					module.local.get(this.resuming, binaryen.i32),
					this.int(id)
				),
				module.block(
					null,
					[
						module.local.set(this.resuming, this.int(0)),
						module.i64.load(STATE_VALUE, 8, state())
					],
					binaryen.i64
				),
				module.block(
					null,
					[
						module.local.set(held, this.as(operand, "value")),
						this.touch(this.state),
						module.f64.store(STATE_PLACE, 8, state(), module.f64.const(id)),
						module.f64.store(
							STATE_STOP,
							8,
							state(),
							module.f64.const(/** @type {number} */ (code.index))
						),
						module.memory.copy(
							module.i32.add(state(), this.int(STATE_FRAME)),
							module.local.get(this.frame, binaryen.i32),
							module.i32.sub(
								module.local.get(this.top, binaryen.i32),
								module.local.get(this.frame, binaryen.i32)
							)
						),
						this.leave(),
						module.return(this.get(held))
					],
					binaryen.unreachable
				)
			),
			kind: "value"
		};
	}

	/**
	 * @param {Code} code an operation
	 * @returns {ExpressionRef} whether a condition takes what it gives as true
	 */
	truth(code) {
		const { module, binaryen } = this;
		if (code.op === "logical" && code.name !== "??") {
			const [left, right] = /** @type {Code[]} */ (code.items);
			if (!this.hasStop(right) && !this.hasStop(left)) {
				return code.name === "&&"
					? module.if(this.truth(left), this.truth(right), this.int(0))
					: module.if(this.truth(left), this.int(1), this.truth(right));
			}
		}
		const emitted = this.write(code);
		if (emitted.kind === "bool") return emitted.expression;
		if (emitted.kind === "long") {
			return module.i64.ne(emitted.expression, this.program.word(BigInt(0)));
		}
		if (emitted.kind === "int") return emitted.expression;
		if (emitted.kind === "number") {
			const held = this.addLocal(binaryen.f64);
			// Neither zero nor NaN.
			return module.f64.gt(
				module.f64.abs(
					module.local.tee(held, emitted.expression, binaryen.f64)
				),
				module.f64.const(0)
			);
		}
		return this.truthOf(this.convert(emitted, "value"));
	}

	/**
	 * @param {ExpressionRef} value a value
	 * @returns {ExpressionRef} whether a condition takes it as true
	 */
	truthOf(value) {
		const { module, program, binaryen } = this;
		if (this.isCold) return this.call("toBoolean", [value]).expression;
		const { i32, i64, f64 } = module;
		const held = this.addLocal(binaryen.i64);
		const tag = this.sharedLocal("tag", binaryen.i32);
		const is = (/** @type {number} */ word) =>
			i32.eq(module.local.get(tag, binaryen.i32), this.int(word));
		// `toBoolean` in place: a call would cost what comes next its registers.
		return module.block(
			null,
			[
				module.local.set(held, value),
				module.local.set(
					tag,
					i32.wrap(i64.shr_u(this.get(held), program.word(BigInt(48))))
				),
				module.if(
					is(TAG_BOOLEAN),
					i32.wrap(i64.and(this.get(held), program.word(BigInt(1)))),
					module.if(
						i32.or(is(TAG_STRING), is(TAG_BIGINT)),
						i32.ne(
							// The length of one, how many words the other has.
							i32.load(
								BIGINT_COUNT,
								4,
								i32.add(
									i32.wrap(this.get(held)),
									i32.shl(is(TAG_STRING), this.int(2))
								)
							),
							this.int(0)
						),
						i32.or(
							// Any other tag's is a NaN.
							f64.gt(f64.abs(f64.reinterpret(this.get(held))), f64.const(0)),
							i32.or(is(TAG_OBJECT), is(TAG_SYMBOL))
						)
					)
				)
			],
			binaryen.i32
		);
	}

	/**
	 * @param {Code} code an operation
	 * @param {(held: ExpressionRef) => Emitted} slow what to do unless it gives a number
	 * @returns {Emitted} the number, or what that gives
	 */
	numberOr(code, slow) {
		const { module, binaryen } = this;
		if (this.isCold) return slow(this.as(code, "value"));
		const held = this.addLocal(binaryen.f64);
		return {
			expression: module.if(
				module.f64.eq(
					module.local.tee(held, this.as(code, "bits"), binaryen.f64),
					this.get(held, "bits")
				),
				this.get(held, "bits"),
				this.convert(slow(this.valueOf(held)), "bits")
			),
			kind: "bits"
		};
	}

	/**
	 * @param {number} local the local holding a value as an `f64`
	 * @returns {ExpressionRef} the value
	 */
	valueOf(local) {
		return this.module.i64.reinterpret(this.get(local, "bits"));
	}

	/**
	 * @param {ExpressionRef} value an `f64`
	 * @returns {ExpressionRef} `ToInt32` of it
	 */
	toInt32(value) {
		const { module, binaryen } = this;
		const held = this.addLocal(binaryen.f64);
		const whole = this.addLocal(binaryen.i32);
		return module.if(
			module.f64.eq(
				module.f64.convert_s.i32(
					module.local.tee(
						whole,
						this.wordOf(module.local.tee(held, value, binaryen.f64)),
						binaryen.i32
					)
				),
				this.get(held, "number")
			),
			module.local.get(whole, binaryen.i32),
			this.call("toInt32", [this.get(held, "number")]).expression
		);
	}

	/**
	 * @param {Code} code an operation that gives a number
	 * @returns {ExpressionRef} `ToInt32` of it
	 */
	toWord(code) {
		return this.rangeOf(code) === undefined
			? this.toInt32(this.as(code, "number"))
			: this.module.i32.wrap(this.as(code, "long"));
	}

	/**
	 * @param {Code} code a unary operator; what `++` and `--` take is numeric already
	 * @returns {Emitted} it
	 */
	writeUnary(code) {
		const { module } = this;
		const operator = /** @type {string} */ (code.name);
		const [operand] = /** @type {Code[]} */ (code.items);
		const compute = (/** @type {ExpressionRef} */ value) => {
			switch (operator) {
				case "-":
					return module.f64.neg(value);
				case "~":
					return module.f64.convert_s.i32(
						module.i32.xor(this.toInt32(value), this.int(-1))
					);
				case "++":
					return module.f64.add(value, module.f64.const(1));
				case "--":
					return module.f64.sub(value, module.f64.const(1));
			}
			return value;
		};
		if (operator === "~" && isNumeric(this.kindOf(operand))) {
			return {
				expression: module.i32.xor(this.toWord(operand), this.int(-1)),
				kind: "int"
			};
		}
		if (this.kindOf(code) === "long") {
			const value = this.as(operand, "long");
			const one = this.program.word(BigInt(1));
			return {
				expression:
					operator === "-"
						? module.i64.sub(this.program.word(BigInt(0)), value)
						: operator === "++"
							? module.i64.add(value, one)
							: operator === "--"
								? module.i64.sub(value, one)
								: value,
				kind: "long"
			};
		}
		if (isNumeric(this.kindOf(operand))) {
			return {
				expression: compute(this.as(operand, "number")),
				kind: "number"
			};
		}
		if (this.isCold) {
			const value = this.as(operand, "value");
			const made =
				operator === "+"
					? this.call("toNumber", [value])
					: this.call("unary", [
							this.int(/** @type {number} */ (UNARY.get(operator))),
							this.call("toNumeric", [value]).expression
						]);
			return { expression: this.rarely(code, made), kind: made.kind };
		}
		const { f64, i32 } = this.binaryen;
		const held = this.addLocal(f64);
		const operandOf = () =>
			module.local.tee(held, this.as(operand, "bits"), f64);
		if (operator === "+") {
			return {
				expression: module.if(
					module.f64.eq(operandOf(), this.get(held, "bits")),
					this.get(held, "bits"),
					this.rarely(code, this.call("toNumber", [this.valueOf(held)]))
				),
				kind: "number"
			};
		}
		const slow = this.toBits(
			this.rarely(
				code,
				this.call("unary", [
					this.int(/** @type {number} */ (UNARY.get(operator))),
					this.call("toNumeric", [this.valueOf(held)]).expression
				])
			)
		);
		if (operator === "~") {
			const whole = this.addLocal(i32);
			return {
				expression: module.if(
					this.isWhole(operandOf(), held, whole),
					module.f64.convert_s.i32(
						module.i32.xor(module.local.get(whole, i32), this.int(-1))
					),
					slow
				),
				kind: "bits"
			};
		}
		return {
			expression: module.if(
				module.f64.eq(operandOf(), this.get(held, "bits")),
				compute(this.get(held, "bits")),
				slow
			),
			kind: "bits"
		};
	}

	/**
	 * @param {ExpressionRef} value what sets a local to a value as an `f64`, and gives it
	 * @param {number} held that local
	 * @param {number} whole the local the integer goes to
	 * @returns {ExpressionRef} whether it is an integer of 32 bits
	 */
	isWhole(value, held, whole) {
		const { module, binaryen } = this;
		return module.f64.eq(
			module.f64.convert_s.i32(
				module.local.tee(whole, this.wordOf(value), binaryen.i32)
			),
			this.get(held, "bits")
		);
	}

	/**
	 * @param {ExpressionRef} value an `f64`
	 * @returns {ExpressionRef} it as an `i32` when it is one, some other one when it is not
	 */
	wordOf(value) {
		const { module } = this;
		return this.lowered.isTyped === true
			? module.i32.wrap(
					module.i64.reinterpret(
						module.f64.add(value, module.f64.const(LAST_BITS))
					)
				)
			: module.i32.trunc_s_sat.f64(value);
	}

	/**
	 * @param {ExpressionRef} left an `f64`
	 * @param {ExpressionRef} right another
	 * @param {ExpressionRef=} otherwise what gives it for any others, when they may be no numbers
	 * @returns {ExpressionRef} the remainder, computed at once for two integers
	 */
	remainder(left, right, otherwise) {
		const { module, binaryen } = this;
		const { f64, i32 } = binaryen;
		const first = this.addLocal(f64);
		const second = this.addLocal(f64);
		const whole = this.addLocal(i32);
		const divisor = this.addLocal(i32);
		return module.if(
			module.i32.and(
				module.i32.and(
					this.isWhole(module.local.tee(first, left, f64), first, whole),
					this.isWhole(module.local.tee(second, right, f64), second, divisor)
				),
				// A dividend below zero, `-0` too, leaves a remainder that is.
				module.i32.and(
					module.i64.ge_s(this.valueOf(first), this.program.word(BigInt(0))),
					module.i32.gt_s(module.local.get(divisor, i32), this.int(0))
				)
			),
			module.f64.convert_s.i32(
				module.i32.rem_u(
					module.local.get(whole, i32),
					module.local.get(divisor, i32)
				)
			),
			otherwise === undefined
				? this.call("remainder", [
						module.local.get(first, f64),
						module.local.get(second, f64)
					]).expression
				: otherwise
		);
	}

	/**
	 * @param {string} operator an arithmetic operator
	 * @param {ExpressionRef} left an `f64`
	 * @param {ExpressionRef} right another
	 * @returns {ExpressionRef} the result, an `f64`
	 */
	compute(operator, left, right) {
		const { module } = this;
		switch (operator) {
			case "+":
				return module.f64.add(left, right);
			case "-":
				return module.f64.sub(left, right);
			case "*":
				return module.f64.mul(left, right);
			case "/":
				return module.f64.div(left, right);
			case "%":
				return this.remainder(left, right);
			case "**":
				return this.call("pow", [left, right]).expression;
		}
		throw new Error(`\`${operator}\` gives no \`f64\``);
	}

	/**
	 * @param {string} operator a comparison
	 * @param {ExpressionRef} left an `f64`
	 * @param {ExpressionRef} right another
	 * @returns {ExpressionRef} whether it holds
	 */
	compareNumbers(operator, left, right) {
		const { f64 } = this.module;
		if (operator === "<") return f64.lt(left, right);
		if (operator === "<=") return f64.le(left, right);
		return operator === ">" ? f64.gt(left, right) : f64.ge(left, right);
	}

	/**
	 * @param {Code} code a binary operator
	 * @returns {Emitted} it
	 */
	writeBinary(code) {
		const { module, binaryen } = this;
		const { name: operator = "", items = [] } = code;
		if (/^[=!]==?$/.test(operator)) {
			const isStrict = operator.length === 3;
			const equal = this.writeEquals(code, isStrict);
			return operator.startsWith("!")
				? { expression: module.i32.eqz(equal.expression), kind: "bool" }
				: equal;
		}
		if (operator === "in" || operator === "instanceof") {
			return this.writeRun({
				op: "run",
				name: operator === "in" ? "isIn" : "instanceOf",
				items
			});
		}
		const comparison = COMPARISONS.get(operator);
		if (items.every((item) => isNumeric(this.kindOf(item)))) {
			return this.writeArithmetic(code);
		}
		if (this.isCold) {
			const { before, values } = this.operands(items, ["value", "value"]);
			const made =
				comparison !== undefined
					? this.call("compare", [this.int(comparison), ...values])
					: operator === "+"
						? this.call("add", values)
						: this.call("arithmetic", [
								this.int(/** @type {number} */ (ARITHMETIC.get(operator))),
								...values
							]);
			return this.after(before, {
				expression: this.rarely(code, made),
				kind: made.kind
			});
		}
		const { before, values } = this.operands(items, ["bits", "bits"]);
		const left = this.addLocal(binaryen.f64);
		const right = this.addLocal(binaryen.f64);
		before.push(
			module.local.set(left, values[0]),
			module.local.set(right, values[1])
		);
		const first = () => this.get(left, "bits");
		const second = () => this.get(right, "bits");
		if (comparison !== undefined) {
			// One or the other holds of two numbers but a NaN.
			return this.after(before, {
				expression: module.if(
					this.compareNumbers(operator, first(), second()),
					this.int(1),
					module.if(
						this.compareNumbers(
							/** @type {string} */ (OPPOSITES.get(operator)),
							first(),
							second()
						),
						this.int(0),
						this.rarely(
							code,
							this.call("compare", [
								this.int(comparison),
								this.valueOf(left),
								this.valueOf(right)
							])
						)
					)
				),
				kind: "bool"
			});
		}
		const slow = this.toBits(
			this.rarely(
				code,
				operator === "+"
					? this.call("add", [this.valueOf(left), this.valueOf(right)])
					: this.call("arithmetic", [
							this.int(/** @type {number} */ (ARITHMETIC.get(operator))),
							this.valueOf(left),
							this.valueOf(right)
						])
			)
		);
		if (operator === "%") {
			return this.after(before, {
				expression: this.remainder(first(), second(), slow),
				kind: "bits"
			});
		}
		if (operator === "**") {
			return this.after(before, { expression: slow, kind: "bits" });
		}
		if (BITWISE.has(operator)) {
			const words = items.map(() => this.addLocal(binaryen.i32));
			const [one, other] = words.map((word) =>
				module.local.get(word, binaryen.i32)
			);
			return this.after(before, {
				expression: module.if(
					module.i32.and(
						this.isWhole(first(), left, words[0]),
						this.isWhole(second(), right, words[1])
					),
					operator === ">>>"
						? module.f64.convert_u.i32(module.i32.shr_u(one, other))
						: module.f64.convert_s.i32(this.computeWords(operator, one, other)),
					slow
				),
				kind: "bits"
			});
		}
		const result = this.addLocal(binaryen.f64);
		// Only two numbers give one: anything else is a NaN, which stays one.
		return this.after(before, {
			expression: module.if(
				module.f64.eq(
					module.local.tee(
						result,
						this.compute(operator, first(), second()),
						binaryen.f64
					),
					this.get(result, "bits")
				),
				this.get(result, "bits"),
				slow
			),
			kind: "bits"
		});
	}

	/**
	 * @param {string} operator an operator of 32-bit integers but `>>>`
	 * @param {ExpressionRef} first an `i32`
	 * @param {ExpressionRef} second another
	 * @returns {ExpressionRef} the result, one too
	 */
	computeWords(operator, first, second) {
		const { i32 } = this.module;
		switch (operator) {
			case "&":
				return i32.and(first, second);
			case "|":
				return i32.or(first, second);
			case "^":
				return i32.xor(first, second);
			case "<<":
				return i32.shl(first, second);
		}
		return i32.shr_s(first, second);
	}

	/**
	 * @param {Code} code a binary operator of two numbers
	 * @returns {Emitted} it
	 */
	writeArithmetic(code) {
		const { module } = this;
		const { i32, i64 } = module;
		const { name: operator = "", items = [] } = code;
		const comparison = COMPARISONS.get(operator);
		const ranges = items.map((item) => this.rangeOf(item));
		const areWhole = ranges.every((range) => range !== undefined);
		const wanted = items.map((_item, i) =>
			areWhole || (BITWISE.has(operator) && ranges[i] !== undefined)
				? "long"
				: "number"
		);
		const { before, values } = this.operands(items, wanted);
		const [left, right] = values;
		if (BITWISE.has(operator)) {
			const [first, second] = values.map((value, i) =>
				wanted[i] === "long" ? i32.wrap(value) : this.toInt32(value)
			);
			if (operator === ">>>") {
				return this.after(before, {
					expression: i64.extend_u(i32.shr_u(first, second)),
					kind: "long"
				});
			}
			return this.after(before, {
				expression: this.computeWords(operator, first, second),
				kind: "int"
			});
		}
		if (comparison !== undefined) {
			return this.after(before, {
				expression: areWhole
					? operator === "<"
						? i64.lt_s(left, right)
						: operator === "<="
							? i64.le_s(left, right)
							: operator === ">"
								? i64.gt_s(left, right)
								: i64.ge_s(left, right)
					: this.compareNumbers(operator, left, right),
				kind: "bool"
			});
		}
		if (this.rangeOf(code) === undefined) {
			const [first, second] = areWhole
				? values.map((value) => module.f64.convert_s.i64(value))
				: values;
			return this.after(before, {
				expression: this.compute(operator, first, second),
				kind: "number"
			});
		}
		const isShort = ranges.every((range) => range && range[1] <= INT_RANGE[1]);
		return this.after(before, {
			expression:
				operator === "+"
					? i64.add(left, right)
					: operator === "-"
						? i64.sub(left, right)
						: operator === "*"
							? i64.mul(left, right)
							: isShort
								? i64.extend_u(i32.rem_u(i32.wrap(left), i32.wrap(right)))
								: this.remainderOf(left, right, ranges[1]),
			kind: "long"
		});
	}

	/**
	 * @param {ExpressionRef} left an `i64`, not negative
	 * @param {ExpressionRef} right another, not zero
	 * @param {Range | undefined} range what the second can be
	 * @returns {ExpressionRef} the remainder, by a short division when both are
	 */
	remainderOf(left, right, range) {
		const { module, binaryen } = this;
		const { i32, i64 } = module;
		if (range === undefined || range[1] > INT_RANGE[1]) {
			return i64.rem_u(left, right);
		}
		const first = this.addLocal(binaryen.i64);
		const second = this.addLocal(binaryen.i64);
		return module.block(
			null,
			[
				module.local.set(first, left),
				module.local.set(second, right),
				module.if(
					i64.lt_u(this.get(first), this.program.word(BigInt(4294967296))),
					i64.extend_u(
						i32.rem_u(i32.wrap(this.get(first)), i32.wrap(this.get(second)))
					),
					i64.rem_u(this.get(first), this.get(second))
				)
			],
			binaryen.i64
		);
	}

	/**
	 * @param {Code} code an equality of two operands
	 * @param {boolean} isStrict whether it is `===`, else `==`
	 * @returns {Emitted} whether they are equal
	 */
	writeEquals(code, isStrict) {
		const { module, binaryen } = this;
		const { items = [] } = code;
		const kinds = items.map((item) => this.kindOf(item));
		if (items.every((item) => this.rangeOf(item) !== undefined)) {
			const { before, values } = this.operands(items, ["long", "long"]);
			return this.after(before, {
				expression: module.i64.eq(values[0], values[1]),
				kind: "bool"
			});
		}
		if (isNumeric(kinds[0]) && isNumeric(kinds[1])) {
			const { before, values } = this.operands(items, ["number", "number"]);
			return this.after(before, {
				expression: module.f64.eq(values[0], values[1]),
				kind: "bool"
			});
		}
		const typed = this.writeTypeTest(items);
		if (typed !== null) return typed;
		const isEmpty = (/** @type {Code} */ { op }) =>
			op === "undefined" || op === "null";
		// Everything but a number is a NaN to it, equal to none.
		if (isStrict && kinds.some(isNumeric)) {
			const { before, values } = this.operands(items, ["bits", "bits"]);
			return this.after(before, {
				expression: module.f64.eq(values[0], values[1]),
				kind: "bool"
			});
		}
		const { before, values } = this.operands(items, ["value", "value"]);
		if (isEmpty(items[0]) || isEmpty(items[1])) {
			const other = isEmpty(items[0]) ? values[1] : values[0];
			return this.after(before, {
				expression: isStrict
					? module.i64.eq(values[0], values[1])
					: this.isNullish(other),
				kind: "bool"
			});
		}
		if (isStrict && (kinds[0] === "bool" || kinds[1] === "bool")) {
			return this.after(before, {
				expression: module.i64.eq(values[0], values[1]),
				kind: "bool"
			});
		}
		if (this.isCold) {
			return this.after(before, {
				expression: this.rarely(
					code,
					this.call(isStrict ? "strictEquals" : "looseEquals", values)
				),
				kind: "bool"
			});
		}
		const left = this.addLocal(binaryen.i64);
		const right = this.addLocal(binaryen.i64);
		before.push(
			module.local.set(left, values[0]),
			module.local.set(right, values[1])
		);
		if (isStrict && (items[0].op === "string" || items[1].op === "string")) {
			const isSecond = items[1].op === "string";
			const [value, text] = isSecond ? [left, right] : [right, left];
			const { index = 0 } = items[isSecond ? 1 : 0];
			// One of another length is another string.
			const mayBe = module.if(
				this.hasTag(this.get(value), STRING),
				module.i32.eq(
					module.i32.load(STRING_LENGTH, 4, module.i32.wrap(this.get(value))),
					this.int(this.program.program.strings[index].length)
				),
				this.int(0)
			);
			return this.after(before, {
				expression: module.if(
					module.i64.eq(this.get(left), this.get(right)),
					this.int(1),
					module.if(
						mayBe,
						this.call("isAtom", [this.get(value), this.get(text)]).expression,
						this.int(0)
					)
				),
				kind: "bool"
			});
		}
		const slow = this.rarely(
			code,
			this.call(isStrict ? "strictEquals" : "looseEquals", [
				this.get(left),
				this.get(right)
			])
		);
		return this.after(before, {
			expression: module.if(
				isStrict
					? this.isNumber(this.get(left))
					: module.i32.and(
							this.isNumber(this.get(left)),
							this.isNumber(this.get(right))
						),
				module.f64.eq(
					module.f64.reinterpret(this.get(left)),
					module.f64.reinterpret(this.get(right))
				),
				slow
			),
			kind: "bool"
		});
	}

	/**
	 * `typeof value === "string"` and the like, which only looks at the tag.
	 * @param {Code[]} items the operands of an equality
	 * @returns {Emitted | null} the test, `null` for any other equality
	 */
	writeTypeTest(items) {
		const [test, word] =
			items[1].op === "string" ? items : [items[1], items[0]];
		if (test.op !== "run" || test.name !== "typeOf" || word.op !== "string") {
			return null;
		}
		const [operand] = /** @type {Code[]} */ (test.items);
		const value = this.as(operand, "value");
		const { name = "" } = word;
		const tag = TYPE_TAGS.get(name);
		return {
			expression:
				name === "number"
					? this.isNumber(value)
					: name === "function"
						? this.call("isCallable", [value]).expression
						: tag !== undefined
							? this.hasTag(value, tag)
							: this.module.i64.eq(
									this.call("typeOf", [value]).expression,
									this.as(word, "value")
								),
			kind: "bool"
		};
	}

	/**
	 * @param {ExpressionRef} value a value
	 * @returns {ExpressionRef} whether it is `undefined` or `null`
	 */
	isNullish(value) {
		const { module, program } = this;
		return module.i64.lt_u(
			module.i64.sub(value, program.word(UNDEFINED)),
			program.word(BigInt(2))
		);
	}

	/**
	 * @param {Code} code a `run`: a function of the runtime and its arguments
	 * @returns {Emitted} the call
	 */
	writeRun(code) {
		const { name = "", items = [] } = code;
		const signature = this.program.runtime.signatures.get(name);
		if (signature === undefined) {
			throw new Error(`the runtime has no \`${name}\``);
		}
		if (name === "isNullish") {
			return {
				expression: this.isNullish(this.as(items[0], "value")),
				kind: "bool"
			};
		}
		if (name === "checkReady") return this.writeCheck(items);
		if (name === "keyFor") {
			return isNumeric(this.kindOf(items[1]))
				? this.write(items[1])
				: this.numberOr(items[1], (held) => ({
						expression: this.rarely(
							code,
							this.call(name, [this.as(items[0], "value"), held])
						),
						kind: "value"
					}));
		}
		const { before, values } = this.operands(items, signature.parameters);
		return this.after(before, this.call(name, values));
	}

	/**
	 * @param {Code[]} items a variable's value and its name
	 * @returns {Emitted} the value, once it is seen to be initialized
	 */
	writeCheck([variable, name]) {
		const { module, binaryen, program } = this;
		if (this.isCold) {
			return this.call("checkReady", [
				this.as(variable, "value"),
				this.as(name, "value")
			]);
		}
		const held = this.addLocal(binaryen.i64);
		return {
			expression: module.block(
				null,
				[
					module.local.set(held, this.as(variable, "value")),
					module.if(
						module.i64.eq(this.get(held), program.word(HOLE)),
						module.block(null, [
							module.drop(
								this.call("checkReady", [
									this.get(held),
									this.as(name, "value")
								]).expression
							),
							// It throws there: see `NEVER_RETURNS`.
							module.unreachable()
						])
					),
					this.get(held)
				],
				binaryen.i64
			),
			kind: "value"
		};
	}

	/**
	 * A library's `runtime.name(…)`.
	 * @param {string} name a function of the runtime, or an intrinsic's place
	 * @param {Code[]} items its arguments
	 * @returns {Emitted} the call
	 */
	writeIntrinsic(name, items) {
		if (name === "call") {
			const [callee, receiver, ...args] = items;
			return this.writeCall(callee, receiver, args, { name: "" });
		}
		if (name === "construct") return this.writeConstruct(items);
		if (name === "hole") {
			return { expression: this.program.word(HOLE), kind: "value" };
		}
		// The arguments of the function that calls, without an array of them.
		if (name === "argumentCount") {
			return {
				expression: this.module.local.get(COUNT, this.binaryen.i32),
				kind: "int"
			};
		}
		if (name === "argumentsFrom") {
			return {
				expression: this.module.i32.add(
					this.module.local.get(ARGS, this.binaryen.i32),
					this.module.i32.shl(this.as(items[0], "int"), this.int(3))
				),
				kind: "int"
			};
		}
		if (name === "argumentList") {
			return this.call("restArray", [
				this.module.local.get(COUNT, this.binaryen.i32),
				this.module.local.get(ARGS, this.binaryen.i32),
				this.as(items[0], "int")
			]);
		}
		const place = INTRINSICS[name];
		if (place !== undefined) {
			if (items.length === 0) return this.call("intrinsic", [this.int(place)]);
			return this.call("setIntrinsic", [
				this.int(place),
				this.as(items[0], "value")
			]);
		}
		const signature = this.program.runtime.signatures.get(name);
		if (
			signature !== undefined &&
			signature.parameters.length !== items.length
		) {
			throw new Error(
				`\`runtime.${name}\` takes ${signature.parameters.length} arguments, not ${items.length}, in ${this.lowered.name}`
			);
		}
		const made = this.writeRun({ op: "run", name, items });
		return made.kind === "none"
			? { expression: this.convert(made, "value"), kind: "value" }
			: made;
	}

	/**
	 * Stores values side by side in the frame, as a call's arguments are.
	 * @param {Code[]} items what gives them
	 * @returns {{ steps: ExpressionRef[], from: number }} what stores them, and the first one's place
	 */
	storeAll(items) {
		const from = this.depth;
		for (const _item of items) this.slot();
		const steps = items.map((item, i) => {
			const step = this.store(from + i, this.as(item, "value"));
			return this.stops.size > 0 && items.some((other) => this.hasStop(other))
				? this.guard(item, step)
				: step;
		});
		return { steps, from };
	}

	/**
	 * @param {Code | ExpressionRef} callee what is called, written already for the library's
	 * @param {Code | ExpressionRef} receiver what `this` is
	 * @param {Code[]} args its arguments
	 * @param {{ name: string } | null} source how the source names it, `null` for a callee known to be a function
	 * @returns {Emitted} the call
	 */
	writeCall(callee, receiver, args, source) {
		const { module, binaryen, program } = this;
		const from = this.depth;
		this.slot();
		this.slot();
		const stores = [callee, receiver].map((item, i) =>
			this.store(
				from + i,
				typeof item === "number" ? item : this.as(item, "value")
			)
		);
		/** @type {Code[]} */
		const codes = [callee, receiver, ...args].filter(
			(item) => typeof item !== "number"
		);
		const hasStop = codes.some((item) => this.hasStop(item));
		if (hasStop) {
			for (const [i, item] of [callee, receiver].entries()) {
				stores[i] = this.guard(
					typeof item === "number" ? null : item,
					stores[i]
				);
			}
		}
		const steps = [...stores];
		const argsFrom = this.depth;
		for (const _arg of args) this.slot();
		for (const [i, arg] of args.entries()) {
			const step = this.store(argsFrom + i, this.as(arg, "value"));
			steps.push(hasStop ? this.guard(arg, step) : step);
		}
		const load = (/** @type {number} */ slot) =>
			module.i64.load(slot * 8, 8, module.local.get(this.frame, binaryen.i32));
		if (this.isCold && source !== null) {
			steps.push(
				this.callOf(
					program.coldCall(),
					[
						load(from),
						load(from + 1),
						this.as(
							{ op: "string", index: this.stringIndex(source.name) },
							"value"
						),
						this.int(args.length),
						this.address(argsFrom)
					],
					binaryen.i64
				)
			);
			return {
				expression: module.block(null, steps, binaryen.i64),
				kind: "value"
			};
		}
		const held = this.addLocal(binaryen.i64);
		const cell = this.addLocal(binaryen.i32);
		steps.push(module.local.set(held, load(from)));
		if (source !== null) {
			steps.push(
				module.if(
					module.i32.eqz(
						module.if(
							this.hasTag(this.get(held), OBJECT),
							module.i32.and(
								module.i32.load16_u(2, 2, module.i32.wrap(this.get(held))),
								this.int(IS_CALLABLE)
							),
							this.int(0)
						)
					),
					this.call("failCall", [
						this.get(held),
						this.as(
							{
								op: "string",
								index: this.stringIndex(source.name)
							},
							"value"
						)
					]).expression
				)
			);
		}
		steps.push(
			module.local.set(cell, module.i32.wrap(this.get(held))),
			this.mark(
				module.call_indirect(
					program.names.table,
					this.placeOf(cell),
					[
						module.local.get(cell, binaryen.i32),
						load(from + 1),
						program.word(UNDEFINED),
						this.int(args.length),
						this.address(argsFrom)
					],
					program.signature,
					binaryen.i64
				)
			)
		);
		return {
			expression: module.block(null, steps, binaryen.i64),
			kind: "value"
		};
	}

	/**
	 * @param {number} cell the local with a function's cell
	 * @returns {ExpressionRef} the place in the table it is called through
	 */
	placeOf(cell) {
		const { module, program } = this;
		const own = module.i32.load(
			OBJECT_DATA,
			4,
			module.local.get(cell, this.binaryen.i32)
		);
		return program.names.isShared
			? module.if(
					module.i32.load(0, 4, this.int(IS_ABROAD)),
					module.i32.load(0, 4, this.int(CROSSING)),
					own
				)
			: own;
	}

	/**
	 * @param {number} index the function's place in the program
	 * @param {DirectShape} shape how it is called by its name
	 * @param {ExpressionRef} cell its cell
	 * @param {ExpressionRef} receiver what `this` is
	 * @param {(i: number, kind: Kind) => ExpressionRef} argument gives each argument
	 * @returns {Emitted} the call
	 */
	callDirect(index, shape, cell, receiver, argument) {
		const { program, writing } = this;
		if (program.siteFile !== -1 && writing !== null) {
			const callers = program.callers.get(index) || new Set();
			program.callers.set(
				index,
				callers.add(program.siteOf(this.lowered, writing))
			);
		}
		return {
			expression: this.callOf(
				this.program.directName(index),
				[
					cell,
					receiver,
					...shape.parameters.map((kind, i) => argument(i, kind))
				],
				this.typeOf(shape.returns)
			),
			kind: shape.returns
		};
	}

	/**
	 * @param {string} name a function of the module that may throw
	 * @param {ExpressionRef[]} args its arguments
	 * @param {Type} type what it returns
	 * @returns {ExpressionRef} the call
	 */
	callOf(name, args, type) {
		const { program, lowered, writing } = this;
		const helper = program.helpers.get(name);
		if (helper !== undefined && writing !== null) {
			helper.sites.add(program.siteOf(lowered, writing));
		}
		return this.mark(this.module.call(name, args, type));
	}

	/**
	 * A call of the one function a name can mean, by its name in the module.
	 * @param {LoweredFunction} target the function
	 * @param {DirectShape} shape how it is called
	 * @param {Code[]} items the callee, what `this` is, then the arguments
	 * @returns {Emitted} the call
	 */
	writeDirectCall(target, shape, items) {
		const { module, program, binaryen } = this;
		const [callee, receiver, ...args] = items;
		const { parameters, usesCallee } = shape;
		// So that a recursion without end reaches the stack's limit.
		this.needsFrame = true;
		// Taken before the arguments, which run after it is written.
		const slot = usesCallee ? this.slot() : -1;
		const { before, values } = this.operands(
			[receiver, ...args],
			["value", ...args.map((_arg, i) => parameters[i] || "none")]
		);
		const [held, ...given] = values;
		const extra = given.slice(parameters.length);
		const isWhole = extra.length === 0;
		const locals = isWhole
			? []
			: [held, ...given.slice(0, parameters.length)].map((value, i) => {
					const local = this.addLocal(
						this.typeOf(i === 0 ? "value" : parameters[i - 1])
					);
					before.push(module.local.set(local, value));
					return local;
				});
		before.push(...extra);
		/** @type {ExpressionRef} */
		let cell = this.int(0);
		if (usesCallee) {
			const local = this.addLocal(binaryen.i64);
			// The variable never changes, so it may be read first.
			before.unshift(
				this.store(
					slot,
					module.local.tee(local, this.as(callee, "value"), binaryen.i64)
				)
			);
			cell = module.i32.wrap(this.get(local));
		}
		return this.after(
			before,
			this.callDirect(
				target.index,
				shape,
				cell,
				isWhole ? held : this.get(locals[0]),
				(i, kind) =>
					i >= args.length
						? program.word(UNDEFINED)
						: isWhole
							? given[i]
							: this.get(locals[i + 1], kind)
			)
		);
	}

	/**
	 * @param {ExpressionRef} callee what is called
	 * @param {ExpressionRef} receiver what `this` is
	 * @param {string} name how the source names the callee
	 * @param {ExpressionRef[]} args its arguments, not more than `MOST_ARGUMENTS`
	 * @returns {Emitted} the call, through the runtime
	 */
	callMethod(callee, receiver, name, args) {
		const first = [
			callee,
			receiver,
			this.as({ op: "string", index: this.stringIndex(name) }, "value")
		];
		return args.length === MOST_ARGUMENTS
			? this.call("callMethod", [...first, this.int(args.length), ...args])
			: this.call(`callMethod${args.length}`, [...first, ...args]);
	}

	/**
	 * A call that is likely never run, through the runtime.
	 * @param {Code} code the call, its arguments in locals
	 * @returns {Emitted} it
	 */
	writeRareCall(code) {
		const { items = [], name = "" } = code;
		const [callee, receiver, ...args] = items.map((item) =>
			this.as(item, "value")
		);
		return {
			expression: this.rarely(
				code,
				this.callMethod(callee, receiver, name, args)
			),
			kind: "value"
		};
	}

	/**
	 * @param {ExpressionRef} value a value
	 * @param {LoweredFunction} target a function of the program
	 * @returns {ExpressionRef} whether it is one made of that
	 */
	isFunctionOf(value, target) {
		const { module, program, binaryen } = this;
		const { i32, i64 } = binaryen;
		const held = this.addLocal(i64);
		const cell = this.addLocal(i32);
		const at = () => module.local.get(cell, i32);
		return module.if(
			this.hasTag(module.local.tee(held, value, i64), OBJECT),
			module.block(
				null,
				[
					module.local.set(cell, module.i32.wrap(this.get(held))),
					module.i32.and(
						module.i32.eq(
							module.i32.load(OBJECT_DATA, 4, at()),
							this.int(target.index + program.names.tableBase)
						),
						module.i32.ne(
							module.i32.and(
								module.i32.load16_u(FLAGS, 2, at()),
								this.int(IS_CALLABLE)
							),
							this.int(0)
						)
					)
				],
				i32
			),
			this.int(0)
		);
	}

	/**
	 * @param {Code} code a `getter`: an object, a name and the function a type says its getter is
	 * @returns {ExpressionRef} the getter when it is that, else `undefined`
	 */
	writeGetter(code) {
		const { module, program, binaryen } = this;
		const { i32, i64 } = binaryen;
		const [object, key] = /** @type {Code[]} */ (code.items);
		const target = /** @type {LoweredFunction} */ (code.target);
		const cache = this.newCache();
		const held = this.addLocal(i64);
		const cell = this.addLocal(i32);
		return module.block(
			null,
			[
				module.local.set(held, this.as(object, "value")),
				module.if(
					module.if(
						module.i32.and(
							this.hasShape(held, cell, this.cached(cache, 8)),
							this.isInEpoch(cache)
						),
						module.i32.eq(
							module.i32.load(
								ACCESSOR_GETTER,
								4,
								module.i32.load(0, 4, this.cached(cache, 16))
							),
							this.cached(cache, 20)
						),
						this.int(0)
					),
					module.i64.or(
						module.i64.extend_u(this.cached(cache, 20)),
						program.word(OBJECT)
					),
					this.call("findGetter", [
						this.get(held),
						this.as(key, "value"),
						this.int(target.index + program.names.tableBase),
						this.cacheAt(cache)
					]).expression
				)
			],
			i64
		);
	}

	/**
	 * @param {Code} code a `readGetter`: an object, a name and the function a type says its getter is
	 * @returns {Emitted} the property's value
	 */
	writeReadGetter(code) {
		const { program } = this;
		const { target } = code;
		if (target === undefined || !program.direct.has(target) || this.isCold) {
			return this.writeGetMember(code);
		}
		this.needsFrame = true;
		const { before, values } = this.operands(
			/** @type {Code[]} */ (code.items),
			["value", "value"]
		);
		return this.after(before, {
			expression: this.callOf(
				program.getterReader(target),
				[...values, this.cacheAt(this.newCache())],
				this.binaryen.i64
			),
			kind: "value"
		});
	}

	/**
	 * A call of a method that is likely one function of the program, which its
	 * cache names: one test finds the method and that it is that.
	 * @param {LoweredFunction} target the function
	 * @param {Code[]} items the callee, what `this` is, then the arguments
	 * @param {string} name how the source names it
	 * @returns {Emitted} the call
	 */
	writeLikelyCall(target, items, name) {
		const { module, program, binaryen } = this;
		const { i32, i64 } = binaryen;
		const [member, receiver, ...args] = items;
		const [object, key] = /** @type {Code[]} */ (member.items);
		const shape = /** @type {DirectShape} */ (program.direct.get(target));
		const place = target.index + program.names.tableBase;
		this.needsFrame = true;
		const cache = this.newCache();
		// Where the method itself is kept.
		this.newCache();
		const held = this.addLocal(i64);
		const cell = this.addLocal(i32);
		const callee = this.addLocal(i64);
		const isIt = this.addLocal(i32);
		const known = () => module.i64.load(CACHE_BYTES, 8, this.cacheAt(cache));
		const isKnown = module.if(
			this.hasShape(held, cell, this.cached(cache, 8), this.isObject(object)),
			module.if(
				this.isInEpoch(cache),
				module.i64.eq(
					module.local.tee(
						callee,
						module.i64.load(0, 8, this.cached(cache, 16)),
						i64
					),
					known()
				),
				this.int(0)
			),
			this.int(0)
		);
		const find = module.block(null, [
			module.local.set(
				callee,
				this.rarely(
					member,
					this.call("findMethod", [
						this.get(held),
						this.as(key, "value"),
						this.int(place),
						this.cacheAt(cache)
					])
				)
			),
			module.local.set(
				isIt,
				module.i64.eq(
					this.get(callee),
					module.i64.load(0, 8, this.int(LIKELY_METHOD))
				)
			)
		]);
		/** @type {ExpressionRef[]} */
		const before = [
			module.local.set(held, this.as(object, "value")),
			module.if(isKnown, module.local.set(isIt, this.int(1)), find)
		];
		// The method may take itself off its object, and still be called.
		if (shape.usesCallee || args.some((arg) => this.collects(arg) !== NEVER)) {
			const slot = this.slot();
			before.push(this.store(slot, this.get(callee)));
			this.kept.push({ local: callee, slot, kind: "value" });
		}
		const operands = this.operands(
			[receiver, ...args],
			items.slice(1).map(() => "value")
		);
		before.push(...operands.before);
		const locals = operands.values.map((value) => {
			const local = this.addLocal(i64);
			before.push(module.local.set(local, value));
			return local;
		});
		const [self, ...given] = locals;
		const isDirect = program.names.isShared
			? // Called from another realm, it is not.
				module.i32.and(
					module.local.get(isIt, i32),
					module.i32.eqz(module.i32.load(0, 4, this.int(IS_ABROAD)))
				)
			: module.local.get(isIt, i32);
		return this.after(before, {
			expression: module.if(
				isDirect,
				this.convert(
					this.callDirect(
						target.index,
						shape,
						module.i32.wrap(this.get(callee)),
						this.get(self),
						(i) =>
							i < given.length ? this.get(given[i]) : program.word(UNDEFINED)
					),
					"value"
				),
				this.callMethod(
					this.get(callee),
					this.get(self),
					name,
					given.map((local) => this.get(local))
				).expression
			),
			kind: "value"
		});
	}

	/**
	 * A call of a method, tried on the built-in and the program's functions of
	 * that name before the table.
	 * @param {LoweredFunction[]} candidates those functions
	 * @param {Builtin | undefined} builtin the built-in method it likely is
	 * @param {Code[]} items the callee, what `this` is, then the arguments
	 * @param {string} name how the source names it
	 * @param {boolean=} isTyped whether a type says what it is called on
	 * @returns {Emitted} the call
	 */
	writeMethodCall(candidates, builtin, items, name, isTyped = false) {
		const { module, program, binaryen } = this;
		const { i32, i64 } = binaryen;
		// What the runtime calls takes a frame itself.
		if (candidates.length > 0 || !isTyped) this.needsFrame = true;
		const { before, values } = this.operands(
			items,
			items.map(() => "value")
		);
		const locals = values.map((value) => {
			const local = this.addLocal(i64);
			before.push(module.local.set(local, value));
			return local;
		});
		const [callee, receiver, ...args] = locals;
		const cell = this.addLocal(i32);
		const place = this.addLocal(i32);
		const argument = (/** @type {number} */ i) =>
			i < args.length ? this.get(args[i]) : program.word(UNDEFINED);
		const isKept = candidates.some(
			({ index }) =>
				/** @type {DirectShape} */ (
					program.direct.get(program.program.functions[index])
				).usesCallee
		);
		const slot = isKept ? this.slot() : -1;
		let made = this.callMethod(
			this.get(callee),
			this.get(receiver),
			name,
			args.map((arg) => this.get(arg))
		).expression;
		for (const { index } of candidates) {
			const shape = /** @type {DirectShape} */ (
				program.direct.get(program.program.functions[index])
			);
			const called = this.convert(
				this.callDirect(
					index,
					shape,
					module.local.get(cell, i32),
					this.get(receiver),
					argument
				),
				"value"
			);
			made = module.if(
				module.i32.eq(
					module.local.get(place, i32),
					this.int(index + program.names.tableBase)
				),
				shape.usesCallee
					? module.block(
							null,
							[this.store(slot, this.get(callee)), called],
							i64
						)
					: called,
				made
			);
		}
		if (builtin !== undefined) {
			made = this.tryBuiltin(builtin, callee, receiver, args, made);
		}
		if (candidates.length === 0) {
			return this.after(before, { expression: made, kind: "value" });
		}
		// A function's place in the table; `-1` for anything else.
		before.push(
			module.local.set(
				place,
				module.if(
					module.if(
						this.hasTag(this.get(callee), OBJECT),
						module.i32.and(
							module.i32.load16_u(
								FLAGS,
								2,
								module.local.tee(cell, module.i32.wrap(this.get(callee)), i32)
							),
							this.int(IS_CALLABLE)
						),
						this.int(0)
					),
					program.names.isShared
						? module.if(
								// Called from another realm, it is not.
								module.i32.load(0, 4, this.int(IS_ABROAD)),
								this.int(-1),
								module.i32.load(OBJECT_DATA, 4, module.local.get(cell, i32))
							)
						: module.i32.load(OBJECT_DATA, 4, module.local.get(cell, i32)),
					this.int(-1)
				)
			)
		);
		return this.after(before, { expression: made, kind: "value" });
	}

	/**
	 * A call of `charCodeAt` on what is said to be a string: the unit is read in
	 * place when it is one, all its units side by side.
	 * @param {Code[]} items the callee, what `this` is, then the position
	 * @param {string} name how the source names it
	 * @returns {Emitted} the call
	 */
	writeCodeAt(items, name) {
		const { module, program, binaryen } = this;
		const { i32, i64, f64 } = binaryen;
		const [, object, place] = items;
		const kind = this.indexKind(place);
		const callee = this.addLocal(i64);
		const isPlaced =
			place.op === "local" &&
			this.kinds[/** @type {number} */ (place.index)] === kind;
		const index = isPlaced
			? this.localOf(/** @type {number} */ (place.index))
			: this.addLocal(kind === "long" ? i64 : f64);
		// Most often both are in locals already: Binaryen is slow with many.
		const isHeld =
			object.op === "local" &&
			this.kinds[/** @type {number} */ (object.index)] === "value" &&
			!this.sets(place, /** @type {number} */ (object.index));
		const receiver = isHeld
			? this.localOf(/** @type {number} */ (object.index))
			: this.addLocal(i64);
		const get = (/** @type {number} */ local) => module.local.get(local, i32);
		const known = this.remembered.get(this.sourceOf(object));
		/** @type {ExpressionRef[]} */
		let before = [];
		// While the string is remembered its method is the built-in one, not read.
		const isSkipped = known !== undefined && this.collects(place) !== OFTEN;
		if (isSkipped) {
			const { value, count } = known;
			if (!isHeld) {
				before.push(module.local.set(receiver, this.as(object, "value")));
			}
			before.push(
				module.local.set(
					callee,
					module.if(
						module.i32.and(
							module.i64.eq(this.get(receiver), this.get(value)),
							module.i32.ne(get(count), this.int(0))
						),
						program.word(HOLE),
						this.as(items[0], "value")
					)
				)
			);
			const waiting = this.pending.length;
			this.pending.push(
				{ local: callee, kind: "value" },
				{ local: receiver, kind: "value" }
			);
			if (!isPlaced) {
				before.push(module.local.set(index, this.as(place, kind)));
			}
			this.pending.length = waiting;
		} else {
			const operands = this.operands(items, ["value", "value", kind]);
			({ before } = operands);
			before.push(module.local.set(callee, operands.values[0]));
			if (!isHeld) {
				before.push(module.local.set(receiver, operands.values[1]));
			}
			if (!isPlaced) before.push(module.local.set(index, operands.values[2]));
		}
		// A method the program put there may do anything.
		const otherwise = this.forgetting({
			expression: this.callOf(
				program.codeReader(),
				[
					this.get(callee),
					this.get(receiver),
					this.indexValue(index, kind),
					this.as({ op: "string", index: this.stringIndex(name) }, "value")
				],
				i64
			),
			kind: "value"
		}).expression;
		const at = this.sharedLocal("at", i32);
		const start =
			known === undefined ? this.sharedLocal("start", i32) : known.start;
		const loadLength = () =>
			module.i32.load(STRING_LENGTH, 4, module.i32.wrap(this.get(receiver)));
		const loadUnits = () =>
			module.local.tee(
				start,
				module.i32.load(STRING_FLAT, 4, module.i32.wrap(this.get(receiver))),
				i32
			);
		const isText = (/** @type {ExpressionRef} */ test) =>
			module.if(
				module.i32.and(test, this.isIntrinsic(callee, "STRING_CODE_AT")),
				this.isText(object)
					? this.int(1)
					: this.hasTag(this.get(receiver), STRING),
				this.int(0)
			);
		const unit = module.if(
			module.i32.eq(module.i32.load8_u(TEXT_WIDTH, 1, get(start)), this.int(1)),
			module.i32.load8_u(TEXT_UNITS, 1, module.i32.add(get(start), get(at))),
			module.i32.load16_u(
				TEXT_UNITS,
				2,
				module.i32.add(get(start), module.i32.shl(get(at), this.int(1)))
			)
		);
		const finish = (/** @type {ExpressionRef} */ test) =>
			this.after(before, {
				expression: module.if(
					test,
					this.convert({ expression: unit, kind: "int" }, "value"),
					otherwise
				),
				kind: "value"
			});
		if (known === undefined) {
			return finish(
				module.if(
					isText(this.wholeIndex(index, kind, at)),
					module.if(
						this.isBelow(index, kind, at, loadLength()),
						loadUnits(),
						this.int(0)
					),
					this.int(0)
				)
			);
		}
		const { value, count } = known;
		const isWhole = this.sharedLocal("isWhole", i32);
		before.push(module.local.set(isWhole, this.wholeIndex(index, kind, at)));
		const isBelow = () => this.isBelow(index, kind, at, get(count));
		const looks = module.if(
			isText(get(isWhole)),
			module.block(
				null,
				[
					module.local.set(value, this.get(receiver)),
					module.local.set(
						count,
						module.select(loadUnits(), loadLength(), this.int(0))
					),
					isBelow()
				],
				i32
			),
			this.int(0)
		);
		return finish(
			module.if(
				module.i32.and(
					module.i32.and(
						get(isWhole),
						module.i64.eq(this.get(receiver), this.get(value))
					),
					isBelow()
				),
				this.int(1),
				isSkipped
					? module.block(
							null,
							[
								module.if(
									module.i64.eq(this.get(callee), program.word(HOLE)),
									module.local.set(
										callee,
										module.i64.load(
											INTRINSICS.STRING_CODE_AT * 8,
											8,
											this.realm()
										)
									)
								),
								looks
							],
							i32
						)
					: looks
			)
		);
	}

	/**
	 * Each local makes Binaryen slower, so those set and read by one expression
	 * that runs none of the program's code are the same ones each time.
	 * @param {string} name what it is for
	 * @param {Type} type its type
	 * @returns {number} the local
	 */
	sharedLocal(name, type) {
		let local = this.shared.get(name);
		if (local === undefined) {
			local = this.addLocal(type);
			this.shared.set(name, local);
		}
		return local;
	}

	/**
	 * @param {number} index the local holding an index, any value but a `long` as an `f64`
	 * @param {"long" | "number" | "bits"} kind what it is
	 * @param {number} at the local it goes to as an `i32`
	 * @returns {ExpressionRef} whether it is one, which `isBelow` says of a `long`
	 */
	wholeIndex(index, kind, at) {
		const { module, binaryen } = this;
		const name = () => this.get(index, kind);
		return kind === "long"
			? module.block(
					null,
					[module.local.set(at, module.i32.wrap(name())), this.int(1)],
					binaryen.i32
				)
			: this.isWhole(name(), index, at);
	}

	/**
	 * @param {number} index the local holding an index `wholeIndex` has seen
	 * @param {"long" | "number" | "bits"} kind what it is
	 * @param {number} at the local with it as an `i32`
	 * @param {ExpressionRef} count how many elements there are
	 * @returns {ExpressionRef} whether it is the place of one
	 */
	isBelow(index, kind, at, count) {
		const { module, binaryen } = this;
		return kind === "long"
			? module.i64.lt_u(this.get(index, kind), module.i64.extend_u(count))
			: module.i32.lt_u(module.local.get(at, binaryen.i32), count);
	}

	/**
	 * @param {number} callee the local holding what is called
	 * @param {string} intrinsic the place of a built-in function
	 * @returns {ExpressionRef} whether it is that
	 */
	isIntrinsic(callee, intrinsic) {
		const { module } = this;
		return module.i64.eq(
			this.get(callee),
			module.i64.load(INTRINSICS[intrinsic] * 8, 8, this.realm())
		);
	}

	/**
	 * @param {Builtin} builtin a built-in method
	 * @param {number} callee the local holding what is called
	 * @param {number} receiver the local holding what `this` is
	 * @param {number[]} args the locals holding the arguments
	 * @param {ExpressionRef} otherwise the call as it is for any other function or case
	 * @returns {ExpressionRef} the call
	 */
	tryBuiltin({ intrinsic, quick, number }, callee, receiver, args, otherwise) {
		const { module, program, binaryen } = this;
		const { i32, i64 } = binaryen;
		const isIt = this.isIntrinsic(callee, intrinsic);
		if (number !== undefined) {
			const compute =
				/** @type {(...values: ExpressionRef[]) => ExpressionRef} */ (
					/** @type {Record<string, unknown>} */ (
						/** @type {unknown} */ (module.f64)
					)[number]
				);
			return module.if(
				args.reduce(
					(test, arg) => module.i32.and(test, this.isNumber(this.get(arg))),
					isIt
				),
				module.i64.reinterpret(
					compute(...args.map((arg) => module.f64.reinterpret(this.get(arg))))
				),
				otherwise
			);
		}
		const name = /** @type {string} */ (quick);
		const count = /** @type {RuntimeSignature} */ (
			program.runtime.signatures.get(name)
		).parameters.length;
		if (name === "quickCodeAt") {
			const unit = this.addLocal(i32);
			return module.if(
				module.i32.ge_s(
					module.local.tee(
						unit,
						module.if(
							module.i32.and(isIt, this.hasTag(this.get(receiver), STRING)),
							this.call(name, [
								this.get(receiver),
								module.f64.reinterpret(this.get(args[0]))
							]).expression,
							this.int(-1)
						),
						i32
					),
					this.int(0)
				),
				this.convert(
					{ expression: module.local.get(unit, i32), kind: "int" },
					"value"
				),
				otherwise
			);
		}
		const made = this.addLocal(i64);
		return module.if(
			module.i64.ne(
				module.local.tee(
					made,
					module.if(
						isIt,
						this.call(name, [
							this.get(receiver),
							...Array.from({ length: count - 1 }, (_, i) =>
								i < args.length ? this.get(args[i]) : program.word(UNDEFINED)
							)
						]).expression,
						program.word(HOLE)
					),
					i64
				),
				program.word(HOLE)
			),
			this.get(made),
			otherwise
		);
	}

	/**
	 * `new` of a class known to be, whose constructor is called by its name.
	 * @param {LoweredFunction} target its constructor
	 * @param {DirectShape} shape how that is called
	 * @param {Code[]} items the class, `new.target`, then the arguments
	 * @returns {Emitted} the object made
	 */
	writeDirectConstruct(target, shape, items) {
		const { module, program, binaryen } = this;
		const { i64 } = binaryen;
		const [callee, , ...args] = items;
		this.needsFrame = true;
		const { before, values } = this.operands(
			[callee, ...args],
			[callee, ...args].map(() => "value")
		);
		const [held, ...locals] = values.map((value) => {
			const local = this.addLocal(i64);
			before.push(module.local.set(local, value));
			return local;
		});
		const made = this.addLocal(i64);
		const from = this.slot();
		before.push(
			this.store(from, this.get(held)),
			module.local.set(
				made,
				this.call("createInstance", [
					this.get(held),
					this.cacheAt(this.newCache())
				]).expression
			),
			this.store(this.slot(), this.get(made))
		);
		const result = this.callDirect(
			target.index,
			shape,
			module.i32.wrap(this.get(held)),
			this.get(made),
			(i) => (i < locals.length ? this.get(locals[i]) : program.word(UNDEFINED))
		);
		let givesObject = false;
		visit(target.code, ({ op, items: [value] = [] }) => {
			if (op === "return" && value.op !== "undefined") givesObject = true;
		});
		if (!givesObject) {
			before.push(module.drop(result.expression));
			return this.after(before, { expression: this.get(made), kind: "value" });
		}
		const given = this.addLocal(i64);
		before.push(module.local.set(given, this.convert(result, "value")));
		return this.after(before, {
			expression: module.if(
				this.hasTag(this.get(given), OBJECT),
				this.get(given),
				this.get(made)
			),
			kind: "value"
		});
	}

	/**
	 * @param {string} text a literal of the program, added when it has none
	 * @returns {number} its place among them
	 */
	stringIndex(text) {
		const index = this.program.literals.get(text);
		if (index === undefined) throw new Error(`no literal for ${text}`);
		return index;
	}

	/**
	 * @param {Code[]} items what `new` is given, `new.target`, then the arguments
	 * @param {string=} name how the source names what it is given
	 * @returns {Emitted} the object made
	 */
	writeConstruct(items, name = "") {
		const { module, binaryen } = this;
		const { steps, from } = this.storeAll(items);
		const load = (/** @type {number} */ slot) =>
			module.i64.load(slot * 8, 8, module.local.get(this.frame, binaryen.i32));
		return this.after(
			steps,
			this.call("construct", [
				load(from),
				load(from + 1),
				this.int(items.length - 2),
				this.address(from + 2),
				name === "" ? this.int(0) : this.cacheAt(this.stringIndex(name) * 8)
			])
		);
	}

	/**
	 * @returns {ExpressionRef} where the table of intrinsics is, which each realm has its own of
	 */
	realm() {
		return this.module.i32.load(0, 4, this.int(INTRINSICS_AT));
	}

	/**
	 * @param {Code} code a `global`
	 * @returns {Emitted} the variable's value
	 */
	writeGlobal(code) {
		const { module, binaryen, program } = this;
		const { items = [], isValue = false } = code;
		const held = this.addLocal(binaryen.i64);
		const cache = this.newCache();
		const slow = module.block(
			null,
			[
				module.if(
					module.i64.eq(
						module.local.tee(
							held,
							this.rarely(
								code,
								this.call("getGlobal", [
									this.as(items[0], "value"),
									this.cacheAt(cache)
								])
							),
							binaryen.i64
						),
						program.word(HOLE)
					),
					isValue
						? this.call("fail", [
								this.int(FAIL_NOT_DEFINED),
								this.as(items[0], "value"),
								program.word(UNDEFINED)
							]).expression
						: module.local.set(held, program.word(UNDEFINED))
				),
				this.get(held)
			],
			binaryen.i64
		);
		if (this.isCold) return { expression: slow, kind: "value" };
		return {
			expression: module.if(
				module.i32.and(
					module.i32.eq(this.cached(cache, 8), this.realm()),
					this.isInEpoch(cache)
				),
				module.i64.load(0, 8, this.cached(cache, 16)),
				slow
			),
			kind: "value"
		};
	}

	/**
	 * @param {number} cache where an inline cache is
	 * @returns {ExpressionRef} whether what it knows of prototypes still holds
	 */
	isInEpoch(cache) {
		const { module } = this;
		return module.i32.eq(
			this.cached(cache, 12),
			module.i32.load(0, 4, this.int(EPOCH))
		);
	}

	/**
	 * @param {number} held the local holding a value
	 * @param {number} cell the local its cell goes to
	 * @param {ExpressionRef} shape a shape
	 * @param {boolean=} isObject whether it is known to be an object
	 * @returns {ExpressionRef} whether it is an object with that shape
	 */
	hasShape(held, cell, shape, isObject = false) {
		const { module, binaryen } = this;
		const test = module.i32.eq(
			module.i32.load(
				OBJECT_SHAPE,
				4,
				module.local.tee(cell, module.i32.wrap(this.get(held)), binaryen.i32)
			),
			shape
		);
		return isObject
			? test
			: module.if(this.hasTag(this.get(held), OBJECT), test, this.int(0));
	}

	/**
	 * @param {number} cell the local holding an object's cell
	 * @param {number} cache where an inline cache is
	 * @returns {ExpressionRef} where the slot it knows of is
	 */
	slotOf(cell, cache) {
		const { module, binaryen } = this;
		return module.i32.add(
			module.i32.load(OBJECT_SLOTS, 4, module.local.get(cell, binaryen.i32)),
			this.cached(cache, 4)
		);
	}

	/**
	 * @param {Code} code a `getMember`: an object and a name
	 * @returns {Emitted} the property's value
	 */
	writeGetMember(code) {
		const { module, binaryen } = this;
		// Of what is called, a prototype likely has it.
		const { items = [], isMethod = false } = code;
		if (this.isTextLength(code.op, items)) {
			return {
				expression: module.i32.load(
					STRING_LENGTH,
					4,
					module.i32.wrap(this.as(items[0], "value"))
				),
				kind: "int"
			};
		}
		const cache = this.newCache();
		if (this.isCold) {
			const made = this.call(
				items[1].name === "length" ? "getLength" : "getCached",
				[
					this.as(items[0], "value"),
					this.as(items[1], "value"),
					this.cacheAt(cache)
				]
			);
			return { expression: this.rarely(code, made), kind: "value" };
		}
		const held = this.addLocal(binaryen.i64);
		if (items[1].name === "length" && code.type === "string") {
			return {
				expression: module.if(
					this.hasTag(
						module.local.tee(held, this.as(items[0], "value"), binaryen.i64),
						STRING
					),
					this.convert(
						{
							expression: module.i32.load(
								STRING_LENGTH,
								4,
								module.i32.wrap(this.get(held))
							),
							kind: "int"
						},
						"value"
					),
					this.rarely(
						code,
						this.call("getLength", [
							this.get(held),
							this.as(items[1], "value"),
							this.cacheAt(cache)
						])
					)
				),
				kind: "value"
			};
		}
		const cell = this.addLocal(binaryen.i32);
		if (items[1].name === "length") {
			return {
				expression: module.if(
					module.if(
						this.hasTag(
							module.local.tee(held, this.as(items[0], "value"), binaryen.i64),
							OBJECT
						),
						module.i32.eq(
							module.i32.load(
								OBJECT_CLASS,
								4,
								module.local.tee(
									cell,
									module.i32.wrap(this.get(held)),
									binaryen.i32
								)
							),
							this.int(CLASS_ARRAY)
						),
						this.int(0)
					),
					module.i64.load(OBJECT_DATA, 8, module.local.get(cell, binaryen.i32)),
					this.rarely(
						code,
						this.call("getLength", [
							this.get(held),
							this.as(items[1], "value"),
							this.cacheAt(cache)
						])
					)
				),
				kind: "value"
			};
		}
		const { name = "" } = items[1];
		// The cache of a string's method has its realm's for a shape.
		const isText = () => {
			const isCached = module.i32.eq(
				this.cached(cache, 8),
				module.i32.add(this.realm(), this.int(1))
			);
			return this.isText(items[0])
				? isCached
				: module.i32.and(this.hasTag(this.get(held), STRING), isCached);
		};
		const hasShape = () =>
			this.hasShape(
				held,
				cell,
				this.cached(cache, isMethod ? 8 : 0),
				this.isObject(items[0])
			);
		const isKnown =
			isMethod && name === "charCodeAt"
				? isText()
				: isMethod && TEXT_METHODS.has(name)
					? module.if(isText(), this.int(1), hasShape())
					: hasShape();
		return {
			expression: module.block(
				null,
				[
					module.local.set(held, this.as(items[0], "value")),
					module.if(
						isMethod ? module.i32.and(isKnown, this.isInEpoch(cache)) : isKnown,
						module.i64.load(
							0,
							8,
							isMethod ? this.cached(cache, 16) : this.slotOf(cell, cache)
						),
						code.mayLack && !isMethod
							? this.readLacked(code, held, cell, cache)
							: this.rarely(
									code,
									this.call("getCached", [
										this.get(held),
										this.as(items[1], "value"),
										this.cacheAt(cache)
									])
								)
					)
				],
				binaryen.i64
			),
			kind: "value"
		};
	}

	/**
	 * @param {Code} code a `getMember` of a property the object may be without
	 * @param {number} held the local holding the object, which has not the shape of one with it
	 * @param {number} cell the local its cell goes to
	 * @param {number} cache where its inline cache is
	 * @returns {ExpressionRef} what the object's prototypes have, most likely nothing
	 */
	readLacked(code, held, cell, cache) {
		const { module } = this;
		return module.if(
			module.i32.and(
				this.hasShape(
					held,
					cell,
					this.cached(cache, 8),
					this.isObject(/** @type {Code[]} */ (code.items)[0])
				),
				this.isInEpoch(cache)
			),
			module.i64.load(0, 8, this.cached(cache, 16)),
			this.rarely(
				code,
				this.call("getCached", [
					this.get(held),
					this.as(/** @type {Code[]} */ (code.items)[1], "value"),
					this.cacheAt(cache)
				])
			)
		);
	}

	/**
	 * @param {Code} code what gives a value that is stored
	 * @returns {"bits" | "value"} how it is best held until then
	 */
	storedKind(code) {
		const { op, index = 0 } = code;
		return isArithmetic(code) ||
			isNumeric(this.kindOf(code)) ||
			(op === "local" && this.kinds[index] === "bits")
			? "bits"
			: "value";
	}

	/**
	 * @param {number} local the local holding a value
	 * @param {"bits" | "long" | "value"} kind how it does
	 * @returns {ExpressionRef} the value
	 */
	storedValue(local, kind) {
		return this.convert({ expression: this.get(local, kind), kind }, "value");
	}

	/**
	 * @param {number} cell the local holding a cell that is given a value
	 * @param {Code=} code what gives the value; a number is no cell to keep alive
	 * @returns {ExpressionRef} what tells the collector of an old one: see `touch` of `cells.js`
	 */
	touch(cell, code) {
		const { module, binaryen } = this;
		if (code !== undefined && isNumeric(this.kindOf(code))) return module.nop();
		const get = () => module.local.get(cell, binaryen.i32);
		const test = module.i32.load8_u(MARK, 1, get());
		if (this.isCold) {
			return module.if(test, this.call("remember", [get()]).expression);
		}
		const next = this.sharedLocal("next", binaryen.i32);
		const read = () => module.local.get(next, binaryen.i32);
		const isLast = module.i32.lt_u(
			read(),
			module.i32.load(0, 4, this.int(REMEMBERED_END))
		);
		return module.if(
			test,
			module.block(null, [
				module.i32.store8(MARK, 1, get(), this.int(0)),
				module.local.set(
					next,
					module.i32.load(0, 4, this.int(REMEMBERED_NEXT))
				),
				module.i32.store(0, 4, read(), get()),
				module.i32.store(
					0,
					4,
					this.int(REMEMBERED_NEXT),
					module.i32.add(read(), module.i32.shl(isLast, this.int(2)))
				)
			])
		);
	}

	/**
	 * @param {ExpressionRef} address an address
	 * @param {number} local the local holding a value
	 * @param {"bits" | "long" | "value"} kind how it does
	 * @returns {ExpressionRef} what stores the value there
	 */
	storeAt(address, local, kind) {
		const { module } = this;
		return kind === "bits"
			? module.f64.store(0, 8, address, this.get(local, kind))
			: module.i64.store(0, 8, address, this.storedValue(local, kind));
	}

	/**
	 * @param {Code} code a `setMember`
	 * @returns {Emitted} it
	 */
	writeSetMember(code) {
		const { module, binaryen } = this;
		const { items = [], isValue = false, isAdding = false } = code;
		if (this.isCold) {
			const { before, values } = this.operands(items, [
				"value",
				"value",
				"value"
			]);
			const made = this.call("setCached", [
				...values,
				this.int(isValue ? 1 : 0),
				this.cacheAt(this.newCache())
			]);
			return this.after(before, {
				expression: this.rarely(code, made),
				kind: "none"
			});
		}
		const kind = this.storedKind(items[2]);
		const { before, values } = this.operands(items, ["value", "value", kind]);
		const held = this.addLocal(binaryen.i64);
		const value = this.addLocal(this.typeOf(kind));
		const cell = this.addLocal(binaryen.i32);
		const cache = this.newCache();
		const test = this.hasShape(
			held,
			cell,
			this.cached(cache, isAdding ? 8 : 0),
			this.isObject(items[0])
		);
		return {
			expression: module.block(null, [
				...before,
				module.local.set(held, values[0]),
				module.local.set(value, values[2]),
				module.if(
					isAdding ? module.i32.and(test, this.canGrow(cell, cache)) : test,
					module.block(null, [
						this.touch(cell, items[2]),
						isAdding
							? this.grow(cell, cache, value, kind)
							: this.storeAt(this.slotOf(cell, cache), value, kind)
					]),
					this.rarely(
						code,
						this.call("setCached", [
							this.get(held),
							values[1],
							this.storedValue(value, kind),
							this.int(isValue ? 1 : 0),
							this.cacheAt(cache)
						])
					)
				)
			]),
			kind: "none"
		};
	}

	/**
	 * @param {number} cell the local holding an object's cell
	 * @param {number} cache where the cache of a write that adds a property is
	 * @returns {ExpressionRef} whether the object can take it in place
	 */
	canGrow(cell, cache) {
		const { module, binaryen } = this;
		const object = () => module.local.get(cell, binaryen.i32);
		return module.i32.and(
			module.i32.and(
				this.isInEpoch(cache),
				module.i32.eqz(
					module.i32.and(
						module.i32.load16_u(FLAGS, 2, object()),
						this.int(IS_PROTOTYPE)
					)
				)
			),
			module.i32.lt_u(
				this.cached(cache, 16),
				module.i32.shl(
					module.i32.load(OBJECT_SLOT_CAPACITY, 4, object()),
					this.int(3)
				)
			)
		);
	}

	/**
	 * @param {number} cell the local holding an object's cell
	 * @param {number} cache where the cache of a write that adds a property is
	 * @param {number} value the local holding the property's value
	 * @param {"bits" | "value"} kind how it does
	 * @returns {ExpressionRef} what adds it
	 */
	grow(cell, cache, value, kind) {
		const { module, binaryen } = this;
		const object = () => module.local.get(cell, binaryen.i32);
		return module.block(null, [
			this.storeAt(
				module.i32.add(
					module.i32.load(OBJECT_SLOTS, 4, object()),
					this.cached(cache, 16)
				),
				value,
				kind
			),
			module.i32.store(OBJECT_SHAPE, 4, object(), this.cached(cache, 20))
		]);
	}

	/**
	 * What finds an element that can be read and written in place, by an index
	 * that is a number.
	 * @param {number} held the local holding the object
	 * @param {{ local: number, kind: "long" | "number" | "bits" }} index the local holding the index, and what it is
	 * @param {ExpressionRef} otherwise what gives the element, or sets it, any other way
	 * @param {(place: number, element: number, object: number) => ExpressionRef} make what is done with it, given the locals holding its address, what is there and the object
	 * @param {(cell: ExpressionRef, at: ExpressionRef, done: string) => ExpressionRef} view what leaves with that done to a typed array's element
	 * @param {Type} type what each gives
	 * @param {boolean} isObject whether the object is known to be one
	 * @returns {ExpressionRef} that
	 */
	atElement(held, index, otherwise, make, view, type, isObject) {
		const { module, binaryen, program } = this;
		const { i32, i64 } = binaryen;
		const cell = this.addLocal(i32);
		const at = this.addLocal(i32);
		const element = this.addLocal(i64);
		const slow = this.program.label();
		const done = this.program.label();
		const get = (/** @type {number} */ local) => module.local.get(local, i32);
		const leaveUnless = (/** @type {ExpressionRef} */ test) =>
			module.br_if(slow, module.i32.eqz(test));
		const made = make(at, element, cell);
		const count = module.i32.load(
			ELEMENT_COUNT,
			4,
			module.local.tee(cell, module.i32.wrap(this.get(held)), i32)
		);
		return module.block(
			done,
			[
				module.block(slow, [
					...(isObject
						? []
						: [leaveUnless(this.hasTag(this.get(held), OBJECT))]),
					leaveUnless(this.wholeIndex(index.local, index.kind, at)),
					module.if(
						module.i32.eqz(this.isBelow(index.local, index.kind, at, count)),
						module.block(null, [
							...(index.kind !== "long"
								? []
								: [
										leaveUnless(
											module.i64.eq(
												module.i64.extend_s(get(at)),
												this.get(index.local, "long")
											)
										)
									]),
							leaveUnless(
								module.i32.and(
									module.i32.load16_u(FLAGS, 2, get(cell)),
									this.int(IS_VIEW)
								)
							),
							view(get(cell), get(at), done),
							module.br(slow)
						])
					),
					module.br_if(
						slow,
						module.i32.and(
							module.i32.load16_u(FLAGS, 2, get(cell)),
							this.int(HAS_HOOKS)
						)
					),
					module.local.set(
						at,
						module.i32.add(
							module.i32.load(ELEMENTS, 4, get(cell)),
							module.i32.shl(get(at), this.int(3))
						)
					),
					// A hole, or in `arguments` what stands for a parameter.
					module.br_if(
						slow,
						module.i64.le_u(
							module.i64.sub(
								module.local.tee(element, module.i64.load(0, 8, get(at)), i64),
								program.word(HOLE)
							),
							program.word(BigInt(0xffffffff))
						)
					),
					type === binaryen.none
						? module.block(null, [made, module.br(done)])
						: module.br(done, undefined, made)
				]),
				otherwise
			],
			type
		);
	}

	/**
	 * @param {Code} code an index
	 * @returns {"long" | "number" | "bits"} what it is best taken as
	 */
	indexKind(code) {
		return this.rangeOf(code) !== undefined
			? "long"
			: isNumeric(this.kindOf(code))
				? "number"
				: "bits";
	}

	/**
	 * @param {number} index the local holding an index, any value but a `long` as an `f64`
	 * @param {"long" | "number" | "bits"} kind what it is
	 * @returns {ExpressionRef} it as a value
	 */
	indexValue(index, kind) {
		return kind === "long"
			? this.convert({ expression: this.get(index, kind), kind }, "value")
			: this.module.i64.reinterpret(this.get(index, "number"));
	}

	/**
	 * @param {Code} code a `getIndex`: an object and an index
	 * @param {boolean} wantsBits whether to give it as an `f64`
	 * @returns {Emitted} the element
	 */
	writeGetIndex(code, wantsBits) {
		const { module, binaryen } = this;
		const { items = [] } = code;
		if (this.isCold) {
			const { before, values } = this.operands(items, ["value", "value"]);
			return this.after(before, {
				expression: this.rarely(code, this.call("getValue", values)),
				kind: "value"
			});
		}
		const kind = this.indexKind(items[1]);
		const { before, values } = this.operands(items, ["value", kind]);
		const held = this.addLocal(binaryen.i64);
		const index = {
			local: this.addLocal(kind === "long" ? binaryen.i64 : binaryen.f64),
			kind
		};
		before.push(module.local.set(held, values[0]));
		before.push(module.local.set(index.local, values[1]));
		const slow = this.rarely(
			code,
			this.call(code.type === "array" ? "quickElement" : "getValue", [
				this.get(held),
				this.indexValue(index.local, kind)
			])
		);
		const layout = ELEMENT_LAYOUTS.get(code.type || "");
		if (layout !== undefined) {
			return this.after(before, {
				expression: this.inView(
					/** @type {string} */ (code.type),
					held,
					index,
					(place) => this.convert(this.readElement(layout, place), "value"),
					slow,
					this.sourceOf(items[0])
				),
				kind: "value"
			});
		}
		return this.after(before, {
			expression: this.atElement(
				held,
				index,
				wantsBits ? this.toBits(slow) : slow,
				(place, element) =>
					wantsBits
						? module.f64.load(0, 8, module.local.get(place, binaryen.i32))
						: this.get(element),
				(cell, at, done) => {
					const { expression } = this.call("viewGet", [cell, at]);
					return module.br(
						done,
						undefined,
						wantsBits ? this.toBits(expression) : expression
					);
				},
				wantsBits ? binaryen.f64 : binaryen.i64,
				this.isObject(items[0])
			),
			kind: wantsBits ? "bits" : "value"
		});
	}

	/**
	 * @param {Code} code a `setIndex`
	 * @returns {Emitted} it
	 */
	writeSetIndex(code) {
		const { module, binaryen } = this;
		const { items = [], isValue = false } = code;
		if (this.isCold) {
			const { before, values } = this.operands(items, [
				"value",
				"value",
				"value"
			]);
			const made = this.call("setValue", [
				...values,
				this.int(isValue ? 1 : 0)
			]);
			return this.after(before, {
				expression: this.rarely(code, made),
				kind: "none"
			});
		}
		const kind = this.indexKind(items[1]);
		const layout = ELEMENT_LAYOUTS.get(code.type || "");
		const range = this.rangeOf(items[2]);
		const isWhole =
			layout !== undefined && range !== undefined && range[1] <= FARTHEST;
		const stored = isWhole ? "long" : this.storedKind(items[2]);
		const { before, values } = this.operands(items, ["value", kind, stored]);
		const held = this.addLocal(binaryen.i64);
		const index = {
			local: this.addLocal(kind === "long" ? binaryen.i64 : binaryen.f64),
			kind
		};
		const value = this.addLocal(this.typeOf(stored));
		before.push(module.local.set(held, values[0]));
		before.push(module.local.set(index.local, values[1]));
		before.push(module.local.set(value, values[2]));
		if (layout !== undefined) {
			return this.after(before, {
				expression: this.writeViewElement(
					code,
					layout,
					held,
					index,
					value,
					stored
				),
				kind: "none"
			});
		}
		return this.after(before, {
			expression: this.atElement(
				held,
				index,
				this.rarely(
					code,
					this.call("setValue", [
						this.get(held),
						this.indexValue(index.local, kind),
						this.storedValue(value, stored),
						this.int(isValue ? 1 : 0)
					])
				),
				(place, element, object) =>
					module.block(null, [
						this.touch(object, items[2]),
						this.storeAt(module.local.get(place, binaryen.i32), value, stored)
					]),
				(cell, at, done) =>
					module.br_if(
						done,
						this.call("viewSet", [cell, at, this.storedValue(value, stored)])
							.expression
					),
				binaryen.none,
				this.isObject(items[0])
			),
			kind: "none"
		});
	}

	/**
	 * What reads or writes an element of a typed array in place, once it is seen
	 * to be of the class its type says, its buffer to be there for good, and the
	 * index to be one it has.
	 * @param {string} type the class
	 * @param {number} held the local holding the array
	 * @param {{ local: number, kind: "long" | "number" | "bits" }} index the local holding the index, and what it is
	 * @param {(place: ExpressionRef) => ExpressionRef} make what is done with the element, given its address
	 * @param {ExpressionRef} otherwise what does it any other way
	 * @param {string} key what gives the array, as `sourceOf` names it
	 * @returns {ExpressionRef} that
	 */
	inView(type, held, index, make, otherwise, key) {
		const { module, binaryen } = this;
		const { i32 } = binaryen;
		const at = this.sharedLocal("at", i32);
		const cell = this.sharedLocal("cell", i32);
		const buffer = this.sharedLocal("buffer", i32);
		const known = this.remembered.get(key);
		const { size } = /** @type {{ size: number }} */ (
			ELEMENT_LAYOUTS.get(type)
		);
		const get = (/** @type {number} */ local) => module.local.get(local, i32);
		const isOfClass = module.if(
			this.hasTag(this.get(held), OBJECT),
			module.i32.eq(
				module.i32.load(
					OBJECT_CLASS,
					4,
					module.local.tee(cell, module.i32.wrap(this.get(held)), i32)
				),
				this.int(/** @type {number} */ (TYPED_ARRAYS.get(type)))
			),
			this.int(0)
		);
		// A buffer that neither grows nor has gone has all its views show.
		const isWhole = () =>
			module.i32.and(
				module.i32.eq(
					module.i32.load(
						BUFFER_MAXIMUM,
						4,
						module.local.tee(
							buffer,
							module.i32.load(VIEW_CELL, 4, get(cell)),
							i32
						)
					),
					this.int(-1)
				),
				module.i32.eqz(
					module.i32.and(
						module.i32.load16_u(FLAGS, 2, get(buffer)),
						this.int(IS_DETACHED | IS_IMMUTABLE)
					)
				)
			);
		const loadCount = () => module.i32.load(VIEW_LENGTH, 4, get(cell));
		const loadStart = () =>
			module.i32.add(
				module.i32.load(BUFFER_BYTES, 4, get(buffer)),
				module.i32.load(VIEW_OFFSET, 4, get(cell))
			);
		const placeFrom = (/** @type {ExpressionRef} */ start) =>
			module.i32.add(
				start,
				size === 1
					? get(at)
					: module.i32.shl(get(at), this.int(size === 2 ? 1 : 2))
			);
		const isIndex = this.wholeIndex(index.local, index.kind, at);
		const isBelow = (/** @type {ExpressionRef} */ most) =>
			this.isBelow(index.local, index.kind, at, most);
		if (known === undefined) {
			return module.if(
				module.if(
					module.if(isIndex, isOfClass, this.int(0)),
					module.i32.and(isWhole(), isBelow(loadCount())),
					this.int(0)
				),
				make(placeFrom(loadStart())),
				otherwise
			);
		}
		const { value, start, count } = known;
		const looks = module.if(
			isOfClass,
			module.block(
				null,
				[
					module.local.set(value, this.get(held)),
					module.local.set(
						count,
						module.select(isWhole(), loadCount(), this.int(0))
					),
					module.local.set(start, loadStart()),
					isBelow(get(count))
				],
				i32
			),
			this.int(0)
		);
		return module.if(
			module.if(
				isIndex,
				module.if(
					module.i32.and(
						module.i64.eq(this.get(held), this.get(value)),
						isBelow(get(count))
					),
					this.int(1),
					looks
				),
				this.int(0)
			),
			make(placeFrom(get(start))),
			otherwise
		);
	}

	/**
	 * @param {{ size: 1 | 2 | 4, isSigned: boolean }} layout what the elements of a typed array are
	 * @param {ExpressionRef} place an element's address
	 * @returns {Emitted} the number there
	 */
	readElement({ size, isSigned }, place) {
		const { module } = this;
		if (size === 4) {
			const expression = module.i32.load(0, 4, place);
			return isSigned
				? { expression, kind: "int" }
				: { expression: module.i64.extend_u(expression), kind: "long" };
		}
		const name = /** @type {const} */ (
			`load${size === 1 ? 8 : 16}_${isSigned ? "s" : "u"}`
		);
		return { expression: module.i32[name](0, size, place), kind: "int" };
	}

	/**
	 * @param {Code} code a `setIndex` of what is said to be a typed array
	 * @param {{ size: 1 | 2 | 4, isSigned: boolean }} layout what its elements are
	 * @param {number} held the local holding the array
	 * @param {{ local: number, kind: "long" | "number" | "bits" }} index the local holding the index, and what it is
	 * @param {number} value the local holding the value
	 * @param {"bits" | "long" | "value"} stored how it does
	 * @returns {ExpressionRef} what writes it, in place when it is an integer
	 */
	writeViewElement(code, { size }, held, index, value, stored) {
		const { module, binaryen } = this;
		const { i64, f64 } = binaryen;
		const bits = this.sharedLocal("bits", f64);
		const whole = this.sharedLocal("whole", i64);
		const type = /** @type {string} */ (code.type);
		const slow = () =>
			this.rarely(
				code,
				this.call("setValue", [
					this.get(held),
					this.indexValue(index.local, index.kind),
					this.storedValue(value, stored),
					this.int(code.isValue ? 1 : 0)
				])
			);
		const done = this.program.label();
		const write = (/** @type {ExpressionRef} */ place) => {
			const word = module.i32.wrap(this.get(whole));
			return module.block(null, [
				size === 1
					? module.i32.store8(0, 1, place, word)
					: size === 2
						? module.i32.store16(0, 2, place, word)
						: module.i32.store(0, 4, place, word),
				module.br(done)
			]);
		};
		const key = this.sourceOf(/** @type {Code[]} */ (code.items)[0]);
		if (stored === "long") {
			return module.block(done, [
				module.local.set(whole, this.get(value, "long")),
				this.inView(type, held, index, write, module.nop(), key),
				slow()
			]);
		}
		return module.block(done, [
			module.local.set(
				bits,
				stored === "bits"
					? this.get(value, "bits")
					: module.f64.reinterpret(this.get(value))
			),
			module.if(
				// Any integer is written by its last bits.
				module.i32.and(
					module.f64.eq(
						module.f64.sub(
							module.f64.reinterpret(
								module.local.tee(
									whole,
									module.i64.reinterpret(
										module.f64.add(
											this.get(bits, "number"),
											module.f64.const(LAST_BITS)
										)
									),
									i64
								)
							),
							module.f64.const(LAST_BITS)
						),
						this.get(bits, "number")
					),
					module.i64.eq(
						module.i64.shr_u(this.get(whole), this.program.word(BigInt(52))),
						this.program.word(LAST_BITS_EXPONENT)
					)
				),
				this.inView(type, held, index, write, module.nop(), key)
			),
			slow()
		]);
	}

	// The function

	/**
	 * Adds the function to the module.
	 * @returns {void}
	 */
	emit() {
		const { module, binaryen, program, lowered } = this;
		this.inferKinds();
		if (lowered.isResumable) this.numberStops(lowered.code);
		this.words = this.given.map((kind) =>
			kind === "int" ? this.addLocal(binaryen.i32) : -1
		);
		this.firstLocal = this.parameters + this.types.length;
		for (const kind of this.kinds) this.types.push(this.typeOf(kind));
		const { recordsCalls } = program.program;
		if (recordsCalls) for (let i = 0; i < 5; i++) this.slot();
		this.homes = this.findKept().map((isKept) => (isKept ? this.slot() : -1));
		for (const [i, slot] of this.homes.entries()) {
			if (slot !== -1) {
				this.kept.push({ local: this.localOf(i), slot, kind: this.kinds[i] });
			}
		}
		const { caches } = program;
		this.findRemembered();
		const body = this.as(lowered.code, "none");
		if (this.slots === 0 && !this.needsFrame && !this.isFrameless) {
			// Nothing to keep: written again without the frame.
			program.caches = caches;
			new FunctionEmitter(program, lowered, {
				isFrameless: true,
				shape: this.shape,
				given: this.given,
				isOther: this.isOther
			}).emit();
			return;
		}
		// At least this much, so the stack in memory ends before the engine's own.
		const given = this.givenValues();
		this.slots = Math.max(this.slots, given.length);
		const bytes = this.isCold
			? // The one that calls the other has taken as much of the engine's own.
				Math.max(Math.ceil(this.slots / 2) * 16, SMALLEST_COLD_FRAME) +
				(this.isOther ? Math.ceil(this.leastFrame() / 16) * 16 : 0)
			: Math.max(this.slots * 8, this.leastFrame());
		const steps = [
			...this.lookAtGiven(),
			...(this.isFrameless ? [] : this.enter(bytes)),
			body,
			this.shape !== undefined && this.shape.returns === "number"
				? module.unreachable()
				: this.writeReturn({ op: "undefined" })
		];
		if (this.shape === undefined) {
			this.writeSites(
				module.addFunction(
					this.name(),
					program.signature,
					binaryen.i64,
					this.types,
					module.block(null, steps, binaryen.i64)
				)
			);
			return;
		}
		this.writeSites(
			module.addFunction(
				this.name(),
				binaryen.createType(this.parameterTypes()),
				this.typeOf(this.shape.returns),
				this.types,
				module.block(null, steps, this.typeOf(this.shape.returns))
			)
		);
	}

	/**
	 * What its types say is seen to be so first, where that is worth it: else
	 * another function does it all, through the runtime.
	 * @returns {ExpressionRef[]} what does that
	 */
	lookAtGiven() {
		const { module, binaryen, program, given, shape } = this;
		if (shape === undefined || !given.some(Boolean)) return [];
		const { i32, i64 } = binaryen;
		const slow = program.label();
		const fast = program.label();
		const steps = given.flatMap((kind, i) => {
			if (kind === undefined) return [];
			const as = shape.parameters[i];
			const value = (/** @type {Kind} */ wanted) =>
				this.convert(
					{ expression: this.get(DIRECT_PARAMETERS + i, as), kind: as },
					wanted
				);
			return module.br_if(
				slow,
				kind === "string"
					? module.i32.eqz(this.hasTag(value("value"), STRING))
					: // Not `-0` either, whose bits are others.
						module.i64.ne(
							module.i64.reinterpret(
								module.f64.convert_s.i32(
									module.local.tee(
										this.words[i],
										this.wordOf(value("number")),
										i32
									)
								)
							),
							value("value")
						)
			);
		});
		return [
			module.block(fast, [
				module.block(slow, [...steps, module.br(fast)]),
				module.return(
					module.call(
						program.otherName(this.lowered.index),
						[
							module.local.get(CALLEE, i32),
							module.local.get(RECEIVER, i64),
							...shape.parameters.map((kind, i) =>
								this.get(DIRECT_PARAMETERS + i, kind)
							)
						],
						this.typeOf(shape.returns)
					)
				)
			])
		];
	}

	/**
	 * @returns {number} a third of what the function may take of the engine's stack, as measured on functions that call themselves
	 */
	leastFrame() {
		const { shape, types, lowered } = this;
		const { names } = this.program;
		const parameters = shape === undefined ? 4 : shape.parameters.length + 2;
		// One called by name has another for calls that are not, which calls it.
		const isTwice = shape !== undefined && lowered.isEscaping;
		const most =
			(isTwice ? 40 : 16) +
			parameters * 5 +
			(names.isPlain
				? types.length * 4 + 88
				: Math.min(types.length, MOST_LOCALS));
		return Math.max(Math.ceil(most / 8) * 8, SMALLEST_FRAME);
	}

	/**
	 * @returns {ExpressionRef[]} what starts the frame with what `findCall` reads, where the program asks for it
	 */
	recordCall() {
		const { module, binaryen, program } = this;
		if (!program.program.recordsCalls) return [];
		const place = (/** @type {number} */ local) =>
			module.i64.reinterpret(
				module.f64.convert_s.i32(module.local.get(local, binaryen.i32))
			);
		return [
			this.store(0, program.word(CALL_RECORD)),
			this.store(1, this.as({ op: "callee" }, "value")),
			this.store(2, place(ARGS)),
			this.store(3, place(COUNT)),
			this.store(4, module.local.get(RECEIVER, binaryen.i64))
		];
	}

	/**
	 * @returns {number[]} the parameters of a cold function called by name that nothing else keeps as it starts, when it may collect
	 */
	givenValues() {
		const { lowered, shape } = this;
		if (!this.isCold || this.isOther || shape === undefined) return [];
		let usesReceiver = false;
		visit(lowered.code, ({ op }) => {
			if (op === "receiver") usesReceiver = true;
		});
		return [
			...(usesReceiver ? [RECEIVER] : []),
			...shape.parameters.flatMap((kind, i) =>
				kind === "value" ? DIRECT_PARAMETERS + i : []
			)
		];
	}

	/**
	 * @param {number} bytes how many bytes the frame takes
	 * @returns {ExpressionRef[]} what sets the frame up
	 */
	enter(bytes) {
		const { module, binaryen, program, lowered } = this;
		const { i32, i64 } = binaryen;
		const frame = () => module.local.get(this.frame, i32);
		const { top } = this;
		// What the other keeps is what it was given, before it may collect.
		if (this.isCold && !this.isOther && !lowered.isResumable) {
			// `findCall` takes a gap for a call of the runtime's.
			const held = program.program.recordsCalls
				? bytes
				: Math.max(Math.ceil(this.slots / 2), 1) * 16;
			const given = this.givenValues();
			return [
				module.local.set(
					this.frame,
					module.call(
						program.coldEnter(given.length),
						[
							this.int(bytes),
							this.int(held),
							...given.map((local) => module.local.get(local, binaryen.i64))
						],
						i32
					)
				),
				module.local.set(top, module.i32.add(frame(), this.int(bytes))),
				...this.recordCall()
			];
		}
		if (!lowered.isResumable) this.emitAgain(bytes);
		/** @type {ExpressionRef[]} */
		const steps = [
			module.local.set(this.frame, module.i32.load(0, 4, this.int(STACK_TOP))),
			module.local.set(top, module.i32.add(frame(), this.int(bytes))),
			module.if(
				module.i32.gt_u(
					module.local.get(top, i32),
					module.i32.load(
						0,
						4,
						this.int(lowered.isResumable ? STACK_LIMIT : ENTRY_LIMIT)
					)
				),
				lowered.isResumable
					? this.call("failStack", []).expression
					: module.return(
							module.call(
								`${this.name()}+`,
								this.parameterTypes().map((type, i) =>
									module.local.get(i, type)
								),
								this.typeOf(
									this.shape === undefined ? "value" : this.shape.returns
								)
							)
						)
			)
		];
		if (lowered.isResumable) {
			const state = this.addLocal(i64);
			const cell = () => module.local.get(this.state, i32);
			steps.push(
				module.if(
					module.i32.eqz(
						this.hasTag(module.local.get(NEW_TARGET, i64), INTERNAL)
					),
					// A call makes the coroutine, which the library then runs.
					module.block(null, [
						module.local.set(
							state,
							this.call("newCoroutine", [
								this.as({ op: "callee" }, "value"),
								module.local.get(RECEIVER, i64),
								module.local.get(COUNT, i32),
								module.local.get(ARGS, i32),
								this.int(bytes / 8)
							]).expression
						),
						module.return(
							this.call("callHook", [
								this.int(INTRINSICS[/** @type {string} */ (lowered.starter)]),
								this.int(1),
								this.get(state),
								program.word(UNDEFINED),
								program.word(UNDEFINED),
								program.word(UNDEFINED)
							]).expression
						)
					])
				),
				module.local.set(
					this.state,
					module.i32.wrap(module.local.get(NEW_TARGET, i64))
				),
				module.local.set(NEW_TARGET, program.word(UNDEFINED)),
				module.local.set(RECEIVER, module.i64.load(STATE_THIS, 8, cell())),
				module.local.set(
					ARGS,
					module.i32.wrap(module.i64.load(STATE_ARGS, 8, cell()))
				),
				module.local.set(
					COUNT,
					module.i32.trunc_s_sat.f64(
						module.f64.load(OBJECT_DATA, 8, module.local.get(ARGS, i32))
					)
				),
				module.local.set(
					ARGS,
					module.i32.load(ELEMENTS, 4, module.local.get(ARGS, i32))
				),
				module.local.set(
					this.resuming,
					module.i32.trunc_s_sat.f64(module.f64.load(STATE_PLACE, 8, cell()))
				),
				module.memory.copy(
					frame(),
					module.i32.add(cell(), this.int(STATE_FRAME)),
					this.int(bytes)
				),
				...this.kept.map(({ local, slot, kind }) =>
					module.local.set(
						local,
						this.convert(
							{
								expression: module.i64.load(slot * 8, 8, frame()),
								kind: "value"
							},
							kind
						)
					)
				)
			);
		} else {
			// `findCall` takes a gap for a call of the runtime's.
			const held = program.program.recordsCalls ? bytes : this.slots * 8;
			const zero = () => module.v128.const(Array.from({ length: 16 }, () => 0));
			if (held > 4096) {
				steps.push(module.memory.fill(frame(), this.int(0), this.int(held)));
			} else if (held > 256) {
				// The engine calls its own code to fill memory: far slower than this.
				const at = this.addLocal(i32);
				const label = program.label();
				const step = Math.ceil(held / 64) * 64;
				steps.push(
					module.local.set(at, frame()),
					module.loop(
						label,
						module.block(null, [
							...[0, 16, 32, 48].map((offset) =>
								module.v128.store(offset, 8, module.local.get(at, i32), zero())
							),
							module.br_if(
								label,
								module.i32.lt_u(
									module.local.tee(
										at,
										module.i32.add(module.local.get(at, i32), this.int(64)),
										i32
									),
									module.i32.add(frame(), this.int(step))
								)
							)
						])
					)
				);
			} else {
				for (let at = 0; at + 16 <= held; at += 16) {
					steps.push(module.v128.store(at, 8, frame(), zero()));
				}
				if (held % 16 !== 0) {
					steps.push(this.store(held / 8 - 1, program.word(BigInt(0))));
				}
			}
			// The rest holds nothing: see `leaveGap` of `cells.js`.
			if (bytes > held) {
				steps.push(
					this.store(
						this.slots,
						program.word(EMPTY + BigInt(GAP + bytes - held - 8))
					)
				);
			}
		}
		steps.push(
			...this.recordCall(),
			module.i32.store(0, 4, this.int(STACK_TOP), module.local.get(top, i32)),
			...(lowered.isResumable ? this.poll(null) : [])
		);
		return steps;
	}
}

/** @typedef {ProgramEmitter} WrittenProgram what wrote a program, and knows where its calls stand */

module.exports = { ProgramEmitter };
