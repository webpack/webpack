/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The functions of WebAssembly at the boundary `boundary.js` plans. One for
 * each strict function a dynamic file calls: it takes and gives dynamic values,
 * and throws a strict error as a dynamic one. One for each dynamic function a
 * strict file calls: it takes and gives strict values, and what is thrown goes
 * on as a strict error, so that strict frames release what they own.
 *
 * A function goes over as what `surface.js` wrote for it: to strict code as its
 * place on the stack, which a closure there holds, and to dynamic code as an
 * object that calls the strict value. An instance goes over as itself, to
 * dynamic code behind its handle: see `instances.js`.
 */

const path = require("path");
const {
	ABSENT_BOOL,
	ABSENT_FLOAT_BITS,
	ABSENT_INTEGER,
	isBitsAcross,
	isBoolLiteral,
	literalFloatBits,
	optionalBase
} = require("../type-text");
const { INTRINSICS } = require("./intrinsics");
const { FIELD_ORDER, INTEGERS, LIST_KINDS, VIEW_KINDS } = require("./surface");

/** @typedef {import("binaryen").default.Module} BinaryenModule */
/** @typedef {number} ExpressionRef */
/** @import { ExposedClass } from "../compile.js" */
/** @import { CompiledModule } from "../instantiate.js" */
/** @import { Boundary } from "./boundary.js" */
/** @import { Binaryen, RuntimeSignature } from "./emit.js" */
/** @import { Crosser, Crossing } from "./surface.js" */

const ERROR_TAG = "ironclad.error";
const EXTERNAL_MODULE = "ironclad.external";
const HOST_MODULE = "ironclad.host";
const MATH_MODULE = "ironclad.math";
const TEXT_MODULE = "ironclad.text";

// What the runtime gives for the host's string functions a strict file uses.
/** @type {Map<string, string>} */
const TEXT_FUNCTIONS = new Map([
	["toLowerCase", "lowerText"],
	["toUpperCase", "upperText"]
]);

const FULL_WIDTH = 4294967295;
// Those whose `undefined` takes a word of its own, past an integer's 32 bits.
const WIDENED = new Set(["i8", "i16", "i32", "u8", "u16", "u32"]);

// The stack of the values that compiled frames hold: see `cells.js`.
const STACK_TOP = 356;
const TAG_NUMBERS_END = 0x7ff1;
const TAG_COUNT = 7;
const TAG_BIGINT = 0x7ff2;
const TAG_BOOLEAN = 0x7ff3;
const TAG_STRING = 0x7ff6;
const UNDEFINED = BigInt("0x7ff4000000000001");
const NULL = BigInt("0x7ff4000000000002");
const FALSE = BigInt("0x7ff3000000000000");
const NOT_A_NUMBER = BigInt("0x7ff8000000000000");
// What a strict function leaves the call to the dynamic one with, and what no
// property holds.
const HOLE = BigInt("0x7ff4000000000003");
const NOTHING_KNOWN = BigInt("0x7ff4000000000006");
// How often a function may give up midway before it is entered no more: each
// time costs what it did until then, and an exception.
const GIVING_UP_LIMIT = 100;
// Where `getOwn` leaves what it found, and an object its slots: see `cells.js`.
const SCRATCH = 428;
const FOUND_FLAGS = 8;
const FOUND_PLACE = 12;
const OBJECT_SLOTS = 12;
const IS_ACCESSOR = 8;
// What a field that does not cross, or is moved out for now, is read as.
const UNREADABLE = BigInt("0x7ff4000000000005");
// How many strict functions dynamic code called are running, and where a
// record keeps its instance and its class's number: see `cells.js`.
const STRICT_DEPTH = 524;
const RECORD_ADDRESS = 0;
const RECORD_KIND = 8;
// `PAUSED_COPIES` of `cells.js`.
const PAUSED_COPIES = 644;
// `ABSENT_FUNCTION` of `compile.js`.
const ABSENT_FUNCTION = BigInt(-1);
// The functions strict code passes as values.
const VALUES = "ironclad.table";
// A closure an adapter of `surface.js` makes, and what calls a top-level function.
const ADAPTED_REGEXP = /(?:^|:)strict\$(?:read)?\d+~callback@/;
// As `compile.js` names what counts a holder more and one fewer, and a kind of `instances.js`.
const FUNCTION_RETAIN = "ironclad.function.retain";
const FUNCTION_RELEASE = "ironclad.function.release";
const FUNCTION_KINDS = 1000000;
// What `STRICT_CROSSED` is asked for: see `library/strict.js`.
const STORED = 2;
const SETTLED = 3;
const KEPT = 4;
// The last error dynamic code threw into strict code, until such code runs again.
const PENDING = "strict$pending";
// One strict code keeps, whose frame counts its holders.
const KEPT_REGEXP = /~kept$/;
const TOP_LEVEL_REGEXP = /^[^@]*~value(?:\+\d+)?$/;
// Whether a closure is only asked which dynamic function it calls, and the answer.
const IS_ASKING = "strict$isAsking";
const ASKED = "strict$asked";
// What `STRICT_BUSY` and `STRICT_LEND` of `library/strict.js` are asked.
const IS_BORROWED = 0;
const IS_MOVED = 1;
const IS_REFUSED = 2;
const IS_HELD = 3;
const LAST = -1;
const KNOWN = -2;
// Whether a strict function that borrows what another may change still runs.
const HOLDING = "strict$holding";
// What `library/strict.js` tells of an error.
const NAME = 0;
const MESSAGE = 1;

/** @typedef {NonNullable<CompiledModule["exposed"]>} Exposed */

/**
 * Writes the functions into the module that has the runtime and the strict files.
 */
class CrossingWriter {
	/**
	 * @param {BinaryenModule} module the module
	 * @param {Binaryen} binaryen Binaryen
	 * @param {Boundary} boundary what crosses
	 * @param {{ names: Map<string, string>, tag: string, strictTag: string | null, compiled: CompiledModule }} linked the function each export is, the names of the two tags, `null` when no strict code throws, and what the strict compiler says of the module
	 */
	constructor(module, binaryen, boundary, { names, tag, strictTag, compiled }) {
		/** @type {BinaryenModule} */
		this.module = module;
		/** @type {Binaryen} */
		this.binaryen = binaryen;
		/** @type {Boundary} */
		this.boundary = boundary;
		/** @type {Map<string, string>} */
		this.names = names;
		/** @type {string} */
		this.tag = tag;
		/** @type {string | null} */
		this.strictTag = strictTag;
		// Whether strict code may have an error still that leaves it.
		this.keepsErrors =
			boundary.sharesErrors && names.has("ironclad.error.isKept");
		const { exposed, trapped, imports, guarded } = compiled;
		// The exports that borrow what one that a dynamic function calls may change.
		/** @type {Set<string>} */
		this.holders = new Set(guarded.holders);
		/** @type {Set<string>} */
		this.writers = new Set(guarded.writers);
		/** @type {CompiledModule["imports"]} */
		this.imports = imports;
		/** @type {Exposed} */
		this.exposed = /** @type {Exposed} */ (exposed);
		// The adapters the strict compiler refused.
		/** @type {Set<string>} */
		this.trapped = new Set(trapped);
		/** @type {boolean} */
		this.hasClasses = boundary.classes.length > 0;
		// The function that shows dynamic code an instance, by its class.
		/** @type {Set<string>} */
		this.shown = new Set();
		// The locals of the function being written, after its parameters.
		/** @type {number[]} */
		this.locals = [];
		/** @type {number} */
		this.parameterCount = 0;
		// Whether `-0` is no integer.
		/** @type {boolean} */
		this.isExact = false;
	}

	/**
	 * @param {number} value an integer
	 * @returns {ExpressionRef} it
	 */
	int(value) {
		return this.module.i32.const(value);
	}

	/**
	 * @param {bigint} value a value's bits
	 * @returns {ExpressionRef} it
	 */
	word(value) {
		return this.module.i64.const(value);
	}

	/**
	 * @param {number} type a type of WebAssembly
	 * @returns {number} a new local of it
	 */
	addLocal(type) {
		return this.parameterCount + this.locals.push(type) - 1;
	}

	/**
	 * @param {string} name an export
	 * @param {ExpressionRef[]} args its arguments
	 * @param {number} type what it gives
	 * @returns {ExpressionRef} a call of it
	 */
	call(name, args, type) {
		const target = this.names.get(name);
		if (target === undefined) throw new Error(`the runtime has no ${name}`);
		return this.module.call(target, args, type);
	}

	/**
	 * @param {string} hook a function of `library/strict.js`
	 * @param {ExpressionRef[]} args its arguments
	 * @returns {ExpressionRef} a call of it
	 */
	callHook(hook, args) {
		return this.call(
			"callHook",
			[
				this.int(INTRINSICS[hook]),
				this.int(args.length),
				...args,
				...Array.from({ length: 4 - args.length }, () => this.word(UNDEFINED))
			],
			this.binaryen.i64
		);
	}

