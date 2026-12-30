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

const { INTRINSICS } = require("./intrinsics");
const { FAIL_NOT_DEFINED } = require("./lower");
const { addPassiveData } = require("./segments");

/** @typedef {import("binaryen").default.ExpressionRef} ExpressionRef */
/** @typedef {import("binaryen").default.Module} BinaryenModule */
/** @typedef {import("binaryen").default.Type} Type */
/** @import { Code, LoweredFunction, LoweredProgram } from "./lower.js" */
/** @typedef {typeof import("binaryen").default} Binaryen */

/**
 * What an expression gives: `value` a dynamic value, `number` an `f64`, `bool`
 * and `int` an `i32`, `scope` a cell's address, `none` nothing.
 * @typedef {"value" | "number" | "bool" | "int" | "scope" | "none"} Kind
 */

/** @typedef {{ expression: ExpressionRef, kind: Kind }} Emitted */

/** @typedef {{ parameters: Kind[], returns: Kind, collects: boolean }} RuntimeSignature */

/**
 * The runtime as a module sees it.
 * @typedef {object} RuntimeLink
 * @property {Map<string, RuntimeSignature>} signatures each function's types, and whether it may run the program or collect
 * @property {(name: string) => string} nameOf a function's name in this module
 */

// Fixed addresses: see `cells.js`.
const DYNAMIC_STATE = 352;
const COLLECT_DUE = DYNAMIC_STATE;
const STACK_TOP = 356;
const STACK_LIMIT = 360;
// An object's fields, a function's place and scope, and a scope's own.
const OBJECT_SHAPE = 8;
const OBJECT_SLOTS = 12;
const OBJECT_DATA = 40;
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
const FLAGS = 2;
const IS_VIEW = 16384;

const CACHE_BYTES = 16;
const SMALLEST_FRAME = 64;
// A cold function calls through another one, which takes the engine's stack too.
const SMALLEST_COLD_FRAME = 128;

const tagged = (/** @type {number} */ tag) => BigInt(tag) << BigInt(48);
const INTERNAL = tagged(0x7ff1);
const BOOLEAN = tagged(0x7ff3);
const EMPTY = tagged(0x7ff4);
const OBJECT = tagged(0x7ff7);
const UNDEFINED = EMPTY + BigInt(1);
const NULL = EMPTY + BigInt(2);
const HOLE = EMPTY + BigInt(3);

// The parameters of every function: its cell, `this`, `new.target`, how many
// arguments and where they are.
const CALLEE = 0;
const RECEIVER = 1;
const NEW_TARGET = 2;
const COUNT = 3;
const ARGS = 4;
const PARAMETERS = 5;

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

const COMPARISONS = new Map([
	["<", 1],
	["<=", 2],
	[">", 3],
	[">=", 4]
]);

