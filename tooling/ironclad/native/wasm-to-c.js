/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Translates a WebAssembly module into C, for a native compiler to finish.
 * Each place of WebAssembly's stack is a C variable, each block a label. A
 * thrown value is kept aside and every call that may throw is followed by a
 * test of it, so no C compiler or target needs exceptions or `setjmp`.
 */

// cspell:ignore andnot copysign copysignf nearbyint popcnt rotr shru

/** @typedef {"i32" | "i64" | "f32" | "f64" | "v128"} ValueType */

/** @typedef {{ parameters: ValueType[], results: ValueType[] }} FunctionType */

/**
 * @typedef {object} FunctionBody
 * @property {ValueType[]} locals its locals, the parameters left out
 * @property {number} start where its code starts
 * @property {number} end where its code ends
 */

/**
 * @typedef {object} ParsedModule
 * @property {FunctionType[]} types its function types
 * @property {{ module: string, name: string, type: number }[]} imports the functions it imports
 * @property {number[]} functions each own function's type
 * @property {{ minimum: number, maximum: number }} memory its memory, in pages
 * @property {number} table how many functions its table holds
 * @property {number[]} tags each tag's type
 * @property {{ type: ValueType, value: string }[]} globals its globals and what they start as
 * @property {{ name: string, kind: number, index: number }[]} exports its exports
 * @property {number} startFunction the function it starts with, `-1` for none
 * @property {{ offset: number, functions: number[] }[]} elements what fills its table
 * @property {{ offset: number, bytes: Uint8Array }[]} data what fills its memory, at `-1` once its code asks for it
 * @property {FunctionBody[]} bodies its functions' code
 */

/** @type {Record<number, ValueType>} */
const VALUE_TYPES = {
	0x7f: "i32",
	0x7e: "i64",
	0x7d: "f32",
	0x7c: "f64",
	0x7b: "v128"
};

/** @type {Record<ValueType, string>} */
const C_TYPES = {
	i32: "u32",
	i64: "u64",
	f32: "float",
	f64: "double",
	v128: "v128"
};

/** @type {Record<ValueType, string>} */
const PREFIXES = { i32: "i", i64: "j", f32: "f", f64: "d", v128: "v" };

/**
 * Reads the numbers and names of a module.
 */
class Reader {
	/**
	 * @param {Uint8Array} bytes the module
	 * @param {number=} at where to start
	 */
	constructor(bytes, at = 0) {
		/** @type {Uint8Array} */
		this.bytes = bytes;
		/** @type {DataView} */
		this.view = new DataView(bytes.buffer, bytes.byteOffset, bytes.length);
		/** @type {number} */
		this.at = at;
	}

	/**
	 * @returns {number} the next byte
	 */
	byte() {
		return this.bytes[this.at++];
	}

	/**
	 * @returns {number} an unsigned 32-bit integer
	 */
	unsigned() {
		let result = 0;
		let shift = 0;
		for (;;) {
			const byte = this.byte();
			result += (byte & 0x7f) * 2 ** shift;
			if (byte < 0x80) return result;
			shift += 7;
		}
	}

	/**
	 * @returns {bigint} a signed integer
	 */
	signed() {
		let result = BigInt(0);
		let shift = 0;
		for (;;) {
			const byte = this.byte();
			result |= BigInt(byte & 0x7f) << BigInt(shift);
			shift += 7;
			if (byte < 0x80) {
				return (byte & 0x40) === 0
					? result
					: result - (BigInt(1) << BigInt(shift));
			}
		}
	}

	/**
	 * @returns {string} a name
	 */
	name() {
		const length = this.unsigned();
		const text = Buffer.from(
			this.bytes.buffer,
			this.bytes.byteOffset + this.at,
			length
		).toString("utf8");
		this.at += length;
		return text;
	}

	/**
	 * @returns {ValueType} a value's type
	 */
	valueType() {
		const code = this.byte();
		const type = VALUE_TYPES[code];
		if (type === undefined) {
			throw new Error(`no C for the value type 0x${code.toString(16)}`);
		}
		return type;
	}

	/**
	 * @template T
	 * @param {() => T} read reads one item
	 * @returns {T[]} a list
	 */
	list(read) {
		return Array.from({ length: this.unsigned() }, read);
	}
}

/**
 * @param {bigint} bits a double's bits
 * @returns {string} it in C, exactly
 */
const doubleOf = (bits) =>
	`f64_of(0x${BigInt.asUintN(64, bits).toString(16)}ull)`;

/**
 * @param {number} value a 32-bit integer
 * @returns {string} it in C
 */
const wordOf = (value) => `${value >>> 0}u`;

/**
 * @param {Reader} reader a reader at a constant expression
 * @returns {string} its value in C
 */
const constantOf = (reader) => {
	const code = reader.byte();
	/** @type {string} */
	let value;
	if (code === 0x41) {
		value = wordOf(Number(BigInt.asIntN(32, reader.signed())));
	} else if (code === 0x42) {
		value = `${BigInt.asUintN(64, reader.signed())}ull`;
	} else if (code === 0x44) {
		value = doubleOf(reader.view.getBigUint64(reader.at, true));
		reader.at += 8;
	} else {
		throw new Error(`no C for the constant 0x${code.toString(16)}`);
	}
	if (reader.byte() !== 0x0b) throw new Error("a constant is one instruction");
	return value;
};

/**
 * @param {Uint8Array} bytes a module
 * @returns {ParsedModule} its sections
 */