	/**
	 * @param {number} value an integer
	 * @returns {ExpressionRef} it as a dynamic value
	 */
	numberValue(value) {
		return this.module.i64.reinterpret(this.module.f64.const(value));
	}

	/**
	 * @param {ExpressionRef} value an `i32`
	 * @returns {ExpressionRef} it as a dynamic value
	 */
	numberOf(value) {
		const { module } = this;
		return module.i64.reinterpret(module.f64.convert_s.i32(value));
	}

	/**
	 * @param {Crossing} crossing a strict type
	 * @param {boolean=} isInward whether it goes to strict code, a function as its place then
	 * @returns {number} the type of WebAssembly that holds it, as `compile.js` has it
	 */
	typeOf({ type, takesUndefined, takesNull, shape }, isInward = true) {
		const { none, i32, i64, f32, f64 } = this.binaryen;
		if (type === "void") return none;
		if (type === "i64" || type === "u64") return i64;
		if (shape !== undefined) return isInward ? i32 : i64;
		const isOptional = takesUndefined || takesNull;
		if (type === "f64") return f64;
		if (type === "f32") return isOptional ? f64 : f32;
		return isOptional && WIDENED.has(type) ? i64 : i32;
	}

	/**
	 * @param {Crossing} crossing a strict type
	 * @returns {ExpressionRef} what stands there for `undefined` or `null`
	 */
	absent({ type, isFalseAbsent }) {
		const { module } = this;
		if (type === "f64" || type === "f32") {
			return module.f64.reinterpret(this.word(ABSENT_FLOAT_BITS));
		}
		if (WIDENED.has(type)) return this.word(ABSENT_INTEGER);
		return this.int(
			type === "bool" && isFalseAbsent !== true ? ABSENT_BOOL : 0
		);
	}

	/**
	 * Checks a dynamic value against a strict type and converts it: for an
	 * integer the check and the conversion are one, as a tag is no number.
	 * @param {Crossing} crossing the strict type
	 * @param {number} value the local holding the value
	 * @param {number} into the local it goes to; a function's is only checked
	 * @param {ExpressionRef} fail what runs when it does not fit, and never ends
	 * @param {number=} record the local an instance's record goes to
	 * @returns {ExpressionRef} what does it
	 */
	enter(crossing, value, into, fail, record = -1) {
		const { module, binaryen } = this;
		const { i32, i64 } = binaryen;
		const { type, takesUndefined, takesNull, shape, isInstance } = crossing;
		const isOptional = takesUndefined || takesNull;
		const given = () => module.local.get(value, i64);
		const tag = () =>
			module.i32.wrap(module.i64.shr_u(given(), this.word(BigInt(48))));
		const double = () => module.f64.reinterpret(given());
		/** @type {ExpressionRef} */
		let step;
		const bounds = INTEGERS.get(type);
		if (bounds !== undefined) {
			const [least, greatest] = bounds;
			const isSigned = least < 0;
			const whole = this.addLocal(i32);
			const held = () => module.local.get(whole, i32);
			const back = isSigned
				? module.f64.convert_s.i32(held())
				: module.f64.convert_u.i32(held());
			/** @type {ExpressionRef[]} */
			const misfits = [
				this.isExact
					? module.i64.ne(module.i64.reinterpret(back), given())
					: module.f64.ne(back, double())
			];
			if (greatest - least !== FULL_WIDTH) {
				misfits.push(
					module.i32.gt_u(
						module.i32.sub(held(), this.int(least)),
						this.int(greatest - least)
					)
				);
			}
			if (type === "NonZeroI32") misfits.push(module.i32.eqz(held()));
			step = module.block(null, [
				module.local.set(
					whole,
					isSigned
						? module.i32.trunc_s_sat.f64(double())
						: module.i32.trunc_u_sat.f64(double())
				),
				module.if(
					misfits.reduce((left, right) => module.i32.or(left, right)),
					fail
				),
				module.local.set(
					into,
					isOptional && WIDENED.has(type)
						? isSigned
							? module.i64.extend_s(held())
							: module.i64.extend_u(held())
						: held()
				)
			]);
		} else if (type === "f64" || type === "f32") {
			const isTagged = module.i32.lt_u(
				module.i32.sub(tag(), this.int(TAG_NUMBERS_END)),
				this.int(TAG_COUNT)
			);
			const rounded = () => module.f32.demote(double());
			// A double an `f32` does not hold would change; a `NaN` never equals itself.
			const misfit =
				type === "f64"
					? isTagged
					: module.i32.or(
							isTagged,
							module.i32.and(
								module.f64.ne(module.f64.promote(rounded()), double()),
								module.f64.eq(double(), double())
							)
						);
			step = module.block(null, [
				module.if(misfit, fail),
				module.local.set(
					into,
					type === "f64" || isOptional ? double() : rounded()
				)
			]);
		} else if (type === "i64" || type === "u64") {
			const word = () => module.local.get(into, i64);
			step = module.block(null, [
				module.if(module.i32.ne(tag(), this.int(TAG_BIGINT)), fail),
				module.local.set(into, this.call("wordOfBigInt", [given()], i64)),
				// One that does not fit is another number once it is 64 bits.
				module.if(
					module.i32.eqz(
						this.call(
							"strictEquals",
							[
								given(),
								this.call(
									"bigIntOfWord",
									[word(), this.int(type === "i64" ? 1 : 0)],
									i64
								)
							],
							i32
						)
					),
					fail
				)
			]);
		} else if (shape !== undefined) {
			step = module.block(null, [
				module.if(
					module.i32.eqz(this.call("isCallable", [given()], i32)),
					fail
				),
				module.local.set(into, this.int(1))
			]);
		} else if (isInstance) {
			const held = () => module.local.get(record, i32);
			const kind = () => module.i32.load(RECORD_KIND, 4, held());
			const isOther = this.kindsOf(type)
				.map(([, each]) => module.i32.ne(kind(), this.int(each)))
				.reduce((left, right) => module.i32.and(left, right));
			const view = VIEW_KINDS.get(type);
			const isLent =
				crossing.mode === "borrow" || crossing.mode === "borrowMut";
			step = module.block(null, [
				module.local.set(record, this.call("recordOf", [given()], i32)),
				...(view === undefined
					? []
					: [
							module.if(
								module.i32.eqz(held()),
								module.local.set(
									record,
									this.call(
										"lendView",
										[given(), this.int(view), this.int(isLent ? 0 : 1)],
										i32
									)
								)
							)
						]),
				module.if(module.if(held(), isOther, this.int(1)), fail),
				module.local.set(into, module.i32.load(RECORD_ADDRESS, 4, held()))
			]);
		} else {
			const isText = type === "string";
			step = module.block(null, [
				module.if(
					module.i32.ne(tag(), this.int(isText ? TAG_STRING : TAG_BOOLEAN)),
					fail
				),
				module.local.set(
					into,
					isText
						? this.call("countedTextOf", [given()], i32)
						: module.i32.wrap(given())
				)
			]);
		}
		if (crossing.literal !== undefined) {
			// The library gives `true` for it: see `STRICT_HOST_VALUE`.
			step = module.if(
				module.i64.eq(given(), this.word(FALSE | BigInt(1))),
				module.local.set(
					into,
					module.f64.reinterpret(
						this.word(BigInt.asIntN(64, literalFloatBits(crossing.literal)))
					)
				),
				step
			);
		}
		if (!isOptional) return step;
		const isNothing = [
			...(takesUndefined ? [UNDEFINED] : []),
			...(takesNull ? [NULL] : [])
		]
			.map((word) => module.i64.eq(given(), this.word(word)))
			.reduce((left, right) => module.i32.or(left, right));
		return module.if(
			isNothing,
			module.local.set(into, this.absent(crossing)),
			step
		);
	}

	/**
	 * @param {string} name a class
	 * @returns {[number | null, number, ExposedClass][]} it and each class that extends it: what its instances start with, its number, and what the strict compiler says of it
	 */
	kindsOf(name) {
		const { lists } = this.boundary;
		const number = VIEW_KINDS.get(name) || LIST_KINDS + lists.indexOf(name);
		if (number >= LIST_KINDS || VIEW_KINDS.has(name)) {
			return [
				[
					null,
					number,
					{
						drop: "",
						members: [],
						holders: null,
						isStatic: false,
						fields: new Map()
					}
				]
			];
		}
		const { classes } = this.exposed;
		return classes[name].members.map(([member, id]) => [
			id,
			this.boundary.classes.findIndex((plan) => plan.name === member),
			classes[member]
		]);
	}

