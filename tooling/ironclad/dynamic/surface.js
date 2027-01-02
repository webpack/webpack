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
	arrayOrFunctionOf,
	boolClassOf,
	floatLiteralOf,
	listElement,
	optionalBase,
	unionLiteralOf,
	unwrapped
} = require("../type-text");
const {
	functionOf,
	keepsParameter,
	mapTypes,
	recordShape,
	setElement
} = require("../typecheck");

const { BOTH, NULL, NothingFlow } = require("./nothings");

/** @import { ExposedMethod } from "../compile.js" */
/** @import { Facts, HostMember, ParameterMode, Signature } from "../typecheck.js" */
/** @import { Unit } from "./lower.js" */
/** @import { FlowFile } from "./nothings.js" */

/**
 * What a strict file's function is to its callers.
 * @typedef {object} Declared
 * @property {string[]} parameters each parameter's name, `""` for a pattern
 * @property {(string | null)[]} defaults each one's default, as the source writes it
 * @property {boolean} isPlain whether each default is a literal and none is a rest parameter
 * @property {boolean} isArrow whether it is an arrow function
 * @property {{ isHeld: boolean, names: string[] }} returned whether what it returns may be a member of something, and the names it returns
 */

/**
 * What a class's constructor does, where that is one statement after another.
 * @typedef {object} Making
 * @property {(string | null)[] | null} passed the name it gives `super` at each place, `null` for another value, and for all when it has no such call
 * @property {{ name: string, from: string | null }[]} sets each field it sets, in order, with the name it is set to, `null` for another value
 * @property {boolean} isPlain whether nothing else in the class sets one
 */

/**
 * A top-level class of a strict file.
 * @typedef {object} StrictClass
 * @property {number} start where it is
 * @property {Map<string, Declared | null>} members its methods, `get:name` for an accessor and `static:name` for a static member, whose value is `null`
 * @property {string} text its source
 * @property {Set<string>} names the names that reads
 * @property {Making | null} making what its constructor does, `null` when it has none
 */

/**
 * A class of errors of a strict file, which both sides have.
 * @typedef {object} ErrorPlan
 * @property {number} place its file's place
 * @property {string} name its name
 * @property {number} depth how many classes of strict code it is made of
 * @property {string} makes the strict function that makes one dynamic code throws again, `""` when none can
 * @property {string} tells the strict function that tells the library of one, `""` when nothing calls it
 * @property {string} why why dynamic code cannot have the class, `""` when it can
 */

/**
 * A strict file as its text says it.
 * @typedef {object} StrictFile
 * @property {Map<string, Declared>} functions its top-level functions
 * @property {Map<string, StrictClass>} classes its top-level classes
 * @property {Map<string, string>} constants its top-level constants written with literals alone, as written
 * @property {Map<string, { request: string, name: string }>} imports what each name it requires is
 * @property {[string, string | null, number][]} exports each exported name, its local one and where
 * @property {Set<number>} replaced where the first name of each `module.exports = { … }` is, which gives up the object before it
 * @property {{ keys: string[] | null, known: string[], unsure: Map<string, string> }[]} literals each object literal's keys in order, `null` when not all are written, and those whose value may be `undefined` with where that is
 * @property {Set<string>} called each member it calls as one, `""` for one it computes
 * @property {Set<string>} assigned each field it writes of what is not `this`
 * @property {{ ranges: string[], isSearch: boolean }[]} compared where what each `===` compares is, and the array each `includes` looks through
 * @property {Map<string, string>} variables each `const` at the top level that is no function, with where its name is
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
 * @property {boolean=} isInstance whether it is a class's, or a typed array, whose bytes both sides have
 * @property {boolean=} isTouched whether an instance is only written a value to, whoever uses it
 * @property {Shape=} shape what a function takes and returns
 * @property {DataPlan=} data what it holds, when each side has its own copy
 * @property {boolean=} isTold whether strict code holds `null` and `undefined` of it alike, and can only make the one it says
 * @property {string=} text what strict code declares it as, when that is not its type
 * @property {number=} number of a function, the crosser that calls it
 * @property {boolean=} isHost whether it is an object strict code reads in place, which has functions
 * @property {string=} literal the text that it may be instead of a number
 */

/**
 * An array, a map, a set or a record, which each side has its own copy of, and
 * a function strict code keeps: what `library/strict-values.js` writes on a tape.
 * @typedef {object} DataPlan
 * @property {"array" | "map" | "set" | "record" | "tuple" | "function" | "either"} kind what it is, `"either"` a number or boolean that may be one string too
 * @property {string} type it as the checker writes it
 * @property {Crossing[]} items its items' types: an array's one, a map's key and value, a record's fields
 * @property {string[]} names a record's fields, in the order of their names
 * @property {string=} literal the string one `"either"` may be
 */

/**
 * Where strict functions are written: a strict file, or one made here.
 * @typedef {object} Target
 * @property {string[]} code the functions
 * @property {Map<string, string>} made those that read or write a type, by what they do
 */

/**
 * What `library/strict-values.js` is told of a function.
 * @typedef {object} CallPlan
 * @property {string} owner its name
 * @property {string[]} names the names of the parameters it passes on a tape
 * @property {number[]} shapes the places of their types
 * @property {number[]} modes how each is taken
 * @property {number} result the place of the type of what it returns, `-1` when that is not on a tape
 * @property {boolean} calls whether dynamic code may run while it does
 * @property {boolean} isSeen whether one object may not go over twice
 * @property {boolean} isCompared whether strict code compares such objects
 */