const parse = (bytes) => {
	/** @type {ParsedModule} */
	const parsed = {
		types: [],
		imports: [],
		functions: [],
		memory: { minimum: 0, maximum: 0 },
		table: 0,
		tags: [],
		globals: [],
		exports: [],
		startFunction: -1,
		elements: [],
		data: [],
		bodies: []
	};
	const reader = new Reader(bytes, 8);
	const limits = () => {
		const flags = reader.byte();
		const minimum = reader.unsigned();
		return {
			minimum,
			maximum: (flags & 1) === 0 ? 65535 : reader.unsigned()
		};
	};
	while (reader.at < bytes.length) {
		const section = reader.byte();
		const size = reader.unsigned();
		const end = reader.at + size;
		switch (section) {
			case 1:
				parsed.types = reader.list(() => {
					if (reader.byte() !== 0x60) throw new Error("only function types");
					return {
						parameters: reader.list(() => reader.valueType()),
						results: reader.list(() => reader.valueType())
					};
				});
				break;
			case 2:
				parsed.imports = reader.list(() => {
					const from = reader.name();
					const name = reader.name();
					if (reader.byte() !== 0) {
						throw new Error(`${from}.${name} is no function`);
					}
					return { module: from, name, type: reader.unsigned() };
				});
				break;
			case 3:
				parsed.functions = reader.list(() => reader.unsigned());
				break;
			case 4:
				reader.list(() => {
					reader.byte();
					parsed.table = limits().minimum;
				});
				break;
			case 5:
				reader.list(() => {
					parsed.memory = limits();
				});
				break;
			case 6:
				parsed.globals = reader.list(() => {
					const type = reader.valueType();
					reader.byte();
					return { type, value: constantOf(reader) };
				});
				break;
			case 7:
				parsed.exports = reader.list(() => ({
					name: reader.name(),
					kind: reader.byte(),
					index: reader.unsigned()
				}));

				break;
			case 8:
				parsed.startFunction = reader.unsigned();
				break;
			case 9:
				parsed.elements = reader.list(() => {
					if (reader.unsigned() !== 0) throw new Error("only active elements");
					return {
						offset: Number.parseInt(constantOf(reader), 10),
						functions: reader.list(() => reader.unsigned())
					};
				});
				break;
			case 10:
				parsed.bodies = reader.list(() => {
					const length = reader.unsigned();
					const last = reader.at + length;
					/** @type {ValueType[]} */
					const locals = [];
					reader.list(() => {
						const count = reader.unsigned();
						const type = reader.valueType();
						for (let i = 0; i < count; i++) locals.push(type);
					});
					const start = reader.at;
					reader.at = last;
					return { locals, start, end: last };
				});
				break;
			case 11:
				parsed.data = reader.list(() => {
					const isPassive = reader.unsigned() === 1;
					const offset = isPassive
						? -1
						: Number.parseInt(constantOf(reader), 10);
					const length = reader.unsigned();
					const from = reader.at;
					reader.at += length;
					return { offset, bytes: bytes.slice(from, reader.at) };
				});
				break;
			case 13:
				parsed.tags = reader.list(() => {
					reader.byte();
					return reader.unsigned();
				});
				break;
		}
		reader.at = end;
	}
	return parsed;
};

/** @typedef {[operands: ValueType[], result: ValueType | null, expression: string]} Operation */

// The instructions that only compute, by their opcode: what they take, what
// they give, and the C of it with `a`, `b` and `c` for the operands.
/** @type {Map<number, Operation>} */
const OPERATIONS = new Map();

/**
 * @param {number} from the first opcode
 * @param {ValueType[]} operands what each takes
 * @param {ValueType} result what each gives
 * @param {string[]} expressions the C of each, in the order of the opcodes
 * @returns {void}
 */
const operations = (from, operands, result, expressions) => {
	for (const [i, expression] of expressions.entries()) {
		OPERATIONS.set(from + i, [operands, result, expression]);
	}
};

const integerComparisons = (/** @type {string} */ type) => [
	"a == b",
	"a != b",
	`(${type})a < (${type})b`,
	"a < b",
	`(${type})a > (${type})b`,
	"a > b",
	`(${type})a <= (${type})b`,
	"a <= b",
	`(${type})a >= (${type})b`,
	"a >= b"
];
const FLOAT_COMPARISONS = [
	"a == b",
	"a != b",
	"a < b",
	"a > b",
	"a <= b",
	"a >= b"
];
const integerUnary = (/** @type {string} */ bits) => [
	`clz${bits}(a)`,
	`ctz${bits}(a)`,
	`popcnt${bits}(a)`
];
const integerBinary = (
	/** @type {string} */ type,
	/** @type {string} */ bits,
	/** @type {number} */ mask
) => [
	"a + b",
	"a - b",
	"a * b",
	`div_s${bits}(a, b)`,
	`div_u${bits}(a, b)`,
	`rem_s${bits}(a, b)`,
	`rem_u${bits}(a, b)`,
	"a & b",
	"a | b",
	"a ^ b",
	`a << (b & ${mask})`,
	`(${type})a >> (b & ${mask})`,
	`a >> (b & ${mask})`,
	`rotl${bits}(a, b)`,
	`rotr${bits}(a, b)`
];
const floatUnary = (/** @type {string} */ suffix) => [
	`fabs${suffix}(a)`,
	"-a",
	`ceil${suffix}(a)`,
	`floor${suffix}(a)`,
	`trunc${suffix}(a)`,
	`nearbyint${suffix}(a)`,
	`sqrt${suffix}(a)`
];