	/**
	 * @param {string} name a class
	 * @returns {string} the function that gives an instance's handle: it takes the instance, whether that is given away, and the record and place of the field it was read from
	 */
	shows(name) {
		const { module, binaryen } = this;
		const { i32, i64 } = binaryen;
		const own = `strict$show:${name}`;
		if (this.shown.has(own)) return own;
		this.shown.add(own);
		const get = (/** @type {number} */ index) => module.local.get(index, i32);
		const kinds = this.kindsOf(name);
		const show = (/** @type {[number | null, number, ExposedClass]} */ at) =>
			this.call(
				"handleOf",
				[
					get(0),
					this.int(at[1]),
					this.int(
						at[2].isStatic ? -2 : at[2].holders === null ? -1 : at[2].holders
					),
					get(1),
					get(2),
					get(3)
				],
				i64
			);
		module.addFunction(
			own,
			binaryen.createType([i32, i32, i32, i32]),
			i64,
			[],
			module.block(null, [
				// Moved out of its field for now, by a function still running.
				module.if(module.i32.eqz(get(0)), module.return(this.word(UNREADABLE))),
				...kinds
					.slice(1)
					.map((kind) =>
						module.if(
							module.i32.eq(
								module.i32.load(0, 4, get(0)),
								this.int(/** @type {number} */ (kind[0]))
							),
							module.return(show(kind))
						)
					),
				show(kinds[0])
			])
		);
		return own;
	}

	/**
	 * @param {Crossing} crossing a strict type
	 * @param {number} held the local holding a value of it; a string's reference is taken
	 * @param {boolean=} isGiven whether an instance is given away, and lent if not
	 * @param {[ExpressionRef, number]=} from the record of the instance it is a field of, and where that is
	 * @returns {ExpressionRef} it as a dynamic value
	 */
	leave(crossing, held, isGiven = true, from = [this.int(0), 0]) {
		const { module, binaryen } = this;
		const { i64, f32 } = binaryen;
		const { type, takesUndefined, takesNull, isInstance } = crossing;
		if (type === "void") return this.word(UNDEFINED);
		if (type === "i64" || type === "u64") {
			return this.call(
				"bigIntOfWord",
				[module.local.get(held, i64), this.int(type === "i64" ? 1 : 0)],
				i64
			);
		}
		const isOptional = takesUndefined || takesNull;
		const wasm = this.typeOf(crossing);
		const get = () => module.local.get(held, wasm);
		/** @type {ExpressionRef} */
		let made;
		/** @type {ExpressionRef} */
		let isAbsent;
		const bounds = INTEGERS.get(type);
		if (bounds !== undefined) {
			const whole = wasm === i64 ? module.i32.wrap(get()) : get();
			made = module.i64.reinterpret(
				bounds[0] < 0
					? module.f64.convert_s.i32(whole)
					: module.f64.convert_u.i32(whole)
			);
			isAbsent =
				wasm === i64
					? module.i64.eq(get(), this.word(ABSENT_INTEGER))
					: module.i32.eqz(get());
		} else if (type === "f64" || type === "f32") {
			const double = () => (wasm === f32 ? module.f64.promote(get()) : get());
			// Every `NaN` leaves as the one no tag looks like.
			made = module.if(
				module.f64.ne(double(), double()),
				this.word(NOT_A_NUMBER),
				module.i64.reinterpret(double())
			);
			isAbsent = module.i64.eq(
				module.i64.reinterpret(double()),
				this.word(ABSENT_FLOAT_BITS)
			);
		} else if (type === "bool") {
			made = module.i64.or(module.i64.extend_u(get()), this.word(FALSE));
			isAbsent = module.i32.eq(get(), this.int(ABSENT_BOOL));
		} else if (isInstance) {
			made = module.call(
				this.shows(type),
				[get(), this.int(isGiven ? 1 : 0), from[0], this.int(from[1])],
				i64
			);
			isAbsent = module.i32.eqz(get());
		} else {
			made = this.call("fromText", [get()], i64);
			isAbsent = module.i32.eqz(get());
		}
		if (!isOptional) return made;
		return module.if(
			isAbsent,
			this.word(takesUndefined ? UNDEFINED : NULL),
			made
		);
	}

	/**
	 * @param {number} text the local holding a string
	 * @returns {ExpressionRef} what takes a reference to it
	 */
	retain(text) {
		const { none, i32 } = this.binaryen;
		return this.call("strict$retain", [this.module.local.get(text, i32)], none);
	}

	/**
	 * @param {number} text the local holding a string
	 * @returns {ExpressionRef} what lets go of a reference to it
	 */
	release(text) {
		const { none, i32 } = this.binaryen;
		return this.call(
			"ironclad.stringRelease",
			[this.module.local.get(text, i32)],
			none
		);
	}

	/**
	 * @param {string} name the function's name
	 * @param {number[]} parameters its parameters' types
	 * @param {number} result what it gives
	 * @param {() => ExpressionRef[]} write writes its body
	 * @returns {void}
	 */
	addFunction(name, parameters, result, write) {
		const { module, binaryen } = this;
		this.parameterCount = parameters.length;
		this.locals = [];
		const body = write();
		module.addFunction(
			name,
			binaryen.createType(parameters),
			result,
			this.locals,
			module.block(null, body, result)
		);
	}

	/**
	 * Adds what notes the last error dynamic code threw, if strict code has it
	 * still, as dynamic code runs again.
	 * @returns {void}
	 */
	addSettle() {
		const { module, binaryen } = this;
		const { i32, none } = binaryen;
		module.addGlobal(PENDING, i32, true, this.int(0));
		this.addFunction("strict$settle", [], none, () => {
			const at = this.addLocal(i32);
			return [
				module.local.set(at, module.global.get(PENDING, i32)),
				module.global.set(PENDING, this.int(0)),
				module.if(
					this.call("isSharedError", [module.local.get(at, i32)], i32),
					module.drop(
						this.callHook("STRICT_CROSSED", [
							this.numberOf(module.local.get(at, i32)),
							this.numberValue(SETTLED)
						])
					)
				)
			];
		});
	}

	/**
	 * @returns {ExpressionRef[]} what goes where dynamic code is about to run
	 */
	settle() {
		const { module, binaryen, boundary } = this;
		return boundary.imported.length === 0
			? []
			: [
					module.if(
						module.global.get(PENDING, binaryen.i32),
						module.call("strict$settle", [], binaryen.none)
					)
				];
	}

	/**
	 * @param {number} text a local
	 * @param {string} part `name` or `message`
	 * @returns {ExpressionRef} that of the strict error a function is given first, as a value
	 */
	readError(text, part) {
		const { module, binaryen } = this;
		const { i32, i64 } = binaryen;
		return module.block(
			null,
			[
				module.local.set(
					text,
					this.call(`ironclad.error.${part}`, [module.local.get(0, i32)], i32)
				),
				this.retain(text),
				this.call("fromText", [module.local.get(text, i32)], i64)
			],
			i64
		);
	}

	/**
	 * Adds what is asked before strict code writes a field of an error, and told
	 * after: dynamic code may have it too.
	 * @param {string} own the import strict code calls for that
	 * @returns {void}
	 */
	addChanges(own) {
		const { module, binaryen, boundary } = this;
		const { i32, none } = binaryen;
		module.removeFunction(own);
		this.addFunction(own, [i32, i32], none, () => {
			const error = () => module.local.get(0, i32);
			const text = this.addLocal(i32);
			return [
				module.if(
					module.i32.eqz(this.call("isSharedError", [error()], i32)),
					module.return()
				),
				module.if(
					module.local.get(1, i32),
					module.block(null, [
						...(boundary.tellsErrors
							? [this.call("strict$tell", [error()], none)]
							: []),
						module.drop(
							this.callHook("STRICT_CHANGED", [
								this.numberOf(error()),
								this.readError(text, "name"),
								this.readError(text, "message")
							])
						)
					]),
					module.if(
						module.i64.ne(
							this.callHook("STRICT_CHANGED", [this.numberOf(error())]),
							this.word(FALSE | BigInt(1))
						),
						this.call("strict$refuse", [], none)
					)
				)
			];
		});
	}

	/**
	 * Adds the function that throws a strict error as a dynamic one, and lets it go.
	 * @returns {void}
	 */
	addErrorExit() {
		const { module, binaryen, boundary } = this;
		const { i32, i64, none } = binaryen;
		this.addFunction("strict$exit", [i32], none, () => {
			const error = () => module.local.get(0, i32);
			const text = this.addLocal(i32);
			const value = this.addLocal(i64);
			const release = () =>
				this.call("ironclad.error.release", [error()], none);
			const read = (/** @type {string} */ part) => this.readError(text, part);
			/** @type {ExpressionRef[]} */
			const steps = [];
			const isKept = () =>
				this.keepsErrors
					? this.call("ironclad.error.isKept", [error()], i32)
					: this.int(0);
			// One that came in has been marked, as has one strict code still has.
			const isShared = boundary.imported.length > 0 || this.keepsErrors;
			if (boundary.imported.length > 0) {
				// The one that leaves is given back as it is.
				steps.push(
					module.if(
						module.i32.eq(module.global.get(PENDING, i32), error()),
						module.global.set(PENDING, this.int(0))
					),
					...this.settle()
				);
			}
			if (isShared) {
				steps.push(
					module.if(
						this.call("isSharedError", [error()], i32),
						module.block(null, [
							module.local.set(
								value,
								this.callHook("STRICT_CROSSED", [
									this.numberOf(error()),
									this.numberOf(isKept())
								])
							),
							release(),
							module.throw(this.tag, [module.local.get(value, i64)])
						])
					)
				);
			}
			if (boundary.tellsErrors) {
				steps.push(this.call("strict$tell", [error()], none));
			}
			steps.push(
				module.local.set(
					value,
					this.callHook("STRICT_ERROR", [read("name"), read("message")])
				),
				...(this.keepsErrors
					? [
							module.if(
								isKept(),
								module.block(null, [
									this.call("markError", [error()], none),
									module.local.set(
										value,
										this.callHook("STRICT_CROSSED", [
											this.numberOf(error()),
											this.numberValue(KEPT),
											module.local.get(value, i64)
										])
									)
								])
							)
						]
					: []),
				release(),
				module.throw(this.tag, [module.local.get(value, i64)])
			);
			return steps;
		});
	}

