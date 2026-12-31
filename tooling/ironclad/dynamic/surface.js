/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What of a strict type a dynamic file sees, and the strict functions written
 * for it. A dynamic function reaches strict code as a closure of an adapter,
 * lent for the call as any other; a class is one with the same members for
 * dynamic files, each calling the strict one.
 */

const path = require("path");
const {
	listElement,
	optionalBase,
	unionLiteralOf,
	unwrapped
} = require("../type-text");
const { functionOf, keepsParameter } = require("../typecheck");

/** @import { ExposedMethod } from "../compile.js" */
/** @import { Facts, ParameterMode, Signature } from "../typecheck.js" */
/** @import { Unit } from "./lower.js" */

/**
 * What a strict file's function is to its callers.
 * @typedef {object} Declared
 * @property {string[]} parameters each parameter's name, `""` for a pattern
 * @property {(string | null)[]} defaults each one's default, as the source writes it
 * @property {boolean} isPlain whether each default is a literal and none is a rest parameter
 * @property {boolean} isArrow whether it is an arrow function
 */

/**
 * A strict file as its text says it.
 * @typedef {object} StrictFile
 * @property {Map<string, Declared>} functions its top-level functions
 * @property {Map<string, { start: number, members: Map<string, Declared | null> }>} classes its top-level classes, each with its methods, `get:name` for an accessor and `static:name` for a static member, whose value is `null`
 * @property {Map<string, string>} constants its top-level constants written with literals alone, as written
 * @property {Map<string, { request: string, name: string }>} imports what each name it requires is
 * @property {[string, string | null, number][]} exports each exported name, its local one and where
 * @property {Set<number>} replaced where the first name of each `module.exports = { … }` is, which gives up the object before it
 * @property {{ callee: string, start: number, closures: { place: number, name: string }[] }[]} calls each call by a name that passes closures by theirs
 * @property {{ request: string, start: number, names: [string, string][] | null, type: string | null }[]} requires each file it requires, the names it takes with the type it gives them
 */

/**
 * A type both sides know.
 * @typedef {object} Crossing
 * @property {string} type the strict type, without its `undefined` or `null`; `function` for one
 * @property {boolean} takesUndefined whether it may be `undefined`
 * @property {boolean} takesNull whether it may be `null`
 * @property {boolean=} isFalseAbsent whether `undefined` is `false` there
 * @property {ParameterMode=} mode how a class's instance is taken, `move` when left out
 * @property {boolean=} isInstance whether it is a class's
 * @property {boolean=} isTouched whether an instance is only written a value to, whoever uses it
 * @property {Shape=} shape what a function takes and returns
 * @property {ListPlan=} list what an array holds, which only a strict function a dynamic one calls takes or returns
 * @property {number=} number of a function, the crosser that calls it
 */

/**
 * An array, which each side has its own copy of: strict code reads a borrowed
 * one's items as the call starts and writes them back as it ends.
 * @typedef {object} ListPlan
 * @property {Crossing} element its items' type
 * @property {string} typed the class of a typed array, `""` for an array
 */

/**
 * @typedef {object} Shape
 * @property {Crossing[]} parameters what it takes
 * @property {Crossing} returns what it returns
 * @property {string[]} types what it takes and then returns, as the checker writes it
 */

/**
 * A function that crosses, either way.
 * @typedef {object} Crosser
 * @property {string} name its name in the compiled module: an export of a strict function, an import of a dynamic one
 * @property {Crossing[]} parameters its parameters
 * @property {Crossing} returns what it returns
 * @property {{ file: string, name: string }=} origin the file and function whose result it returns
 * @property {string=} receiver the exposed method whose receiver is its first parameter
 * @property {string=} adapter the function written for it, which the compiler may refuse
 * @property {boolean=} isCallback whether a dynamic function is its first argument, a place on the stack
 * @property {boolean=} isInvoker whether it calls a strict function value, its first two arguments
 * @property {number[]=} watched for one that leaves the call to a dynamic function where it cannot do as Node.js, the numbers of the built-ins it calls
 */

/**
 * A class dynamic files hold instances of.
 * @typedef {object} ClassPlan
 * @property {string} name its name
 * @property {number} kind its number
 * @property {number} place its file's place
 */

/**
 * @typedef {object} FieldPlan
 * @property {number} kind its class's number
 * @property {string} className that class
 * @property {string} name its name
 * @property {Crossing | null} crossing its type, `null` when it does not cross
 */

const NUMBER_TYPES = [
	"NonZeroI32",
	"f32",
	"f64",
	"i16",
	"i32",
	"i8",
	"isize",
	"u16",
	"u32",
	"u8",
	"usize"
];
const WIDE_TYPES = new Set(["i64", "u64"]);
/** @type {Map<string, string>} */
const WORDS = new Map([
	["bool", "a boolean"],
	["f32", "an f32"],
	["f64", "a number"],
	["string", "a string"],
	["function", "a function"],
	["i64", "an i64, a BigInt"],
	["u64", "a u64, a BigInt"],
	["u8", "a u8"],
	["u16", "a u16"],
	["u32", "a u32"],
	["usize", "a usize"],
	["NonZeroI32", "a NonZeroI32"]
]);
const PLAIN_TYPES = new Set([...NUMBER_TYPES, "bool", "string"]);
const CROSS =
	"numbers, strings, booleans, functions and instances of strict classes cross between strict and dynamic files, and arrays a strict function borrows or gives away";
