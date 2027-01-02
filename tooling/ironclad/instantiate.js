/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Runs a compiled module: its exports as JavaScript functions. It loads none
 * of the compiler, which costs more to load than a parser to start.
 */

/** @import { Signature } from "./typecheck.js" */

const { CHARACTERS } = require("./strings");
const {
	ABSENT_BOOL,
	ABSENT_FLOAT_BITS,
	ABSENT_INTEGER,
	BOXED_BOOL,
	BOXED_POINTER,
	BOXED_STRING,
	EMPTY_HANDLE,
	HOST_MATH,
	OPTIONAL_INTEGERS,
	arrayOrFunctionOf,
	boolClassOf,
	boxedOf,
	floatLiteralOf,
	isBitsAcross,
	isBoolLiteral,
	isLentItem,
	listElement,
	literalFloatBits,
	optionalBase,
	slotOf,
	unionLiteralOf,
	unwrapped
} = require("./type-text");

/**
 * @typedef {object} CompiledModule
 * @property {Uint8Array<ArrayBuffer>} binary the WebAssembly module
 * @property {Record<string, Signature>} exports each exported function's signature, by its exported name
 * @property {string[]} functions each function the module keeps, the runtime's prefixed, in its order
 * @property {Record<string, HostImport>} imports each function the host gives, by its name in the `ironclad.host` module
 * @property {string[]} hostTypes each object type a host passes in, by name
 * @property {Record<string, ParameterDefault[]>} defaults each exported function's parameter defaults, by its exported name
 * @property {{ name: string, reason: string }[]} unexported each export left out of the module, a table, an enum or a class, and why
 * @property {Record<string, SharedClass>} classes each class an export takes or returns, or a field of one reaches, by name
 * @property {{ holders: string[], writers: string[] }} guarded the exports that hold a borrow while a dynamic function runs, and those that may end one, which may not run until then
 * @property {string[]} trapped each function `CompileOptions.stubs` let stay refused that the program reaches, a trap when called
 * @property {{ classes: Record<string, import("./compile.js").ExposedClass>, lists: Record<string, string>, orders: Map<string, number>, marks: Map<string, number>, methods: Record<string, import("./compile.js").ExposedReceiver>, lenders: Map<string, Set<string>>, values: string[] }=} exposed with `CompileOptions.exposure`, what a dynamic file reaches: its classes, what frees each type of array, where a record notes its fields' order and a frame which function each closure is, its methods, each file's functions that lend what they return, and the functions passed as values, by their index
 * @property {string=} sourceMap with `CompileOptions.sourceMap`, the source map from the module's offsets to the lines of its files
 */

/**
 * A class JavaScript reads through a facade, its fields where the instance keeps them.
 * @typedef {object} SharedClass
 * @property {string} drop the export freeing an instance and what its fields own
 * @property {{ name: string, offset: number, type: string }[]} fields each field, its offset and type
 * @property {boolean=} isStatic whether only the program's loading makes one, which lasts as long as the program
 * @property {Set<string>=} leftOut the fields the program gave a value it does not hold, having no type for it
 * @property {{ name: string, exported: string, returns: string }[]} getters each getter a copy for JavaScript reads, of a class a host's lent array holds
 */

/**
 * What `copier` of an instance's facade does, given which fields to copy.
 * @typedef {(names: Set<string>) => (from: Record<string, unknown>, to: Record<string, unknown>) => void} FieldCopier
 */

/**
 * What a parameter is when a call leaves it out: a number, `"object"` for `{}`, or
 * `null` for no default.
 * @typedef {number | "object" | null} ParameterDefault
 */

/**
 * A function the host gives a compiled program: whether an object's callback is
 * there, a value it holds, or a call of the callback.
 * @typedef {object} HostImport
 * @property {"has" | "get" | "call"} kind which
 * @property {string} property the object's property
 * @property {string | null} type a value's type
 * @property {(string | null)[]} parameters a callback's parameter types
 * @property {string | null} returns a callback's return type
 */

// The JavaScript class an error leaving the module becomes, by its name.
/** @type {Map<string, ErrorConstructor>} */
const ERROR_CLASSES = new Map([
	["RangeError", RangeError],
	["SyntaxError", SyntaxError],
	["TypeError", TypeError],
	["URIError", URIError]
]);

// How many typed array views each type keeps, by address.
const VIEWS_KEPT = 64;
// A code unit past one byte, which makes a string two bytes a character.
const WIDE_REGEXP = /[^\0-\xFF]/;

// The numbers that cross as they are; any other type has a form of its own.
const HOST_NUMBERS = new Set([
	"NonZeroI32",
	"f32",
	"f64",
	"i16",
	"i32",
	"i64",
	"i8",
	"isize",
	"u16",
	"u32",
	"u64",
	"u8",
	"usize"
]);

/**
 * @param {string} type a checker type
 * @param {unknown} value what WebAssembly returned
 * @returns {unknown} the value JavaScript gives for that type
 */
const fromWasm = (type, value) => {
	switch (type) {
		case "bool":
			return value !== 0;
		case "u32":
			return /** @type {number} */ (value) >>> 0;
		case "u64":
			return BigInt.asUintN(64, /** @type {bigint} */ (value));
		case "void":
			return undefined;
		default:
			return value;
	}
};