	/**
	 * Adds what a dynamic file calls a strict function by.
	 * @param {Crosser} crosser the function
	 * @param {number} number its number
	 * @returns {RuntimeSignature} what `emit.js` takes it as
	 */
	addExported(crosser, number) {
		const { module, binaryen, strictTag, boundary, hasClasses } = this;
		const { i32, i64, none } = binaryen;
		const { name, parameters, returns, isInvoker, adapter } = crosser;
		// A collection may run once a dynamic function is called.
		const collects = boundary.imported.length > 0;
		const own = `strict${number}`;
		// A strict function value comes first, as its place in the table and its frame.
		const first = isInvoker ? 2 : 0;
		const isRefused = adapter !== undefined && this.trapped.has(adapter);
		const { receiver, origin } = crosser;
		const method =
			receiver === undefined ? undefined : this.exposed.methods[receiver];
		const lenders =
			origin === undefined ? undefined : this.exposed.lenders.get(origin.file);
		const isLent =
			adapter === undefined &&
			(method !== undefined
				? method.lends
				: lenders !== undefined &&
					lenders.has(/** @type {{ name: string }} */ (origin).name));
		const isWriting = (/** @type {number} */ i) =>
			i === 0 && method !== undefined
				? method.mutates
				: parameters[i].mode === "borrowMut";
		const isMoved = (/** @type {number} */ i) =>
			parameters[i].mode !== "borrow" && parameters[i].mode !== "borrowMut";

		/**
		 * @returns {ExpressionRef[]} the function's body
		 */
		const write = () => {
			// A typed array may be a copy for this call, which ends whatever happens.
			const copied = parameters.some(
				({ type, mode }) =>
					VIEW_KINDS.has(type) && (mode === "borrow" || mode === "borrowMut")
			)
				? this.addLocal(i32)
				: -1;
			const endCopies = () =>
				copied === -1
					? []
					: [this.call("endCopies", [module.local.get(copied, i32)], none)];
			const busy = (/** @type {number} */ index, /** @type {number} */ what) =>
				module.block(null, [
					...endCopies(),
					module.drop(
						this.callHook("STRICT_BUSY", [
							this.numberValue(number),
							this.numberValue(index),
							this.numberValue(what)
						])
					),
					module.unreachable()
				]);
			if (isRefused) return [busy(0, IS_REFUSED)];
			const holding = () => module.global.get(HOLDING, i32);
			const held = parameters.map((crossing) =>
				this.addLocal(this.typeOf(crossing))
			);
			const records = parameters.map(({ isInstance }) =>
				isInstance ? this.addLocal(i32) : -1
			);
			const record = (/** @type {number} */ i) =>
				module.local.get(records[i], i32);
			// Checked in order, before anything is taken: nothing to undo.
			const steps = parameters.map((crossing, i) =>
				this.enter(
					crossing,
					i + first,
					held[i],
					module.block(null, [
						...endCopies(),
						module.drop(
							this.callHook("STRICT_MISMATCH", [
								this.numberValue(number),
								this.numberValue(i),
								module.local.get(i + first, i64)
							])
						)
					]),
					records[i]
				)
			);
			if (copied !== -1) {
				steps.unshift(module.local.set(copied, this.call("lastCopy", [], i32)));
			}
			if (this.writers.has(name)) {
				steps.unshift(module.if(holding(), busy(0, IS_HELD)));
			}
			/** @type {(() => ExpressionRef)[]} */
			const undo = [];
			const undone = () => [...undo].reverse().map((step) => step());
			for (const [i, { isInstance, isTouched }] of parameters.entries()) {
				if (!isInstance || isTouched) continue;
				const taken = isMoved(i)
					? this.call("giveInstance", [record(i)], i32)
					: this.call(
							"acquireInstance",
							[record(i), this.int(isWriting(i) ? 1 : 0)],
							i32
						);
				const isThere = () => module.local.get(held[i], i32);
				steps.push(
					module.if(
						isThere(),
						module.if(
							module.i32.eqz(taken),
							module.block(null, [
								...undone(),
								busy(i, isMoved(i) ? IS_MOVED : IS_BORROWED)
							])
						)
					)
				);
				undo.push(() =>
					module.if(
						isThere(),
						isMoved(i)
							? this.call("takeInstance", [record(i)], none)
							: this.call("releaseInstance", [record(i)], none)
					)
				);
			}
			/** @type {(() => ExpressionRef)[]} */
			const after = parameters.flatMap(({ isInstance, isTouched }, i) =>
				!isInstance || isTouched || isMoved(i)
					? []
					: () =>
							module.if(
								module.local.get(held[i], i32),
								this.call("releaseInstance", [record(i)], none)
							)
			);
			if (collects) {
				for (const [i, { type }] of parameters.entries()) {
					if (type !== "string") continue;
					steps.push(this.retain(held[i]));
					after.push(() => this.release(held[i]));
				}
			}
			const functions = parameters.flatMap(({ shape }, i) =>
				shape === undefined ? [] : i
			);
			if (functions.length > 0) {
				const top = this.addLocal(i32);
				const frame = () => module.local.get(top, i32);
				steps.push(
					module.local.set(top, module.i32.load(0, 4, this.int(STACK_TOP))),
					...functions.flatMap((i, slot) => [
						module.i64.store(
							slot * 8,
							8,
							frame(),
							module.local.get(i + first, i64)
						),
						module.if(
							module.local.get(held[i], i32),
							module.local.set(
								held[i],
								module.i32.add(frame(), this.int(slot * 8))
							)
						)
					]),
					module.i32.store(
						0,
						4,
						this.int(STACK_TOP),
						module.i32.add(frame(), this.int(functions.length * 8))
					)
				);
				after.push(() => module.i32.store(0, 4, this.int(STACK_TOP), frame()));
			}
			if (hasClasses) {
				const depth = this.addLocal(i32);
				steps.push(
					module.local.set(
						depth,
						module.i32.load(0, 4, this.int(STRICT_DEPTH))
					),
					module.i32.store(
						0,
						4,
						this.int(STRICT_DEPTH),
						module.i32.add(module.local.get(depth, i32), this.int(1))
					)
				);
				after.push(() =>
					module.i32.store(
						0,
						4,
						this.int(STRICT_DEPTH),
						module.local.get(depth, i32)
					)
				);
			}
			if (this.holders.has(name)) {
				const before = this.addLocal(i32);
				steps.push(
					module.local.set(before, holding()),
					module.global.set(HOLDING, this.int(1))
				);
				after.push(() =>
					module.global.set(HOLDING, module.local.get(before, i32))
				);
			}
			const releases = () => [...after].reverse().map((step) => step());
			const type = this.typeOf(returns);
			let call = this.call(
				name,
				[
					...(isInvoker ? [this.functionValue()] : []),
					...held.map((local, i) =>
						module.local.get(local, this.typeOf(parameters[i]))
					)
				],
				type
			);
			const result = returns.type === "void" ? -1 : this.addLocal(type);
			if (result !== -1) call = module.local.set(result, call);
			if (strictTag !== null) {
				const error = this.addLocal(i32);
				call = module.try(
					"",
					call,
					[strictTag],
					[
						module.block(null, [
							module.local.set(error, module.i32.pop()),
							...releases(),
							...endCopies(),
							module.call("strict$exit", [module.local.get(error, i32)], none),
							module.unreachable()
						])
					]
				);
			}
			steps.push(call, ...this.settle(), ...releases());
			const left = this.leave(returns, result, !isLent);
			if (copied === -1) return [...steps, left];
			const given = this.addLocal(i64);
			return [
				...steps,
				module.local.set(given, left),
				...endCopies(),
				module.local.get(given, i64)
			];
		};
		const taken = Array.from({ length: parameters.length + first }, () => i64);
		this.addFunction(own, taken, i64, write);
		module.addFunctionExport(own, own);
		return {
			parameters: taken.map(() => "value"),
			returns: "value",
			// What does not fit is thrown by the library, which may collect too.
			collects: true
		};
	}