// Each typed array that crosses: its items' type and its class in `buffers.js`.
/** @type {Map<string, [string, number]>} */
const TYPED_ARRAYS = new Map([
	["Int8Array", ["i8", 93]],
	["Uint8Array", ["u8", 94]],
	["Int16Array", ["i16", 96]],
	["Uint16Array", ["u16", 97]],
	["Int32Array", ["i32", 99]],
	["Uint32Array", ["u32", 100]]
]);
// What `STRICT_LIST` of `library/strict.js` is asked beside a typed array's class.
const IS_ARRAY = 0;
const IS_UNCHANGED = -1;
const IS_APART = -2;
/** @type {Crossing} */
const INTEGER = { type: "i32", takesUndefined: false, takesNull: false };
/** @type {Crossing} */
const NOTHING = { type: "void", takesUndefined: false, takesNull: false };
const DROP_METHOD = "Symbol$dispose$";
// How many functions that may be absent one function takes: each doubles its adapter.
const OPTIONAL_FUNCTIONS = 3;
// Past it an object has a shape of its own: see `objects.js`.
const FIELD_LIMIT = 200;

/**
 * What a parameter written `{T=}` takes: its type names no `undefined` for a
 * string, which is a pointer to nothing, nor for a boolean, which is `false`.
 * @param {Crossing} crossing its type
 * @returns {Crossing} it with `undefined`
 */
const leftOut = (crossing) => ({
	...crossing,
	takesUndefined: true,
	isFalseAbsent: crossing.type === "bool" && !crossing.takesUndefined
});

/**
 * @param {Crossing | null} crossing a type
 * @returns {boolean} whether it may be `undefined` and `null`, which are one value in strict code
 */
const isEitherAbsent = (crossing) =>
	crossing !== null && crossing.takesNull && crossing.takesUndefined;

/**
 * @param {Crossing} crossing a type
 * @returns {string} it as an error's message names it
 */
const wordsOf = ({ type, takesUndefined, takesNull }) =>
	`${WORDS.get(type) || `${/^[aei]|^[ou]/i.test(type) ? "an" : "a"} ${type}`}${
		takesUndefined ? " or undefined" : ""
	}${takesNull ? " or null" : ""}`;

/**
 * @param {string} does what a function does with a value of a type, `takes` or `returns`
 * @param {string | null} type the type
 * @param {string=} parameter the parameter that is of it
 * @returns {string} that, and why it is refused
 */
