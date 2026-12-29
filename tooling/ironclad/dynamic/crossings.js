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
 */

const {
	ABSENT_BOOL,
	ABSENT_FLOAT_BITS,
	ABSENT_INTEGER
} = require("../type-text");
const { INTRINSICS } = require("./intrinsics");

/** @typedef {import("binaryen").default.Module} BinaryenModule */
/** @typedef {number} ExpressionRef */
/** @import { Boundary, Crosser, Crossing } from "./boundary.js" */
/** @import { Binaryen, RuntimeSignature } from "./emit.js" */

const ERROR_TAG = "ironclad.error";
const EXTERNAL_MODULE = "ironclad.external";
const MATH_MODULE = "ironclad.math";
const TEXT_MODULE = "ironclad.text";

// What the runtime gives for the host's string functions a strict file uses.
/** @type {Map<string, string>} */
const TEXT_FUNCTIONS = new Map([
	["toLowerCase", "lowerText"],
	["toUpperCase", "upperText"]
]);

// Each integer type that crosses, by the least and greatest value it holds.
/** @type {Map<string, [number, number]>} */
const INTEGERS = new Map([
	["i8", [-128, 127]],
	["i16", [-32768, 32767]],
	["i32", [-2147483648, 2147483647]],
	["isize", [-2147483648, 2147483647]],
	["NonZeroI32", [-2147483648, 2147483647]],
	["u8", [0, 255]],
	["u16", [0, 65535]],
	["u32", [0, 4294967295]],
	["usize", [0, 4294967295]]
]);
const FULL_WIDTH = 4294967295;
// Those whose `undefined` takes a word of its own, past an integer's 32 bits.
const WIDENED = new Set(["i8", "i16", "i32", "u8", "u16", "u32"]);

// The stack of the values that compiled frames hold: see `cells.js`.
const STACK_TOP = 356;
const TAG_NUMBERS_END = 0x7ff1;
const TAG_COUNT = 7;
const TAG_BOOLEAN = 0x7ff3;
const TAG_STRING = 0x7ff6;
const UNDEFINED = BigInt("0x7ff4000000000001");
const NULL = BigInt("0x7ff4000000000002");
const FALSE = BigInt("0x7ff3000000000000");
const NOT_A_NUMBER = BigInt("0x7ff8000000000000");
// What `library/strict.js` tells of an error.
const NAME = 0;
const MESSAGE = 1;

/**
 * Writes the functions into the module that has the runtime and the strict files.
 */