	/**
	 * Adds what a dynamic function calls its strict twin by: it gives the hole
	 * where that cannot do as Node.js does, and the dynamic one goes on.
	 * @param {Crosser} crosser the function
	 * @param {number} number its number
	 * @returns {RuntimeSignature} what `emit.js` takes it as
	 */
	addTwin({ name, parameters, returns, watched = [] }, number) {
		const { module, binaryen, strictTag } = this;
		const { i32, i64, none } = binaryen;
		const own = `strict${number}`;
		const count = `strict$givenUp:${number}`;
		module.addGlobal(count, i32, true, this.int(0));
		this.isExact = true;
		this.addFunction(
			own,
			parameters.map(() => i64),
			i64,
			() => {
				const leaves = () => module.return(this.word(HOLE));
				const held = parameters.map((crossing) =>
					this.addLocal(this.typeOf(crossing))
				);
				/** @type {ExpressionRef[]} */
				const steps = watched.map((at) =>
					module.if(
						module.i64.ne(
							module.i64.load(
								0,
								8,
								module.i32.add(
									module.i32.load(
										OBJECT_SLOTS,
										4,
										module.global.get(`strict$holder:${at}`, i32)
									),
									module.global.get(`strict$offset:${at}`, i32)
								)
							),
							module.global.get(`strict$known:${at}`, i64)
						),
						leaves()
					)
				);
				steps.push(
					...parameters.map((crossing, i) =>
						this.enter(crossing, i, held[i], leaves())
					)
				);
				const type = this.typeOf(returns);
				const result = this.addLocal(type);
				const run = module.local.set(
					result,
					this.call(
						name,
						held.map((local, i) =>
							module.local.get(local, this.typeOf(parameters[i]))
						),
						type
					)
				);
				if (strictTag === null) {
					steps.push(run);
				} else {
					const error = this.addLocal(i32);
					steps.push(
						module.if(
							module.i32.gt_u(
								module.global.get(count, i32),
								this.int(GIVING_UP_LIMIT)
							),
							leaves()
						),
						module.try(
							"",
							run,
							[strictTag],
							[
								module.block(null, [
									module.local.set(error, module.i32.pop()),
									// One of its own is thrown again by the dynamic function.
									module.if(
										module.local.get(error, i32),
										this.call(
											"ironclad.error.release",
											[module.local.get(error, i32)],
											none
										)
									),
									module.global.set(
										count,
										module.i32.add(module.global.get(count, i32), this.int(1))
									),
									leaves()
								])
							]
						)
					);
				}
				steps.push(this.leave(returns, result));
				return steps;
			}
		);
		this.isExact = false;
		module.addFunctionExport(own, own);
		return {
			parameters: parameters.map(() => "value"),
			returns: "value",
			collects: false
		};
	}

	/**
	 * Adds what remembers the built-ins that twins call, each a property's value.
	 * @returns {RuntimeSignature} what `emit.js` takes it as
	 */
	addWatch() {
		const { module, binaryen, boundary } = this;
		const { i32, i64, none } = binaryen;
		const own = "strict$watch";
		const numbers = Array.from({ length: boundary.watched }, (_, i) => i);
		for (const at of numbers) {
			module.addGlobal(`strict$holder:${at}`, i32, true, this.int(0));
			module.addGlobal(`strict$offset:${at}`, i32, true, this.int(0));
			module.addGlobal(`strict$known:${at}`, i64, true, this.word(BigInt(0)));
		}
		this.addFunction(own, [i32, i64, i64], none, () => {
			const holder = () => module.i32.wrap(module.local.get(1, i64));
			const found = (/** @type {number} */ part) =>
				module.i32.load(part, 4, module.i32.load(0, 4, this.int(SCRATCH)));
			const slots = () => module.i32.load(OBJECT_SLOTS, 4, holder());
			const offset = this.addLocal(i32);
			const known = this.addLocal(i64);
			return [
				module.local.set(known, this.word(NOTHING_KNOWN)),
				module.if(
					this.call(
						"getOwn",
						[module.local.get(1, i64), module.local.get(2, i64)],
						i32
					),
					module.if(
						module.i32.and(
							module.i32.ne(found(FOUND_PLACE), this.int(0)),
							module.i32.eqz(
								module.i32.and(found(FOUND_FLAGS), this.int(IS_ACCESSOR))
							)
						),
						module.block(null, [
							module.local.set(
								offset,
								module.i32.sub(found(FOUND_PLACE), slots())
							),
							module.local.set(known, module.i64.load(0, 8, found(FOUND_PLACE)))
						])
					)
				),
				...numbers.map((at) =>
					module.if(
						module.i32.eq(module.local.get(0, i32), this.int(at)),
						module.block(null, [
							module.global.set(`strict$holder:${at}`, holder()),
							module.global.set(
								`strict$offset:${at}`,
								module.local.get(offset, i32)
							),
							module.global.set(
								`strict$known:${at}`,
								module.local.get(known, i64)
							)
						])
					)
				)
			];
		});
		module.addFunctionExport(own, "watchBuiltin");
		return {
			parameters: ["int", "value", "value"],
			returns: "none",
			collects: true
		};
	}

	/**
	 * @returns {ExpressionRef} a strict function value, of the two numbers dynamic code has for it
	 */
	functionValue() {
		const { module, binaryen } = this;
		const word = (/** @type {number} */ index) =>
			module.i64.extend_u(
				module.i32.trunc_u_sat.f64(
					module.f64.reinterpret(module.local.get(index, binaryen.i64))
				)
			);
		return module.i64.or(
			module.i64.shl(word(0), this.word(BigInt(32))),
			word(1)
		);
	}

	/**
	 * Gives dynamic code a strict function value: the dynamic function a closure
	 * of an adapter calls, or what calls it.
	 * @param {Crossing} crossing its type
	 * @param {number} given the local holding it
	 * @param {number} lent the local counting what is lent
	 * @returns {ExpressionRef} it as a dynamic value
	 */
	leaveFunction({ shape, number, takesUndefined, takesNull }, given, lent) {
		const { module, binaryen, boundary } = this;
		const { i32, i64 } = binaryen;
		const { parameters, returns } =
			/** @type {NonNullable<Crossing["shape"]>} */ (shape);
		const value = () => module.local.get(given, i64);
		const index = () =>
			module.i32.wrap(module.i64.shr_u(value(), this.word(BigInt(32))));
		const asNumber = (/** @type {ExpressionRef} */ word) =>
			module.i64.reinterpret(module.f64.convert_u.i32(word));
		const { values } = this.exposed;
		/** @type {Map<string, number>} */
		const known = new Map();
		for (const [i, { origin }] of boundary.exported.entries()) {
			if (origin === undefined) continue;
			known.set(`${this.fileOf(origin.file)}:${origin.name}`, i);
		}
		const isOneOf = (/** @type {number[]} */ indexes) =>
			indexes
				.map((each) => module.i32.eq(index(), this.int(each)))
				.reduce((left, right) => module.i32.or(left, right), this.int(0));
		/** @type {number[]} */
		const adapted = [];
		/** @type {number[]} */
		const kept = [];
		/** @type {number[]} */
		const topLevel = [];
		/** @type {[number, number][]} */
		const declared = [];
		for (const [i, name] of values.entries()) {
			if (ADAPTED_REGEXP.test(name)) {
				adapted.push(i);
			} else if (KEPT_REGEXP.test(name)) {
				kept.push(i);
			} else if (TOP_LEVEL_REGEXP.test(name)) {
				const own = known.get(name.replace(/~value(?:\+\d+)?$/, ""));
				if (own === undefined) topLevel.push(i);
				else declared.push([i, own]);
			}
		}
		const lend = (
			/** @type {number} */ kind,
			/** @type {ExpressionRef} */ at,
			/** @type {ExpressionRef} */ frame
		) => this.callHook("STRICT_LEND", [this.numberValue(kind), at, frame]);
		let made = module.block(
			null,
			[
				module.local.set(
					lent,
					module.i32.add(module.local.get(lent, i32), this.int(1))
				),
				lend(
					/** @type {number} */ (number),
					asNumber(index()),
					asNumber(module.i32.wrap(value()))
				)
			],
			i64
		);
		for (const [i, name] of values.entries()) {
			const at = this.exposed.marks.get(name.replace(/~value(?:\+\d+)?$/, ""));
			if (at === undefined) continue;
			made = module.if(
				module.i32.eq(index(), this.int(i)),
				module.block(
					null,
					[
						module.local.set(
							lent,
							module.i32.add(module.local.get(lent, i32), this.int(1))
						),
						this.callHook("STRICT_LEND", [
							this.numberValue(/** @type {number} */ (number)),
							asNumber(index()),
							asNumber(module.i32.wrap(value())),
							asNumber(module.i32.add(module.i32.wrap(value()), this.int(at)))
						])
					],
					i64
				),
				made
			);
		}
		if (kept.length > 0) {
			const frame = () => module.i32.wrap(value());
			const shown = this.addLocal(i64);
			made = module.if(
				isOneOf(kept),
				module.block(
					null,
					[
						module.local.set(shown, this.call("shownAt", [frame()], i64)),
						module.if(
							module.i64.eq(module.local.get(shown, i64), this.word(UNDEFINED)),
							module.block(null, [
								this.call(FUNCTION_RETAIN, [value()], binaryen.none),
								module.local.set(
									shown,
									this.callHook("STRICT_GIVE", [
										this.numberValue(/** @type {number} */ (number)),
										asNumber(index()),
										asNumber(frame())
									])
								)
							])
						),
						module.local.get(shown, i64)
					],
					i64
				),
				made
			);
		}
		if (topLevel.length > 0) {
			made = module.if(
				isOneOf(topLevel),
				lend(
					/** @type {number} */ (number),
					asNumber(index()),
					this.numberValue(LAST)
				),
				made
			);
		}
		for (const [at, own] of declared) {
			made = module.if(
				module.i32.eq(index(), this.int(at)),
				lend(KNOWN, this.numberValue(own), this.word(UNDEFINED)),
				made
			);
		}
		if (adapted.length > 0 && module.getGlobal(IS_ASKING) !== 0) {
			const types = parameters.map((each) => this.typeOf(each, false));
			const result = this.typeOf(returns);
			const ask = module.call_indirect(
				VALUES,
				index(),
				[module.i32.wrap(value()), ...types.map((type) => this.zero(type))],
				binaryen.createType([i32, ...types]),
				result
			);
			const run = result === binaryen.none ? ask : module.drop(ask);
			made = module.if(
				isOneOf(adapted),
				module.block(
					null,
					[
						module.global.set(IS_ASKING, this.int(1)),
						this.strictTag === null
							? run
							: module.try(
									"",
									run,
									[this.strictTag],
									[module.drop(module.i32.pop())]
								),
						module.global.set(IS_ASKING, this.int(0)),
						module.global.get(ASKED, i64)
					],
					i64
				),
				made
			);
		}
		if (!takesUndefined && !takesNull) return made;
		return module.if(
			module.i64.eq(value(), this.word(ABSENT_FUNCTION)),
			this.word(takesUndefined ? UNDEFINED : NULL),
			made
		);
	}