const notCrossing = (does, type, parameter = "") =>
	`${does} ${
		type === null ? "a type the checker cannot read" : `\`${type}\``
	}${parameter === "" ? "" : ` as \`${parameter}\``}, and only ${CROSS}`;

/**
 * @param {Crossing[]} parameters what a function takes
 * @param {Crossing} returns what it returns
 * @returns {Crossing} its type, for what a dynamic file has of an array
 */
const functionCrossing = (parameters, returns) => ({
	type: "function",
	takesUndefined: false,
	takesNull: false,
	shape: { parameters, returns, types: [] }
});

/**
 * @param {Crossing} crossing a parameter's type
 * @returns {boolean} whether it is an array the call may write
 */
const isWritten = ({ list, mode }) =>
	list !== undefined && mode === "borrowMut";

/**
 * What a strict function of a dynamic file's arrays is given of them: what
 * reads an item, how many there are, then for one it may write what writes an
 * item and what sets the length; last what takes each item it returns.
 * @param {Crossing[]} parameters what it takes
 * @param {Crossing} returns what it returns
 * @returns {{ parameters: Crossing[], returns: Crossing }} what its adapter takes and returns
 */
const flatten = (parameters, returns) => {
	const flat = parameters.flatMap((crossing) => {
		const { list } = crossing;
		if (list === undefined) return crossing;
		const { element } = list;
		return [
			functionCrossing([INTEGER], element),
			INTEGER,
			...(isWritten(crossing)
				? [
						functionCrossing(
							[INTEGER, { ...element, mode: "borrow" }],
							NOTHING
						),
						functionCrossing([INTEGER], NOTHING)
					]
				: [])
		];
	});
	return returns.list === undefined
		? { parameters: flat, returns }
		: {
				parameters: [
					...flat,
					functionCrossing([{ ...returns.list.element, mode: "move" }], NOTHING)
				],
				returns: NOTHING
			};
};

/**
 * Finds which strict files may call a dynamic one: those that require one, and
 * each that names such a file or is named by it, as a method called there may
 * be another file's.
 * @param {Unit[]} units a program's files
 * @returns {Set<number>} their places
 */
const callingFiles = (units) => {
	/** @type {Set<number>[]} */
	const near = units.map(() => new Set());
	/** @type {Set<number>} */
	const found = new Set();
	for (const [place, { isStrict, code, file, requires }] of units.entries()) {
		if (!isStrict) continue;
		for (const at of requires === undefined ? [] : requires.values()) {
			if (!units[at].isStrict) found.add(place);
		}
		// Types are imported too.
		for (const [, , request] of code.matchAll(/(["'])(\.\.?\/[^"'\n]*)\1/g)) {
			const named = path.resolve(path.dirname(file), request);
			const at = units.findIndex(
				(unit) =>
					unit.isStrict &&
					[named, `${named}.js`, path.join(named, "index.js")].includes(
						unit.file
					)
			);
			if (at === -1) continue;
			near[place].add(at);
			near[at].add(place);
		}
	}
	// Grows as it is read.
	for (const place of found) for (const other of near[place]) found.add(other);
	return found;
};

/**
 * What crosses between the files of a program.
 */
class Surface {
	/**
	 * @param {Unit[]} units its files
	 * @param {Map<string, StrictFile>} strict what the text of each strict one says, by path
	 */
	constructor(units, strict) {
		/** @type {Unit[]} */
		this.units = units;
		/** @type {Map<string, StrictFile>} */
		this.strict = strict;
		// Each strict class, by its name, with its file's place.
		/** @type {Map<string, number>} */
		this.declared = new Map();
		for (const [place, { file }] of units.entries()) {
			const read = strict.get(file);
			if (read === undefined) continue;
			for (const name of read.classes.keys()) this.declared.set(name, place);
		}
		/** @type {Map<string, ClassPlan>} */
		this.classes = new Map();
		/** @type {FieldPlan[]} */
		this.fields = [];
		/** @type {ExposedMethod[]} */
		this.methods = [];
		/** @type {Crosser[]} */
		this.exported = [];
		/** @type {Crosser[]} */
		this.imported = [];
		// The places of the strict files whose functions may call a dynamic one.
		/** @type {Set<number>} */
		this.calling = callingFiles(units);
		// What is added to each strict file, by its place.
		/** @type {string[][]} */
		this.added = units.map(() => []);
		// The functions of dynamic files strict closures call, declared.
		/** @type {string[]} */
		this.callbacks = [];
		// The functions that call a strict function value, by its type.
		/** @type {string[]} */
		this.invokers = [];
		/** @type {Map<string, number>} */
		this.invokerOf = new Map();
		// What the dynamic side is told of those before any file runs.
		/** @type {string[]} */
		this.steps = [];
	}

	/**
	 * @param {string | null} type a type of the checker
	 * @returns {Crossing | null} it as both sides know it, `null` when it does not cross
	 */
	crossingOf(type) {
		if (type === null || unionLiteralOf(type) !== null) return null;
		const base = functionOf(type) === null ? optionalBase(type) : null;
		const plain = base === null ? type : base;
		const optional = {
			takesUndefined: base !== null && /\| undefined$/.test(type),
			takesNull: base !== null && /\| null(?: \| undefined)?$/.test(type)
		};
		if (PLAIN_TYPES.has(plain)) return { type: plain, ...optional };
		if (WIDE_TYPES.has(plain) || plain === "void") {
			return base === null ? { type: plain, ...optional } : null;
		}
		const fn = functionOf(plain);
		if (fn !== null) {
			const types = [...fn.parameters, fn.returns];
			const crossings = types.map((each) => this.crossingOf(each));
			// Strict code returns no function.
			const returns = crossings.pop();
			if (
				!returns ||
				returns.shape !== undefined ||
				crossings.includes(null) ||
				// Strict code tells the two apart no more, so neither would dynamic code.
				[...crossings, returns].some(isEitherAbsent)
			) {
				return null;
			}
			const parameters = /** @type {Crossing[]} */ (crossings);
			for (const parameter of parameters) parameter.mode = "borrow";
			return {
				type: "function",
				...optional,
				shape: { parameters, returns, types }
			};
		}
		if (!this.planClass(plain)) return null;
		return { type: plain, ...optional, isInstance: true };
	}

	/**
	 * @param {string} name a type
	 * @returns {boolean} whether it is a class of a strict file, which dynamic files see from here on
	 */
	planClass(name) {
		if (this.classes.has(name)) return true;
		const place = this.declared.get(name);
		if (place === undefined) return false;
		this.classes.set(name, { name, kind: this.classes.size, place });
		return true;
	}

	/**
	 * @param {string | null} type a type of the checker
	 * @returns {Crossing | null} it as an array both sides know, `null` for any other
	 */
	listOf(type) {
		const typed = type === null ? undefined : TYPED_ARRAYS.get(type);
		const element = this.crossingOf(
			typed === undefined ? listElement(type) : typed[0]
		);
		if (
			element === null ||
			element.shape !== undefined ||
			isEitherAbsent(element)
		) {
			return null;
		}
		return {
			type: "array",
			takesUndefined: false,
			takesNull: false,
			list: {
				element,
				typed: typed === undefined ? "" : /** @type {string} */ (type)
			}
		};
	}

	/**
	 * @param {(string | null)[]} types a function's parameters' types
	 * @param {ParameterMode[]} modes how it takes each
	 * @param {string[]} names their names
	 * @param {boolean} calls whether dynamic code may run while it does
	 * @returns {string} why an array among them does not cross, `""` when none keeps it from that
	 */
	refusedList(types, modes, names, calls) {
		for (const [i, type] of types.entries()) {
			const crossing = this.listOf(type);
			if (crossing === null) continue;
			const { element } = /** @type {ListPlan} */ (crossing.list);
			const taken = `takes \`${type}\` as \`${names[i]}\``;
			if (modes[i] === "move" || modes[i] === "moveMut") {
				return `${taken} for its own, a copy: what one side then changes, the other does not see; type it \`Borrowed<T>\``;
			}
			if (element.isInstance) {
				return `${taken}, and an array of instances goes only from strict code that gives it away to dynamic code`;
			}
			if (modes[i] === "borrowMut" && calls) {
				return `${taken} to write it, a copy until it returns: a dynamic function it may call meanwhile would not see what it wrote`;
			}
		}
		return "";
	}

	/**
	 * @param {Signature} signature a function's signature
	 * @param {Declared} declared what it is to its callers
	 * @param {number} place its file's place
	 * @returns {{ parameters: Crossing[], returns: Crossing } | string} it as both sides know it, or why it does not cross
	 */
	shapeOf(signature, { parameters: names, defaults, isPlain }, place) {
		const { parameters, returns, required, modes, rest } = signature;
		const held = parameters.findIndex((_, i) => keepsParameter(signature, i));
		if (held !== -1) {
			return `keeps \`${names[held]}\`, a function dynamic code only lends for the call`;
		}
		const borrowed =
			signature.returns === "void" && signature.outlives !== undefined
				? signature.outlives.findIndex((lifetime) => lifetime !== null)
				: -1;
		if (borrowed !== -1) {
			return `may keep \`${names[borrowed]}\`, which dynamic code only lends for the call`;
		}
		const calls =
			this.calling.has(place) ||
			parameters.some((type) => functionOf(unwrapped(type)) !== null);
		const why = this.refusedList(parameters, modes, names, calls);
		if (why !== "") return why;
		const crossings = parameters.map((type, i) => {
			const crossing =
				this.crossingOf(type) || (i < required ? this.listOf(type) : null);
			if (crossing === null) return null;
			crossing.mode = modes[i];
			return i >= required && defaults[i] === null
				? leftOut(crossing)
				: crossing;
		});
		const result =
			this.crossingOf(returns) ||
			(TYPED_ARRAYS.has(String(returns)) ? null : this.listOf(returns));
		const wrong = crossings.indexOf(null);
		if (wrong !== -1) {
			return notCrossing("takes", parameters[wrong], names[wrong]);
		}
		if (
			result === null ||
			result.shape !== undefined ||
			isEitherAbsent(result)
		) {
			return notCrossing("returns", returns);
		}
		if (!isPlain || rest) {
			return "does not enter a dynamic file: it has a rest parameter, or a default that is no literal";
		}
		if (
			crossings.filter(
				(crossing) =>
					crossing !== null &&
					crossing.shape !== undefined &&
					(crossing.takesUndefined || crossing.takesNull)
			).length > OPTIONAL_FUNCTIONS
		) {
			return `takes more than ${OPTIONAL_FUNCTIONS} functions that may be absent`;
		}
		return {
			parameters: /** @type {Crossing[]} */ (crossings),
			returns: result
		};
	}

	/**
	 * @param {Crossing} crossing a type
	 * @returns {string} it as a strict file's JSDoc writes it
	 */
	textOf(crossing) {
		const { type, shape, mode, isInstance, takesNull } = crossing;
		let text = type === "bool" ? "boolean" : type;
		if (shape !== undefined) {
			text = `((${shape.parameters
				.map((parameter, i) => `a${i}: ${this.textOf(parameter)}`)
				.join(", ")}) => ${this.textOf(shape.returns)})`;
		}
		if (takesNull) text += " | null";
		if (crossing.takesUndefined && crossing.isFalseAbsent !== true) {
			text += " | undefined";
		}
		if (!isInstance) return text;
		return mode === "borrow"
			? `Borrowed<${text}>`
			: mode === "borrowMut"
				? `MutablyBorrowed<${text}>`
				: text;
	}

	/**
	 * Writes a strict function calling another, where each function it is given
	 * is a place on the stack, `0` for none, that a closure calls.
	 * @param {string} name its name
	 * @param {string} callee what it calls
	 * @param {Crossing[]} parameters what that takes
	 * @param {Crossing} returns what that returns
	 * @param {{ first?: string, names?: string[], owner?: string }=} options its first parameter, declared, and the names dynamic code is told, its own too
	 * @returns {string} its code
	 */
	writeAdapter(
		name,
		callee,
		parameters,
		returns,
		{ first = "", names = [], owner = "" } = {}
	) {
		const lines = [...(first === "" ? [] : [first])];
		const taken = first === "" ? [] : ["self"];
		/** @type {number[]} */
		const optional = [];
		/** @type {string[]} */
		const before = [];
		/** @type {string[]} */
		const after = [];
		const passed = parameters.map((crossing, i) => {
			const { shape, list } = crossing;
			if (list !== undefined) {
				const callback = (
					/** @type {Crossing} */ { shape: own },
					/** @type {string} */ part
				) => {
					taken.push(`a${i}${part}`);
					lines.push(`@param {i32} a${i}${part} a place`);
					return `strict$call${this.addCallback(/** @type {Shape} */ (own), names[i], owner)}(a${i}${part}, `;
				};
				const [reads, , writes, cuts] = flatten([crossing], NOTHING).parameters;
				const read = `${callback(reads, "r")}i)`;
				const type = list.typed || `(${this.textOf(list.element)})[]`;
				taken.push(`a${i}n`);
				lines.push(`@param {i32} a${i}n how many items it has`);
				before.push(
					`/** @type {Mutable<${type}>} */\nconst c${i} = ${
						list.typed === "" ? "[]" : `new ${type}(a${i}n)`
					};`,
					`for (let i = 0; i < a${i}n; i++) ${
						list.typed === "" ? `c${i}.push(${read})` : `c${i}[i] = ${read}`
					};`
				);
				if (isWritten(crossing)) {
					after.push(
						`${callback(cuts, "c")}c${i}.length);`,
						`for (let i = 0; i < c${i}.length; i++) ${callback(writes, "w")}i, c${i}[i]);`
					);
					// Taken in the order `flatten` lists them.
					taken.push(...taken.splice(-2).reverse());
					lines.push(...lines.splice(-2).reverse());
				}
				return `c${i}`;
			}
			taken.push(`a${i}`);
			lines.push(
				`@param {${shape === undefined ? this.textOf(crossing) : "i32"}} a${i} an argument`
			);
			if (shape === undefined) return `a${i}`;
			if (crossing.takesUndefined || crossing.takesNull) optional.push(i);
			const number = this.addCallback(shape, names[i] || "a function");
			crossing.number = number;
			const inner = shape.parameters.map((_parameter, at) => `b${at}`);
			return `(${inner.join(", ")}) => strict$call${number}(${[`a${i}`, ...inner].join(", ")})`;
		});
		let end = "";
		let put = "";
		if (returns.list !== undefined) {
			const { shape } = flatten([], returns).parameters[0];
			const number = this.addCallback(
				/** @type {Shape} */ (shape),
				"an item",
				owner
			);
			taken.push("put");
			lines.push("@param {i32} put a place");
			const type = `(${this.textOf(returns.list.element)})[]`;
			// Given a parameter that owns it, what is only lent is refused.
			put = `${name}$give`;
			end = `/**\n * @param {Mutable<${type}>} list an array\n * @param {i32} put a place\n * @returns {void}\n */\nfunction ${put}(list, put) {\nfor (let i = list.length - 1; i >= 0; i--) strict$call${number}(put, list.pop());\n}\n`;
		}
		const run = (/** @type {number[]} */ left) => {
			const call = `${callee}(${passed
				.map((text, i) =>
					left.includes(i)
						? parameters[i].takesNull
							? "null"
							: "undefined"
						: text
				)
				.join(", ")})`;
			const given =
				put !== ""
					? `${put}(${call}, put);`
					: returns.type === "void"
						? `${call};`
						: after.length === 0
							? `return ${call};`
							: `const given = ${call};`;
			return [
				given,
				...after,
				...(given.startsWith("const") ? ["return given;"] : [])
			].join("\n");
		};
		/**
		 * @param {number} at which of the optional functions is asked for next
		 * @param {number[]} left those that are absent
		 * @returns {string} the calls, each function that may be absent tested first
		 */
		const branch = (at, left) =>
			at === optional.length
				? run(left)
				: `if (a${optional[at]} === 0) {\n${branch(at + 1, [...left, optional[at]])}\n} else {\n${branch(at + 1, left)}\n}`;
		const result = put === "" ? this.textOf(returns) : "void";
		return `${end}/**\n${lines.map((line) => ` * ${line}\n`).join("")} * @returns {${result}} what it returns\n */\nfunction ${name}(${taken.join(", ")}) {\n${[
			...before,
			branch(0, [])
		].join("\n")}\n}`;
	}

	/**
	 * Declares what a strict closure calls a dynamic function by.
	 * @param {Shape} shape what it takes and returns
	 * @param {string} name what an error calls it
	 * @param {string=} owner the function it reads the items of an array for
	 * @returns {number} its number
	 */
	addCallback({ parameters, returns }, name, owner) {
		const number = this.imported.length;
		/** @type {Crosser} */
		const crosser = {
			name: `strict$call${number}`,
			parameters: [],
			returns,
			isCallback: true
		};
		this.imported.push(crosser);
		crosser.parameters = parameters.map((parameter) =>
			this.withInvoker(parameter)
		);
		this.callbacks.push(
			`/**\n * @param {i32} place where it is\n${parameters
				.map(
					(parameter, i) =>
						` * @param {${this.textOf(parameter)}} a${i} an argument\n`
				)
				.join(
					""
				)} * @returns {${this.textOf(returns)}} what it returns\n */\nfunction strict$call${number}(${[
				"place",
				...parameters.map((_parameter, i) => `a${i}`)
			].join(", ")}) {\n\tthrow new Error("");\n}`
		);
		this.steps.push(
			`runtime.STRICT_IMPORT()(${number}, ${JSON.stringify(name)}, ${JSON.stringify(wordsOf(returns))}, undefined, ${JSON.stringify(owner)});`
		);
		return number;
	}

	/**
	 * @param {Crossing} crossing what strict code passes a dynamic function
	 * @returns {Crossing} it, a function with what a dynamic file calls it by
	 */
	withInvoker(crossing) {
		const { shape } = crossing;
		if (shape === undefined) return crossing;
		const key = this.textOf({
			...crossing,
			takesNull: false,
			takesUndefined: false
		});
		let number = this.invokerOf.get(key);
		if (number === undefined) {
			number = this.exported.length;
			this.invokerOf.set(key, number);
			const { parameters, returns } = shape;
			/** @type {Crosser} */
			const crosser = {
				name: `strict$${number}`,
				parameters,
				returns,
				isInvoker: true
			};
			this.exported.push(crosser);
			this.invokers.push(
				this.writeAdapter(`strict$${number}`, "self", parameters, returns, {
					first: `@param {${key}} self a function`
				})
			);
			const list = parameters.map((_parameter, i) => `a${i}`);
			this.steps.push(
				`runtime.STRICT_INVOKER()(${number}, (index, frame, state) => (${list.join(
					", "
				)}) => { if (!state.isLent) runtime.STRICT_REFUSE()("a function strict code lent for a call is called after it"); return runtime.strict${number}(${[
					"index",
					"frame",
					...list
				].join(", ")}); });`,
				this.register(number, "a function of strict code", list, parameters)
			);
		}
		return { ...crossing, number };
	}

	/**
	 * @param {number} number a strict function's number
	 * @param {string} name its name
	 * @param {string[]} names its parameters' names
	 * @param {Crossing[]} parameters their types
	 * @param {string=} value the variable that holds what dynamic code calls
	 * @returns {string} what tells the dynamic side of it
	 */
	register(number, name, names, parameters, value = "undefined") {
		return `runtime.STRICT_REGISTER()(${number}, ${JSON.stringify(
			name
		)}, ${JSON.stringify(names)}, ${JSON.stringify(
			parameters.map(wordsOf)
		)}, ${value});`;
	}

	/**
	 * Adds a strict function of a file to those dynamic files call.
	 * @param {number} place the file's place
	 * @param {string} local its name there
	 * @param {{ parameters: Crossing[], returns: Crossing }} shape what it takes and returns
	 * @param {string[]} names its parameters' names
	 * @returns {number} its number
	 */
	addFunction(place, local, { parameters, returns }, names) {
		const number = this.exported.length;
		const name = `strict$${number}`;
		const { file } = this.units[place];
		const adapts = isAdapted(parameters, returns);
		/** @type {Crosser} */
		const crosser = {
			name,
			...flatten(parameters, returns),
			origin: { file, name: local },
			...(adapts && { adapter: name })
		};
		this.exported.push(crosser);
		if (adapts) {
			this.addTo(
				place,
				name,
				this.writeAdapter(name, local, parameters, returns, {
					names,
					owner: local
				})
			);
		}
		return number;
	}

	/**
	 * @param {number} place the place of a strict function's file
	 * @param {number} number its number
	 * @param {string} owner its name
	 * @param {string[]} values what is passed, each a variable or, for no array, an expression
	 * @param {string[]} names its parameters' names
	 * @param {{ parameters: Crossing[], returns: Crossing, first?: string[] }} shape what it takes and returns, and what comes first
	 * @returns {string} the statements that call it for a dynamic file
	 */
	callOf(
		place,
		number,
		owner,
		values,
		names,
		{ parameters, returns, first = [] }
	) {
		const calls =
			this.calling.has(place) ||
			parameters.some(({ shape }) => shape !== undefined);
		/** @type {string[]} */
		const before = [];
		/** @type {string[]} */
		const after = [];
		const ask = (
			/** @type {number} */ i,
			/** @type {number} */ what,
			/** @type {string} */ other
		) =>
			`runtime.STRICT_LIST()(${values[i]}, ${JSON.stringify(owner)}, ${JSON.stringify(names[i])}, ${what}, ${other});`;
		const passed = parameters.flatMap((crossing, i) => {
			const { list } = crossing;
			const value = values[i];
			if (list === undefined) return value;
			const typed = TYPED_ARRAYS.get(list.typed);
			before.push(
				ask(
					i,
					typed === undefined ? IS_ARRAY : typed[1],
					JSON.stringify(list.typed)
				)
			);
			for (const [at, other] of parameters.entries()) {
				if (at >= i || other.list === undefined) continue;
				if (isWritten(crossing) || isWritten(other)) {
					before.push(ask(i, IS_APART, values[at]));
				}
			}
			if (calls) {
				before.push(`const s${i} = [];`);
				after.push(ask(i, IS_UNCHANGED, `s${i}`));
			}
			// An integer has no `-0`: whether the call wrote a `0` there cannot be told.
			const guard =
				isWritten(crossing) &&
				!/^(?:f64|f32|string|bool)$/.test(list.element.type)
					? `if (item === 0 && 1 / item < 0) runtime.STRICT_REFUSE()(${JSON.stringify(
							`${owner} takes integers it may write in \`${names[i]}\`, not -0`
						)}); `
					: "";
			return [
				calls || guard !== ""
					? `(at) => { const item = ${value}[at]; ${guard}${calls ? `runtime.push(s${i}, item); ` : ""}return item; }`
					: `(at) => ${value}[at]`,
				`${value}.length`,
				...(isWritten(crossing)
					? [
							`(at, item) => { if (!runtime.sameValue(${value}[at], item)) ${value}[at] = item; }`,
							list.typed === ""
								? `(length) => { if (${value}.length !== length) ${value}.length = length; }`
								: "() => {}"
						]
					: [])
			];
		});
		const isList = returns.list !== undefined;
		if (isList) {
			before.push("const items = [];");
			passed.push("(item) => { runtime.push(items, item); }");
		}
		const call = `runtime.strict${number}(${[...first, ...passed].join(", ")});`;
		if (before.length === 0) return `return ${call}`;
		return [
			...before,
			`const given = ${call}`,
			...after,
			isList
				? "const list = []; for (let i = items.length - 1; i >= 0; i--) runtime.push(list, items[i]); return list;"
				: "return given;"
		].join(" ");
	}

	/**
	 * @param {number} place a strict file's place
	 * @param {string} name a function's name
	 * @param {string} code it
	 * @returns {void}
	 */
	addTo(place, name, code) {
		this.added[place].push(code, `module.exports.${name} = ${name};`);
	}

	/**
	 * @param {string} name a class of a strict file
	 * @param {Facts} facts what the checker knows of that file
	 * @returns {string} why dynamic files hold no instance of it, `""` when they can
	 */
	refusedClass(name, facts) {
		const base = ancestorsOf(name, facts).find(
			(each) => !this.declared.has(each)
		);
		if (base !== undefined) {
			return `it extends \`${base}\`, which no strict file of the program declares`;
		}
		const fields = facts.classes.get(name);
		if (fields === undefined) return "the checker cannot read it";
		const odd = [...fields.keys()].find((field) => /^[$\d]/.test(field));
		if (odd !== undefined) return `\`${odd}\` is no plain field`;
		return fields.size > FIELD_LIMIT
			? `it has more than ${FIELD_LIMIT} fields`
			: "";
	}

	/**
	 * Writes each class dynamic files see, once all that names one is known.
	 * @param {(unit: Unit) => Facts} factsOf checks a strict file
	 * @param {(unit: Unit, start: number, message: string) => void} refuse told what cannot cross
	 * @returns {string[]} the classes for the dynamic side, each after the one it extends
	 */
	writeClasses(factsOf, refuse) {
		/** @type {Map<string, string>} */
		const written = new Map();
		const strict = this.units.filter(({ isStrict }) => isStrict);
		/** @type {Map<string, string>} */
		const parents = new Map();
		if (this.classes.size > 0) {
			for (const unit of strict) {
				for (const [name, parent] of factsOf(unit).parents) {
					parents.set(name, parent);
				}
			}
		}
		// Grows as members name others: a map is read in the order it was filled.
		for (const plan of this.classes.values()) {
			const unit = this.units[plan.place];
			const file = /** @type {StrictFile} */ (this.strict.get(unit.file));
			const { start } = /** @type {{ start: number }} */ (
				file.classes.get(plan.name)
			);
			const facts = factsOf(unit);
			const parent = parents.get(plan.name);
			const why = this.refusedClass(plan.name, facts);
			if (why !== "") {
				refuse(
					unit,
					start,
					`\`${plan.name}\` does not enter a dynamic file: ${why}`
				);
				continue;
			}
			if (parent !== undefined) this.planClass(parent);
			for (const [name, base] of parents) {
				if (base === plan.name) this.planClass(name);
			}
			const fields = /** @type {Map<string, string | null>} */ (
				facts.classes.get(plan.name)
			);
			written.set(plan.name, this.writeClass(plan, parent, fields, facts));
		}
		/** @type {Set<string>} */
		const ordered = new Set();
		const add = (/** @type {string} */ name) => {
			const parent = parents.get(name);
			if (parent !== undefined) add(parent);
			ordered.add(name);
		};
		for (const name of written.keys()) add(name);
		return [...ordered].flatMap((name) => written.get(name) || []);
	}

	/**
	 * @param {ClassPlan} plan a class
	 * @param {string | undefined} parent the class it extends
	 * @param {Map<string, string | null>} fields its fields and their types
	 * @param {Facts} facts what the checker knows of its file
	 * @returns {string} the class dynamic files see
	 */
	writeClass({ name: className, kind, place }, parent, fields, facts) {
		const file = /** @type {StrictFile} */ (
			this.strict.get(this.units[place].file)
		);
		const { members } =
			/** @type {{ members: Map<string, Declared | null> }} */ (
				file.classes.get(className)
			);
		/** @type {string[]} */
		const body = [];
		/** @type {string[]} */
		const after = [];
		const refusing = (/** @type {string} */ message) =>
			`return runtime.STRICT_REFUSE()(${JSON.stringify(message)});`;

		/**
		 * @param {string} method a method, `get:name` for an accessor
		 * @param {Declared} declared what it is to its callers
		 * @param {string} shown its name for messages
		 * @returns {{ call: (values: string[]) => string }} the call of it, or what throws
		 */
		const cross = (method, declared, shown) => {
			const isMade = method === "constructor";
			// A class without a constructor is made as the one it extends is.
			let signature = facts.signatures.get(`${className}.${method}`);
			if (isMade) {
				for (const base of ancestorsOf(className, facts)) {
					if (signature !== undefined) break;
					signature = facts.signatures.get(`${base}.${method}`);
				}
			}
			if (signature === undefined) {
				if (!isMade) {
					return {
						call: () =>
							refusing(
								`\`${shown}\` does not enter a dynamic file: it has no type`
							)
					};
				}
				signature = {
					parameters: [],
					returns: "void",
					modes: [],
					mutatesThis: true,
					drops: false,
					required: 0
				};
			}
			const shape = this.shapeOf(signature, declared, place);
			if (typeof shape === "string") {
				return { call: () => refusing(`\`${shown}\` ${shape}`) };
			}
			const number = this.exported.length;
			const { parameters } = shape;
			const own = `strict$${number}`;
			/** @type {Crossing} */
			const self = {
				type: className,
				takesUndefined: false,
				takesNull: false,
				isInstance: true,
				mode: "borrow"
			};
			const returns = isMade ? { ...self, mode: undefined } : shape.returns;
			const adapts = isMade || isAdapted(parameters, returns);
			const flat = flatten(parameters, returns);
			/** @type {Crosser} */
			const crosser = {
				name: own,
				...flat,
				parameters: isMade ? flat.parameters : [self, ...flat.parameters],
				...(adapts && { adapter: own }),
				...(!isMade && { receiver: own })
			};
			this.exported.push(crosser);
			if (!isMade) {
				const exposed = adapts ? `strict$method${number}` : own;
				crosser.receiver = exposed;
				this.methods.push({ name: exposed, className, method });
			}
			if (adapts) {
				this.addTo(
					place,
					own,
					this.writeAdapter(
						own,
						isMade ? `new ${className}` : `self.${method}`,
						parameters,
						returns,
						{
							first: isMade
								? ""
								: `@param {MutablyBorrowed<${className}>} self an instance`,
							names: declared.parameters,
							owner: shown
						}
					)
				);
			}
			after.push(
				this.register(
					number,
					shown,
					[
						...(isMade ? [] : ["this"]),
						...flatNames(parameters, declared.parameters)
					],
					crosser.parameters
				)
			);
			return {
				call: (values) =>
					this.callOf(place, number, shown, values, declared.parameters, {
						parameters,
						returns,
						first: isMade ? [] : ["this"]
					})
			};
		};

		const guard = `if (new.target !== ${className}) runtime.STRICT_REFUSE()("a dynamic class cannot extend \`${className}\`, a class of a strict file");`;
		const own = members.get("constructor");
		if (own) {
			const { written, names } = parametersOf(own);
			body.push(
				`constructor(${written}) { ${guard} ${cross("constructor", own, className).call(names)} }`
			);
		} else {
			const found = this.constructorOf(className, facts);
			const names = found.defaults.map((value, i) =>
				value === null
					? `arguments[${i}]`
					: `arguments[${i}] === undefined ? ${value} : arguments[${i}]`
			);
			body.push(
				`constructor() { ${guard} ${cross("constructor", found, className).call(names)} }`
			);
		}
		for (const [method, declared] of members) {
			if (method === "constructor") continue;
			const [, access = "", plain] = /** @type {RegExpExecArray} */ (
				/^(?:(get|set|static):)?([^]*)$/.exec(method)
			);
			const written = plain === DROP_METHOD ? "[Symbol.dispose]" : plain;
			const shown = `${className}.${written}`;
			if (declared === null || access === "static") {
				body.push(
					`static get ${written}() { ${refusing(`\`${shown}\` does not enter a dynamic file: it is static`)} }`
				);
				continue;
			}
			const parameters = parametersOf(declared);
			body.push(
				`${access === "" ? "" : `${access} `}${written}(${parameters.written}) { ${cross(
					method,
					declared,
					plain === DROP_METHOD ? shown : plain
				).call(parameters.names)} }`
			);
		}

		const base = parent === undefined ? undefined : this.classes.get(parent);
		const fieldSteps = [...fields].map(([field, type]) => {
			const number = this.fields.length;
			const isRaw = [className, ...ancestorsOf(className, facts)].some((each) =>
				facts.rawFields.has(`${each}.${field}`)
			);
			const found = isRaw ? null : this.crossingOf(type);
			const crossing =
				found === null || found.shape !== undefined || isEitherAbsent(found)
					? null
					: found;
			this.fields.push({ kind, className, name: field, crossing });
			const shown = `\`${field}\` of \`${className}\``;
			if (crossing === null) {
				return `runtime.STRICT_FIELD()(${number}, ${kind}, ${JSON.stringify(
					field
				)}, undefined, ${JSON.stringify(
					`${shown} does not enter a dynamic file: it is ${
						type === null ? "of a type the checker cannot read" : `\`${type}\``
					}, and only ${CROSS}`
				)});`;
			}
			const writer = this.exported.length;
			const own = `strict$${writer}`;
			/** @type {Crossing} */
			const self = {
				type: className,
				takesUndefined: false,
				takesNull: false,
				isInstance: true,
				mode: "borrowMut",
				isTouched: crossing.isInstance !== true
			};
			this.exported.push({
				name: own,
				parameters: [self, crossing],
				returns: { type: "void", takesUndefined: false, takesNull: false },
				adapter: own
			});
			this.addTo(
				place,
				own,
				`/**\n * @param {MutablyBorrowed<${className}>} self an instance\n * @param {${this.textOf(
					crossing
				)}} value what it becomes\n * @returns {void}\n */\nfunction ${own}(self, value) {\nself.${field} = value;\n}`
			);
			return `runtime.STRICT_FIELD()(${number}, ${kind}, ${JSON.stringify(
				field
			)}, (self, value) => runtime.strict${writer}(self, value), ${JSON.stringify(
				`${shown} is in use by strict code`
			)});\n${this.register(
				writer,
				`${className}.${field}`,
				["this", "value"],
				[self, crossing]
			)}`;
		});
		return `class ${className}${
			base === undefined
				? ""
				: ` extends runtime.STRICT_TEMPLATES()[${base.kind}].constructor`
		} {\n${body.join("\n")}\n}\nruntime.STRICT_CLASS()(${kind}, ${className});\n${[
			...fieldSteps,
			...after
		].join("\n")}`;
	}

	/**
	 * @param {string} className a class without a constructor
	 * @param {Facts} facts what the checker knows of its file
	 * @returns {Declared} the constructor it inherits, taking nothing when there is none
	 */
	constructorOf(className, facts) {
		for (const name of ancestorsOf(className, facts)) {
			const place = this.declared.get(name);
			const file =
				place === undefined
					? undefined
					: this.strict.get(this.units[place].file);
			const found = file && file.classes.get(name);
			const own = found && found.members.get("constructor");
			if (own) return own;
		}
		return { parameters: [], defaults: [], isPlain: true, isArrow: false };
	}

	/**
	 * @param {number} place a file's place
	 * @param {string} callbacksFile the file of the functions closures call, `""` for none
	 * @returns {string} what is added to it
	 */
	overlayOf(place, callbacksFile) {
		const { file } = this.units[place];
		const code = this.added[place].join("\n");
		const names = [...this.classes.values()].filter(
			(plan) => plan.place === place
		);
		return `${this.requiresOf(file, code, callbacksFile, false)}\n${code}\n${names
			.map(({ name }) => `module.exports.strict$${name} = ${name};`)
			.join("\n")}\n`;
	}

	/**
	 * @param {string} file the file code goes to
	 * @param {string} code strict code written here
	 * @param {string} callbacksFile the file of the functions closures call, `""` for none
	 * @param {boolean} isApart whether the file is one written here, which declares no class
	 * @returns {string} the `require`s it needs
	 */
	requiresOf(file, code, callbacksFile, isApart) {
		const calls = new Set(code.match(/\bstrict\$call\d+\b/g));
		const lines = [];
		if (calls.size > 0 && callbacksFile !== "") {
			lines.push(
				`const { ${[...calls].join(", ")} } = require("${requestFor(file, callbacksFile)}");`
			);
		}
		if (isApart) {
			for (const { name, place } of this.classes.values()) {
				if (!new RegExp(`\\b${name}\\b`).test(code)) continue;
				lines.push(
					`const { strict$${name}: ${name} } = require("${requestFor(file, this.units[place].file)}");`
				);
			}
		}
		return lines.join("\n");
	}
}