operations(0x45, ["i32"], "i32", ["a == 0"]);
operations(0x46, ["i32", "i32"], "i32", integerComparisons("s32"));
operations(0x50, ["i64"], "i32", ["a == 0"]);
operations(0x51, ["i64", "i64"], "i32", integerComparisons("s64"));
operations(0x5b, ["f32", "f32"], "i32", FLOAT_COMPARISONS);
operations(0x61, ["f64", "f64"], "i32", FLOAT_COMPARISONS);
operations(0x67, ["i32"], "i32", integerUnary("32"));
operations(0x6a, ["i32", "i32"], "i32", integerBinary("s32", "32", 31));
operations(0x79, ["i64"], "i64", integerUnary("64"));
operations(0x7c, ["i64", "i64"], "i64", integerBinary("s64", "64", 63));
operations(0x8b, ["f32"], "f32", floatUnary("f"));
operations(0x92, ["f32", "f32"], "f32", [
	"a + b",
	"a - b",
	"a * b",
	"a / b",
	"(float)min_f64(a, b)",
	"(float)max_f64(a, b)",
	"copysignf(a, b)"
]);
operations(0x99, ["f64"], "f64", floatUnary(""));
operations(0xa0, ["f64", "f64"], "f64", [
	"a + b",
	"a - b",
	"a * b",
	"a / b",
	"min_f64(a, b)",
	"max_f64(a, b)",
	"copysign(a, b)"
]);
operations(0xa7, ["i64"], "i32", ["(u32)a"]);
operations(0xaa, ["f64"], "i32", ["trunc_s32(a)", "trunc_u32(a)"]);
operations(0xac, ["i32"], "i64", ["(u64)(s64)(s32)a", "(u64)a"]);
operations(0xb0, ["f64"], "i64", ["trunc_s64(a)", "trunc_u64(a)"]);
operations(0xb2, ["i32"], "f32", ["(float)(s32)a", "(float)a"]);
operations(0xb4, ["i64"], "f32", ["(float)(s64)a", "(float)a"]);
operations(0xb6, ["f64"], "f32", ["(float)a"]);
operations(0xb7, ["i32"], "f64", ["(double)(s32)a", "(double)a"]);
operations(0xb9, ["i64"], "f64", ["(double)(s64)a", "(double)a"]);
operations(0xbb, ["f32"], "f64", ["(double)a"]);
operations(0xbc, ["f32"], "i32", ["u32_of(a)"]);
operations(0xbd, ["f64"], "i64", ["u64_of(a)"]);
operations(0xbe, ["i32"], "f32", ["f32_of(a)"]);
operations(0xbf, ["i64"], "f64", ["f64_of(a)"]);
operations(0xc0, ["i32"], "i32", [
	"(u32)(s32)(int8_t)a",
	"(u32)(s32)(int16_t)a"
]);
operations(0xc2, ["i64"], "i64", [
	"(u64)(s64)(int8_t)a",
	"(u64)(s64)(int16_t)a",
	"(u64)(s64)(s32)a"
]);
// Behind the prefix 0xfc, here as 0xfc00 and up.
operations(0xfc02, ["f64"], "i32", ["sat_s32(a)", "sat_u32(a)"]);
operations(0xfc06, ["f64"], "i64", ["sat_s64(a)", "sat_u64(a)"]);
// Behind the prefix 0xfd, here as 0xfd00 and up: those the compiler uses.
operations(0xfd0f, ["i32"], "v128", ["splat8(a)", "splat16(a)", "splat32(a)"]);
operations(0xfd23, ["v128", "v128"], "v128", ["eq8(a, b)", "ne8(a, b)"]);
operations(0xfd2d, ["v128", "v128"], "v128", ["eq16(a, b)", "ne16(a, b)"]);
operations(0xfd4d, ["v128"], "v128", ["not128(a)"]);
operations(0xfd4e, ["v128", "v128"], "v128", [
	"and128(a, b)",
	"andnot128(a, b)",
	"or128(a, b)",
	"xor128(a, b)"
]);
operations(0xfd53, ["v128"], "i32", ["any128(a)"]);
operations(0xfd63, ["v128"], "i32", ["all8(a)", "bitmask8(a)"]);
operations(0xfd83, ["v128"], "i32", ["all16(a)", "bitmask16(a)"]);
operations(0xfd0e, ["v128", "v128"], "v128", ["swizzle8(a, b)"]);
operations(0xfd2a, ["v128", "v128"], "v128", ["leu8(a, b)"]);
operations(0xfd2c, ["v128", "v128"], "v128", ["geu8(a, b)"]);
operations(0xfd26, ["v128", "v128"], "v128", ["ltu8(a, b)"]);
operations(0xfd28, ["v128", "v128"], "v128", ["gtu8(a, b)"]);
operations(0xfd6d, ["v128", "i32"], "v128", ["shru8(a, b)"]);
operations(0xfd6e, ["v128", "v128"], "v128", ["add8(a, b)"]);
operations(0xfd71, ["v128", "v128"], "v128", ["sub8(a, b)"]);