/**
 * @typedef {object} Shape
 * @property {Crossing[]} parameters what it takes
 * @property {Crossing} returns what it returns
 * @property {string[]} types what it takes and then returns, as the checker writes it
 * @property {string} type it, as the checker writes it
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
 * @property {boolean=} isHook whether it is the library's, which runs no code of a dynamic file
 * @property {boolean=} isCallback whether a dynamic function is its first argument, a place on the stack
 * @property {boolean=} hasGlue whether the library is called with that function first
 * @property {"kept" | "lent"=} asks set for what a closure says which function it calls by, one strict code keeps or has for a call
 * @property {string=} host what it does of an object strict code reads in place, as `compile.js` names it
 * @property {boolean=} isRefused whether that member does not cross, so that reading it throws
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

const ERRORS = new Set([
	"Error",
	"RangeError",
	"SyntaxError",
	"TypeError",
	"URIError"
]);
// What a class extends, in its source.
const EXTENDS_REGEXP = /^class\s+[\w$]+\s+extends\s+([\w$]+)/;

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
	"numbers, strings, booleans, functions and instances of strict classes cross between strict and dynamic files, and arrays, maps, sets and records of them";
// The least and the greatest value of each integer type.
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
// Each typed array that crosses, with the number of its kind in `instances.js`.
const VIEW_KINDS = new Map([
	["Int8Array", 1093],
	["Uint8Array", 1094],
	["Int16Array", 1096],
	["Uint16Array", 1097],
	["Int32Array", 1099],
	["Uint32Array", 1100]
]);
// What the place of an array's type is added to for the number of its kind there.
const LIST_KINDS = 2000;
// The field that says where a record notes the order of its own.
const FIELD_ORDER = "#order";
// As many as a byte ranks, its highest bit aside.
const MOST_RANKS = 126;
// What `finishedSteps` puts in once all is known of a record.
const KNOW_REGEXP = /KNOW_RECORD\((\d+)\)/;
// What a type is to `library/strict-values.js`.
const SHAPE_KINDS = {
	integer: 1,
	f64: 2,
	f32: 3,
	string: 4,
	bool: 5,
	word: 6,
	instance: 7,
	function: 8,
	either: 9,
	array: 20,
	map: 22,
	set: 23,
	record: 24,
	tuple: 25
};
// How it is told a parameter is taken.
const MODES = { borrow: 0, borrowMut: 1, move: 2 };
/** @type {Crossing} */
const INTEGER = { type: "i32", takesUndefined: false, takesNull: false };
/** @type {Crossing} */
const NOTHING = { type: "void", takesUndefined: false, takesNull: false };
// A record the checker tells by its shape, or by its name when it holds itself.
const RECORD_REGEXP = /^record#(?:\d+$|\$)/;
// A record that holds itself, by its typedef; a number tells two of one name.
const RECURSIVE_REGEXP = /^record#\$(.+?)(?:\$(\d+))?$/;
// What each side has its own copy of, for a file that compares two.
const DATA_TYPE_REGEXP = /^(?:Array<|Map<|Set<|record#)/;
const DROP_METHOD = "Symbol$dispose$";
// How many functions that may be absent one function takes: each doubles its adapter.
const OPTIONAL_FUNCTIONS = 3;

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
 * @param {Crossing} crossing a type
 * @returns {number} `1` when it may be `undefined`, and `2` more when `null`
 */
const absentOf = ({ takesUndefined, takesNull }) =>
	(takesUndefined ? 1 : 0) + (takesNull ? 2 : 0);

/**
 * @param {string} type a parameter's type
 * @returns {string} a value of it that says nothing, `""` when there is none to write
 */
const blankOf = (type) => {
	if (type === "string") return '""';
	if (type === "boolean") return "false";
	if (/^(?:[iu](?:8|16|32)|usize|isize|f32|f64|number)$/.test(type)) return "0";
	if (/\bnull$|\| null\b/.test(type)) return "null";
	return /\| undefined\b/.test(type) ? "undefined" : "";
};

/**
 * @param {Crossing} crossing a type
 * @returns {Crossing} it without `undefined` or `null`
 */
const leftBare = (crossing) => ({
	...crossing,
	takesUndefined: false,
	takesNull: false
});

/**
 * @param {Crossing | null} crossing a type
 * @returns {boolean} whether it may be `undefined` and `null`, which are one value in strict code
 */
const isEitherAbsent = (crossing) =>
	crossing !== null && crossing.takesNull && crossing.takesUndefined;

/**
 * @param {Crossing} crossing what may be both `null` and `undefined`, which is changed
 * @param {number} kinds which of them strict code can make it
 * @returns {boolean} whether it is one of them alone from here on
 */
const narrowed = (crossing, kinds) => {
	if (kinds === BOTH) return false;
	crossing.isTold = true;
	if (kinds === NULL) crossing.takesUndefined = false;
	else crossing.takesNull = false;
	return true;
};

/**
 * @param {Crossing} crossing a type that may be absent
 * @returns {string} the strict test of a `value` of it for that; the two absent ones are not told apart
 */
const missing = (crossing) =>
	isEitherAbsent(crossing) || crossing.isTold === true
		? "!value"
		: `value === ${crossing.takesNull ? "null" : "undefined"}`;

/**
 * @param {Crossing} crossing a type
 * @returns {string} it as an error's message names it
 */
const wordsOf = ({ type, data, takesUndefined, takesNull }) =>
	`${
		data === undefined
			? WORDS.get(type) ||
				`${/^(?:[aei]|o|u(?!int))/i.test(type) ? "an" : "a"} ${type}`
			: dataWords(data)
	}${takesUndefined ? " or undefined" : ""}${takesNull ? " or null" : ""}`;

/**
 * @param {DataPlan} data what crosses as a copy
 * @returns {string} it as an error's message names it
 */
const dataWords = ({ kind, type, items, literal }) => {
	switch (kind) {
		case "either":
			return `"${literal}" or ${WORDS.get(items[0].type)}`;
		case "array":
			return "an array";
		case "tuple":
			return `an array of ${items.length} items`;
		case "map":
			return "a Map";
		case "set":
			return "a Set";
		case "record":
			return "an object";
		case "function":
			return "a function";
		default:
			return `${type.startsWith("I") ? "an" : "a"} ${type}`;
	}
};

/**
 * @param {string} does what a function does with a value of a type, `takes` or `returns`
 * @param {string | null} type the type
 * @param {string=} parameter the parameter that is of it
 * @returns {string} that, and why it is refused
 */
const notCrossing = (does, type, parameter = "") =>
	`${does} ${
		type === null
			? "a type the checker cannot read"
			: `\`${recordShape(type)}\``
	}${parameter === "" ? "" : ` as \`${parameter}\``}, and only ${CROSS}`;

/**
 * @param {Crossing[]} parameters what a strict function takes
 * @param {Crossing} returns what it returns
 * @returns {{ parameters: Crossing[], returns: Crossing }} what of that is no copy, which goes over as an argument and a result
 */
const flatten = (parameters, returns) => ({
	parameters: parameters
		.filter(({ data }) => data === undefined)
		.map((crossing) => (crossing.isHost === true ? INTEGER : crossing)),
	returns: returns.data === undefined ? returns : NOTHING
});

/**
 * @param {Crossing} crossing a type
 * @returns {boolean} whether the checker writes it as an array, a map, a set or a record
 */
const holdsItems = ({ data }) =>
	data !== undefined && data.kind !== "function" && data.kind !== "either";

/**
 * @param {Crossing} crossing a type
 * @param {(crossing: Crossing) => string} test why one is refused, `""` when it is not
 * @returns {string} the first such of it and all it holds
 */
const findIn = (crossing, test) => {
	/** @type {Set<DataPlan>} */
	const seen = new Set();
	const look = (/** @type {Crossing} */ each) => {
		const why = test(each);
		const { data } = each;
		if (why !== "" || data === undefined || seen.has(data)) return why;
		// One that holds itself is looked at once.
		seen.add(data);
		for (const item of data.items) {
			/** @type {string} */
			const own = look(item);
			if (own !== "") return own;
		}
		return "";
	};
	return look(crossing);
};

/**
 * @param {Crossing} crossing what is lent to be written
 * @returns {string} why it does not cross, when a record of it cannot be without an instance; `""` otherwise
 */
const heldInstance = (crossing) =>
	findIn(crossing, ({ data }) =>
		data !== undefined &&
		(data.kind === "record" || data.kind === "tuple") &&
		data.items.some(
			({ isInstance, takesUndefined, takesNull }) =>
				isInstance && !takesUndefined && !takesNull
		)
			? `\`${recordShape(data.type)}\` is lent to be written and always holds an instance: strict code cannot be without that one while it takes another`
			: ""
	);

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
	 * @param {Map<string, string>=} uncompiled the strict files with a method the strict compiler refuses, each with why
	 */
	constructor(units, strict, uncompiled = new Map()) {
		// Dynamic code calls no method of their classes: strict code calls none of those refused.
		/** @type {Map<string, string>} */
		this.uncompiled = uncompiled;
		/** @type {Unit[]} */
		this.units = units;
		/** @type {Map<string, StrictFile>} */
		this.strict = strict;
		// Each strict class, by its name, with its file's place.
		/** @type {Map<string, number>} */
		this.declared = new Map();
		for (const [place, { file, isStrict }] of units.entries()) {
			const read = isStrict ? strict.get(file) : undefined;
			if (read === undefined) continue;
			for (const name of read.classes.keys()) this.declared.set(name, place);
		}
		/** @type {Map<string, ClassPlan>} */
		this.classes = new Map();
		// The typed arrays that cross, by type.
		/** @type {Set<string>} */
		this.views = new Set();
		// The arrays read where an instance has them, by type, each with its place.
		/** @type {Map<string, number>} */
		this.lists = new Map();
		// The records that note in which order they got their fields, by type, each
		// with the number of the field that says where.
		/** @type {Map<string, number>} */
		this.orders = new Map();
		// Finds which of `null` and `undefined` strict code can make: see `flowOf`.
		/** @type {InstanceType<typeof NothingFlow> | null} */
		this.flow = null;
		/** @type {FlowFile[]} */
		this.flowFiles = [];
		// The records on a tape, for `finishedSteps`.
		/** @type {DataPlan[]} */
		this.onTapes = [];
		// The types of the functions strict code gives dynamic code.
		/** @type {Set<string>} */
		this.givenFunctions = new Set();
		this.isLearned = false;
		/** @type {(() => boolean)[]} */
		this.untold = [];
		// Where dynamic code may give either itself, as `NothingFlow` names it.
		/** @type {string[]} */
		this.givers = [];
		/** @type {FieldPlan[]} */
		this.fields = [];
		/** @type {ExposedMethod[]} */
		this.methods = [];
		/** @type {Crosser[]} */
		this.exported = [];
		/** @type {Crosser[]} */
		this.imported = [];
		// By the name of each record that holds itself, the file declaring it.
		/** @type {Map<string, Unit>} */
		this.recursive = new Map();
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
		/** @type {Target} */
		this.invokerTarget = { code: this.invokers, made: new Map() };
		// Where each strict file's functions go, by its place.
		/** @type {Target[]} */
		this.targets = this.added.map((code) => ({ code, made: new Map() }));
		/** @type {number} */
		this.madeCount = 0;
		// Each type that is on a tape, by its key its place.
		/** @type {Map<string, number>} */
		this.shapeOfType = new Map();
		/** @type {Crossing[]} */
		this.shapes = [];
		/** @type {CallPlan[]} */
		this.calls = [];
		// The dynamic functions that read and write a tape, by what they do.
		/** @type {Map<string, string>} */
		this.hooks = new Map();
		// Each record's fields and their types, and what each is once read.
		/** @type {Map<string, Map<string, string | null>>} */
		this.recordFields = new Map();
		/** @type {Map<string, DataPlan>} */
		this.records = new Map();
		// Each type of object strict code reads in place, and its members.
		/** @type {Facts["hosts"]} */
		this.hosts = new Map();
		// Those a function takes, and whether its members are there for strict code.
		/** @type {Map<string, boolean>} */
		this.usedHosts = new Map();
		/** @type {boolean} */
		this.isComparing = false;
		// Each field that holds a function.
		/** @type {Set<string>} */
		this.functionFields = new Set();
		// By an array's type, what reads and writes one such an object has.
		/** @type {Map<string, string>} */
		this.hostLists = new Map();
		// The class each strict class extends, once `writeClasses` has run.
		/** @type {Map<string, string>} */
		this.parents = new Map();
		// What the dynamic side is told of those before any file runs.
		/** @type {string[]} */
		this.steps = [];
	}

	/**
	 * @param {string | null} type a type of the checker
	 * @returns {Crossing | null} it as both sides know it, `null` when it does not cross
	 */
	crossingOf(type) {
		if (type === null) return null;
		const either = this.eitherOf(type);
		if (either !== null) return either;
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
				isEitherAbsent(returns)
			) {
				return null;
			}
			const parameters = /** @type {Crossing[]} */ (crossings);
			for (const [i, parameter] of parameters.entries()) {
				parameter.mode = "borrow";
				if (!this.tellAbsent(parameter, fn.parameters[i], i)) return null;
			}
			return {
				type: "function",
				...optional,
				shape: { parameters, returns, types, type: plain }
			};
		}
		if (VIEW_KINDS.has(plain)) {
			this.views.add(plain);
			return { type: plain, ...optional, isInstance: true };
		}
		const data = this.dataOf(plain);
		if (data !== null) return { type: "data", ...optional, data };
		if (!this.planClass(plain)) return null;
		return { type: plain, ...optional, isInstance: true };
	}

	/**
	 * Strict code holds `null` and `undefined` alike in a `T | null | undefined`:
	 * finds which one a function is given there, if it can only be one.
	 * @param {Crossing} crossing what a function value takes, which is changed
	 * @param {string | null} type its type
	 * @param {number} index its place
	 * @returns {boolean} whether it is known, or will be once the strict files are
	 */
	tellAbsent(crossing, type, index) {
		if (!isEitherAbsent(crossing)) return true;
		const base = String(type === null ? null : optionalBase(type));
		const tell = () =>
			narrowed(crossing, this.flowOf().kindsGiven(base, index));
		if (this.isLearned) return tell();
		this.untold.push(tell);
		return true;
	}

	/**
	 * @returns {InstanceType<typeof NothingFlow>} what may be absent in the strict files
	 */
	flowOf() {
		if (this.flow === null) {
			this.flow = new NothingFlow(this.flowFiles);
			for (const giver of this.givers) this.flow.addGiver(giver);
		}
		return this.flow;
	}

	/**
	 * Told once all strict files are learned.
	 * @returns {void}
	 */
	finishLearning() {
		this.isLearned = true;
		for (const tell of this.untold) tell();
	}

	/**
	 * @param {string} type a type of the checker
	 * @returns {Crossing | null} it, when it is a number or boolean that may be one string too
	 */
	eitherOf(type) {
		const [, bare, absent] = /** @type {RegExpExecArray} */ (
			/^([^]*?)((?: \| null)?(?: \| undefined)?)$/.exec(type)
		);
		const literal = unionLiteralOf(bare);
		if (literal === null) return null;
		const item = {
			type: floatLiteralOf(bare) === null ? "bool" : "f64",
			takesUndefined: false,
			takesNull: false
		};
		return {
			type: "data",
			takesUndefined: absent.endsWith("undefined"),
			takesNull: absent.startsWith(" | null"),
			data: { kind: "either", type: bare, items: [item], names: [], literal }
		};
	}

	/**
	 * @param {string | null} type a parameter's type
	 * @returns {Crossing | null} it, when it is an object strict code reads in place
	 */
	hostOf(type) {
		if (type === null) return null;
		const base = optionalBase(type);
		const plain = base === null ? type : base;
		if (!this.hosts.has(plain) || this.declared.has(plain)) return null;
		return {
			type: plain,
			takesUndefined: base !== null && /\| undefined$/.test(type),
			takesNull: base !== null && /\| null(?: \| undefined)?$/.test(type),
			isHost: true
		};
	}

	/**
	 * Gives strict code the members of each object it reads in place.
	 * @returns {void}
	 */
	addHosts() {
		for (const [type, isAdded] of this.usedHosts) {
			if (isAdded) continue;
			this.usedHosts.set(type, true);
			for (const [name, member] of /** @type {Map<string, HostMember>} */ (
				this.hosts.get(type)
			)) {
				const base = `${type}.${name}`;
				if (member.parameters !== null) {
					this.addHost(
						`has:${base}`,
						[],
						{ ...NOTHING, type: "bool" },
						`{ const value = runtime.STRICT_HOST()(at)[${JSON.stringify(name)}]; return value !== undefined && value !== null; }`
					);
					this.addHostCall(`call:${base}`, name, member);
				}
				if (member.type !== null) {
					this.addHostValue(`get:${base}`, name, member.type);
				}
			}
		}
	}

	/**
	 * @param {string} host the import it is for, as `compile.js` names it
	 * @param {Crossing[]} parameters what follows the object's number
	 * @param {Crossing} returns what it gives
	 * @param {string} body what it does
	 * @returns {void}
	 */
	addHost(host, parameters, returns, body) {
		const number = this.imported.length;
		this.imported.push({
			name: "",
			host,
			parameters: [INTEGER, ...parameters].map((parameter) =>
				this.withInvoker(parameter)
			),
			returns
		});
		const names = parameters.map((_parameter, i) =>
			i === 0 ? "count" : `a${i - 1}`
		);
		this.steps.push(
			`runtime.STRICT_IMPORT()(${number}, ${JSON.stringify(host.slice(host.lastIndexOf(".") + 1))}, ${JSON.stringify(wordsOf(returns))}, (${["at", ...names].join(", ")}) => ${body});`
		);
	}

	/**
	 * Adds what throws where strict code reads a member that does not cross, and has one.
	 * @param {string} host the import it is for
	 * @param {string} name the member
	 * @param {string | null} type a value's type, `null` for a function, which is called
	 * @returns {void}
	 */
	refuseHost(host, name, type) {
		const shown = JSON.stringify(name);
		const refusal = JSON.stringify(
			`\`${name}\` of \`${host.slice(host.indexOf(":") + 1, host.lastIndexOf("."))}\` does not enter a strict file: ${
				type === null
					? "it takes or returns what does not cross so"
					: `it is \`${recordShape(type)}\``
			}, and only ${CROSS}`
		);
		this.imported.push({
			name: "",
			host,
			isRefused: true,
			parameters: [INTEGER],
			returns: NOTHING
		});
		this.steps.push(
			`runtime.STRICT_IMPORT()(${this.imported.length - 1}, ${shown}, "", (at) => { ${
				type === null
					? ""
					: `if (runtime.STRICT_HOST()(at)[${shown}] === undefined) return; `
			}runtime.STRICT_REFUSE()(${refusal}); });`
		);
	}

	/**
	 * @param {Crossing} crossing an array, or none
	 * @returns {string} what `STRICT_HOST_LIST` is told of it
	 */
	listOf(crossing) {
		const bare = leftBare(crossing);
		return `${this.placeOf(bare)}, ${absentOf(crossing)}, ${this.addHostList(bare)}`;
	}

	/**
	 * @param {Crossing} crossing an array
	 * @returns {string} what gives the library the functions that read it from a tape, and write it there and let go of it
	 */
	addHostList(crossing) {
		const key = this.keyOf(crossing);
		const known = this.hostLists.get(key);
		if (known !== undefined) return known;
		const plain = { ...crossing, mode: undefined };
		const target = this.invokerTarget;
		/** @type {[string, Crossing[], Crossing][]} */
		const made = [
			[
				`/**\n * @returns {${this.textOf(plain)}} what the tape has\n */\nfunction NAME() {\nreturn ${this.readOf(target, crossing)};\n}`,
				[],
				INTEGER
			],
			[
				`/**\n * @param {${this.textOf(plain)}} value what goes over\n * @returns {void}\n */\nfunction NAME(value) {\n${this.writeOf(target, crossing)}(value);\n}`,
				[INTEGER],
				NOTHING
			]
		];
		const numbers = made.map(([code, parameters, returns]) => {
			const number = this.exported.length;
			const name = `strict$host${number}`;
			this.exported.push({ name, adapter: name, parameters, returns });
			target.code.push(code.replace("NAME", () => name));
			this.steps.push(this.register(number, name, ["value"], parameters));
			return number;
		});
		const text = `() => runtime.strict${numbers[0]}(), (address) => runtime.strict${numbers[1]}(address)`;
		this.hostLists.set(key, text);
		return text;
	}

	/**
	 * @param {string} host the import it is for
	 * @param {string} name the member
	 * @param {string} type its type
	 * @returns {void}
	 */
	addHostValue(host, name, type) {
		const shown = JSON.stringify(name);
		const value = `runtime.STRICT_HOST()(at)[${shown}]`;
		const give = (
			/** @type {string} */ hook,
			/** @type {Crossing} */ crossing,
			/** @type {string} */ rest
		) =>
			`runtime.${hook}()(at, ${shown}, ${value}, ${this.placeOf(crossing)}${rest})`;
		const bare = unwrapped(type) || type;
		const isLeftOut = / \| undefined$/.test(type);
		const isNull = / \| null(?: \| undefined)?$/.test(type);
		const absent = { takesUndefined: isLeftOut, takesNull: isNull };
		// What JavaScript leaves out is `undefined`, whatever its type says.
		const either = arrayOrFunctionOf(bare);
		if (either !== null) {
			const list = this.crossingOf(`${either.list} | undefined`);
			if (
				list === null ||
				this.refusedData(list, { isOut: true, isShared: true }) !== ""
			) {
				this.refuseHost(host, name, type);
				return;
			}
			this.addHost(
				host,
				[],
				INTEGER,
				`{ const value = ${value}; return runtime.isCallable(value) ? 0 : runtime.STRICT_HOST_LIST()(at, ${shown}, value, ${this.listOf(list)}); }`
			);
			return;
		}
		const boolean = /^bool \| "([^"]*)"$/.exec(bare);
		const literal = floatLiteralOf(bare);
		if (boolean !== null || literal !== null) {
			const crossing = {
				type: boolean === null ? "f64" : "bool",
				...absent
			};
			const text = boolean === null ? String(literal) : boolean[1];
			this.addHost(
				host,
				[],
				boolean === null ? { ...crossing, literal: text } : INTEGER,
				give("STRICT_HOST_VALUE", crossing, `, ${JSON.stringify(text)}`)
			);
			return;
		}
		const owner = boolClassOf(bare);
		const crossing = this.crossingOf(
			owner === null ? type : type.replace("bool | ", "")
		);
		if (
			crossing === null ||
			isEitherAbsent(crossing) ||
			crossing.shape !== undefined ||
			crossing.type === "void"
		) {
			this.refuseHost(host, name, type);
			return;
		}
		if (crossing.isInstance) {
			this.addHost(
				host,
				[],
				INTEGER,
				give(
					"STRICT_HOST_INSTANCE",
					// The checker leaves out that one with a boolean may be `undefined`.
					owner === null ? crossing : { ...crossing, takesUndefined: true },
					`, ${owner !== null}`
				)
			);
			return;
		}
		if (crossing.data === undefined) {
			this.addHost(host, [], crossing, give("STRICT_HOST_VALUE", crossing, ""));
			return;
		}
		if (
			!holdsItems(crossing) ||
			this.refusedData(crossing, { isOut: true, isShared: true }) !== ""
		) {
			this.refuseHost(host, name, type);
			return;
		}
		this.addHost(
			host,
			[],
			INTEGER,
			`runtime.STRICT_HOST_LIST()(at, ${shown}, ${value}, ${this.listOf(crossing)})`
		);
	}

	/**
	 * @param {string} host the import it is for
	 * @param {string} name the member
	 * @param {HostMember} member its types
	 * @returns {void}
	 */
	addHostCall(host, name, { parameters, returns }) {
		const taken = /** @type {(string | null)[]} */ (parameters).map((type) =>
			this.crossingOf(type)
		);
		const result = this.crossingOf(returns);
		if (
			result === null ||
			result.shape !== undefined ||
			result.isInstance ||
			(result.data !== undefined && !holdsItems(result)) ||
			taken.some(
				(crossing) => crossing === null || crossing.data !== undefined
			) ||
			/** @type {Crossing[]} */ (taken).some(
				(crossing, i) =>
					!this.tellAbsent(
						crossing,
						/** @type {(string | null)[]} */ (parameters)[i],
						i
					)
			) ||
			(result.data !== undefined &&
				this.refusedData(result, { isOut: true, isShared: true }) !== "")
		) {
			this.refuseHost(host, name, null);
			return;
		}
		const crossings = /** @type {Crossing[]} */ (taken);
		for (const crossing of crossings) crossing.mode = "borrow";
		const shown = JSON.stringify(name);
		const names = crossings.map((_crossing, i) => `a${i}`);
		// A function sees how many arguments the call passes.
		const call = names.reduce(
			(otherwise, _name, i) =>
				`count === ${i} ? own[${shown}](${names.slice(0, i).join(", ")}) : ${otherwise}`,
			`own[${shown}](${names.join(", ")})`
		);
		this.addHost(
			host,
			[INTEGER, ...crossings],
			result.data === undefined ? result : INTEGER,
			`{ const own = runtime.STRICT_HOST()(at); return ${
				result.data === undefined
					? call
					: `runtime.STRICT_HOST_LIST()(at, ${shown}, ${call}, ${this.listOf(result)})`
			}; }`
		);
	}

	/**
	 * @param {string} type a type of the checker
	 * @returns {DataPlan | null} what it holds, `null` when each side has no copy of its own, or an item does not cross
	 */
	dataOf(type) {
		const known = this.records.get(type);
		if (known !== undefined) return known;
		/** @type {DataPlan} */
		const data = { kind: "array", type, items: [], names: [] };
		/** @type {(string | null)[]} */
		let types;
		const element = listElement(type);
		const entry = mapTypes(type);
		const item = setElement(type);
		const fields = this.recordFields.get(type);
		if (element !== null) {
			types = [element];
		} else if (entry !== null) {
			data.kind = "map";
			types = [entry.key, entry.value];
		} else if (item !== null) {
			data.kind = "set";
			types = [item];
		} else if (fields !== undefined) {
			if (!this.isNamed(type)) return null;
			data.names = [...fields.keys()];
			data.kind =
				data.names.length > 0 &&
				data.names.every((_name, i) => fields.has(String(i)))
					? "tuple"
					: "record";
			if (data.kind === "tuple") {
				data.names.sort((a, b) => Number(a) - Number(b));
			}
			types = data.names.map(
				(name) => /** @type {string | null} */ (fields.get(name))
			);
			// Before its fields are read: one may hold another of it.
			this.records.set(type, data);
		} else {
			return null;
		}
		for (const each of types) {
			const crossing = this.crossingOf(each);
			if (
				crossing === null ||
				crossing.type === "void" ||
				isEitherAbsent(crossing) ||
				(data.kind === "set" && crossing.shape !== undefined)
			) {
				this.records.delete(type);
				return null;
			}
			data.items.push(
				crossing.shape === undefined
					? { ...crossing, mode: "borrow" }
					: keptFunction(crossing)
			);
		}
		const [key] = data.items;
		return (data.kind === "map" || data.kind === "set") &&
			key.data !== undefined &&
			key.data.kind !== "either"
			? null
			: data;
	}

	/**
	 * @param {Facts} facts what the checker knows of a strict file
	 * @param {StrictFile=} file what its text says
	 * @returns {void}
	 */
	learn(facts, file) {
		for (const [name, fields] of facts.classes) {
			for (const [field, type] of fields) {
				if (/[=]>/.test(String(type))) this.functionFields.add(field);
			}
			if (RECORD_REGEXP.test(name)) this.recordFields.set(name, fields);
		}
		for (const [name, members] of facts.hosts) {
			// Each file has the members it reads alone.
			this.hosts.set(
				name,
				new Map([...(this.hosts.get(name) || []), ...members])
			);
		}
		if (file === undefined) return;
		for (const { code, file: filename } of this.units) {
			if (this.strict.get(filename) === file) {
				this.flowFiles.push({ code, file: filename, facts });
			}
		}
		for (const { ranges, isSearch } of file.compared) {
			const types = ranges.map((range) => facts.types.get(range) || null);
			const compared = isSearch ? types.map(listElement) : types;
			if (compared.every((type) => DATA_TYPE_REGEXP.test(String(type)))) {
				this.isComparing = true;
			}
		}
		for (const { unsure } of file.literals) {
			for (const [name, range] of unsure) {
				const type = facts.types.get(range);
				if (type !== undefined && type !== null && !/\bundefined$/.test(type)) {
					unsure.delete(name);
				}
			}
		}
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
	 * Has dynamic files see no class that what does not cross named first.
	 * @param {number} count how many they saw before
	 * @returns {void}
	 */
	forgetClasses(count) {
		for (const [name, { kind }] of this.classes) {
			if (kind >= count) this.classes.delete(name);
		}
	}

	/**
	 * @param {Crossing} crossing a type
	 * @param {{ isIn?: boolean, isOut?: boolean, isShared?: boolean }} way whether dynamic code gives it, strict code does, and whether both use it at once or one keeps it
	 * @returns {string} why it does not cross so, `""` when it does
	 */
	refusedData(crossing, { isOut = false, isShared = false }) {
		return findIn(crossing, ({ data }) => {
			if (data === undefined) return "";
			const last = data.items[data.items.length - 1];
			if (
				(!isOut || isShared) &&
				(data.kind === "array" || data.kind === "map") &&
				last.data !== undefined &&
				last.data.kind === "function"
			) {
				return "strict code keeps no function of dynamic code in an array or a map";
			}
			if (data.kind === "function") {
				const shape = /** @type {Shape} */ (data.items[0].shape);
				return isOut ? this.refusedGiven(shape) : this.refusedShape(shape);
			}
			if (!isOut) return "";
			if (data.kind === "tuple") return this.orderOf(data).why;
			return data.kind === "record" ? this.orderIn(data) : "";
		});
	}

	/**
	 * Has a record note the order its fields get, where strict code's text does
	 * not tell it, or which of them it has.
	 * @param {DataPlan} data a record strict code gives
	 * @returns {string} why it cannot, `""` when it does or needs not to
	 */
	orderIn(data) {
		const { type, names, items } = data;
		if (this.orders.has(type)) return "";
		const { order, why } = this.orderOf(data);
		const isGiven = names.some(
			(name, i) =>
				items[i].takesUndefined &&
				[...this.strict.values()].some(({ assigned }) => assigned.has(name))
		);
		// `{ ...value }` alone names no field that tells which record it is.
		const isCopied = [...this.strict.values()].some(({ literals }) =>
			literals.some(({ keys, known }) => keys === null && known.length === 0)
		);
		if (why === "" && order !== null && !isGiven && !isCopied) return "";
		if (names.length > MOST_RANKS) {
			return (
				why || `\`${recordShape(type)}\` has more than ${MOST_RANKS} fields`
			);
		}
		this.orders.set(
			type,
			this.fields.push({
				kind: -1,
				className: type,
				name: FIELD_ORDER,
				crossing: null
			}) - 1
		);
		return "";
	}

	/**
	 * @returns {string[]} the steps, what is known of a record with the order of its fields where it notes that
	 */
	finishedSteps() {
		return this.steps.map((step) =>
			step.replace(KNOW_REGEXP, (_all, /** @type {string} */ place) => {
				const { type, names } = this.onTapes[Number(place)];
				const field = this.orders.get(type);
				return field === undefined
					? "runtime.STRICT_KNOW()"
					: `runtime.STRICT_ORDER()(${field}, ${JSON.stringify(names)})`;
			})
		);
	}

	/**
	 * Finds in which order an object literal of a strict file has a record's
	 * fields, as `Object.keys` shows, and which are there when `undefined`.
	 * @param {DataPlan} data a record
	 * @returns {{ order: string[] | null, always: Set<string>, why: string }} them, `null` when no literal is one, and why that cannot be told
	 */
	orderOf({ kind, type, names, items }) {
		/** @type {Set<string>} */
		const always = new Set();
		const shown = `\`${recordShape(type)}\``;
		const literals = [...this.strict.values()].flatMap((file) => file.literals);
		if (kind === "tuple") {
			const isObject = literals.some(
				({ keys }) =>
					keys !== null &&
					keys.length === names.length &&
					keys.every((key) => names.includes(key))
			);
			return {
				order: names,
				always,
				why: isObject
					? `${shown} is an array or an object, and nothing tells which`
					: ""
			};
		}
		const isOptional = (/** @type {string} */ name) =>
			items[names.indexOf(name)].takesUndefined;
		const required = names.filter((name) => !isOptional(name));
		const own = literals.filter(({ keys, known }) => {
			const all = keys === null ? known : keys;
			return (
				all.every((key) => names.includes(key)) &&
				(keys === null
					? all.length > 0
					: required.every((name) => keys.includes(name)))
			);
		});
		const fail = (/** @type {string} */ why) => ({
			order: null,
			always,
			why: `${shown} ${why}`
		});
		if (own.length === 0) return { order: null, always, why: "" };
		if (own.some(({ keys }) => keys === null)) {
			return fail(
				"is written with a spread or a computed key, so the order of its fields, which dynamic code sees, is not known: write each field"
			);
		}
		const lists = own.map(({ keys }) => /** @type {string[]} */ (keys));
		/** @type {string[]} */
		const order = [];
		const left = new Set(lists.flat());
		while (left.size > 0) {
			// The next is one no literal has behind another that is left.
			const next = [...left].find((name) =>
				lists.every((list) => {
					const at = list.indexOf(name);
					return (
						at === -1 || list.slice(0, at).every((other) => !left.has(other))
					);
				})
			);
			if (next === undefined) {
				return fail(
					"is written with its fields in two orders, which dynamic code sees: write them in one"
				);
			}
			left.delete(next);
			order.push(next);
		}
		const assigned = [...this.strict.values()].map((file) => file.assigned);
		for (const name of names) {
			const having = own.filter((_literal, i) => lists[i].includes(name));
			if (having.length === own.length) {
				always.add(name);
				continue;
			}
			if (
				having.some(({ unsure }) => unsure.has(name)) ||
				assigned.some((set) => set.has(name))
			) {
				return fail(
					`is written with and without \`${name}\`, and dynamic code sees whether it is there: write \`${name}: undefined\` where it has none`
				);
			}
			if (having.length === 0) order.push(name);
		}
		return { order, always, why: "" };
	}

	/**
	 * @param {Signature} signature a function's signature
	 * @param {Declared} declared what it is to its callers
	 * @param {number} place its file's place
	 * @param {string=} name the name it is called by there
	 * @returns {{ parameters: Crossing[], returns: Crossing } | string} it as both sides know it, or why it does not cross
	 */
	shapeOf(signature, declared, place, name = "") {
		const { parameters: names, defaults, isPlain, returned } = declared;
		const { parameters, returns, required, modes, rest } = signature;
		const kept = parameters.map((_, i) => keepsParameter(signature, i));
		const borrowed =
			signature.returns === "void" && signature.outlives !== undefined
				? signature.outlives.findIndex((lifetime) => lifetime !== null)
				: -1;
		if (borrowed !== -1) {
			return `may keep \`${names[borrowed]}\`, which dynamic code only lends for the call`;
		}
		const crossings = parameters.map((type, i) => {
			let crossing = this.hostOf(type) || this.crossingOf(type);
			if (crossing === null) return null;
			if (kept[i] && crossing.shape !== undefined) {
				crossing = keptFunction(crossing);
			}
			crossing.mode = modes[i];
			return i >= required && defaults[i] === null
				? leftOut(crossing)
				: crossing;
		});
		const result = this.crossingOf(returns);
		const wrong = crossings.indexOf(null);
		if (wrong !== -1) {
			return notCrossing("takes", parameters[wrong], names[wrong]);
		}
		if (result === null || result.shape !== undefined) {
			return notCrossing("returns", returns);
		}
		if (
			isEitherAbsent(result) &&
			(name === "" ||
				!this.isLearned ||
				!narrowed(result, this.flowOf().kindsOf([`result:${name}`])))
		) {
			return `returns \`${recordShape(String(returns))}\`, which holds both alike, and can be either there`;
		}
		for (const [i, crossing] of crossings.entries()) {
			if (!isEitherAbsent(crossing)) continue;
			const given = `local:${this.units[place].file}:${names[i]}`;
			if (this.flow !== null && this.flow.seen.has(given)) {
				// What was told of it holds while dynamic code gives no other.
				narrowed(
					/** @type {Crossing} */ (crossing),
					this.flow.kindsOf([given])
				);
			} else {
				this.givers.push(given);
				if (this.flow !== null) this.flow.addGiver(given);
			}
		}
		for (const [i, crossing] of crossings.entries()) {
			const { data, mode, shape } = /** @type {Crossing} */ (crossing);
			if (shape !== undefined) {
				const why = this.refusedShape(shape);
				if (why !== "") return `takes \`${names[i]}\`: ${why}`;
			}
			if (data === undefined) continue;
			const isWritten = mode === "borrowMut" && data.kind !== "function";
			const why =
				this.refusedData(/** @type {Crossing} */ (crossing), {
					isOut: isWritten,
					isShared: mode === "move" || isWritten
				}) ||
				(isWritten ? heldInstance(/** @type {Crossing} */ (crossing)) : "");
			if (why !== "") {
				return `takes \`${recordShape(String(parameters[i]))}\` as \`${names[i]}\`: ${why}`;
			}
		}
		const { variables } = /** @type {StrictFile} */ (
			this.strict.get(this.units[place].file)
		);
		// An array something of strict code's holds is read where it is.
		const list =
			returned.isHeld || returned.names.some((each) => variables.has(each))
				? this.listIn(place, result)
				: null;
		const why = list === null ? this.refusedData(result, { isOut: true }) : "";
		if (why !== "") {
			return `returns \`${recordShape(String(returns))}\`: ${why}`;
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
			returns: list === null ? result : list
		};
	}

	/**
	 * @param {{ parameters: Crossing[], returns: Crossing }} shape what a function strict code calls or gives takes and returns
	 * @returns {string} why one of that type does not cross, `""` when it does
	 */
	refusedShape({ parameters, returns }) {
		for (const parameter of parameters) {
			if (this.isLearned && isEitherAbsent(parameter)) {
				return `strict code gives it a \`${recordShape(parameter.type === "data" && parameter.data !== undefined ? parameter.data.type : parameter.type)} | null | undefined\`, which holds both alike, and can be either there`;
			}
			const why = this.refusedData(parameter, { isOut: true, isShared: true });
			if (why !== "") return why;
			if (parameter.mode !== "borrowMut") continue;
			const held = heldInstance(parameter);
			if (held !== "") return held;
		}
		return this.refusedData(returns, { isShared: true });
	}

	/**
	 * @param {Shape} shape what a function strict code gives away takes and returns
	 * @returns {string} why dynamic code cannot call one of that type, `""` when it can
	 */
	refusedGiven({ parameters, returns }) {
		for (const parameter of parameters) {
			const why = this.refusedData(parameter, {
				isOut: parameter.mode === "borrowMut"
			});
			if (why !== "") return why;
		}
		return this.refusedData(returns, { isOut: true });
	}

	/**
	 * @param {Crossing} crossing a type
	 * @returns {string} it as a strict file's JSDoc writes it
	 */
	textOf(crossing) {
		const { type, shape, data, mode, isInstance, isTold, takesNull } = crossing;
		if (crossing.text !== undefined) return crossing.text;
		if (isTold) {
			return this.textOf({
				...crossing,
				isTold: false,
				takesUndefined: true,
				takesNull: true
			});
		}
		let text = type === "bool" ? "boolean" : type;
		if (data !== undefined) text = this.dataText(data);
		if (shape !== undefined) {
			text = `((${shape.parameters
				.map((parameter, i) => `a${i}: ${this.textOf(parameter)}`)
				.join(", ")}) => ${this.textOf(shape.returns)})`;
		}
		if (takesNull) text += " | null";
		if (crossing.takesUndefined && crossing.isFalseAbsent !== true) {
			text += " | undefined";
		}
		if (!isInstance && !holdsItems(crossing)) return text;
		return mode === "borrow"
			? `Borrowed<${text}>`
			: mode === "borrowMut"
				? `MutablyBorrowed<${text}>`
				: text;
	}

	/**
	 * @param {DataPlan} data what crosses as a copy
	 * @returns {string} its type as a strict file's JSDoc writes it
	 */
	dataText({ kind, type, items, names, literal }) {
		// One that holds itself is its typedef's name.
		const named = RECURSIVE_REGEXP.exec(type);
		if (named !== null) return named[1];
		const own = items.map((item) => this.textOf({ ...item, mode: undefined }));
		switch (kind) {
			case "function":
				return own[0];
			case "either":
				return `${own[0]} | ${JSON.stringify(literal)}`;
			case "array":
				return `(${own[0]})[]`;
			case "map":
				return `Map<${own.join(", ")}>`;
			case "set":
				return `Set<${own[0]}>`;
			case "tuple":
				return `[${own.join(", ")}]`;
			case "record":
				return `{ ${names
					.map(
						(name, i) =>
							`${/^(?:[A-Za-z_$][\w$]*|\d+)$/.test(name) ? name : JSON.stringify(name)}${
								// So a literal of the file may still leave it out.
								items[i].takesUndefined ? "?" : ""
							}: ${own[i]}`
					)
					.join(", ")} }`;
			default:
				return type;
		}
	}

	/**
	 * @param {Crossing} crossing a type
	 * @returns {string} what tells it from any other
	 */
	keyOf({ type, data, takesNull, takesUndefined }) {
		return `${data === undefined ? type : data.kind === "function" ? this.dataText(data) : data.type}${
			takesNull ? " | null" : ""
		}${takesUndefined ? " | undefined" : ""}`;
	}

	/**
	 * @param {Crossing} crossing a type that is on a tape
	 * @returns {number} its place among those
	 */
	placeOf(crossing) {
		const key = this.keyOf(crossing);
		const known = this.shapeOfType.get(key);
		if (known !== undefined) return known;
		const place = this.shapes.push(crossing) - 1;
		this.shapeOfType.set(key, place);
		const { data } = crossing;
		if (data !== undefined && data.kind !== "function") {
			for (const item of data.items) this.placeOf(item);
		}
		return place;
	}

	/**
	 * @param {Map<string, string>} parents the class each strict class extends
	 * @returns {string} what tells the library of the types and functions of `placeOf` and `planCall`
	 */
	planStep(parents) {
		const isA = (/** @type {string} */ name, /** @type {string} */ type) => {
			for (
				let at = /** @type {string | undefined} */ (name);
				at !== undefined;
				at = parents.get(at)
			) {
				if (at === type) return true;
			}
			return false;
		};
		// A function called off what holds it has that as its `this`.
		const isMember = [...this.strict.values()].some(({ called }) =>
			[...called].some((name) => name === "" || this.functionFields.has(name))
		);
		const shapes = this.shapes.map((crossing) => {
			const { type, data, isInstance } = crossing;
			const range = INTEGERS.get(type);
			const kind =
				data !== undefined
					? data.kind
					: isInstance
						? "instance"
						: range !== undefined
							? "integer"
							: WIDE_TYPES.has(type)
								? "word"
								: /** @type {"f64" | "f32" | "string" | "bool"} */ (type);
			const shape = {
				kind: SHAPE_KINDS[kind],
				absent: absentOf(crossing),
				words: wordsOf(crossing),
				...(kind === "function" && { isMember })
			};
			if (range !== undefined) {
				return {
					...shape,
					least: range[0],
					greatest: range[1],
					isNonZero: type === "NonZeroI32"
				};
			}
			if (kind === "word") {
				return type === "i64"
					? { ...shape, least: -(2 ** 63), greatest: 2 ** 63 }
					: { ...shape, least: 0, greatest: 2 ** 64 };
			}
			if (isInstance) {
				const view = VIEW_KINDS.get(type);
				if (view !== undefined) return { ...shape, classes: [view], view };
				return {
					...shape,
					classes: [...this.classes.values()].flatMap((plan) =>
						isA(plan.name, type) ? plan.kind : []
					)
				};
			}
			if (data === undefined || data.kind === "function") return shape;
			if (data.kind === "either") {
				return {
					...shape,
					literal: data.literal,
					items: [this.placeOf(data.items[0])]
				};
			}
			const items = data.items.map((item) => this.placeOf(item));
			if (data.kind !== "record") {
				const list =
					data.kind === "array" ? this.lists.get(data.type) : undefined;
				return {
					...shape,
					items,
					...(list !== undefined && { list: LIST_KINDS + list })
				};
			}
			const { order, always } = this.orderOf(data);
			return {
				...shape,
				items,
				names: data.names,
				order:
					order === null ? null : order.map((name) => data.names.indexOf(name)),
				always: data.names.map((name) => always.has(name)),
				isOrdered: this.orders.has(data.type)
			};
		});
		return `runtime.STRICT_PLAN()(${JSON.stringify(shapes)}, ${JSON.stringify(
			this.calls.map((call) => ({ ...call, isCompared: this.isComparing }))
		)});`;
	}

	/**
	 * @param {string} owner a function
	 * @param {string[]} names its parameters' names
	 * @param {Crossing[]} parameters what it takes
	 * @param {Crossing} returns what it returns
	 * @param {boolean} calls whether dynamic code may run while it does
	 * @returns {number} the number the library knows it by, `-1` when nothing of it is on a tape
	 */
	planCall(owner, names, parameters, returns, calls) {
		const taped = parameters.flatMap((crossing, i) =>
			crossing.data === undefined ? [] : i
		);
		if (taped.length === 0 && returns.data === undefined) return -1;
		return (
			this.calls.push({
				owner,
				names: taped.map((i) => names[i]),
				shapes: taped.map((i) => this.placeOf(parameters[i])),
				modes: taped.map((i) => MODES[parameters[i].mode || "move"]),
				result: returns.data === undefined ? -1 : this.placeOf(returns),
				calls,
				isSeen: [...taped.map((i) => parameters[i]), returns].some(holdsItems),
				isCompared: false
			}) - 1
		);
	}

	/**
	 * Declares a dynamic function of the library for strict code to call.
	 * @param {string} key what it does
	 * @param {Crossing[]} parameters what it takes
	 * @param {Crossing} returns what it returns
	 * @param {string} value it, on the dynamic side
	 * @param {boolean=} isTape whether it is the library's own
	 * @param {string=} shown what an error calls it
	 * @returns {string} its name
	 */
	hookOf(
		key,
		parameters,
		returns,
		value,
		isTape = true,
		shown = isTape ? "an item" : "a function strict code keeps"
	) {
		const known = this.hooks.get(key);
		if (known !== undefined) return known;
		const number = this.declareCall(
			{ name: "", parameters, returns, isHook: isTape },
			shown,
			value,
			isTape
		);
		const name = `strict$${isTape ? "tape" : "call"}${number}`;
		this.hooks.set(key, name);
		return name;
	}

	/**
	 * @param {Crossing} crossing a type without items
	 * @returns {string} what reads one from the tape
	 */
	takeOf(crossing) {
		return `${this.hookOf(
			`take ${this.keyOf(crossing)}`,
			[],
			{ ...crossing, mode: "move" },
			"runtime.STRICT_TAKE()"
		)}()`;
	}

	/**
	 * @param {Crossing} crossing a type without items
	 * @returns {string} what writes one for dynamic code
	 */
	putOf(crossing) {
		return this.hookOf(
			`put ${this.keyOf(crossing)}`,
			[{ ...crossing, mode: "borrow" }],
			NOTHING,
			"runtime.STRICT_PUT()"
		);
	}

	/**
	 * @param {DataPlan} data what strict code has
	 * @returns {string} what tells the library where that is
	 */
	knowOf(data) {
		const isFunction = data.kind === "function";
		const text = isFunction ? "i32[]" : this.dataText(data);
		return this.hookOf(
			`know ${isFunction ? "function" : data.type}`,
			[{ ...INTEGER, text: `Borrowed<${text}>` }, INTEGER],
			NOTHING,
			isFunction
				? "runtime.STRICT_KEEP()"
				: data.kind === "record"
					? `KNOW_RECORD(${this.onTapes.push(data) - 1})`
					: "runtime.STRICT_KNOW()"
		);
	}

	/**
	 * Writes a strict function once in each file that needs it.
	 * @param {Target} target where it goes
	 * @param {string} does what it does, with the type's key
	 * @param {(name: string) => string} write writes it, given its name
	 * @returns {string} its name
	 */
	helperOf(target, does, write) {
		const known = target.made.get(does);
		if (known !== undefined) return known;
		const name = `strict$${does.slice(0, does.indexOf(" "))}${this.madeCount++}`;
		// Before it is written: one may call itself.
		target.made.set(does, name);
		target.code.push(write(name));
		return name;
	}

	/**
	 * @param {Target} target where strict code goes
	 * @param {Crossing} crossing a type
	 * @returns {string} what reads one from the tape
	 */
	readOf(target, crossing) {
		const { data, takesUndefined, takesNull } = crossing;
		if (data === undefined) return this.takeOf(crossing);
		const plain = { ...crossing, mode: undefined };
		const text = this.dataText(data);
		return `${this.helperOf(target, `read ${this.keyOf(crossing)}`, (name) => {
			if (data.kind === "either") {
				return this.writeRead(name, crossing, data);
			}
			const know = this.knowOf(data);
			const items = data.items.map((item) =>
				item.shape === undefined ? this.readOf(target, item) : ""
			);
			const count = `const count = ${this.takeOf(INTEGER)};`;
			const walk = "for (let i = 0; i < count; i++)";
			/** @type {string[]} */
			let lines;
			switch (data.kind) {
				case "function":
					lines = this.keptLines(target, data, know);
					break;
				case "array":
					lines = [
						`/** @type {Mutable<${text}>} */\nconst made = [];`,
						count,
						`${walk} made.push(${items[0]});`
					];
					break;
				case "map":
					lines = [
						`/** @type {Mutable<${text}>} */\nconst made = new Map();`,
						count,
						`${walk} {\nconst key = ${items[0]};\nmade.set(key, ${items[1]});\n}`
					];
					break;
				case "set":
					lines = [
						`/** @type {Mutable<${text}>} */\nconst made = new Set();`,
						count,
						`${walk} made.add(${items[0]});`
					];
					break;
				default: {
					const locals = items.map((item, i) => `const f${i} = ${item};`);
					lines = [
						...locals,
						`/** @type {${text}} */\nconst made = ${
							data.kind === "tuple"
								? `[${items.map((_item, i) => `f${i}`).join(", ")}]`
								: `{ ${data.names
										.map((field, i) => `${JSON.stringify(field)}: f${i}`)
										.join(", ")} }`
						};`
					];
				}
			}
			const isOptional = takesUndefined || takesNull;
			return `/**\n * @returns {${this.textOf(plain)}} what the tape has\n */\nfunction ${name}() {\n${[
				...(isOptional
					? [
							`if (${this.takeOf(INTEGER)} === 0) return ${takesNull ? "null" : "undefined"};`
						]
					: []),
				...lines,
				...(data.kind === "function"
					? []
					: [`${know}(made, 0);`, "return made;"])
			].join("\n")}\n}`;
		})}()`;
	}

	/**
	 * @param {string} name a function
	 * @param {Crossing} crossing what it reads from the tape: a number or boolean that may be one string too
	 * @param {DataPlan} data what that holds
	 * @returns {string} its code
	 */
	writeRead(name, crossing, { items, literal }) {
		const { takesUndefined, takesNull } = crossing;
		return `/**\n * @returns {${this.textOf(crossing)}} what the tape has\n */\nfunction ${name}() {\n${[
			`const what = ${this.takeOf(INTEGER)};`,
			...(takesUndefined || takesNull
				? [`if (what === 0) return ${takesNull ? "null" : "undefined"};`]
				: []),
			`if (what === 1) return ${JSON.stringify(literal)};`,
			`return ${this.takeOf(items[0])};`
		].join("\n")}\n}`;
	}

	/**
	 * @param {Target} target where strict code goes
	 * @param {DataPlan} data a function strict code keeps
	 * @param {string} know what tells the library which
	 * @returns {string[]} the statements that return a closure calling it
	 */
	keptLines(target, { items }, know) {
		const { shape } = items[0];
		const { parameters, returns } = /** @type {Shape} */ (shape);
		const names = parameters.map((_parameter, i) => `b${i}`);
		const text = this.dataText({
			kind: "function",
			type: "",
			items,
			names: []
		});
		const key = `kept ${text}`;
		const own = this.planCall(
			"a function strict code keeps",
			names,
			parameters,
			returns,
			true
		);
		const call = this.hookOf(
			key,
			[
				{ ...INTEGER, text: "Borrowed<i32[]>" },
				...flatten(parameters, returns).parameters
			],
			flatten(parameters, returns).returns,
			this.loanOf(own, "at", "runtime.STRICT_KEEP()(at, 1)", parameters),
			false
		);
		return [
			"const id = [0];",
			`${know}(id, 0);`,
			`return /** @type {Move<${text}>} */ (${this.closureOf(target, call, "id", parameters, returns)});`
		];
	}

	/**
	 * Writes the closure strict code calls a dynamic function by.
	 * @param {Target} target where it goes
	 * @param {string} callee what calls that one
	 * @param {string} first what says which that is
	 * @param {Crossing[]} parameters what it takes
	 * @param {Crossing} returns what it returns
	 * @returns {string} the closure
	 */
	closureOf(target, callee, first, parameters, returns) {
		const names = parameters.map((_parameter, i) => `b${i}`);
		const own = `${callee}(${[
			...(first === "" ? [] : [first]),
			...names.filter((_name, i) => parameters[i].data === undefined)
		].join(", ")})`;
		const isTaped =
			first === "id" ||
			[...parameters, returns].some(({ data }) => data !== undefined);
		const body = [
			// What gives the function back asks the closure for it: see `leaveFunction`.
			isTaped && first !== "" ? `${this.askOf(first === "id")}(${first});` : "",
			...parameters.flatMap((parameter, i) =>
				parameter.data === undefined
					? []
					: `${this.writeOf(target, parameter)}(${names[i]});`
			)
		].filter(Boolean);
		const after = parameters.flatMap((parameter, i) =>
			parameter.mode === "borrowMut" && parameter.data !== undefined
				? `${this.updateOf(target, parameter)}(${names[i]});`
				: []
		);
		if (body.length === 0 && returns.data === undefined) {
			return `(${names.join(", ")}) => ${own}`;
		}
		const isPlain = returns.data === undefined && returns.type !== "void";
		const call = isPlain ? `return ${own};` : `${own};`;
		return `(${names.join(", ")}) => {\n${[
			...body,
			// What the function wrote before it threw stays, as it does in Node.js.
			after.length === 0
				? call
				: `try {\n${call}\n} finally {\n${after.join("\n")}\n}`,
			...(returns.data === undefined
				? []
				: [`return ${this.readOf(target, returns)};`])
		].join("\n")}\n}`;
	}

	/**
	 * @param {boolean} isKept whether strict code keeps the function
	 * @returns {string} what tells which dynamic function a closure calls, when that is asked
	 */
	askOf(isKept) {
		const key = isKept ? "ask kept" : "ask lent";
		const known = this.hooks.get(key);
		if (known !== undefined) return known;
		const number = this.declareCall(
			{
				name: "",
				parameters: [
					{ ...INTEGER, ...(isKept && { text: "Borrowed<i32[]>" }) }
				],
				returns: NOTHING,
				asks: isKept ? "kept" : "lent"
			},
			"a function",
			"undefined"
		);
		this.hooks.set(key, `strict$call${number}`);
		return `strict$call${number}`;
	}

	/**
	 * @param {Target} target where strict code goes
	 * @param {Crossing} crossing a type with items
	 * @returns {string} the function that writes one it is lent for dynamic code
	 */
	writeOf(target, crossing) {
		const { takesUndefined, takesNull } = crossing;
		const data = /** @type {DataPlan} */ (crossing.data);
		if (data.kind === "function") {
			return this.hookOf(
				`put ${this.keyOf(crossing)}`,
				[{ ...data.items[0], takesUndefined, takesNull, mode: "borrow" }],
				NOTHING,
				"runtime.STRICT_PUT()"
			);
		}
		return this.helperOf(target, `write ${this.keyOf(crossing)}`, (name) => {
			const put = this.putOf(INTEGER);
			const items = data.items.map((item) =>
				item.data === undefined ? this.putOf(item) : this.writeOf(target, item)
			);
			if (data.kind === "either") {
				return `/**\n * @param {${this.textOf(crossing)}} value what goes over\n * @returns {void}\n */\nfunction ${name}(value) {\n${[
					...(takesUndefined || takesNull
						? [`if (${missing(crossing)}) {\n${put}(0);\nreturn;\n}`]
						: []),
					`if (value === ${JSON.stringify(data.literal)}) {\n${put}(1);\nreturn;\n}`,
					`${put}(2);`,
					`${items[0]}(value);`
				].join("\n")}\n}`;
			}
			/** @type {string[]} */
			let lines;
			switch (data.kind) {
				case "array":
					lines = [
						`${put}(value.length);`,
						`for (let i = 0; i < value.length; i++) ${items[0]}(value[i]);`
					];
					break;
				case "map":
					lines = [
						`${put}(value.size);`,
						`for (const [key, held] of value) {\n${items[0]}(key);\n${items[1]}(held);\n}`
					];
					break;
				case "set":
					lines = [
						`${put}(value.size);`,
						`for (const item of value) ${items[0]}(item);`
					];
					break;
				default:
					lines = items.map(
						(item, i) =>
							`${item}(value${
								data.kind === "record" && /^[A-Za-z_$]/.test(data.names[i])
									? `.${data.names[i]}`
									: `[${JSON.stringify(data.kind === "tuple" ? i : data.names[i])}]`
							});`
					);
			}
			return `/**\n * @param {${this.textOf({ ...crossing, mode: "borrow" })}} value what goes over\n * @returns {void}\n */\nfunction ${name}(value) {\n${[
				...(takesUndefined || takesNull
					? [
							`if (${missing(crossing)}) {\n${put}(0);\nreturn;\n}`,
							`${put}(1);`
						]
					: []),
				`${this.knowOf(data)}(value, 1);`,
				...lines
			].join("\n")}\n}`;
		});
	}

	/**
	 * @param {Target} target where strict code goes
	 * @param {Crossing} crossing a type with items
	 * @returns {string} the function that writes one for dynamic code and lets go of it
	 */
	giveOf(target, crossing) {
		return this.helperOf(target, `give ${this.keyOf(crossing)}`, (name) => {
			const text = this.textOf({ ...crossing, mode: undefined });
			// Given a parameter that owns it, what is only lent is refused.
			return `/**\n * @param {${text}} value what goes over\n * @returns {void}\n */\nfunction ${name}(value) {\n${this.writeOf(target, crossing)}(value);\n}`;
		});
	}

	/**
	 * @param {Target} target where strict code goes
	 * @param {Crossing} crossing a type with items
	 * @returns {string} the function that has one be what the tape has
	 */
	updateOf(target, crossing) {
		const { takesUndefined, takesNull } = crossing;
		const data = /** @type {DataPlan} */ (crossing.data);
		return this.helperOf(target, `update ${this.keyOf(crossing)}`, (name) => {
			const items =
				data.kind === "record" || data.kind === "tuple"
					? []
					: data.items.map((item) => this.readOf(target, item));
			const walk = "for (let i = 0; i < count; i++)";
			const count = `const count = ${this.takeOf(INTEGER)};`;
			/** @type {string[]} */
			let lines;
			switch (data.kind) {
				case "array":
					lines = [
						"value.length = 0;",
						count,
						`${walk} value.push(${items[0]});`
					];
					break;
				case "map":
					lines = [
						"value.clear();",
						count,
						`${walk} {\nconst key = ${items[0]};\nvalue.set(key, ${items[1]});\n}`
					];
					break;
				case "set":
					lines = ["value.clear();", count, `${walk} value.add(${items[0]});`];
					break;
				default:
					lines = data.items.map((item, i) => {
						const field = `value${
							data.kind === "record" && /^[A-Za-z_$]/.test(data.names[i])
								? `.${data.names[i]}`
								: `[${JSON.stringify(data.kind === "tuple" ? i : data.names[i])}]`
						}`;
						const absent = item.takesNull
							? "null"
							: item.takesUndefined
								? "undefined"
								: "";
						if (holdsItems(item) && absent === "") {
							return `${this.updateOf(target, item)}(${field});`;
						}
						// What it has of strict code's goes first: dynamic code may give it back.
						return `${
							absent !== "" && (holdsItems(item) || item.isInstance)
								? `${field} = ${absent};\n`
								: ""
						}${field} = ${this.readOf(target, item)};`;
					});
			}
			return `/**\n * @param {${this.textOf({ ...crossing, mode: "borrowMut" })}} value what was lent\n * @returns {void}\n */\nfunction ${name}(value) {\n${[
				...(takesUndefined || takesNull
					? [
							`if (${this.takeOf(INTEGER)} === 0 || ${missing(crossing)}) return;`
						]
					: []),
				...lines,
				`${this.knowOf(data)}(value, 0);`
			].join("\n")}\n}`;
		});
	}

	/**
	 * Writes what the library calls a dynamic function by, where something it
	 * takes or returns is on a tape.
	 * @param {number} plan the number of its plan, `-1` when nothing is
	 * @param {string} first the parameter that comes before those of the function, `""` for none
	 * @param {string} callee what is called
	 * @param {Crossing[]} parameters what that takes
	 * @returns {string} a function
	 */
	loanOf(plan, first, callee, parameters) {
		const names = parameters.flatMap(({ data }, i) =>
			data === undefined ? `a${i}` : []
		);
		const written = [...(first === "" ? [] : [first]), ...names].join(", ");
		let at = 0;
		const passed = parameters
			.map(({ data }, i) =>
				data === undefined ? `a${i}` : `state.values[${at++}]`
			)
			.join(", ");
		if (plan === -1) return `(${written}) => ${callee}(${passed})`;
		return `(${written}) => { const state = runtime.STRICT_LOAN()(${plan}); let given; try { given = ${callee}(${passed}); } catch (err) { runtime.STRICT_REPAY()(state, true); throw err; } return runtime.STRICT_REPAY()(state, false, given); }`;
	}

	/**
	 * Writes a strict function calling another, where each function it is given
	 * is a place on the stack, `0` for none, that a closure calls.
	 * @param {string} name its name
	 * @param {string} callee what it calls
	 * @param {Crossing[]} parameters what that takes
	 * @param {Crossing} returns what that returns
	 * @param {{ target: Target, first?: string, names?: string[], access?: string }} options where it goes, its first parameter, declared, the names dynamic code is told, and `"get"` or `"set"` where it is an accessor
	 * @returns {string} its code
	 */
	writeAdapter(
		name,
		callee,
		parameters,
		returns,
		{ target, first = "", names = [], access = "" }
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
			const { shape, data, mode } = crossing;
			if (data !== undefined) {
				const isWritten = mode === "borrowMut" && data.kind !== "function";
				const text = this.textOf({ ...crossing, mode: undefined });
				before.push(
					`${isWritten ? `/** @type {Mutable<${text}>} */\n` : ""}const c${i} = ${this.readOf(target, crossing)};`
				);
				if (isWritten) after.push(`${this.writeOf(target, crossing)}(c${i});`);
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
			return this.closureOf(
				target,
				`strict$call${number}`,
				`a${i}`,
				shape.parameters,
				shape.returns
			);
		});
		const give = returns.data === undefined ? "" : this.giveOf(target, returns);
		const run = (/** @type {number[]} */ left) => {
			const values = passed
				.map((text, i) =>
					left.includes(i)
						? parameters[i].takesNull
							? "null"
							: "undefined"
						: text
				)
				.join(", ");
			const call =
				access === ""
					? `${callee}(${values})`
					: access === "get"
						? callee
						: `${callee} = ${values}`;
			const given =
				give !== ""
					? `${give}(${call});`
					: returns.type === "void"
						? `${call};`
						: `return ${call};`;
			return after.length === 0
				? given
				: `try {\n${given}\n} finally {\n${after.join("\n")}\n}`;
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
		const result = give === "" ? this.textOf(returns) : "void";
		return `/**\n${lines.map((line) => ` * ${line}\n`).join("")} * @returns {${result}} what it returns\n */\nfunction ${name}(${taken.join(", ")}) {\n${[
			...before,
			branch(0, [])
		].join("\n")}\n}`;
	}

	/**
	 * Declares what a strict closure calls a dynamic function by.
	 * @param {Shape} shape what it takes and returns
	 * @param {string} name what an error calls it
	 * @returns {number} its number
	 */
	addCallback({ parameters, returns }, name) {
		const plan = this.planCall(
			name,
			parameters.map((_parameter, i) => `a${i}`),
			parameters,
			returns,
			true
		);
		return this.declareCall(
			{
				name: "",
				...flatten(parameters, returns),
				isCallback: true,
				...(plan !== -1 && { hasGlue: true })
			},
			name,
			plan === -1 ? "undefined" : this.loanOf(plan, "fn", "fn", parameters)
		);
	}

	/**
	 * Declares a dynamic function for strict code to call.
	 * @param {Crosser} crosser it, which is given its name
	 * @param {string} name what an error calls it
	 * @param {string} value it, on the dynamic side
	 * @param {boolean=} isTape whether it reads or writes a tape
	 * @param {string[]=} steps what declares it there
	 * @returns {number} its number
	 */
	declareCall(crosser, name, value, isTape = false, steps = this.steps) {
		const number = this.imported.length;
		const { parameters, returns, isCallback } = crosser;
		const own = `strict$${crosser.isHook === true ? "tape" : "call"}${number}`;
		crosser.name = own;
		this.imported.push(crosser);
		crosser.parameters = parameters.map((parameter) =>
			this.withInvoker(parameter)
		);
		const isPlaced = isCallback === true;
		this.callbacks.push(
			`/**\n${isPlaced ? " * @param {i32} place where it is\n" : ""}${parameters
				.map(
					(parameter, i) =>
						` * @param {${this.textOf(parameter)}} a${i} an argument\n`
				)
				.join(
					""
				)} * @returns {${this.textOf(returns)}} what it returns\n */\nfunction ${own}(${[
				...(isPlaced ? ["place"] : []),
				...parameters.map((_parameter, i) => `a${i}`)
			].join(", ")}) {\n\tthrow new Error("");\n}`
		);
		steps.push(
			`runtime.STRICT_IMPORT()(${number}, ${JSON.stringify(name)}, ${JSON.stringify(wordsOf(returns))}, ${value}${isTape ? ", true" : ""});`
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
		this.givenFunctions.add(shape.type);
		if (number === undefined) {
			number = this.exported.length;
			this.invokerOf.set(key, number);
			const { parameters, returns } = shape;
			/** @type {Crosser} */
			const crosser = {
				name: `strict$${number}`,
				...flatten(parameters, returns),
				isInvoker: true
			};
			this.exported.push(crosser);
			const list = parameters.map((_parameter, i) => `a${i}`);
			this.invokers.push(
				this.writeAdapter(`strict$${number}`, "self", parameters, returns, {
					target: this.invokerTarget,
					first: `@param {${key}} self a function`,
					names: list
				})
			);
			const name = "a function of strict code";
			this.steps.push(
				`runtime.STRICT_INVOKER()(${number}, (index, frame, state) => (${list.join(
					", "
				)}) => { if (!state.isLent) runtime.STRICT_REFUSE()("a function strict code lent for a call is called after it"); ${this.callOf(
					number,
					name,
					list,
					list,
					{ parameters, returns, first: ["index", "frame"], calls: true }
				)} });`,
				this.register(
					number,
					name,
					flatNames(parameters, list),
					crosser.parameters
				)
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
					target: this.targets[place],
					names
				})
			);
		}
		return number;
	}

	/**
	 * Writes a dynamic function strict code takes, where something it takes or
	 * returns is on a tape.
	 * @param {Target} target where it goes
	 * @param {{ name: string, local: string, head: string }} taken its name, the one the dynamic side has it by, and its declaration
	 * @param {{ parameters: Crossing[], returns: Crossing }} shape what it takes and returns
	 * @param {string[]} steps what the file standing for the strict one does
	 * @returns {void}
	 */
	addTaken(target, { name, local, head }, { parameters, returns }, steps) {
		const names = parameters.map((_parameter, i) => `a${i}`);
		const plan = this.planCall(name, names, parameters, returns, true);
		const number = this.declareCall(
			{ name: "", ...flatten(parameters, returns) },
			name,
			this.loanOf(plan, "", local, parameters),
			true,
			steps
		);
		const closure = this.closureOf(
			target,
			`strict$call${number}`,
			"",
			parameters,
			returns
		);
		const tags = head
			.slice(0, head.indexOf("function "))
			.replace(/\} a(\d+) an argument/g, "} b$1 an argument");
		target.code.push(`${tags}function ${name}${closure.replace(" =>", "")}`);
	}

	/**
	 * @param {Crossing} crossing a type
	 * @returns {string | null} a value of it that is filled later, `null` when there is none
	 */
	emptyOf({ type, data, shape, isInstance, takesUndefined, takesNull }) {
		if (takesNull) return "null";
		if (takesUndefined) return "undefined";
		if (isInstance || shape !== undefined) return null;
		if (data === undefined) {
			if (type === "NonZeroI32") return "1";
			return type === "string" ? '""' : type === "bool" ? "false" : "0";
		}
		switch (data.kind) {
			case "either":
				return JSON.stringify(data.literal);
			case "array":
				return "[]";
			case "map":
				return "new Map()";
			case "set":
				return "new Set()";
			case "record":
			case "tuple": {
				const items = data.items.map((item) => this.emptyOf(item));
				if (items.includes(null)) return null;
				return data.kind === "tuple"
					? `[${items.join(", ")}]`
					: `{ ${data.names
							.map((name, i) => `${JSON.stringify(name)}: ${items[i]}`)
							.join(", ")} }`;
			}
			default:
				return null;
		}
	}

	/**
	 * Writes a constant strict code takes of a dynamic file, and what fills it.
	 * @param {Target} target where it goes
	 * @param {{ name: string, local: string, type: string, empty: string }} taken its name, the one the dynamic side has it by, its type, and what it is at first
	 * @param {Crossing} crossing its type
	 * @param {string[]} steps what the file standing for the strict one does
	 * @returns {string} the name of the function that fills it
	 */
	addFilled(target, { name, local, type, empty }, crossing, steps) {
		const number = this.exported.length;
		const own = `strict$${number}`;
		this.exported.push({
			name: own,
			parameters: [],
			returns: NOTHING,
			adapter: own
		});
		target.code.push(
			`/** @type {Mutable<${type}>} */\nconst ${name} = ${empty};`,
			`/**\n * @returns {void}\n */\nfunction ${own}() {\n${this.updateOf(target, crossing)}(${name});\n}`
		);
		steps.push(
			`(() => { ${this.callOf(number, name, [local], [name], {
				parameters: [{ ...crossing, mode: "borrow" }],
				returns: NOTHING,
				calls: false
			})} })();`,
			`runtime.STRICT_CONSTANT()(${local});`
		);
		return own;
	}

	/**
	 * Adds what gives dynamic code a constant of a strict file.
	 * @param {number} place the file's place
	 * @param {string} local its name there
	 * @param {Crossing} crossing its type
	 * @returns {string} an expression that is the constant, for a dynamic file
	 */
	addConstant(place, local, crossing) {
		const number = this.exported.length;
		const own = `strict$${number}`;
		const { data } = crossing;
		const isView = VIEW_KINDS.has(crossing.type);
		this.exported.push({
			name: own,
			parameters: [],
			returns: data === undefined && !isView ? crossing : NOTHING,
			adapter: own
		});
		this.addTo(
			place,
			own,
			data === undefined && !isView
				? `/**\n * @returns {${this.textOf(crossing)}} the constant\n */\nfunction ${own}() {\nreturn ${local};\n}`
				: `/**\n * @returns {void}\n */\nfunction ${own}() {\n${isView ? this.putOf(crossing) : this.writeOf(this.targets[place], crossing)}(${local});\n}`
		);
		const call = `(() => { ${this.callOf(number, local, [], [], {
			parameters: [],
			returns: crossing,
			calls: false
		})} })()`;
		if (isView) {
			const plan =
				this.calls.push({
					owner: local,
					names: [],
					shapes: [],
					modes: [],
					result: this.placeOf(crossing),
					calls: false,
					isSeen: false,
					isCompared: false
				}) - 1;
			return `runtime.STRICT_CONSTANT()(runtime.STRICT_LEAVE()(runtime.STRICT_ENTER()(${plan}, []), false, runtime.strict${number}()))`;
		}
		return data === undefined ? call : `runtime.STRICT_CONSTANT()(${call})`;
	}

	/**
	 * @param {number} place the place of a strict function's file
	 * @param {Crossing[]} parameters what it takes
	 * @returns {boolean} whether dynamic code may run while it does
	 */
	callsBack(place, parameters) {
		return (
			this.calling.has(place) ||
			parameters.some(({ shape, data, isHost }) => {
				if (shape !== undefined || isHost === true) return true;
				return (
					data !== undefined &&
					findIn({ ...NOTHING, data }, (each) =>
						each.data !== undefined && each.data.kind === "function"
							? "calls"
							: ""
					) !== ""
				);
			})
		);
	}

	/**
	 * @param {number} number a strict function's number
	 * @param {string} owner its name
	 * @param {string[]} values what is passed, each a variable or, for no copy, an expression
	 * @param {string[]} names its parameters' names
	 * @param {{ parameters: Crossing[], returns: Crossing, calls: boolean, first?: string[] }} shape what it takes and returns, whether dynamic code may run while it does, and what comes first
	 * @returns {string} the statements that call it for a dynamic file
	 */
	callOf(
		number,
		owner,
		values,
		names,
		{ parameters, returns, calls, first = [] }
	) {
		const hosts = parameters.flatMap(({ type, isHost }, i) => {
			if (isHost !== true) return [];
			if (!this.usedHosts.has(type)) this.usedHosts.set(type, false);
			return i;
		});
		if (hosts.length > 0) {
			// Read in place while the call runs: the library has it by a number.
			const own = hosts
				.map(
					(i) =>
						`h${i} = runtime.STRICT_HOLD()(${JSON.stringify(owner)}, ${JSON.stringify(names[i])}, ${values[i]}, ${absentOf(parameters[i])});`
				)
				.join(" ");
			const inner = this.callOf(
				number,
				owner,
				values.map((value, i) => (hosts.includes(i) ? `h${i}` : value)),
				names,
				{
					parameters: parameters.map((crossing) =>
						crossing.isHost === true ? INTEGER : crossing
					),
					returns,
					calls,
					first
				}
			);
			const ends = [...hosts].reduceRight(
				(after, i) =>
					`try { runtime.STRICT_LET_GO()(h${i}); } finally { ${after} }`,
				""
			);
			return `let ${hosts.map((i) => `h${i} = 0`).join(", ")}; try { ${own} ${inner} } finally { ${ends} }`;
		}
		const passed = values.filter(
			(_value, i) => parameters[i].data === undefined
		);
		const call = `runtime.strict${number}(${[...first, ...passed].join(", ")})`;
		const plan = this.planCall(owner, names, parameters, returns, calls);
		if (plan === -1) return `return ${call};`;
		const taped = values.filter(
			(_value, i) => parameters[i].data !== undefined
		);
		return `const state = runtime.STRICT_ENTER()(${plan}, [${taped.join(", ")}]); let given; try { given = ${call}; } catch (err) { runtime.STRICT_LEAVE()(state, true); throw err; } return runtime.STRICT_LEAVE()(state, false, given);`;
	}

	/**
	 * Has dynamic code read an array where an instance has it, through a proxy of
	 * `library/strict-values.js`, and adds what writes one.
	 * @param {number} place the place of the file of the instance's class
	 * @param {Crossing} crossing a type
	 * @returns {Crossing | null} it as that, `null` when it is no array, or holds what has no such reader
	 */
	listIn(place, crossing) {
		const { data, takesUndefined, takesNull } = crossing;
		if (data === undefined || data.kind !== "array") return null;
		const [given] = data.items;
		const inner = given.data === undefined ? null : this.listIn(place, given);
		if (
			given.shape !== undefined ||
			(given.data !== undefined && inner === null)
		) {
			return null;
		}
		const { type } = data;
		/** @type {Crossing} */
		const shown = { type, takesUndefined, takesNull, isInstance: true };
		if (this.lists.has(type)) return shown;
		const number = this.lists.size;
		this.lists.set(type, number);
		const item = inner === null ? { ...given, mode: undefined } : inner;
		const field = this.fields.length;
		this.fields.push({ kind: -1, className: "", name: "[]", crossing: item });
		const text = `MutablyBorrowed<${this.dataText(data)}>`;
		const title = "an array of strict code";
		/** @type {Crossing} */
		const self = {
			type,
			takesUndefined: false,
			takesNull: false,
			isInstance: true,
			mode: "borrowMut",
			text
		};
		// A number is written whoever reads the array, as one in a field is.
		const isNumber = item.isInstance !== true && item.type !== "string";
		const write = (
			/** @type {[string, Crossing][]} */ parameters,
			/** @type {string} */ body,
			/** @type {boolean} */ isTouched
		) => {
			const own = `strict$${this.exported.length}`;
			const crossings = [
				{ ...self, isTouched },
				...parameters.map(([, each]) => each)
			];
			this.steps.push(
				this.register(
					this.exported.length,
					title,
					["this", ...parameters.map(([name]) => name)],
					crossings
				)
			);
			this.exported.push({
				name: own,
				parameters: crossings,
				returns: NOTHING,
				adapter: own
			});
			this.addTo(
				place,
				own,
				`/**\n * @param {${text}} self an array\n${parameters
					.map(
						([name, each]) =>
							` * @param {${this.textOf(each)}} ${name} an argument\n`
					)
					.join("")} * @returns {void}\n */\nfunction ${own}(${[
					"self",
					...parameters.map(([name]) => name)
				].join(", ")}) {\n${body}\n}`
			);
			return `(...values) => runtime.strict${this.exported.length - 1}(${[
				"values[0]",
				...parameters.map((_parameter, i) => `values[${i + 1}]`)
			].join(", ")})`;
		};
		const writers =
			inner === null
				? [
						write(
							[
								["at", INTEGER],
								["value", item]
							],
							"self[at] = value;",
							isNumber
						),
						write([["value", item]], "self.push(value);", false)
					]
				: ["undefined", "undefined"];
		const cut = write([["count", INTEGER]], "self.length = count;", false);
		this.steps.push(
			`runtime.STRICT_LIST_PLAN()(${number}, ${field}, ${[...writers, cut].join(", ")});`
		);
		return shown;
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
		return "";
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
		const { parents } = this;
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
	 * @param {string} name a class
	 * @returns {boolean} whether a dynamic file has that name anywhere
	 */
	isMentioned(name) {
		const mention = new RegExp(
			`(?<![\\w$])${name.replace(/\$/g, "\\$")}(?![\\w$])`
		);
		return this.units.some(
			({ code, isStrict }) => !isStrict && mention.test(code)
		);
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
			const uncompiled = this.uncompiled.get(this.units[place].file);
			// One no dynamic file names is made by strict code alone.
			if (
				uncompiled !== undefined &&
				!(isMade && this.isMentioned(className))
			) {
				return {
					call: () =>
						refusing(
							`\`${shown}\` does not enter a dynamic file: \`${className}\` has a method the strict compiler refuses, ${uncompiled}`
						)
				};
			}
			const shape = this.shapeOf(signature, declared, place, method);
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
						isMade
							? `new ${className}`
							: `self.${method.replace(/^[gs]et:/, "")}`,
						parameters,
						returns,
						{
							first: isMade
								? ""
								: `@param {MutablyBorrowed<${className}>} self an instance`,
							target: this.targets[place],
							names: declared.parameters,
							access: /** @type {RegExpExecArray} */ (
								/^(?:([gs]et):)?/.exec(method)
							)[1]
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
					this.callOf(number, shown, values, declared.parameters, {
						parameters,
						returns,
						calls: this.callsBack(place, parameters),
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
			const isRaw = [className, ...ancestorsOf(className, facts)].some((each) =>
				facts.rawFields.has(`${each}.${field}`)
			);
			const found = isRaw ? null : this.crossingOf(type);
			if (isEitherAbsent(found)) {
				narrowed(
					/** @type {Crossing} */ (found),
					this.flowOf().kindsOf([`field:${field}`])
				);
			}
			const list =
				found === null || isEitherAbsent(found)
					? null
					: this.listIn(place, found);
			const number = this.fields.length;
			const crossing =
				list !== null
					? list
					: found === null ||
						  found.shape !== undefined ||
						  found.data !== undefined ||
						  isEitherAbsent(found)
						? null
						: found;
			this.fields.push({ kind, className, name: field, crossing });
			const shown = `\`${field}\` of \`${className}\``;
			if (crossing === null) {
				return `runtime.STRICT_FIELD()(${number}, ${kind}, ${JSON.stringify(
					field
				)}, undefined, ${JSON.stringify(
					`${shown} does not enter a dynamic file: it is ${
						type === null
							? "of a type the checker cannot read"
							: `\`${recordShape(type)}\``
					}, and ${
						found !== null && found.data !== undefined
							? "a field holding a map, a set, a record or an array of them is for the class's own methods: what one side wrote there, the other would not see"
							: `only ${CROSS}`
					}`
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
			if (list !== null) {
				const value = /** @type {Crossing} */ (found);
				value.mode = "move";
				const why = this.refusedData(value, { isShared: true });
				const title = `${className}.${field}`;
				const busy = JSON.stringify(`${shown} is in use by strict code`);
				if (why !== "") {
					return `runtime.STRICT_FIELD()(${number}, ${kind}, ${JSON.stringify(field)}, () => { ${refusing(`${shown} cannot be written: ${why}`)} }, ${busy});`;
				}
				this.exported.push({
					name: own,
					parameters: [self],
					returns: NOTHING,
					adapter: own
				});
				this.addTo(
					place,
					own,
					this.writeAdapter(own, `self.${field}`, [value], NOTHING, {
						target: this.targets[place],
						first: `@param {MutablyBorrowed<${className}>} self an instance`,
						names: ["value"],
						access: "set"
					})
				);
				return `runtime.STRICT_FIELD()(${number}, ${kind}, ${JSON.stringify(
					field
				)}, (self, value) => { ${this.callOf(
					writer,
					title,
					["value"],
					["value"],
					{
						parameters: [value],
						returns: NOTHING,
						calls: false,
						first: ["self"]
					}
				)} }, ${busy});\n${this.register(writer, title, ["this"], [self])}`;
			}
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
		return {
			parameters: [],
			defaults: [],
			isPlain: true,
			isArrow: false,
			returned: { isHeld: false, names: [] }
		};
	}

	/**
	 * @param {number} place a file's place
	 * @param {string} name a class of it
	 * @returns {{ place: number, name: string, own: StrictClass }[] | null} it and each strict class it extends, the first one first, `null` when it is no class of errors
	 */
	errorChainOf(place, name) {
		/** @type {{ place: number, name: string, own: StrictClass }[]} */
		const chain = [];
		for (;;) {
			const file = /** @type {StrictFile} */ (
				this.strict.get(this.units[place].file)
			);
			const own = file.classes.get(name);
			if (own === undefined) {
				const from = file.imports.get(name);
				const { requires } = this.units[place];
				const at = from && requires && requires.get(from.request);
				if (from === undefined || at === undefined) {
					return chain.length > 0 && ERRORS.has(name) ? chain : null;
				}
				const taken = this.strict.get(this.units[at].file);
				const exported =
					taken && taken.exports.find(([each]) => each === from.name);
				if (!exported || exported[1] === null) return null;
				place = at;
				[, name] = exported;
				continue;
			}
			if (chain.some((each) => each.own === own)) return null;
			chain.unshift({ place, name, own });
			const extended = EXTENDS_REGEXP.exec(own.text);
			if (extended === null) return null;
			[, name] = extended;
		}
	}

	/**
	 * Gives both sides the classes of errors strict code has, where an error's
	 * name and message do not say all of it.
	 * @param {(unit: Unit) => Facts} factsOf what the checker knows of a file
	 * @param {Set<string>} shown those dynamic code has as they are written, by place and name
	 * @param {string[][]} steps what each file's stand-in does, which is added to
	 * @returns {ErrorPlan[]} them, by their numbers
	 */
	addErrors(factsOf, shown, steps) {
		const isMade = this.imported.some(({ isHook }) => isHook !== true);
		const found = this.units.flatMap((unit, place) => {
			const file = unit.isStrict ? this.strict.get(unit.file) : undefined;
			if (file === undefined) return [];
			return [...file.classes.keys()].flatMap((name) => {
				const chain = this.errorChainOf(place, name);
				if (chain === null) return [];
				const facts = factsOf(unit);
				const types = facts.classes.get(name) || new Map();
				return shown.has(`${place}:${name}`) ||
					isMade ||
					[...types.keys()].some(
						(field) => field !== "name" && field !== "message"
					)
					? { place, name, chain, facts, types }
					: [];
			});
		});
		/** @type {ErrorPlan[]} */
		const plans = [];
		/** @type {Map<number, string[]>} */
		const stubs = new Map();
		for (const [
			number,
			{ place, name, chain, facts, types }
		] of found.entries()) {
			const makings = chain.flatMap(({ own }) => own.making || []);
			const isPlain = makings.every((making) => making.isPlain);
			const isBare =
				makings.length > 0 &&
				makings[0].passed !== null &&
				makings[0].passed.length === 0;
			// A field set again keeps its place.
			const order = new Set(
				isPlain
					? makings.flatMap(({ sets }) => sets.map((set) => set.name))
					: [...types.keys()].filter((field) => field !== "message")
			);
			const fields = [...order].map((field) => {
				const shownAs = `\`${field}\` of an error of \`${name}\``;
				const crossing = this.crossingOf(types.get(field) || null);
				if (isEitherAbsent(crossing)) {
					narrowed(
						/** @type {Crossing} */ (crossing),
						this.flowOf().kindsOf([`field:${field}`])
					);
				}
				const crosses =
					crossing !== null &&
					crossing.data === undefined &&
					crossing.shape === undefined &&
					crossing.isInstance !== true &&
					!VIEW_KINDS.has(crossing.type) &&
					!isEitherAbsent(crossing);
				const late = !isPlain
					? "its constructor does not set each field once, one after another"
					: crosses
						? undefined
						: `\`${field}\` of it is no number, string or boolean`;
				const why = !isPlain
					? `${shownAs} does not enter a dynamic file: ${late}`
					: crosses
						? undefined
						: `${shownAs} does not enter a dynamic file: only numbers, strings and booleans of an error do`;
				return { field, shownAs, crossing, late, why };
			});
			const unsent = fields.find(({ why }) => why !== undefined);
			const [maker] = chain.filter(({ own }) => own.making !== null).slice(-1);
			const signature =
				maker === undefined
					? undefined
					: facts.signatures.get(`${maker.name}.constructor`);
			const blanks = (signature === undefined ? [] : signature.parameters).map(
				(type) => blankOf(type || "")
			);
			const why = !isMade
				? ""
				: unsent !== undefined
					? `strict code may catch one dynamic code throws, and ${unsent.late}`
					: signature === undefined || blanks.includes("")
						? "strict code may catch one dynamic code throws, and its constructor takes what it cannot be given to make it again"
						: "";
			/** @type {ErrorPlan} */
			const plan = {
				place,
				name,
				depth: chain.length,
				makes: isMade && why === "" ? `strict$make$${number}` : "",
				tells: `strict$tell$${number}`,
				why
			};
			plans.push(plan);
			const tellNumber = this.hookOf(
				"tell a number",
				[{ ...INTEGER, mode: "borrow" }],
				NOTHING,
				"runtime.STRICT_TELL()"
			);
			const sent = fields.filter(({ why: each }) => each === undefined);
			const told = sent.flatMap(({ field, crossing }) =>
				field === "message"
					? []
					: `${this.hookOf(
							`tell ${this.keyOf(/** @type {Crossing} */ (crossing))}`,
							[{ .../** @type {Crossing} */ (crossing), mode: "borrow" }],
							NOTHING,
							"runtime.STRICT_TELL()"
						)}(error.${field});`
			);
			const code = [
				`/**\n * @param {Borrowed<Error>} error an error that leaves strict code\n * @returns {boolean} whether it is one of \`${name}\`, which the library is told of\n */\nfunction ${plan.tells}(error) {\nif (error instanceof ${name}) {\n${tellNumber}(${number});\n${told.join("\n")}\nreturn true;\n}\nreturn false;\n}`
			];
			if (plan.makes !== "") {
				const { own } = /** @type {{ own: StrictClass }} */ (maker);
				const { passed, sets } = /** @type {Making} */ (own.making);
				const { parameters } = /** @type {Declared} */ (
					own.members.get("constructor")
				);
				const locals = fields.map(({ field, shownAs, crossing }, i) =>
					field === "message"
						? `const f${i} = message;`
						: `const f${i} = ${this.hookOf(
								`told ${number} ${field}`,
								[
									{ ...INTEGER, mode: "borrow" },
									{ ...INTEGER, mode: "borrow" }
								],
								{ .../** @type {Crossing} */ (crossing), mode: "move" },
								"runtime.STRICT_TOLD()",
								true,
								shownAs
							)}(${i}, ${number});`
				);
				const values = parameters.map((parameter, i) => {
					const set = sets.find(({ from }) => from === parameter);
					if (set !== undefined) return `f${[...order].indexOf(set.name)}`;
					return makings.length === 1 &&
						passed !== null &&
						passed[0] === parameter
						? "message"
						: blanks[i];
				});
				code.push(
					`/**\n * @param {string} message its message\n * @returns {Error} the error\n */\nfunction ${plan.makes}(message) {\n${locals.join("\n")}\n/** @type {Mutable<${name}>} */\nconst error = new ${name}(${values.join(", ")});\nerror.message = message;\n${fields
						.map(({ field }, i) => `error.${field} = f${i};`)
						.join(
							"\n"
						)}\nreturn error;\n}\nmodule.exports.${plan.makes} = ${plan.makes};`
				);
			}
			this.addTo(place, plan.tells, code.join("\n"));
			const above = chain.length > 1 ? chain[chain.length - 2] : undefined;
			const parent =
				above === undefined || above.place === place
					? -1
					: found.findIndex(
							(each) => each.place === above.place && each.name === above.name
						);
			const registered = `runtime.STRICT_THROWN()(${number}, ${name}, ${JSON.stringify(
				fields.map(({ field, why: each }) => ({ name: field, refused: each }))
			)}, ${isBare}, ${parent});`;
			if (shown.has(`${place}:${name}`)) {
				steps[place].push(registered);
				continue;
			}
			const stub = stubs.get(place) || [];
			if (stub.length === 0) stubs.set(place, stub);
			const base =
				above === undefined
					? /** @type {RegExpExecArray} */ (
							EXTENDS_REGEXP.exec(chain[0].own.text)
						)[1]
					: above.place === place
						? above.name
						: "Error";
			stub.push(`class ${name} extends ${base} {}`, registered);
		}
		for (const [place, stub] of stubs) {
			steps[place].push(`{\n${stub.join("\n")}\n}`);
		}
		return plans;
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
		const calls = new Set(code.match(/\bstrict\$(?:call|tape)\d+\b/g));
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
		// A record that holds itself has no type but its name.
		for (const [name, { file: from }] of this.recursive) {
			if (from === file || !new RegExp(`\\b${name}\\b`).test(code)) continue;
			const own = this.units.find((unit) => unit.file === file);
			// Its own code imports the name where it has it.
			if (own !== undefined && new RegExp(`\\b${name}\\b`).test(own.code)) {
				continue;
			}
			lines.push(`/** @import { ${name} } from "${requestFor(file, from)}" */`);
		}
		return lines.join("\n");
	}

	/**
	 * @param {string} type a record
	 * @returns {boolean} whether the files written here can name it: one that holds itself needs the one file declaring its name
	 */
	isNamed(type) {
		const named = RECURSIVE_REGEXP.exec(type);
		if (named === null) return true;
		const [, name, other] = named;
		if (other !== undefined) return false;
		if (this.recursive.has(name)) return true;
		const declares = new RegExp(`@typedef\\s[^@]*\\}\\s+${name}\\b`);
		const files = this.units.filter(
			({ isStrict, code }) => isStrict === true && declares.test(code)
		);
		if (files.length !== 1) return false;
		this.recursive.set(name, files[0]);
		return true;
	}
}

/**
 * @param {Crossing[]} parameters what a function takes
 * @param {Crossing} returns what it returns
 * @returns {boolean} whether dynamic code reaches it through a function written for it
 */
const isAdapted = (parameters, returns) =>
	returns.data !== undefined ||
	parameters.some(
		({ shape, data }) => shape !== undefined || data !== undefined
	);

/**
 * @param {Crossing} crossing a function
 * @returns {Crossing} it as one strict code keeps past the call
 */
const keptFunction = ({ type, takesUndefined, takesNull, shape }) => ({
	type: "data",
	takesUndefined,
	takesNull,
	data: {
		kind: "function",
		type: "function",
		items: [{ type, takesUndefined: false, takesNull: false, shape }],
		names: []
	}
});

/**
 * @param {Crossing[]} parameters what a function takes
 * @param {string[]} names its parameters' names
 * @returns {string[]} the name of each parameter `flatten` gives
 */
const flatNames = (parameters, names) =>
	names.filter((_name, i) => parameters[i].data === undefined);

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
	ERRORS,
	EXTENDS_REGEXP,
	FIELD_ORDER,
	INTEGERS,
	LIST_KINDS,
	NUMBER_TYPES,
	Surface,
	VIEW_KINDS,
	flatNames,
	flatten,
	isEitherAbsent,
	leftOut,
	notCrossing,
	parametersOf,
	requestFor,
	wordsOf
};