/**
 * @param {Crossing[]} parameters what a function takes
 * @param {Crossing} returns what it returns
 * @returns {boolean} whether dynamic code reaches it through a function written for it
 */
const isAdapted = (parameters, returns) =>
	returns.list !== undefined ||
	parameters.some(
		({ shape, list }) => shape !== undefined || list !== undefined
	);

/**
 * @param {Crossing[]} parameters what a function takes
 * @param {string[]} names its parameters' names
 * @returns {string[]} the name of each parameter `flatten` gives
 */
const flatNames = (parameters, names) =>
	parameters.flatMap((crossing, i) =>
		flatten([crossing], NOTHING).parameters.map(() => names[i])
	);

/**
 * @param {string} name a class
 * @param {Facts} facts what the checker knows of its file
 * @returns {string[]} the classes it extends, the nearest first
 */
const ancestorsOf = (name, facts) => {
	/** @type {string[]} */
	const found = [];
	for (
		let at = facts.parents.get(name);
		at !== undefined;
		at = facts.parents.get(at)
	) {
		found.push(at);
	}
	return found;
};

/**
 * @param {Declared} declared what a function is to its callers
 * @returns {{ names: string[], written: string }} its parameters' names on the dynamic side, and those with their defaults
 */
const parametersOf = ({ parameters, defaults }) => {
	const names = parameters.map((_name, i) => `a${i}`);
	return {
		names,
		written: names
			.map((name, i) =>
				defaults[i] === null ? name : `${name} = ${defaults[i]}`
			)
			.join(", ")
	};
};

/**
 * @param {string} from a file's absolute path
 * @param {string} to another's
 * @returns {string} what the first requires the second by
 */
const requestFor = (from, to) => {
	const request = path
		.relative(path.dirname(from), to)
		.split(path.sep)
		.join("/");
	return request.startsWith(".") ? request : `./${request}`;
};

module.exports = {
	NUMBER_TYPES,
	Surface,
	flatNames,
	flatten,
	isEitherAbsent,
	leftOut,
	notCrossing,
	parametersOf,
	requestFor,
	wordsOf
};