/**
 * Names in one module.
 * @typedef {object} ModuleNames
 * @property {string} prefix what its functions and globals start with
 * @property {string} table the table functions are called through
 * @property {string} tag the tag a value is thrown with
 * @property {string} memory the memory
 * @property {number} tableBase where its functions start in the table
 * @property {boolean} isShared whether other realms run it too, so that what it calls may be of another
 * @property {number} cold how many of its functions, the first ones, are worth more code to run faster only in their loops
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
		/** @type {string} */
		this.base = `${names.prefix}base`;
		/** @type {boolean} */
		this.hasColdCall = false;
		/** @type {boolean} */
		this.hasColdEnter = false;
		/** @type {number} */
		this.stringBytes = program.strings.length * 8;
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
	 * @param {number} index a function's place in the program
	 * @returns {string} its name in the module
	 */
	functionName(index) {
		return `${this.names.prefix}${index}:${this.program.functions[index].name}`;
	}

	/**
	 * Adds the program's functions, its literals and what starts it.
	 * @returns {string} the function that runs it, given nothing
	 */
	emit() {
		const { module, binaryen, names, program } = this;
		module.addGlobal(this.base, binaryen.i32, true, module.i32.const(0));
		for (const lowered of program.functions) {
			new FunctionEmitter(this, lowered).emit();
		}
		return this.emitStart(names);
	}

	/**
	 * @returns {string} the function that gives a cold function its frame, all zero, of a size that is a multiple of 16
	 */
	coldEnter() {
		const { module, binaryen, names } = this;
		const { i32, none } = binaryen;
		const name = `${names.prefix}enter`;
		if (this.hasColdEnter) return name;
		this.hasColdEnter = true;
		const int = (/** @type {number} */ value) => module.i32.const(value);
		const top = () => module.local.get(1, i32);
		const at = () => module.local.get(2, i32);
		const frame = () => module.i32.load(0, 4, int(STACK_TOP));
		module.addFunction(
			name,
			i32,
			i32,
			[i32, i32],
			module.block(
				null,
				[
					module.local.set(2, frame()),
					module.local.set(1, module.i32.add(at(), module.local.get(0, i32))),
					module.if(
						module.i32.gt_u(top(), module.i32.load(0, 4, int(STACK_LIMIT))),
						module.call(this.runtime.nameOf("failStack"), [], none)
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
									module.local.tee(2, module.i32.add(at(), int(16)), i32),
									top()
								)
							)
						])
					),
					module.i32.store(0, 4, int(STACK_TOP), top()),
					module.if(
						module.i32.load(0, 4, int(COLLECT_DUE)),
						module.call(this.runtime.nameOf("collect"), [], none)
					),
					module.i32.sub(top(), module.local.get(0, i32))
				],
				i32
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
		module.addFunction(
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
						module.call(
							this.runtime.nameOf("failCall"),
							[callee(), module.local.get(2, i64)],
							binaryen.none
						)
					),
					module.call_indirect(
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
					)
				],
				i64
			)
		);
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
		for (const text of this.program.strings) {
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
		const values = program.strings.length + program.statics;
		const cacheBytes = this.caches * CACHE_BYTES;
		const bytes = this.literalBytes();
		const at = (/** @type {number} */ offset) =>
			module.i32.add(
				module.global.get(this.base, i32),
				module.i32.const(offset)
			);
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
				module.global.set(
					this.base,
					call(
						"newStatics",
						[module.i32.const(values), module.i32.const(cacheBytes)],
						i32
					)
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
								[
									module.local.get(0, i32),
									module.i32.const(program.strings.length),
									at(0)
								],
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

/**
 * @param {Code} code an operation
 * @returns {boolean} whether it only orders others, and collects nothing itself
 */
const isControl = ({ op }) =>
	op === "seq" ||
	op === "if" ||
	op === "logical" ||
	op === "block" ||
	op === "loop" ||
	op === "try" ||
	op === "drop" ||
	op === "setLocal" ||
	op === "setScoped" ||
	op === "return" ||
	op === "throw" ||
	op === "truth" ||
	op === "not" ||
	op === "static";

/**
 * Finds the locals read after something that may collect, walking a function
 * from its end. A set of locals is a bit for each one.
 */
class Liveness {
	/**
	 * @param {(code: Code) => boolean} collects whether an operation may collect, beside those it runs
	 */
	constructor(collects) {
		/** @type {(code: Code) => boolean} */
		this.collects = collects;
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
		const { op, items = [], index = 0, name = "", from = -1 } = code;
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
				this.kept |= live;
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
		if (this.collects(code)) this.kept |= live | this.thrown;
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
	 * @param {boolean=} isFrameless whether it is known to keep nothing in a frame
	 */
	constructor(program, lowered, isFrameless = false) {
		/** @type {ProgramEmitter} */
		this.program = program;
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
		/** @type {("value" | "number" | "scope")[]} */
		this.kinds = [];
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
		/** @type {WeakMap<Code, boolean>} */
		this.collecting = new WeakMap();
		// What each arithmetic operation gives, until a local is found to hold more.
		/** @type {Map<Code, Kind>} */
		this.sums = new Map();
		// Whether what is written now calls the runtime for all it does, as a file's
		// own code, which runs once, and what makes an error do.
		/** @type {boolean} */
		this.isCold =
			lowered.index < program.names.cold ||
			program.program.entries.includes(lowered.index);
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
		return PARAMETERS + this.types.length - 1;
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
		if (kind === "value") return binaryen.i64;
		if (kind === "number") return binaryen.f64;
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
		if (to === "value") {
			if (kind === "number") return module.i64.reinterpret(expression);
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
			return module.block(
				null,
				[expression, this.program.word(UNDEFINED)],
				this.binaryen.i64
			);
		}
		if (to === "scope") return module.i32.wrap(expression);
		const value = this.convert({ expression, kind }, "value");
		if (to === "number") return module.f64.reinterpret(value);
		if (to === "bool") {
			return module.i64.eq(value, this.program.word(BOOLEAN + BigInt(1)));
		}
		return module.i32.trunc_s_sat.f64(module.f64.reinterpret(value));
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
		return {
			expression: this.module.call(
				this.program.runtime.nameOf(name),
				args,
				this.typeOf(signature.returns)
			),
			kind: signature.returns
		};
	}

	// Analysis

	/**
	 * @param {Code} code an operation
	 * @returns {boolean} whether running it may run the collector
	 */
	collects(code) {
		const known = this.collecting.get(code);
		if (known !== undefined) return known;
		const { op, items = [], name = "" } = code;
		let does = items.some((item) => this.collects(item));
		if (
			op === "call" ||
			op === "construct" ||
			op === "library" ||
			op === "loop" ||
			op === "yield" ||
			op === "global" ||
			op === "getMember" ||
			op === "getIndex" ||
			op === "setMember" ||
			op === "setIndex" ||
			op === "numeric"
		) {
			does = true;
		} else if (op === "binary" || op === "unary" || op === "less") {
			does =
				does ||
				(name !== "===" &&
					name !== "!==" &&
					items.some((item) => this.kindOf(item) !== "number"));
		} else if (op === "run" || op === "intrinsicCall") {
			const signature = this.program.runtime.signatures.get(name);
			does = does || (signature !== undefined && signature.collects);
			if (name === "call" || name === "construct") does = true;
		}
		this.collecting.set(code, does);
		return does;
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
				return then === this.kindOf(items[2]) &&
					(then === "number" || then === "bool")
					? then
					: "value";
			}
			case "numeric":
				return this.kindOf(items[0]) === "number" ? "number" : "value";
			case "unary":
				return this.kindOf(items[0]) === "number" ||
					(name === "+" && items.length > 0)
					? "number"
					: "value";
			case "binary": {
				if (COMPARISONS.has(name) || /^[=!]=|^in/.test(name)) return "bool";
				let kind = this.sums.get(code);
				if (kind === undefined) {
					kind = items.every((item) => this.kindOf(item) === "number")
						? "number"
						: "value";
					this.sums.set(code, kind);
				}
				return kind;
			}
			case "run": {
				const signature = this.program.runtime.signatures.get(name);
				return signature === undefined ? "value" : signature.returns;
			}
			case "drop":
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
	 * Finds what each local holds: a number when all it is given are numbers.
	 * @returns {void}
	 */
	inferKinds() {
		/** @type {Code[][]} */
		const given = Array.from({ length: this.lowered.locals }, () => []);
		/** @type {("value" | "number" | "scope")[]} */
		const kinds = given.map(() => "number");
		const visit = (/** @type {Code} */ code) => {
			const index = /** @type {number} */ (code.index);
			if (code.op === "setLocal") {
				given[index].push(/** @type {Code[]} */ (code.items)[0]);
			} else if (code.op === "newScope") {
				kinds[index] = "scope";
			} else if (code.op === "try") {
				kinds[index] = "value";
			}
			for (const item of code.items || []) visit(item);
		};
		visit(this.lowered.code);
		this.kinds = kinds;
		for (let isDone = false; !isDone;) {
			isDone = true;
			for (const [i, kind] of kinds.entries()) {
				if (kind !== "number") continue;
				if (
					given[i].length === 0 ||
					given[i].some((code) => this.kindOf(code) !== "number")
				) {
					kinds[i] = "value";
					this.sums.clear();
					isDone = false;
				}
			}
		}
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
					!isGiven(value) &&
					kind !== "number" &&
					kind !== "bool"
				) {
					holdsCell[index] = true;
				}
			}
			for (const inner of item.items || []) visit(inner);
		};
		visit(code);
		const kept = new Liveness(
			(item) => this.collects(item) && !isControl(item)
		).run(code);
		return holdsCell.map(
			(holds, i) => holds && (kept & (BigInt(1) << BigInt(i))) !== BigInt(0)
		);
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
		const plan = items.map((item, i) => {
			const after = items.slice(i + 1);
			if (isConstant(item)) return "none";
			if (after.some((next) => this.hasStop(next))) return "frame";
			const collects = after.some((next) => this.collects(next));
			const kind = wanted[i];
			if (item.op === "local") {
				// It has its place already, unless what follows changes it.
				return after.some((next) =>
					this.sets(next, /** @type {number} */ (item.index))
				)
					? collects && kind === "value"
						? "frame"
						: "local"
					: "none";
			}
			return collects && (kind === "value" || kind === "scope")
				? "frame"
				: "stack";
		});
		// What is left on WebAssembly's stack runs after all that is kept.
		const last = Math.max(plan.lastIndexOf("frame"), plan.lastIndexOf("local"));
		/** @type {ExpressionRef[]} */
		const before = [];
		const values = items.map((item, i) => {
			const kind = wanted[i];
			const value = this.as(item, kind);
			if (plan[i] === "none" || i > last) return value;
			const local = this.addLocal(this.typeOf(kind));
			/** @type {ExpressionRef} */
			let step = module.local.set(local, value);
			if (plan[i] === "frame") {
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
			before.push(this.lowered.isResumable ? this.guard(item, step) : step);
			return this.get(local, kind);
		});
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
	cell({ from = -1, hops = 0 }) {
		const { module } = this;
		let cell =
			from === -1
				? module.i32.load(
						FUNCTION_SCOPE,
						4,
						module.local.get(CALLEE, this.binaryen.i32)
					)
				: this.get(this.localOf(from), "scope");
		for (let i = 0; i < hops; i++) {
			cell = module.i32.load(SCOPE_PARENT, 4, cell);
		}
		return cell;
	}

	/**
	 * @returns {ExpressionRef} the address of a new inline cache
	 */
	cache() {
		const { program, module } = this;
		return module.i32.add(
			module.global.get(program.base, this.binaryen.i32),
			this.int(
				program.stringBytes +
					program.staticBytes +
					program.caches++ * CACHE_BYTES
			)
		);
	}

	/**
	 * @param {Code} code an operation
	 * @returns {Emitted} it as WebAssembly
	 */
	write(code) {
		return this.scoped(() => this.writeOperation(code));
	}

	/**
	 * @param {Code} code an operation
	 * @returns {Emitted} it as WebAssembly
	 */
	writeOperation(code) {
		const { module, program, binaryen } = this;
		const { op, items = [], name = "", index = 0 } = code;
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
				return value(
					module.i64.load(
						index * 8,
						8,
						module.global.get(program.base, binaryen.i32)
					)
				);
			case "static": {
				const at = program.stringBytes + index * 8;
				const held = this.addLocal(binaryen.i64);
				const base = () => module.global.get(program.base, binaryen.i32);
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
					module.i64.load(
						program.stringBytes + index * 8,
						8,
						module.global.get(program.base, binaryen.i32)
					)
				);
			case "setShared": {
				const held = this.addLocal(binaryen.i64);
				return none(
					module.block(null, [
						module.local.set(held, this.as(items[0], "value")),
						module.i64.store(
							program.stringBytes + index * 8,
							8,
							module.global.get(program.base, binaryen.i32),
							this.get(held)
						)
					])
				);
			}
			case "sharedAddress":
				return {
					expression: module.i32.add(
						module.global.get(program.base, binaryen.i32),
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
				const held = this.addLocal(binaryen.i64);
				return none(
					module.block(null, [
						module.local.set(held, this.as(items[0], "value")),
						module.i64.store(
							SCOPE_SLOTS + /** @type {number} */ (code.slot) * 8,
							8,
							this.cell(code),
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
			case "seq":
				return this.writeSequence(code);
			case "if":
				return this.writeIf(code);
			case "logical":
				return this.writeLogical(code);
			case "block":
				return none(this.target(name, this.as(items[0], "none")));
			case "loop":
				return this.writeAs(false, () =>
					none(
						module.loop(
							name,
							module.block(null, [...this.poll(), this.as(items[0], "none")])
						)
					)
				);
			case "break":
				return none(module.br(name));
			case "try":
				return this.writeTry(code);
			case "return":
				return none(this.writeReturn(this.as(items[0], "value")));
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
				const { before, values } = this.operands(items, ["value", "value"]);
				return this.after(before, {
					expression: module.i64.eq(values[0], values[1]),
					kind: "bool"
				});
			}
			case "equals":
				return this.writeEquals(items, true);
			case "less": {
				const { before, values } = this.operands(items, ["number", "number"]);
				return this.after(before, {
					expression: module.f64.lt(values[0], values[1]),
					kind: "bool"
				});
			}
			case "numeric":
				return this.kindOf(items[0]) === "number"
					? this.write(items[0])
					: this.numberOr(items[0], (held) => this.call("toNumeric", [held]));
			case "unary":
				return this.writeUnary(name, items[0]);
			case "binary":
				return this.writeBinary(name, items);
			case "run":
				return this.writeRun(name, items);
			case "intrinsicCall":
				return this.writeIntrinsic(name, items);
			case "library":
				return this.writeCall(
					this.call("intrinsic", [this.int(INTRINSICS[name])]).expression,
					program.word(UNDEFINED),
					items,
					null
				);
			case "call": {
				const [callee, receiver, ...args] = items;
				const base = this.depth;
				return this.writeCall(callee, receiver, args, {
					name,
					base
				});
			}
			case "construct":
				return this.writeConstruct(items);
			case "array": {
				const { steps, from } = this.storeAll(items);
				return this.after(
					steps,
					this.call("newArray", [this.int(items.length), this.address(from)])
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
				return this.writeGetMember(items);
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
					this.call("defineCached", [...values, this.cache()])
				);
			}
			case "getIndex":
				return this.writeGetIndex(items);
			case "setIndex":
				return this.writeSetIndex(code);
		}
		throw new Error(`no code for \`${op}\``);
	}

	/**
	 * @returns {ExpressionRef[]} what collects when a collection is due
	 */
	poll() {
		const { module } = this;
		return [
			module.if(
				module.i32.load(0, 4, this.int(COLLECT_DUE)),
				this.call("collect", []).expression
			)
		];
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
				? this.call("isNullish", [value]).expression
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
		const done = `done${program.caches}:${this.types.length}`;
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
	 * @param {ExpressionRef} value what the function returns
	 * @returns {ExpressionRef} what returns it
	 */
	writeReturn(value) {
		const { module, binaryen } = this;
		const held = this.addLocal(binaryen.i64);
		return module.block(null, [
			module.local.set(held, value),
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
			module.return(this.get(held))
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
		const held = this.addLocal(binaryen.i64);
		return module.if(
			this.hasTag(module.local.tee(held, value, binaryen.i64), BOOLEAN),
			module.i32.wrap(module.i64.and(this.get(held), program.word(BigInt(1)))),
			this.call("toBoolean", [this.get(held)]).expression
		);
	}

	/**
	 * @param {Code} code an operation
	 * @param {(held: ExpressionRef) => Emitted} slow what to do unless it gives a number
	 * @returns {Emitted} the number, or what that gives
	 */
	numberOr(code, slow) {
		const { module, binaryen } = this;
		const held = this.addLocal(binaryen.i64);
		return {
			expression: module.if(
				this.isNumber(
					module.local.tee(held, this.as(code, "value"), binaryen.i64)
				),
				this.get(held),
				this.convert(slow(this.get(held)), "value")
			),
			kind: "value"
		};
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
						module.i32.trunc_s_sat.f64(
							module.local.tee(held, value, binaryen.f64)
						),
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
	 * @param {string} operator a unary operator
	 * @param {Code} operand its operand; that of `++` and `--` is numeric already
	 * @returns {Emitted} it
	 */
	writeUnary(operator, operand) {
		const { module } = this;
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
		if (this.kindOf(operand) === "number") {
			return {
				expression: compute(this.as(operand, "number")),
				kind: "number"
			};
		}
		if (operator === "+") {
			return this.call("toNumber", [this.as(operand, "value")]);
		}
		const held = this.addLocal(this.binaryen.i64);
		return {
			expression: module.if(
				this.isNumber(
					module.local.tee(held, this.as(operand, "value"), this.binaryen.i64)
				),
				module.i64.reinterpret(compute(module.f64.reinterpret(this.get(held)))),
				this.call("unary", [
					this.int(
						operator === "-"
							? 1
							: operator === "~"
								? 2
								: operator === "++"
									? 3
									: 4
					),
					this.call("toNumeric", [this.get(held)]).expression
				]).expression
			),
			kind: "value"
		};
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
				return this.call("remainder", [left, right]).expression;
			case "**":
				return this.call("pow", [left, right]).expression;
		}
		const first = this.toInt32(left);
		const second = this.toInt32(right);
		switch (operator) {
			case "&":
				return module.f64.convert_s.i32(module.i32.and(first, second));
			case "|":
				return module.f64.convert_s.i32(module.i32.or(first, second));
			case "^":
				return module.f64.convert_s.i32(module.i32.xor(first, second));
			case "<<":
				return module.f64.convert_s.i32(module.i32.shl(first, second));
			case ">>":
				return module.f64.convert_s.i32(module.i32.shr_s(first, second));
		}
		return module.f64.convert_u.i32(module.i32.shr_u(first, second));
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
	 * @param {string} operator a binary operator
	 * @param {Code[]} items its operands
	 * @returns {Emitted} it
	 */
	writeBinary(operator, items) {
		const { module, binaryen } = this;
		if (/^[=!]==?$/.test(operator)) {
			const isStrict = operator.length === 3;
			const equal = this.writeEquals(items, isStrict);
			return operator.startsWith("!")
				? { expression: module.i32.eqz(equal.expression), kind: "bool" }
				: equal;
		}
		if (operator === "in") return this.writeRun("isIn", items);
		if (operator === "instanceof") return this.writeRun("instanceOf", items);
		const comparison = COMPARISONS.get(operator);
		if (items.every((item) => this.kindOf(item) === "number")) {
			const { before, values } = this.operands(items, ["number", "number"]);
			return this.after(
				before,
				comparison === undefined
					? {
							expression: this.compute(operator, values[0], values[1]),
							kind: "number"
						}
					: {
							expression: this.compareNumbers(operator, values[0], values[1]),
							kind: "bool"
						}
			);
		}
		const { before, values } = this.operands(items, ["value", "value"]);
		if (this.isCold) {
			return this.after(
				before,
				comparison !== undefined
					? this.call("compare", [this.int(comparison), ...values])
					: operator === "+"
						? this.call("add", values)
						: this.call("arithmetic", [
								this.int(/** @type {number} */ (ARITHMETIC.get(operator))),
								...values
							])
			);
		}
		const left = this.addLocal(binaryen.i64);
		const right = this.addLocal(binaryen.i64);
		before.push(
			module.local.set(left, values[0]),
			module.local.set(right, values[1])
		);
		const areNumbers = module.i32.and(
			this.isNumber(this.get(left)),
			this.isNumber(this.get(right))
		);
		const first = () => module.f64.reinterpret(this.get(left));
		const second = () => module.f64.reinterpret(this.get(right));
		if (comparison !== undefined) {
			return this.after(before, {
				expression: module.if(
					areNumbers,
					this.compareNumbers(operator, first(), second()),
					this.call("compare", [
						this.int(comparison),
						this.get(left),
						this.get(right)
					]).expression
				),
				kind: "bool"
			});
		}
		return this.after(before, {
			expression: module.if(
				areNumbers,
				module.i64.reinterpret(this.compute(operator, first(), second())),
				operator === "+"
					? this.call("add", [this.get(left), this.get(right)]).expression
					: this.call("arithmetic", [
							this.int(/** @type {number} */ (ARITHMETIC.get(operator))),
							this.get(left),
							this.get(right)
						]).expression
			),
			kind: "value"
		});
	}

	/**
	 * @param {Code[]} items two operands
	 * @param {boolean} isStrict whether it is `===`, else `==`
	 * @returns {Emitted} whether they are equal
	 */
	writeEquals(items, isStrict) {
		const { module, binaryen } = this;
		const kinds = items.map((item) => this.kindOf(item));
		if (kinds[0] === "number" && kinds[1] === "number") {
			const { before, values } = this.operands(items, ["number", "number"]);
			return this.after(before, {
				expression: module.f64.eq(values[0], values[1]),
				kind: "bool"
			});
		}
		const { before, values } = this.operands(items, ["value", "value"]);
		const isEmpty = (/** @type {Code} */ { op }) =>
			op === "undefined" || op === "null";
		if (isEmpty(items[0]) || isEmpty(items[1])) {
			const other = isEmpty(items[0]) ? values[1] : values[0];
			return this.after(
				before,
				isStrict
					? { expression: module.i64.eq(values[0], values[1]), kind: "bool" }
					: this.call("isNullish", [other])
			);
		}
		if (this.isCold) {
			return this.after(
				before,
				this.call(isStrict ? "strictEquals" : "looseEquals", values)
			);
		}
		const left = this.addLocal(binaryen.i64);
		const right = this.addLocal(binaryen.i64);
		before.push(
			module.local.set(left, values[0]),
			module.local.set(right, values[1])
		);
		return this.after(before, {
			expression: module.if(
				module.i32.and(
					this.isNumber(this.get(left)),
					this.isNumber(this.get(right))
				),
				module.f64.eq(
					module.f64.reinterpret(this.get(left)),
					module.f64.reinterpret(this.get(right))
				),
				this.call(isStrict ? "strictEquals" : "looseEquals", [
					this.get(left),
					this.get(right)
				]).expression
			),
			kind: "bool"
		});
	}

	/**
	 * @param {string} name a function of the runtime
	 * @param {Code[]} items its arguments
	 * @returns {Emitted} the call
	 */
	writeRun(name, items) {
		const signature = this.program.runtime.signatures.get(name);
		if (signature === undefined) {
			throw new Error(`the runtime has no \`${name}\``);
		}
		const { before, values } = this.operands(items, signature.parameters);
		return this.after(before, this.call(name, values));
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
			return this.writeCall(callee, receiver, args, { name: "", base: 0 });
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
		const made = this.writeRun(name, items);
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
	 * @param {{ name: string, base: number } | null} source how the source names it, `null` for a callee known to be a function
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
				module.call(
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
	 * @returns {Emitted} the object made
	 */
	writeConstruct(items) {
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
				this.address(from + 2)
			])
		);
	}

	/**
	 * @param {Code} code a `global`
	 * @returns {Emitted} the variable's value
	 */
	writeGlobal({ items = [], isValue = false }) {
		const { module, binaryen, program } = this;
		const held = this.addLocal(binaryen.i64);
		return {
			expression: module.block(
				null,
				[
					module.if(
						module.i64.eq(
							module.local.tee(
								held,
								this.call("getGlobal", [
									this.as(items[0], "value"),
									this.cache()
								]).expression,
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
			),
			kind: "value"
		};
	}

	/**
	 * @param {Code[]} items an object and a name
	 * @returns {Emitted} the property's value
	 */
	writeGetMember(items) {
		const { module, binaryen } = this;
		if (items[1].name === "length") {
			return this.call("getLength", [
				this.as(items[0], "value"),
				this.as(items[1], "value"),
				this.cache()
			]);
		}
		if (this.isCold) {
			return this.call("getCached", [
				this.as(items[0], "value"),
				this.as(items[1], "value"),
				this.cache()
			]);
		}
		const held = this.addLocal(binaryen.i64);
		const cell = this.addLocal(binaryen.i32);
		const cache = this.addLocal(binaryen.i32);
		const at = (/** @type {number} */ offset) =>
			module.i32.load(offset, 4, module.local.get(cache, binaryen.i32));
		return {
			expression: module.block(
				null,
				[
					module.local.set(held, this.as(items[0], "value")),
					module.local.set(cache, this.cache()),
					module.if(
						module.if(
							this.hasTag(this.get(held), OBJECT),
							module.i32.and(
								module.i32.eq(
									module.i32.load(
										OBJECT_SHAPE,
										4,
										module.local.tee(
											cell,
											module.i32.wrap(this.get(held)),
											binaryen.i32
										)
									),
									at(0)
								),
								module.i32.eqz(at(8))
							),
							this.int(0)
						),
						module.i64.load(
							0,
							8,
							module.i32.add(
								module.i32.load(
									OBJECT_SLOTS,
									4,
									module.local.get(cell, binaryen.i32)
								),
								at(4)
							)
						),
						this.call("getCached", [
							this.get(held),
							this.as(items[1], "value"),
							module.local.get(cache, binaryen.i32)
						]).expression
					)
				],
				binaryen.i64
			),
			kind: "value"
		};
	}

	/**
	 * Sets out what an index into an object starts with: whether the object is
	 * one and its name an integer, which then are in locals of their own.
	 * @param {number} held the local with the object
	 * @param {number} name the local with its name
	 * @param {Kind} kind what the name's local holds
	 * @returns {{ cell: number, at: number, isIndex: ExpressionRef }} the locals of both, and whether they are set
	 */
	startIndex(held, name, kind) {
		const { module, binaryen } = this;
		const { i32 } = binaryen;
		const cell = this.addLocal(i32);
		const at = this.addLocal(i32);
		// A value that is no number is a NaN, which is no integer.
		const number = () => this.convert(this.held(name, kind), "number");
		return {
			cell,
			at,
			isIndex: module.if(
				this.hasTag(this.get(held), OBJECT),
				module.block(
					null,
					[
						module.local.set(cell, module.i32.wrap(this.get(held))),
						module.f64.eq(
							module.f64.convert_s.i32(
								module.local.tee(at, module.i32.trunc_s_sat.f64(number()), i32)
							),
							number()
						)
					],
					i32
				),
				this.int(0)
			)
		};
	}

	/**
	 * @param {number} index a local
	 * @param {Kind} kind what it holds
	 * @returns {Emitted} what is there
	 */
	held(index, kind) {
		return { expression: this.get(index, kind), kind };
	}

	/**
	 * @param {number} cell the local with an object
	 * @param {number} at the local with an index
	 * @returns {{ isThere: ExpressionRef, place: () => ExpressionRef, isView: ExpressionRef }} whether the object's elements are that many, where the element is, and whether the object is a typed array
	 */
	elementOf(cell, at) {
		const { module, binaryen } = this;
		const object = () => module.local.get(cell, binaryen.i32);
		const index = () => module.local.get(at, binaryen.i32);
		return {
			isThere: module.i32.lt_u(
				index(),
				module.i32.load(ELEMENT_COUNT, 4, object())
			),
			place: () =>
				module.i32.add(
					module.i32.load(ELEMENTS, 4, object()),
					module.i32.shl(index(), this.int(3))
				),
			isView: module.i32.and(
				module.i32.load16_u(FLAGS, 2, object()),
				this.int(IS_VIEW)
			)
		};
	}

	/**
	 * `value[name]`: an element of an array's vector is read in place, one of a
	 * typed array by its own function.
	 * @param {Code[]} items an object and a name
	 * @returns {Emitted} the property's value
	 */
	writeGetIndex(items) {
		const { module, binaryen } = this;
		const { i32, i64 } = binaryen;
		if (this.isCold) {
			const { before, values } = this.operands(items, ["value", "value"]);
			return this.after(before, this.call("getValue", values));
		}
		const kind = this.kindOf(items[1]) === "number" ? "number" : "value";
		const { before, values } = this.operands(items, ["value", kind]);
		const held = this.addLocal(i64);
		// No other block of the function has this name.
		const found = `found${held}`;
		const name = this.addLocal(this.typeOf(kind));
		const item = this.addLocal(i64);
		const { cell, at, isIndex } = this.startIndex(held, name, kind);
		const { isThere, place, isView } = this.elementOf(cell, at);
		return this.after(before, {
			expression: module.block(
				found,
				[
					module.local.set(held, values[0]),
					module.local.set(name, values[1]),
					module.if(
						isIndex,
						module.if(
							isThere,
							// A hole, and an argument one with its parameter, are looked up.
							module.drop(
								module.br_if(
									found,
									module.i32.eqz(this.hasTag(this.get(item), EMPTY)),
									module.local.tee(item, module.i64.load(0, 8, place()), i64)
								)
							),
							module.if(
								isView,
								module.br(
									found,
									undefined,
									this.call("viewGet", [
										module.local.get(cell, i32),
										module.local.get(at, i32)
									]).expression
								)
							)
						)
					),
					this.call("getValue", [
						this.get(held),
						this.convert(this.held(name, kind), "value")
					]).expression
				],
				i64
			),
			kind: "value"
		});
	}

	/**
	 * `value[name] = …`, written as `writeGetIndex` reads.
	 * @param {Code} code a `setIndex`
	 * @returns {Emitted} it
	 */
	writeSetIndex({ items = [], isValue = false }) {
		const { module, binaryen } = this;
		const { i32, i64 } = binaryen;
		if (this.isCold) {
			const { before, values } = this.operands(items, [
				"value",
				"value",
				"value"
			]);
			return this.after(
				before,
				this.call("setValue", [...values, this.int(isValue ? 1 : 0)])
			);
		}
		const kind = this.kindOf(items[1]) === "number" ? "number" : "value";
		const { before, values } = this.operands(items, ["value", kind, "value"]);
		const held = this.addLocal(i64);
		const written = `written${held}`;
		const name = this.addLocal(this.typeOf(kind));
		const value = this.addLocal(i64);
		const { cell, at, isIndex } = this.startIndex(held, name, kind);
		const { isThere, place, isView } = this.elementOf(cell, at);
		return this.after(before, {
			expression: module.block(written, [
				module.local.set(held, values[0]),
				module.local.set(name, values[1]),
				module.local.set(value, values[2]),
				module.if(
					isIndex,
					module.if(
						isThere,
						module.if(
							module.i32.eqz(
								this.hasTag(module.i64.load(0, 8, place()), EMPTY)
							),
							module.block(null, [
								module.i64.store(0, 8, place(), this.get(value)),
								module.br(written)
							])
						),
						module.if(
							isView,
							module.br_if(
								written,
								this.call("viewSet", [
									module.local.get(cell, i32),
									module.local.get(at, i32),
									this.get(value)
								]).expression
							)
						)
					)
				),
				this.call("setValue", [
					this.get(held),
					this.convert(this.held(name, kind), "value"),
					this.get(value),
					this.int(isValue ? 1 : 0)
				]).expression
			]),
			kind: "none"
		});
	}

	/**
	 * @param {Code} code a `setMember`
	 * @returns {Emitted} it
	 */
	writeSetMember({ items = [], isValue = false }) {
		const { module, binaryen } = this;
		const { before, values } = this.operands(items, [
			"value",
			"value",
			"value"
		]);
		if (this.isCold) {
			return this.after(
				before,
				this.call("setCached", [
					...values,
					this.int(isValue ? 1 : 0),
					this.cache()
				])
			);
		}
		const held = this.addLocal(binaryen.i64);
		const value = this.addLocal(binaryen.i64);
		const cell = this.addLocal(binaryen.i32);
		const cache = this.addLocal(binaryen.i32);
		const at = (/** @type {number} */ offset) =>
			module.i32.load(offset, 4, module.local.get(cache, binaryen.i32));
		return {
			expression: module.block(null, [
				...before,
				module.local.set(held, values[0]),
				module.local.set(value, values[2]),
				module.local.set(cache, this.cache()),
				module.if(
					module.if(
						this.hasTag(this.get(held), OBJECT),
						module.i32.and(
							module.i32.eq(
								module.i32.load(
									OBJECT_SHAPE,
									4,
									module.local.tee(
										cell,
										module.i32.wrap(this.get(held)),
										binaryen.i32
									)
								),
								at(0)
							),
							module.i32.eqz(at(8))
						),
						this.int(0)
					),
					module.i64.store(
						0,
						8,
						module.i32.add(
							module.i32.load(
								OBJECT_SLOTS,
								4,
								module.local.get(cell, binaryen.i32)
							),
							at(4)
						),
						this.get(value)
					),
					this.call("setCached", [
						this.get(held),
						values[1],
						this.get(value),
						this.int(isValue ? 1 : 0),
						module.local.get(cache, binaryen.i32)
					]).expression
				)
			]),
			kind: "none"
		};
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
		this.firstLocal = PARAMETERS + this.types.length;
		for (const kind of this.kinds) this.types.push(this.typeOf(kind));
		this.homes = this.findKept().map((isKept) => (isKept ? this.slot() : -1));
		for (const [i, slot] of this.homes.entries()) {
			if (slot !== -1) {
				this.kept.push({ local: this.localOf(i), slot, kind: this.kinds[i] });
			}
		}
		const { caches } = program;
		const body = this.as(lowered.code, "none");
		if (this.slots === 0 && !this.needsFrame && !this.isFrameless) {
			// Nothing to keep: written again without the frame.
			program.caches = caches;
			new FunctionEmitter(program, lowered, true).emit();
			return;
		}
		// At least this much, so the stack in memory ends before the engine's own.
		const bytes = Math.max(
			this.isCold ? Math.ceil(this.slots / 2) * 16 : this.slots * 8,
			this.isCold ? SMALLEST_COLD_FRAME : SMALLEST_FRAME
		);
		const steps = [
			...(this.isFrameless ? [] : this.enter(bytes)),
			body,
			this.writeReturn(program.word(UNDEFINED))
		];
		module.addFunction(
			program.functionName(lowered.index),
			program.signature,
			binaryen.i64,
			this.types,
			module.block(null, steps, binaryen.i64)
		);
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
		if (this.isCold && !lowered.isResumable) {
			return [
				module.local.set(
					this.frame,
					module.call(program.coldEnter(), [this.int(bytes)], i32)
				),
				module.local.set(top, module.i32.add(frame(), this.int(bytes)))
			];
		}
		/** @type {ExpressionRef[]} */
		const steps = [
			module.local.set(this.frame, module.i32.load(0, 4, this.int(STACK_TOP))),
			module.local.set(top, module.i32.add(frame(), this.int(bytes))),
			module.if(
				module.i32.gt_u(
					module.local.get(top, i32),
					module.i32.load(0, 4, this.int(STACK_LIMIT))
				),
				this.call("failStack", []).expression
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
		} else if (bytes <= 256) {
			const zero = () => module.v128.const(Array.from({ length: 16 }, () => 0));
			for (let at = 0; at + 16 <= bytes; at += 16) {
				steps.push(module.v128.store(at, 8, frame(), zero()));
			}
			if (bytes % 16 !== 0) {
				steps.push(this.store(bytes / 8 - 1, program.word(BigInt(0))));
			}
		} else {
			steps.push(module.memory.fill(frame(), this.int(0), this.int(bytes)));
		}
		steps.push(
			module.i32.store(0, 4, this.int(STACK_TOP), module.local.get(top, i32)),
			...this.poll()
		);
		return steps;
	}
}

module.exports = { ProgramEmitter };