/** @type {Record<number, [ValueType, string]>} */
const LOADS = {
	0x28: ["i32", "load_u32"],
	0x29: ["i64", "load_u64"],
	0x2a: ["f32", "load_f32"],
	0x2b: ["f64", "load_f64"],
	0x2c: ["i32", "(u32)(s32)(int8_t)load_u8"],
	0x2d: ["i32", "(u32)load_u8"],
	0x2e: ["i32", "(u32)(s32)(int16_t)load_u16"],
	0x2f: ["i32", "(u32)load_u16"],
	0x30: ["i64", "(u64)(s64)(int8_t)load_u8"],
	0x31: ["i64", "(u64)load_u8"],
	0x32: ["i64", "(u64)(s64)(int16_t)load_u16"],
	0x33: ["i64", "(u64)load_u16"],
	0x34: ["i64", "(u64)(s64)(s32)load_u32"],
	0x35: ["i64", "(u64)load_u32"]
};

/** @type {Record<number, [ValueType, string]>} */
const STORES = {
	0x36: ["i32", "store_u32"],
	0x37: ["i64", "store_u64"],
	0x38: ["f32", "store_f32"],
	0x39: ["f64", "store_f64"],
	0x3a: ["i32", "store_u8"],
	0x3b: ["i32", "store_u16"],
	0x3c: ["i64", "store_u8"],
	0x3d: ["i64", "store_u16"],
	0x3e: ["i64", "store_u32"]
};

/**
 * A block being translated.
 * @typedef {object} Frame
 * @property {"function" | "block" | "loop" | "if" | "try"} kind what it is
 * @property {number} label its label's number
 * @property {ValueType | null} result what it gives
 * @property {number} height how high the stack was before it
 * @property {boolean} isUsed whether something jumps to its label
 * @property {boolean} isDead whether the code after this point cannot run
 * @property {boolean} hasElse whether its other branch was written
 * @property {boolean} isCatching whether its handler is being written
 * @property {boolean} isThrown whether something in it may throw
 */

/**
 * Translates one function.
 */
class FunctionTranslator {
	/**
	 * @param {ModuleTranslator} owner the module it is part of
	 * @param {number} index its place among the module's own functions
	 */
	constructor(owner, index) {
		/** @type {ModuleTranslator} */
		this.owner = owner;
		/** @type {ParsedModule} */
		this.module = owner.module;
		/** @type {number} */
		this.index = index;
		/** @type {FunctionBody} */
		this.body = this.module.bodies[index];
		/** @type {FunctionType} */
		this.type = this.module.types[this.module.functions[index]];
		/** @type {Reader} */
		this.reader = new Reader(owner.bytes, this.body.start);
		/** @type {ValueType[]} */
		this.stack = [];
		/** @type {Frame[]} */
		this.frames = [];
		/** @type {string[]} */
		this.lines = [];
		/** @type {Map<string, ValueType>} */
		this.variables = new Map();
		/** @type {number} */
		this.labels = 0;
		// How deep in code that cannot run, `0` in code that can.
		/** @type {number} */
		this.skipped = 0;
	}

	/**
	 * @param {number} place a place of the stack
	 * @param {ValueType} type what it holds
	 * @returns {string} the C variable
	 */
	variable(place, type) {
		const name = `${PREFIXES[type]}${place}`;
		this.variables.set(name, type);
		return name;
	}

	/**
	 * @param {ValueType} type what is pushed
	 * @param {string} expression its value
	 * @returns {void}
	 */
	push(type, expression) {
		this.lines.push(
			`${this.variable(this.stack.length, type)} = ${expression};`
		);
		this.stack.push(type);
	}

	/**
	 * @returns {string} the variable popped
	 */
	pop() {
		const type = this.stack.pop();
		if (type === undefined) throw new Error("the stack is empty");
		return this.variable(this.stack.length, type);
	}

	/**
	 * @returns {ValueType | null} what a block gives
	 */
	blockType() {
		const code = this.reader.byte();
		if (code === 0x40) return null;
		const type = VALUE_TYPES[code];
		if (type === undefined) throw new Error("a block gives one value at most");
		return type;
	}

	/**
	 * @param {Frame["kind"]} kind what it is
	 * @param {ValueType | null} result what it gives
	 * @returns {Frame} a new block
	 */
	open(kind, result) {
		/** @type {Frame} */
		const frame = {
			kind,
			label: this.labels++,
			result,
			height: this.stack.length,
			isUsed: false,
			isDead: false,
			hasElse: false,
			isCatching: false,
			isThrown: false
		};
		this.frames.push(frame);
		return frame;
	}

	/**
	 * @param {number} depth how many blocks out
	 * @returns {string} what jumps there, the block's value put in its place
	 */
	jump(depth) {
		const frame = this.frames[this.frames.length - 1 - depth];
		if (frame.kind === "function") {
			return frame.result === null
				? "return;"
				: `return ${this.variable(this.stack.length - 1, frame.result)};`;
		}
		frame.isUsed = true;
		if (frame.kind === "loop" || frame.result === null) {
			return `goto L${frame.label};`;
		}
		const from = this.variable(this.stack.length - 1, frame.result);
		const to = this.variable(frame.height, frame.result);
		return from === to
			? `goto L${frame.label};`
			: `{ ${to} = ${from}; goto L${frame.label}; }`;
	}

	/**
	 * @returns {string} what leaves for the handler around, or the caller, with a value thrown
	 */
	unwind() {
		for (let i = this.frames.length - 1; i >= 0; i--) {
			const frame = this.frames[i];
			if (frame.kind === "try" && !frame.isCatching) {
				frame.isThrown = true;
				return `goto C${frame.label};`;
			}
		}
		return this.type.results.length === 0
			? "return;"
			: this.type.results[0] === "v128"
				? "return splat8(0);"
				: "return 0;";
	}