/**
 * @param {CompiledModule} compiled a compiled module
 * @returns {Record<string, (...args: unknown[]) => unknown>} its exported functions, returning what the JavaScript would
 */
const instantiate = (compiled) => {
	// The objects a host passes in, by the handle the program holds for each.
	/** @type {Map<number, Record<string, unknown>>} */
	const objects = new Map([[EMPTY_HANDLE, Object.freeze({})]]);
	let nextHandle = 1;
	// The strings an exported call copied in, by address: handed back as they came.
	/** @type {Map<number, string>} */
	const pinned = new Map();
	/**
	 * @param {Record<string, unknown>} object an object a host passes in
	 * @returns {number} the handle the program holds for it
	 */
	const hold = (object) => {
		const handle = nextHandle++;
		objects.set(handle, object);
		return handle;
	};
	/** @type {WebAssembly.Exports} */
	let raw = {};
	/** @type {Buffer} */
	let bytes = Buffer.alloc(0);
	/**
	 * One view per memory, made again only after growth replaces its buffer: a view per string costs more than a short string's copy.
	 * @returns {Buffer} the memory as it is now
	 */
	const memoryBytes = () => {
		const { buffer } = /** @type {WebAssembly.Memory} */ (raw.memory);
		if (bytes.buffer !== buffer) bytes = Buffer.from(buffer);
		return bytes;
	};
	let view = new DataView(new ArrayBuffer(0));
	/**
	 * @returns {DataView} the memory as it is now, read at any alignment
	 */
	const memoryView = () => {
		const { buffer } = memoryBytes();
		if (view.buffer !== buffer) {
			view = new DataView(/** @type {ArrayBuffer} */ (buffer));
		}
		return view;
	};
	let words = new Int32Array(0);
	/**
	 * @returns {Int32Array} the memory as it is now, as words
	 */
	const memoryWords = () => {
		const { buffer } = memoryBytes();
		if (words.buffer !== buffer) {
			words = new Int32Array(/** @type {ArrayBuffer} */ (buffer));
		}
		return words;
	};
	/**
	 * @param {string} text a JavaScript string
	 * @returns {number} a copy in linear memory, one byte per character when every one fits
	 */
	const copyIn = (text) => {
		// Native writes: one pass of the engine's, not a call per character.
		const width = WIDE_REGEXP.test(text) ? 2 : 1;
		const address = /** @type {(length: number, width: number) => number} */ (
			raw["ironclad.stringNew"]
		)(text.length, width);
		memoryBytes().write(
			text,
			address + CHARACTERS,
			text.length * width,
			width === 1 ? "latin1" : "ucs2"
		);
		return address;
	};
	/**
	 * @param {number} address a string in linear memory
	 * @returns {string} it, as a JavaScript string
	 */
	const read = (address) => {
		const known = pinned.get(address);
		if (known !== undefined) return known;
		const memory = memoryBytes();
		const length = memory.readInt32LE(address + 4);
		// The low byte: a string's hash is kept in the others.
		const width = memory.readUInt8(address + 8);
		const start = address + CHARACTERS;
		return memory.toString(
			width === 1 ? "latin1" : "ucs2",
			start,
			start + length * width
		);
	};
	/**
	 * @param {number} text a string
	 * @returns {void}
	 */
	const release = (text) =>
		/** @type {(text: number) => void} */ (raw["ironclad.stringRelease"])(text);
	// The host's strings a boxed value holds and its own objects, lent until the exported call ends.
	/** @type {Map<string, number>} */
	const lentTexts = new Map();
	/** @type {Map<Record<string, unknown>, number>} */
	const lentObjects = new Map();
	/**
	 * @param {string} text a host's string
	 * @returns {number} one copy of it, lent until the exported call ends
	 */
	const lendText = (text) => {
		const known = lentTexts.get(text);
		if (known !== undefined) return known;
		const copy = copyIn(text);
		lentTexts.set(text, copy);
		return copy;
	};
	/**
	 * @param {Record<string, unknown>} object an object one of the host's holds
	 * @returns {number} its handle, held until the exported call ends
	 */
	const lendObject = (object) => {
		let handle = lentObjects.get(object);
		if (handle === undefined) {
			handle = hold(object);
			lentObjects.set(object, handle);
		}
		return handle;
	};
	/**
	 * @param {number} tag a boxed value's kind
	 * @param {number} low its pointer, or a boolean's number
	 * @returns {bigint} the NaN holding both
	 */
	const taggedBits = (tag, low) =>
		(BigInt(tag) << BigInt(48)) | BigInt(low >>> 0);
	/**
	 * What a type's text says is asked once: a parse passes some 20 values, and
	 * reading their types each time cost more than parsing a short module.
	 * @param {string | null} type a checker type
	 * @returns {(value: unknown) => unknown} gives the value WebAssembly takes for what the host has; a string is a new copy the program releases
	 */
	const writerOf = (type) => {
		if (type === null) return (value) => (value === undefined ? 0 : value);
		// An object of the host's own, held until the exported call ends; none is the handle `0`.
		if (compiled.hostTypes.includes(optionalBase(type) || type)) {
			return (value) =>
				value === undefined || value === null
					? 0
					: lendObject(/** @type {Record<string, unknown>} */ (value));
		}
		// A function or an array: the array lent, else nothing; the program asks for the function.
		const either = arrayOrFunctionOf(unwrapped(type) || type);
		if (either !== null) {
			const item = /** @type {string} */ (listElement(either.list));
			return (value) => (Array.isArray(value) ? lendArray(value, item) : 0);
		}
		// A boolean that may be left out: `undefined` 2.
		if (optionalBase(type) === "bool" && !isBoolLiteral(type)) {
			return (value) =>
				typeof value === "boolean" ? (value ? 1 : 0) : ABSENT_BOOL;
		}
		// A boolean union's string is 3, `undefined` 2.
		if (isBoolLiteral(type)) {
			return (value) =>
				typeof value === "boolean"
					? value
						? 1
						: 0
					: typeof value === "string"
						? 3
						: ABSENT_BOOL;
		}
		// `bool | C`: `undefined` 0, `true` 1, `false` 2, else the instance a facade reads.
		const isInstance = (optionalBase(type) || type) in compiled.classes;
		if (boolClassOf(type) !== null || isInstance) {
			return (value) => {
				if (value === undefined || value === null) return 0;
				if (typeof value === "boolean" && !isInstance) return value ? 1 : 2;
				const lent = facades.get(
					/** @type {Record<string, unknown>} */ (value)
				);
				if (lent === undefined || !lent.root.live) {
					throw new Error(
						"ironclad: only a live instance a call returned is passed in"
					);
				}
				return lent.address;
			};
		}
		const element = listElement(optionalBase(type) || type);
		if (element !== null) {
			return (value) =>
				value === undefined || value === null
					? 0
					: lendArray(/** @type {unknown[]} */ (value), element);
		}
		// A number union's string, or `undefined`, is a NaN of its own, passed as its bits.
		if (isBitsAcross(type)) {
			const isBoxed = boxedOf(optionalBase(type) || type) !== null;
			const isSingle = optionalBase(type) === "f32";
			return (value) => {
				if (typeof value === "number") {
					const bits = new DataView(new ArrayBuffer(8));
					bits.setFloat64(0, isSingle ? Math.fround(value) : value);
					return bits.getBigInt64(0);
				}
				const text = typeof value === "string" ? value : null;
				return BigInt.asIntN(
					64,
					isBoxed && text !== null
						? taggedBits(BOXED_STRING, lendText(text))
						: isBoxed && typeof value === "boolean"
							? taggedBits(BOXED_BOOL, value ? 1 : 0)
							: text !== null
								? literalFloatBits(text)
								: ABSENT_FLOAT_BITS
				);
			};
		}
		if (type === "string") return (value) => copyIn(String(value));
		if (optionalBase(type) === "string") {
			return (value) =>
				value === undefined || value === null ? 0 : copyIn(String(value));
		}
		if (OPTIONAL_INTEGERS.has(String(optionalBase(type)))) {
			return (value) =>
				typeof value === "number" ? BigInt(value) : ABSENT_INTEGER;
		}
		if (type === "bool") return (value) => (value ? 1 : 0);
		if (type === "void") return () => undefined;
		if (HOST_NUMBERS.has(optionalBase(type) || type)) {
			return (value) => (value === undefined || value === null ? 0 : value);
		}
		// A record, a table or a function of the host's: only none of it crosses.
		const isFunction = (optionalBase(type) || type).startsWith("(");
		return (value) => {
			if (value === undefined || value === null) {
				return isFunction ? BigInt(-1) : 0;
			}
			throw new TypeError(
				"ironclad: a host's record, table or typed array is not passed in yet"
			);
		};
	};
	// The host's arrays lent this call, each copied in once and written back when it ends.
	/** @type {Map<unknown[], { address: number, element: string }>} */
	const lentArrays = new Map();
	// How deep exported calls are: a callback may call one again.
	const calls = { depth: 0 };
	/**
	 * @param {string} element an array's item type
	 * @param {DataView} view the memory
	 * @param {number} at an item's address
	 * @returns {unknown} the item, as JavaScript holds it
	 */
	const readItem = (element, view, at) => {
		if (element === "f64" || element === "f32") {
			return view.getFloat64(at, true);
		}
		if (element === "string") {
			const text = view.getInt32(at, true);
			return text === 0 ? undefined : read(text);
		}
		const word = view.getInt32(at, true);
		return element === "bool" ? word !== 0 : fromWasm(element, word);
	};
	/**
	 * @param {unknown[]} array a host's array
	 * @param {string} element its item type
	 * @returns {number} a copy in linear memory, lent until the call ends
	 */
	const lendArray = (array, element) => {
		const known = lentArrays.get(array);
		if (known !== undefined) return known.address;
		if (element in compiled.classes && array.length > 0) {
			throw new Error(
				`ironclad: a host's array of \`${element}\` instances is lent empty; the program fills it`
			);
		}
		const slot = slotOf(element);
		const address = /** @type {(slot: number, length: number) => number} */ (
			raw["ironclad.arrayLend"]
		)(slot, array.length);
		const items = array.map((item) =>
			element === "string"
				? item === undefined
					? 0
					: copyIn(String(item))
				: element === "bool"
					? item
						? 1
						: 0
					: item
		);
		const view = new DataView(
			/** @type {WebAssembly.Memory} */ (raw.memory).buffer
		);
		const data = view.getInt32(address + 12, true);
		for (let i = 0; i < items.length; i++) {
			if (slot === 8) view.setFloat64(data + i * 8, Number(items[i]), true);
			else view.setInt32(data + i * 4, Number(items[i]), true);
		}
		lentArrays.set(array, { address, element });
		return address;
	};
	/**
	 * @param {string} type a value's type
	 * @param {number} at where the value is
	 * @param {Map<number, unknown>} copies each instance copied already, by its address
	 * @returns {unknown} a plain copy of it, an instance's fields and an array's items copied too, which outlives it
	 */
	const copyAt = (type, at, copies) => {
		const memory = memoryView();
		const base = optionalBase(type) || type;
		const box = boxedOf(base);
		const held =
			box !== null &&
			box.pointer !== null &&
			memory.getUint16(at + 6, true) === BOXED_POINTER
				? box.pointer
				: base;
		const shape = compiled.classes[held];
		const element = listElement(held);
		const address = memory.getInt32(at, true);
		// One made as the program loads is never freed: read where it is.
		if (
			address === 0 ||
			(shape === undefined && element === null) ||
			(shape !== undefined && shape.isStatic === true)
		) {
			return readAt(type, at, { live: true });
		}
		if (shape === undefined) {
			const item = /** @type {string} */ (element);
			return Array.from(
				{ length: memory.getInt32(address, true) },
				(_, index) =>
					copyAt(
						item,
						memoryView().getInt32(address + 12, true) + index * slotOf(item),
						copies
					)
			);
		}
		const known = copies.get(address);
		if (known !== undefined) return known;
		// A tuple is a record of `0`, `1`, ….
		const copy = /** @type {Record<string, unknown>} */ (
			shape.fields.length > 0 &&
			shape.fields.every(({ name }, i) => name === `${i}`)
				? []
				: {}
		);
		copies.set(address, copy);
		for (const { name, offset, type: field } of shape.fields) {
			// One of no type the compiler reads is not held, and a function stays there.
			if (
				field !== null &&
				!field.includes("=>") &&
				!(shape.leftOut && shape.leftOut.has(name))
			) {
				copy[name] = copyAt(field, address + offset, copies);
			}
		}
		return copy;
	};
	/**
	 * @param {SharedClass} shape a class's layout
	 * @param {number} address an instance the program made
	 * @param {Map<number, unknown>} copies each instance copied already, by its address
	 * @returns {Record<string, unknown>} a plain copy of its fields and getters
	 */
	const copyOut = (shape, address, copies) => {
		/** @type {Record<string, unknown>} */
		const copy = {};
		for (const { name, offset, type } of shape.fields) {
			// A symbol's slot, `$kText`, stays out, as the symbol keeps it out of JavaScript's keys.
			if (!name.startsWith("$")) {
				copy[name] = copyAt(type, address + offset, copies);
			}
		}
		for (const { name, exported, returns } of shape.getters) {
			const value = /** @type {(address: number) => unknown} */ (raw[exported])(
				address
			);
			if (returns === "string" || returns === "string | undefined") {
				copy[name] =
					value === 0 ? undefined : read(/** @type {number} */ (value));
				if (value !== 0) release(/** @type {number} */ (value));
			} else {
				copy[name] = fromWasm(returns, value);
			}
		}
		return copy;
	};
	/**
	 * Writes each lent array back to the host's, then frees its copy.
	 */
	const returnArrays = () => {
		for (const [array, { address, element }] of lentArrays) {
			const length = memoryView().getInt32(address, true);
			const data = memoryView().getInt32(address + 12, true);
			const slot = slotOf(element);
			array.length = length;
			const shape = compiled.classes[element];
			/** @type {Map<number, unknown>} */
			const copies = new Map();
			for (let i = 0; i < length; i++) {
				if (shape !== undefined) {
					// A getter copied out may grow the memory, which ends every view of it.
					const item = memoryView().getInt32(data + i * slot, true);
					array[i] = copyOut(shape, item, copies);
					continue;
				}
				array[i] = readItem(element, memoryView(), data + i * slot);
			}
			// Freed once all are copied: two may hold one instance.
			if (shape !== undefined) {
				for (let i = 0; i < length; i++) {
					/** @type {(address: number) => void} */ (raw[shape.drop])(
						memoryView().getInt32(data + i * slot, true)
					);
				}
			}
			if (element === "string") {
				for (let i = 0; i < length; i++) {
					const text = memoryView().getInt32(data + i * 4, true);
					if (text !== 0) release(text);
				}
			}
			/** @type {(array: number) => void} */ (raw["ironclad.arrayReturn"])(
				address
			);
		}
		lentArrays.clear();
	};
	/**
	 * @param {string} type a type held as a NaN of its own in an `f64`
	 * @param {bigint} bits a value of it
	 * @param {null | undefined} nothing what an absent one is
	 * @returns {unknown} it, as JavaScript holds it
	 */
	const fromBits = (type, bits, nothing) => {
		const held = BigInt.asUintN(64, bits);
		if (held === ABSENT_FLOAT_BITS) return nothing;
		const base = optionalBase(type) || type;
		const literal = floatLiteralOf(type) || floatLiteralOf(base);
		if (literal !== null && held === literalFloatBits(literal)) return literal;
		if (boxedOf(base) !== null) {
			const tag = Number(held >> BigInt(48));
			const low = Number(held & BigInt(0xffffffff));
			if (tag === BOXED_STRING) return read(low);
			if (tag === BOXED_BOOL) return low !== 0;
		}
		const double = new DataView(new ArrayBuffer(8));
		double.setBigUint64(0, held);
		return double.getFloat64(0);
	};
	/**
	 * @param {string} type a type of a value that is there, no string
	 * @param {number | bigint} value a value of it the program passes
	 * @returns {unknown} it, an array as a copy no one may write
	 */
	const valueOf = (type, value) => {
		if (type === "bool" || HOST_NUMBERS.has(type)) return fromWasm(type, value);
		const element = listElement(type);
		if (element === null || !isLentItem(element)) {
			throw new TypeError(
				"ironclad: a record, a table or a typed array is not passed to the host yet"
			);
		}
		const list = /** @type {number} */ (value);
		const length = memoryView().getInt32(list, true);
		const data = memoryView().getInt32(list + 12, true);
		const slot = slotOf(element);
		return Object.freeze(
			Array.from({ length }, (_, i) =>
				readItem(element, memoryView(), data + i * slot)
			)
		);
	};
	/**
	 * @param {string} type a parameter of a host's function
	 * @param {number | bigint} value what the program passes
	 * @returns {unknown} what JavaScript gets
	 */
	const argumentOf = (type, value) => {
		const nothing =
			/\|\s*null\b/.test(type) && !/\bundefined\b/.test(type)
				? null
				: undefined;
		if (type === "string") return read(/** @type {number} */ (value));
		if (isBitsAcross(type)) {
			return fromBits(type, /** @type {bigint} */ (value), nothing);
		}
		const base = optionalBase(type);
		if (base === null) return valueOf(type, value);
		if (isBoolLiteral(type)) {
			return value === 3
				? unionLiteralOf(type) || unionLiteralOf(base)
				: value === ABSENT_BOOL
					? nothing
					: value !== 0;
		}
		if (base === "bool") return value === ABSENT_BOOL ? nothing : value !== 0;
		if (OPTIONAL_INTEGERS.has(base)) {
			return value === ABSENT_INTEGER ? nothing : Number(value);
		}
		if (value === 0) return nothing;
		return base === "string"
			? read(/** @type {number} */ (value))
			: valueOf(base, value);
	};
	/** @type {Record<string, (...args: number[]) => unknown>} */
	const host = {};
	for (const [
		name,
		{ kind, property, type, parameters, returns }
	] of Object.entries(compiled.imports)) {
		const written = writerOf(type);
		const returned = writerOf(returns);
		const objectOf = (/** @type {number} */ handle) =>
			/** @type {Record<string, unknown>} */ (objects.get(handle));
		host[name] =
			kind === "has"
				? (handle) => {
						const member = objectOf(handle)[property];
						return member === undefined || member === null ? 0 : 1;
					}
				: kind === "get"
					? (handle) => written(objectOf(handle)[property])
					: (handle, count, ...args) => {
							// The callback sees as many arguments as the call passed; an
							// instance through a facade, live while the call runs.
							const lent = { live: true };
							const values = args.slice(0, count).map((arg, i) => {
								const type = /** @type {string} */ (parameters[i]);
								const named = optionalBase(type) || type;
								if (named in compiled.classes && arg !== 0) {
									return facade(named, arg, lent);
								}
								return argumentOf(type, arg);
							});
							const object = objectOf(handle);
							try {
								return returned(
									Reflect.apply(
										/** @type {(...args: unknown[]) => unknown} */ (
											object[property]
										),
										object,
										values
									)
								);
							} finally {
								lent.live = false;
							}
						};
	}
	// A typed array field, a view over linear memory: each type's constructor.
	/** @type {Record<string, new (buffer: ArrayBuffer, offset: number, length: number) => ArrayBufferView & { length: number }>} */
	const VIEWS = {
		Int8Array,
		Uint8Array,
		Int16Array,
		Uint16Array,
		Int32Array,
		Uint32Array
	};
	// Each facade's instance, the root it was reached from, and whether it owns that root.
	/** @type {WeakMap<Record<string, unknown>, { address: number, root: { live: boolean }, owned: boolean }>} */
	const facades = new WeakMap();
	/** @type {Map<string, Record<string, unknown>>} */
	const prototypes = new Map();
	// Each type's reader, its text asked once: a tree gives some 30 fields a parse.
	/** @type {Map<string, (at: number, root: { live: boolean }) => unknown>} */
	const readers = new Map();
	/**
	 * @param {string} type a value's type, no `T | undefined`
	 * @param {null | undefined} nothing what a null pointer reads as
	 * @returns {(at: number, root: { live: boolean }) => unknown} reads one where it is
	 */
	const presentReader = (type, nothing) => {
		switch (type) {
			case "bool":
				return (at) => memoryBytes().readInt32LE(at) !== 0;
			case "u8":
				return (at) => memoryBytes().readUInt8(at);
			case "i8":
				return (at) => memoryBytes().readInt8(at);
			case "u16":
				return (at) => memoryBytes().readUInt16LE(at);
			case "i16":
				return (at) => memoryBytes().readInt16LE(at);
			case "u32":
			case "usize":
				return (at) => memoryBytes().readUInt32LE(at);
			case "f32":
				return (at) => memoryBytes().readFloatLE(at);
			case "f64":
				return (at) => memoryBytes().readDoubleLE(at);
			case "i64":
				return (at) => memoryBytes().readBigInt64LE(at);
			case "u64":
				return (at) => memoryBytes().readBigUInt64LE(at);
			case "i32":
			case "isize":
			case "NonZeroI32":
				return (at) => memoryBytes().readInt32LE(at);
			default:
				break;
		}
		// A boxed number, string or boolean: the double itself, or a NaN tagged with its kind.
		const box = boxedOf(type);
		if (box !== null) {
			// Its record's address is the lower word.
			const held =
				box.pointer === null ? null : presentReader(box.pointer, undefined);
			return (at, root) => {
				const memory = memoryBytes();
				const bits = memory.readBigUInt64LE(at);
				if (bits === ABSENT_FLOAT_BITS) return undefined;
				const tag = Number(bits >> BigInt(48));
				const low = Number(bits & BigInt(0xffffffff));
				if (tag === BOXED_STRING) return read(low);
				if (tag === BOXED_BOOL) return low !== 0;
				if (tag === BOXED_POINTER && held !== null) return held(at, root);
				return memory.readDoubleLE(at);
			};
		}
		/** @type {(pointer: number, root: { live: boolean }) => unknown} */
		let pointed;
		const View = VIEWS[type];
		const element = listElement(type);
		if (type === "string") {
			pointed = read;
		} else if (View !== undefined) {
			// A tree keeps its columns from one parse to the next, and a view costs
			// more than looking up the one made before.
			/** @type {Map<number, ArrayBufferView & { length: number }>} */
			const views = new Map();
			pointed = (pointer) => {
				const memory = memoryBytes();
				const length = memory.readInt32LE(pointer);
				const made = views.get(pointer);
				if (
					made !== undefined &&
					made.length === length &&
					made.buffer === memory.buffer
				) {
					return made;
				}
				if (views.size === VIEWS_KEPT) views.clear();
				// The module's memory is never shared, so its buffer is an `ArrayBuffer`.
				const view = new View(
					/** @type {ArrayBuffer} */ (memory.buffer),
					pointer + 4,
					length
				);
				views.set(pointer, view);
				return view;
			};
		} else if (element !== null) {
			pointed = (pointer, root) => listFacade(element, pointer, root);
		} else if (type in compiled.classes) {
			pointed = (pointer, root) => facade(type, pointer, root);
		} else {
			pointed = () => {
				throw new Error(`a \`${type}\` is not shared with JavaScript yet`);
			};
		}
		return (at, root) => {
			const pointer = memoryBytes().readInt32LE(at);
			return pointer === 0 ? nothing : pointed(pointer, root);
		};
	};
	/**
	 * @param {string} type a value's type
	 * @returns {(at: number, root: { live: boolean }) => unknown} reads one where it is, a typed array as a view, an instance as a facade
	 */
	const readerOf = (type) => {
		const known = readers.get(type);
		if (known !== undefined) return known;
		const base = optionalBase(type);
		// Nothing reads as the declared one: `null` for a `T | null`.
		const nothing =
			/\|\s*null\b/.test(type) && !/\bundefined\b/.test(type)
				? null
				: undefined;
		const present = presentReader(base === null ? type : base, nothing);
		let reader = present;
		// A number that may be absent takes eight bytes, a boolean a third value.
		if (base !== null) {
			if (OPTIONAL_INTEGERS.has(base)) {
				reader = (at) => {
					const held = memoryBytes().readBigInt64LE(at);
					return held === ABSENT_INTEGER ? nothing : Number(held);
				};
			} else if (base === "f64" || base === "f32") {
				reader = (at) => {
					const memory = memoryBytes();
					return memory.readBigUInt64LE(at) === ABSENT_FLOAT_BITS
						? nothing
						: memory.readDoubleLE(at);
				};
			} else if (base === "bool" || base === "NonZeroI32") {
				const absent = base === "bool" ? ABSENT_BOOL : 0;
				reader = (at, root) =>
					memoryBytes().readInt32LE(at) === absent
						? nothing
						: present(at, root);
			}
		}
		readers.set(type, reader);
		return reader;
	};
	/**
	 * @param {string} type a value's type
	 * @param {number} at where the value is
	 * @param {{ live: boolean }} root the facade owning it
	 * @returns {unknown} what JavaScript reads there
	 */
	const readAt = (type, at, root) => readerOf(type)(at, root);
	/**
	 * An `Array<T>` read on access, as an array is: `length`, indexes and iteration.
	 * @param {string} element its items' type
	 * @param {number} list the list
	 * @param {{ live: boolean }} root the facade owning it
	 * @returns {unknown[]} a read-only array over it
	 */
	const listFacade = (element, list, root) => {
		/**
		 * @param {number} index a position
		 * @returns {unknown} the item there
		 */
		const item = (index) => {
			const memory = memoryBytes();
			// The header: length, capacity, slot size, then the items' block.
			const slot = memory.readInt32LE(list + 8);
			return readAt(
				element,
				memory.readInt32LE(list + 12) + index * slot,
				root
			);
		};
		const length = () => memoryBytes().readInt32LE(list);
		return new Proxy(/** @type {unknown[]} */ ([]), {
			get(target, key) {
				if (!root.live) throw new Error("the tree was released");
				if (key === "length") return length();
				if (key === Symbol.iterator) {
					return function* items() {
						for (let i = 0; i < length(); i++) yield item(i);
					};
				}
				if (typeof key === "string" && /^\d+$/.test(key)) {
					const index = Number(key);
					return index < length() ? item(index) : undefined;
				}
				// Read-only: no array method, which would see the empty target.
				return undefined;
			}
		});
	};
	/**
	 * @param {string} className a shared class
	 * @param {number} address an instance of it
	 * @param {{ live: boolean } | null} root the root of the facade it was reached from, `null` for an instance a call returned
	 * @returns {Record<string, unknown>} an object whose properties read the instance's fields where they are
	 */
	const facade = (className, address, root) => {
		let prototype = prototypes.get(className);
		if (prototype === undefined) {
			prototype = {};
			const { leftOut } = compiled.classes[className];
			for (const { name, offset, type } of compiled.classes[className].fields) {
				/** @type {ReturnType<typeof readerOf> | undefined} */
				let reader;
				Object.defineProperty(prototype, name, {
					get() {
						const state =
							/** @type {{ address: number, root: { live: boolean } }} */ (
								facades.get(this)
							);
						if (!state.root.live) throw new Error("the tree was released");
						if (leftOut !== undefined && leftOut.has(name)) {
							throw new Error(
								`the compiled program does not hold \`${name}\`: it has no type the compiler reads`
							);
						}
						if (reader === undefined) reader = readerOf(type);
						return reader(state.address + offset, state.root);
					}
				});
			}
			const { drop, fields } = compiled.classes[className];
			Object.defineProperties(prototype, {
				copier: {
					/**
					 * Makes what copies fields as they are, one line each: a hundred getters
					 * a parse cost more than parsing a short stylesheet.
					 * @param {Set<string>} names which fields
					 * @returns {(from: Record<string, unknown>, to: Record<string, unknown>) => void} copies them from an instance of the class
					 */
					value(names) {
						/** @type {string[]} */
						const lines = [];
						/** @type {ReturnType<typeof readerOf>[]} */
						const slow = [];
						for (const { name, offset, type } of fields) {
							if (!names.has(name)) continue;
							const word = `words[(address + ${offset}) >> 2]`;
							lines.push(
								`to[${JSON.stringify(name)}] = ${
									type === "i32"
										? word
										: type === "bool"
											? `${word} !== 0`
											: `slow[${slow.push(readerOf(type)) - 1}](address + ${offset}, root)`
								};`
							);
						}
						const copy =
							/** @type {(to: Record<string, unknown>, words: Int32Array, address: number, slow: ReturnType<typeof readerOf>[], root: { live: boolean }) => void} */ (
								// eslint-disable-next-line no-new-func
								new Function(
									"to",
									"words",
									"address",
									"slow",
									"root",
									lines.join("\n")
								)
							);
						return (
							/** @type {Record<string, unknown>} */ from,
							/** @type {Record<string, unknown>} */ to
						) => {
							const { address, root } =
								/** @type {{ address: number, root: { live: boolean } }} */ (
									facades.get(from)
								);
							if (!root.live) throw new Error("the tree was released");
							copy(to, memoryWords(), address, slow, root);
						};
					}
				},
				release: {
					/**
					 * Frees the instance and what its fields own; only the facade a call returned owns them.
					 * @this {Record<string, unknown>}
					 * @returns {void}
					 */
					value() {
						const state =
							/** @type {{ address: number, root: { live: boolean }, owned: boolean }} */ (
								facades.get(this)
							);
						if (!state.owned || !state.root.live) {
							throw new Error(
								"only a live instance a call returned is released"
							);
						}
						/** @type {(address: number) => void} */ (raw[drop])(state.address);
						state.root.live = false;
					}
				}
			});
			prototypes.set(className, prototype);
		}
		/** @type {Record<string, unknown>} */
		const made = Object.create(prototype);
		facades.set(made, {
			address,
			root: root === null ? { live: true } : root,
			owned: root === null
		});
		return made;
	};
	const instance = new WebAssembly.Instance(
		new WebAssembly.Module(compiled.binary),
		{
			"ironclad.host": host,
			"ironclad.math": hostMathImports(),
			// Case mapping past ASCII, by the host's Unicode tables: a new string.
			"ironclad.text": {
				toLowerCase: (/** @type {number} */ text) =>
					copyIn(read(text).toLowerCase()),
				toUpperCase: (/** @type {number} */ text) =>
					copyIn(read(text).toUpperCase())
			}
		}
	);
	raw = instance.exports;
	/** @type {WebAssembly.Tag | undefined} */
	const tag = raw["ironclad.error"];
	/**
	 * Calls an export: an error it throws becomes JavaScript's, of the class
	 * its name gives, and its instance is released.
	 * @param {(...args: unknown[]) => unknown} fn an export
	 * @param {unknown[]} values its arguments
	 * @returns {unknown} what it returns
	 */
	const callRaising = (fn, values) => {
		try {
			return fn(...values);
		} catch (err) {
			if (
				tag === undefined ||
				!(err instanceof WebAssembly.Exception) ||
				!err.is(tag)
			) {
				throw err;
			}
			/** @type {number} */
			const thrown = err.getArg(tag, 0);
			const part = (/** @type {string} */ name) =>
				read(
					/** @type {(error: number) => number} */ (
						raw[`ironclad.error.${name}`]
					)(thrown)
				);
			const name = part("name");
			const message = part("message");
			/** @type {(error: number) => void} */ (raw["ironclad.error.release"])(
				thrown
			);
			const Made = ERROR_CLASSES.get(name) || Error;
			const error = new Made(message);
			error.name = name;
			throw error;
		}
	};
	// Kept for a program whose module state a call back from the host may replace.
	const enter = /** @type {((depth: number) => void) | undefined} */ (
		instance.exports["ironclad.enter"]
	);
	const flush = /** @type {(() => void) | undefined} */ (
		instance.exports["ironclad.flush"]
	);
	/** @type {Record<string, (...args: unknown[]) => unknown>} */
	const functions = {};
	for (const name of Object.keys(compiled.exports)) {
		const fn = /** @type {(...args: unknown[]) => unknown} */ (raw[name]);
		const { parameters, returns } = compiled.exports[name];
		const defaults = compiled.defaults[name];
		const hosted = parameters.map(
			(type) =>
				type !== null && compiled.hostTypes.includes(optionalBase(type) || type)
		);
		const texts = parameters.map(
			(type) => type === "string" || optionalBase(type) === "string"
		);
		const returnsClass = returns !== null && returns in compiled.classes;
		const returnsText =
			returns === "string" || optionalBase(returns) === "string";
		functions[name] = (...args) => {
			// The copies and handles are the caller's: the function only borrows them.
			/** @type {number[]} */
			const copies = [];
			/** @type {number[]} */
			const handles = [];
			const values = parameters.map((_type, i) => {
				let arg = args[i];
				if (arg === undefined && defaults[i] !== null) {
					arg = defaults[i] === "object" ? {} : defaults[i];
				}
				if (hosted[i]) {
					// None given, where the type has it, is the handle `0`.
					if (
						(arg === undefined || arg === null) &&
						String(parameters[i]).includes(` | ${arg}`)
					) {
						return 0;
					}
					const handle = hold(/** @type {Record<string, unknown>} */ (arg));
					handles.push(handle);
					return handle;
				}
				// A facade is lent back as the instance it reads.
				const lent =
					typeof arg === "object" && arg !== null
						? facades.get(/** @type {Record<string, unknown>} */ (arg))
						: undefined;
				if (lent !== undefined) {
					if (!lent.root.live) throw new Error("the tree was released");
					return lent.address;
				}
				if (!texts[i]) return arg;
				// `undefined` or `null` crosses as no string.
				if (arg === undefined || arg === null) return 0;
				const text = String(arg);
				const copy = copyIn(text);
				pinned.set(copy, text);
				copies.push(copy);
				return copy;
			});
			calls.depth++;
			if (enter !== undefined) enter(calls.depth);
			try {
				const result = callRaising(fn, values);
				// A returned instance moves to JavaScript: its facade owns it until released.
				if (returnsClass) {
					return facade(returns, /** @type {number} */ (result), null);
				}
				if (!returnsText) {
					return fromWasm(/** @type {string} */ (returns), result);
				}
				// No string is `undefined`, or `null`, as the return type writes.
				if (result === 0) {
					return returns === "string | null" ? null : undefined;
				}
				const text = read(/** @type {number} */ (result));
				release(/** @type {number} */ (result));
				return text;
			} finally {
				calls.depth--;
				if (enter !== undefined) enter(calls.depth);
				if (calls.depth === 0) {
					if (flush !== undefined) flush();
					if (lentArrays.size > 0) returnArrays();
					if (lentTexts.size > 0) {
						for (const copy of lentTexts.values()) release(copy);
						lentTexts.clear();
					}
					if (lentObjects.size > 0) {
						for (const handle of lentObjects.values()) objects.delete(handle);
						lentObjects.clear();
					}
				}
				for (const copy of copies) {
					pinned.delete(copy);
					release(copy);
				}
				for (const handle of handles) objects.delete(handle);
			}
		};
	}
	// The allocator's live count, in a program that allocates, for leak checks.
	const live = instance.exports["ironclad.liveBlocks"];
	if (typeof live === "function") {
		functions["ironclad.liveBlocks"] = /** @type {() => number} */ (live);
	}
	return functions;
};

/**
 * @returns {WebAssembly.ModuleImports} what a module imports from the host's `Math`
 */
const hostMathImports = () => {
	/** @type {WebAssembly.ModuleImports} */
	const imports = {};
	for (const name of HOST_MATH) {
		imports[name] = /** @type {(...values: number[]) => number} */ (
			Math[/** @type {keyof Math} */ (name)]
		);
	}
	// JavaScript's `%` of doubles, which no WebAssembly instruction computes.
	imports.remainder = (/** @type {number} */ a, /** @type {number} */ b) =>
		a % b;
	return imports;
};

module.exports = { instantiate };