class CrossingWriter {
	/**
	 * @param {BinaryenModule} module the module
	 * @param {Binaryen} binaryen Binaryen
	 * @param {Boundary} boundary what crosses
	 * @param {{ names: Map<string, string>, tag: string, strictTag: string | null }} linked the function each export is, and the names of the two tags, `null` when no strict code throws
	 */
	constructor(module, binaryen, boundary, { names, tag, strictTag }) {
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
		// The locals of the function being written, after its parameters.
		/** @type {number[]} */
		this.locals = [];
		/** @type {number} */
		this.parameterCount = 0;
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
	 * @param {Crossing} crossing a strict type
	 * @returns {number} the type of WebAssembly that holds it, as `compile.js` has it
	 */
	typeOf({ type, takesUndefined, takesNull }) {
		const { none, i32, i64, f32, f64 } = this.binaryen;
		if (type === "void") return none;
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
	 * @param {number} into the local it goes to
	 * @param {ExpressionRef} fail what runs when it does not fit, and never ends
	 * @returns {ExpressionRef} what does it
	 */
	enter(crossing, value, into, fail) {
		const { module, binaryen } = this;
		const { i32, i64 } = binaryen;
		const { type, takesUndefined, takesNull } = crossing;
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
			/** @type {ExpressionRef[]} */
			const misfits = [
				module.f64.ne(
					isSigned
						? module.f64.convert_s.i32(held())
						: module.f64.convert_u.i32(held()),
					double()
				)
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
						? this.call("textOf", [given()], i32)
						: module.i32.wrap(given())
				)
			]);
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
	 * @param {Crossing} crossing a strict type
	 * @param {number} held the local holding a value of it; a string's reference is taken
	 * @returns {ExpressionRef} it as a dynamic value
	 */
	leave(crossing, held) {
		const { module, binaryen } = this;
		const { i64, f32 } = binaryen;
		const { type, takesUndefined, takesNull } = crossing;
		if (type === "void") return this.word(UNDEFINED);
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
			const read = (/** @type {string} */ part) =>
				module.block(
					null,
					[
						module.local.set(
							text,
							this.call(`ironclad.error.${part}`, [error()], i32)
						),
						this.retain(text),
						this.call("fromText", [module.local.get(text, i32)], i64)
					],
					i64
				);
			/** @type {ExpressionRef[]} */
			const steps = [];
			if (boundary.imported.length > 0) {
				const place = () => this.int(INTRINSICS.STRICT_CROSSED);
				steps.push(
					module.if(
						this.call("strict$isCrossed", [error()], i32),
						module.block(null, [
							module.local.set(value, this.call("intrinsic", [place()], i64)),
							this.call("setIntrinsic", [place(), this.word(UNDEFINED)], none),
							release(),
							module.throw(this.tag, [module.local.get(value, i64)])
						])
					)
				);
			}
			steps.push(
				module.local.set(
					value,
					this.callHook("STRICT_ERROR", [read("name"), read("message")])
				),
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
	addExported({ name, parameters, returns }, number) {
		const { module, binaryen, strictTag, boundary } = this;
		const { i32, i64 } = binaryen;
		// A collection may run once a dynamic function is called.
		const collects = boundary.imported.length > 0;
		const own = `strict${number}`;
		this.addFunction(
			own,
			parameters.map(() => i64),
			i64,
			() => {
				const held = parameters.map((crossing) =>
					this.addLocal(this.typeOf(crossing))
				);
				// Checked in order, before anything is taken: nothing to undo.
				const steps = parameters.map((crossing, i) =>
					this.enter(
						crossing,
						i,
						held[i],
						module.drop(
							this.callHook("STRICT_MISMATCH", [
								this.numberValue(number),
								this.numberValue(i),
								module.local.get(i, i64)
							])
						)
					)
				);
				const texts = collects
					? held.filter((_local, i) => parameters[i].type === "string")
					: [];
				const releases = () => texts.map((text) => this.release(text));
				steps.push(...texts.map((text) => this.retain(text)));
				const type = this.typeOf(returns);
				let call = this.call(
					name,
					held.map((local, i) =>
						module.local.get(local, this.typeOf(parameters[i]))
					),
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
								module.call(
									"strict$exit",
									[module.local.get(error, i32)],
									binaryen.none
								),
								module.unreachable()
							])
						]
					);
				}
				steps.push(call, ...releases(), this.leave(returns, result));
				return steps;
			}
		);
		module.addFunctionExport(own, own);
		return {
			parameters: parameters.map(() => "value"),
			returns: "value",
			collects
		};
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
						"textOf",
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
	 * Gives the module a dynamic function a strict file calls.
	 * @param {Crosser} crosser the function
	 * @param {number} number its number
	 * @param {string} own the import it takes the place of
	 * @returns {void}
	 */
	addImported({ parameters, returns }, number, own) {
		const { module, binaryen } = this;
		const { i32, i64, none } = binaryen;
		module.removeFunction(own);
		this.addFunction(
			own,
			parameters.map((crossing) => this.typeOf(crossing)),
			this.typeOf(returns),
			() => {
				const top = this.addLocal(i32);
				const value = this.addLocal(i64);
				const name = this.addLocal(i64);
				const message = this.addLocal(i64);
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
				const attempt = module.block(null, [
					// The arguments are the frame: what it calls keeps them alive.
					...parameters.flatMap((crossing, i) => [
						...(crossing.type === "string" ? [this.retain(i)] : []),
						module.i64.store(i * 8, 8, frame(), this.leave(crossing, i))
					]),
					setTop(parameters.length * 8),
					module.local.set(
						value,
						this.call(
							"call",
							[
								this.call(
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
								this.int(parameters.length),
								frame()
							],
							i64
						)
					),
					setTop(0),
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
									)
								),
								...(isText ? [this.retain(result)] : [])
							])
				]);
				return [
					module.local.set(top, module.i32.load(0, 4, this.int(STACK_TOP))),
					module.try(
						"",
						attempt,
						[this.tag],
						[
							module.block(null, [
								module.local.set(value, module.i64.pop()),
								setTop(0),
								this.call(
									"setIntrinsic",
									[this.int(INTRINSICS.STRICT_CROSSED), thrown()],
									none
								),
								module.drop(this.call("protect", [thrown()], i32)),
								describe(name, NAME),
								describe(message, MESSAGE),
								setTop(0),
								this.call(
									"strict$throw",
									[name, message].map((text) =>
										this.call("textOf", [module.local.get(text, i64)], i32)
									),
									none
								),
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
 * @returns {Map<string, RuntimeSignature>} the functions a dynamic file calls strict ones by
 */
const linkBoundary = (module, binaryen, boundary, tag) => {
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
		strictTag
	});
	if (strictTag !== null) writer.addErrorExit();
	for (const { from, base, name } of imports) {
		if (from === EXTERNAL_MODULE) {
			const number = boundary.imported.findIndex(
				(crosser) => crosser.name === base
			);
			writer.addImported(boundary.imported[number], number, name);
			continue;
		}
		const mapped = from === TEXT_MODULE ? TEXT_FUNCTIONS.get(base) : undefined;
		if (mapped !== undefined) {
			writer.addText(name, mapped);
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
	return new Map(
		boundary.exported.map((crosser, i) => [
			`strict${i}`,
			writer.addExported(crosser, i)
		])
	);
};

module.exports = { linkBoundary };