	/**
	 * Ends the code that can run: what follows, up to the block's end, cannot.
	 * @returns {void}
	 */
	stop() {
		const frame = this.frames[this.frames.length - 1];
		frame.isDead = true;
		this.stack.length = frame.height;
		this.skipped = 1;
	}

	/**
	 * Moves a block's value to its place, at the end of one of its branches.
	 * @param {Frame} frame the block
	 * @returns {void}
	 */
	settle(frame) {
		if (frame.isDead) return;
		if (frame.result !== null) {
			const from = this.variable(this.stack.length - 1, frame.result);
			const to = this.variable(frame.height, frame.result);
			if (from !== to) this.lines.push(`${to} = ${from};`);
		}
	}

	/**
	 * @param {string} callee what is called, in C
	 * @param {FunctionType} type its type
	 * @param {boolean} throws whether it may throw
	 * @returns {void}
	 */
	call(callee, type, throws) {
		const args = type.parameters.map(() => this.pop()).reverse();
		const call = `${callee}(${args.join(", ")})`;
		if (type.results.length === 0) this.lines.push(`${call};`);
		else this.push(type.results[0], call);
		if (throws) this.lines.push(`if (UNLIKELY(thrown)) ${this.unwind()}`);
	}

	/**
	 * @returns {string} the function in C
	 */
	translate() {
		const { reader, body, type } = this;
		this.open("function", type.results.length === 0 ? null : type.results[0]);
		while (reader.at < body.end) this.instruction();
		const locals = body.locals.map((local, i) => {
			const zero = local === "v128" ? "{0}" : "0";
			return `\t${C_TYPES[local]} l${type.parameters.length + i} = ${zero};`;
		});
		const variables = [...this.variables].map(
			([name, kind]) => `\t${C_TYPES[kind]} ${name};`
		);
		return [
			`${this.owner.signature(this.index + this.module.imports.length)} {`,
			...locals,
			...variables,
			...this.lines.map((line) => `\t${line}`),
			"}"
		].join("\n");
	}

	/**
	 * Skips an instruction that cannot run.
	 * @param {number} code its opcode
	 * @returns {boolean} whether it was skipped whole
	 */
	skip(code) {
		if (code === 0x02 || code === 0x03 || code === 0x04 || code === 0x06) {
			this.reader.signed();
			this.skipped++;
			return true;
		}
		if (this.skipped === 1) {
			if (code === 0x05 || code === 0x07 || code === 0x19 || code === 0x0b) {
				this.skipped = 0;
				return false;
			}
		} else if (code === 0x0b) {
			this.skipped--;
			return true;
		}
		this.skipOperands(code);
		return true;
	}

	/**
	 * @param {number} code an opcode whose operands are skipped
	 * @returns {void}
	 */
	skipOperands(code) {
		const { reader } = this;
		if (
			(code >= 0x0c && code <= 0x0d) ||
			code === 0x10 ||
			code === 0x07 ||
			code === 0x08 ||
			code === 0x09 ||
			(code >= 0x20 && code <= 0x24) ||
			code === 0x3f ||
			code === 0x40
		) {
			reader.unsigned();
		} else if (code === 0x0e) {
			reader.list(() => reader.unsigned());
			reader.unsigned();
		} else if (code === 0x11 || (code >= 0x28 && code <= 0x3e)) {
			reader.unsigned();
			reader.unsigned();
		} else if (code === 0x41 || code === 0x42) {
			reader.signed();
		} else if (code === 0x43) {
			reader.at += 4;
		} else if (code === 0x44) {
			reader.at += 8;
		} else if (code === 0xfc) {
			const inner = reader.unsigned();
			if (inner === 8) {
				reader.unsigned();
				reader.at++;
			} else if (inner === 9) {
				reader.unsigned();
			} else if (inner === 10) {
				reader.at += 2;
			} else if (inner === 11) {
				reader.at += 1;
			}
		} else if (code === 0xfd) {
			const inner = reader.unsigned();
			if (inner <= 11 || inner === 92 || inner === 93) {
				reader.unsigned();
				reader.unsigned();
			} else if (inner === 12 || inner === 13) {
				reader.at += 16;
			} else if (inner >= 21 && inner <= 34) {
				reader.at++;
			}
		}
	}