	/**
	 * @param {number} type a type of WebAssembly
	 * @returns {ExpressionRef} its zero
	 */
	zero(type) {
		const { module, binaryen } = this;
		if (type === binaryen.i64) return this.word(BigInt(0));
		if (type === binaryen.f64) return module.f64.const(0);
		if (type === binaryen.f32) return module.f32.const(0);
		return this.int(0);
	}

	/**
	 * @param {string} file a strict file's absolute path
	 * @returns {string} what the strict compiler calls it
	 */
	fileOf(file) {
		return path.relative(path.dirname(this.boundary.filename), file);
	}

	/**
	 * Writes what `adapters.js` declares: how a class's instance is dropped, and
	 * its fields read.
	 * @param {string} own the import it takes the place of
	 * @param {boolean} reads whether it is the one that reads
	 * @returns {void}
	 */
	addAdapter(own, reads) {
		const { module, binaryen, boundary, exposed } = this;
		const { i32, i64, none, f32, f64 } = binaryen;
		const get = (/** @type {number} */ index) => module.local.get(index, i32);
		module.removeFunction(own);
		if (!reads) {
			this.addFunction(own, [i32, i32], none, () => [
				...boundary.classes.map(({ name }, kind) =>
					module.if(
						module.i32.eq(get(0), this.int(kind)),
						module.block(null, [
							this.call(exposed.classes[name].drop, [get(1)], none),
							module.return()
						])
					)
				),
				// Only a program that can give one away counts them.
				...(this.names.has(FUNCTION_RELEASE)
					? [
							module.if(
								module.i32.ge_s(get(0), this.int(FUNCTION_KINDS)),
								module.block(null, [
									this.call(
										FUNCTION_RELEASE,
										[
											module.i64.or(
												module.i64.shl(
													module.i64.extend_u(
														module.i32.sub(get(0), this.int(FUNCTION_KINDS))
													),
													this.word(BigInt(32))
												),
												module.i64.extend_u(get(1))
											)
										],
										none
									),
									module.return()
								])
							)
						]
					: []),
				...boundary.lists.map((type, place) =>
					module.if(
						module.i32.eq(get(0), this.int(LIST_KINDS + place)),
						module.block(null, [
							this.call(exposed.lists[type], [get(1)], none),
							module.return()
						])
					)
				),
				module.unreachable()
			]);
			return;
		}
		this.addFunction(own, [i32, i32, i32], i64, () => {
			const orders = boundary.fields.flatMap(({ className, name }, field) => {
				const offset =
					name === FIELD_ORDER ? exposed.orders.get(className) : undefined;
				return offset === undefined
					? []
					: module.if(
							module.i32.eq(get(0), this.int(field)),
							module.return(
								module.i64.extend_u(module.i32.add(get(1), this.int(offset)))
							)
						);
			});
			const known = boundary.fields.flatMap(
				({ className, name, crossing }, field) => {
					if (crossing === null) return [];
					const placed =
						className === ""
							? { offset: 0 }
							: exposed.classes[className].fields.get(name);
					return placed === undefined
						? []
						: { crossing, field, offset: placed.offset };
				}
			);
			/** @type {Map<number, number>} */
			const locals = new Map();
			const names = boundary.fields.map(() => "other");
			for (const { field } of known) names[field] = `field${field}`;
			if (names.length === 0) return [this.word(UNREADABLE)];
			let body = module.switch(names, "other", get(0));
			for (const { crossing, field, offset } of known) {
				const { type } = crossing;
				const wasm = this.typeOf(crossing);
				let into = locals.get(wasm);
				if (into === undefined) {
					into = this.addLocal(wasm);
					locals.set(wasm, into);
				}
				const isPlain = !crossing.takesUndefined && !crossing.takesNull;
				const value =
					wasm === i64
						? module.i64.load(offset, 8, get(1))
						: wasm === f64
							? module.f64.load(offset, 8, get(1))
							: wasm === f32
								? module.f32.load(offset, 4, get(1))
								: isPlain && type === "u8"
									? module.i32.load8_u(offset, 1, get(1))
									: isPlain && type === "i8"
										? module.i32.load8_s(offset, 1, get(1))
										: isPlain && type === "u16"
											? module.i32.load16_u(offset, 2, get(1))
											: isPlain && type === "i16"
												? module.i32.load16_s(offset, 2, get(1))
												: module.i32.load(offset, 4, get(1));
				const text = into;
				body = module.block(null, [
					module.block(`field${field}`, [body]),
					module.local.set(into, value),
					...(type === "string"
						? [
								module.if(
									module.local.get(text, i32),
									this.retain(text),
									isPlain ? module.return(this.word(UNREADABLE)) : module.nop()
								)
							]
						: []),
					module.return(this.leave(crossing, into, false, [get(2), offset]))
				]);
			}
			return [module.block("other", [body]), ...orders, this.word(UNREADABLE)];
		});
	}

	/**
	 * Gives the module a string function strict code takes of its host.
	 * @param {string} own the import it takes the place of
	 * @param {string} given the runtime's function, from a dynamic string to one
	 * @returns {void}
	 */
	addText(own, given) {
		const { module, binaryen } = this;
		const { i32, i64 } = binaryen;
		module.removeFunction(own);
		this.addFunction(own, [i32], i32, () => {
			const text = this.addLocal(i32);
			return [
				this.retain(0),
				module.local.set(
					text,
					this.call(
						"countedTextOf",
						[
							this.call(
								given,
								[this.call("fromText", [module.local.get(0, i32)], i64)],
								i64
							)
						],
						i32
					)
				),
				this.retain(text),
				module.local.get(text, i32)
			];
		});
	}

	/**
	 * Gives the module what a closure is asked by which dynamic function it
	 * calls: it leaves the closure at once, before that reads an argument.
	 * @param {string} own the import it takes the place of
	 * @param {boolean} isKept whether the function is one strict code keeps
	 * @returns {void}
	 */
	addAsk(own, isKept) {
		const { module, binaryen } = this;
		const { i32, none } = binaryen;
		const at = () => module.local.get(0, i32);
		this.addFunction(own, [i32], none, () => [
			module.if(
				module.global.get(IS_ASKING, i32),
				module.block(null, [
					module.global.set(IS_ASKING, this.int(0)),
					module.global.set(
						ASKED,
						isKept
							? this.callHook("STRICT_KEEP", [
									module.i64.reinterpret(module.f64.convert_u.i32(at())),
									this.numberValue(1)
								])
							: module.i64.load(0, 8, at())
					),
					module.throw(/** @type {string} */ (this.strictTag), [this.int(0)])
				])
			)
		]);
	}