	/**
	 * Translates the next instruction.
	 * @returns {void}
	 */
	instruction() {
		const { reader, module, lines } = this;
		const code = reader.byte();
		if (this.skipped > 0 && this.skip(code)) return;
		const simple = OPERATIONS.get(code);
		if (simple !== undefined) {
			this.compute(simple);
			return;
		}
		switch (code) {
			case 0x00:
				lines.push('trap("unreachable");');
				this.stop();
				return;
			case 0x01:
				return;
			case 0x02:
				this.open("block", this.blockType());
				lines.push("{");
				return;
			case 0x03: {
				const frame = this.open("loop", this.blockType());
				lines.push(`L${frame.label}:;`, "{");
				return;
			}
			case 0x04: {
				const type = this.blockType();
				const test = this.pop();
				this.open("if", type);
				lines.push(`if (${test}) {`);
				return;
			}
			case 0x05: {
				const frame = this.frames[this.frames.length - 1];
				this.settle(frame);
				frame.hasElse = true;
				frame.isDead = false;
				this.stack.length = frame.height;
				lines.push("} else {");
				return;
			}
			case 0x06:
				this.open("try", this.blockType());
				lines.push("{");
				return;
			case 0x07:
				this.handler(reader.unsigned());
				return;
			case 0x08: {
				const tag = reader.unsigned();
				const { parameters } = module.types[module.tags[tag]];
				if (parameters.length > 0) {
					const value = this.pop();
					lines.push(
						`thrown_value = ${parameters[0] === "i64" ? value : `(u64)${value}`};`
					);
				}
				lines.push(`thrown = ${tag + 1};`, this.unwind());
				this.stop();
				return;
			}
			case 0x09:
				lines.push(
					"thrown = caught_tag; thrown_value = caught_value;",
					this.unwind()
				);
				reader.unsigned();
				this.stop();
				return;
			case 0x0b:
				this.close();
				return;
			case 0x0c:
				lines.push(this.jump(reader.unsigned()));
				this.stop();
				return;
			case 0x0d: {
				const depth = reader.unsigned();
				const test = this.pop();
				lines.push(`if (${test}) ${this.jump(depth)}`);
				return;
			}
			case 0x0e: {
				const depths = reader.list(() => reader.unsigned());
				const otherwise = reader.unsigned();
				const test = this.pop();
				lines.push(
					`switch (${test}) {`,
					...depths.map((depth, i) => `case ${i}: ${this.jump(depth)}`),
					`default: ${this.jump(otherwise)}`,
					"}"
				);
				this.stop();
				return;
			}
			case 0x0f:
				lines.push(this.jump(this.frames.length - 1));
				this.stop();
				return;
			case 0x10: {
				const index = reader.unsigned();
				this.call(
					this.owner.nameOf(index),
					this.owner.typeOf(index),
					this.owner.throwing.has(index)
				);
				return;
			}
			case 0x11: {
				const type = reader.unsigned();
				reader.unsigned();
				const target = this.pop();
				this.call(
					`((${this.owner.pointerType(type)})callee(${target}, ${type}))`,
					module.types[type],
					true
				);
				return;
			}
			case 0x19:
				this.handler(-1);
				return;
			case 0x1a:
				this.pop();
				return;
			case 0x1b: {
				const test = this.pop();
				const second = this.pop();
				const type = this.stack[this.stack.length - 1];
				const first = this.pop();
				this.push(type, `${test} ? ${first} : ${second}`);
				return;
			}
			case 0x20: {
				const index = reader.unsigned();
				this.push(this.localType(index), `l${index}`);
				return;
			}
			case 0x21:
				lines.push(`l${reader.unsigned()} = ${this.pop()};`);
				return;
			case 0x22: {
				const index = reader.unsigned();
				lines.push(
					`l${index} = ${this.variable(this.stack.length - 1, this.localType(index))};`
				);
				return;
			}
			case 0x23: {
				const index = reader.unsigned();
				this.push(module.globals[index].type, `g${index}`);
				return;
			}
			case 0x24:
				lines.push(`g${reader.unsigned()} = ${this.pop()};`);
				return;
			case 0x3f:
				reader.unsigned();
				this.push("i32", "memory_pages");
				return;
			case 0x40: {
				reader.unsigned();
				this.push("i32", `memory_grow(${this.pop()})`);
				return;
			}
			case 0x41:
				this.push("i32", wordOf(Number(BigInt.asIntN(32, reader.signed()))));
				return;
			case 0x42:
				this.push("i64", `${BigInt.asUintN(64, reader.signed())}ull`);
				return;
			case 0x43:
				this.push("f32", `f32_of(${reader.view.getUint32(reader.at, true)}u)`);
				reader.at += 4;
				return;
			case 0x44:
				this.push("f64", doubleOf(reader.view.getBigUint64(reader.at, true)));
				reader.at += 8;
				return;
			case 0xfc:
				this.bulk(reader.unsigned());
				return;
			case 0xfd:
				this.vector(reader.unsigned());
				return;
		}
		if (code in LOADS) {
			reader.unsigned();
			const offset = reader.unsigned();
			const [type, load] = LOADS[code];
			const address = this.pop();
			this.push(type, `${load}((u64)${address} + ${offset}u)`);
			return;
		}
		if (code in STORES) {
			reader.unsigned();
			const offset = reader.unsigned();
			const [, store] = STORES[code];
			const value = this.pop();
			lines.push(`${store}((u64)${this.pop()} + ${offset}u, ${value});`);
			return;
		}
		throw new Error(`no C for the instruction 0x${code.toString(16)}`);
	}

	/**
	 * @param {Operation} operation what it takes, gives and does
	 * @returns {void}
	 */
	compute([operands, result, expression]) {
		const args = operands.map(() => this.pop()).reverse();
		const value = expression.replace(
			/\b[abc]\b/g,
			(name) => args["abc".indexOf(name)]
		);
		this.push(/** @type {ValueType} */ (result), value);
	}

	/**
	 * @param {number} index a local
	 * @returns {ValueType} its type
	 */
	localType(index) {
		const { parameters } = this.type;
		return index < parameters.length
			? parameters[index]
			: this.body.locals[index - parameters.length];
	}