	/**
	 * @param {string} base what reads a member, as `compile.js` names it
	 * @param {number} result what that gives
	 * @returns {ExpressionRef} what stands for a member that is not there
	 */
	hostAbsent(base, result) {
		const type = String(this.imports[base].type);
		const { i64 } = this.binaryen;
		if (base.startsWith("has:")) return this.int(0);
		if (result === i64) {
			return this.word(
				isBitsAcross(type)
					? BigInt.asIntN(64, ABSENT_FLOAT_BITS)
					: ABSENT_INTEGER
			);
		}
		return result === this.binaryen.i32 &&
			(optionalBase(type) === "bool" || isBoolLiteral(type))
			? this.int(ABSENT_BOOL)
			: this.zero(result);
	}

	/**
	 * Gives the module what reads or calls a member of an object strict code is
	 * lent, as `compile.js` declares it: an optional number is its bits there.
	 * @param {string} own the import it takes the place of
	 * @param {string} base what it does, as `compile.js` names it
	 * @returns {void}
	 */
	addHost(own, base) {
		const { module, binaryen, boundary } = this;
		const { f64, i64 } = binaryen;
		const number = boundary.imported.findIndex(({ host }) => host === base);
		const info = binaryen.getFunctionInfo(module.getFunction(own));
		const params = binaryen.expandType(info.params);
		const crosser = number === -1 ? undefined : boundary.imported[number];
		if (crosser === undefined || crosser.isRefused === true) {
			module.removeFunction(own);
			const refusing = `${own}~refused`;
			if (crosser !== undefined) {
				// Strict code unwinds as from any call that throws.
				module.addFunctionImport(
					refusing,
					HOST_MODULE,
					base,
					binaryen.i32,
					binaryen.none
				);
				this.addImported(crosser, number, refusing);
			}
			this.addFunction(own, params, info.results, () => [
				...(crosser === undefined
					? []
					: [
							module.call(
								refusing,
								[module.local.get(0, binaryen.i32)],
								binaryen.none
							)
						]),
				// No dynamic file gives one: it is the empty one strict code writes itself.
				base.startsWith("call:")
					? module.unreachable()
					: this.hostAbsent(base, info.results)
			]);
			return;
		}
		const inner = `${own}~member`;
		module.addFunctionImport(
			inner,
			HOST_MODULE,
			base,
			info.params,
			info.results
		);
		this.addImported(crosser, number, inner);
		const made = binaryen.getFunctionInfo(module.getFunction(inner));
		const call = module.call(
			inner,
			binaryen
				.expandType(made.params)
				.map((type, i) =>
					type === f64 && params[i] === i64
						? module.f64.reinterpret(module.local.get(i, i64))
						: module.local.get(i, params[i])
				),
			made.results
		);
		module.removeFunction(own);
		module.addFunction(
			own,
			info.params,
			info.results,
			[],
			made.results === f64 && info.results === i64
				? module.i64.reinterpret(call)
				: call
		);
	}

	/**
	 * Gives the module a dynamic function a strict file calls.
	 * @param {Crosser} crosser the function
	 * @param {number} number its number
	 * @param {string} own the import it takes the place of
	 * @returns {void}
	 */
	addImported(
		{ parameters, returns, isCallback, hasGlue, asks, isHook },
		number,
		own
	) {
		const { module, binaryen, boundary } = this;
		const { i32, i64, none } = binaryen;
		module.removeFunction(own);
		if (asks !== undefined) {
			this.addAsk(own, asks === "kept");
			return;
		}
		// What is on a tape the library reads and writes, and calls the function itself.
		const before = hasGlue ? 1 : 0;
		// Where the function is on the stack comes before what a closure passes it.
		const first = isCallback ? 1 : 0;
		this.addFunction(
			own,
			[
				...(isCallback ? [i32] : []),
				...parameters.map((crossing) => this.typeOf(crossing, false))
			],
			this.typeOf(returns),
			() => {
				const top = this.addLocal(i32);
				const value = this.addLocal(i64);
				const name = this.addLocal(i64);
				const message = this.addLocal(i64);
				const error = this.addLocal(i32);
				const strictTag = /** @type {string} */ (this.strictTag);
				const frame = () => module.local.get(top, i32);
				const thrown = () => module.local.get(value, i64);
				const setTop = (/** @type {number} */ bytes) =>
					module.i32.store(
						0,
						4,
						this.int(STACK_TOP),
						bytes === 0 ? frame() : module.i32.add(frame(), this.int(bytes))
					);
				const type = this.typeOf(returns);
				const result = type === none ? -1 : this.addLocal(type);
				const record = returns.isInstance ? this.addLocal(i32) : -1;
				const isText = returns.type === "string";
				const describe = (
					/** @type {number} */ into,
					/** @type {number} */ part
				) =>
					module.block(null, [
						module.local.set(
							into,
							this.callHook("STRICT_DESCRIBE", [
								thrown(),
								this.numberValue(part)
							])
						),
						module.drop(
							this.call("protect", [module.local.get(into, i64)], i32)
						)
					]);
				// What is lent for the call: functions, then instances by their places.
				const lent = parameters.some(({ shape }) => shape !== undefined)
					? this.addLocal(i32)
					: -1;
				const loans = parameters.flatMap(({ isInstance, mode }, i) =>
					isInstance && (mode === "borrow" || mode === "borrowMut")
						? { i, handle: this.addLocal(i64), saved: this.addLocal(i64) }
						: []
				);
				const opened = loans.length > 0 ? this.addLocal(i32) : -1;
				const count = () => module.local.get(opened, i32);
				const endLoans = () => [
					...[...loans]
						.reverse()
						.map(({ handle, saved }, at) =>
							module.if(
								module.i32.gt_u(count(), this.int(loans.length - 1 - at)),
								module.if(
									module.i64.ne(
										module.local.get(handle, i64),
										this.word(BigInt(0))
									),
									this.call(
										"closeInstance",
										[
											module.local.get(handle, i64),
											module.local.get(saved, i64)
										],
										none
									)
								)
							)
						),
					...(opened === -1 ? [] : [module.local.set(opened, this.int(0))]),
					...(lent === -1
						? []
						: [
								module.block("ended", [
									module.loop(
										"ending",
										module.block(null, [
											module.br(
												"ended",
												module.i32.eqz(module.local.get(lent, i32))
											),
											module.local.set(
												lent,
												module.i32.sub(module.local.get(lent, i32), this.int(1))
											),
											module.drop(
												this.callHook("STRICT_LEND", [this.numberValue(LAST)])
											),
											module.br("ending")
										])
									)
								])
							])
				];
				const pass = (/** @type {number} */ i) => {
					const crossing = parameters[i];
					const at = i + first;
					const slot = (i + before) * 8;
					const loan = loans.find((each) => each.i === i);
					if (crossing.shape !== undefined) {
						return [
							module.i64.store(
								slot,
								8,
								frame(),
								this.leaveFunction(crossing, at, lent)
							)
						];
					}
					if (loan === undefined) {
						return [
							...(crossing.type === "string" ? [this.retain(at)] : []),
							module.i64.store(slot, 8, frame(), this.leave(crossing, at))
						];
					}
					const { handle, saved } = loan;
					return [
						module.i64.store(slot, 8, frame(), this.leave(crossing, at, false)),
						module.if(
							module.local.get(at, i32),
							module.block(null, [
								module.local.set(handle, module.i64.load(slot, 8, frame())),
								module.local.set(
									saved,
									this.call(
										"openInstance",
										[
											module.local.get(handle, i64),
											this.int(crossing.mode === "borrowMut" ? 1 : 0)
										],
										i64
									)
								)
							])
						),
						module.local.set(opened, this.int(loans.indexOf(loan) + 1))
					];
				};
				const paused =
					(boundary.exposure.views || []).length > 0 ? this.addLocal(i32) : -1;
				const resume = () =>
					paused === -1
						? []
						: [
								this.call("resumeCopies", [module.local.get(paused, i32)], none)
							];
				const attempt = module.block(null, [
					...(paused === -1 ? [] : [this.call("pauseCopies", [], none)]),
					// The arguments are the frame: what it calls keeps them alive.
					...(hasGlue
						? [
								module.i64.store(
									0,
									8,
									frame(),
									module.i64.load(0, 8, module.local.get(0, i32))
								),
								setTop(8)
							]
						: []),
					...parameters.flatMap((_crossing, i) => [
						...pass(i),
						setTop((i + before + 1) * 8)
					]),
					module.local.set(
						value,
						this.call(
							"call",
							[
								isCallback && !hasGlue
									? module.i64.load(0, 8, module.local.get(0, i32))
									: this.call(
											"elementAt",
											[
												this.call(
													"intrinsic",
													[this.int(INTRINSICS.STRICT_IMPORTS)],
													i64
												),
												module.f64.const(number)
											],
											i64
										),
								this.word(UNDEFINED),
								this.int(parameters.length + before),
								frame()
							],
							i64
						)
					),
					// Kept while the library ends the loans.
					module.i64.store(0, 8, frame(), thrown()),
					setTop(8),
					...endLoans(),
					setTop(0),
					...resume(),
					...(result === -1
						? []
						: [
								this.enter(
									returns,
									value,
									result,
									module.drop(
										this.callHook("STRICT_MISMATCH", [
											this.numberValue(number),
											this.numberValue(-1),
											thrown()
										])
									),
									record
								),
								...(isText ? [this.retain(result)] : []),
								...(record === -1
									? []
									: [
											module.if(
												module.local.get(result, i32),
												module.if(
													module.i32.eqz(
														this.call(
															"giveInstance",
															[module.local.get(record, i32)],
															i32
														)
													),
													module.drop(
														this.callHook("STRICT_BUSY", [
															this.numberValue(number),
															this.numberValue(-1),
															this.numberValue(IS_MOVED)
														])
													)
												)
											)
										])
							])
				]);
				return [
					...(isCallback
						? [
								module.if(
									module.global.get(IS_ASKING, i32),
									module.block(null, [
										module.global.set(IS_ASKING, this.int(0)),
										module.global.set(
											ASKED,
											module.i64.load(0, 8, module.local.get(0, i32))
										),
										type === none
											? module.return()
											: module.return(this.zero(type))
									])
								)
							]
						: []),
					...(isHook === true ? [] : this.settle()),
					module.local.set(top, module.i32.load(0, 4, this.int(STACK_TOP))),
					...(paused === -1
						? []
						: [
								module.local.set(
									paused,
									module.i32.load(0, 4, this.int(PAUSED_COPIES))
								)
							]),
					module.try(
						"",
						attempt,
						[this.tag],
						[
							module.block(null, [
								module.local.set(value, module.i64.pop()),
								module.i64.store(0, 8, frame(), thrown()),
								setTop(8),
								...endLoans(),
								setTop(0),
								...resume(),
								module.drop(this.call("protect", [thrown()], i32)),
								describe(name, NAME),
								...(this.keepsErrors
									? [
											// A number is where strict code has it already.
											module.if(
												module.f64.eq(
													module.f64.reinterpret(module.local.get(name, i64)),
													module.f64.reinterpret(module.local.get(name, i64))
												),
												module.block(null, [
													module.local.set(
														error,
														module.i32.trunc_s_sat.f64(
															module.f64.reinterpret(
																module.local.get(name, i64)
															)
														)
													),
													...(this.names.has("ironclad.error.retain")
														? [
																this.call(
																	"ironclad.error.retain",
																	[module.local.get(error, i32)],
																	none
																)
															]
														: []),
													setTop(0),
													module.throw(strictTag, [
														module.local.get(error, i32)
													])
												])
											)
										]
									: []),
								describe(message, MESSAGE),
								module.local.set(
									error,
									module.try(
										"",
										this.call(
											"strict$make",
											[name, message].map((text) =>
												this.call(
													"countedTextOf",
													[module.local.get(text, i64)],
													i32
												)
											),
											i32
										),
										[strictTag],
										[
											module.block(
												null,
												[
													module.local.set(error, module.i32.pop()),
													setTop(0),
													module.throw(strictTag, [
														module.local.get(error, i32)
													])
												],
												i32
											)
										]
									)
								),
								this.call("markError", [module.local.get(error, i32)], none),
								module.global.set(PENDING, module.local.get(error, i32)),
								module.drop(
									this.callHook("STRICT_CROSSED", [
										this.numberOf(module.local.get(error, i32)),
										this.numberValue(STORED),
										thrown()
									])
								),
								setTop(0),
								module.throw(strictTag, [module.local.get(error, i32)]),
								module.unreachable()
							])
						]
					),
					...(result === -1 ? [] : [module.local.get(result, type)])
				];
			}
		);
	}
}

/**
 * Links the strict files of a module to the runtime beside them.
 * @param {BinaryenModule} module the module
 * @param {Binaryen} binaryen Binaryen
 * @param {Boundary} boundary what crosses
 * @param {string} tag the tag a dynamic value is thrown by
 * @param {CompiledModule} compiled what the strict compiler says of it
 * @returns {Map<string, RuntimeSignature>} the functions a dynamic file calls strict ones by
 */
const linkBoundary = (module, binaryen, boundary, tag, compiled) => {
	/** @type {Map<string, string>} */
	const names = new Map();
	/** @type {string | null} */
	let strictTag = null;
	for (let i = 0; i < module.getNumExports(); i++) {
		const { kind, name, value } = binaryen.getExportInfo(
			module.getExportByIndex(i)
		);
		if (kind === binaryen.ExternalFunction) names.set(name, value);
		if (kind === binaryen.ExternalTag && name === ERROR_TAG) strictTag = value;
	}
	/** @type {{ from: string, base: string, name: string }[]} */
	const imports = [];
	for (let i = 0; i < module.getNumFunctions(); i++) {
		const info = binaryen.getFunctionInfo(module.getFunctionByIndex(i));
		if (info.module) {
			imports.push({
				from: info.module,
				base: /** @type {string} */ (info.base),
				name: info.name
			});
		}
	}
	const writer = new CrossingWriter(module, binaryen, boundary, {
		names,
		tag,
		strictTag,
		compiled
	});
	const refused = boundary.exported.find(
		({ origin, adapter }) =>
			origin !== undefined &&
			adapter !== undefined &&
			compiled.trapped.includes(adapter)
	);
	if (refused !== undefined) {
		const { file, name } = /** @type {{ file: string, name: string }} */ (
			refused.origin
		);
		throw new Error(
			`${writer.fileOf(file)}: \`${name}\` does not enter a dynamic file: the strict compiler refuses the function written to call it, as it does where \`${name}\` returns an array it only lends, or an instance it lends and takes a function or an array`
		);
	}
	if (boundary.imported.some(({ isCallback, asks }) => isCallback || asks)) {
		module.addGlobal(IS_ASKING, binaryen.i32, true, module.i32.const(0));
		module.addGlobal(ASKED, binaryen.i64, true, module.i64.const(BigInt(0)));
	}
	const twin = boundary.exported.find(
		({ name, watched }) =>
			watched !== undefined &&
			(writer.holders.has(name) || writer.writers.has(name))
	);
	if (twin !== undefined) {
		throw new Error(
			`\`${twin.name}\` borrows or changes what a dynamic function it calls may use`
		);
	}
	if (writer.holders.size > 0) {
		module.addGlobal(HOLDING, binaryen.i32, true, module.i32.const(0));
	}
	if (boundary.imported.length > 0) writer.addSettle();
	if (strictTag !== null) writer.addErrorExit();
	for (const { from, base, name } of imports) {
		if (from === EXTERNAL_MODULE) {
			const [, declared] = /** @type {RegExpExecArray} */ (
				/([^:]*)$/.exec(base)
			);
			if (declared === "strict$changed") {
				writer.addChanges(name);
				continue;
			}
			if (declared === "dropInstance" || declared === "readInstance") {
				writer.addAdapter(name, declared === "readInstance");
				continue;
			}
			const number = boundary.imported.findIndex((crosser) =>
				/^strict\$(?:call|tape)\d/.test(crosser.name)
					? crosser.name === declared
					: crosser.name === base
			);
			writer.addImported(boundary.imported[number], number, name);
			continue;
		}
		const mapped = from === TEXT_MODULE ? TEXT_FUNCTIONS.get(base) : undefined;
		if (mapped !== undefined) {
			writer.addText(name, mapped);
			continue;
		}
		if (from === HOST_MODULE) {
			writer.addHost(name, base);
			continue;
		}
		if (from !== MATH_MODULE && !from.startsWith("ironclad.")) continue;
		const own = from === MATH_MODULE ? names.get(base) : undefined;
		if (own === undefined) {
			throw new Error(
				`a strict file uses \`${from.slice("ironclad.".length)}.${base}\` of the host, which a program with dynamic files does not have`
			);
		}
		const { params, results } = binaryen.getFunctionInfo(
			module.getFunction(name)
		);
		module.removeFunction(name);
		module.addFunction(
			name,
			params,
			results,
			[],
			module.call(
				own,
				binaryen.expandType(params).map((type, i) => module.local.get(i, type)),
				results
			)
		);
	}
	// What is left to run as it starts is what the compiler could not run itself.
	if (module.getStart() !== 0) {
		throw new Error(
			"a strict file's top-level code calls a dynamic file or the host, or throws: only its functions may, in a program with dynamic files"
		);
	}
	/** @type {Map<string, RuntimeSignature>} */
	const signatures = new Map();
	if (boundary.careful.size > 0) {
		signatures.set("watchBuiltin", writer.addWatch());
	}
	for (const [i, crosser] of boundary.exported.entries()) {
		signatures.set(
			`strict${i}`,
			crosser.watched === undefined
				? writer.addExported(crosser, i)
				: writer.addTwin(crosser, i)
		);
	}
	return signatures;
};

module.exports = { linkBoundary };