	/**
	 * @param {number} code the opcode after 0xfc
	 * @returns {void}
	 */
	bulk(code) {
		const operation = OPERATIONS.get(0xfc00 + code);
		if (operation !== undefined) {
			this.compute(operation);
			return;
		}
		if (code === 8) {
			const segment = this.reader.unsigned();
			this.reader.at++;
			const count = this.pop();
			const from = this.pop();
			this.lines.push(
				`memory_init(${this.pop()}, data${segment}, sizeof(data${segment}), ${from}, ${count});`
			);
			return;
		}
		// `data.drop`: the bytes are the executable's own.
		if (code === 9) {
			this.reader.unsigned();
			return;
		}
		if (code !== 10 && code !== 11) {
			throw new Error(`no C for the instruction 0xfc ${code}`);
		}
		this.reader.at += code === 10 ? 2 : 1;
		const count = this.pop();
		const from = this.pop();
		const to = this.pop();
		this.lines.push(
			`${code === 10 ? "memory_copy" : "memory_fill"}(${to}, ${from}, ${count});`
		);
	}

	/**
	 * @param {number} code the opcode after 0xfd
	 * @returns {void}
	 */
	vector(code) {
		const { reader } = this;
		if (code === 0 || code === 11 || code === 93) {
			reader.unsigned();
			const offset = reader.unsigned();
			if (code === 11) {
				const value = this.pop();
				this.lines.push(
					`store_v128((u64)${this.pop()} + ${offset}u, ${value});`
				);
			} else {
				this.push(
					"v128",
					`${code === 0 ? "load_v128" : "load64_zero"}((u64)${this.pop()} + ${offset}u)`
				);
			}
			return;
		}
		if (code === 12) {
			const low = reader.view.getBigUint64(reader.at, true);
			const high = reader.view.getBigUint64(reader.at + 8, true);
			reader.at += 16;
			this.push("v128", `v128_of(${low}ull, ${high}ull)`);
			return;
		}
		const operation = OPERATIONS.get(0xfd00 + code);
		if (operation === undefined) {
			throw new Error(`no C for the instruction 0xfd ${code}`);
		}
		this.compute(operation);
	}

	/**
	 * Starts a handler of the `try` being translated.
	 * @param {number} tag the tag it takes, `-1` for any
	 * @returns {void}
	 */
	handler(tag) {
		const frame = this.frames[this.frames.length - 1];
		this.settle(frame);
		if (!frame.isDead) {
			frame.isUsed = true;
			this.lines.push(`goto L${frame.label};`);
		}
		if (!frame.isCatching) {
			this.lines.push("}", `C${frame.label}: UNUSED;`, "{");
			frame.isCatching = true;
		} else {
			this.lines.push("}", "{");
		}
		// Each handler is a test, left for the next one when it is not its tag.
		this.lines.push(tag === -1 ? "{" : `if (thrown == ${tag + 1}) {`);
		this.lines.push(
			"u32 caught_tag = thrown; u64 caught_value = thrown_value; thrown = 0;",
			"(void)caught_tag; (void)caught_value;"
		);
		frame.isDead = false;
		this.stack.length = frame.height;
		if (tag !== -1) {
			const { parameters } = this.module.types[this.module.tags[tag]];
			if (parameters.length > 0) {
				this.push(
					parameters[0],
					parameters[0] === "i64" ? "caught_value" : "(u32)caught_value"
				);
			}
		}
		frame.hasElse = true;
	}

	/**
	 * Ends the block being translated.
	 * @returns {void}
	 */
	close() {
		/** @type {Frame} */
		const frame = this.frames[this.frames.length - 1];
		const { lines } = this;
		this.settle(frame);
		if (frame.kind === "function") {
			if (!frame.isDead && frame.result !== null) {
				lines.push(`return ${this.variable(0, frame.result)};`);
			} else if (frame.isDead && frame.result !== null) {
				lines.push("__builtin_unreachable();");
			}
			this.frames.pop();
			return;
		}
		if (frame.kind === "try" && frame.isCatching) {
			if (!frame.isDead) {
				frame.isUsed = true;
				lines.push(`goto L${frame.label};`);
			}
			this.frames.pop();
			lines.push("}", this.unwind(), "}");
		} else {
			this.frames.pop();
			lines.push("}");
		}
		if (frame.isUsed && frame.kind !== "loop") {
			lines.push(`L${frame.label}:;`);
		}
		this.stack.length = frame.height;
		if (frame.result !== null) {
			this.variable(frame.height, frame.result);
			this.stack.push(frame.result);
		}
		// Past a block nothing leaves by its end, nothing runs, but C allows it.
	}
}

/**
 * Translates a module.
 */
class ModuleTranslator {
	/**
	 * @param {Uint8Array} bytes the module
	 */
	constructor(bytes) {
		/** @type {Uint8Array} */
		this.bytes = bytes;
		/** @type {ParsedModule} */
		this.module = parse(bytes);
		/** @type {Set<number>} */
		this.throwing = this.findThrowing();
	}

	/**
	 * @param {number} index a function
	 * @returns {FunctionType} its type
	 */
	typeOf(index) {
		const { imports, functions, types } = this.module;
		return types[
			index < imports.length
				? imports[index].type
				: functions[index - imports.length]
		];
	}

	/**
	 * @param {number} index a function
	 * @returns {string} its name in C
	 */
	nameOf(index) {
		const { imports } = this.module;
		if (index >= imports.length) return `w${index}`;
		const { module, name } = imports[index];
		return `host_${module}_${name}`.replace(/\W/g, "_");
	}

	/**
	 * @param {number} index a function
	 * @returns {string} its declaration in C
	 */
	signature(index) {
		const { parameters, results } = this.typeOf(index);
		const isOwn = index >= this.module.imports.length;
		return `${isOwn ? "static " : ""}${
			results.length === 0 ? "void" : C_TYPES[results[0]]
		} ${this.nameOf(index)}(${
			parameters.length === 0
				? "void"
				: parameters.map((type, i) => `${C_TYPES[type]} l${i}`).join(", ")
		})`;
	}

	/**
	 * @param {number} type a function type
	 * @returns {string} a pointer to such a function, in C
	 */
	pointerType(type) {
		const { parameters, results } = this.module.types[type];
		return `${results.length === 0 ? "void" : C_TYPES[results[0]]} (*)(${
			parameters.length === 0
				? "void"
				: parameters.map((parameter) => C_TYPES[parameter]).join(", ")
		})`;
	}

	/**
	 * @returns {Set<number>} the functions a thrown value may leave
	 */
	findThrowing() {
		const { bodies, imports } = this.module;
		/** @type {Map<number, number[]>} */
		const callers = new Map();
		/** @type {Set<number>} */
		const found = new Set();
		for (const [i, { start, end }] of bodies.entries()) {
			const index = i + imports.length;
			const reader = new Reader(this.bytes, start);
			const skipper = Object.assign(
				Object.create(FunctionTranslator.prototype),
				{ reader }
			);
			while (reader.at < end) {
				const code = reader.byte();
				if (code === 0x08 || code === 0x09 || code === 0x11) found.add(index);
				if (code === 0x10) {
					const callee = reader.unsigned();
					const known = callers.get(callee);
					if (known === undefined) callers.set(callee, [index]);
					else known.push(index);
				} else if (code >= 0x02 && code <= 0x06 && code !== 0x05) {
					reader.signed();
				} else {
					skipper.skipOperands(code);
				}
			}
		}
		for (const index of found) {
			for (const caller of callers.get(index) || []) found.add(caller);
		}
		return found;
	}

	/**
	 * @returns {string} the module in C, what it needs of `runtime.h` included
	 */
	translate() {
		const { module } = this;
		const own = module.imports.length;
		/** @type {string[]} */
		const parts = [
			'#include "runtime.h"',
			`#define MEMORY_MINIMUM ${module.memory.minimum}u`,
			`#define MEMORY_MAXIMUM ${module.memory.maximum}u`,
			'#include "memory.h"'
		];
		for (let i = 0; i < own; i++) parts.push(`extern ${this.signature(i)};`);
		for (let i = 0; i < module.functions.length; i++) {
			parts.push(`${this.signature(own + i)};`);
		}
		for (const [i, { type }] of module.globals.entries()) {
			parts.push(`static ${C_TYPES[type]} g${i};`);
		}
		/** @type {(string | undefined)[]} */
		const table = [];
		for (const { offset, functions } of module.elements) {
			for (const [i, index] of functions.entries()) {
				// The type's number, by which a call through the table is checked.
				table[offset + i] =
					`{ (void (*)(void))${this.nameOf(index)}, ${this.typeIndex(index)} }`;
			}
		}
		parts.push(
			`#define TABLE_SIZE ${Math.max(table.length, 1)}u`,
			`static const struct entry table[] = { ${
				table.length === 0
					? "{ 0, 0 }"
					: Array.from(table, (entry) => entry || "{ 0, 0 }").join(",\n\t")
			} };`,
			'#include "table.h"'
		);
		for (const [i, { bytes }] of module.data.entries()) {
			parts.push(
				`static const unsigned char data${i}[] = { ${[...bytes].join(",")} };`
			);
		}
		for (let i = 0; i < module.functions.length; i++) {
			parts.push(new FunctionTranslator(this, i).translate());
		}
		parts.push(
			"void module_start(void) {",
			"\tmemory_start();",
			...module.globals.map(({ value }, i) => `\tg${i} = ${value};`),
			...module.data.flatMap(({ offset, bytes }, i) =>
				offset === -1
					? []
					: `\tmemcpy(memory + ${offset}u, data${i}, ${bytes.length});`
			),
			...(module.startFunction === -1
				? []
				: [`\t${this.nameOf(module.startFunction)}();`]),
			"}"
		);
		for (const { name, kind, index } of module.exports) {
			if (kind !== 0) continue;
			const { parameters, results } = this.typeOf(index);
			const args = parameters.map((_type, i) => `l${i}`).join(", ");
			parts.push(
				`${this.signature(index)
					.replace(/^static /, "")
					.replace(
						`${this.nameOf(index)}(`,
						`${exportName(name)}(`
					)} { ${results.length === 0 ? "" : "return "}${this.nameOf(index)}(${args}); }`
			);
		}
		return `${parts.join("\n")}\n`;
	}

	/**
	 * @param {number} index a function
	 * @returns {number} the first of the types equal to its own
	 */
	typeIndex(index) {
		const type = JSON.stringify(this.typeOf(index));
		return this.module.types.findIndex(
			(other) => JSON.stringify(other) === type
		);
	}
}

/**
 * @param {string} name an export's name
 * @returns {string} its name in C
 */
const exportName = (name) => `wasm_${name.replace(/\W/g, "_")}`;

/**
 * @param {Uint8Array} bytes a WebAssembly module
 * @returns {string} it in C
 */
const translate = (bytes) => new ModuleTranslator(bytes).translate();

module.exports = { exportName, translate };
