/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Compiles a JavaScript file in ironclad's subset to a WebAssembly module, with
 * Binaryen as the backend. Each top-level function is lowered to a control-flow
 * graph of basic blocks, which Binaryen's Relooper turns into structured code;
 * a construct the compiler does not handle yet is refused with its location.
 */

const fs = require("fs");
const path = require("path");
const syntax = require("../../lib/javascript/syntax");
const { threadBranches } = require("./dynamic/branches");
const {
	convert,
	isExternal,
	isTypeScript,
	locationsOf,
	readImportedTypes,
	readSource,
	withRedirects
} = require("./externals");
const {
	GIVEN_MARK,
	programGenerics,
	withCopies,
	withGenerics
} = require("./generics");
const { HEAP_START, UNTOUCHED } = require("./heap");
const { DROP_METHOD, implementedClass, withImplBlocks } = require("./impls");
const { instantiate } = require("./instantiate");
const { BITS, LOW, STRING, VALUE } = require("./maps");
const {
	CELL_FIELD_REGEXP,
	RAW_FIELD_REGEXP,
	compiledValues,
	fieldMarker,
	typeMarkers
} = require("./markers");
const { MAXIMUM_PAGES } = require("./memory");
const {
	BORROWS,
	CELL_ITSELF,
	CHANGES,
	CHANGES_LENT,
	FILLS,
	FREES_ITEMS,
	FREES_PLACE,
	LETS_GO,
	LOCAL,
	MOVES,
	MUTATES,
	PLACE,
	REPLACES,
	checkModuleState,
	filledStates
} = require("./module-state");
const { MUTATORS, mutatingMethods } = require("./mutability");
const { foldConstants, regexpProgram } = require("./regexp-program");
const { staticMethodNamed } = require("./static-methods");
const { jsdocBefore, loadTimeClasses, onceStatics } = require("./statics");
const {
	LINKED_READ,
	linkedReadFiles,
	linkedStepFiles,
	withLinkedSteps
} = require("./steps");
const { CHARACTERS, LITERAL, TO_END } = require("./strings");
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
	boxedPointersIn,
	entryOf,
	floatLiteralOf,
	isBitsAcross,
	isBoolLiteral,
	isFloatHeld,
	listElement,
	literalFloatBits,
	optionalBase,
	optionalOf,
	slotOf,
	unionLiteralOf,
	unwrapped
} = require("./type-text");
const {
	ARRAY_ELEMENTS,
	CALLBACK_METHODS,
	CELL_FIELDS,
	CLOSURE,
	DOUBLES,
	ERRORS_FILE,
	GLOBAL_CONSTANTS,
	MATCH,
	MODULE_EXPORT,
	NUMBER_TYPES,
	UNION_CLASSES,
	charCodeLiteral,
	checkSubset,
	emptyFacts,
	exportedFunction,
	exportsOf,
	foldedTableType,
	forgetGenerics,
	functionOf,
	importOf,
	isStackTraceLimit,
	isValueType,
	keepsParameter,
	mapTypes,
	preludeOf,
	rawTargetOf,
	recordShape,
	rereadFiles,
	setElement,
	withoutCells
} = require("./typecheck");

const { Field, Flag, NodeType, Part } = syntax.parser;
const JavascriptSourceProcessor = syntax.SourceProcessor;

/** @import { JavascriptPath } from "../../lib/javascript/syntax-parser.js" */
/** @import { CompiledModule, HostImport, ParameterDefault, SharedClass } from "./instantiate.js" */
/** @import { StateFill, StateLoan, StateReturns } from "./module-state.js" */
/** @import { OnceStatics } from "./statics.js" */
/** @import { Facts, ParameterMode, Problem, Signature, Specialization } from "./typecheck.js" */
/** @typedef {typeof import("binaryen").default} Binaryen */
/** @typedef {import("binaryen").default.Module} BinaryenModule */
/** @typedef {number} ExpressionRef */

/**
 * @typedef {object} CompileOptions
 * @property {string[]=} stubs functions, `name` or `Class.method`, that may stay refused although reached: each traps when called
 * @property {boolean=} sourceMap whether to map the module's code back to each statement's line, for a profiler
 * @property {boolean=} keepNames whether the module names its functions, for a profile or to link more code to it
 * @property {Map<string, string>=} redirects by `redirectKey` of `externals.js`, the file declaring what a strict file takes of a dynamic one
 * @property {boolean=} linksReads whether what code reads of a file a function requires, `getEditor().settle`, is linked in: set where the program is found to need it
 * @property {Set<string>=} lenders each function lending what it returns that a file compiled before its own calls, `file\0name`
 * @property {Set<string>=} leftOutTables each module-level table a refused function makes, `file\0name`: left out, as one its own code refuses is
 * @property {string[]=} counts the types of function whose values are counted, as a closure of one that the program keeps owns what it captured; a missing one is found, at the cost of building twice
 * @property {Trial=} trial set to only find what is refused, and build no module
 * @property {Exposure=} exposure what of the program's classes a dynamic file reaches
 * @property {Set<string>=} careful the files, by path, whose functions compute what Node.js does or give up, with an error whose payload is `0`
 */

/**
 * The classes whose instances dynamic files hold: see `dynamic/boundary.js`.
 * @typedef {object} Exposure
 * @property {string[]} classes them, by name
 * @property {ExposedMethod[]} methods the methods the module exports
 * @property {string} keeper the file whose `keepInstance` is asked before an instance is freed, and tells whether it stays
 */

/**
 * @typedef {object} ExposedMethod
 * @property {string} name the export's name
 * @property {string} className the class of its receiver
 * @property {string} method the method, `get:name` for an accessor
 */

/**
 * @typedef {object} ExposedReceiver
 * @property {boolean} lends whether what it returns stays its owner's
 * @property {boolean} mutates whether it takes its receiver mutably
 */

/**
 * What the module says of an exposed class.
 * @typedef {object} ExposedClass
 * @property {string} drop the export that lets go of an instance
 * @property {[string, number | null][]} members itself and each class that extends it, with the number in an instance's first word, `null` for a class alone
 * @property {number | null} holders where a counted instance counts its holders, `null` for any other
 * @property {boolean} isStatic whether its instances live as long as the program, uncounted
 * @property {Map<string, { offset: number, type: string | null }>} fields its fields
 */

/**
 * What refuses, of the files a report is about.
 * @typedef {object} Trial
 * @property {Set<string>} files their absolute paths; of any other, only the top-level code is lowered
 * @property {Map<string, FileTrial>} found what was refused in each
 * @property {TrialCalls=} calls what calls what, set where the trial is given one to fill
 */

/**
 * What a program's functions call, each by the name it has in the module.
 * @typedef {object} TrialCalls
 * @property {Map<string, string>} files each file's path, by what its functions' names start with
 * @property {Map<string, string[]>} calls what each function calls
 * @property {string[]} always those that run whatever else does: the top-level code, and what is called through the table
 * @property {Map<string, string>} refused each that is refused, with the first thing said of it
 */

/**
 * @typedef {object} FileTrial
 * @property {Problem[]} problems where it breaks a rule of the subset
 * @property {{ start: number, text: string }[]} refused what the compiler refused, with its place as text too
 * @property {Map<string, string>} classes each class it left out, and why
 * @property {number[]} lowered where each function it tried to lower starts
 */

/**
 * @typedef {object} Block
 * @property {ExpressionRef[]} code what it runs, in order
 * @property {Terminator | null} terminator how it ends, `null` while it is being filled
 * @property {OwnershipEvent[]} events what it does with owning bindings, in order, for the borrow check
 */

/**
 * @typedef {object} OwnershipEvent
 * @property {"use" | "move" | "capture" | "init" | "release"} kind whether the binding is read or lent, moved out, taken by a `Move<F>` closure that ends with its function, given a new value, or let go at its scope's end
 * @property {number} index its local
 * @property {string} name its name, for messages
 * @property {number} start where
 */

/**
 * @typedef {{ kind: "jump", target: Block } | { kind: "branch", condition: ExpressionRef, ifTrue: Block, ifFalse: Block } | { kind: "switch", index: ExpressionRef, targets: Map<Block, number[]>, fallback: Block } | { kind: "return", value: ExpressionRef | null } | { kind: "unreachable" }} Terminator
 */

/**
 * @typedef {object} Binding
 * @property {number} index its local's index, `-1` for a global
 * @property {string} type its type
 * @property {string | null} global its global's name, `null` for a local
 * @property {boolean} owned whether it owns a typed array or instance, released when its scope ends
 * @property {"value" | "own" | "borrow" | "borrowMut"} mode a number or boolean, an owner, or a shared or mutable borrow
 * @property {boolean} mutable whether it is declared `Mutable<T>`, so what it owns can be written
 * @property {string} name its name, for messages
 * @property {number} start where it is declared, where a missed drop is reported
 * @property {LiftedClosure=} closure the closure it names, called by it and never read
 * @property {boolean=} raw whether it copies a raw pointer of module state, whose borrows go unchecked as in `unsafe`
 * @property {string[]=} cells the `RefCell<T>` a pattern named, Rust's `&RefCell<T>`: each use borrows what it holds anew
 * @property {Signature=} names for a `const` given a function by its name, that function's signature, with the lifetimes its type leaves out
 * @property {string=} aliasOf for a `const` given a function lending back a field or a parameter, that function's name: a call of it calls that
 * @property {number=} once for a function value or closure typed `FnOnce<F>`, as in Rust, how deep the function declaring it is: a call moves it
 * @property {boolean=} using whether `using` declares it: its `[Symbol.dispose]()` runs at its scope's end, so it never moves out
 */

/**
 * @typedef {object} LiftedClosure
 * @property {string} name its function's name
 * @property {Signature} signature its signature
 * @property {number} level its definer's depth: `0` for a top-level function
 * @property {Set<Binding>} reads the declared variables it, or a closure it calls, may read
 * @property {number} node the function
 * @property {boolean} isCallback whether no name declares it, so only a function value calls it
 * @property {LiftedClosure[]} closures the closures around it that it names
 * @property {Map<string, Binding>} writes each place it writes of the functions around it, `list` or `scope.items`, with what that starts from
 * @property {Set<Binding>} consumes the `FnOnce<F>` functions around it that it calls or hands on: it may then run once itself
 * @property {Set<Binding>} taken the owners it takes over, being a `Move<F>`: what it reads of them is its own
 * @property {Map<string, Binding | null>} lends each place of the functions around it that what it returns keeps borrowed, with what that starts from, `null` for `this`
 */

/**
 * What a new instance, or one a call returns, keeps borrowed.
 * @typedef {object} Lending
 * @property {number} arg what is lent
 * @property {string | null} place the place it is, `null` for a new value
 * @property {boolean} isMutable whether it is kept as a `MutablyBorrowed<T, "a">`
 */

/**
 * A captured variable's slot, in the frame of the function declaring it.
 * @typedef {object} Home
 * @property {number} level that function's depth
 * @property {number} offset where in its frame
 */

/**
 * What a top-level function and every closure inside it share.
 * @typedef {object} ClosureTree
 * @property {Map<Binding, Home>} homes each captured variable's slot, by its binding or a closure's copy of it
 * @property {Map<Binding, Binding>} origins each copy's declared binding
 * @property {() => number} reserveThis where `this` is kept in the top-level function's frame, for closures passed as values
 * @property {number} thisOffset that slot, `-1` until one is
 */

/**
 * A place lent to a name.
 * @typedef {object} PlaceLoan
 * @property {string} place the place, `list` or `this.items`
 * @property {string} named the name, `""` for a loop's
 * @property {Map<string, Binding>} scope the scope declaring the name
 * @property {Map<string, Binding> | null} from the scope declaring what the place starts from
 * @property {(at: number) => boolean} lentAt whether the name is used after a point
 * @property {boolean} mutable whether it is lent as Rust's `&mut T`, so no one else reads it either
 */

/**
 * A `try` block being lowered: an error thrown in it resumes at its handler.
 * @typedef {object} TryRegion
 * @property {number} id its number, what the handler local holds while it runs
 * @property {Block} handler where an error resumes
 * @property {number} outer the region around it, `0` for none
 * @property {number} loops how many loops are around it
 * @property {Binding[]} owned the owning locals declared in it, released when an error leaves it
 * @property {Block} entry the block it starts in, or goes on in past a `return`
 * @property {number} from the first of that block's events in it
 * @property {number} blocks how many blocks the function had then
 */

/**
 * The part of a block a `try` protects, an error in which resumes at its handler.
 * @typedef {object} ProtectedSpan
 * @property {Block} handler the handler
 * @property {number} from the first of the block's events in it
 * @property {number} to the first past it
 */

/**
 * @typedef {object} ClosureContext
 * @property {string} key its signature's key
 * @property {LiftedClosure} lifted the closure
 * @property {ClosureTree} tree what it shares with the functions around it
 * @property {Map<string, Binding>} captures what it reads of the functions around it, by name
 * @property {boolean} mutatesThis whether the method it is in may write `this`
 */

/**
 * @typedef {object} Lowered
 * @property {ExpressionRef} expression its code
 * @property {string} type its type
 * @property {boolean=} fresh whether it is a new string reference, which its user owns
 * @property {TextLoan=} loan the call lending it, when the function may return a stored string as it is
 */

/**
 * @typedef {object} Operand
 * @property {string} type its type
 * @property {boolean} literal whether it is a number literal, which takes the other operand's type
 * @property {number | bigint=} value a literal's value, where known
 * @property {(as: string) => ExpressionRef} emit its code, converted to a type
 * @property {number=} node where it is written, for an expression
 */

/** @type {Map<number, string>} */
const NODE_TYPE_NAMES = new Map(
	Object.keys(NodeType).map((name) => [
		NodeType[/** @type {keyof typeof NodeType} */ (name)],
		name
	])
);

// Each integer type that a WebAssembly `i32` holds, by its width.
/** @type {Map<string, number>} */
const SMALL_INTEGER_BITS = new Map([
	["i8", 8],
	["u8", 8],
	["i16", 16],
	["u16", 16],
	["i32", 32],
	["NonZeroI32", 32],
	["u32", 32]
]);

const UNSIGNED = new Set(["u8", "u16", "u32", "u64"]);

/**
 * @param {string} type an integer type of 32 bits or fewer
 * @returns {[number, number]} the least and greatest value it holds
 */
const integerRange = (type) => {
	const bits = /** @type {number} */ (SMALL_INTEGER_BITS.get(type));
	return UNSIGNED.has(type)
		? [0, 2 ** bits - 1]
		: [-(2 ** (bits - 1)), 2 ** (bits - 1) - 1];
};

// A named group's opening, `(?<name>`, not a lookbehind's.
const NAMED_GROUP_REGEXP = /\(\?<(?![=!])/;

const COMPARISONS = new Set(["<", ">", "<=", ">=", "===", "!=="]);

const BITWISE = new Set(["|", "&", "^", "<<", ">>"]);

// What a JavaScript `Math` function of one `f64` is, as a WebAssembly operator.
const MATH_UNARY = new Set(["sqrt", "abs", "floor", "ceil", "trunc"]);

const TO_INT32 = "ironclad.toInt32";

// The file whose functions compile to memory instructions.
const MEMORY_FILE = path.join(__dirname, "memory.js");

// The allocator, compiled into each program that allocates, its names prefixed.
const HEAP_FILE = path.join(__dirname, "heap.js");
const HEAP_PREFIX = "ironclad.heap.";

// The strings runtime, compiled into each program that uses strings.
const STRINGS_FILE = path.join(__dirname, "strings.js");
const STRINGS_PREFIX = "ironclad.strings.";

// The arrays runtime, compiled into each program that uses `Array<T>`.
const ARRAYS_FILE = path.join(__dirname, "arrays.js");
const ARRAYS_PREFIX = "ironclad.arrays.";
// An absent function value: its table index, the high word, is never all ones.
const ABSENT_FUNCTION = -1;
// What a careful function repeats a string to at most, in units, and the most
// digits a number is written with: past the latter, Node.js throws.
const LONGEST_REPEATED = BigInt(2 ** 26);
const MOST_DIGITS = 100;
// The table index of a function or an array that holds the array, which no function has.
const ARRAY_VARIANT = BigInt("0xfffffffe00000000");
// The global standing for V8's `Error.stackTraceLimit`.
const STACK_TRACE_LIMIT = "ironclad.stackTraceLimit";

// The hash tables runtime, compiled into each program that uses `Map` or `Set`.
const MAPS_FILE = path.join(__dirname, "maps.js");
const MAPS_PREFIX = "ironclad.maps.";

// The regular expressions runtime, compiled into each program that runs one beyond a class.
const REGEXPS_FILE = path.join(__dirname, "regexps.js");
const REGEXPS_PREFIX = "ironclad.regexps.";

// Numbers as text, compiled into each program that writes or reads one.
const NUMERALS_FILE = path.join(__dirname, "numerals.js");
const NUMERALS_PREFIX = "ironclad.numerals.";

// A `throw` outside a comment's own line.
const THROWS = /^(?!\s*(?:\*|\/[/*])).*\bthrow\b/m;

// The module the functions of a dynamic file a strict one requires are imported from.
const EXTERNAL_MODULE = "ironclad.external";

// What the dynamic mode's runtime calls of the module it is linked into.
const DYNAMIC_PREFIX = "ironclad.dynamic.";

// The number types `toString()` writes: every one.
const TEXT_NUMBERS = new Set([
	"i8",
	"i16",
	"i32",
	"NonZeroI32",
	"i64",
	"u8",
	"u16",
	"u32",
	"u64",
	"f32",
	"f64"
]);

// `Number`'s tests of a number, each giving a `bool`.
const NUMBER_TESTS = new Set([
	"isFinite",
	"isInteger",
	"isNaN",
	"isSafeInteger"
]);

// What `exec` and `match` give, compiled into each program that reads a match.
const MATCHES_FILE = path.join(__dirname, "matches.js");
const MATCHES_PREFIX = "ironclad.matches.";

// Each runtime file a compiled file may `require`, by the prefix of its names.
/** @type {Map<string, string>} */
const RUNTIME_FILES = new Map([
	[HEAP_FILE, HEAP_PREFIX],
	[STRINGS_FILE, STRINGS_PREFIX],
	[ARRAYS_FILE, ARRAYS_PREFIX],
	[MAPS_FILE, MAPS_PREFIX],
	[REGEXPS_FILE, REGEXPS_PREFIX],
	[MATCHES_FILE, MATCHES_PREFIX],
	[NUMERALS_FILE, NUMERALS_PREFIX]
]);

// The helpers a typed array compiles to: allocating one, and an element's address.
const NEW_ARRAY = "ironclad.newArray";
// Why what code reads of a file a function requires is refused.
const UNLINKED_READ =
	"what a function reads of a file it requires is a function, a class or a constant of one that compiles before it";

// Before a field's name in a function's effects, the string it held let go: as
// its object is freed, as a constructor writes a new object's, or as one is written.
const FREES = "frees ";
const STARTS = "starts ";
const WRITES = "writes ";
// What they name reading a module-level constant or table as, before its global.
const READS = "reads ";
// `find8` and the like of `memory.js`, as SIMD scans.
const FIND8 = "ironclad.find8";
const FIND16 = "ironclad.find16";
const FIND_PAIR8 = "ironclad.findPair8";
const FIND_PAIR16 = "ironclad.findPair16";
// `stringScanClass` of `strings.js`, 16 one-byte units a step.
const SCAN_CLASS = "ironclad.scanClass";
const ELEMENT = "ironclad.element";

/**
 * @param {string | null} type a type
 * @returns {string | null} its key type when it is a `Map<K, V>`, its element type when a `Set<T>`, else `null`
 */
const keyOf = (type) => {
	const mapped = mapTypes(type);
	return mapped === null ? setElement(type) : mapped.key;
};

/**
 * @param {string} type a map or set type
 * @returns {string | null} its value type, `null` for a set
 */
const tableValueOf = (type) => {
	const mapped = mapTypes(type);
	return mapped === null ? null : mapped.value;
};

/**
 * @param {string} type a typed array's type
 * @returns {number} the shift from an index to its byte offset
 */
const shiftOf = (type) => {
	const element = ARRAY_ELEMENTS.get(type);
	return element === "u8" || element === "i8"
		? 0
		: element === "u16" || element === "i16"
			? 1
			: 2;
};

/**
 * @param {BinaryenModule} module the module
 * @param {Binaryen} binaryen Binaryen
 */
const addArrayHelpers = (module, binaryen) => {
	const get = (/** @type {number} */ index) =>
		module.local.get(index, binaryen.i32);
	// (length, shift): a block of `4 + length << shift` bytes, its length first, zeroed.
	module.addFunction(
		NEW_ARRAY,
		binaryen.createType([binaryen.i32, binaryen.i32]),
		binaryen.i32,
		[binaryen.i32, binaryen.i32, binaryen.i32],
		module.block(
			null,
			[
				// A negative length or one past 1 GiB traps, as JavaScript throws.
				module.if(
					module.i32.gt_u(
						get(0),
						module.i32.shr_u(module.i32.const(1 << 30), get(1))
					),
					module.unreachable()
				),
				module.local.set(3, module.i32.shl(get(0), get(1))),
				module.local.set(4, module.i32.load(0, 4, module.i32.const(UNTOUCHED))),
				module.local.set(
					2,
					module.call(
						`${HEAP_PREFIX}allocate`,
						[module.i32.add(get(3), module.i32.const(4))],
						binaryen.i32
					)
				),
				module.if(module.i32.eqz(get(2)), module.unreachable()),
				module.i32.store(0, 4, get(2), get(0)),
				// Memory never used is zero already, and stays untouched until written.
				module.local.set(
					4,
					module.i32.sub(get(4), module.i32.add(get(2), module.i32.const(4)))
				),
				module.if(
					module.i32.gt_s(get(4), module.i32.const(0)),
					module.memory.fill(
						module.i32.add(get(2), module.i32.const(4)),
						module.i32.const(0),
						module.select(module.i32.lt_u(get(4), get(3)), get(4), get(3))
					)
				),
				get(2)
			],
			binaryen.i32
		)
	);
	// (array, index, shift): the element's address; out of bounds traps, as Rust panics.
	module.addFunction(
		ELEMENT,
		binaryen.createType([binaryen.i32, binaryen.i32, binaryen.i32]),
		binaryen.i32,
		[],
		module.block(
			null,
			[
				module.if(
					module.i32.ge_u(get(1), module.i32.load(0, 4, get(0))),
					module.unreachable()
				),
				module.i32.add(
					module.i32.add(get(0), module.i32.const(4)),
					module.i32.shl(get(1), get(2))
				)
			],
			binaryen.i32
		)
	);
};

/**
 * @param {RegExp} regexp a regular expression
 * @returns {{ bits: number[], beyond: boolean, sticky: boolean } | null} its class as 128 bits for ASCII and one for the rest, when it is one class to test with, `/[…]/`, or a sticky run of one to scan with, `/[…]*\/y`
 */
const oneClassOf = (regexp) => {
	const found = /^\[(\^?)([\0-\x7F]*)\](\*?)$/.exec(regexp.source);
	const sticky = regexp.flags === "y";
	if (
		found === null ||
		(regexp.flags !== "" && !sticky) ||
		(found[3] === "*") !== sticky
	) {
		return null;
	}
	const oneClass = new RegExp(`^[${found[1]}${found[2]}]$`);
	const bits = [0, 0, 0, 0];
	for (let unit = 0; unit < 128; unit++) {
		if (oneClass.test(String.fromCharCode(unit))) {
			bits[unit >> 5] |= 1 << (unit & 31);
		}
	}
	// The units past ASCII, which an escape such as `\\u0080-\\uFFFF` names in
	// ASCII text: one bit holds them only when the class takes all or none.
	let past = 0;
	for (let unit = 128; unit < 0x10000; unit++) {
		if (oneClass.test(String.fromCharCode(unit))) past++;
	}
	if (past !== 0 && past !== 0x10000 - 128) return null;
	return { bits, beyond: past !== 0, sticky };
};

/**
 * @param {string} source a program file
 * @returns {string[]} each field a method gives a closure reading its own `this`, `Class.field`
 */
const selfFieldsOf = (source) => {
	/** @type {string[]} */
	const found = [];
	if (!/this\.[\w$]+\s*=[^;]*?=>/.test(source)) return found;
	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} node a node
	 * @returns {boolean} whether `this` is read in it, outside a function with one of its own
	 */
	const readsThis = (site, node) =>
		site.type(node) === NodeType.ThisExpression ||
		(site.type(node) !== NodeType.FunctionExpression &&
			site.type(node) !== NodeType.FunctionDeclaration &&
			[...site.children(node)].some((child) => readsThis(site, child)));
	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} node a node
	 * @returns {boolean} whether a closure in it reads the `this` around it
	 */
	const givesClosure = (site, node) =>
		site.type(node) === NodeType.ArrowFunctionExpression
			? readsThis(site, node)
			: [...site.children(node)].some((child) => givesClosure(site, child));
	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} node a node
	 * @param {string} className the class around it, `""` outside one
	 */
	const visit = (site, node, className) => {
		let owner = className;
		if (site.type(node) === NodeType.ClassDeclaration) {
			owner = site.name(site.field(0, Field.id, node));
		} else if (
			site.type(node) === NodeType.AssignmentExpression &&
			owner !== ""
		) {
			const left = site.field(0, Field.left, node);
			if (
				site.type(left) === NodeType.MemberExpression &&
				!site.flag(Flag.computed, left) &&
				site.type(site.field(0, Field.object, left)) ===
					NodeType.ThisExpression &&
				givesClosure(site, site.field(0, Field.right, node))
			) {
				found.push(
					`${owner}.${site.name(site.field(0, Field.property, left))}`
				);
			}
		}
		for (const child of site.children(node)) visit(site, child, owner);
	};
	new JavascriptSourceProcessor()
		.use({
			[NodeType.Program]: (site) => {
				for (const statement of statementsOf(site)) visit(site, statement, "");
			}
		})
		.process(source, { sourceType: "script" });
	return found;
};

/** Closures that capture are kept past their functions: the program is built once more, counting values of their types. */
class KeepsClosure extends Error {
	/**
	 * @param {string[]} types their function types
	 */
	constructor(types) {
		super("a program keeping closures counts function values");
		/** @type {string[]} */
		this.types = types;
	}
}

/**
 * Tables a program makes as it starts by functions that are refused.
 */
class RefusedTables extends Error {
	/**
	 * @param {string[]} tables each, `file\0name`
	 */
	constructor(tables) {
		super("a table is made by a function that is refused");
		/** @type {string[]} */
		this.tables = tables;
	}
}

/** @typedef {Map<string, { code: string, problems: Problem[], facts: Facts }>} Checks what the checker found of each file, by its path, with the source it read */

/**
 * Functions lending what they return, called by code compiled before them,
 * which took each result for its own.
 */
class LendsLater extends Error {
	/**
	 * @param {string[]} lenders each, `file\0name`
	 */
	constructor(lenders) {
		super("a function is called before it is known to lend what it returns");
		/** @type {string[]} */
		this.lenders = lenders;
	}
}

/**
 * A construct the compiler refuses, with where it is.
 */
class Refusal extends Error {
	/**
	 * @param {string} message what is refused
	 * @param {number} start where
	 */
	constructor(message, start) {
		super(message);
		this.start = start;
	}
}

/**
 * @param {JavascriptPath} site the path at the program
 * @returns {number[]} the program's statements, directives left out
 */
const statementsOf = (site) => {
	const program = site.node;
	/** @type {number[]} */
	const statements = [];
	const count = site.fieldCount(Field.body, program);
	for (let i = 0; i < count; i++) {
		const statement = site.field(i, Field.body, program);
		if (statement !== 0 && site.textOf(Part.directive, statement) === null) {
			statements.push(statement);
		}
	}
	return statements;
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} node a node
 * @returns {string} the key `Facts` records it by
 */
const rangeKey = (site, node) => `${site.start(node)}:${site.end(node)}`;

/**
 * @param {string} operator a binary operator
 * @param {number} left its left operand
 * @param {number} right its right one
 * @returns {number | null} what JavaScript computes, `null` for an operator constants do not use
 */
const foldNumbers = (operator, left, right) => {
	switch (operator) {
		case "|":
			return left | right;
		case "&":
			return left & right;
		case "^":
			return left ^ right;
		case "<<":
			return left << right;
		case ">>":
			return left >> right;
		case ">>>":
			return left >>> right;
		case "+":
			return left + right;
		case "-":
			return left - right;
		case "*":
			return left * right;
		case "/":
			return left / right;
		default:
			return null;
	}
};

/**
 * @param {string} type a constant's type
 * @param {number | bigint | null} value what it is computed as
 * @returns {boolean} whether the type holds it as it is: `7 / 2` is no `i32`
 */
const holdsConstant = (type, value) => {
	if (!SMALL_INTEGER_BITS.has(type) || typeof value !== "number") return true;
	const [least, greatest] = integerRange(type);
	return Number.isInteger(value) && value >= least && value <= greatest;
};

/**
 * @param {string} operator a binary operator
 * @param {bigint} left its left operand
 * @param {bigint} right its right one
 * @returns {bigint | null} what JavaScript computes, `null` for an operator constants do not use
 */
const foldBigints = (operator, left, right) => {
	switch (operator) {
		case "|":
			return left | right;
		case "&":
			return left & right;
		case "^":
			return left ^ right;
		case "<<":
			return left << right;
		case ">>":
			return left >> right;
		case "+":
			return left + right;
		case "-":
			return left - right;
		case "*":
			return left * right;
		default:
			return null;
	}
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} fn a function
 * @param {Refusal[]} refused where a default the boundary cannot give goes
 * @param {Signature} signature its signature
 * @returns {ParameterDefault[]} each parameter's default
 */
const defaultsOf = (site, fn, refused, { made, parameters }) => {
	/** @type {ParameterDefault[]} */
	const found = [];
	const count = site.fieldCount(Field.params, fn);
	for (let i = 0; i < count; i++) {
		const parameter = site.field(i, Field.params, fn);
		if (site.type(parameter) !== NodeType.AssignmentPattern) {
			found.push(null);
			continue;
		}
		const value = site.field(0, Field.right, parameter);
		if (
			site.type(value) === NodeType.ObjectExpression &&
			site.fieldCount(Field.properties, value) === 0
		) {
			found.push("object");
		} else if (
			site.type(value) === NodeType.Literal &&
			typeof site.value(value) === "number"
		) {
			found.push(/** @type {number} */ (site.value(value)));
		} else if (
			made !== undefined &&
			made[i] === true &&
			parameters[i] === "string | undefined"
		) {
			// A string's default the function makes itself where it is given `undefined`.
			found.push(null);
		} else {
			found.push(null);
			refused.push(
				new Refusal("a default is a number or `{}` for now", site.start(value))
			);
		}
	}
	return found;
};

/**
 * @param {string} type a checker type
 * @param {Binaryen} binaryen Binaryen
 * @returns {number} the WebAssembly type that holds it
 */
const wasmType = (type, binaryen) => {
	if (type === "void") return binaryen.none;
	// A `T | undefined` of a number keeps a value its `T` never holds for `undefined`.
	const base = optionalBase(type);
	if (base !== null) {
		if (isFloatHeld(base)) return binaryen.f64;
		return OPTIONAL_INTEGERS.has(base) ||
			base.startsWith("(") ||
			arrayOrFunctionOf(base) !== null
			? binaryen.i64
			: binaryen.i32;
	}
	// A function value: its table index above its frame's pointer; or an array in its place.
	if (type.startsWith("(") || arrayOrFunctionOf(type) !== null) {
		return binaryen.i64;
	}
	if (type === "i64" || type === "u64") return binaryen.i64;
	if (type === "f32") return binaryen.f32;
	// A number union with a string: one NaN-boxed double.
	if (type === "f64" || boxedOf(type) !== null) return binaryen.f64;
	return binaryen.i32;
};

// The table of functions passed as values.
const TABLE = "ironclad.table";

/**
 * @param {string | null} type a type
 * @returns {boolean} whether a value of it is held as one of several types, perhaps absent
 */
const isBoxed = (type) =>
	type !== null && boxedOf(unwrapped(type) || type) !== null;
// Deeper than any list in a list: a borrow of all a place holds.
const DEEPEST = 64;

// What a getter a copy for JavaScript reads returns: a string, a boolean or a 32-bit number.
const COPIED_RETURNS = new Set([
	"string",
	"string | undefined",
	"bool",
	"i8",
	"i16",
	"i32",
	"u8",
	"u16",
	"u32",
	"f32",
	"f64"
]);

/**
 * @param {string} type a `bool | undefined`, a boolean union with a string, or that may be `undefined`
 * @returns {number} the value of its `undefined`, or of its string: 2, or 3
 */
const absentBool = (type) => (/^bool \| "[^"]*"$/.test(type) ? 3 : ABSENT_BOOL);

/**
 * @param {string} type a `T | undefined`, or a number union with a string
 * @returns {bigint} the bits of its `undefined`, or of its string
 */
const absentFloatBits = (type) => {
	const text = floatLiteralOf(type);
	return text === null ? ABSENT_FLOAT_BITS : literalFloatBits(text);
};
// What `throw` throws: a pointer to an instance of `Error` or a class extending it.
const ERROR_TAG = "ironclad.error";

// How deep the host's calls nest, which `instantiate` tells, and what frees the
// module state a nested call replaced, run once the outermost ends.
const DEPTH = "ironclad.depth";
const ENTER = "ironclad.enter";

// What counts one holder of a function value more, and one fewer, the last
// freeing a kept closure's frame with what it captured.
const FUNCTION_RETAIN = "ironclad.function.retain";
const FUNCTION_RELEASE = "ironclad.function.release";
// What stands for a kept closure in a program not counting function values.
const KEEPS = "ironclad.function.keeps";
// Where a kept closure's frame starts in its block, past its count of holders.
const KEPT_FRAME = 8;
const FLUSH = "ironclad.flush";

/**
 * @param {string} source a regular expression's pattern
 * @returns {number} how many groups it captures, as Node.js counts them
 */
const groupCount = (source) =>
	// Without `u`, Annex B reads every pattern valid under it, with the same groups.
	/** @type {RegExpExecArray} */ (new RegExp(`${source}|`).exec("")).length - 1;

/**
 * Adds `find8`, `find16`, `findPair8` and `findPair16` of `memory.js`, each
 * comparing 16 bytes per step.
 * @param {BinaryenModule} module the module
 * @param {Binaryen} binaryen Binaryen
 */
const addFindHelpers = (module, binaryen) => {
	const { i32 } = binaryen;
	const get = (/** @type {number} */ index) => module.local.get(index, i32);
	for (const [name, shift, units] of /** @type {const} */ ([
		[FIND8, 0, 1],
		[FIND16, 1, 1],
		[FIND_PAIR8, 0, 2],
		[FIND_PAIR16, 1, 2]
	])) {
		const lanes = 16 >> shift;
		// Parameters: address, count, each unit. Locals: the index, the match mask.
		const index = 2 + units;
		const mask = 3 + units;
		const at = () =>
			module.i32.add(
				get(0),
				module.i32.shl(get(index), module.i32.const(shift))
			);
		const lane = shift === 0 ? module.i8x16 : module.i16x8;
		// Which places hold unit `i` of what is looked for, that many units on.
		const holds = (/** @type {number} */ i) =>
			lane.eq(module.v128.load(i << shift, 1, at()), lane.splat(get(2 + i)));
		const matches = lane.bitmask(
			units === 1 ? holds(0) : module.v128.and(holds(0), holds(1))
		);
		module.addFunction(
			name,
			binaryen.createType([i32, i32, ...(units === 1 ? [i32] : [i32, i32])]),
			i32,
			[i32, i32],
			module.block(
				null,
				[
					// The last step reads past the end, where the heap leaves room, and what
					// it finds there is no match.
					module.loop(
						"vector",
						module.block(null, [
							module.if(
								module.local.tee(mask, matches, i32),
								module.return(
									// The condition is read last.
									module.select(
										module.i32.lt_s(get(index), get(1)),
										module.local.tee(
											index,
											module.i32.add(get(index), module.i32.ctz(get(mask))),
											i32
										),
										module.i32.const(-1)
									)
								)
							),
							module.local.set(
								index,
								module.i32.add(get(index), module.i32.const(lanes))
							),
							module.br("vector", module.i32.lt_s(get(index), get(1)))
						])
					),
					module.i32.const(-1)
				],
				i32
			)
		);
	}
};

/**
 * A string read from a field or an array and used without a reference of its
 * own, unless something that runs until it ends may let the stored one go.
 * @typedef {object} TextLoan
 * @property {string} flag the global saying whether a reference is taken
 * @property {string[]} places where it is stored: a field's name, or `[]` and an array's
 * @property {string=} lender the function returning it, whose places these are
 * @property {boolean} outlived whether the object holding it cannot be freed before the loan ends
 * @property {boolean} rooted whether that object outlives the call, so the string may be returned as it is
 * @property {string[]} events what its function calls and lets go of, in order
 * @property {number} from where in them it starts
 * @property {number=} to where it ends, the function's end when left out
 * @property {boolean} kept whether a reference is taken whatever runs
 * @property {() => boolean} captured whether a closure reads it too, perhaps later
 */

/**
 * A function returning only stored strings.
 * @typedef {object} TextLender
 * @property {string[]} places where they are stored
 * @property {TextLoan[]} loans the loans it passes on, each to need no reference
 */

/**
 * @param {string} place where a string is stored, as `TextLoan` names it
 * @param {boolean} outlived whether its object cannot be freed or built anew
 * @returns {string[]} each effect letting go of a string stored there
 */
const releasesOf = (place, outlived) => {
	// An array not known by a name may be any, so its writes reach each.
	if (place === "[]") return [`${WRITES}[]*`];
	if (place.startsWith("[]")) return [WRITES + place, `${WRITES}[]`];
	return outlived
		? [WRITES + place]
		: [WRITES + place, STARTS + place, FREES + place];
};

/**
 * Decides each loan once every function is lowered: a flag for each, `1` where
 * a call or a write between its start and its end lets a string of its place go.
 * @param {BinaryenModule} module the module
 * @param {Binaryen} binaryen Binaryen
 * @param {TextLoan[]} loans every loan of the program
 * @param {Map<string, TextLender>} lenders each function lending what it returns, those that cannot taken out
 * @param {Map<string, string[]>} effects each function's calls and what it lets go of
 */
const addLoanFlags = (module, binaryen, loans, lenders, effects) => {
	const flag = (/** @type {string} */ name, /** @type {boolean} */ value) =>
		module.addGlobal(
			name,
			binaryen.i32,
			false,
			module.i32.const(value ? 1 : 0)
		);
	/** @type {Map<string, Set<string>>} */
	const causes = new Map();
	for (const [name, events] of effects) {
		for (const event of events) {
			let from = causes.get(event);
			if (from === undefined) {
				from = new Set();
				causes.set(event, from);
			}
			from.add(name);
		}
	}
	/** @type {Map<string, Set<string>>} */
	const known = new Map();
	/**
	 * @param {string} place where a string is stored
	 * @param {boolean} outlived whether its object cannot be freed
	 * @returns {Set<string>} each effect and function that may let it go
	 */
	const reachingOf = (place, outlived) => {
		const key = `${outlived} ${place}`;
		let reaching = known.get(key);
		if (reaching === undefined) {
			reaching = new Set(releasesOf(place, outlived));
			for (const event of reaching) {
				for (const name of causes.get(event) || []) reaching.add(name);
			}
			known.set(key, reaching);
		}
		return reaching;
	};
	/**
	 * @param {TextLoan} loan a loan
	 * @param {string[]} places where its string is stored
	 * @returns {boolean} whether the stored one may go before it ends
	 */
	const mayGo = ({ captured, events, from, outlived, to }, places) =>
		captured() ||
		places.some((place) => {
			const reaching = reachingOf(place, outlived);
			return events
				.slice(from, to)
				.some((event) => event === STARTS + place || reaching.has(event));
		});
	for (const [name, { loans: passed }] of lenders) {
		if (passed.some((loan) => mayGo(loan, loan.places))) lenders.delete(name);
	}
	for (const loan of loans) {
		const { lender } = loan;
		if (lender === undefined) {
			flag(loan.flag, mayGo(loan, loan.places));
			continue;
		}
		const lent = lenders.get(lender);
		// What a function not lending returns is a reference already.
		const held = lent === undefined || loan.kept || mayGo(loan, lent.places);
		flag(loan.flag, held && lent !== undefined);
		flag(`${loan.flag}.held`, held);
	}
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} node what a module-level table is made of
 * @returns {boolean} whether making it runs no code of the program: literals, names, and arrays, sets and maps of them
 */
const holdsLiterals = (site, node) => {
	switch (site.type(node)) {
		case NodeType.Literal:
		case NodeType.Identifier:
			return true;
		case NodeType.MemberExpression:
			return (
				!site.flag(Flag.computed, node) &&
				site.type(site.field(0, Field.object, node)) === NodeType.Identifier
			);
		case NodeType.NewExpression:
			return (
				site.type(site.field(0, Field.callee, node)) === NodeType.Identifier &&
				/^(?:Map|Set)$/.test(site.name(site.field(0, Field.callee, node))) &&
				[...site.children(node)].every((child) => holdsLiterals(site, child))
			);
		case NodeType.ArrayExpression:
		case NodeType.BinaryExpression:
		case NodeType.UnaryExpression:
			return [...site.children(node)].every((child) =>
				holdsLiterals(site, child)
			);
		default:
			return false;
	}
};

/**
 * Says of each module-level table of literals whether the program reads it.
 * @param {BinaryenModule} module the module
 * @param {Binaryen} binaryen Binaryen
 * @param {{ table: string, events: string[], from: number, to: number }[]} tables each table, with where in a start function's effects it is made
 * @param {Map<string, string[]>} effects each function's calls, writes and reads
 * @param {string[]} roots the functions the host, the start and the table of function values reach
 */
const addTableReads = (module, binaryen, tables, effects, roots) => {
	const live = new Set(roots);
	for (const name of live) {
		for (const called of effects.get(name) || []) live.add(called);
	}
	/** @type {Set<string>} */
	const read = new Set();
	/** @type {Map<string, string[]>} */
	const making = new Map();
	/** @type {Map<string[], [number, number][]>} */
	const parts = new Map();
	for (const { table, events, from, to } of tables) {
		making.set(READS + table, events.slice(from, to));
		parts.set(events, [...(parts.get(events) || []), [from, to]]);
	}
	/** @param {string[]} events what is read or called, each table read there read by the program */
	const note = (events) => {
		for (const event of events) {
			const made = making.get(event);
			if (made === undefined || read.has(event)) continue;
			read.add(event);
			note(made);
		}
	};
	for (const [name, events] of effects) {
		const made = parts.get(events);
		if (made === undefined) {
			if (live.has(name)) note(events);
			continue;
		}
		note(
			events.filter((_, i) => made.every(([from, to]) => i < from || i >= to))
		);
	}
	for (const { table } of tables) {
		module.addGlobal(
			`${table}.read`,
			binaryen.i32,
			false,
			module.i32.const(read.has(READS + table) ? 1 : 0)
		);
	}
};

/**
 * What counts the holders of a function value: one whose place in the table is
 * a kept closure's has its count before its frame, any other is held by no one.
 * @param {BinaryenModule} module the module
 * @param {Binaryen} binaryen Binaryen
 * @param {{ index: number, drop: string }[]} kept each kept closure
 */
const addFunctionCounts = (module, binaryen, kept) => {
	const value = () => module.local.get(0, binaryen.i64);
	const index = () =>
		module.i32.wrap(module.i64.shr_u(value(), module.i64.const(BigInt(32))));
	const block = () =>
		module.i32.sub(module.i32.wrap(value()), module.i32.const(KEPT_FRAME));
	const count = () => module.i32.load(0, 4, block());
	const countBy = (/** @type {number} */ by) =>
		module.i32.store(
			0,
			4,
			block(),
			module.i32.add(count(), module.i32.const(by))
		);
	/** @type {ExpressionRef} */
	let isKept = module.i32.const(0);
	for (const closure of kept) {
		isKept = module.i32.or(
			isKept,
			module.i32.eq(index(), module.i32.const(closure.index))
		);
	}
	module.addFunction(
		FUNCTION_RETAIN,
		binaryen.i64,
		binaryen.none,
		[],
		module.if(module.i32.wrap(value()), module.if(isKept, countBy(1)))
	);
	module.addFunction(
		FUNCTION_RELEASE,
		binaryen.i64,
		binaryen.none,
		[],
		module.block(null, [
			// None yet, as a field starts: no frame.
			module.if(module.i32.eqz(module.i32.wrap(value())), module.return()),
			...kept.map((closure) =>
				module.if(
					module.i32.eq(index(), module.i32.const(closure.index)),
					module.block(null, [
						module.if(
							module.i32.gt_s(count(), module.i32.const(1)),
							module.block(null, [countBy(-1), module.return()])
						),
						module.call(
							closure.drop,
							[module.i32.wrap(value())],
							binaryen.none
						),
						module.call(`${HEAP_PREFIX}release`, [block()], binaryen.none),
						module.return()
					])
				)
			)
		])
	);
};

/**
 * What frees the value a module `let` held: at once, or, given in a call the
 * host made while another runs, once the outermost call ends, as that one may
 * still read it.
 * @param {BinaryenModule} module the module
 * @param {Binaryen} binaryen Binaryen
 * @param {string[]} states each such global
 * @param {Set<string>} nested those a nested call may replace while they are read
 */
const addStateFrees = (module, binaryen, states, nested) => {
	/** @type {ExpressionRef[]} */
	const flushed = [];
	for (const state of states) {
		const given = () => module.local.get(0, binaryen.i32);
		const drop = (/** @type {ExpressionRef} */ value) =>
			module.call(`ironclad.state.drop:${state}`, [value], binaryen.none);
		if (!nested.has(state)) {
			module.addFunction(
				`ironclad.state.free:${state}`,
				binaryen.i32,
				binaryen.none,
				[],
				drop(given())
			);
			continue;
		}
		// Each waits in a node of a list: the next node, then the value.
		const waiting = `${state}.waiting`;
		module.addGlobal(waiting, binaryen.i32, true, module.i32.const(0));
		const node = () => module.local.get(1, binaryen.i32);
		module.addFunction(
			`ironclad.state.free:${state}`,
			binaryen.i32,
			binaryen.none,
			[binaryen.i32],
			module.block(null, [
				module.if(module.i32.eqz(given()), module.return()),
				module.if(
					module.i32.lt_s(
						module.global.get(DEPTH, binaryen.i32),
						module.i32.const(2)
					),
					module.block(null, [drop(given()), module.return()])
				),
				module.local.set(
					1,
					module.call(
						`${HEAP_PREFIX}allocate`,
						[module.i32.const(8)],
						binaryen.i32
					)
				),
				module.if(module.i32.eqz(node()), module.unreachable()),
				module.i32.store(
					0,
					4,
					node(),
					module.global.get(waiting, binaryen.i32)
				),
				module.i32.store(4, 4, node(), given()),
				module.global.set(waiting, node())
			])
		);
		const first = () => module.local.get(0, binaryen.i32);
		flushed.push(
			module.loop(
				`next ${state}`,
				module.block(null, [
					module.local.set(0, module.global.get(waiting, binaryen.i32)),
					module.if(
						first(),
						module.block(null, [
							module.global.set(waiting, module.i32.load(0, 4, first())),
							drop(module.i32.load(4, 4, first())),
							module.call(`${HEAP_PREFIX}release`, [first()], binaryen.none),
							module.br(`next ${state}`)
						])
					)
				])
			)
		);
	}
	if (flushed.length === 0) return;
	module.addGlobal(DEPTH, binaryen.i32, true, module.i32.const(0));
	module.addFunction(
		ENTER,
		binaryen.i32,
		binaryen.none,
		[],
		module.global.set(DEPTH, module.local.get(0, binaryen.i32))
	);
	module.addFunctionExport(ENTER, ENTER);
	module.addFunction(
		FLUSH,
		binaryen.none,
		binaryen.none,
		[binaryen.i32],
		module.block(null, flushed)
	);
	module.addFunctionExport(FLUSH, FLUSH);
};

/**
 * @param {number[]} bits a class's ASCII units, as four 32-bit words of bits
 * @returns {number[]} them by their low four bits, 16 bytes: bit `n` of byte `m` is unit `n * 16 + m`
 */
const classTable = (bits) => {
	/** @type {number[]} */
	const table = Array.from({ length: 16 }, () => 0);
	for (let unit = 0; unit < 128; unit++) {
		if (((bits[unit >> 5] >>> (unit & 31)) & 1) === 1) {
			table[unit & 15] |= 1 << (unit >> 4);
		}
	}
	return table;
};

/**
 * Adds `stringScanClass` with a vector loop before it: a byte is in the class
 * where the bit its high half picks is set in what its low half looks up, so
 * two lookups test 16 at once. A two-byte string, and the last units of any,
 * go to the loop in `strings.js`.
 * @param {BinaryenModule} module the module
 * @param {Binaryen} binaryen Binaryen
 */
const addScanClass = (module, binaryen) => {
	const { i32, v128 } = binaryen;
	// Parameters: text, from, the class's table, its four words, whether units
	// past ASCII are in it, the membership to stop at. Locals: the vector, the mask.
	const get = (/** @type {number} */ index) => module.local.get(index, i32);
	const vector = () => module.local.get(9, v128);
	const splat = (/** @type {number} */ value) =>
		module.i8x16.splat(module.i32.const(value));
	const inClass = module.i8x16.ne(
		module.v128.and(
			module.i8x16.swizzle(
				module.local.get(2, v128),
				module.v128.and(vector(), splat(15))
			),
			module.i8x16.swizzle(
				module.v128.const([
					1, 2, 4, 8, 16, 32, 64, 128, 0, 0, 0, 0, 0, 0, 0, 0
				]),
				module.i8x16.shr_u(vector(), module.i32.const(4))
			)
		),
		splat(0)
	);
	module.addFunction(
		SCAN_CLASS,
		binaryen.createType([i32, i32, v128, i32, i32, i32, i32, i32, i32]),
		i32,
		[v128, i32],
		module.block(
			null,
			[
				module.if(
					module.i32.eq(module.i32.load8_u(8, 1, get(0)), module.i32.const(1)),
					module.loop(
						"vector",
						module.if(
							module.i32.le_s(
								module.i32.add(get(1), module.i32.const(16)),
								module.i32.load(4, 4, get(0))
							),
							module.block(null, [
								module.local.set(
									9,
									module.v128.load(
										CHARACTERS,
										1,
										module.i32.add(get(0), get(1))
									)
								),
								module.local.set(
									10,
									module.i32.xor(
										module.i32.or(
											module.i8x16.bitmask(inClass),
											module.i32.and(
												module.i8x16.bitmask(vector()),
												module.i32.sub(module.i32.const(0), get(7))
											)
										),
										module.i32.and(
											module.i32.sub(get(8), module.i32.const(1)),
											module.i32.const(0xffff)
										)
									)
								),
								module.if(
									get(10),
									module.return(module.i32.add(get(1), module.i32.ctz(get(10))))
								),
								module.local.set(
									1,
									module.i32.add(get(1), module.i32.const(16))
								),
								module.br("vector")
							])
						)
					)
				),
				module.call(
					`${STRINGS_PREFIX}stringScanClass`,
					[get(0), get(1), get(3), get(4), get(5), get(6), get(7), get(8)],
					i32
				)
			],
			i32
		)
	);
};

/**
 * @param {BinaryenModule} module the module
 * @param {Binaryen} binaryen Binaryen
 */
const addToInt32 = (module, binaryen) => {
	const value = () => module.local.get(0, binaryen.f64);
	const truncated = () => module.local.get(1, binaryen.f64);
	const twoTo32 = () => module.f64.const(4294967296);
	// JavaScript's ToInt32: 0 for NaN and the infinities, else modulo 2^32.
	module.addFunction(
		TO_INT32,
		binaryen.f64,
		binaryen.i32,
		[binaryen.f64],
		// Most fit 64 bits, whose lower half is it.
		module.if(
			module.f64.lt(module.f64.abs(value()), module.f64.const(2 ** 63)),
			module.i32.wrap(module.i64.trunc_s_sat.f64(value())),
			module.if(
				module.f64.eq(module.f64.sub(value(), value()), module.f64.const(0)),
				module.block(
					null,
					[
						module.local.set(1, module.f64.trunc(value())),
						module.i32.wrap(
							module.i64.trunc_s_sat.f64(
								module.f64.sub(
									truncated(),
									module.f64.mul(
										module.f64.floor(module.f64.div(truncated(), twoTo32())),
										twoTo32()
									)
								)
							)
						)
					],
					binaryen.i32
				),
				module.i32.const(0)
			)
		)
	);
};

/**
 * @param {Block} block a block
 * @returns {Block[]} the blocks it can go to next
 */
const successorsOf = (block) => {
	const { terminator } = block;
	if (terminator === null) return [];
	switch (terminator.kind) {
		case "jump":
			return [terminator.target];
		case "branch":
			return [terminator.ifTrue, terminator.ifFalse];
		case "switch":
			return [...terminator.targets.keys(), terminator.fallback];
		default:
			return [];
	}
};

/**
 * Rust's move check on a function's control-flow graph: a forward dataflow of
 * the bindings that may have moved, so a use on any path after a move is found.
 * @param {Block[]} blocks the function's blocks, the entry first
 * @param {Map<Block, ProtectedSpan[]>} protectedSpans what of each block a `try` protects
 * @param {(first: number, second: number) => boolean} isEither whether two places are the two sides of one `c ? a : b`, of which one runs
 * @returns {OwnershipEvent[]} each use or move of a value that may have moved already
 */
const movedUses = (blocks, protectedSpans, isEither) => {
	/** @type {Map<Block, Set<number>>} */
	const entering = new Map(blocks.map((block) => [block, new Set()]));
	/**
	 * @param {Block} block a block
	 * @param {Set<number>} moved what may have moved when it starts
	 * @param {OwnershipEvent[] | null} found where to put each use of a moved value
	 * @returns {Set<number>} what may have moved when it ends
	 */
	const through = (block, moved, found) => {
		const state = new Set(moved);
		// Where the block itself moved each, as a choice's two sides are one after the other in it.
		/** @type {Map<number, number[]>} */
		const here = new Map();
		for (const event of block.events) {
			if (event.kind === "init") {
				state.delete(event.index);
				here.delete(event.index);
				continue;
			}
			if (event.kind === "release") continue;
			const moves = here.get(event.index);
			if (
				found !== null &&
				state.has(event.index) &&
				(moves === undefined ||
					moved.has(event.index) ||
					moves.some((start) => !isEither(start, event.start)))
			) {
				found.push(event);
			}
			if (event.kind === "move" || event.kind === "capture") {
				state.add(event.index);
				here.set(event.index, [...(moves || []), event.start]);
			}
		}
		return state;
	};
	/**
	 * @param {Block} block a block
	 * @param {ProtectedSpan} span what of it a `try` protects
	 * @returns {Set<number>} what may have moved when an error leaves that
	 */
	const thrownWith = (block, { from, to }) => {
		const { events } = block;
		const moved = through(
			{ ...block, events: events.slice(0, from) },
			/** @type {Set<number>} */ (entering.get(block)),
			null
		);
		for (const event of events.slice(from, to)) {
			if (event.kind === "move" || event.kind === "capture") {
				moved.add(event.index);
			}
		}
		return moved;
	};
	// Every block once, then again whenever what enters it grows.
	const work = [...blocks].reverse();
	/**
	 * @param {Block} next where a path goes on
	 * @param {Set<number>} moved what may have moved on it
	 */
	const enter = (next, moved) => {
		const known = /** @type {Set<number>} */ (entering.get(next));
		const size = known.size;
		for (const index of moved) known.add(index);
		if (known.size !== size) work.push(next);
	};
	while (work.length > 0) {
		const block = /** @type {Block} */ (work.pop());
		const leaving = through(
			block,
			/** @type {Set<number>} */ (entering.get(block)),
			null
		);
		for (const next of successorsOf(block)) enter(next, leaving);
		for (const span of protectedSpans.get(block) || []) {
			enter(span.handler, thrownWith(block, span));
		}
	}
	/** @type {OwnershipEvent[]} */
	const found = [];
	for (const block of blocks) {
		through(block, /** @type {Set<number>} */ (entering.get(block)), found);
	}
	return found;
};

/**
 * The other side of the move check: the bindings moved on every path, so an
 * owner let go at its scope's end without its `[Symbol.dispose]()` having run is found.
 * @param {Block[]} blocks the function's blocks, the entry first
 * @returns {OwnershipEvent[]} each `release` of a binding not moved or dropped on some path to it
 */
const missedDrops = (blocks) => {
	// `null` until a path reaches the block: the meet of no paths moves everything.
	/** @type {Map<Block, Set<number> | null>} */
	const entering = new Map(blocks.map((block) => [block, null]));
	entering.set(blocks[0], new Set());
	/**
	 * @param {Block} block a block
	 * @param {Set<number>} moved what moved on every path when it starts
	 * @param {OwnershipEvent[] | null} found where to put each release of what may not have moved
	 * @returns {Set<number>} what moved on every path when it ends
	 */
	const through = (block, moved, found) => {
		const state = new Set(moved);
		for (const event of block.events) {
			if (event.kind === "move") {
				state.add(event.index);
			} else if (event.kind === "init") {
				state.delete(event.index);
			} else if (
				event.kind === "release" &&
				found !== null &&
				!state.has(event.index)
			) {
				found.push(event);
			}
		}
		return state;
	};
	const work = [blocks[0]];
	while (work.length > 0) {
		const block = /** @type {Block} */ (work.pop());
		const leaving = through(
			block,
			/** @type {Set<number>} */ (entering.get(block)),
			null
		);
		for (const next of successorsOf(block)) {
			const known = entering.get(next);
			if (known === null || known === undefined) {
				entering.set(next, new Set(leaving));
				work.push(next);
				continue;
			}
			const size = known.size;
			for (const index of known) if (!leaving.has(index)) known.delete(index);
			if (known.size !== size) work.push(next);
		}
	}
	/** @type {OwnershipEvent[]} */
	const found = [];
	for (const block of blocks) {
		const moved = entering.get(block);
		if (moved !== null && moved !== undefined) through(block, moved, found);
	}
	return found;
};

// The runtime files' checks, by path, from the sources of every runtime file and
// `memory.js` together: their signatures cross files, so a change to any rechecks all.
/** @type {{ sources: string, checks: Map<string, { problems: Problem[], facts: Facts }> }} */
const runtimeChecks = { sources: "", checks: new Map() };

/**
 * @param {string} code a file's source
 * @param {string} filename its absolute path
 * @param {boolean} runtime whether it is a runtime file, checked once while the runtime stays the same
 * @returns {{ problems: Problem[], facts: Facts }} where it breaks the subset, and what the checker recorded
 */
const checkFile = (code, filename, runtime) => {
	if (runtime) {
		const sources = [MEMORY_FILE, ...RUNTIME_FILES.keys()]
			.map((file) => fs.readFileSync(file, "utf8"))
			.join("\0");
		if (sources !== runtimeChecks.sources) {
			runtimeChecks.sources = sources;
			runtimeChecks.checks.clear();
		}
		const known = runtimeChecks.checks.get(filename);
		if (known !== undefined) return known;
	}
	const facts = emptyFacts();
	const checked = { problems: checkSubset(code, filename, facts), facts };
	if (runtime) runtimeChecks.checks.set(filename, checked);
	return checked;
};

/**
 * How code runs a regular expression: one class it scans for, or a program.
 * @typedef {object} RegExpEntry
 * @property {number[]} bits a class's ASCII units as 128 bits, none when it is no one class
 * @property {boolean} beyond whether a class holds the units past ASCII
 * @property {boolean} sticky whether a match starts at `lastIndex` only
 * @property {number} program the address of its program for `regexps.js`
 * @property {boolean} global whether it is global, matching on from `lastIndex`
 * @property {string} source its pattern
 */

/**
 * A file of the program, its prefix and name for messages set once the entry is known.
 * @typedef {object} ProgramFile
 * @property {string} code its source
 * @property {string} filename its absolute path
 * @property {string} file its name, for messages
 * @property {string} prefix put before its functions and globals, `""` for the entry
 * @property {boolean} lazy whether only a `require` inside a function reaches it, so a refusal of its top-level code leaves it out
 */

/**
 * @param {string} source a file's source
 * @returns {boolean} whether it may hold a constant folded when compiling: most files hold none
 */
const mayFold = (source) =>
	source.includes("new RegExp") ||
	source.includes("new Map(") ||
	source.includes("new Set(");

/**
 * @param {string} source a file's source
 * @param {string} at its absolute path
 * @returns {Set<string>} each module-level constant, function and import only a constant folded when compiling reads
 */
const compileTimeOnlyOf = (source, at) =>
	mayFold(source) ? foldConstants(source, at).compileTimeOnly : new Set();

/**
 * @param {JavascriptPath} site the path
 * @param {number} statement a top-level statement
 * @param {Set<string>} compileTimeOnly what only folding reads
 * @returns {boolean} whether the statement declares only such names, so the program need not hold it
 */
const isCompileTimeOnly = (site, statement, compileTimeOnly) => {
	if (compileTimeOnly.size === 0) return false;
	if (site.type(statement) === NodeType.FunctionDeclaration) {
		return compileTimeOnly.has(site.name(site.field(0, Field.id, statement)));
	}
	if (site.type(statement) !== NodeType.VariableDeclaration) return false;
	const count = site.fieldCount(Field.declarations, statement);
	for (let i = 0; i < count; i++) {
		const declarator = site.field(i, Field.declarations, statement);
		const id = site.field(0, Field.id, declarator);
		/** @type {string[]} */
		const names = [];
		if (site.type(id) === NodeType.Identifier) {
			names.push(site.name(id));
		} else {
			for (let j = 0; j < site.fieldCount(Field.properties, id); j++) {
				names.push(
					site.name(
						site.field(0, Field.value, site.field(j, Field.properties, id))
					)
				);
			}
		}
		if (names.some((name) => !compileTimeOnly.has(name))) return false;
	}
	return true;
};

/**
 * @param {Problem[]} problems what the checker finds of a file
 * @param {string} code its source as it is compiled, copies of its generics in it
 * @param {{ get: (offset: number) => { line: number, column: number } }} locations where each place in that is written
 * @param {(offset: number) => boolean} isMoot whether what is found at a place is left out
 * @returns {Problem[]} them, each where it is written
 */
const placedProblems = (problems, code, locations, isMoot) => {
	const lines = code.split("\n");
	/** @type {number[]} */
	const starts = [0];
	for (const line of lines) {
		starts.push(starts[starts.length - 1] + line.length + 1);
	}
	return problems.flatMap((problem) => {
		const at = starts[problem.line - 1] + problem.column - 1;
		if (isMoot(at)) return [];
		const { line, column } = locations.get(at);
		return { ...problem, line, column: column + 1 };
	});
};

/**
 * @param {string} source a file's source
 * @param {string} at its absolute path
 * @returns {{ filename: string, lazy: boolean }[]} each program file it requires, in order, and whether only from inside a function: runtime files and `memory.js` left out
 */
const requiredFiles = (source, at) => {
	/** @type {{ filename: string, lazy: boolean }[]} */
	const required = [];
	const compileTimeOnly = compileTimeOnlyOf(source, at);
	// Where each function is, met before what it holds.
	/** @type {[number, number][]} */
	const functionRanges = [];
	/**
	 * @param {JavascriptPath} site the path
	 */
	const enter = (site) => {
		functionRanges.push([site.start(site.node), site.end(site.node)]);
	};
	// In order, those in functions too: linked, a late `require` runs with the rest.
	new JavascriptSourceProcessor()
		.use({
			[NodeType.FunctionDeclaration]: enter,
			[NodeType.FunctionExpression]: enter,
			[NodeType.ArrowFunctionExpression]: enter,
			[NodeType.VariableDeclaration]: (site) => {
				if (isCompileTimeOnly(site, site.node, compileTimeOnly)) return;
				const count = site.fieldCount(Field.declarations, site.node);
				for (let i = 0; i < count; i++) {
					const imported = importOf(
						site,
						site.field(i, Field.declarations, site.node),
						at
					);
					if (
						imported !== null &&
						imported.filename !== MEMORY_FILE &&
						!RUNTIME_FILES.has(imported.filename) &&
						// What `steps.js` links of a file a function requires is found by it.
						imported.names.some(([, local]) => !local.includes(LINKED_READ))
					) {
						const start = site.start(site.node);
						required.push({
							filename: imported.filename,
							lazy: functionRanges.some(
								([from, to]) => from <= start && start < to
							)
						});
					}
				}
			}
		})
		.process(source, { sourceType: "script" });
	// The error classes it names come from the prelude, linked before it.
	if (preludeOf(source) !== null) {
		required.unshift({ filename: ERRORS_FILE, lazy: false });
	}
	return required;
};

/**
 * Each function whose JSDoc says `@returns {CompiledAs<T, value>}` compiles as returning that
 * value, as Rust's `#[cfg]` picks code per target: Node.js runs the body as
 * written, which may use what no WebAssembly holds. Offsets and lines stay.
 * @param {string} written a file's source
 * @returns {string} it with those bodies replaced
 */
const withCompiledBodies = (written) => {
	if (!written.includes("CompiledAs<")) return written;
	// `/** @type {Slots} */ (/** @type {Class} */ (this))[kText]`, a cast only
	// TypeScript needs to see a slot, reads `this[kText]`: blanked, lines kept.
	let source = written.replace(
		/\/\*\*\s*@type\s*\{[^}]*\}\s*\*\/\s*\(\s*\/\*\*\s*@type\s*\{[^}]*\}\s*\*\/\s*\(this\)\s*\)(?=\[)/g,
		(cast) => `${cast.slice(0, -4).replace(/[^\n]/g, " ")}this`
	);
	// `obj[kText]` of a module's `const kText = Symbol("text")` reads the field
	// `$kText`: one character for another, so offsets and lines stay.
	for (const [, name] of source.matchAll(
		/^const\s+([A-Za-z_$][\w$]*)\s*=\s*Symbol\(/gm
	)) {
		// Prettier may wrap the key, `[\n kText\n]`: the spaces move after it.
		source = source.replace(
			new RegExp(
				`(?<=[\\w$)\\]])\\[(\\s*)${name.replace(/\$/g, "\\$")}(\\s*)\\]`,
				"g"
			),
			(_match, before, after) => `.$${name}${before}${after}`
		);
	}
	// Where each tagged function's declaration starts, and what it returns there.
	/** @type {Map<number, string>} */
	const tagged = new Map();
	for (const { value, end } of compiledValues(source)) {
		const after = /\S/g;
		after.lastIndex = end;
		const next = after.exec(source);
		if (next !== null) tagged.set(next.index, value);
	}
	/** @type {[number, number, string, string[] | null, boolean][]} */
	const bodies = [];
	// How many parameters each function takes, by its name: one called with more drops the rest.
	/** @type {Map<string, number>} */
	const counts = new Map();
	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} owner where the declaration starts
	 * @param {number} fn the function
	 */
	const take = (site, owner, fn) => {
		const tag = tagged.get(owner);
		if (tag === undefined) return;
		// `CompiledAs<T, typeof f>`: `f` called with the function's own arguments.
		const called = /^typeof\s+([\w$.]+)$/.exec(tag);
		/** @type {string[]} */
		const names = [];
		for (let i = 0; i < site.fieldCount(Field.params, fn); i++) {
			const param = site.field(i, Field.params, fn);
			if (site.type(param) === NodeType.Identifier) {
				names.push(site.name(param));
			}
		}
		const body = site.field(0, Field.body, fn);
		bodies.push([
			site.start(body),
			site.end(body),
			called === null ? tag : called[1],
			called === null ? null : names,
			site.type(body) === NodeType.BlockStatement
		]);
	};
	new JavascriptSourceProcessor()
		.use({
			[NodeType.FunctionDeclaration]: (site) => {
				counts.set(
					site.name(site.field(0, Field.id, site.node)),
					site.fieldCount(Field.params, site.node)
				);
				take(site, site.start(site.node), site.node);
			},
			[NodeType.MethodDefinition]: (site) =>
				take(
					site,
					site.start(site.node),
					site.field(0, Field.value, site.node)
				),
			[NodeType.VariableDeclaration]: (site) => {
				for (
					let i = 0;
					i < site.fieldCount(Field.declarations, site.node);
					i++
				) {
					const declarator = site.field(i, Field.declarations, site.node);
					const id = site.field(0, Field.id, declarator);
					const init = site.field(0, Field.init, declarator);
					if (
						init !== 0 &&
						(site.type(init) === NodeType.ArrowFunctionExpression ||
							site.type(init) === NodeType.FunctionExpression)
					) {
						if (site.type(id) === NodeType.Identifier) {
							counts.set(site.name(id), site.fieldCount(Field.params, init));
						}
						take(site, site.start(site.node), init);
					}
				}
			}
		})
		.process(source, { sourceType: "script" });
	let out = source;
	for (const [start, end, tag, names, block] of bodies.sort(
		(a, b) => b[0] - a[0]
	)) {
		const value =
			names === null
				? tag
				: `${tag}(${names.slice(0, counts.get(tag)).join(",")})`;
		// An expression body is the value itself, its lines kept.
		if (!block) {
			const rest = source.slice(start, end).replace(/[^\n]/g, " ");
			const line = rest.indexOf("\n");
			if ((line === -1 ? rest.length : line) < value.length + 2) {
				throw new Error(
					`\`CompiledAs<T, ${value}>\` needs a longer body to stand in for`
				);
			}
			out = `${out.slice(0, start)}(${value})${rest.slice(value.length + 2)}${out.slice(end)}`;
			continue;
		}
		// The braces or parentheses stay where they were, the value on the longest line.
		const inner = block ? `return ${value};` : value;
		const blank = source.slice(start + 1, end - 1).replace(/[^\n]/g, " ");
		let at = -1;
		let longest = 0;
		for (let from = 0; from <= blank.length;) {
			const newline = blank.indexOf("\n", from);
			const to = newline === -1 ? blank.length : newline;
			if (to - from > longest) {
				longest = to - from;
				at = from;
			}
			from = to + 1;
		}
		if (longest < inner.length + 2) {
			throw new Error(
				`\`CompiledAs<T, ${value}>\` needs a longer body to stand in for`
			);
		}
		out = `${out.slice(0, start + 1)}${blank.slice(0, at + 1)}${inner}${blank.slice(
			at + 1 + inner.length
		)}${out.slice(end - 1)}`;
	}
	return out;
};

/**
 * @param {string} code the entry file's source
 * @param {string} filename its absolute path
 * @param {boolean} isTrial whether a file that is no JavaScript is passed over
 * @param {boolean} linksReads whether to take in each file only a function requires, for what it reads of it
 * @returns {ProgramFile[]} every file it requires, at any depth, each after what it requires, as Node.js runs them; the entry last
 */
const programFiles = (code, filename, isTrial, linksReads) => {
	/** @type {ProgramFile[]} */
	const files = [];
	const seen = new Set([filename]);
	// Each file a top-level `require` reaches from the entry, through others alike.
	const eager = new Set([filename]);
	/** @type {Map<string, string[]>} */
	const eagerEdges = new Map();
	/**
	 * @param {string} source a file's source
	 * @param {string} at its absolute path
	 */
	// The parsers whose steps a syntax core links: each runs after the core, as
	// it does in Node.js, so it is reached last unless another file requires it.
	/** @type {string[]} */
	const installers = [];
	/**
	 * @param {string} source a file's source
	 * @param {string} at its absolute path
	 */
	const visit = (source, at) => {
		/** @type {string[]} */
		const edges = [];
		eagerEdges.set(at, edges);
		const linked = linkedStepFiles(source, at);
		for (const { filename: required, lazy } of requiredFiles(source, at)) {
			if (!lazy) edges.push(required);
			if (seen.has(required)) continue;
			if (linked.has(required)) {
				installers.push(required);
				continue;
			}
			add(required);
		}
		if (linksReads) installers.push(...linkedReadFiles(source, at));
	};
	/**
	 * @param {string} required a file of the program, not yet read
	 */
	const add = (required) => {
		seen.add(required);
		if (isTrial && !required.endsWith(".js") && !isTypeScript(required)) return;
		const read = readSource(required);
		readImportedTypes(read, required);
		const text = withCompiledBodies(
			withCopies(withLinkedSteps(withImplBlocks(read), required), required)
		);
		visit(text, required);
		files.push({
			code: text,
			filename: required,
			file: "",
			prefix: "",
			lazy: true
		});
	};
	const entry = withCompiledBodies(
		withCopies(withLinkedSteps(withImplBlocks(code), filename), filename)
	);
	visit(entry, filename);
	while (installers.length > 0) {
		const installer = /** @type {string} */ (installers.shift());
		if (!seen.has(installer)) add(installer);
	}
	const queue = [filename];
	while (queue.length > 0) {
		for (const next of eagerEdges.get(/** @type {string} */ (queue.pop())) ||
			[]) {
			if (eager.has(next)) continue;
			eager.add(next);
			queue.push(next);
		}
	}
	for (const file of files) file.lazy = !eager.has(file.filename);
	files.push({ code: entry, filename, file: "", prefix: "", lazy: false });
	return files;
};

/**
 * @param {Binaryen} binaryen Binaryen
 * @param {string} code the source
 * @param {string} file its name, for messages
 * @param {string} filename its absolute path, to follow `@import` from
 * @param {CompileOptions} options how to build it
 * @param {Checks} checks the program's files checked so far, added to
 * @returns {CompiledModule} the WebAssembly module and its exports
 */
const buildModule = (binaryen, code, file, filename, options, checks) => {
	const module = new binaryen.Module();
	module.setFeatures(
		binaryen.Features.MVP |
			binaryen.Features.NontrappingFPToInt |
			binaryen.Features.BulkMemory |
			binaryen.Features.BulkMemoryOpt |
			binaryen.Features.SIMD128 |
			binaryen.Features.ExceptionHandling
	);
	try {
		let usesToInt32 = false;
		let usesArrayHelpers = false;
		let usesFind = false;
		let usesScanClass = false;
		// Whether a program allocates, so `heap.js` is compiled in with it.
		let usesHeap = false;
		// The functions passed as values, by their index in the table `call_indirect` reads.
		/** @type {string[]} */
		const valueFunctions = [];
		/** @type {Map<string, number>} */
		const valueIndexes = new Map();
		// A top-level function passed as a value is reached through one taking a frame first.
		/** @type {Set<string>} */
		const trampolines = new Set();
		// Each host's function kept as a value, reached through one taking its object's handle.
		/** @type {Set<string>} */
		const hostTrampolines = new Set();
		// Whether any function calls through the table, which then exists even when empty.
		let callsTable = false;
		// How many spreads were lowered, each loop named for its own.
		let spreads = 0;
		// Each import of the host's `Math`, by its name and arity.
		/** @type {Set<string>} */
		const hostMath = new Set();
		// Each import of the host's string case mapping, by its name.
		/** @type {Set<string>} */
		const hostText = new Set();

		/**
		 * @param {string} property what the host computes: a `Math` function, or `remainder`
		 * @param {number} count how many doubles it takes
		 * @returns {string} the import computing it, added on first use
		 */
		const hostMathFunction = (property, count) => {
			const name = `ironclad.math.${property}/${count}`;
			if (!hostMath.has(name)) {
				hostMath.add(name);
				module.addFunctionImport(
					name,
					"ironclad.math",
					property,
					binaryen.createType(
						Array.from({ length: count }, () => binaryen.f64)
					),
					binaryen.f64
				);
			}
			return name;
		};
		// Whether a program writes or reads numbers as text, so `numerals.js` is compiled in.
		let usesNumerals = false;
		// Whether an error may leave a function, so the tag and the error's readers exist.
		let usesErrors = false;
		// Whether any file of the program throws: else no function unwinds.
		let programThrows = false;
		// The methods that take `&mut self`, inferred over every program file.
		/** @type {Set<string>} */
		let programMutating = new Set();
		/**
		 * @param {string} name a function of the module
		 * @returns {number} its index in the table
		 */
		const tableIndexOf = (name) => {
			let index = valueIndexes.get(name);
			if (index === undefined) {
				index = valueFunctions.length;
				valueFunctions.push(name);
				valueIndexes.set(name, index);
			}
			return index;
		};
		// The function types whose values are counted where they are stored, as an
		// `Rc<dyn Fn>`: a closure of one kept past its function owns what it captured.
		const counted = (options.counts || []).map(
			(type) =>
				/** @type {{ parameters: string[], returns: string }} */ (
					functionOf(type)
				)
		);
		/** @type {Map<string, boolean>} */
		const countedTypes = new Map();
		/**
		 * @param {string} type a function type
		 * @returns {boolean} whether a value of it may be a counted closure: one taking as much or less
		 */
		const counts = (type) => {
			// A report counts all, as it builds nothing to find them by.
			if (options.trial !== undefined) return true;
			if (counted.length === 0) return false;
			let known = countedTypes.get(type);
			if (known === undefined) {
				const { parameters, returns } =
					/** @type {{ parameters: string[], returns: string }} */ (
						functionOf(type)
					);
				known = counted.some(
					(kept) =>
						kept.returns === returns &&
						kept.parameters.length <= parameters.length &&
						kept.parameters.every(
							(parameter, i) =>
								parameter === parameters[i] ||
								(programClasses.has(parameter) &&
									programClasses.has(parameters[i]))
						)
				);
				countedTypes.set(type, known);
			}
			return known;
		};
		// Each local given a function only lent for the call: a parameter, or a
		// closure whose frame ends with its function.
		/** @type {WeakSet<Binding>} */
		const lentFunctions = new WeakSet();
		// Each field given a closure that reads the `this` it is a field of, `Class.field`.
		/** @type {Set<string>} */
		const selfFields = new Set();
		// The kept closures whose type is not counted: each one's, by the function keeping it.
		/** @type {{ owner: string, type: string }[]} */
		const uncounted = [];
		// Each closure kept past its function: its place in the table, and what lets
		// go of what its frame owns.
		/** @type {{ index: number, drop: string }[]} */
		const keptClosures = [];
		// What each function calls and which string fields it lets go of, in the
		// order lowered: what may run while a string read from a field is in use.
		/** @type {Map<string, string[]>} */
		const effects = new Map();
		/** @type {string[]} */
		let events = [];
		/** @type {TextLoan[]} */
		const textLoans = [];
		// Where what each function returns is stored, when it returns only stored
		// strings: its calls then take the reference, those that need one.
		/** @type {Map<string, TextLender>} */
		const textLenders = new Map();
		// Every function with a `return` of a stored string, lending it or not.
		/** @type {Set<string>} */
		const textReturners = new Set();
		// Each borrow of what module state holds, checked once every function is lowered.
		/** @type {StateLoan[]} */
		const stateLoans = [];
		// Each store into module state a test found empty.
		/** @type {StateFill[]} */
		const stateFills = [];
		// Those the expression or statement being lowered has not ended.
		/** @type {StateLoan[]} */
		let openStates = [];
		// Those a local keeps, by its binding: another borrow starts where it is read.
		/** @type {Map<Binding, StateLoan[]>} */
		const boundStates = new Map();
		// What each function lowered lends back of module state.
		/** @type {Map<string, StateReturns>} */
		const stateReturns = new Map();
		// Each global a pointer to is kept past its function: the borrows kept.
		/** @type {Map<string, StateLoan[]>} */
		const keptStates = new Map();
		// Each such global: the functions giving it something it owns, those giving it
		// what another owns, and where what it holds moves out.
		/** @type {Map<string, { owns: Set<string>, borrows: Set<string>, taken: { owner: string, file: string, at: number }[] }>} */
		const stateStores = new Map();
		// The function being lowered, by its name in the module, its file, and where its code is.
		let lowering = { owner: "", file: "", at: 0 };
		// Where each call or write of a function's effects is, for messages.
		/** @type {Map<string[], number[]>} */
		const eventPlaces = new Map();
		// How a place in each file reads in a message.
		/** @type {Map<string, (at: number) => string>} */
		const placesOf = new Map();
		// Where a place in each file as it is compiled is in it as written, by its name for messages.
		/** @type {Map<string, (at: number) => number>} */
		const originsOf = new Map();
		// Each function called by its name, by how many calls take what it lends.
		/** @type {Map<string, number>} */
		const lentCalls = new Map();
		/** @type {Map<string, number>} */
		const namedCalls = new Map();
		const { addFunction, addFunctionExport, call: callFunction } = module;
		// Each function of a dynamic file, and each this module exports.
		/** @type {string[]} */
		const externalNames = [];
		// What dynamic files' functions take and return, and what is exported to them returns.
		/** @type {string[]} */
		const externalTypes = [];
		/** @type {string[]} */
		const exportedNames = [];
		// The function each export is, by the export's name.
		/** @type {Map<string, string>} */
		const exportNames = new Map();
		module.addFunctionExport = (name, exported) => {
			exportedNames.push(name);
			exportNames.set(exported, name);
			// The host takes a reference of its own.
			textLenders.delete(name);
			return addFunctionExport(name, exported);
		};
		module.addFunction = (name, ...rest) => {
			// One built while lowering another shares its list, which then holds more than it does.
			effects.set(name, events);
			return addFunction(name, ...rest);
		};
		module.call = (name, operands, returns) => {
			events.push(name);
			namedCalls.set(name, (namedCalls.get(name) || 0) + 1);
			if (lowering.owner !== "" && !name.startsWith(STRINGS_PREFIX)) {
				placeEvent();
				// What it lends, if it does, is borrowed from here on.
				if (returns === binaryen.i32 || returns === binaryen.f64) {
					openState(null, name, lowering.at);
				}
			}
			return callFunction(name, operands, returns);
		};
		/**
		 * @param {string} global module state in a `let`
		 * @returns {{ owns: Set<string>, borrows: Set<string>, taken: { owner: string, file: string, at: number }[] }} what is stored into it
		 */
		const storeOf = (global) => {
			let stored = stateStores.get(global);
			if (stored === undefined) {
				stored = { owns: new Set(), borrows: new Set(), taken: [] };
				stateStores.set(global, stored);
			}
			return stored;
		};
		/** Records where the call or write just added to the effects is. */
		const placeEvent = () => {
			let places = eventPlaces.get(events);
			if (places === undefined) {
				places = [];
				eventPlaces.set(events, places);
			}
			places[events.length - 1] = lowering.at;
		};
		/**
		 * @param {string | null} state the global borrowed from, `null` for what a call lends
		 * @param {string | null} lender the function called
		 * @param {number} at where
		 * @param {boolean=} mutable whether it borrows mutably, as Rust's `borrow_mut()`
		 * @param {number=} borrowed where in the events the borrow itself is noted, `-1` for none
		 * @param {number=} items how deep in what is lent the borrow reaches: 1 for an item of a list, 2 for one of a list in it
		 */
		const openState = (
			state,
			lender,
			at,
			mutable = false,
			borrowed = -1,
			items = 0
		) => {
			/** @type {StateLoan} */
			const loan = {
				state,
				lender,
				events,
				from: events.length,
				to: Infinity,
				owner: lowering.owner,
				file: lowering.file,
				at,
				mutable,
				borrowed,
				skipped: [],
				items,
				isHanded: false
			};
			stateLoans.push(loan);
			openStates.push(loan);
		};
		// Each `RefCell<T>` borrowed or written, a field as `Class.field` or a global.
		/** @type {Set<string>} */
		const cellStates = new Set();
		/**
		 * Borrows what a `RefCell<T>` holds, as Rust's `borrow()`.
		 * @param {string} cell the cell
		 * @param {number} at where
		 */
		const openCell = (cell, at) => {
			cellStates.add(cell);
			events.push(BORROWS + cell);
			placeEvent();
			openState(cell, null, at, false, events.length - 1);
		};
		/**
		 * @param {string} event an event
		 * @returns {boolean} whether it may run the program's code or write what is borrowed, as no helper of the runtime does
		 */
		const runsProgram = (event) =>
			event !== "" &&
			!event.startsWith(BORROWS) &&
			[STRINGS_PREFIX, ARRAYS_PREFIX, MAPS_PREFIX].every(
				(helpers) => !event.startsWith(helpers)
			);
		/**
		 * Ends each borrow a part of the source started that nothing keeps.
		 * @param {number} start where the part starts
		 * @param {number=} open how many borrows were open before it was lowered, which stay so
		 */
		const closeStates = (start, open = 0) => {
			let kept = 0;
			for (const [i, loan] of openStates.entries()) {
				if (i < open || loan.at < start) {
					openStates[kept++] = loan;
					continue;
				}
				loan.to = events.length;
				// One read and ended with nothing run meanwhile disturbs no other borrow.
				if (
					loan.borrowed !== -1 &&
					!events.slice(loan.borrowed + 1).some(runsProgram)
				) {
					events[loan.borrowed] = "";
				}
			}
			openStates.length = kept;
		};
		/**
		 * Gives what builds a function no source declares a list of its own effects.
		 * @template {(string | number | Map<string, { offset: number, type: string | null }>)[]} P
		 * @template R
		 * @param {(...given: P) => R} build adds the function to the module
		 * @returns {(...given: P) => R} it, the function's effects kept apart
		 */
		const separately =
			(build) =>
			(...given) => {
				const outer = events;
				const outerLowering = lowering;
				events = [];
				lowering = { owner: "", file: "", at: 0 };
				try {
					return build(...given);
				} finally {
					events = outer;
					lowering = outerLowering;
				}
			};
		// Whether a program uses strings, so `strings.js` is compiled in with it.
		let usesStrings = false;
		// Whether a program runs a regular expression beyond one class, so `regexps.js` is compiled in.
		let usesRegexps = false;
		// Whether a program reads what `exec` or `match` gives, so `matches.js` is compiled in.
		let usesMatches = false;
		// Whether a program uses `Array<T>`, so `arrays.js` is compiled in with it.
		let usesLists = false;
		// Whether a host's array is lent in, for `instantiate` to copy in and write back.
		let usesLentArrays = false;
		/** @type {Set<string>} */
		const listGlues = new Set();
		// Each exported function's parameter defaults, for the host to give when a call leaves one out.
		/** @type {Record<string, ParameterDefault[]>} */
		const defaults = {};
		// What the program exports that does not cross to JavaScript yet.
		/** @type {{ name: string, reason: string }[]} */
		const unexported = [];
		// The object types a host passes in, by name.
		/** @type {Set<string>} */
		const hostTypes = new Set();
		// The functions the host gives, by their name in `ironclad.host`.
		/** @type {Record<string, HostImport>} */
		const hostImports = {};
		// Whether a program uses `Map` or `Set`, so `maps.js` is compiled in with it.
		let usesTables = false;
		// The table functions added: drop glue and releasing every entry, by name.
		/** @type {Set<string>} */
		const tableFunctions = new Set();
		// Each file's module constants and state, by name, with their types.
		/** @type {Map<string, string>[]} */
		const programGlobals = [];
		// The type of what each closure stored past its function captures, and each export is given.
		/** @type {Set<string>} */
		const keptTypes = new Set();
		/**
		 * A class no module object or kept closure holds, and no export is given: a call the host makes back cannot reach an instance made before it.
		 * @returns {(state: string) => boolean} whether a place is a field of such a class, whose instances only the calls under way hold
		 */
		const confinedPlaces = () => {
			/** @type {Set<string>} */
			const reached = new Set();
			/**
			 * @param {string | null} type a type one may be reached through
			 */
			const reach = (type) => {
				if (type === null || functionOf(unwrapped(type) || type) !== null) {
					return;
				}
				for (const named of type.split(/[^\w$#.-]+/)) {
					if (
						reached.has(named) ||
						!(programClasses.has(named) || UNION_CLASSES.has(named))
					) {
						continue;
					}
					reached.add(named);
					for (const member of familyOf(named)) {
						reached.add(member);
						for (
							let owner = /** @type {string | undefined} */ (member);
							owner !== undefined;
							owner = programParents.get(owner)
						) {
							for (const field of (
								programClasses.get(owner) || new Map()
							).values()) {
								reach(field);
							}
						}
					}
				}
			};
			for (const globals of programGlobals) {
				for (const type of globals.values()) reach(type);
			}
			for (const type of keptTypes) reach(type);
			// A dynamic file holds what is exposed to it, and what it is given or gives.
			for (const name of exposure === undefined ? [] : exposure.classes) {
				reach(name);
			}
			for (const type of externalTypes) reach(type);
			// A function it is given it may call at any time, whatever that captures.
			let givesCode = externalTypes.some((type) => type.includes("=>"));
			for (const { type, parameters, returns } of Object.values(hostImports)) {
				// An instance a host's function is given it only reads, and gives none back.
				reach(type);
				reach(returns);
				// But a function it is given it may call at any time.
				givesCode =
					givesCode ||
					(parameters || []).some(
						(given) => given !== null && given.includes("=>")
					);
			}
			return (state) => {
				if (givesCode || !state.startsWith(PLACE)) return false;
				const owner = state.slice(PLACE.length, state.lastIndexOf("."));
				return (
					!owner.startsWith("record#") &&
					programClasses.has(owner) &&
					familyOf(owner).every((member) => !reached.has(member))
				);
			};
		};
		/**
		 * Checks each borrow of module state against what replaces it, now that every
		 * function is lowered, and says which states only a nested call replaces.
		 * @param {(owner: string) => boolean} runs whether the program reaches a function
		 * @param {boolean=} isAlone whether no dynamic function calls back
		 * @returns {{ found: { owner: string, file: string, at: number, text: string }[], nested: Set<string>, conflicts: import("./module-state").StateConflict[], writersOf: (conflict: import("./module-state").StateConflict) => string[] }} what is refused, by the function it is in, those states, and what `checkModuleState` says of each borrow
		 */
		const checkStates = (runs, isAlone = false) => {
			const owned = new Set(
				[...stateStores]
					.filter(([, { owns }]) => [...owns].some(runs))
					.map(([name]) => name)
			);
			const { conflicts, nested, writersOf } = checkModuleState({
				isAlone,
				fills: stateFills,
				loans: stateLoans.filter(({ owner }) => runs(owner)),
				returns: stateReturns,
				kept: [...keptStates]
					.filter(([owner]) => runs(owner))
					.flatMap(([, loans]) => loans),
				owned,
				cells: cellStates,
				placeOf: freeingOf,
				itemsOfPlace,
				isConfined: confinedPlaces(),
				effects,
				hosted: Object.keys(hostImports)
					.filter((name) => hostImports[name].kind === "call")
					.map((name) => `ironclad.host.${name}`),
				exported: exportedNames,
				dynamic: externalNames
			});
			/** @type {Map<string, { owner: string, file: string, at: number, text: string }>} */
			const found = new Map();
			/**
			 * @param {string} owner the function it is in
			 * @param {string} where its file
			 * @param {number} at its place there
			 * @param {string} message what is wrong
			 */
			const add = (owner, where, at, message) => {
				const place = /** @type {(at: number) => string} */ (
					placesOf.get(where)
				)(at);
				const text = `${place}: ${message}`;
				found.set(text, { owner, file: where, at, text });
			};
			for (const { state, loan, event, writes } of conflicts) {
				if (
					cellStates.has(state) ||
					state.startsWith(PLACE) ||
					state.startsWith(LOCAL)
				) {
					// A record is told by its shape, so its field alone is named.
					const cell = state.replace(
						/^(?:in |of )?(?:record#[^.]*\.|.*:)?|(?:\[\])+$| itself$/g,
						""
					);
					const kept = event === -1;
					const placed = eventPlaces.get(loan.events) || [];
					const where =
						kept ||
						placed[event] === undefined ||
						loan.events[event].startsWith(LETS_GO + LOCAL)
							? loan.at
							: placed[event];
					const [line, column] = /** @type {(at: number) => string} */ (
						placesOf.get(loan.file)
					)(loan.at)
						.split(":")
						.slice(-2);
					const called = kept ? "" : loan.events[event];
					const direct = [
						REPLACES,
						CHANGES,
						BORROWS,
						FREES_PLACE,
						FREES_ITEMS
					].some((what) => called.startsWith(what));
					const borrowed = `borrowed as ${loan.mutable ? "mutable" : "immutable"} at ${line}:${column}`;
					add(
						loan.owner,
						loan.file,
						where,
						kept
							? `error[E0502]: cannot keep a pointer into \`${cell}\`, a \`RefCell<T>\` written while it is borrowed`
							: called.startsWith(MOVES)
								? `error[E0505]: cannot move out of \`${cell}\` because it is ${borrowed}`
								: called.startsWith(LETS_GO + LOCAL)
									? `error[E0597]: \`${cell}\` does not live long enough: it is ${borrowed}, and used after its block ends`
									: called.startsWith(REPLACES) ||
										  called.startsWith(LETS_GO) ||
										  (called.startsWith(FREES_PLACE) && !called.endsWith("[]"))
										? `error[E0506]: cannot assign to \`${cell}\` because it is ${borrowed}`
										: `error[${loan.mutable && writes ? "E0499" : "E0502"}]: cannot borrow \`${cell}\` as ${writes ? "mutable" : "immutable"}${direct ? "" : ", which this call does,"} because it is also ${borrowed}`
					);
					continue;
				}
				const name = state.slice(state.lastIndexOf(":") + 1);
				const help = `use it before then, or type \`${name}\` \`RawPointer<T>\` to never free what it held`;
				if (event === -1) {
					add(
						loan.owner,
						loan.file,
						loan.at,
						`error[E0506]: cannot keep a pointer to \`${name}\`, which is assigned to while it is borrowed: ${help}`
					);
					continue;
				}
				const places = eventPlaces.get(loan.events) || [];
				const at = places[event] === undefined ? loan.at : places[event];
				const called = loan.events[event];
				add(
					loan.owner,
					loan.file,
					at,
					called.startsWith(REPLACES)
						? `error[E0506]: cannot assign to \`${name}\` because it is borrowed: ${help}`
						: `error[E0506]: cannot assign to \`${name}\` because it is borrowed, which this call does: ${help}`
				);
			}
			for (const [state, { borrows, taken }] of stateStores) {
				if (![...borrows].some(runs)) continue;
				const name = state.slice(state.lastIndexOf(":") + 1);
				for (const { owner, file: where, at } of taken) {
					if (!runs(owner)) continue;
					add(
						owner,
						where,
						at,
						`error[E0507]: cannot move out of static item \`${name}\`: another owns what it is given elsewhere`
					);
				}
			}
			return { found: [...found.values()], nested, conflicts, writersOf };
		};
		/**
		 * @param {Iterable<string>} names functions
		 * @returns {string[]} the exports that run one before any dynamic function does
		 */
		const exportsRunning = (names) => {
			const reaching = new Set(names);
			for (let size = 0; size !== reaching.size;) {
				size = reaching.size;
				for (const [name, called] of effects) {
					if (reaching.has(name) || externalNames.includes(name)) continue;
					if (called.some((each) => reaching.has(each))) reaching.add(name);
				}
			}
			return [...exportNames].flatMap(([exported, name]) =>
				reaching.has(name) ? exported : []
			);
		};
		// Each `RefCell<T>` field by the class declaring it, a record as its shape has
		// it, and how many were known when that was worked out.
		/** @type {Set<string>} */
		const cellFields = new Set();
		let knownCells = 0;
		// Each class field typed `Cell<T>` or `RefCell<T>`, by the class writing it so.
		/** @type {Set<string>} */
		const programCells = new Set();
		const hasCells = () =>
			CELL_FIELDS.size + programCells.size + checkedClasses.size > 0;
		/**
		 * @param {string | null} type what holds a field
		 * @param {string} field the field
		 * @returns {string[]} the cells it may be, one for each class of a union: `Class.field`, by the class declaring it
		 */
		const cellsOf = (type, field) => {
			if (type === null || !hasCells()) return [];
			if (knownCells !== CELL_FIELDS.size + programCells.size) {
				knownCells = CELL_FIELDS.size + programCells.size;
				for (const cell of [...CELL_FIELDS, ...programCells]) {
					const dot = cell.lastIndexOf(".");
					cellFields.add(
						`${withoutCells(cell.slice(0, dot))}${cell.slice(dot)}`
					);
				}
			}
			const held = unwrapped(type) || type;
			/** @type {string[]} */
			const found = [];
			for (const member of UNION_CLASSES.get(held) || [held]) {
				/** @type {string | null} */
				let owner = /** @type {string} */ (
					withoutCells(programForms.get(member) || member)
				);
				let declared = "";
				for (; owner !== null; owner = programParents.get(owner) || null) {
					const fields = programClasses.get(owner);
					if (
						cellFields.has(`${owner}.${field}`) ||
						// Any holder of an instance counted by a type writes its fields, but
						// one whose type is not read, which is left out.
						(checkedClasses.has(owner) &&
							fields !== undefined &&
							typeof fields.get(field) === "string")
					) {
						declared = `${owner}.${field}`;
					}
				}
				if (declared !== "") found.push(declared);
			}
			return found;
		};
		/**
		 * @param {string | null} type what holds a field
		 * @param {string} field the field
		 * @returns {boolean} whether its type says it is written through any borrow
		 */
		const isCellField = (type, field) => {
			if (type === null) return false;
			const held = unwrapped(type) || type;
			return (UNION_CLASSES.get(held) || [held]).every((member) => {
				/** @type {string | null} */
				let owner = member;
				for (; owner !== null; owner = programParents.get(owner) || null) {
					const cell = `${owner}.${field}`;
					if (CELL_FIELDS.has(cell) || programCells.has(cell)) return true;
				}
				return false;
			});
		};
		// Each place borrowed from, by its state, with the type of the list or map it
		// holds, then of the one in that, for as long as an item is freed with it.
		/** @type {Map<string, string[]>} */
		const lentPlaces = new Map();
		/**
		 * @param {string} state a place's state, `Class.field[]` an item's
		 * @param {number} count how many lists deeper
		 * @returns {string} the state of an item there, as deep as an item is freed with its list
		 */
		const itemsOfPlace = (state, count) => {
			const place = state.replace(/(?:\[\])+$/, "");
			const { length } = lentPlaces.get(place) || [];
			const depth = (state.length - place.length) / 2 + count;
			return place + "[]".repeat(Math.min(depth, length));
		};
		/**
		 * @param {string} state a state
		 * @returns {{ any: string[], own: string[] } | null} the events that free what is borrowed of a field or local, anywhere and in the borrowing function itself, `null` where it is neither
		 */
		const freeingOf = (state) => {
			const isLocal = state.startsWith(LOCAL);
			if (!isLocal && !state.startsWith(PLACE)) return null;
			const place = state.replace(/(?:\[\])+$/, "");
			const depth = (state.length - place.length) / 2;
			const any = [FREES_PLACE + place];
			const lists = lentPlaces.get(place) || [];
			for (let i = 0; i < depth; i++) {
				any.push(
					`${FREES_PLACE}${place}${"[]".repeat(i + 1)}`,
					FREES_ITEMS + lists[i]
				);
			}
			return {
				any,
				own: isLocal
					? [REPLACES, MOVES, LETS_GO].map((what) => what + place)
					: [LETS_GO + place]
			};
		};
		// Where the count of weak ones is in the classes whose `ironclad.weak.drop` is added.
		/** @type {Set<number>} */
		const weakDrops = new Set();
		let hasMemory = false;
		// FnOnce, before any load or store: Binaryen ties each to the memory that exists.
		const ensureMemory = () => {
			if (hasMemory) return;
			hasMemory = true;
			// The heap starts after the literals: its bump pointer, at address 0, says where.
			if (staticEnd !== HEAP_START) {
				const bump = new Uint8Array(4);
				new DataView(bump.buffer).setInt32(0, staticEnd, true);
				segments.push({ address: 0, data: bump });
			}
			// Enough pages to hold every literal, and a vector read at its last byte;
			// the heap grows the memory past them.
			module.setMemory(
				Math.ceil((staticEnd + 16) / 65536),
				MAXIMUM_PAGES,
				"memory",
				segments.map(({ address, data }) => ({
					offset: module.i32.const(address),
					data,
					passive: false
				}))
			);
		};
		// Each string literal's address, by its text, in the static data before the heap.
		/** @type {Map<string, number>} */
		const literals = new Map();
		/** @type {Map<number, string>} */
		const literalTexts = new Map();
		/** @type {{ address: number, data: Uint8Array }[]} */
		const segments = [];
		let staticEnd = HEAP_START;

		/**
		 * Places a string literal once, as `strings.js` lays a string out, with a
		 * count that never changes.
		 * @param {string} text the literal's value
		 * @returns {number} its address
		 */
		const literalAddress = (text) => {
			const known = literals.get(text);
			if (known !== undefined) return known;
			if (hasMemory) {
				throw new Error(
					`the literal ${JSON.stringify(
						text
					)} came after the memory was laid out`
				);
			}
			usesStrings = true;
			let width = 1;
			for (let i = 0; i < text.length; i++) {
				if (text.charCodeAt(i) > 0xff) width = 2;
			}
			const data = new Uint8Array(CHARACTERS + text.length * width);
			const view = new DataView(data.buffer);
			view.setInt32(0, LITERAL, true);
			view.setInt32(4, text.length, true);
			view.setInt32(8, width, true);
			for (let i = 0; i < text.length; i++) {
				if (width === 1) data[CHARACTERS + i] = text.charCodeAt(i);
				else view.setUint16(CHARACTERS + i * 2, text.charCodeAt(i), true);
			}
			const address = staticEnd;
			segments.push({ address, data });
			staticEnd = Math.ceil((address + data.length) / 8) * 8;
			literals.set(text, address);
			literalTexts.set(address, text);
			return address;
		};

		/**
		 * Places a file's string literals: its code's and its tables', not its imports'.
		 * @param {string} source the file's source
		 * @param {string} at its absolute path
		 */
		const placeFileLiterals = (source, at) => {
			const compileTimeOnly = compileTimeOnlyOf(source, at);
			if (mayFold(source)) {
				const folded = foldConstants(source, at);
				for (const made of folded.regexps.values()) {
					if (made instanceof RegExp) placeRegExp(made);
				}
				// A folded table's strings are literals of the program.
				for (const table of folded.tables.values()) {
					if (typeof table === "string") continue;
					for (const entry of table.entries) {
						for (const part of entry) {
							if (typeof part === "string") literalAddress(part);
						}
					}
				}
			}
			new JavascriptSourceProcessor()
				.use({
					[NodeType.Program]: (site) => {
						for (const statement of statementsOf(site)) {
							if (isCompileTimeOnly(site, statement, compileTimeOnly)) continue;
							if (
								site.type(statement) !== NodeType.VariableDeclaration ||
								importOf(
									site,
									site.field(0, Field.declarations, statement),
									at
								) === null
							) {
								placeLiterals(site, statement);
							}
						}
					}
				})
				.process(source, { sourceType: "script" });
		};

		// Each regular expression's program, by its text, in the static data; or why it has none.
		/** @type {Map<string, number | string>} */
		const programs = new Map();
		/**
		 * Places a regular expression's program, as a literal is placed, unless one class tests it.
		 * @param {RegExp} regexp the expression
		 */
		const placeRegExp = (regexp) => {
			const key = String(regexp);
			if (programs.has(key)) return;
			/** @type {number[]} */
			let words;
			// A literal always parses: what the translator throws is a construct it refuses.
			try {
				words = regexpProgram(regexp.source, regexp.flags);
			} catch (err) {
				programs.set(key, /** @type {Error} */ (err).message);
				return;
			}
			const program = new Int32Array(words);
			const data = new Uint8Array(
				program.buffer,
				program.byteOffset,
				program.byteLength
			);
			const address = staticEnd;
			segments.push({ address, data });
			staticEnd = Math.ceil((address + data.length) / 8) * 8;
			programs.set(key, address);
		};

		/**
		 * @param {JavascriptPath} site the path
		 * @param {number} node a function or class
		 * @param {boolean=} exported whether it is what an assignment stores, as `module.exports = { … }`
		 */
		const placeLiterals = (site, node, exported = false) => {
			// A `require`'s request is linked, never read as a string.
			if (
				site.type(node) === NodeType.CallExpression &&
				site.type(site.field(0, Field.callee, node)) === NodeType.Identifier &&
				site.name(site.field(0, Field.callee, node)) === "require"
			) {
				return;
			}
			// A string `let x;` starts empty, though E0381 keeps that unread.
			if (
				site.type(node) === NodeType.VariableDeclarator &&
				site.field(0, Field.init, node) === 0
			) {
				literalAddress("");
			}
			// `String(flag)` gives one of these, and `String(value)` of a boxed one too.
			if (
				site.type(node) === NodeType.CallExpression &&
				site.type(site.field(0, Field.callee, node)) === NodeType.Identifier &&
				site.name(site.field(0, Field.callee, node)) === "String"
			) {
				literalAddress("true");
				literalAddress("false");
				literalAddress("undefined");
			}
			// What `join()` and `padStart(length)` take where nothing is written.
			if (
				site.type(node) === NodeType.CallExpression &&
				site.type(site.field(0, Field.callee, node)) ===
					NodeType.MemberExpression
			) {
				const callee = site.field(0, Field.callee, node);
				const method = site.name(site.field(0, Field.property, callee));
				if (method === "join") {
					literalAddress(",");
				} else if (method === "padStart" || method === "padEnd") {
					literalAddress(" ");
				}
			}
			// A dictionary literal's keys are strings, `{ opacity: "1" }` as `"opacity"`;
			// an export list's names are none.
			if (site.type(node) === NodeType.ObjectExpression && !exported) {
				const properties = site.fieldCount(Field.properties, node);
				for (let i = 0; i < properties; i++) {
					const key = site.field(
						0,
						Field.key,
						site.field(i, Field.properties, node)
					);
					if (site.type(key) === NodeType.Identifier) {
						literalAddress(site.name(key));
					} else if (site.type(key) === NodeType.Literal) {
						// `{ 9: … }` is keyed `"9"`.
						literalAddress(String(site.value(key)));
					}
				}
			}
			// All at once: `child` makes the whole list each time.
			for (const child of site.children(node)) {
				if (child === 0) continue;
				// A template's text, and what `String(flag)` gives for a part.
				if (site.type(child) === NodeType.TemplateElement) {
					literalAddress(templateText(site, child));
					literalAddress("true");
					literalAddress("false");
				}
				if (site.type(child) === NodeType.Literal) {
					const value = site.value(child);
					if (typeof value === "string") literalAddress(value);
					if (value instanceof RegExp) placeRegExp(value);
				}
				placeLiterals(
					site,
					child,
					site.type(node) === NodeType.AssignmentExpression
				);
			}
		};

		/**
		 * @param {string} code a file's source
		 * @param {string} filename its absolute path
		 * @param {boolean} runtime whether it is a runtime file
		 * @returns {{ problems: Problem[], facts: Facts }} its check, made once per compile
		 */
		const checked = (code, filename, runtime) => {
			const known = checks.get(filename);
			if (known !== undefined && known.code === code) return known;
			const made = { code, ...checkFile(code, filename, runtime) };
			checks.set(filename, made);
			return made;
		};

		// Whether the file being lowered gives up where its result would differ from Node.js.
		let isCareful = false;

		/**
		 * @returns {ExpressionRef} what ends the call where the program stops: a careful function gives up
		 */
		const stop = () => {
			if (!isCareful) return module.unreachable();
			usesErrors = true;
			return module.throw(ERROR_TAG, [module.i32.const(0)]);
		};

		let stackTraceLimitAdded = false;

		/**
		 * V8's `Error.stackTraceLimit`: compiled errors capture no stack, as
		 * Rust's do not, so it only holds what the program sets, from V8's `10`.
		 * @returns {string} its global, added the first time
		 */
		const stackTraceLimit = () => {
			if (!stackTraceLimitAdded) {
				stackTraceLimitAdded = true;
				module.addGlobal(
					STACK_TRACE_LIMIT,
					binaryen.f64,
					true,
					module.f64.const(10)
				);
			}
			return STACK_TRACE_LIMIT;
		};

		// Each file's index among the source map's sources.
		/** @type {Map<string, number>} */
		const debugFiles = new Map();
		// Every class of the program, whichever file declares it: a family spans files.
		/** @type {Map<string, Map<string, string | null>>} */
		const programClasses = new Map();
		// Each named form of a record family, `record#DraftOptions`, with the
		// family's record it is laid out as.
		/** @type {Map<string, string>} */
		const programForms = new Map();
		/** @type {Map<string, string>} */
		const programParents = new Map();
		// Each method's signature, `Class.method`, as the file declaring its class has it.
		/** @type {Map<string, Signature>} */
		const programMethods = new Map();
		// The prefix of the file declaring each class: its methods and glue are named behind it.
		/** @type {Map<string, string>} */
		const classPrefixes = new Map();
		// The file declaring each class, by its name.
		/** @type {Map<string, string>} */
		const classFiles = new Map();
		// Each class only types name, of a file the program does not hold: nothing
		// makes an instance of it, so what takes one compiles and never runs.
		/** @type {Set<string>} */
		const typeOnlyClasses = new Set();
		// Each file's names for a class the program has another of by that name.
		/** @type {Map<string, Set<string>>} */
		const otherClasses = new Map();

		/**
		 * Records the classes a program file declares, before any file is lowered.
		 * @param {Facts} facts the file's facts
		 * @param {string} prefix its prefix
		 * @param {string} file its name, for messages
		 * @param {string} filename its absolute path
		 */
		const addProgramClasses = (facts, prefix, file, filename) => {
			for (const [form, family] of facts.families) {
				programForms.set(form, family);
			}
			for (const {
				name,
				weak,
				wrapper,
				misplaced,
				record,
				line,
				column,
				at
			} of facts.counted) {
				const origin = facts.origins.get(name);
				const generics = programGenerics();
				const source = generics === null ? null : generics.sourceOf(filename);
				const place =
					generics === null || source === null
						? { line, column }
						: locationsOf(source, filename).get(generics.placeOf(filename, at));
				programCounted.push({
					name: record || (origin === undefined ? name : origin.name),
					weak,
					wrapper,
					misplaced,
					place: `${file}:${place.line}:${place.column + 1}`
				});
			}
			for (const [className, fields] of facts.classes) {
				// A union of classes is one, whichever file writes it: it has no field.
				if (UNION_CLASSES.has(className)) {
					programClasses.set(className, new Map());
					continue;
				}
				// A family, `record#Options`, holds every field any file gives it.
				const family =
					className.startsWith("record#") && !/^record#\d+$/.test(className);
				if (family && programClasses.has(className)) {
					const declared = /** @type {Map<string, string | null>} */ (
						programClasses.get(className)
					);
					for (const [field, type] of fields) {
						if (!declared.has(field) || declared.get(field) === null) {
							declared.set(field, type);
						}
					}
					continue;
				}
				if (facts.origins.has(className)) continue;
				// A record's shape is one class, whichever file writes it.
				if (className.startsWith("record#") && classPrefixes.has(className)) {
					continue;
				}
				if (classPrefixes.has(className)) {
					throw new Error(
						`${file}: the class \`${className}\` is declared in another file of the program too`
					);
				}
				programClasses.set(className, fields);
				classPrefixes.set(className, prefix);
				classFiles.set(className, filename);
				for (const cell of facts.cellFields) {
					if (cell.startsWith(`${className}.`)) programCells.add(cell);
				}
				for (const raw of facts.rawFields) {
					if (raw.startsWith(`${className}.`)) rawFields.add(raw);
				}
				for (const lent of facts.borrowFields) {
					if (!lent.startsWith(`${className}.`)) continue;
					borrowFields.add(lent);
					borrowingClasses.add(className);
					if (facts.mutableBorrowFields.has(lent)) {
						mutableBorrowFields.add(lent);
					}
				}
				for (const weak of facts.weakFields) {
					if (weak.startsWith(`${className}.`)) weakFields.add(weak);
				}
				const parent = facts.parents.get(className);
				if (parent !== undefined) programParents.set(className, parent);
			}
			for (const [name, signature] of facts.signatures) {
				const dot = name.indexOf(".");
				const className = name.slice(0, dot);
				if (
					dot !== -1 &&
					facts.classes.has(className) &&
					(!facts.origins.has(className) || facts.implemented.has(className))
				) {
					programMethods.set(name, signature);
				}
			}
		};

		/**
		 * Records the classes a program file's types alone name, once every file's own
		 * are: one of a file the program does not hold, or none where another class has
		 * its name.
		 * @param {Facts} facts the file's facts
		 * @param {string} filename its absolute path
		 */
		const addTypeOnlyClasses = (facts, filename) => {
			// Fields an intersection here adds to a class another file declares.
			for (const [className, added] of facts.widened) {
				const declared = programClasses.get(className);
				for (const [field, type] of declared === undefined ? [] : added) {
					if (
						!(/** @type {Map<string, string | null>} */ (declared).has(field))
					) {
						/** @type {Map<string, string | null>} */
						(declared).set(field, type);
					}
				}
			}
			/**
			 * @param {string} className a class the file names
			 * @returns {boolean} whether the program has another class of that name, or one it extends does
			 */
			const isOther = (className) => {
				const origin = facts.origins.get(className);
				const declared = classFiles.get(className);
				const parent = facts.parents.get(className);
				return (
					(origin !== undefined &&
						declared !== undefined &&
						declared !== origin.filename) ||
					(parent !== undefined && isOther(parent))
				);
			};
			for (const [className, fields] of facts.classes) {
				const origin = facts.origins.get(className);
				if (origin === undefined || /^(?:record|union)#/.test(className)) {
					continue;
				}
				const declared = classFiles.get(className);
				if (isOther(className)) {
					let named = otherClasses.get(filename);
					if (named === undefined) {
						named = new Set();
						otherClasses.set(filename, named);
					}
					named.add(className);
					continue;
				}
				if (declared === undefined) {
					classFiles.set(className, origin.filename);
					classPrefixes.set(className, `${origin.filename}:`);
					typeOnlyClasses.add(className);
					programClasses.set(className, new Map());
				}
				if (!typeOnlyClasses.has(className) || facts.named.has(className)) {
					continue;
				}
				// A file whose code reads nothing of it knows its name alone.
				const known = /** @type {Map<string, string | null>} */ (
					programClasses.get(className)
				);
				for (const [field, type] of fields) {
					if (!known.has(field)) known.set(field, type);
				}
				const parent = facts.parents.get(className);
				if (parent !== undefined) programParents.set(className, parent);
				for (const [name, signature] of facts.signatures) {
					if (name.startsWith(`${className}.`) && !programMethods.has(name)) {
						programMethods.set(name, signature);
					}
				}
			}
		};

		/**
		 * Gives each method and the drop glue of a class only types name a body that
		 * stops the program: with no instance, no call reaches one.
		 */
		const addTypeOnlyBodies = () => {
			for (const [name, signature] of programMethods) {
				const className = name.slice(0, name.indexOf("."));
				const { parameters, returns } = signature;
				if (
					!typeOnlyClasses.has(className) ||
					returns === null ||
					parameters.includes(null) ||
					module.getFunction(methodName(name)) !== 0
				) {
					continue;
				}
				module.addFunction(
					methodName(name),
					binaryen.createType([
						binaryen.i32,
						...parameters.map((type) =>
							wasmType(/** @type {string} */ (type), binaryen)
						)
					]),
					wasmType(returns, binaryen),
					[],
					module.unreachable()
				);
			}
			for (const className of typeOnlyClasses) {
				module.addFunction(
					`${classPrefix(className)}ironclad.drop.${className}`,
					binaryen.i32,
					binaryen.none,
					[],
					module.nop()
				);
			}
		};

		/**
		 * @param {string} className a class of the program
		 * @returns {string} the prefix of the file declaring it
		 */
		const classPrefix = (className) => classPrefixes.get(className) || "";

		/**
		 * @param {string} method a method, `Class.method`
		 * @returns {string} its function's name, behind the prefix of its class's file
		 */
		const methodName = (method) =>
			classPrefix(method.slice(0, method.indexOf("."))) + method;

		// Each class that extends or is extended, by its id: an instance's first word,
		// which a call of an overridden method and the drop glue dispatch on.
		/** @type {Map<string, number>} */
		const classIds = new Map();
		// Each class's fields at their offsets, natural alignment, and its size.
		/** @type {Map<string, { size: number, fields: Map<string, { offset: number, type: string | null }> }>} */
		const layouts = new Map();
		// Each class with a `[Symbol.dispose]()` method, Rust's `impl Drop`.
		/** @type {Set<string>} */
		const dropMethods = new Set();
		// Each counted class, whose instances count their holders as Rust's `Rc<T>`:
		// the count is the instance's first word, and the last release frees it.
		/** @type {Set<string>} */
		const programShared = new Set();
		// Each counted class only the program's loading makes: no holder is
		// counted, and none frees one, as Rust's `&'static` is never dropped.
		/** @type {Set<string>} */
		const programStatic = new Set();
		// Each class typed `Rc<C>` or `Weak<C>`, and where.
		/** @type {{ name: string, weak: boolean, wrapper: string, misplaced: boolean, place: string }[]} */
		const programCounted = [];
		// Each class counted for such a type, its fields checked as a `RefCell<T>`'s.
		/** @type {Set<string>} */
		const checkedClasses = new Set();
		// Each field holding a `Borrowed<T, "a">` its constructor was given,
		// `Class.field`, and each class with one, its own or inherited.
		/** @type {Set<string>} */
		const borrowFields = new Set();
		// Those of them holding a `MutablyBorrowed<T, "a">`, written through as well.
		/** @type {Set<string>} */
		const mutableBorrowFields = new Set();
		/** @type {Set<string>} */
		const borrowingClasses = new Set();
		// Each class a `Weak<C>` may point at, with its family: its instances
		// count those too, after their holders.
		/** @type {Set<string>} */
		const programWeak = new Set();
		// Each field typed `Weak<C>`, `Class.field`.
		/** @type {Set<string>} */
		const weakFields = new Set();
		// Each field, `Class.field`, its constructor sets to a static: Rust's `&'static`.
		/** @type {Set<string>} */
		const staticFields = new Set();

		/**
		 * @param {string} className a class
		 * @param {string} field one of its fields
		 * @returns {boolean} whether the field holds a static, its class's or a base's
		 */
		const isStaticField = (className, field) => {
			for (
				let owner = /** @type {string | undefined} */ (className);
				owner !== undefined;
				owner = programParents.get(owner)
			) {
				if (staticFields.has(`${owner}.${field}`)) return true;
			}
			return false;
		};

		// Each field typed `RawPointer<T>`, `Class.field`: a raw pointer to what another owns.
		/** @type {Set<string>} */
		const rawFields = new Set();

		/**
		 * @param {string} className a class
		 * @param {string} field one of its fields
		 * @returns {boolean} whether the field is a `RawPointer<T>`, its class's or a base's: a raw pointer
		 */
		const isRawField = (className, field) => {
			for (
				let owner = /** @type {string | undefined} */ (className);
				owner !== undefined;
				owner = programParents.get(owner)
			) {
				if (rawFields.has(`${owner}.${field}`)) return true;
			}
			return false;
		};

		/**
		 * @param {Set<string>} fields fields, each as `Class.field`
		 * @param {string | null} type what holds a field
		 * @param {string} field the field
		 * @returns {boolean} whether it is one of them, its class's or a base's
		 */
		const isFieldOf = (fields, type, field) => {
			if (fields.size === 0 || type === null) return false;
			/** @type {string | null} */
			let owner = unwrapped(type) || type;
			for (; owner !== null; owner = programParents.get(owner) || null) {
				if (fields.has(`${owner}.${field}`)) return true;
			}
			return false;
		};
		/**
		 * @param {string | null} type what holds a field
		 * @param {string} field the field
		 * @returns {boolean} whether it is a `Weak<C>`
		 */
		const isWeakField = (type, field) => isFieldOf(weakFields, type, field);
		/**
		 * @param {string | null} type what holds a field
		 * @param {string} field the field
		 * @returns {boolean} whether it holds a `Borrowed<T, "a">`, or a `MutablyBorrowed<T, "a">`
		 */
		const isBorrowField = (type, field) => isFieldOf(borrowFields, type, field);
		/**
		 * @param {string | null} type what holds a field
		 * @param {string} field the field
		 * @returns {boolean} whether it holds a `MutablyBorrowed<T, "a">`
		 */
		const isMutableBorrowField = (type, field) =>
			isFieldOf(mutableBorrowFields, type, field);
		/**
		 * @param {string} type a type
		 * @param {Set<string>=} seen the classes and records asked already
		 * @returns {boolean} whether all a value of it reaches is its own: nothing counted, borrowed, static or behind a raw pointer
		 */
		const ownsAlone = (type, seen = new Set()) => {
			const base = optionalBase(type) || type;
			if (isValueType(base) || ARRAY_ELEMENTS.has(base)) {
				return true;
			}
			const element = listElement(base);
			if (element !== null) return ownsAlone(element, seen);
			const key = keyOf(base);
			if (key !== null) {
				const value = tableValueOf(base);
				return (
					ownsAlone(key, seen) && (value === null || ownsAlone(value, seen))
				);
			}
			if (seen.has(base)) return true;
			seen.add(base);
			const layout = layouts.get(base);
			if (layout === undefined || programShared.has(base)) return false;
			return (
				[...layout.fields].every(
					([field, { type: held }]) =>
						held !== null &&
						!isStaticField(base, field) &&
						[borrowFields, rawFields, weakFields].every(
							(marked) => !isFieldOf(marked, base, field)
						) &&
						ownsAlone(held, seen)
				) &&
				(!programClasses.has(base) ||
					familyOf(base).every((member) => ownsAlone(member, seen)))
			);
		};
		/**
		 * @param {string | null} type a type
		 * @returns {boolean} whether it is a class holding a `Borrowed<T, "a">`
		 */
		const isBorrowing = (type) =>
			type !== null && borrowingClasses.has(unwrapped(type) || type);

		/**
		 * @param {string} name a record
		 * @returns {string[]} it and each record laid out as it is, which goes where it does: its family's forms, and its shape with or without a `Cell`
		 */
		const recordsLike = (name) => {
			const laidOut = (/** @type {string} */ record) =>
				withoutCells(programForms.get(record) || record);
			const own = laidOut(name);
			return [
				name,
				/** @type {string} */ (own),
				...[...programClasses.keys()].filter(
					(other) => other.startsWith("record#") && laidOut(other) === own
				)
			];
		};

		// Each record or class a value of several types may hold, `string | R`.
		/** @type {Set<string>} */
		const boxedTypes = new Set();
		// Each of those whose holders cannot be counted, and why.
		/** @type {Map<string, string>} */
		const singleHeld = new Map();
		/**
		 * Counts the holders of each record and class a value of several types may
		 * hold, as its strings are: a copy of one is one holder more, Rust's `Rc`.
		 */
		const countBoxed = () => {
			for (const name of boxedTypes) {
				if (!programClasses.has(name)) continue;
				/** @type {Set<string>} */
				const members = new Set();
				if (name.startsWith("record#")) {
					for (const member of recordsLike(name)) members.add(member);
				} else {
					for (const member of UNION_CLASSES.get(name) || [name]) {
						members.add(member);
					}
					// Its family with it, and each class a union holds with one of those.
					for (const member of members) {
						const parent = programParents.get(member);
						if (parent !== undefined) members.add(parent);
						for (const other of familyOf(member)) members.add(other);
						for (const [union, held] of UNION_CLASSES) {
							if (!programClasses.has(union) || !held.includes(member)) {
								continue;
							}
							for (const other of held) members.add(other);
						}
					}
				}
				const reason = [...members].some((member) =>
					programMethods.has(`${member}.${DROP_METHOD}`)
				)
					? "has a `[Symbol.dispose]()` method"
					: [...members].some((member) => borrowingClasses.has(member))
						? 'keeps a `Borrowed<T, "a">`'
						: null;
				if (reason !== null) {
					singleHeld.set(name, reason);
					continue;
				}
				for (const member of members) programShared.add(member);
			}
		};

		// Once every program file's classes are recorded: ids, layouts and `[Symbol.dispose]()` methods.
		const layOutClasses = () => {
			countBoxed();
			for (const className of borrowingClasses) {
				for (const member of familyOf(className)) borrowingClasses.add(member);
			}
			for (const { name, weak, wrapper, misplaced, place } of programCounted) {
				if (misplaced) {
					throw new Error(
						`${place}: a \`Weak<T>\` is a class's field of its own, not part of another type or of a \`@typedef\``
					);
				}
				if (!programClasses.has(name) || UNION_CLASSES.has(name)) {
					throw new Error(
						`${place}: \`${wrapper}<${name}>\` counts who holds a record or an instance of a class, as Rust's \`Rc\`: declare \`${name}\` as one`
					);
				}
				if (name.startsWith("record#")) {
					for (const member of recordsLike(name)) {
						checkedClasses.add(member);
						programShared.add(member);
						if (weak) programWeak.add(member);
					}
					continue;
				}
				let root = name;
				for (
					let owner = programParents.get(name);
					owner !== undefined;
					owner = programParents.get(owner)
				) {
					root = owner;
				}
				for (const member of familyOf(root)) checkedClasses.add(member);
				programShared.add(root);
				if (weak) for (const member of familyOf(root)) programWeak.add(member);
			}
			for (const [child, parent] of programParents) {
				for (const className of [parent, child]) {
					if (!classIds.has(className)) {
						classIds.set(className, classIds.size + 1);
					}
				}
			}
			// Each class a union may hold starts with its id, which tells it from the others.
			for (const union of programClasses.keys()) {
				if (!UNION_CLASSES.has(union)) continue;
				for (const className of [union, ...familyOf(union)]) {
					if (!classIds.has(className)) {
						classIds.set(className, classIds.size + 1);
					}
				}
			}
			// A class extending a counted one is counted too: a holder may see it as its parent.
			const marked = new Set(programShared);
			for (const className of programClasses.keys()) {
				let root = className;
				for (
					let owner = programParents.get(className);
					owner !== undefined;
					owner = programParents.get(owner)
				) {
					root = owner;
				}
				if (marked.has(root)) programShared.add(className);
			}
			for (const [union, members] of UNION_CLASSES) {
				if (!programClasses.has(union)) continue;
				const counted = members.filter((member) => programShared.has(member));
				if (counted.length === members.length) {
					programShared.add(union);
				} else if (counted.length > 0) {
					leftOutClasses.set(
						union,
						`\`${counted[0]}\` is counted and not each other class of the union is`
					);
				}
			}
			for (const [className, fields] of programClasses) {
				let size =
					(classIds.has(className) ? 4 : 0) +
					(programShared.has(className) ? 4 : 0) +
					(programWeak.has(className) ? 4 : 0);
				/** @type {Map<string, { offset: number, type: string | null }>} */
				const placed = new Map();
				for (const [field, type] of fields) {
					const bytes = type === null ? 4 : slotOf(type);
					size = Math.ceil(size / bytes) * bytes;
					placed.set(field, { offset: size, type });
					size += bytes;
				}
				layouts.set(className, { size: Math.max(size, 4), fields: placed });
			}
			// A family's form is laid out as its family, each field typed as it writes it.
			for (const [form, family] of programForms) {
				const base = layouts.get(family);
				const own = programClasses.get(form);
				if (base === undefined || own === undefined) continue;
				/** @type {Map<string, { offset: number, type: string | null }>} */
				const placed = new Map();
				for (const [field, { offset, type }] of base.fields) {
					const written = own.get(field);
					placed.set(field, {
						offset,
						type:
							written === undefined ||
							written === null ||
							type === null ||
							wasmType(written, binaryen) !== wasmType(type, binaryen)
								? type
								: written
					});
				}
				layouts.set(form, { size: base.size, fields: placed });
			}
			for (const className of borrowingClasses) {
				if (!programShared.has(className)) continue;
				throw new Error(
					`the class \`${className}\` keeps a \`Borrowed<T, "a">\` and is counted: a holder of it could outlive what it borrows`
				);
			}
			// A trait's method takes `&mut self` when an impl does: inferred over
			// every file, an override elsewhere makes the method it overrides
			// `&mut self`, and each method calling that one.
			for (const [name, signature] of programMethods) {
				if (programMutating.has(name)) signature.mutatesThis = true;
			}
			for (const [name, signature] of programMethods) {
				const dot = name.indexOf(".");
				if (signature.drops) {
					if (programShared.has(name.slice(0, dot))) {
						throw new Error(
							`the class \`${name.slice(0, dot)}\` is counted, by an \`Rc<T>\` or \`Weak<T>\` of it, and has a \`[Symbol.dispose]()\` method: its last holder frees it`
						);
					}
					dropMethods.add(name.slice(0, dot));
				}
			}
		};

		/**
		 * @param {string} className a class
		 * @returns {string[]} it and every class that extends it, at any depth
		 */
		const familyOf = (className) =>
			(UNION_CLASSES.get(className) || [className]).flatMap(familyOfClass);

		/**
		 * @param {string} className a class, no union of them
		 * @returns {string[]} it and every class that extends it, at any depth
		 */
		const familyOfClass = (className) =>
			[...programClasses.keys()].filter((other) => {
				for (
					let at = /** @type {string | undefined} */ (other);
					at !== undefined;
					at = programParents.get(at)
				) {
					if (at === className) return true;
				}
				return false;
			});

		/**
		 * @param {string} type a type
		 * @param {string} base a type
		 * @returns {boolean} whether it is that type, or a class that extends it
		 */
		const extendsClass = (type, base) =>
			type === base ||
			(programClasses.has(base) &&
				(UNION_CLASSES.has(type)
					? familyOf(type).every((member) => familyOf(base).includes(member))
					: familyOf(base).includes(type)));

		/**
		 * @param {string} className a class
		 * @param {string} method a method's name
		 * @returns {string | null} the method an instance of it runs, `Class.method`: its own or the one it inherits
		 */
		const methodOf = (className, method) => {
			for (
				let at = /** @type {string | undefined} */ (className);
				at !== undefined;
				at = programParents.get(at)
			) {
				if (programMethods.has(`${at}.${method}`)) return `${at}.${method}`;
			}
			return null;
		};

		/**
		 * @param {string} type a type
		 * @returns {boolean} whether it is a class of the program, or `undefined` or one
		 */
		const isSharedClass = (type) => {
			const base = optionalBase(type);
			return programClasses.has(base === null ? type : base);
		};

		const { exposure } = options;
		const exposedClasses = new Set(exposure && exposure.classes);
		const keeperName = () =>
			`${filePrefixes.get(/** @type {Exposure} */ (exposure).keeper)}keepInstance`;

		// Each class JavaScript reads through a facade: its fields where they are, and its drop glue.
		/** @type {Record<string, SharedClass>} */
		const sharedClasses = {};
		/**
		 * Shares a type an export takes or returns, and every class its fields reach.
		 * @param {string} type a type
		 */
		const share = (type) => {
			const base = optionalBase(type);
			const named = base === null ? type : base;
			const element = listElement(named);
			if (element !== null) {
				share(element);
				return;
			}
			const box = boxedOf(named);
			if (box !== null) {
				if (box.pointer !== null) share(box.pointer);
				return;
			}
			if (!programClasses.has(named) || named in sharedClasses) return;
			const layout =
				/** @type {{ fields: Map<string, { offset: number, type: string | null }> }} */ (
					layouts.get(named)
				);
			const drop = `ironclad.drop:${named}`;
			sharedClasses[named] = {
				drop,
				getters: [],
				...(programStatic.has(named) && { isStatic: true }),
				...(named.startsWith("record#") && { leftOut: droppedOf(named) }),
				fields: Array.from(layout.fields, ([name, field]) => ({
					name,
					offset: field.offset,
					type: /** @type {string} */ (field.type)
				}))
			};
			module.addFunctionExport(
				`${classPrefix(named)}ironclad.drop.${named}`,
				drop
			);
			for (const name of layout.fields.keys()) {
				if (!isWeakField(named, name)) continue;
				throw new Error(
					`the class \`${named}\` is given to JavaScript, which cannot tell whether what its \`Weak<T>\` \`${name}\` points at is still alive`
				);
			}
			// A class's fields are typed: `addClass` refuses one that is not.
			for (const field of layout.fields.values()) {
				if (field.type !== null) share(field.type);
			}
		};

		/**
		 * Shares a class a host's lent array holds, with its getters of a string,
		 * number or boolean, which the copy written back for JavaScript reads.
		 * @param {string} type an `Array<C>`, perhaps `undefined`
		 */
		const shareCopied = (type) => {
			share(type);
			const named = listElement(optionalBase(type) || type);
			if (named === null || !(named in sharedClasses)) return;
			const { getters } = sharedClasses[named];
			if (getters.length > 0) return;
			for (const [method, signature] of programMethods) {
				if (!method.startsWith(`${named}.get:`)) continue;
				const returns = signature.returns;
				if (returns === null || !COPIED_RETURNS.has(returns)) continue;
				const exported = `ironclad.get:${method}`;
				getters.push({
					name: method.slice(named.length + 5),
					exported,
					returns
				});
				module.addFunctionExport(methodName(method), exported);
			}
		};

		// Each record a literal of which gives a field it leaves out a value, with the
		// field: JavaScript would find none there.
		/** @type {Map<string, Set<string>>} */
		const droppedWrites = new Map();
		/**
		 * @param {string} record a record's class
		 * @returns {Set<string>} the fields a literal gives a value nothing holds, filled as code is lowered
		 */
		const droppedOf = (record) => {
			let fields = droppedWrites.get(record);
			if (fields === undefined) {
				fields = new Set();
				droppedWrites.set(record, fields);
			}
			return fields;
		};
		// The dispatch functions added, by name.
		/** @type {Set<string>} */
		const dispatchers = new Set();
		// Each program file's start function, in the order Node.js runs their top-level code.
		/** @type {string[]} */
		const starts = [];
		// Each module-level table of literals: its global, what its making reads and
		// calls, and the global saying whether the program reads it, so it is made.
		/** @type {{ table: string, events: string[], from: number, to: number }[]} */
		const literalTables = [];
		// What making each module-level table calls, by its file and name.
		/** @type {{ table: string, calls: string[] }[]} */
		const tableCalls = [];
		// Each function that could not be lowered, by its name in the module: why.
		/** @type {Map<string, { file: string, name: string, own: { start: number, text: string }[], found: { start: number, text: string }[] }>} */
		const stubs = new Map();
		// Why each class left out was, by name: code using it refuses.
		/** @type {Map<string, string>} */
		const leftOutClasses = new Map();
		// Why each file left out was, by its path: a function requiring it refuses.
		/** @type {Map<string, string>} */
		const leftOutFiles = new Map();
		// Each record whose drop glue is in the module.
		/** @type {Set<string>} */
		const gluedRecords = new Set();
		// Each global module state in a `let` writes, by its name in the module.
		/** @type {Set<string>} */
		const mutableGlobals = new Set();
		// Each program file's prefix, by path, known before any is lowered: a cycle calls ahead.
		/** @type {Map<string, string>} */
		const filePrefixes = new Map();
		// Each program file's prefix and module-level constants, by path, for the files importing them.
		// Each program file's functions lending what they return, by path.
		/** @type {Map<string, Set<string>>} */
		const lendersByFile = new Map();
		// Which parameters one of those lends back, `file\0name`, where it lends nothing else.
		/** @type {Map<string, Set<number>>} */
		const lentParameters = new Map();
		// Each function called before its file is lowered, not known to lend, `file\0name`.
		/** @type {Set<string>} */
		const calledAhead = new Set();
		/**
		 * @param {string} filename the file declaring a function
		 * @param {string} name the function, a method as `Class.method`
		 * @returns {boolean} whether it lends what it returns
		 */
		const lendsThere = (filename, name) => {
			const theirs = lendersByFile.get(filename);
			if (theirs !== undefined) return theirs.has(name);
			const key = `${filename}\0${name}`;
			if (options.lenders !== undefined && options.lenders.has(key)) {
				return true;
			}
			calledAhead.add(key);
			return false;
		};
		/**
		 * @returns {Record<string, ExposedReceiver>} how each exposed method takes its receiver, by the export's name
		 */
		const exposeMethods = () => {
			/** @type {Record<string, ExposedReceiver>} */
			const exposed = {};
			const lenders = new Set(
				[...lendersByFile.values()].flatMap((names) => [...names])
			);
			for (const { name, className, method } of exposure === undefined
				? []
				: exposure.methods) {
				const runs = familyOf(className).map(
					(member) => /** @type {string} */ (methodOf(member, method))
				);
				const signatures = runs.map(
					(run) => /** @type {Signature} */ (programMethods.get(run))
				);
				const lending = runs.filter(
					(run, i) => lenders.has(run) || signatures[i].lendsThis === true
				);
				if (lending.length > 0 && lending.length < runs.length) {
					throw new Error(
						`\`${className}.${method}\` does not enter a dynamic file: \`${lending[0]}\` lends what it returns, and another override gives it away`
					);
				}
				exposed[name] = {
					lends: lending.length > 0,
					mutates: signatures.some(({ mutatesThis }) => mutatesThis)
				};
			}
			return exposed;
		};
		/**
		 * Exports what drops an instance of each exposed class.
		 * @returns {Record<string, ExposedClass>} what the dynamic side needs of each
		 */
		const exposeClasses = () => {
			/** @type {Record<string, ExposedClass>} */
			const exposed = {};
			for (const className of exposedClasses) {
				const layout = layouts.get(className);
				if (layout === undefined) continue;
				const drop = `ironclad.expose:${className}`;
				module.addFunctionExport(
					`${classPrefix(className)}ironclad.drop.${className}`,
					drop
				);
				exposed[className] = {
					drop,
					members: familyOf(className).map((member) => {
						const id = classIds.get(member);
						return [member, id === undefined ? null : id];
					}),
					holders: programShared.has(className)
						? classIds.has(className)
							? 4
							: 0
						: null,
					isStatic: programStatic.has(className),
					fields: layout.fields
				};
			}
			return exposed;
		};
		/** @type {Map<string, { prefix: string, globals: Map<string, string>, values: Map<string, number | bigint>, texts: Map<string, string>, enums: Set<string>, unreadable: Map<string, string>, mutable: Set<string>, cells: Set<string>, regexps: Map<string, RegExpEntry> }>} */
		const fileGlobals = new Map();

		/**
		 * Declares a function of a dynamic file, which whoever links the two gives.
		 * @param {string} name its name in the module
		 * @param {Signature} signature the types the strict file gives it
		 * @returns {void}
		 */
		const addExternal = (name, { parameters, returns }) => {
			// `boundary.js` made the file declaring it, and checked its types.
			module.addFunctionImport(
				name,
				EXTERNAL_MODULE,
				name,
				binaryen.createType(
					parameters.map((type) =>
						wasmType(/** @type {string} */ (type), binaryen)
					)
				),
				wasmType(/** @type {string} */ (returns), binaryen)
			);
			// What `surface.js` reads and writes an item by calls nothing back.
			if (!/strict\$tape\d+$/.test(name)) externalNames.push(name);
			externalTypes.push(...[...parameters, returns].map(String));
		};

		/**
		 * Lowers one file's functions into the module, its names behind a prefix.
		 * @param {string} code the source
		 * @param {string} file its name, for messages
		 * @param {string} filename its absolute path, to follow `require` and `@import` from
		 * @param {string} prefix put before each of its functions and globals, `""` for the entry file
		 * @param {boolean} runtime whether it is a runtime file, whose functions the compiler calls
		 * @returns {Record<string, Signature>} its exported functions' signatures
		 */
		const lowerFile = (code, file, filename, prefix, runtime) => {
			events = [];
			isCareful =
				options.careful !== undefined && options.careful.has(filename);
			// A copy's places are its generic's, as written.
			const generics = programGenerics();
			const written = generics === null ? null : generics.sourceOf(filename);
			const placed = locationsOf(written === null ? code : written, filename);
			/**
			 * @param {number} at a place in the code
			 * @returns {number} that place in the file, before its static methods were lowered and copies of its generics made
			 */
			const originOf = (at) =>
				generics === null ? at : generics.placeOf(filename, at);
			/**
			 * @param {number} at a place in the code
			 * @returns {boolean} whether a report leaves out what is refused there, as copies are compiled in its place
			 */
			const isMoot = (at) =>
				generics !== null && generics.isBesideCopies(filename, at);
			const locations =
				written === null
					? placed
					: { get: (/** @type {number} */ at) => placed.get(originOf(at)) };
			originsOf.set(file, originOf);
			placesOf.set(filename, (at) => {
				const { line, column } = locations.get(at);
				return `${file}:${line}:${column + 1}`;
			});
			/**
			 * @param {number} start where a node starts
			 * @param {number} end where it ends
			 * @returns {string} its source
			 */
			const sourceOf = (start, end) => code.slice(start, end);
			const { problems, facts } = checked(code, filename, runtime);
			const { trial } = options;
			// What is found of a file a report is about.
			/** @type {FileTrial | undefined} */
			const tried =
				trial !== undefined && trial.files.has(filename)
					? { problems, refused: [], classes: new Map(), lowered: [] }
					: undefined;
			if (tried !== undefined) {
				if (written !== null) {
					tried.problems = placedProblems(problems, code, locations, isMoot);
				}
				/** @type {Trial} */ (trial).found.set(filename, tried);
			}
			const leftOutBefore = leftOutClasses.size;
			const others = otherClasses.get(filename);
			const otherClassRegExp =
				others === undefined
					? null
					: new RegExp(
							`(?<![\\w$#])(?:${[...others].join("|").replace(/\$/g, "\\$")})(?![\\w$])`
						);
			/**
			 * @param {string} type a type
			 * @param {number} start where it is read
			 */
			const refuseOtherClass = (type, start) => {
				if (
					otherClassRegExp !== null &&
					otherClassRegExp.test(
						type.replace(/union#\d+/g, (union) =>
							/** @type {string[]} */ (UNION_CLASSES.get(union)).join(" ")
						)
					)
				) {
					throw new Refusal(
						`\`${type}\` names a class of a file the program does not hold, and it has another of that name`,
						start
					);
				}
			};
			const isTried = trial === undefined || tried !== undefined;
			for (const typeName of facts.hosts.keys()) hostTypes.add(typeName);
			/** @type {number[]} */
			const lineStarts = [0];
			for (
				let at = code.indexOf("\n");
				at !== -1;
				at = code.indexOf("\n", at + 1)
			) {
				lineStarts.push(at + 1);
			}
			// Each checker problem, where it is: one in a function stops only that function.
			/** @type {{ start: number, text: string }[]} */
			const stubbed = [];
			let stopsFile = false;
			// Each function left out with no signature, by name: why.
			/** @type {Map<string, { start: number, text: string }[]>} */
			const unsigned = new Map();
			// Each class left out: what its methods' problems stop is left out with it.
			/** @type {number[]} */
			const leftOut = [];
			const located = problems.map((problem) => {
				const start = lineStarts[problem.line - 1] + problem.column - 1;
				let { line, column } = problem.written || problem;
				if (
					(isTypeScript(filename) || written !== null) &&
					problem.written === undefined
				) {
					({ line, column } = locations.get(start));
					column++;
				}
				return {
					start,
					text: `${file}:${line}:${column}: ${problem.message} (${problem.rule})`
				};
			});
			const usesArrays = [...facts.types.values()].some(
				(type) => type !== null && ARRAY_ELEMENTS.has(type)
			);
			const usesListTypes = [...facts.types.values()].some(
				(type) => listElement(type) !== null
			);
			if (usesListTypes) usesLists = true;
			const usesTableTypes = [...facts.types.values()].some(
				(type) => keyOf(type) !== null
			);
			if (usesTableTypes) usesTables = true;
			if (
				usesArrays ||
				usesListTypes ||
				usesTableTypes ||
				facts.classes.size > 0
			) {
				usesHeap = true;
			}

			/**
			 * @param {string | null} type a type
			 * @returns {boolean} whether a binding of it owns memory: a typed array or an instance
			 */
			const isOwned = (type) =>
				type !== null &&
				(optionalBase(type) !== null
					? isOwned(optionalBase(type))
					: ARRAY_ELEMENTS.has(type) ||
						programClasses.has(type) ||
						type === MATCH ||
						listElement(type) !== null ||
						keyOf(type) !== null);

			/**
			 * @param {string | null} type a type
			 * @returns {boolean} whether it is a string, or a string that may be `undefined`: counted references
			 */
			const isText = (type) =>
				type === "string" || (type !== null && optionalBase(type) === "string");

			/**
			 * @param {string | null} type a type
			 * @returns {boolean} whether it is a function, or one of several things that may be, in a program that counts them
			 */
			const isCounted = (type) => {
				if (type === null) return false;
				const base = unwrapped(type) || type;
				return functionOf(base) !== null && counts(base);
			};

			/**
			 * @param {string | null} type a type
			 * @returns {string | null} what its items are, a map's its values, `null` where it has none
			 */
			const itemTypeOf = (type) => {
				if (type === null) return null;
				const held = unwrapped(type) || type;
				return listElement(held) || tableValueOf(held);
			};
			/**
			 * @param {string | null} type a type
			 * @returns {boolean} whether a value of it is freed when what holds it lets go
			 */
			const isFreed = (type) => {
				if (type === null || isText(type)) return false;
				const held = unwrapped(type) || type;
				const boxed = boxedOf(held);
				if (boxed !== null) return boxed.pointer !== null;
				return isOwned(held) && !programStatic.has(held);
			};
			/**
			 * @param {string} state a place's state
			 * @param {string} type what it holds
			 */
			const notePlace = (state, type) => {
				/** @type {string[]} */
				const lists = [];
				for (
					let list = /** @type {string | null} */ (type);
					list !== null && isFreed(itemTypeOf(list));
					list = itemTypeOf(list)
				) {
					lists.push(String(withoutCells(unwrapped(list) || list)));
				}
				const known = lentPlaces.get(state);
				if (known === undefined || known.length < lists.length) {
					lentPlaces.set(state, lists);
				}
			};
			/**
			 * @param {string | null} type what holds a field
			 * @param {string} field the field
			 * @returns {string[]} the field's state, one for each class of a union: by the first class of its family that has it
			 */
			const placesIn = (type, field) => {
				if (type === null) return [];
				const held = unwrapped(type) || type;
				/** @type {string[]} */
				const found = [];
				for (const member of UNION_CLASSES.get(held) || [held]) {
					/** @type {string | null} */
					let owner = /** @type {string} */ (
						withoutCells(programForms.get(member) || member)
					);
					let declared = "";
					for (; owner !== null; owner = programParents.get(owner) || null) {
						const fields =
							programClasses.get(owner) || programClasses.get(member);
						const written = fields && fields.get(field);
						if (typeof written !== "string" || !isFreed(written)) continue;
						declared = `${PLACE}${owner}.${field}`;
						notePlace(declared, written);
					}
					if (declared !== "") found.push(declared);
				}
				return found;
			};
			/**
			 * @param {string | null} type a type
			 * @returns {boolean} whether it is a counted class, or `T | null` of one
			 */
			const isShared = (type) =>
				type !== null && programShared.has(optionalBase(type) || type);

			/**
			 * @param {string} type a counted class, or `T | null` of one
			 * @returns {number} where its count of holders is: after the class id of a family
			 */
			const holdersAt = (type) =>
				classIds.has(optionalBase(type) || type) ? 4 : 0;

			/**
			 * @param {() => ExpressionRef} instance an instance of a class held weakly, never absent
			 * @param {string} type its class, or `T | null` of it
			 * @returns {ExpressionRef} one more `Weak<C>` counted
			 */
			const countWeak = (instance, type) =>
				module.i32.store(
					holdersAt(type) + 4,
					4,
					instance(),
					module.i32.add(
						module.i32.load(holdersAt(type) + 4, 4, instance()),
						module.i32.const(1)
					)
				);

			/**
			 * @param {string} type a class held weakly, or `T | null` of it
			 * @returns {string} what lets go of a `Weak<C>`: the last frees the block of a dead instance
			 */
			const weakDrop = (type) => {
				const at = holdersAt(type) + 4;
				const drop = `ironclad.weak.drop.${at}`;
				if (weakDrops.has(at)) return drop;
				weakDrops.add(at);
				separately(() => {
					const instance = () => module.local.get(0, binaryen.i32);
					const left = () => module.local.get(1, binaryen.i32);
					module.addFunction(
						drop,
						binaryen.i32,
						binaryen.none,
						[binaryen.i32],
						module.block(null, [
							module.if(module.i32.eqz(instance()), module.return()),
							module.i32.store(
								at,
								4,
								instance(),
								module.local.tee(
									1,
									module.i32.sub(
										module.i32.load(at, 4, instance()),
										module.i32.const(1)
									),
									binaryen.i32
								)
							),
							module.if(
								module.i32.eqz(
									module.i32.or(left(), module.i32.load(at - 4, 4, instance()))
								),
								module.call(
									`${HEAP_PREFIX}release`,
									[instance()],
									binaryen.none
								)
							)
						])
					);
				})();
				return drop;
			};

			/**
			 * @param {string} className a class
			 * @returns {string} its drop glue: frees what its fields own, then the instance
			 */
			const glueOf = (className) =>
				`${classPrefix(className)}ironclad.drop.${className}`;

			/**
			 * Frees an owned value: an array's block, or an instance through its
			 * class's drop glue. A `[Symbol.dispose]()` method is the program's to call.
			 * @param {string} owned a typed array, class, collection or string, or `T | undefined` of one
			 * @param {ExpressionRef} value its address, `0` for none
			 * @returns {ExpressionRef} the call
			 */
			const releaseValue = (owned, value) => {
				if (isCounted(owned)) {
					return module.call(FUNCTION_RELEASE, [value], binaryen.none);
				}
				// A `T | undefined` is `0` for `undefined`, which every release skips.
				const base = optionalBase(owned);
				const type = base === null ? owned : base;
				if (type === "string") usesStrings = true;
				if (type === MATCH) usesMatches = true;
				// The value may come from a call, `release(list.pop())`: it still runs.
				if (programStatic.has(type)) return module.drop(value);
				if (boxedOf(type) !== null) {
					return module.call(boxedGlue(type), [value], binaryen.none);
				}
				return module.call(
					type === "string"
						? `${STRINGS_PREFIX}stringRelease`
						: type === MATCH
							? `${MATCHES_PREFIX}matchFree`
							: programClasses.has(type)
								? glueOf(type)
								: listElement(type) !== null
									? listGlue(type)
									: keyOf(type) !== null
										? tableGlue(type)
										: `${HEAP_PREFIX}release`,
					[value],
					binaryen.none
				);
			};

			/**
			 * A boxed value's drop glue: its string let go, its record freed; a
			 * number or nothing holds nothing.
			 * @param {string} type a boxed type, perhaps `| undefined`
			 * @returns {string} the glue's name, the glue added the first time
			 */
			const boxedGlue = separately((/** @type {string} */ type) => {
				const box = /** @type {{ pointer: string | null }} */ (
					boxedOf(optionalBase(type) || type)
				);
				const name = `ironclad.drop.boxed:${box.pointer || "string"}`;
				if (module.getFunction(name) !== 0) return name;
				usesStrings = true;
				const value = () => module.local.get(0, binaryen.f64);
				const tag = () =>
					module.i32.wrap(
						module.i64.shr_u(
							module.i64.reinterpret(value()),
							module.i64.const(BigInt(48))
						)
					);
				const pointer = () => module.i32.wrap(module.i64.reinterpret(value()));
				module.addFunction(
					name,
					binaryen.f64,
					binaryen.none,
					[],
					module.block(null, [
						module.if(
							module.i32.eq(tag(), module.i32.const(BOXED_STRING)),
							releaseValue("string", pointer()),
							box.pointer === null
								? module.nop()
								: module.if(
										module.i32.eq(tag(), module.i32.const(BOXED_POINTER)),
										releaseValue(box.pointer, pointer())
									)
						)
					])
				);
				return name;
			});

			/**
			 * A boxed value held once more: its string or record counted.
			 * @param {string} type a boxed type, perhaps `| undefined`
			 * @returns {string} the function's name, the function added the first time
			 */
			const boxedHold = separately((/** @type {string} */ type) => {
				const { pointer } = /** @type {{ pointer: string | null }} */ (
					boxedOf(optionalBase(type) || type)
				);
				const name = `ironclad.hold.boxed:${pointer || "string"}`;
				if (module.getFunction(name) !== 0) return name;
				usesStrings = true;
				const bits = () =>
					module.i64.reinterpret(module.local.get(0, binaryen.f64));
				const tagIs = (/** @type {number} */ tag) =>
					module.i32.eq(
						module.i32.wrap(
							module.i64.shr_u(bits(), module.i64.const(BigInt(48)))
						),
						module.i32.const(tag)
					);
				const at = pointer === null ? 0 : holdersAt(pointer);
				const held = () => module.i32.wrap(bits());
				module.addFunction(
					name,
					binaryen.f64,
					binaryen.none,
					[],
					module.if(
						tagIs(BOXED_STRING),
						module.call(
							`${STRINGS_PREFIX}stringRetain`,
							[held()],
							binaryen.none
						),
						pointer === null || programStatic.has(pointer)
							? undefined
							: module.if(
									tagIs(BOXED_POINTER),
									module.i32.store(
										at,
										4,
										held(),
										module.i32.add(
											module.i32.load(at, 4, held()),
											module.i32.const(1)
										)
									)
								)
					)
				);
				return name;
			});

			/**
			 * Each array type's drop glue: its items released by their type, then its blocks.
			 * @param {string} type an `Array<T>`
			 * @returns {string} the glue's name, the glue added the first time
			 */
			const listGlue = separately((/** @type {string} */ type) => {
				const name = `${prefix}ironclad.drop.${type}`;
				if (listGlues.has(name)) return name;
				listGlues.add(name);
				usesLists = true;
				const element = /** @type {string} */ (listElement(type));
				const array = () => module.local.get(0, binaryen.i32);
				/** @type {ExpressionRef[]} */
				const code = [
					module.if(module.i32.eqz(array()), module.return()),
					// A host's array lent for the call is `instantiate`'s to write back and free.
					module.if(
						module.call(`${ARRAYS_PREFIX}arrayLent`, [array()], binaryen.i32),
						module.return()
					)
				];
				const box = boxedOf(optionalBase(element) || element);
				if (isOwned(element) || isText(element) || box !== null) {
					// A cursor over the items and their end, read once: nothing here grows the array.
					const bytes = () => module.i32.const(slotOf(element));
					const cursor = () => module.local.get(1, binaryen.i32);
					const word = () => module.i32.load(0, 4, cursor());
					// A boxed item's tag is the upper 16 bits of its double.
					const tagIs = (/** @type {number} */ wanted) =>
						module.i32.eq(
							module.local.get(3, binaryen.i32),
							module.i32.const(wanted)
						);
					/** @type {ExpressionRef[]} */
					const released = [];
					if (isText(element)) events.push(`${WRITES}[]`, `${WRITES}[]*`);
					if (box === null) {
						released.push(releaseValue(element, word()));
					} else {
						usesStrings = true;
						released.push(
							module.local.set(3, module.i32.load16_u(6, 2, cursor())),
							module.if(
								tagIs(BOXED_STRING),
								releaseValue("string", word()),
								box.pointer === null
									? undefined
									: module.if(
											tagIs(BOXED_POINTER),
											releaseValue(box.pointer, word())
										)
							)
						);
					}
					code.push(
						module.local.set(1, module.i32.load(12, 4, array())),
						module.local.set(
							2,
							module.i32.add(
								cursor(),
								module.i32.mul(
									module.call(
										`${ARRAYS_PREFIX}arrayLength`,
										[array()],
										binaryen.i32
									),
									bytes()
								)
							)
						),
						module.block("done", [
							module.loop(
								"next",
								module.block(null, [
									module.br(
										"done",
										module.i32.ge_u(cursor(), module.local.get(2, binaryen.i32))
									),
									...released,
									module.local.set(1, module.i32.add(cursor(), bytes())),
									module.br("next")
								])
							)
						])
					);
				}
				code.push(
					module.call(`${ARRAYS_PREFIX}arrayFree`, [array()], binaryen.none)
				);
				module.addFunction(
					name,
					binaryen.i32,
					binaryen.none,
					[binaryen.i32, binaryen.i32, binaryen.i32],
					module.block(null, code)
				);
				return name;
			});

			/**
			 * @param {string} type a type owning something
			 * @param {number} offset where one is
			 * @param {ExpressionRef} pointer from there
			 * @returns {ExpressionRef} it, read
			 */
			const loadOwned = (type, offset, pointer) =>
				isBoxed(type)
					? module.f64.load(offset, 8, pointer)
					: module.i32.load(offset, 4, pointer);

			/**
			 * A table type's function releasing each live entry's key and value, by their types.
			 * @param {string} type a map or set type
			 * @returns {string | null} its name, the function added the first time; `null` when they own nothing
			 */
			const tableEmpty = separately((/** @type {string} */ type) => {
				const key = /** @type {string} */ (keyOf(type));
				const value = tableValueOf(type);
				/** @type {[number, string][]} */
				const owned = [];
				if (isOwned(key) || isText(key)) owned.push([LOW, key]);
				if (
					value !== null &&
					(isOwned(value) || isText(value) || isBoxed(value))
				) {
					owned.push([VALUE, value]);
				}
				if (owned.length === 0) return null;
				const name = `${prefix}ironclad.empty.${type}`;
				if (tableFunctions.has(name)) return name;
				tableFunctions.add(name);
				const table = () => module.local.get(0, binaryen.i32);
				const index = () => module.local.get(1, binaryen.i32);
				const entry = () => module.local.get(2, binaryen.i32);
				const body = module.block("done", [
					module.loop(
						"next",
						module.block(null, [
							module.br(
								"done",
								module.i32.ge_s(
									index(),
									module.call(`${MAPS_PREFIX}mapUsed`, [table()], binaryen.i32)
								)
							),
							module.local.set(
								2,
								module.call(
									`${MAPS_PREFIX}mapEntryAt`,
									[table(), index()],
									binaryen.i32
								)
							),
							module.if(
								entry(),
								module.block(
									null,
									owned.map(([offset, owner]) =>
										releaseValue(owner, loadOwned(owner, offset, entry()))
									)
								)
							),
							module.local.set(1, module.i32.add(index(), module.i32.const(1))),
							module.br("next")
						])
					)
				]);
				module.addFunction(
					name,
					binaryen.i32,
					binaryen.none,
					[binaryen.i32, binaryen.i32],
					body
				);
				return name;
			});

			/**
			 * Each map and set type's drop glue: its entries released by their types, then its blocks.
			 * @param {string} type a map or set type
			 * @returns {string} the glue's name, the glue added the first time
			 */
			const tableGlue = separately((/** @type {string} */ type) => {
				const name = `${prefix}ironclad.drop.${type}`;
				if (tableFunctions.has(name)) return name;
				tableFunctions.add(name);
				usesTables = true;
				const table = () => module.local.get(0, binaryen.i32);
				const empty = tableEmpty(type);
				/** @type {ExpressionRef[]} */
				const code = [module.if(module.i32.eqz(table()), module.return())];
				if (empty !== null) {
					code.push(module.call(empty, [table()], binaryen.none));
				}
				code.push(
					module.call(`${MAPS_PREFIX}mapFree`, [table()], binaryen.none)
				);
				module.addFunction(
					name,
					binaryen.i32,
					binaryen.none,
					[],
					module.block(null, code)
				);
				return name;
			});

			/**
			 * Declares a function the host gives, the first time code needs it.
			 * @param {"has" | "get" | "call"} kind which
			 * @param {string} typeName the object's type
			 * @param {string} property its property
			 * @returns {{ name: string, member: import("./typecheck").HostMember }} the function's name in the module, and the property
			 */
			const hostImport = (kind, typeName, property) => {
				const member = /** @type {import("./typecheck").HostMember} */ (
					/** @type {Map<string, import("./typecheck").HostMember>} */ (
						facts.hosts.get(typeName)
					).get(property)
				);
				const base = `${kind}:${typeName}.${property}`;
				const name = `ironclad.host.${base}`;
				if (hostImports[base] !== undefined) return { name, member };
				// A host's array is lent for the call, copied in and written back.
				const eitherMember =
					member.type === null
						? null
						: arrayOrFunctionOf(unwrapped(member.type) || member.type);
				if (
					kind === "get" &&
					member.type !== null &&
					(listElement(optionalBase(member.type) || member.type) !== null ||
						eitherMember !== null)
				) {
					usesLentArrays = true;
					usesLists = true;
					// Its instances are copied for JavaScript when written back.
					shareCopied(eitherMember === null ? member.type : eitherMember.list);
				}
				if (
					kind === "call" &&
					listElement(optionalBase(member.returns) || member.returns) !== null
				) {
					usesLentArrays = true;
					usesLists = true;
					shareCopied(/** @type {string} */ (member.returns));
				}
				// An instance a host's callback is given is read through a facade.
				if (kind === "call" && member.parameters !== null) {
					for (const type of member.parameters) {
						if (type !== null && programClasses.has(unwrapped(type) || type)) {
							share(type);
						}
					}
				}
				hostImports[base] = {
					kind,
					property,
					type: member.type,
					parameters: member.parameters === null ? [] : member.parameters,
					returns: member.returns
				};
				const parameters =
					kind === "call"
						? [
								binaryen.i32,
								binaryen.i32,
								.../** @type {(string | null)[]} */ (member.parameters).map(
									(type) =>
										isBitsAcross(/** @type {string} */ (type))
											? binaryen.i64
											: wasmType(/** @type {string} */ (type), binaryen)
								)
							]
						: [binaryen.i32];
				module.addFunctionImport(
					name,
					"ironclad.host",
					base,
					binaryen.createType(parameters),
					kind === "has" || (kind === "get" && eitherMember !== null)
						? binaryen.i32
						: isBitsAcross(
									/** @type {string} */ (
										kind === "get" ? member.type : member.returns
									)
							  )
							? binaryen.i64
							: wasmType(
									/** @type {string} */ (
										kind === "get" ? member.type : member.returns
									),
									binaryen
								)
				);
				return { name, member };
			};

			/**
			 * Calls a host's function: a value held as a NaN of its own crosses as its bits.
			 * @param {string} name its import
			 * @param {import("./typecheck").HostMember} member the function
			 * @param {ExpressionRef[]} given its object's handle, how many arguments the call passes, then each
			 * @returns {ExpressionRef} the call
			 */
			const hostCall = (name, member, given) => {
				const parameters = /** @type {string[]} */ (member.parameters);
				const returns = /** @type {string} */ (member.returns);
				const isBits = isBitsAcross(returns);
				const called = module.call(
					name,
					given.map((value, i) =>
						i > 1 && isBitsAcross(parameters[i - 2])
							? module.i64.reinterpret(value)
							: value
					),
					isBits ? binaryen.i64 : wasmType(returns, binaryen)
				);
				return isBits ? module.f64.reinterpret(called) : called;
			};

			/** @type {Refusal[]} */
			const refused = [];
			/** @type {Record<string, Signature>} */
			const exports = {};
			// Each module-level constant's type, by name; each is a WebAssembly global.
			/** @type {Map<string, string>} */
			const globals = new Map();
			programGlobals.push(globals);
			// Each module-level table's declarator, by name, in order: built when the program starts.
			/** @type {Map<string, number>} */
			const statics = new Map();
			// Each static typed array of no items, by name, with its class: Rust's
			// `const`, a new empty one wherever it moves, as nothing tells two apart.
			/** @type {Map<string, string>} */
			const emptyArrays = new Map();
			// Each module `let` holding an object, a raw pointer no one frees.
			/** @type {Set<string>} */
			const rawGlobals = new Set();
			// Those typed `RawPointer<T>`, which free nothing they are given.
			/** @type {Set<string>} */
			const keptRaw = new Set();
			/**
			 * Adds what frees a module `let`'s old value, and whether it owns the one it holds.
			 * @param {string} name the `let`
			 * @param {string} type its type
			 * @param {number} start where its declaration starts
			 */
			const addRawState = (name, type, start) => {
				rawGlobals.add(name);
				if (isShared(type) || programStatic.has(unwrapped(type) || type)) {
					return;
				}
				const written = code.slice(code.lastIndexOf("/**", start), start);
				if (/\*\/\s*$/.test(written) && RAW_FIELD_REGEXP.test(written)) {
					keptRaw.add(name);
					return;
				}
				const global = prefix + name;
				module.addGlobal(
					`${global}.owned`,
					binaryen.i32,
					true,
					module.i32.const(1)
				);
				separately(() => {
					module.addFunction(
						`ironclad.state.drop:${global}`,
						binaryen.i32,
						binaryen.none,
						[],
						module.if(
							module.local.get(0, binaryen.i32),
							releaseValue(type, module.local.get(0, binaryen.i32))
						)
					);
				})();
				storeOf(global);
			};
			// Each static typed `RefCell<T>`, written with its borrows checked.
			/** @type {Set<string>} */
			const cellGlobals = new Set();
			// Each static declared `Mutable<T>`, Rust's `static mut`: lent mutably.
			/** @type {Set<string>} */
			const mutableStatics = new Set();
			/**
			 * @param {string} name a static
			 * @param {number} start where its declaration starts
			 */
			const addCell = (name, start) => {
				const written = code.slice(code.lastIndexOf("/**", start), start);
				if (!/\*\/\s*$/.test(written) || !CELL_FIELD_REGEXP.test(written)) {
					return;
				}
				cellGlobals.add(name);
				mutableStatics.add(name);
			};
			// The top-level statements the start function runs, tables' declarations among them.
			/** @type {Set<number>} */
			const topLevel = new Set();
			// The module-level `FnOnce<F>` functions, and where top-level code moves one.
			/** @type {OnceStatics} */
			let onceUses = { names: new Map(), uses: [], unwrapped: [] };
			/** @type {Set<number>} */
			const movedStatics = new Set();
			// Each module-level enum, by name.
			/** @type {Set<string>} */
			const enums = new Set();
			// Each module-level regular expression, by name, and each one written in place, by its text.
			/** @type {Map<string, RegExpEntry>} */
			const regexps = new Map();
			// Each module-level constant's value, by name, for `case` tests.
			/** @type {Map<string, number | bigint>} */
			const globalValues = new Map();
			// Each module-level string constant's text, by name.
			/** @type {Map<string, string>} */
			const textValues = new Map();
			// Why each module-level constant was refused, raised only where it is read.
			/** @type {Map<string, string>} */
			const unreadable = new Map();
			// Each module-level constant that is `null`, so a `let` it starts reads as absent.
			/** @type {Set<string>} */
			const nullConstants = new Set();
			// Each constant another program file declares, by its name here: its global there.
			/** @type {Map<string, string>} */
			const foreignGlobals = new Map();
			/**
			 * @param {string} name a module-level constant, `Enum.member` for an enum's
			 * @returns {string} its WebAssembly global
			 */
			const globalName = (name) => {
				const global = foreignGlobals.get(name) || prefix + name;
				events.push(READS + global);
				return global;
			};

			/**
			 * Binds what a `require` of another program file takes: a function is
			 * called by its name there, a constant or enum read from its global.
			 * @param {import("./typecheck").Import} imported the `require`
			 * @param {number} start where it is
			 */
			const bindImports = (imported, start) => {
				for (const [, local] of imported.names) {
					// A class is named by its own name, its methods behind its file's prefix.
					if (programClasses.has(local)) continue;
					const origin = facts.origins.get(local);
					// A generic is only its copies, each taken by its own name.
					if (origin === undefined && facts.generics.has(local)) continue;
					// One read as code runs, `getEditor().settle`, is refused where it is read.
					if (
						local.includes(LINKED_READ) &&
						(origin === undefined ||
							!filePrefixes.has(origin.filename) ||
							leftOutFiles.has(origin.filename) ||
							(!facts.signatures.has(local) &&
								!fileGlobals.has(origin.filename)))
					) {
						unreadable.set(local, UNLINKED_READ);
						continue;
					}
					const leftOut =
						origin === undefined
							? undefined
							: leftOutFiles.get(origin.filename);
					if (leftOut !== undefined && staticMethodNamed(local) !== undefined) {
						unreadable.set(
							local,
							`its class is in a file left out: ${leftOut}`
						);
						continue;
					}
					if (leftOut !== undefined) {
						throw new Refusal(
							`\`${local}\` is in a file left out: ${leftOut}`,
							start
						);
					}
					const theirPrefix =
						origin === undefined
							? undefined
							: filePrefixes.get(origin.filename);
					if (origin === undefined || theirPrefix === undefined) {
						throw new Refusal(
							`\`${local}\` is not a function, class or constant of the required file`,
							start
						);
					}
					if (facts.signatures.has(local)) {
						runtimeImports.set(local, theirPrefix + origin.name);
						programImports.add(local);
						continue;
					}
					const theirs = fileGlobals.get(origin.filename);
					if (theirs === undefined) {
						throw new Refusal(
							`\`${local}\` is a constant of a file that requires this one: Node.js runs that file's top-level code after this file's`,
							start
						);
					}
					for (const [name, type] of theirs.globals) {
						const member = name.startsWith(`${origin.name}.`);
						if (name !== origin.name && !member) continue;
						const here = local + name.slice(origin.name.length);
						globals.set(here, type);
						foreignGlobals.set(here, theirs.prefix + name);
						const value = theirs.values.get(name);
						if (value !== undefined) globalValues.set(here, value);
						const text = theirs.texts.get(name);
						if (text !== undefined) textValues.set(here, text);
					}
					const why = theirs.unreadable.get(origin.name);
					if (why !== undefined) unreadable.set(local, why);
					// A `Mutable<T>` static stays one under the name this file gives it.
					if (theirs.mutable.has(origin.name)) mutableStatics.add(local);
					if (theirs.cells.has(origin.name)) cellGlobals.add(local);
					if (theirs.enums.has(origin.name)) enums.add(local);
					// A regular expression another file declares, run as it runs there;
					// one keeping a `lastIndex` keeps it there, which this file cannot reach.
					const regexp = theirs.regexps.get(origin.name);
					if (regexp !== undefined && !regexp.sticky && !regexp.global) {
						regexps.set(local, regexp);
					}
				}
			};
			// Each function of `memory.js` in scope, by its local name.
			/** @type {Map<string, string>} */
			const intrinsics = new Map();
			// Each runtime function in scope, by its local name: its prefixed name.
			/** @type {Map<string, string>} */
			const runtimeImports = new Map();
			// Those another program file declares: called as this file's are, by their signature.
			/** @type {Set<string>} */
			const programImports = new Set();

			/**
			 * @param {string} type a number type
			 * @param {number | bigint} value a literal's value
			 * @returns {ExpressionRef} the constant
			 */
			const constant = (type, value) => {
				// A `T | undefined` holds a number as its `f64` or `i64` does.
				const base = optionalBase(type);
				if (base !== null) {
					return constant(
						isFloatHeld(base)
							? "f64"
							: OPTIONAL_INTEGERS.has(base)
								? "i64"
								: base,
						value
					);
				}
				if (type === "i64" || type === "u64" || functionOf(type) !== null) {
					// Binaryen's `i64.const` takes a bigint; its declarations still say number.
					const i64 = /** @type {{ const(value: bigint): ExpressionRef }} */ (
						/** @type {unknown} */ (module.i64)
					);
					return i64.const(BigInt.asIntN(64, BigInt(value)));
				}
				if (type === "f32") return module.f32.const(Number(value));
				if (type === "f64") return module.f64.const(Number(value));
				return module.i32.const(Number(value) | 0);
			};

			/**
			 * @param {string} type a number type
			 * @param {number | bigint} value a literal's value
			 * @returns {ExpressionRef} the constant; a careful function gives up on one the type does not hold
			 */
			const literalConstant = (type, value) => {
				const made = constant(type, value);
				if (!isCareful || !SMALL_INTEGER_BITS.has(type)) return made;
				const [low, high] = integerRange(type);
				return Number.isInteger(value) &&
					!Object.is(value, -0) &&
					value >= low &&
					value <= high
					? made
					: module.block(null, [stop(), made], binaryen.i32);
			};

			/**
			 * A module-level constant's value, folded as JavaScript computes it: a literal,
			 * an earlier constant, or an operator over them; `null` when it is none.
			 * @param {JavascriptPath} site the path
			 * @param {number} node the value
			 * @param {string} type the constant's type
			 * @returns {number | bigint | null} its value
			 */
			const foldConstant = (site, node, type) => {
				switch (site.type(node)) {
					case NodeType.Literal: {
						const value = site.value(node);
						if (typeof value === "boolean") return Number(value);
						return typeof value === "number" || typeof value === "bigint"
							? value
							: null;
					}
					case NodeType.Identifier: {
						const value = globalValues.get(site.name(node));
						return value === undefined ? null : value;
					}
					case NodeType.CallExpression:
						return charCodeLiteral(site, node);
					case NodeType.MemberExpression: {
						// `NodeType.AtRule`, a member of an enum.
						const object = site.field(0, Field.object, node);
						// `Object.keys(Field).length`: how many members it has.
						const callee =
							site.type(object) === NodeType.CallExpression &&
							site.fieldCount(Field.arguments, object) === 1
								? site.field(0, Field.callee, object)
								: 0;
						const argument =
							callee !== 0 &&
							site.type(callee) === NodeType.MemberExpression &&
							site.name(site.field(0, Field.object, callee)) === "Object" &&
							site.name(site.field(0, Field.property, callee)) === "keys"
								? site.field(0, Field.arguments, object)
								: 0;
						if (
							argument !== 0 &&
							site.type(argument) === NodeType.Identifier &&
							site.name(site.field(0, Field.property, node)) === "length"
						) {
							const prefix = `${site.name(argument)}.`;
							const count = [...globalValues.keys()].filter((key) =>
								key.startsWith(prefix)
							).length;
							return count === 0 ? null : count;
						}
						if (
							site.flag(Flag.computed, node) ||
							site.type(object) !== NodeType.Identifier
						) {
							return null;
						}
						const value = globalValues.get(
							`${site.name(object)}.${site.name(site.field(0, Field.property, node))}`
						);
						return value === undefined ? null : value;
					}
					case NodeType.UnaryExpression: {
						const value = foldConstant(
							site,
							site.field(0, Field.argument, node),
							type
						);
						if (value === null) return null;
						const operator = site.textOf(Part.operator, node);
						if (operator === "-") return -value;
						if (operator !== "~") return null;
						return ~value;
					}
					case NodeType.BinaryExpression: {
						const left = foldConstant(
							site,
							site.field(0, Field.left, node),
							type
						);
						const right = foldConstant(
							site,
							site.field(0, Field.right, node),
							type
						);
						const operator = /** @type {string} */ (
							site.textOf(Part.operator, node)
						);
						if (typeof left === "number" && typeof right === "number") {
							return foldNumbers(operator, left, right);
						}
						return typeof left === "bigint" && typeof right === "bigint"
							? foldBigints(operator, left, right)
							: null;
					}
					default:
						return null;
				}
			};

			/**
			 * @param {JavascriptPath} site the path
			 * @param {number} statement a top-level `const` declaration
			 * @param {Map<string, number>} functions where an arrow function or function expression goes
			 */
			const addConstants = (site, statement, functions) => {
				const count = site.fieldCount(Field.declarations, statement);
				for (let i = 0; i < count; i++) {
					const declarator = site.field(i, Field.declarations, statement);
					const id = site.field(0, Field.id, declarator);
					const init = site.field(0, Field.init, declarator);
					if (
						site.type(init) === NodeType.ArrowFunctionExpression ||
						site.type(init) === NodeType.FunctionExpression
					) {
						functions.set(site.name(id), init);
						continue;
					}
					const declared =
						site.type(id) === NodeType.Identifier
							? facts.types.get(rangeKey(site, id))
							: undefined;
					if (
						site.type(id) === NodeType.Identifier &&
						site.type(init) === NodeType.Literal &&
						site.value(init) === null
					) {
						nullConstants.add(site.name(id));
					}
					// An object of a dictionary or record type is a table, built once at start.
					if (
						site.type(init) === NodeType.ObjectExpression &&
						!(declared !== undefined && declared !== null && isOwned(declared))
					) {
						// An object that is no enum is refused where it is read.
						try {
							addEnum(site, site.name(id), init);
						} catch (err) {
							if (!(err instanceof Refusal)) throw err;
							unreadable.set(site.name(id), err.message);
						}
						continue;
					}
					const callee =
						site.type(init) === NodeType.NewExpression
							? site.field(0, Field.callee, init)
							: 0;
					if (
						callee !== 0 &&
						site.type(callee) === NodeType.Identifier &&
						site.name(callee) === "RegExp"
					) {
						const made = /** @type {RegExp | string} */ (
							foldConstants(code, filename).regexps.get(site.name(id))
						);
						if (typeof made === "string") {
							throw new Refusal(
								`\`new RegExp\` needs a pattern known when the program compiles: ${made}`,
								site.start(init)
							);
						}
						addRegExp(site.name(id), made, site.start(init));
						continue;
					}
					// A table built from others is folded when compiling, or refused here.
					const table =
						site.type(id) === NodeType.Identifier && mayFold(code)
							? foldConstants(code, filename).tables.get(site.name(id))
							: undefined;
					if (table !== undefined) {
						const why =
							typeof table === "string"
								? table
								: foldedTableType(table) === null
									? "its keys, or its values, are not all strings, all numbers or all booleans, or it is empty"
									: null;
						if (why !== null) {
							throw new Refusal(
								`\`${site.name(id)}\` is a table folded when the program compiles: ${why}`,
								site.start(init)
							);
						}
					}
					const type =
						site.type(id) === NodeType.Identifier
							? facts.types.get(rangeKey(site, id))
							: null;
					if (
						type !== undefined &&
						type !== null &&
						isOwned(type) &&
						!runtime
					) {
						globals.set(site.name(id), type);
						statics.set(site.name(id), declarator);
						if (facts.mutable.has(rangeKey(site, id))) {
							mutableStatics.add(site.name(id));
						}
						addCell(site.name(id), site.start(statement));

						topLevel.add(statement);
						module.addGlobal(
							prefix + site.name(id),
							binaryen.i32,
							true,
							module.i32.const(0)
						);
						continue;
					}
					// `const TreeType = /** @type {T} */ (NodeType)`: an enum by another
					// name, its members the same constants.
					let aliased = init;
					while (site.type(aliased) === NodeType.ParenthesizedExpression) {
						aliased = site.field(0, Field.expression, aliased);
					}
					if (
						site.type(aliased) === NodeType.Identifier &&
						enums.has(site.name(aliased))
					) {
						const named = site.name(aliased);
						const alias = site.name(id);
						enums.add(alias);
						for (const [member, memberType] of globals) {
							if (!member.startsWith(`${named}.`)) continue;
							const here = alias + member.slice(named.length);
							globals.set(here, memberType);
							foreignGlobals.set(here, globalName(member));
							const value = globalValues.get(member);
							if (value !== undefined) globalValues.set(here, value);
						}
						continue;
					}
					const text =
						site.type(init) === NodeType.Literal
							? site.value(init)
							: site.type(init) === NodeType.Identifier
								? textValues.get(site.name(init))
								: undefined;
					// A string constant: its literal's address, laid out with the others.
					if (
						typeof text === "string" &&
						(type === undefined || type === null || type === "string")
					) {
						textValues.set(site.name(id), text);
						globals.set(site.name(id), "string");
						module.addGlobal(
							prefix + site.name(id),
							binaryen.i32,
							false,
							module.i32.const(literalAddress(text))
						);
						continue;
					}
					if (type === "RegExp") {
						addRegExp(
							site.name(id),
							/** @type {RegExp} */ (site.value(init)),
							site.start(init)
						);
						continue;
					}
					const number =
						type === undefined || type === null
							? null
							: foldConstant(site, init, type);
					if (
						type === undefined ||
						type === null ||
						number === null ||
						!holdsConstant(type, number)
					) {
						const why =
							typeof type === "string" && number !== null
								? `mismatched-types: ${number} is no \`${type}\``
								: "a module-level constant needs a number type and a value computed from literals and constants";
						// Each name taken apart, `{ a, b }`, is refused where it is read.
						if (site.type(id) === NodeType.ObjectPattern) {
							const parts = site.fieldCount(Field.properties, id);
							for (let j = 0; j < parts; j++) {
								const value = site.field(
									0,
									Field.value,
									site.field(j, Field.properties, id)
								);
								if (site.type(value) === NodeType.Identifier) {
									unreadable.set(site.name(value), why);
								}
							}
							continue;
						}
						if (site.type(id) !== NodeType.Identifier) {
							throw new Refusal(why, site.start(declarator));
						}
						unreadable.set(site.name(id), why);
						continue;
					}
					addConstant(site.name(id), type, number);
				}
			};

			/**
			 * A module-level regular expression: one class, which code tests a
			 * string against or scans a run of, else a program `regexps.js` runs.
			 * @param {string} name its binding
			 * @param {RegExp} regexp the expression
			 * @param {number} start where it is written
			 */
			const addRegExp = (name, regexp, start) => {
				const entry = regExpEntry(regexp, start);
				regexps.set(name, entry);
				if (entry.sticky || entry.global) {
					module.addGlobal(
						`${prefix}${name}.lastIndex`,
						binaryen.i32,
						true,
						module.i32.const(0)
					);
				}
			};

			/**
			 * @param {RegExp} regexp a regular expression
			 * @param {number} start where it is written
			 * @returns {RegExpEntry} how code runs it
			 */
			const regExpEntry = (regexp, start) => {
				const program = programs.get(String(regexp));
				// One class is scanned for; `exec` and the rest run its program still.
				const oneClass = oneClassOf(regexp);
				if (oneClass !== null) {
					return {
						...oneClass,
						program: /** @type {number} */ (program),
						global: false,
						source: regexp.source
					};
				}
				if (typeof program !== "number") {
					throw new Refusal(/** @type {string} */ (program), start);
				}
				return {
					bits: [],
					beyond: false,
					sticky: regexp.flags.includes("y"),
					program,
					global: regexp.flags.includes("g"),
					source: regexp.source
				};
			};

			/**
			 * @param {string} name a module-level constant, `Enum.member` for an enum's
			 * @param {string} type its number type
			 * @param {number | bigint} value its value
			 */
			const addConstant = (name, type, value) => {
				globals.set(name, type);
				globalValues.set(name, value);
				module.addGlobal(
					prefix + name,
					wasmType(type, binaryen),
					false,
					constant(type, value)
				);
			};

			/**
			 * Module state in a `let`: a number, boolean or string with a value known
			 * when the program compiles, a mutable global, as Rust's `static mut`.
			 * @param {JavascriptPath} site the path
			 * @param {number} statement the declaration
			 */
			const addState = (site, statement) => {
				const count = site.fieldCount(Field.declarations, statement);
				for (let i = 0; i < count; i++) {
					const declarator = site.field(i, Field.declarations, statement);
					const id = site.field(0, Field.id, declarator);
					const init = site.field(0, Field.init, declarator);
					if (site.type(id) !== NodeType.Identifier) {
						throw notSupportedAt(site, id);
					}
					const name = site.name(id);
					const type = facts.types.get(rangeKey(site, id));
					// An object, Rust's `static mut X: Option<*mut T>`: a pointer no
					// one frees, read and written unchecked, as in `unsafe`.
					if (
						type !== undefined &&
						type !== null &&
						isOwned(type) &&
						(init === 0 ||
							(site.type(init) === NodeType.Literal &&
								site.value(init) === null) ||
							(site.type(init) === NodeType.Identifier &&
								nullConstants.has(site.name(init))))
					) {
						globals.set(name, type);
						mutableGlobals.add(prefix + name);
						mutableStatics.add(name);
						addRawState(name, type, site.start(statement));
						addCell(name, site.start(statement));
						module.addGlobal(
							prefix + name,
							binaryen.i32,
							true,
							module.i32.const(0)
						);
						continue;
					}
					const text =
						type === "string" &&
						init !== 0 &&
						site.type(init) === NodeType.Literal
							? site.value(init)
							: null;
					const number =
						type === undefined ||
						type === null ||
						init === 0 ||
						!(
							SMALL_INTEGER_BITS.has(type) ||
							type === "f64" ||
							type === "f32" ||
							type === "bool"
						)
							? null
							: foldConstant(site, init, type);
					// A string or number that may be absent starts so: `let input;`.
					const absent =
						type !== undefined &&
						type !== null &&
						optionalBase(type) !== null &&
						(isText(type) || !isOwned(type)) &&
						(init === 0 ||
							(site.type(init) === NodeType.Identifier &&
								site.name(init) === "undefined") ||
							(site.type(init) === NodeType.Literal &&
								site.value(init) === null));
					if (absent) {
						globals.set(name, type);
						mutableGlobals.add(prefix + name);
						module.addGlobal(
							prefix + name,
							wasmType(type, binaryen),
							true,
							absentConstant(type)
						);
						continue;
					}
					// A function the program sets before it calls it: none yet, whose call stops.
					if (init === 0 && functionOf(type || null) !== null) {
						globals.set(name, /** @type {string} */ (type));
						mutableGlobals.add(prefix + name);
						module.addGlobal(
							prefix + name,
							binaryen.i64,
							true,
							module.i64.const(ABSENT_FUNCTION)
						);
						continue;
					}
					// `new Uint8Array(0)`, `[]`, `new Map()`: built once as the program starts,
					// then replaced as one that starts as `null` is.
					if (
						type !== undefined &&
						type !== null &&
						isOwned(type) &&
						!programClasses.has(unwrapped(type) || type) &&
						init !== 0 &&
						(site.type(init) === NodeType.NewExpression ||
							site.type(init) === NodeType.ArrayExpression)
					) {
						globals.set(name, type);
						statics.set(name, declarator);
						mutableGlobals.add(prefix + name);
						mutableStatics.add(name);
						addRawState(name, type, site.start(statement));
						addCell(name, site.start(statement));
						// A table the start function builds is its own from then on.
						if (!keptRaw.has(name)) {
							storeOf(prefix + name).owns.add(`${prefix}ironclad.start`);
						}
						topLevel.add(statement);
						module.addGlobal(
							prefix + name,
							binaryen.i32,
							true,
							module.i32.const(0)
						);
						continue;
					}
					// `boolean | "strict"` starting as that string.
					const kept =
						init !== 0 &&
						site.type(init) === NodeType.Literal &&
						type !== undefined &&
						type !== null
							? site.value(init)
							: null;
					if (
						kept !== null &&
						(isBoolLiteral(String(type)) ||
							floatLiteralOf(String(type)) !== null) &&
						(kept === unionLiteralOf(String(type)) ||
							typeof kept ===
								(isBoolLiteral(String(type)) ? "boolean" : "number"))
					) {
						globals.set(name, String(type));
						mutableGlobals.add(prefix + name);
						const isBool = isBoolLiteral(String(type));
						module.addGlobal(
							prefix + name,
							wasmType(String(type), binaryen),
							true,
							isBool
								? module.i32.const(typeof kept === "string" ? 3 : Number(kept))
								: typeof kept === "string"
									? module.f64.const_bits(literalFloatBits(kept))
									: module.f64.const(Number(kept))
						);
						continue;
					}
					if (
						typeof text !== "string" &&
						(number === null || !holdsConstant(String(type), number))
					) {
						unreadable.set(
							name,
							"module state in a `let` is a number, boolean or string known when the program compiles, for now"
						);
						continue;
					}
					globals.set(name, /** @type {string} */ (type));
					mutableGlobals.add(prefix + name);
					module.addGlobal(
						prefix + name,
						wasmType(/** @type {string} */ (type), binaryen),
						true,
						typeof text === "string"
							? module.i32.const(literalAddress(text))
							: constant(
									/** @type {string} */ (type),
									/** @type {number | bigint} */ (number)
								)
					);
				}
			};

			/**
			 * A `T | undefined`'s `undefined` as a constant a global starts with, as
			 * the code reading it marks one.
			 * @param {string} type a `T | undefined`
			 * @returns {ExpressionRef} the constant
			 */
			const absentConstant = (type) => {
				const base = /** @type {string} */ (optionalBase(type));
				if (functionOf(base) !== null) return module.i64.const(ABSENT_FUNCTION);
				if (isFloatHeld(base)) {
					return module.f64.const_bits(absentFloatBits(type));
				}
				if (OPTIONAL_INTEGERS.has(base)) {
					return module.i64.const(ABSENT_INTEGER);
				}
				return module.i32.const(
					base === "bool" || isBoolLiteral(type) ? absentBool(type) : 0
				);
			};

			/**
			 * An object literal of constants as an enum: each member a constant, `Quote.Double`.
			 * @param {JavascriptPath} site the path
			 * @param {string} name the object's binding
			 * @param {number} init the object literal
			 */
			const addEnum = (site, name, init) => {
				enums.add(name);
				const count = site.fieldCount(Field.properties, init);
				for (let i = 0; i < count; i++) {
					const property = site.field(i, Field.properties, init);
					const value = site.field(0, Field.value, property);
					const type = facts.types.get(rangeKey(site, value));
					const number =
						type === undefined || type === null
							? null
							: foldConstant(site, value, type);
					const key = site.field(0, Field.key, property);
					if (
						type === undefined ||
						type === null ||
						number === null ||
						!holdsConstant(type, number) ||
						site.flag(Flag.computed, property) ||
						site.type(key) !== NodeType.Identifier
					) {
						throw new Refusal(
							"an object at module level needs constant members, as an enum",
							site.start(property)
						);
					}
					addConstant(`${name}.${site.name(key)}`, type, number);
				}
			};

			/**
			 * @param {string} className a class
			 * @param {Map<string, { offset: number, type: string | null }>} fields its fields
			 */
			const addDropGlue = separately(
				(
					/** @type {string} */ className,
					/** @type {Map<string, { offset: number, type: string | null }>} */ fields
				) => {
					const instance = () => module.local.get(0, binaryen.i32);
					/** @type {ExpressionRef[]} */
					const code = [module.if(module.i32.eqz(instance()), module.return())];
					// One a dynamic file still holds stays, and is that one's from here on.
					if (exposedClasses.has(className)) {
						code.push(
							module.if(
								module.call(keeperName(), [instance()], binaryen.i32),
								module.return()
							)
						);
					}
					// Dead from here on: what it owns goes, its block once no weak one points at it.
					if (programWeak.has(className)) {
						const at = holdersAt(className);
						code.push(
							module.i32.store(at, 4, instance(), module.i32.const(0)),
							countWeak(instance, className)
						);
					}
					for (const [field, { offset, type }] of fields) {
						if (type !== null && boxedOf(optionalBase(type) || type) !== null) {
							code.push(
								module.call(
									boxedGlue(type),
									[module.f64.load(offset, 8, instance())],
									binaryen.none
								)
							);
							continue;
						}
						if (isCounted(type)) {
							code.push(
								releaseValue(
									/** @type {string} */ (type),
									module.i64.load(offset, 8, instance())
								)
							);
							continue;
						}
						if (!isOwned(type) && !isText(type)) continue;
						if (isStaticField(className, field)) continue;
						if (isRawField(className, field)) continue;
						if (isBorrowField(className, field)) continue;
						if (isWeakField(className, field)) {
							code.push(
								module.call(
									weakDrop(/** @type {string} */ (type)),
									[module.i32.load(offset, 4, instance())],
									binaryen.none
								)
							);
							continue;
						}
						if (isText(type)) events.push(FREES + field);
						code.push(
							releaseValue(
								/** @type {string} */ (type),
								module.i32.load(offset, 4, instance())
							)
						);
					}
					code.push(
						module.call(
							programWeak.has(className)
								? weakDrop(className)
								: `${HEAP_PREFIX}release`,
							[instance()],
							binaryen.none
						)
					);
					const family = classIds.has(className);
					const shared = programShared.has(className);
					const free = `${classPrefix(className)}ironclad.free.${className}`;
					module.addFunction(
						family || shared ? free : glueOf(className),
						binaryen.i32,
						binaryen.none,
						[],
						module.block(null, code)
					);
					if (shared) {
						// The glue of a counted instance lets go of one holder; the last frees it.
						const at = holdersAt(className);
						const count = () => module.i32.load(at, 4, instance());
						module.addFunction(
							glueOf(className),
							binaryen.i32,
							binaryen.none,
							[],
							module.block(null, [
								module.if(module.i32.eqz(instance()), module.return()),
								module.if(
									module.i32.gt_s(count(), module.i32.const(1)),
									module.i32.store(
										at,
										4,
										instance(),
										module.i32.sub(count(), module.i32.const(1))
									),
									module.call(
										family ? `${free}.family` : free,
										[instance()],
										binaryen.none
									)
								)
							])
						);
					}
					if (!family) return;
					// The glue of a class in a family frees by what the instance is, as a vtable's drop does.
					const id = () => module.i32.load(0, 4, instance());
					module.addFunction(
						shared ? `${free}.family` : glueOf(className),
						binaryen.i32,
						binaryen.none,
						[],
						module.block(null, [
							module.if(module.i32.eqz(instance()), module.return()),
							...familyOf(className).map((member) =>
								module.if(
									module.i32.eq(
										id(),
										module.i32.const(
											/** @type {number} */ (classIds.get(member))
										)
									),
									module.block(null, [
										module.call(
											`${classPrefix(member)}ironclad.free.${member}`,
											[instance()],
											binaryen.none
										),
										module.return()
									])
								)
							),
							module.unreachable()
						])
					);
				}
			);

			/**
			 * The drop glue of a union of classes: that of the class the instance is.
			 * @param {string} union the union's name
			 */
			const addUnionGlue = (union) => {
				const instance = () => module.local.get(0, binaryen.i32);
				module.addFunction(
					glueOf(union),
					binaryen.i32,
					binaryen.none,
					[],
					module.block(null, [
						module.if(module.i32.eqz(instance()), module.return()),
						...familyOf(union).map((member) =>
							module.if(
								module.i32.eq(
									module.i32.load(0, 4, instance()),
									module.i32.const(/** @type {number} */ (classIds.get(member)))
								),
								module.block(null, [
									module.call(glueOf(member), [instance()], binaryen.none),
									module.return()
								])
							)
						),
						module.unreachable()
					])
				);
			};

			/**
			 * @param {string} className the class a call's receiver is typed as
			 * @param {string} method the method called
			 * @param {number} start where the call is, for a refusal
			 * @returns {string} what to call: the one method every instance runs, or a function choosing by the instance's class
			 */
			const methodTarget = separately(
				(
					/** @type {string} */ className,
					/** @type {string} */ method,
					/** @type {number} */ start
				) => {
					const own = /** @type {string} */ (methodOf(className, method));
					// A generic one's copy runs where no class below has another of its name.
					const mark = method.indexOf(GIVEN_MARK);
					for (const member of mark === -1 ? [] : familyOf(className)) {
						const written = `${member}.${method.slice(0, mark - 1)}`;
						if (
							programMethods.has(written) &&
							!programMethods.has(`${member}.${method}`)
						) {
							throw new Refusal(
								`error[E0195]: \`${written}\` overrides a generic method without its templates: a call of that has no copy of it to run`,
								start
							);
						}
					}
					const runs = familyOf(className).map(
						(member) => /** @type {string} */ (methodOf(member, method))
					);
					if (runs.every((name) => name === own)) return methodName(own);
					const name = `${classPrefix(className)}ironclad.dispatch.${className}.${method}`;
					if (dispatchers.has(name)) return name;
					const signature = /** @type {Signature} */ (programMethods.get(own));
					if (
						signature.parameters.includes(null) ||
						signature.returns === null
					) {
						throw new Refusal(
							`\`${own}\` is left out: it needs a type for each parameter and for what it returns`,
							start
						);
					}
					for (const run of runs) {
						const other = /** @type {Signature} */ (programMethods.get(run));
						// One taking fewer parameters drops the rest, which are only lent.
						const count = other.parameters.length;
						if (
							other.mutatesThis !== signature.mutatesThis ||
							other.returns !== signature.returns ||
							count > signature.parameters.length ||
							signature.parameters.some((type, i) =>
								i < count
									? type !== other.parameters[i] ||
										signature.modes[i] !== other.modes[i]
									: isOwned(type) &&
										signature.modes[i] !== "borrow" &&
										signature.modes[i] !== "borrowMut"
							)
						) {
							throw new Refusal(
								`\`${run}\` overrides \`${own}\` with another signature: an override takes and returns what it overrides, and borrows \`this\` alike`,
								start
							);
						}
					}
					// Named once it is sure to be added: a refused one leaves no call to nothing.
					dispatchers.add(name);
					const parameters = [
						binaryen.i32,
						...signature.parameters.map((type) =>
							wasmType(/** @type {string} */ (type), binaryen)
						)
					];
					const returns = wasmType(signature.returns, binaryen);
					const args = (/** @type {string} */ run) =>
						parameters
							.slice(
								0,
								1 +
									/** @type {Signature} */ (programMethods.get(run)).parameters
										.length
							)
							.map((type, index) => module.local.get(index, type));
					module.addFunction(
						name,
						binaryen.createType(parameters),
						returns,
						[],
						module.block(null, [
							...familyOf(className).map((member, index) =>
								module.if(
									module.i32.eq(
										module.i32.load(0, 4, module.local.get(0, binaryen.i32)),
										module.i32.const(
											/** @type {number} */ (classIds.get(member))
										)
									),
									// A `return` takes no value from a call returning nothing.
									returns === binaryen.none
										? module.block(null, [
												module.call(
													methodName(runs[index]),
													args(runs[index]),
													returns
												),
												module.return()
											])
										: module.return(
												module.call(
													methodName(runs[index]),
													args(runs[index]),
													returns
												)
											)
								)
							),
							module.unreachable()
						])
					);
					return name;
				}
			);

			// Each module constant listing a class's fields, `Object.keys(S)`, with the class and the names.
			/** @type {Map<string, { className: string, names: string[] }>} */
			const fieldLists = new Map();
			// Each function swapping one field of a module instance with another's, by name, with the instance.
			/** @type {Map<string, string>} */
			const fieldSwappers = new Map();

			/**
			 * Records what `mem::swap` reads: a list of a class's field names,
			 * `Object.keys(S)` and perhaps `.filter((key) => key !== "_parser")`;
			 * and a function swapping one, `(p, key) => { const v = S[key]; S[key] = p[key]; p[key] = v; }`.
			 * @param {JavascriptPath} site the path
			 * @param {number} statement a module-level declaration
			 */
			const addFieldSwaps = (site, statement) => {
				for (
					let i = 0;
					i < site.fieldCount(Field.declarations, statement);
					i++
				) {
					const declarator = site.field(i, Field.declarations, statement);
					const id = site.field(0, Field.id, declarator);
					const init = site.field(0, Field.init, declarator);
					if (site.type(id) !== NodeType.Identifier || init === 0) continue;
					const list = fieldListOf(site, init);
					if (list !== null) fieldLists.set(site.name(id), list);
					const swapped = swappedInstance(site, init);
					if (swapped !== null) fieldSwappers.set(site.name(id), swapped);
				}
			};

			/**
			 * @param {JavascriptPath} site the path
			 * @param {number} node a module constant's value
			 * @returns {{ className: string, names: string[] } | null} the class and field names it lists
			 */
			const fieldListOf = (site, node) => {
				/** @type {Set<string>} */
				const dropped = new Set();
				let keys = node;
				const callee =
					site.type(node) === NodeType.CallExpression
						? site.field(0, Field.callee, node)
						: 0;
				// `.filter((key) => key !== "a" && key !== "b")`: those names left out.
				if (
					callee !== 0 &&
					site.type(callee) === NodeType.MemberExpression &&
					site.name(site.field(0, Field.property, callee)) === "filter"
				) {
					const test = site.field(
						0,
						Field.body,
						site.field(0, Field.arguments, node)
					);
					for (const part of conjuncts(site, test)) {
						if (
							site.type(part) !== NodeType.BinaryExpression ||
							site.textOf(Part.operator, part) !== "!==" ||
							site.type(site.field(0, Field.right, part)) !== NodeType.Literal
						) {
							return null;
						}
						dropped.add(String(site.value(site.field(0, Field.right, part))));
					}
					keys = site.field(0, Field.object, callee);
				}
				if (
					site.type(keys) !== NodeType.CallExpression ||
					sourceOf(
						site.start(site.field(0, Field.callee, keys)),
						site.end(site.field(0, Field.callee, keys))
					) !== "Object.keys"
				) {
					return null;
				}
				const owner = site.field(0, Field.arguments, keys);
				const className =
					site.type(owner) === NodeType.Identifier
						? facts.constants.get(site.name(owner))
						: undefined;
				const layout =
					className === undefined || className === null
						? undefined
						: layouts.get(className);
				if (layout === undefined) return null;
				return {
					className: /** @type {string} */ (className),
					names: [...layout.fields.keys()].filter((name) => !dropped.has(name))
				};
			};

			/**
			 * @param {JavascriptPath} site the path
			 * @param {number} node an expression
			 * @returns {number[]} the operands of its `&&`s, or it alone
			 */
			const conjuncts = (site, node) =>
				site.type(node) === NodeType.LogicalExpression &&
				site.textOf(Part.operator, node) === "&&"
					? [
							...conjuncts(site, site.field(0, Field.left, node)),
							...conjuncts(site, site.field(0, Field.right, node))
						]
					: [node];

			/**
			 * @param {JavascriptPath} site the path
			 * @param {number} fn a module constant's value
			 * @returns {string | null} the module instance whose field it swaps with its first parameter's
			 */
			const swappedInstance = (site, fn) => {
				if (
					site.type(fn) !== NodeType.ArrowFunctionExpression ||
					site.fieldCount(Field.params, fn) !== 2
				) {
					return null;
				}
				const other = site.field(0, Field.params, fn);
				const key = site.field(1, Field.params, fn);
				const body = site.field(0, Field.body, fn);
				if (
					site.type(other) !== NodeType.Identifier ||
					site.type(key) !== NodeType.Identifier ||
					site.type(body) !== NodeType.BlockStatement ||
					site.fieldCount(Field.body, body) !== 3
				) {
					return null;
				}
				// `const v = A[key]; A[key] = p[key]; p[key] = v;`, read as written.
				const [first, second, third] = [0, 1, 2].map((i) =>
					sourceOf(
						site.start(site.field(i, Field.body, body)),
						site.end(site.field(i, Field.body, body))
					).replace(/\s+/g, "")
				);
				const found = /^const(\w+)=(\w+)\[(\w+)\];$/.exec(first);
				if (found === null || found[3] !== site.name(key)) return null;
				const [, value, instance] = found;
				const p = site.name(other);
				const k = site.name(key);
				return second === `${instance}[${k}]=${p}[${k}];` &&
					third === `${p}[${k}]=${value};`
					? instance
					: null;
			};

			/**
			 * Records a module-level typed array of no items, `new Int32Array(0)`.
			 * @param {JavascriptPath} site the path
			 * @param {number} declarator a module-level declarator
			 */
			const addEmptyArray = (site, declarator) => {
				const id = site.field(0, Field.id, declarator);
				const init = site.field(0, Field.init, declarator);
				if (
					site.type(id) !== NodeType.Identifier ||
					init === 0 ||
					site.type(init) !== NodeType.NewExpression ||
					site.fieldCount(Field.arguments, init) !== 1
				) {
					return;
				}
				const callee = site.field(0, Field.callee, init);
				const length = site.field(0, Field.arguments, init);
				if (
					site.type(callee) === NodeType.Identifier &&
					ARRAY_ELEMENTS.has(site.name(callee)) &&
					site.type(length) === NodeType.Literal &&
					site.value(length) === 0
				) {
					emptyArrays.set(site.name(id), site.name(callee));
				}
			};

			// Each field a constructor sets to a static, by the static: `[class, field]`.
			/** @type {Map<string, [string, string][]>} */
			const fieldsOfStatics = new Map();

			/**
			 * Leaves out each field a constructor sets to a static the start cannot
			 * build: it has nothing to hold, so code reading it refuses.
			 * @param {string} name the static
			 */
			const leaveOutFieldsOf = (name) => {
				for (const [className, field] of fieldsOfStatics.get(name) || []) {
					staticFields.delete(`${className}.${field}`);
					for (const member of familyOf(className)) {
						const layout = layouts.get(member);
						const placed =
							layout === undefined ? undefined : layout.fields.get(field);
						if (placed !== undefined) placed.type = null;
					}
				}
			};

			/**
			 * Records each field the class's constructor sets to a static, `this.tree = T`.
			 * @param {JavascriptPath} site the path
			 * @param {number} node a class declaration
			 */
			const addStaticFields = (site, node) => {
				const className = site.name(site.field(0, Field.id, node));
				const body = site.field(0, Field.body, node);
				for (let i = 0; i < site.fieldCount(Field.body, body); i++) {
					const member = site.field(i, Field.body, body);
					if (
						site.type(member) !== NodeType.MethodDefinition ||
						site.textOf(Part.kind, member) !== "constructor"
					) {
						continue;
					}
					const block = site.field(
						0,
						Field.body,
						site.field(0, Field.value, member)
					);
					for (let j = 0; j < site.fieldCount(Field.body, block); j++) {
						const statement = site.field(j, Field.body, block);
						const write =
							site.type(statement) === NodeType.ExpressionStatement
								? site.field(0, Field.expression, statement)
								: 0;
						if (
							write === 0 ||
							site.type(write) !== NodeType.AssignmentExpression
						) {
							continue;
						}
						const left = site.field(0, Field.left, write);
						const right = site.field(0, Field.right, write);
						if (
							site.type(left) === NodeType.MemberExpression &&
							site.type(site.field(0, Field.object, left)) ===
								NodeType.ThisExpression &&
							site.type(right) === NodeType.Identifier &&
							isOwned(facts.constants.get(site.name(right)) || null) &&
							!emptyArrays.has(site.name(right))
						) {
							const field = site.name(site.field(0, Field.property, left));
							staticFields.add(`${className}.${field}`);
							const name = site.name(right);
							const fields = fieldsOfStatics.get(name);
							if (fields === undefined) {
								fieldsOfStatics.set(name, [[className, field]]);
							} else {
								fields.push([className, field]);
							}
						}
					}
				}
			};

			/**
			 * @param {JavascriptPath} site the path
			 * @param {number} node a class declaration
			 * @param {Map<string, number>} functions where its methods go, as `Class.method`
			 * @param {Map<string, string>} thisTypes where each method's class goes
			 */
			const addClass = (site, node, functions, thisTypes) => {
				const written = site.name(site.field(0, Field.id, node));
				const implemented = implementedClass(written);
				const className = implemented || written;
				const parent = programParents.get(className);
				if (
					site.field(0, Field.superClass, node) !== 0 &&
					(parent === undefined || !programClasses.has(parent))
				) {
					throw new Refusal(
						"a class may extend only a class of the program",
						site.start(node)
					);
				}
				// An impl block's methods use the layout and glue its class's file made.
				if (implemented === null) {
					const layout =
						/** @type {{ fields: Map<string, { offset: number, type: string | null }> }} */ (
							layouts.get(className)
						);
					for (const [field, { type }] of layout.fields) {
						// A field of no type the compiler has is left out: code using it refuses.
						if (type === null) continue;
						if (dropMethods.has(type)) {
							throw new Refusal(
								`the field \`${field}\` holds a value with \`[Symbol.dispose]()\`, which only its holder's \`[Symbol.dispose]()\` could run: not supported yet`,
								site.start(node)
							);
						}
					}
					addDropGlue(className, layout.fields);
				}
				const body = site.field(0, Field.body, node);
				const count = site.fieldCount(Field.body, body);
				for (let i = 0; i < count; i++) {
					const member = site.field(i, Field.body, body);
					const key = site.field(0, Field.key, member);
					if (site.type(member) !== NodeType.MethodDefinition) {
						throw new Refusal(
							"only constructors and methods are supported in a class yet",
							site.start(member)
						);
					}
					// A static method or one of a computed name, `[Symbol.iterator]()`, is
					// left out: no compiled call names it.
					if (
						site.flag(Flag.static, member) ||
						site.flag(Flag.computed, member) ||
						site.type(key) !== NodeType.Identifier
					) {
						continue;
					}
					const kind = site.textOf(Part.kind, member);
					// An accessor is a method named for what it does: `get:length`, `set:length`.
					const name = `${className}.${
						kind === "get" || kind === "set" ? `${kind}:` : ""
					}${site.name(key)}`;
					functions.set(name, site.field(0, Field.value, member));
					thisTypes.set(name, className);
				}
			};

			/**
			 * @param {string} name a function's name in the module
			 * @returns {Specialization | undefined} the `@overload` copy it names, if it is one
			 */
			const copyNamed = (name) => {
				for (const copies of facts.specializations.values()) {
					for (const copy of copies) if (copy.name === name) return copy;
				}
				return undefined;
			};

			/**
			 * @param {Signature} called a function's signature
			 * @param {number} i one of its parameters
			 * @returns {boolean} whether it may lend that back shared: a `Borrowed<T, "a">` of the lifetime its result names
			 */
			const lendsParameter = ({ modes, outlives, returnsLifetime }, i) =>
				modes[i] === "borrow" &&
				returnsLifetime !== undefined &&
				outlives !== undefined &&
				outlives[i] === returnsLifetime;
			// Each file's functions returning only a static's field, by their map of functions.
			/** @type {WeakMap<Map<string, number>, Set<string>>} */
			const staticReturnersByFile = new WeakMap();

			/**
			 * A function whose every `return` gives a static or its field, `S.place`, a
			 * borrowed parameter, or what such a function returns, lends it back as
			 * Rust's `&'static mut T`.
			 * @param {JavascriptPath} site the path
			 * @param {Map<string, number>} functions every function the file declares
			 * @returns {Set<string>} the names of those that do
			 */
			const staticReturnersOf = (site, functions) => {
				const known = staticReturnersByFile.get(functions);
				if (known !== undefined) return known;
				/** @type {Set<string>} */
				const found = new Set();
				staticReturnersByFile.set(functions, found);
				/**
				 * @param {number} node a member chain, `a.b[c].d`
				 * @returns {number} what it starts from
				 */
				const rootOf = (node) => {
					let root = node;
					while (site.type(root) === NodeType.MemberExpression) {
						root = site.field(0, Field.object, root);
					}
					return root;
				};
				/**
				 * @param {number} node a node
				 * @param {number[]} returned where each `return` it holds gives a value, outside nested functions
				 * @param {Set<string>} aliases each `const x = S` naming a static
				 * @param {Set<string>} shadowed each other name it declares, which no static is
				 * @param {Map<string, number>} bound each `const x = f()` it declares, with its call
				 * @returns {boolean} whether every `return` gives one
				 */
				const collect = (node, returned, aliases, shadowed, bound) => {
					for (const child of site.children(node)) {
						const type = site.type(child);
						if (type === NodeType.ReturnStatement) {
							const argument = site.field(0, Field.argument, child);
							if (argument === 0) return false;
							returned.push(argument);
							continue;
						}
						if (
							type === NodeType.FunctionDeclaration ||
							type === NodeType.FunctionExpression ||
							type === NodeType.ArrowFunctionExpression
						) {
							continue;
						}
						if (type === NodeType.VariableDeclarator) {
							const id = site.field(0, Field.id, child);
							const init = site.field(0, Field.init, child);
							if (
								site.type(id) === NodeType.Identifier &&
								init !== 0 &&
								site.type(init) === NodeType.Identifier &&
								globals.has(site.name(init)) &&
								// A string is counted, not lent: what it names may be written.
								!isText(/** @type {string} */ (globals.get(site.name(init))))
							) {
								aliases.add(site.name(id));
							} else if (
								site.type(id) === NodeType.Identifier &&
								init !== 0 &&
								(site.type(init) === NodeType.CallExpression ||
									(site.type(init) === NodeType.MemberExpression &&
										rootOf(init) !== 0 &&
										(site.type(rootOf(init)) === NodeType.ThisExpression ||
											// `const cached = stack[i]` of a `stack` bound so, or
											// of a static or a lent parameter.
											(site.type(rootOf(init)) === NodeType.Identifier &&
												(bound.has(site.name(rootOf(init))) ||
													aliases.has(site.name(rootOf(init))))))))
							) {
								// `const t = this.next()`: lent when the call lends; `const s =
								// this.stack[i]`, a field of `this`, lent as the field is.
								bound.set(site.name(id), init);
							} else if (site.type(id) === NodeType.Identifier) {
								shadowed.add(site.name(id));
							}
						}
						if (!collect(child, returned, aliases, shadowed, bound)) {
							return false;
						}
					}
					return true;
				};
				/** @type {Map<string, { returned: number[], aliases: Set<string>, shadowed: Set<string>, bound: Map<string, number> }>} */
				const candidates = new Map();
				// Each function returning something owned, which alone may lend a parameter or field.
				/** @type {Set<string>} */
				const ownedReturners = new Set();
				for (const [name, fn] of functions) {
					const body = site.field(0, Field.body, fn);
					/** @type {number[]} */
					const returned = [];
					// An arrow's expression body is what it returns.
					if (site.type(body) !== NodeType.BlockStatement) returned.push(body);
					/** @type {Set<string>} */
					const aliases = new Set();
					/** @type {Set<string>} */
					const shadowed = new Set();
					// An `@overload`ed function reads as its copies are written.
					const copies = facts.specializations.get(name);
					const written = facts.signatures.get(
						copies === undefined ? name : copies[0].name
					);
					// Only what is owned is lent back; a number is returned as it is.
					const returnsOwned =
						written !== undefined &&
						written.returns !== null &&
						isOwned(optionalBase(written.returns) || written.returns);
					if (returnsOwned) ownedReturners.add(name);
					for (let i = 0; i < site.fieldCount(Field.params, fn); i++) {
						const parameter = site.field(i, Field.params, fn);
						if (site.type(parameter) !== NodeType.Identifier) continue;
						// A `MutablyBorrowed<T>` parameter is lent back as Rust's `&'a mut T` is, unchecked.
						// A `Borrowed<T, "a">` one is where the result names its lifetime too.
						if (
							returnsOwned &&
							(written.modes[i] === "borrowMut" || lendsParameter(written, i))
						) {
							aliases.add(site.name(parameter));
						} else {
							shadowed.add(site.name(parameter));
						}
					}
					/** @type {Map<string, number>} */
					const bound = new Map();
					if (
						(returned.length > 0 ||
							collect(body, returned, aliases, shadowed, bound)) &&
						returned.length > 0
					) {
						candidates.set(name, { returned, aliases, shadowed, bound });
					}
				}
				/**
				 * @param {number} map an expression
				 * @returns {boolean} whether it is a map whose values are lent, not counted or copied
				 */
				const lendsValue = (map) => {
					const type = facts.types.get(rangeKey(site, map)) || null;
					const value =
						type === null ? null : tableValueOf(unwrapped(type) || type);
					return value !== null && isFreed(value) && !isShared(value);
				};
				/**
				 * @param {number} given a returned value
				 * @param {Set<string>} aliases the function's names for statics
				 * @param {Set<string>} shadowed the function's other names
				 * @param {string} name the function's name, `Class.method` for a method
				 * @param {Map<string, number>} bound each `const x = f()` it declares, with its call
				 * @returns {boolean} whether it is a static, a static's field, or what a function found returns
				 */
				const isStaticField = (given, aliases, shadowed, name, bound) => {
					// What a cast returns, `return /** @type {T[]} */ (x)`: `x`.
					let node = given;
					while (site.type(node) === NodeType.ParenthesizedExpression) {
						node = site.field(0, Field.expression, node);
					}
					const dot = name.indexOf(".");
					// `null` is Rust's `None` of an `Option<&'static mut T>`.
					if (
						site.type(node) === NodeType.Literal &&
						site.value(node) === null
					) {
						return true;
					}
					// `return (S = value)`: the static, or its place, given its value first.
					if (
						site.type(node) === NodeType.AssignmentExpression &&
						site.textOf(Part.operator, node) === "="
					) {
						node = site.field(0, Field.left, node);
					}
					// The static itself, `return S`, owned by the module.
					if (site.type(node) === NodeType.Identifier) {
						const call = bound.get(site.name(node));
						if (call !== undefined) {
							return isStaticField(call, aliases, shadowed, name, bound);
						}
						const named = site.name(node);
						if (named === "undefined" && !shadowed.has(named)) return true;
						const type = globals.get(named);
						return (
							!shadowed.has(named) &&
							(aliases.has(named) || (type !== undefined && isOwned(type)))
						);
					}
					if (site.type(node) === NodeType.CallExpression) {
						const callee = site.field(0, Field.callee, node);
						if (site.type(callee) === NodeType.Identifier) {
							return found.has(site.name(callee));
						}
						// `this.map.get(k)`: lent as the map is.
						if (
							site.type(callee) === NodeType.MemberExpression &&
							!site.flag(Flag.computed, callee) &&
							site.name(site.field(0, Field.property, callee)) === "get" &&
							ownedReturners.has(name) &&
							lendsValue(site.field(0, Field.object, callee))
						) {
							return isStaticField(
								site.field(0, Field.object, callee),
								aliases,
								shadowed,
								name,
								bound
							);
						}
						// `this.method()` of a method lending its own field.
						return (
							dot > 0 &&
							site.type(callee) === NodeType.MemberExpression &&
							!site.flag(Flag.computed, callee) &&
							site.type(site.field(0, Field.object, callee)) ===
								NodeType.ThisExpression &&
							found.has(
								`${name.slice(0, dot)}.${site.name(
									site.field(0, Field.property, callee)
								)}`
							)
						);
					}
					if (site.type(node) !== NodeType.MemberExpression) {
						return false;
					}
					// What a weak one gives is a holder of its own, never lent.
					if (
						!site.flag(Flag.computed, node) &&
						isWeakField(
							facts.types.get(
								rangeKey(site, site.field(0, Field.object, node))
							) || null,
							site.name(site.field(0, Field.property, node))
						)
					) {
						return false;
					}
					let root = site.field(0, Field.object, node);
					while (
						site.type(root) === NodeType.MemberExpression &&
						!site.flag(Flag.computed, root)
					) {
						root = site.field(0, Field.object, root);
					}
					// A method's own field, `this.place`, lent as Rust's `&mut self.place`;
					// an item of one, `this.stack[i]`, as an item is lent as a field is.
					if (site.type(root) === NodeType.ThisExpression) {
						return dot > 0 && ownedReturners.has(name);
					}
					// `stack[i]` of `const stack = this.stack`: lent as the field is.
					const via =
						site.type(root) === NodeType.Identifier
							? bound.get(site.name(root))
							: undefined;
					if (
						via !== undefined &&
						site.type(via) === NodeType.MemberExpression
					) {
						return isStaticField(via, aliases, shadowed, name, bound);
					}
					// An item of a static or a lent parameter, `pool.records[i]`.
					if (
						site.flag(Flag.computed, node) &&
						!(
							site.type(root) === NodeType.Identifier &&
							aliases.has(site.name(root))
						)
					) {
						return false;
					}
					return (
						site.type(root) === NodeType.Identifier &&
						(aliases.has(site.name(root)) ||
							(globals.has(site.name(root)) && !shadowed.has(site.name(root))))
					);
				};
				// Until nothing changes: a function returning another's call follows it.
				for (let changed = true; changed;) {
					changed = false;
					for (const [
						name,
						{ returned, aliases, shadowed, bound }
					] of candidates) {
						if (
							!found.has(name) &&
							returned.some(
								(node) =>
									(site.type(node) !== NodeType.Literal ||
										site.value(node) !== null) &&
									!(
										site.type(node) === NodeType.Identifier &&
										site.name(node) === "undefined"
									)
							) &&
							returned.every((node) =>
								isStaticField(node, aliases, shadowed, name, bound)
							)
						) {
							found.add(name);
							changed = true;
						}
					}
				}
				for (const name of found) {
					const lender = candidates.get(name);
					const fn = functions.get(name);
					if (lender === undefined || fn === undefined) continue;
					/** @type {string[]} */
					const parameters = [];
					for (let i = 0; i < site.fieldCount(Field.params, fn); i++) {
						const parameter = site.field(i, Field.params, fn);
						parameters.push(
							site.type(parameter) === NodeType.Identifier
								? site.name(parameter)
								: "()"
						);
					}
					// One returning another's call, or a local, may lend any it is lent.
					const roots = lender.returned.map((node) => {
						let given = node;
						while (site.type(given) === NodeType.ParenthesizedExpression) {
							given = site.field(0, Field.expression, given);
						}
						const root = rootOf(given);
						return site.type(root) === NodeType.Identifier
							? site.name(root)
							: "";
					});
					if (roots.some((root) => !parameters.includes(root))) continue;
					lentParameters.set(
						`${filename}\0${name}`,
						new Set(roots.map((root) => parameters.indexOf(root)))
					);
				}
				return found;
			};

			/**
			 * @param {string} name a function this file declares, a method as `Class.method`
			 * @param {string | null} thisType the class its `this` is
			 * @returns {string} its compiled name: an impl block's method takes its class's file's prefix
			 */
			const ownName = (name, thisType) =>
				thisType !== null &&
				facts.implemented.has(thisType) &&
				name.startsWith(`${thisType}.`)
					? methodName(name)
					: prefix + name;

			/**
			 * @param {JavascriptPath} site the path
			 * @param {number} fn a function declaration, or a method's function
			 * @param {string} name its name, `Class.method` for a method
			 * @param {Map<string, number>} functions every function the file declares
			 * @param {string | null} thisType the class whose method it is, which it gets as `this` first
			 * @param {ClosureContext | null=} closure what a closure it lifts reads of its definer
			 */
			const lowerFunction = (
				site,
				fn,
				name,
				functions,
				thisType,
				closure = null
			) => {
				const outerEvents = events;
				const outerLowering = lowering;
				const outerStates = openStates;
				events = [];
				openStates = [];
				lowering = {
					owner: ownName(name, thisType),
					file: filename,
					at: site.start(fn)
				};
				/** @type {StateReturns} */
				const lentStates = { states: new Set(), lenders: new Set() };
				stateReturns.set(lowering.owner, lentStates);
				// The module's top-level code: a function of nothing, run once at start.
				const startup = site.type(fn) === NodeType.Program;
				const signature = startup
					? {
							parameters: [],
							returns: "void",
							modes: [],
							mutatesThis: false,
							drops: false,
							required: 0
						}
					: /** @type {Signature} */ (
							facts.signatures.get(closure === null ? name : closure.key)
						);
				/** @type {number[]} */
				const parameterTypes = thisType === null ? [] : [binaryen.i32];
				// A closure gets its definer's frame after `this`, which stays local 0.
				if (closure !== null) parameterTypes.push(binaryen.i32);
				const shift = parameterTypes.length;
				/** @type {number[]} */
				const localTypes = [];
				/** @type {Map<string, Binding>[]} */
				const scopes = [new Map()];
				// Every owning local, released when an error leaves the function.
				/** @type {Binding[]} */
				const ownedLocals = [];
				// The `try` blocks lowered around the code being lowered, the innermost last.
				/** @type {TryRegion[]} */
				const tries = [];
				// The `const` whose `new` is being lowered, which may borrow what it is given.
				/** @type {{ init: number, named: string, start: number, declared: number } | null} */
				let borrower = null;
				// Where each local owning what it holds is declared: none of it is lent.
				/** @type {Set<number>} */
				const ownedStarts = new Set();
				// The types of each name's locals, one for each that a scope declares.
				/** @type {Map<string, Set<string>>} */
				const declaredTypes = new Map();
				/**
				 * @param {Map<string, Binding>} scope a scope
				 * @param {string} bindingName a name
				 * @param {Binding} binding what it binds
				 */
				const declare = (scope, bindingName, binding) => {
					if (
						borrower !== null &&
						borrower.start === binding.start &&
						isFunctionType(binding.type)
					) {
						const named = signatureNamed(borrower.init);
						if (named !== undefined) binding.names = named;
						const lender = lenderNamed(borrower.init);
						if (lender !== undefined) binding.aliasOf = lender;
					}
					scope.set(bindingName, binding);
					if (binding.owned && !isBorrowing(binding.type)) {
						ownedStarts.add(binding.start);
					}
					declaredTypes.set(
						bindingName,
						(declaredTypes.get(bindingName) || new Set()).add(binding.type)
					);
					if (
						declaring !== null &&
						declaring.named === bindingName &&
						!binding.owned &&
						binding.mode !== "own"
					) {
						bindPlaces(binding, declaring.init);
						refuseWeak(declaring.init, binding.type);
					}
					bindStates(binding);
					if (!binding.owned) return;
					ownedLocals.push(binding);
					for (const region of tries) region.owned.push(binding);
				};
				// The local being declared, and what it is given.
				/** @type {{ init: number, named: string } | null} */
				let declaring = null;
				// The stores into module state a test found empty, found once one is lowered.
				/** @type {Map<number, number> | null} */
				let filled = null;
				// The borrows of module state a local keeps, each with the local's last use.
				/** @type {{ loan: StateLoan, last: number, binding: Binding }[]} */
				const heldStates = [];
				// Where each `const` is declared, and for one borrowing from another's instance, where that one is.
				/** @type {Set<number>} */
				const constStarts = new Set();
				/** @type {Map<number, number>} */
				const lentOf = new Map();
				/**
				 * @param {string} type a type
				 * @returns {boolean} whether a value of it may point into what another owns
				 */
				const mayBorrow = (type) => {
					const base = unwrapped(type) || type;
					return (
						isOwned(base) ||
						boxedOf(base) !== null ||
						boolClassOf(base) !== null ||
						arrayOrFunctionOf(base) !== null
					);
				};
				/**
				 * Keeps each borrow of module state open now for as long as a local
				 * given it is used, as Rust's lifetimes pass from one to the other.
				 * @param {Binding} binding the local
				 * @param {number=} from where its value starts, borrows from before it left out
				 */
				const bindStates = (binding, from = 0) => {
					const owns = binding.mode === "own" || binding.owned;
					if (
						openStates.length === 0 ||
						(owns && !isBorrowing(binding.type)) ||
						binding.name === "" ||
						!mayBorrow(binding.type)
					) {
						return;
					}
					const passed = openStates.filter(({ at }) => at >= from);
					if (passed.length === 0) return;
					const origin = originOf(binding);
					const last = lastUseOf(binding.name, binding.start);
					boundStates.set(origin, [
						...(boundStates.get(origin) || []),
						...passed.map((loan) => ({ ...loan }))
					]);
					for (const loan of passed) loan.borrowed = -1;
					for (const { state, lender, at, mutable, items } of passed) {
						openState(state, lender, at, mutable, -1, items);
						const loan = /** @type {StateLoan} */ (openStates.pop());
						// One given again each turn is still used as the next one starts.
						const loop = loops.find(
							({ continueTo, at: start }) =>
								continueTo !== null && start > binding.start
						);
						if (loop !== undefined) loan.from = loop.from;
						heldStates.push({
							loan,
							last: tree.homes.has(binding) ? Infinity : last,
							binding
						});
					}
				};
				// An `@overload` copy takes only the parameters it does not decide.
				const copy = copyNamed(name);
				// The copy a closure is written in, which chose what it calls too.
				const within = copyNamed(name.replace(/~[^]*$/, ""));
				const places =
					copy !== undefined
						? copy.positions
						: Array.from(
								{ length: startup ? 0 : site.fieldCount(Field.params, fn) },
								(_, i) => i
							);
				const parameterCount = places.length;
				// The conditions the copy decides, by range, or a `CompiledAs<T, null>` result does.
				const folded = within === undefined ? facts.cfgFolded : within.folded;
				/**
				 * @param {Signature} own the function's signature
				 * @param {number} i a parameter's place
				 * @returns {boolean} whether every call gives it a function that outlives the call
				 */
				const keepsGiven = (own, i) => {
					if (!keepsParameter(own, i)) return false;
					const method = name.slice(name.indexOf(".") + 1);
					// A call by the base class knows only what the base's method keeps.
					for (
						let base = method === "constructor" ? null : thisType;
						base !== null;
						base = programParents.get(base) || null
					) {
						const written = programMethods.get(`${base}.${method}`);
						if (written !== undefined && !keepsParameter(written, i)) {
							return false;
						}
					}
					return true;
				};
				// Each parameter written as a pattern, with its hidden binding's name.
				/** @type {[number, string][]} */
				const patternParameters = [];
				for (const [i, place] of places.entries()) {
					const written = site.field(place, Field.params, fn);
					// A default is the host's to give, at the boundary; a rest parameter owns its array.
					const parameter =
						site.type(written) === NodeType.AssignmentPattern
							? site.field(0, Field.left, written)
							: site.type(written) === NodeType.RestElement
								? site.field(0, Field.argument, written)
								: written;
					const type = signature.parameters[i];
					// `([tag, name]) => …`: a hidden parameter, taken apart where the body starts.
					const pattern =
						site.type(parameter) === NodeType.ArrayPattern ||
						site.type(parameter) === NodeType.ObjectPattern;
					if (
						(site.type(parameter) !== NodeType.Identifier && !pattern) ||
						type === null
					) {
						throw new Refusal(
							"a parameter needs a name and a number type",
							site.start(parameter)
						);
					}
					refuseOtherClass(type, site.start(parameter));
					const parameterName = pattern
						? `#pattern ${site.start(parameter)}`
						: site.name(parameter);
					if (pattern) patternParameters.push([parameter, parameterName]);
					const why = leftOutClasses.get(
						/** @type {string} */ (unwrapped(type))
					);
					if (why !== undefined) {
						throw new Refusal(
							`\`${type}\` is left out: ${why}`,
							site.start(parameter)
						);
					}
					const mode = signature.modes[i];
					const owning = isOwned(type);
					declare(scopes[0], parameterName, {
						index: i + shift,
						type,
						global: null,
						owned: owning && mode === "move",
						mode: !owning
							? "value"
							: mode === "borrow" || mode === "borrowMut"
								? mode
								: "own",
						mutable: mode !== "borrow",
						name: parameterName,
						start: site.start(parameter),
						...(signature.once !== undefined &&
							signature.once[i] && {
								once: closure === null ? 0 : closure.lifted.level + 1
							})
					});
					if (
						functionOf(unwrapped(type) || type) !== null &&
						!keepsGiven(signature, i)
					) {
						lentFunctions.add(
							/** @type {Binding} */ (scopes[0].get(parameterName))
						);
					}
					parameterTypes.push(wasmType(type, binaryen));
				}
				const staticReturners = staticReturnersOf(site, functions);
				lendersByFile.set(filename, staticReturners);
				// A copy of an `@overload`ed function lends as the function does.
				const lendsStatic = staticReturners.has(name.replace(/#\d+$/, ""));
				/**
				 * @param {string} written a top-level function, or another name for one
				 * @returns {boolean} whether it lends back a static's field or a parameter, as another file's does there
				 */
				const lendsBack = (written) => {
					const named = facts.aliases.get(written) || written;
					const origin = facts.origins.get(named);
					return (
						staticReturners.has(named) ||
						(origin !== undefined && lendsThere(origin.filename, origin.name))
					);
				};
				/**
				 * @param {number} given an expression
				 * @returns {string | undefined} the function lending back a field or a parameter it names, itself or through a `const`
				 */
				const lenderNamed = (given) => {
					if (site.type(given) !== NodeType.Identifier) return undefined;
					const named = site.name(given);
					if (lookupLocal(named)) return lookup(named, given).aliasOf;
					return lendsBack(named)
						? facts.aliases.get(named) || named
						: undefined;
				};
				/**
				 * @param {number} node an expression
				 * @returns {boolean} whether it calls a function lending a static's field back
				 */
				const isStaticCall = (node) => {
					if (site.type(node) !== NodeType.CallExpression) return false;
					const callee = site.field(0, Field.callee, node);
					if (site.type(callee) === NodeType.Identifier) {
						const named = site.name(callee);
						return lookupLocal(named)
							? lookup(named, callee).aliasOf !== undefined
							: lendsBack(named);
					}
					if (
						site.type(callee) !== NodeType.MemberExpression ||
						site.flag(Flag.computed, callee)
					) {
						return false;
					}
					const object = site.field(0, Field.object, callee);
					const method = site.name(site.field(0, Field.property, callee));
					// `this.method()` lending its own field.
					if (site.type(object) === NodeType.ThisExpression) {
						return (
							thisType !== null && staticReturners.has(`${thisType}.${method}`)
						);
					}
					// `holder.method()` lending a field of its receiver, where its class says.
					const holder = facts.types.get(rangeKey(site, object));
					for (
						let owner = holder ? unwrapped(holder) : undefined;
						owner !== undefined && owner !== null;
						owner = programParents.get(owner)
					) {
						const origin = facts.origins.get(owner);
						const called = `${owner}.${method}`;
						if (
							origin === undefined
								? staticReturners.has(called)
								: lendsThere(origin.filename, called)
						) {
							return true;
						}
					}
					return false;
				};
				const returns = signature.returns;
				if (returns === null) {
					throw new Refusal(
						"a function needs a number type to return",
						site.start(fn)
					);
				}

				/**
				 * @param {number} type a WebAssembly type
				 * @returns {number} a new local's index
				 */
				const addLocal = (type) => {
					localTypes.push(type);
					return shift + parameterCount + localTypes.length - 1;
				};

				/**
				 * @param {number} node a node
				 * @param {string} bindingName a name
				 * @returns {boolean} whether `bindingName = …` is somewhere under it
				 */
				const assignsTo = (node, bindingName) => {
					for (const child of site.children(node)) {
						if (
							site.type(child) === NodeType.AssignmentExpression &&
							site.type(site.field(0, Field.left, child)) ===
								NodeType.Identifier &&
							site.name(site.field(0, Field.left, child)) === bindingName
						) {
							return true;
						}
						if (assignsTo(child, bindingName)) return true;
					}
					return false;
				};

				// A borrowed parameter given an owned value keeps it in a hidden owner, as
				// Rust's `let held; t = { held = r; &held }`, released when the function returns.
				/** @type {Map<Binding, Binding>} */
				const holders = new Map();
				for (const binding of scopes[0].values()) {
					if (binding.mode !== "borrow" || !assignsTo(fn, binding.name)) {
						continue;
					}
					const holder = {
						index: addLocal(binaryen.i32),
						type: binding.type,
						global: null,
						owned: true,
						mode: /** @type {"value"} */ ("value"),
						mutable: false,
						name: "",
						start: binding.start
					};
					declare(scopes[0], `held ${binding.name}`, holder);
					holders.set(binding, holder);
				}

				// A function defining closures has a frame, freed when it returns; a
				// closure gets its definer's, and keeps it first in its own, so each
				// frame out is a load away.
				const level = closure === null ? 0 : closure.lifted.level + 1;
				/** @type {ClosureTree} */
				const tree =
					closure === null
						? {
								homes: new Map(),
								origins: new Map(),
								reserveThis: () => {
									if (tree.thisOffset === -1) {
										tree.thisOffset = frameSize;
										frameSize += 8;
									}
									return tree.thisOffset;
								},
								thisOffset: -1
							}
						: closure.tree;
				const parentIndex = shift - 1;
				let frameIndex = -1;
				let frameSize = level === 0 ? 0 : 8;
				// Each frame size a closure's frame copy is made with, set once the frame is laid out.
				/** @type {[ExpressionRef, number][]} */
				const frameSizes = [];
				// What the assignment being lowered stores into, `0` outside one.
				let keptBy = 0;
				// The closures a field or module state is given, which outlive their function.
				/** @type {Set<number>} */
				const escaping = new Set();
				// A closure's copies of what it captures, written back when it returns.
				/** @type {Binding[]} */
				const held = [];

				/**
				 * @param {number} depth a function's depth, this one's or one around it
				 * @returns {ExpressionRef} the pointer to its frame
				 */
				const framePointer = (depth) => {
					if (depth === level) {
						return module.local.get(frameIndex, binaryen.i32);
					}
					let pointer = module.local.get(parentIndex, binaryen.i32);
					for (let i = level - 1; i > depth; i--) {
						pointer = module.i32.load(0, 4, pointer);
					}
					return pointer;
				};

				/**
				 * @param {Binding} binding a captured binding or copy
				 * @returns {Binding} the binding declaring it
				 */
				const originOf = (binding) => tree.origins.get(binding) || binding;

				/**
				 * @param {number} wasm a slot's WebAssembly type
				 * @param {Home} home the slot
				 * @returns {ExpressionRef} its value
				 */
				const frameLoad = (wasm, { level: depth, offset }) => {
					const pointer = framePointer(depth);
					if (wasm === binaryen.f64) return module.f64.load(offset, 8, pointer);
					if (wasm === binaryen.f32) return module.f32.load(offset, 4, pointer);
					if (wasm === binaryen.i64) return module.i64.load(offset, 8, pointer);
					return module.i32.load(offset, 4, pointer);
				};

				/**
				 * @param {Binding} binding a captured binding or copy
				 * @returns {ExpressionRef} its local stored in its slot
				 */
				const frameStore = (binding) => {
					const { level: depth, offset } = /** @type {Home} */ (
						tree.homes.get(binding)
					);
					const wasm = wasmType(binding.type, binaryen);
					const pointer = framePointer(depth);
					const value = module.local.get(binding.index, wasm);
					if (wasm === binaryen.f64) {
						return module.f64.store(offset, 8, pointer, value);
					}
					if (wasm === binaryen.f32) {
						return module.f32.store(offset, 4, pointer, value);
					}
					if (wasm === binaryen.i64) {
						return module.i64.store(offset, 8, pointer, value);
					}
					return module.i32.store(offset, 4, pointer, value);
				};

				// New strings a statement reads without keeping, released when it ends.
				/** @type {number[]} */
				const pendingTemps = [];
				// Where every string returned so far is stored, `null` once one is not.
				/** @type {Set<string> | null} */
				let returnedPlaces = new Set();
				// The stored strings lent to a `const`, each with where it is last used.
				/** @type {{ loan: TextLoan, last: number }[]} */
				const boundLoans = [];
				/** @type {Map<Binding, TextLoan>} */
				const lentBindings = new Map();
				// The loans each `return` of such a `const` passes on.
				/** @type {TextLoan[]} */
				const passedLoans = [];
				// What each `const` of an array or object is, by where it is declared.
				/** @type {Map<number, number>} */
				const aliases = new Map();
				// How many `finally` blocks may yet be lowered, out of the source's order.
				let finallyDepth = 0;
				// The stored strings lent until this statement ends.
				/** @type {TextLoan[]} */
				const openLoans = [];
				// New arrays and objects a statement lends without keeping, by local and type.
				/** @type {[number, string][]} */
				const pendingOwned = [];

				/**
				 * @param {string} name a function of `strings.js`
				 * @param {ExpressionRef[]} args its arguments
				 * @returns {ExpressionRef} the call
				 */
				const stringCall = (name, args) => {
					usesStrings = true;
					// Retaining, releasing and sorting return nothing; every other string function an `i32`.
					const returns =
						/^(?:stringRetain|stringRelease|stringsRetain|stringsSort)$/.test(
							name
						)
							? binaryen.none
							: binaryen.i32;
					return module.call(STRINGS_PREFIX + name, args, returns);
				};

				/**
				 * @param {ExpressionRef} text a string
				 * @param {ExpressionRef} search what to find in it
				 * @param {ExpressionRef} from where to start
				 * @returns {ExpressionRef} its `indexOf`; one literal unit is looked for itself
				 */
				const indexOf = (text, search, from) => {
					const literal = literalOf(search);
					if (literal !== undefined && literal.length === 1) {
						return stringCall("stringIndexOfUnit", [
							text,
							module.i32.const(literal.charCodeAt(0)),
							from
						]);
					}
					if (
						(literal !== undefined && literal !== "") ||
						binaryen.getExpressionId(from) === binaryen.ConstId
					) {
						return stringCall("stringIndexOf", [text, search, from]);
					}
					// An empty string is found at the end from any place past it.
					const held = addLocal(binaryen.i32);
					const start = addLocal(binaryen.i32);
					const sought = addLocal(binaryen.i32);
					const get = (/** @type {number} */ local) =>
						module.local.get(local, binaryen.i32);
					const length = () => stringCall("stringLength", [get(held)]);
					return module.block(
						null,
						[
							module.local.set(held, text),
							module.local.set(sought, search),
							module.local.set(start, from),
							stringCall("stringIndexOf", [
								get(held),
								get(sought),
								module.select(
									module.i32.gt_s(get(start), length()),
									length(),
									get(start)
								)
							])
						],
						binaryen.i32
					);
				};

				/**
				 * @param {ExpressionRef} value an expression
				 * @returns {string | undefined} the literal's text, when it is the address of one
				 */
				const literalOf = (value) => {
					if (binaryen.getExpressionId(value) !== binaryen.ConstId) {
						return undefined;
					}
					const { value: address } =
						/** @type {import("binaryen").default.ConstInfo} */ (
							binaryen.getExpressionInfo(value)
						);
					return literalTexts.get(/** @type {number} */ (address));
				};

				/**
				 * Whether two strings are equal. One to 16 units of a literal are compared
				 * here, two words at most, as V8 compares two names by their addresses.
				 * @param {ExpressionRef} first a string
				 * @param {ExpressionRef} second another
				 * @returns {ExpressionRef} whether they have the same characters
				 */
				const equalTexts = (first, second) => {
					const known = literalOf(second);
					const text = known === undefined ? literalOf(first) : known;
					const bytes = Buffer.from(text || "", "latin1");
					if (
						text === undefined ||
						text.length > 16 ||
						bytes.toString("latin1") !== text
					) {
						return stringCall("stringEquals", [first, second]);
					}
					const local = addLocal(binaryen.i32);
					const get = () => module.local.get(local, binaryen.i32);
					const { length } = text;
					const hasLength = module.i32.eq(
						module.i32.load(
							4,
							4,
							module.local.tee(
								local,
								known === undefined ? second : first,
								binaryen.i32
							)
						),
						module.i32.const(length)
					);
					if (length === 0) return hasLength;
					// The widest word it fills, then one ending where it does.
					const size = length >= 8 ? 8 : length >= 4 ? 4 : length >= 2 ? 2 : 1;
					const differs = (/** @type {number} */ at) => {
						const from = CHARACTERS + at;
						if (size === 8) {
							return module.i64.xor(
								module.i64.load(from, 1, get()),
								module.i64.const(bytes.readBigInt64LE(at))
							);
						}
						return module.i32.xor(
							size === 4
								? module.i32.load(from, 1, get())
								: size === 2
									? module.i32.load16_u(from, 1, get())
									: module.i32.load8_u(from, 1, get()),
							module.i32.const(
								size === 4 ? bytes.readInt32LE(at) : bytes.readUIntLE(at, size)
							)
						);
					};
					const word = size === 8 ? module.i64 : module.i32;
					const same = word.eqz(
						length === size
							? differs(0)
							: word.or(differs(0), differs(length - size))
					);
					return module.if(
						hasLength,
						module.if(
							module.i32.eq(
								module.i32.load8_u(8, 1, get()),
								module.i32.const(1)
							),
							same,
							stringCall("sameUnits", [
								get(),
								module.i32.const(literalAddress(text))
							])
						),
						module.i32.const(0)
					);
				};

				/**
				 * `toLowerCase` or `toUpperCase`: ASCII mapped in place, else by the
				 * host's Unicode tables, as `Math` past WebAssembly's instructions is.
				 * @param {"toLowerCase" | "toUpperCase"} method which
				 * @param {ExpressionRef} text the string, read once
				 * @returns {ExpressionRef} a new string
				 */
				const caseMapped = (method, text) => {
					const name = `ironclad.text.${method}`;
					if (!hostText.has(name)) {
						hostText.add(name);
						module.addFunctionImport(
							name,
							"ironclad.text",
							method,
							binaryen.i32,
							binaryen.i32
						);
					}
					const held = addLocal(binaryen.i32);
					const mapped = addLocal(binaryen.i32);
					const get = (/** @type {number} */ local) =>
						module.local.get(local, binaryen.i32);
					return module.block(
						null,
						[
							module.local.set(held, text),
							module.local.set(
								mapped,
								stringCall(
									method === "toLowerCase"
										? "stringToLowerCase"
										: "stringToUpperCase",
									[get(held)]
								)
							),
							module.if(
								module.i32.eqz(get(mapped)),
								module.local.set(
									mapped,
									module.call(name, [get(held)], binaryen.i32)
								)
							),
							get(mapped)
						],
						binaryen.i32
					);
				};

				/** @type {Block[]} */
				const blocks = [];
				/**
				 * @returns {Block} a new, empty block
				 */
				const newBlock = () => {
					/** @type {Block} */
					const block = { code: [], terminator: null, events: [] };
					blocks.push(block);
					return block;
				};
				let current = newBlock();
				// What of each block a `try` protects, known once the `try` ends.
				/** @type {Map<Block, ProtectedSpan[]>} */
				const protectedSpans = new Map();
				if (closure !== null) {
					for (const [captured, binding] of closure.captures) {
						if (scopes[0].has(captured)) continue;
						if (binding.closure !== undefined) {
							scopes[0].set(captured, binding);
							continue;
						}
						const wasm = wasmType(binding.type, binaryen);
						const home = /** @type {Home} */ (tree.homes.get(binding));
						/** @type {Binding} */
						const copy = {
							...binding,
							index: addLocal(wasm),
							owned: false,
							mode:
								binding.mode === "own"
									? binding.mutable
										? "borrowMut"
										: "borrow"
									: binding.mode
						};
						tree.homes.set(copy, home);
						tree.origins.set(copy, originOf(binding));
						held.push(copy);
						scopes[0].set(captured, copy);
						current.code.push(
							module.local.set(copy.index, frameLoad(wasm, home))
						);
					}
				}
				// The innermost last; a `switch` has no `continueTo`.
				/** @type {{ breakTo: Block, continueTo: Block | null, depth: number, label?: string | null, from: number, at: number }[]} */
				const loops = [];
				// The label a `name: while (…)` gives the loop pushed next.
				/** @type {string | null} */
				let pendingLabel = null;
				/**
				 * @param {{ breakTo: Block, continueTo: Block | null, depth: number }} loop a loop or `switch` entered
				 */
				const pushLoop = (loop) => {
					loops.push({
						...loop,
						label: pendingLabel,
						from: events.length,
						at: lowering.at
					});
					pendingLabel = null;
				};

				/**
				 * @param {Block} target where to go
				 */
				const jump = (target) => {
					if (current.terminator === null) {
						current.terminator = { kind: "jump", target };
					}
				};

				/**
				 * @param {number} node a node the compiler does not handle
				 * @returns {Refusal} the refusal
				 */
				const notSupported = (node) =>
					new Refusal(
						`${NODE_TYPE_NAMES.get(site.type(node))} is not supported yet`,
						site.start(node)
					);

				/**
				 * @param {string} name a binding's name
				 * @param {number} node where it is used
				 * @returns {Binding} its local or global
				 */
				const lookup = (name, node) => {
					for (let i = scopes.length - 1; i >= 0; i--) {
						const binding = scopes[i].get(name);
						if (binding === undefined) continue;
						// A table the top-level code reads as it runs is still its local.
						if (startup && i === 0 && statics.has(name)) {
							events.push(`${READS}${prefix}${name}`);
						}
						for (const { state, lender, mutable, items } of boundStates.get(
							originOf(binding)
						) || []) {
							openState(state, lender, site.start(node), mutable, -1, items);
						}
						for (const cell of binding.cells || []) {
							openCell(cell, site.start(node));
						}
						return binding;
					}
					const type = globals.get(name);
					if (type !== undefined) {
						// A table is a static: lent, never moved or written, as Rust's `static`.
						const mutable = mutableStatics.has(name);
						if (cellGlobals.has(name)) {
							openCell(globalName(name), site.start(node));
						} else if (rawGlobals.has(name)) {
							openState(globalName(name), null, site.start(node));
						}
						return {
							index: -1,
							type,
							global: globalName(name),
							owned: false,
							mode: !isOwned(type) ? "value" : mutable ? "borrowMut" : "borrow",
							mutable,
							name,
							start: -1
						};
					}
					const why = unreadable.get(name);
					if (why !== undefined) {
						throw new Refusal(`\`${name}\`: ${why}`, site.start(node));
					}
					throw new Refusal(
						`\`${name}\` is not a local of a number type`,
						site.start(node)
					);
				};

				/**
				 * @param {string} name a binding's name
				 * @returns {Binding | undefined} the innermost local or parameter of it
				 */
				const localOf = (name) => {
					for (let i = scopes.length - 1; i >= 0; i--) {
						const binding = scopes[i].get(name);
						if (binding !== undefined) return binding;
					}
					return undefined;
				};

				/**
				 * @param {string} name a binding's name
				 * @returns {boolean} whether a local or parameter has it, hiding any global
				 */
				const lookupLocal = (name) => scopes.some((scope) => scope.has(name));
				// Each `const` holding a `CompiledAs<T, null>` result: never built, it reads as `null`.
				/** @type {Set<string>} */
				const nullLocals = new Set();

				/**
				 * @param {number} node an expression, perhaps a cast, `(NodeType)`
				 * @returns {string | null} the module-level enum it names, no local hiding it
				 */
				const enumNamed = (node) => {
					while (site.type(node) === NodeType.ParenthesizedExpression) {
						node = site.field(0, Field.expression, node);
					}
					return site.type(node) === NodeType.Identifier &&
						!lookupLocal(site.name(node)) &&
						enums.has(site.name(node))
						? site.name(node)
						: null;
				};

				/**
				 * @param {number} node an identifier written to
				 * @returns {Binding} its local
				 */
				const writable = (node) => {
					const binding = lookup(site.name(node), node);
					if (binding.global !== null && !mutableGlobals.has(binding.global)) {
						throw new Refusal(
							`\`${site.name(node)}\` is a module-level constant`,
							site.start(node)
						);
					}
					return binding;
				};

				/**
				 * @param {Binding} binding a local, or module state in a `let`
				 * @param {number} wasm its WebAssembly type
				 * @returns {ExpressionRef} its value
				 */
				const readBinding = (binding, wasm) =>
					binding.global === null
						? module.local.get(binding.index, wasm)
						: module.global.get(binding.global, wasm);

				/**
				 * @param {Binding} binding a local, or module state in a `let`
				 * @param {ExpressionRef} value its new value
				 * @returns {ExpressionRef} the write
				 */
				const writeBinding = (binding, value) =>
					binding.global === null
						? module.local.set(binding.index, value)
						: module.global.set(binding.global, value);

				/**
				 * @param {Binding} binding a local, or module state in a `let`
				 * @param {ExpressionRef} value its new value
				 * @param {number} wasm its WebAssembly type
				 * @returns {ExpressionRef} the write, giving the value
				 */
				const teeBinding = (binding, value, wasm) =>
					binding.global === null
						? module.local.tee(binding.index, value, wasm)
						: module.block(
								null,
								[writeBinding(binding, value), readBinding(binding, wasm)],
								wasm
							);

				/**
				 * @param {number} node an expression
				 * @returns {string | null} the field it names when that field is one a class left out, as `_parseError`
				 */
				const leftOutField = (node) => {
					if (
						site.type(node) !== NodeType.MemberExpression ||
						site.flag(Flag.computed, node)
					) {
						return null;
					}
					const holder = facts.types.get(
						rangeKey(site, site.field(0, Field.object, node))
					);
					const layout =
						holder === undefined || holder === null
							? undefined
							: layouts.get(/** @type {string} */ (unwrapped(holder)));
					const name = site.name(site.field(0, Field.property, node));
					const field =
						layout === undefined ? undefined : layout.fields.get(name);
					return field !== undefined && field.type === null ? name : null;
				};

				/**
				 * @param {number} node an expression
				 */
				const refuseLeftOut = (node) => {
					const left = leftOutField(node);
					if (left !== null) {
						throw new Refusal(
							`the field \`${left}\` is left out: it needs a type, a number, a string, an array, a table or a class`,
							site.start(node)
						);
					}
				};

				/**
				 * @param {number} node an expression
				 * @returns {string} the type the checker gave it
				 */
				const typeAt = (node) => {
					const type = facts.types.get(rangeKey(site, node));
					refuseLeftOut(node);
					if (type === undefined || type === null) {
						throw new Refusal(
							"an expression needs a number type",
							site.start(node)
						);
					}
					return keptType(type, node);
				};

				/**
				 * @param {string} type a type
				 * @param {number} node where it is used
				 * @returns {string} it, when its class was not left out
				 */
				const keptType = (type, node) => {
					refuseOtherClass(type, site.start(node));
					const why = leftOutClasses.get(
						/** @type {string} */ (unwrapped(type))
					);
					if (why !== undefined) {
						throw new Refusal(
							`\`${type}\` is left out: ${why}`,
							site.start(node)
						);
					}
					return type;
				};

				/**
				 * @param {number} node a number literal, maybe negated
				 * @returns {number | bigint} its value
				 */
				const literalValue = (node) =>
					site.type(node) === NodeType.Literal
						? /** @type {number | bigint} */ (site.value(node))
						: -literalValue(site.field(0, Field.argument, node));

				/**
				 * Calls a function of the runtime; a careful function gives up first
				 * where Node.js would throw or give what the type does not hold.
				 * @param {(first: ExpressionRef, second: ExpressionRef) => ExpressionRef} call the call
				 * @param {[ExpressionRef, ExpressionRef]} args its arguments
				 * @param {(first: () => ExpressionRef, second: () => ExpressionRef) => ExpressionRef} differs whether it would
				 * @returns {ExpressionRef} what the call gives
				 */
				const checkedCall = (call, args, differs) => {
					if (!isCareful) return call(...args);
					/** @type {ExpressionRef[]} */
					const code = [];
					const [first, second] = args.map((value) => {
						const type = binaryen.getExpressionType(value);
						const held = addLocal(type);
						code.push(module.local.set(held, value));
						return () => module.local.get(held, type);
					});
					return module.block(
						null,
						[
							...code,
							module.if(differs(first, second), stop()),
							call(first(), second())
						],
						binaryen.i32
					);
				};

				/**
				 * An integer's `+`, `-`, `*` or `%` in a careful function, computed in
				 * 64 bits: it gives up on what the type does not hold, `-0` among them.
				 * @param {string} operator the operator
				 * @param {ExpressionRef} left its left operand
				 * @param {ExpressionRef} right its right operand
				 * @param {string} type the type both have
				 * @returns {ExpressionRef} the result
				 */
				const carefulInteger = (operator, left, right, type) => {
					const { i32, i64 } = binaryen;
					const x = addLocal(i64);
					const y = addLocal(i64);
					const made = addLocal(i64);
					const get = (/** @type {number} */ index) =>
						module.local.get(index, i64);
					const zero = () => module.i64.const(BigInt(0));
					const extend = UNSIGNED.has(type)
						? module.i64.extend_u
						: module.i64.extend_s;
					const [low, high] = integerRange(type);
					const code = [
						module.local.set(x, extend(left)),
						module.local.set(y, extend(right))
					];
					if (operator === "%") {
						code.push(module.if(module.i64.eqz(get(y)), stop()));
					}
					/** @type {Record<string, (a: ExpressionRef, b: ExpressionRef) => ExpressionRef>} */
					const operations = {
						"+": module.i64.add,
						"-": module.i64.sub,
						"*": module.i64.mul,
						"%": module.i64.rem_s
					};
					code.push(
						module.local.set(made, operations[operator](get(x), get(y)))
					);
					// `0 * -1` and `-4 % 2` are `-0`.
					if (operator === "*" || operator === "%") {
						code.push(
							module.if(
								module.i64.eqz(get(made)),
								module.if(
									module.i64.lt_s(
										operator === "*" ? module.i64.or(get(x), get(y)) : get(x),
										zero()
									),
									stop()
								)
							)
						);
					}
					return module.block(
						null,
						[
							...code,
							module.if(
								module.i64.gt_u(
									module.i64.sub(get(made), module.i64.const(BigInt(low))),
									module.i64.const(BigInt(high - low))
								),
								stop()
							),
							module.i32.wrap(get(made))
						],
						i32
					);
				};

				/**
				 * Computes the arithmetic that a bitwise operator of a careful function
				 * takes in doubles, as JavaScript does: `(hash * 31 + unit) | 0`.
				 * @param {number} node an expression
				 * @returns {ExpressionRef | null} its double, `null` for one that is no arithmetic of integers
				 */
				const wideOf = (node) => {
					if (site.type(node) === NodeType.ParenthesizedExpression) {
						return wideOf(site.field(0, Field.expression, node));
					}
					if (
						site.type(node) !== NodeType.BinaryExpression ||
						!SMALL_INTEGER_BITS.has(typeAt(node))
					) {
						return null;
					}
					const operator = site.textOf(Part.operator, node);
					if (operator !== "+" && operator !== "-" && operator !== "*") {
						return null;
					}
					const [left, right] = [Field.left, Field.right].map((field) => {
						const side = site.field(0, field, node);
						const wide = wideOf(side);
						return wide === null ? valueAs(side, "f64") : wide;
					});
					return operator === "+"
						? module.f64.add(left, right)
						: operator === "-"
							? module.f64.sub(left, right)
							: module.f64.mul(left, right);
				};

				/**
				 * @param {number} node an expression
				 * @returns {boolean} whether it is a number literal, negated or not
				 */
				const isLiteral = (node) => {
					const type = site.type(node);
					if (type === NodeType.Literal) {
						const value = site.value(node);
						return typeof value === "number" || typeof value === "bigint";
					}
					return (
						type === NodeType.UnaryExpression &&
						site.textOf(Part.operator, node) === "-" &&
						isLiteral(site.field(0, Field.argument, node))
					);
				};

				/**
				 * An integer where another integer type goes: the same value, or the
				 * program stops, as Rust's `try_into().unwrap()` does.
				 * @param {ExpressionRef} expression code
				 * @param {string} from its integer type
				 * @param {string} to the integer type wanted
				 * @returns {ExpressionRef} the value, checked where `to` may not hold it
				 */
				const checkedInteger = (expression, from, to) => {
					const [low, high] = integerRange(to);
					const [fromLow, fromHigh] = integerRange(from);
					if (fromLow >= low && fromHigh <= high) return expression;
					const value = addLocal(binaryen.i32);
					const wide = addLocal(binaryen.i64);
					const get = () => module.local.get(wide, binaryen.i64);
					return module.block(
						null,
						[
							module.local.set(value, expression),
							module.local.set(
								wide,
								UNSIGNED.has(from)
									? module.i64.extend_u(module.local.get(value, binaryen.i32))
									: module.i64.extend_s(module.local.get(value, binaryen.i32))
							),
							module.if(
								module.i32.or(
									module.i64.lt_s(get(), module.i64.const(BigInt(low))),
									module.i64.gt_s(get(), module.i64.const(BigInt(high)))
								),
								stop()
							),
							module.local.get(value, binaryen.i32)
						],
						binaryen.i32
					);
				};

				/**
				 * @param {ExpressionRef} expression code
				 * @param {string} from its type
				 * @param {string} to the type wanted
				 * @param {number} node where it is written
				 * @returns {ExpressionRef} the code converted
				 */
				const convert = (expression, from, to, node) => {
					if (from === to) return expression;
					// An array of `T` as one of `T | null`, held alike: the same array.
					const fromItem = listElement(unwrapped(from) || from);
					const toItem = listElement(unwrapped(to) || to);
					if (
						fromItem !== null &&
						toItem !== null &&
						(optionalBase(toItem) === fromItem ||
							optionalBase(fromItem) === toItem) &&
						wasmType(fromItem, binaryen) === wasmType(toItem, binaryen)
					) {
						return expression;
					}
					// One form of a record family to another: one layout.
					const fromRecord = unwrapped(from) || from;
					const toRecord = unwrapped(to) || to;
					if (
						fromRecord.startsWith("record#") &&
						toRecord.startsWith("record#") &&
						(programForms.get(fromRecord) || fromRecord) ===
							(programForms.get(toRecord) || toRecord) &&
						(optionalBase(from) === null) === (optionalBase(to) === null)
					) {
						return expression;
					}
					// A function or an array narrowed to its array, or an array going in one.
					const fromEither = arrayOrFunctionOf(unwrapped(from) || from);
					const toEither = arrayOrFunctionOf(unwrapped(to) || to);
					if (fromEither !== null && to === fromEither.list) {
						return module.i32.wrap(expression);
					}
					if (
						toEither !== null &&
						(from === toEither.list || optionalBase(from) === toEither.list)
					) {
						const pointer = addLocal(binaryen.i32);
						return module.block(
							null,
							[
								module.local.set(pointer, expression),
								module.if(
									module.local.get(pointer, binaryen.i32),
									module.i64.or(
										module.i64.const(ARRAY_VARIANT),
										module.i64.extend_u(module.local.get(pointer, binaryen.i32))
									),
									module.i64.const(ABSENT_FUNCTION)
								)
							],
							binaryen.i64
						);
					}
					// `bool | C` where `instanceof` narrowed it, or a `C` going in one: the same pointer.
					const held = boolClassOf(from) || boolClassOf(to);
					if (
						held !== null &&
						(held === to ||
							held === from ||
							optionalBase(to) === held ||
							optionalBase(from) === held)
					) {
						return expression;
					}
					// A boxed value: a string or record goes in tagged, comes out by its pointer.
					const boxedTo = boxedOf(unwrapped(to) || to);
					const boxedFrom = boxedOf(unwrapped(from) || from);
					// One boxed value to another holding more, or nothing to its `undefined`.
					if (boxedTo !== null && boxedFrom !== null) {
						if (boxedFrom.pointer === null || boxedTo.pointer !== null) {
							return expression;
						}
						// Cast to one without its record: such a record stops the program.
						const held = addLocal(binaryen.f64);
						const get = () => module.local.get(held, binaryen.f64);
						return module.block(
							null,
							[
								module.local.set(held, expression),
								module.if(boxedIs(get(), BOXED_POINTER), stop()),
								get()
							],
							binaryen.f64
						);
					}
					if (boxedTo !== null && isText(from) && from !== "string") {
						const text = addLocal(binaryen.i32);
						return module.block(
							null,
							[
								module.local.set(text, expression),
								module.if(
									module.local.get(text, binaryen.i32),
									boxPointer(
										module.local.get(text, binaryen.i32),
										BOXED_STRING
									),
									module.f64.reinterpret(module.i64.const(ABSENT_FLOAT_BITS))
								)
							],
							binaryen.f64
						);
					}
					if (boxedTo !== null && optionalBase(from) === "f64") {
						return expression;
					}
					if (boxedTo !== null && boxedTo.bool && from === "bool") {
						return boxPointer(expression, BOXED_BOOL);
					}
					if (boxedFrom !== null && boxedFrom.bool && to === "bool") {
						return module.i32.wrap(module.i64.reinterpret(expression));
					}
					if (
						boxedTo !== null &&
						(from === "string" ||
							(boxedTo.pointer !== null && from === boxedTo.pointer))
					) {
						return boxPointer(
							expression,
							from === "string" ? BOXED_STRING : BOXED_POINTER
						);
					}
					// Read as its string or record, unchecked: `0` where it holds another
					// kind, as a JavaScript cast of `null` gives nothing to dereference.
					if (
						boxedFrom !== null &&
						(to === "string" ||
							(boxedFrom.pointer !== null && to === boxedFrom.pointer))
					) {
						const held = addLocal(binaryen.f64);
						const get = () => module.local.get(held, binaryen.f64);
						return module.block(
							null,
							[
								module.local.set(held, expression),
								module.if(
									boxedIs(
										get(),
										to === "string" ? BOXED_STRING : BOXED_POINTER
									),
									module.i32.wrap(module.i64.reinterpret(get())),
									module.i32.const(0)
								)
							],
							binaryen.i32
						);
					}
					// Read as a string or record that may be absent: its pointer, `0` otherwise.
					const absentTo = optionalBase(to);
					if (
						boxedFrom !== null &&
						absentTo !== null &&
						(absentTo === "string" ||
							(boxedFrom.pointer !== null && absentTo === boxedFrom.pointer))
					) {
						const held = addLocal(binaryen.f64);
						const get = () => module.local.get(held, binaryen.f64);
						return module.block(
							null,
							[
								module.local.set(held, expression),
								module.if(
									boxedIs(
										get(),
										absentTo === "string" ? BOXED_STRING : BOXED_POINTER
									),
									module.i32.wrap(module.i64.reinterpret(get())),
									module.i32.const(0)
								)
							],
							binaryen.i32
						);
					}
					// `f64 | "latest"` and a number: one double, the string a NaN of its own.
					const floatUnion = (/** @type {string} */ type) =>
						isFloatHeld(type) && type !== "f64" && type !== "f32";
					if (floatUnion(to) && (from === "f64" || floatUnion(from))) {
						return expression;
					}
					if (
						floatUnion(to) &&
						(SMALL_INTEGER_BITS.has(from) || from === "f32")
					) {
						return convert(expression, from, "f64", node);
					}
					if (floatUnion(from) && to === "f64") return expression;
					// Its number, checked: the NaN of anything else it holds stops the program.
					if (floatUnion(from) && SMALL_INTEGER_BITS.has(to)) {
						return convert(expression, "f64", to, node);
					}
					const fromBase = optionalBase(from);
					const toBase = optionalBase(to);
					// Used as what it holds, a `T | undefined` stops the program at `undefined`, as `unwrap`.
					if (fromBase !== null && toBase === null) {
						return convert(unwrapValue(expression, from), fromBase, to, node);
					}
					if (fromBase === null && toBase !== null) {
						return boxValue(convert(expression, from, toBase, node), toBase);
					}
					// One that may be absent to another of the same base, as the checker allows:
					// `null` and `undefined` are one value, so it stays as it is.
					if (fromBase !== null && toBase !== null) {
						// Two numbers: absent stays so, any other goes in as it does where neither may be.
						if (
							fromBase === toBase ||
							!NUMBER_TYPES.has(fromBase) ||
							!NUMBER_TYPES.has(toBase)
						) {
							return expression;
						}
						const wasm = wasmType(from, binaryen);
						const held = addLocal(wasm);
						const get = () => module.local.get(held, wasm);
						return module.block(
							null,
							[
								module.local.set(held, expression),
								module.if(
									isAbsent(get(), from),
									absentValue(to),
									boxValue(convert(get(), from, toBase, node), toBase)
								)
							],
							wasmType(to, binaryen)
						);
					}
					// Out of a union: the class wanted, or the program stops.
					if (UNION_CLASSES.has(from) && !extendsClass(from, to)) {
						const held = addLocal(binaryen.i32);
						const get = () => module.local.get(held, binaryen.i32);
						return module.block(
							null,
							[
								module.local.set(held, expression),
								module.if(module.i32.eqz(isOneOf(get, to)), stop()),
								get()
							],
							binaryen.i32
						);
					}
					// Down a family only where `instanceof` narrowed it, as the checker reads it;
					// a record and the one of its shape with a `Cell` are laid out alike.
					if (
						extendsClass(from, to) ||
						extendsClass(to, from) ||
						withoutCells(from) === withoutCells(to)
					) {
						return expression;
					}
					// Checked where it is made: a `0` stops the program.
					if (to === "NonZeroI32") {
						const integer = addLocal(binaryen.i32);
						return module.block(
							null,
							[
								module.if(
									module.i32.eqz(
										module.local.tee(
											integer,
											convert(expression, from, "i32", node),
											binaryen.i32
										)
									),
									module.unreachable()
								),
								module.local.get(integer, binaryen.i32)
							],
							binaryen.i32
						);
					}
					if (SMALL_INTEGER_BITS.has(from) && SMALL_INTEGER_BITS.has(to)) {
						return checkedInteger(expression, from, to);
					}
					const unsigned = UNSIGNED.has(from);
					if (SMALL_INTEGER_BITS.has(from) && to === "f64") {
						return unsigned
							? module.f64.convert_u.i32(expression)
							: module.f64.convert_s.i32(expression);
					}
					if (SMALL_INTEGER_BITS.has(from) && to === "f32") {
						return unsigned
							? module.f32.convert_u.i32(expression)
							: module.f32.convert_s.i32(expression);
					}
					if (from === "f32" && to === "f64") {
						return module.f64.promote(expression);
					}
					// A double where an integer goes: an exact one, or the program stops.
					if (
						(from === "f64" || from === "f32") &&
						SMALL_INTEGER_BITS.has(to)
					) {
						// A constant that is no such integer would stop every run: refused now.
						if (binaryen.getExpressionId(expression) === binaryen.ConstId) {
							const { value } =
								/** @type {import("binaryen").default.ConstInfo} */ (
									binaryen.getExpressionInfo(expression)
								);
							if (typeof value === "number" && !Number.isInteger(value)) {
								throw new Refusal(
									`\`${value}\` is no \`${to}\`: type the binding \`number\``,
									site.start(node)
								);
							}
						}
						const double = addLocal(binaryen.f64);
						const integer = addLocal(binaryen.i32);
						const get = () => module.local.get(double, binaryen.f64);
						const unsignedTarget = UNSIGNED.has(to);
						const back = () => {
							const held = module.local.get(integer, binaryen.i32);
							return unsignedTarget
								? module.f64.convert_u.i32(held)
								: module.f64.convert_s.i32(held);
						};
						return module.block(
							null,
							[
								module.local.set(
									double,
									from === "f32" ? module.f64.promote(expression) : expression
								),
								module.local.set(
									integer,
									unsignedTarget
										? module.i32.trunc_u_sat.f64(get())
										: module.i32.trunc_s_sat.f64(get())
								),
								module.if(
									isCareful
										? // `-0` is no integer: the bits tell.
											module.i64.ne(
												module.i64.reinterpret(back()),
												module.i64.reinterpret(get())
											)
										: module.f64.ne(back(), get()),
									stop()
								),
								module.local.get(integer, binaryen.i32)
							],
							binaryen.i32
						);
					}
					throw new Refusal(
						`a conversion from \`${from}\` to \`${to}\` is not supported yet`,
						site.start(node)
					);
				};

				/**
				 * @param {() => ExpressionRef} instance an instance's address, not `0`, read each time
				 * @param {string} className a class, whose instances start with their class's id
				 * @returns {ExpressionRef} whether it is one of that class or of one extending it
				 */
				const isOneOf = (instance, className) =>
					familyOf(className)
						.map((member) =>
							module.i32.eq(
								module.i32.load(0, 4, instance()),
								module.i32.const(/** @type {number} */ (classIds.get(member)))
							)
						)
						.reduce((either, next) => module.i32.or(either, next));

				/**
				 * @param {ExpressionRef} pointer a string's or record's address
				 * @param {number} tag `BOXED_STRING`, `BOXED_POINTER` or `BOXED_BOOL`
				 * @returns {ExpressionRef} it boxed: a NaN whose payload is the address
				 */
				const boxPointer = (pointer, tag) =>
					module.f64.reinterpret(
						module.i64.or(
							module.i64.const(BigInt(tag) << BigInt(48)),
							module.i64.extend_u(pointer)
						)
					);

				/**
				 * @param {ExpressionRef} value a boxed value
				 * @param {number} tag `BOXED_STRING` or `BOXED_POINTER`
				 * @returns {ExpressionRef} whether it holds that kind
				 */
				const boxedIs = (value, tag) =>
					module.i64.eq(
						module.i64.shr_u(
							module.i64.reinterpret(value),
							module.i64.const(BigInt(48))
						),
						module.i64.const(BigInt(tag))
					);

				/**
				 * @param {string} type a `T | undefined`
				 * @returns {ExpressionRef} its `undefined`
				 */
				const absentValue = (type) => {
					const base = /** @type {string} */ (optionalBase(type));
					// A function value's table index is never all ones.
					if (functionOf(base) !== null) {
						return module.i64.const(ABSENT_FUNCTION);
					}
					if (isFloatHeld(base)) {
						return module.f64.reinterpret(
							module.i64.const(absentFloatBits(type))
						);
					}
					if (OPTIONAL_INTEGERS.has(base)) {
						return module.i64.const(ABSENT_INTEGER);
					}
					return module.i32.const(
						base === "bool" || isBoolLiteral(type) ? absentBool(type) : 0
					);
				};

				/**
				 * @param {ExpressionRef} value a `T | undefined`, read once
				 * @param {string} type its type
				 * @returns {ExpressionRef} whether it is `undefined`
				 */
				const isAbsent = (value, type) => {
					const base = /** @type {string} */ (optionalBase(type));
					if (functionOf(base) !== null) {
						return module.i64.eq(value, module.i64.const(ABSENT_FUNCTION));
					}
					if (isFloatHeld(base)) {
						return module.i64.eq(
							module.i64.reinterpret(value),
							module.i64.const(absentFloatBits(type))
						);
					}
					if (OPTIONAL_INTEGERS.has(base)) {
						return module.i64.eq(value, module.i64.const(ABSENT_INTEGER));
					}
					return base === "bool" || isBoolLiteral(type)
						? module.i32.eq(value, module.i32.const(absentBool(type)))
						: module.i32.eqz(value);
				};

				/**
				 * @param {ExpressionRef} value a `T | undefined`
				 * @param {string} type its type
				 * @returns {ExpressionRef} its `T`; `undefined` stops the program
				 */
				const unwrapValue = (value, type) => {
					const wasm = wasmType(type, binaryen);
					const held = addLocal(wasm);
					const get = () => module.local.get(held, wasm);
					const base = /** @type {string} */ (optionalBase(type));
					return module.block(
						null,
						[
							module.local.set(held, value),
							module.if(isAbsent(get(), type), stop()),
							OPTIONAL_INTEGERS.has(base)
								? module.i32.wrap(get())
								: base === "f32"
									? module.f32.demote(get())
									: get()
						],
						wasmType(base, binaryen)
					);
				};

				/**
				 * @param {ExpressionRef} value a `T`
				 * @param {string} base `T`
				 * @returns {ExpressionRef} it as a `T | undefined`
				 */
				const boxValue = (value, base) => {
					if (OPTIONAL_INTEGERS.has(base)) {
						return UNSIGNED.has(base)
							? module.i64.extend_u(value)
							: module.i64.extend_s(value);
					}
					return base === "f32" ? module.f64.promote(value) : value;
				};

				/**
				 * @param {() => ExpressionRef} read the value, read as often as needed
				 * @param {string} type its type, not one that may be `undefined`
				 * @returns {ExpressionRef} whether JavaScript reads it as true
				 */
				const truthOfValue = (read, type) => {
					// A host's function is read as whether the host has one.
					if (type === "bool" || type === "Function") return read();
					if (boxedOf(type) !== null) {
						const tag = () =>
							module.i64.shr_u(
								module.i64.reinterpret(read()),
								module.i64.const(BigInt(48))
							);
						const tagIs = (/** @type {number} */ wanted) =>
							module.i64.eq(tag(), module.i64.const(BigInt(wanted)));
						return module.if(
							tagIs(BOXED_STRING),
							module.i32.ne(
								stringCall("stringLength", [
									module.i32.wrap(module.i64.reinterpret(read()))
								]),
								module.i32.const(0)
							),
							module.if(
								tagIs(BOXED_POINTER),
								module.i32.const(1),
								module.if(
									tagIs(BOXED_BOOL),
									module.i32.wrap(module.i64.reinterpret(read())),
									truthOfValue(read, "f64")
								)
							)
						);
					}
					if (SMALL_INTEGER_BITS.has(type)) {
						return module.i32.ne(read(), module.i32.const(0));
					}
					// Zero and NaN are false.
					if (type === "f64") {
						return module.i32.and(
							module.f64.ne(read(), module.f64.const(0)),
							module.f64.eq(read(), read())
						);
					}
					if (type === "f32") {
						return module.i32.and(
							module.f32.ne(read(), module.f32.const(0)),
							module.f32.eq(read(), read())
						);
					}
					if (type === "string") {
						return module.i32.ne(
							stringCall("stringLength", [read()]),
							module.i32.const(0)
						);
					}
					// `bool | C`: `undefined` is 0 and `false` 2, any other value is true.
					if (boolClassOf(type) !== null) {
						return module.i32.ne(
							module.i32.or(read(), module.i32.const(2)),
							module.i32.const(2)
						);
					}
					// An instance, an array or a function: always true.
					return module.i32.const(1);
				};

				/**
				 * A condition's truth, as JavaScript reads it: `undefined`, `null`, `0`,
				 * `NaN` and `""` are false.
				 * @param {number} given a condition
				 * @returns {ExpressionRef} whether it holds
				 */
				const truthOf = (given) => {
					let node = liveOf(given);
					while (site.type(node) === NodeType.ParenthesizedExpression) {
						node = liveOf(site.field(0, Field.expression, node));
					}
					// A condition, or part of one, the copy decides.
					const decided =
						folded === null ? undefined : folded.get(rangeKey(site, node));
					if (decided !== undefined) return module.i32.const(decided ? 1 : 0);
					const kind = site.type(node);
					const operator =
						kind === NodeType.LogicalExpression ||
						kind === NodeType.UnaryExpression
							? site.textOf(Part.operator, node)
							: "";
					if (kind === NodeType.LogicalExpression && operator !== "??") {
						const left = truthOf(site.field(0, Field.left, node));
						const right = truthOf(site.field(0, Field.right, node));
						return operator === "&&"
							? module.if(left, right, module.i32.const(0))
							: module.if(left, module.i32.const(1), right);
					}
					if (kind === NodeType.UnaryExpression && operator === "!") {
						return module.i32.eqz(truthOf(site.field(0, Field.argument, node)));
					}
					const type = typeAt(node);
					if (type === "bool") return valueAs(node, "bool");
					tested.add(node);
					const wasm = wasmType(type, binaryen);
					const local = addLocal(wasm);
					const open = openStates.length;
					const value = valueAs(node, type);
					// Whether there is one borrows nothing on.
					closeStates(0, open);
					return module.block(
						null,
						[module.local.set(local, value), truthOfLocal(local, type)],
						binaryen.i32
					);
				};

				/**
				 * @param {number} local a local holding a value
				 * @param {string} type its type, perhaps one that may be `undefined`
				 * @returns {ExpressionRef} whether JavaScript reads it as true
				 */
				const truthOfLocal = (local, type) => {
					const wasm = wasmType(type, binaryen);
					const read = () => module.local.get(local, wasm);
					const base = optionalBase(type);
					// The string of a number or boolean union is true, as any but `""` is.
					const text = unionLiteralOf(type);
					if (text !== null) {
						return module.if(
							isAbsent(read(), type),
							module.i32.const(text === "" ? 0 : 1),
							truthOfValue(read, /** @type {string} */ (base))
						);
					}
					if (base !== null && unionLiteralOf(base) !== null) {
						return module.if(
							isAbsent(read(), type),
							module.i32.const(0),
							truthOfLocal(local, base)
						);
					}
					return base === null
						? truthOfValue(read, type)
						: module.if(
								isAbsent(read(), type),
								module.i32.const(0),
								OPTIONAL_INTEGERS.has(base)
									? truthOfValue(() => module.i32.wrap(read()), base)
									: truthOfValue(read, base === "f32" ? "f64" : base)
							);
				};

				/**
				 * `a === b` where one may be `undefined`: both `undefined`, or both values and equal.
				 * @param {string} operator `===` or `!==`
				 * @param {number} left one side
				 * @param {number} right the other
				 * @param {number} node the comparison
				 * @returns {Lowered} whether they are equal, or not
				 */
				const lowerOptionalEquals = (operator, left, right, node) => {
					/** @type {[number, number, number][]} */
					const sides = [];
					/** @type {ExpressionRef[]} */
					const code = [];
					for (const side of [left, right]) {
						const type = typeAt(side);
						const local = addLocal(wasmType(type, binaryen));
						code.push(module.local.set(local, valueAs(side, type)));
						sides.push([side, local, wasmType(type, binaryen)]);
					}
					/**
					 * @param {number} index which side
					 * @returns {ExpressionRef} whether it is `undefined`
					 */
					const absent = (index) => {
						const [side, local, wasm] = sides[index];
						const type = typeAt(side);
						return optionalBase(type) === null
							? module.i32.const(0)
							: isAbsent(module.local.get(local, wasm), type);
					};
					/**
					 * @param {number} index which side
					 * @returns {Operand} it as what it holds
					 */
					const operand = (index) => {
						const [side, local, wasm] = sides[index];
						const type = typeAt(side);
						const base = optionalBase(type);
						return {
							type: base === null ? type : base,
							literal: false,
							emit: (as) =>
								convert(module.local.get(local, wasm), type, as, node)
						};
					};
					const bothAbsent = module.i32.and(absent(0), absent(1));
					const oneAbsent = module.i32.or(absent(0), absent(1));
					const equal = module.if(
						oneAbsent,
						bothAbsent,
						lowerBinary("===", operand(0), operand(1), node).expression
					);
					code.push(operator === "===" ? equal : module.i32.eqz(equal));
					return {
						expression: module.block(null, code, binaryen.i32),
						type: "bool"
					};
				};

				/**
				 * Borrows of the field an expression reads, which another holder of the
				 * object may give another value: a counted one's, or any a parameter or module state reaches.
				 * @param {number} node the expression
				 * @param {string} type its type
				 */
				const borrowsField = (node, type) => {
					const isMember = site.type(node) === NodeType.MemberExpression;
					if (
						(!isMember && tableReceiver(node) === node) ||
						!isFreed(type) ||
						isShared(type)
					) {
						return;
					}
					let root = node;
					let counted = false;
					for (;;) {
						const receiver = tableReceiver(root);
						if (receiver !== root) {
							root = receiver;
						} else if (site.type(root) === NodeType.MemberExpression) {
							root = liveOf(site.field(0, Field.object, root));
							const holder = facts.types.get(rangeKey(site, root)) || null;
							counted = counted || (holder !== null && isShared(holder));
						} else {
							break;
						}
					}
					if (!counted && site.type(root) === NodeType.Identifier) {
						const scope = scopeOf(site.name(root));
						const binding =
							scope === null ? undefined : scope.get(site.name(root));
						// A borrow of an owning local's field is checked where it is declared,
						// but not one of the record in a boxed value.
						if (
							binding !== undefined &&
							binding.mode === "own" &&
							boxedOf(unwrapped(type) || type) === null
						) {
							return;
						}
					}
					for (const place of placesOf(node)) {
						openState(place, null, site.start(node));
					}
				};

				/**
				 * Marks what a list or map lent back is borrowed for as its items too,
				 * where an expression gives one, or runs a callback on each.
				 * @param {number} node the expression
				 * @param {number} open how many borrows were open before it
				 */
				const borrowsItems = (node, open) => {
					if (openStates.length === open) return;
					const type = site.type(node);
					let gives =
						(type === NodeType.MemberExpression &&
							site.flag(Flag.computed, node)) ||
						lendsEntry(node);
					if (!gives && type === NodeType.CallExpression) {
						for (let i = 0; i < site.fieldCount(Field.arguments, node); i++) {
							const arg = site.type(site.field(i, Field.arguments, node));
							gives =
								gives ||
								arg === NodeType.ArrowFunctionExpression ||
								arg === NodeType.FunctionExpression;
						}
					}
					if (!gives) return;
					for (const loan of openStates.slice(open)) loan.items++;
				};

				/**
				 * @param {number} given an expression
				 * @param {string=} hint the type a literal is written as
				 * @returns {Lowered} its code and type
				 */
				const lower = (given, hint) => {
					const { at } = lowering;
					const open = openStates.length;
					lowering.at = site.start(given);
					const lowered = holdFunction(
						liveOf(given),
						lowerExpression(given, hint)
					);
					const cast = facts.types.get(rangeKey(site, given));
					borrowsField(liveOf(given), cast || lowered.type);
					borrowsItems(liveOf(given), open);
					// A number, boolean or string read of it borrows nothing on.
					// Nor does a value of several types a call gives, held for the caller.
					if (
						!mayBorrow(lowered.type) ||
						(lowered.fresh && isBoxed(lowered.type))
					) {
						closeStates(lowering.at, open);
					}
					lowering.at = at;
					return lowered;
				};

				/**
				 * @param {number} node `object.field`
				 * @returns {boolean} whether the field is given a closure reading the `this` it is a field of
				 */
				const isSelfField = (node) => {
					if (selfFields.size === 0) return false;
					const field = site.name(site.field(0, Field.property, node));
					const holder = facts.types.get(
						rangeKey(site, site.field(0, Field.object, node))
					);
					if (holder === undefined || holder === null) return false;
					const named = unwrapped(holder) || holder;
					/** @type {string | null} */
					let owner = named;
					for (; owner !== null; owner = programParents.get(owner) || null) {
						if (selfFields.has(`${owner}.${field}`)) return true;
					}
					return familyOf(named).some((member) =>
						selfFields.has(`${member}.${field}`)
					);
				};

				/**
				 * Holds a function value read from a field, an item or module state, or
				 * given by a call, until the statement ends.
				 * @param {number} node the expression
				 * @param {Lowered} lowered its code
				 * @returns {Lowered} it
				 */
				const holdFunction = (node, lowered) => {
					if (
						site.type(node) === NodeType.MemberExpression &&
						!site.flag(Flag.computed, node) &&
						!tested.has(node) &&
						isFunctionType(lowered.type) &&
						isSelfField(node)
					) {
						borrowError(
							"E0521",
							`\`${site.name(site.field(0, Field.property, node))}\` holds a closure borrowing its own object: call it there instead of passing it on`,
							node
						);
					}
					if (!isCounted(lowered.type) || tested.has(node)) return lowered;
					const kind = site.type(node);
					const gives =
						kind === NodeType.CallExpression ||
						(kind === NodeType.MemberExpression &&
							accessorOf(node, "get") !== null);
					const reads =
						kind === NodeType.MemberExpression ||
						(kind === NodeType.Identifier && !lookupLocal(site.name(node)));
					return gives || reads
						? {
								...lowered,
								expression: heldFunction(
									lowered.expression,
									lowered.type,
									gives
								)
							}
						: lowered;
				};

				/**
				 * @param {number} given an expression
				 * @param {string=} hint the type a literal takes
				 * @returns {Lowered} its code and type
				 */
				const lowerExpression = (given, hint) => {
					const node = liveOf(given);
					// A copy's boolean constant, the parameter its `@overload` types `{true}`.
					const fixed =
						copy !== undefined &&
						site.type(node) === NodeType.Identifier &&
						!lookupLocal(site.name(node))
							? copy.constants.get(site.name(node))
							: undefined;
					if (fixed !== undefined) {
						return {
							expression: module.i32.const(fixed ? 1 : 0),
							type: "bool"
						};
					}
					// A comparison, `!`, `&&` or `||` the copy decides: a boolean constant.
					const decided =
						folded === null ||
						(site.type(node) !== NodeType.BinaryExpression &&
							site.type(node) !== NodeType.UnaryExpression &&
							site.type(node) !== NodeType.LogicalExpression)
							? undefined
							: folded.get(rangeKey(site, node));
					if (decided !== undefined) {
						return {
							expression: module.i32.const(decided ? 1 : 0),
							type: "bool"
						};
					}
					// `undefined` or `null` where a `T | undefined` goes.
					if (
						hint !== undefined &&
						optionalBase(hint) !== null &&
						isUndefined(node)
					) {
						return { expression: absentValue(hint), type: hint };
					}
					switch (site.type(node)) {
						case NodeType.TemplateLiteral:
							return lowerTemplate(node);
						case NodeType.Literal: {
							const value = site.value(node);
							if (typeof value === "boolean") {
								return {
									expression: module.i32.const(value ? 1 : 0),
									type: "bool"
								};
							}
							if (typeof value === "string") {
								return {
									expression: module.i32.const(literalAddress(value)),
									type: "string"
								};
							}
							if (typeof value !== "number" && typeof value !== "bigint") {
								throw notSupported(node);
							}
							const type = hint || typeAt(node);
							// A number written where `f64 | "latest"` goes: its double.
							if (isFloatHeld(type) && type !== "f32") {
								return { expression: module.f64.const(Number(value)), type };
							}
							// A number written where it may be `undefined`.
							const base = optionalBase(type);
							if (base !== null) {
								return {
									expression: boxValue(literalConstant(base, value), base),
									type
								};
							}
							return { expression: literalConstant(type, value), type };
						}
						case NodeType.Identifier: {
							// The global `NaN` and `Infinity`, which no local hides.
							const named = site.name(node);
							// A class named as a value, `typeof C`: nothing to hold, `new` makes a `C`.
							if (programClasses.has(named) && !lookupLocal(named)) {
								return {
									expression: module.i32.const(0),
									type: `typeof ${named}`
								};
							}
							if (
								(named === "NaN" || named === "Infinity") &&
								!lookupLocal(named)
							) {
								return {
									expression: module.f64.const(
										named === "NaN" ? Number.NaN : Infinity
									),
									type: "f64"
								};
							}
							const binding = lookup(site.name(node), node);
							if (binding.closure !== undefined) {
								throw new Refusal(
									"a function value is only called, or passed to a call, yet",
									site.start(node)
								);
							}
							const { index, type, global } = binding;
							if (binding.mode !== "value") {
								current.events.push({
									kind: "use",
									index,
									name: binding.name,
									start: site.start(node)
								});
							}
							const wasm = wasmType(type, binaryen);
							return {
								expression:
									global === null
										? module.local.get(index, wasm)
										: module.global.get(global, wasm),
								type
							};
						}
						case NodeType.UnaryExpression:
							return lowerUnary(node, hint);
						case NodeType.UpdateExpression:
							return lowerUpdate(node);
						case NodeType.BinaryExpression: {
							const operator = site.textOf(Part.operator, node);
							const left = site.field(0, Field.left, node);
							const right = site.field(0, Field.right, node);
							if (operator === "instanceof") {
								return lowerInstanceOf(left, right);
							}
							// `x === undefined` of a `T | undefined`: whether its pointer is null.
							if (
								(operator === "===" || operator === "!==") &&
								(isUndefined(left) || isUndefined(right))
							) {
								const other = isUndefined(left) ? right : left;
								const has = lowerHasField(other);
								if (has !== null) {
									return {
										expression: operator === "===" ? module.i32.eqz(has) : has,
										type: "bool"
									};
								}
								// A match's group is `undefined` when it did not take part.
								const group = matchGroupOf(other);
								if (group !== null) {
									const taken = lowerMatchRead(
										other,
										group[0],
										group[1],
										(match) => ({
											expression: module.call(
												`${MATCHES_PREFIX}matchHas`,
												[match, valueAs(group[2], "i32")],
												binaryen.i32
											),
											type: "bool"
										})
									);
									return {
										expression:
											operator === "==="
												? module.i32.eqz(taken.expression)
												: taken.expression,
										type: "bool"
									};
								}
								const otherType = typeAt(other);
								tested.add(other);
								const value = valueAs(other, otherType);
								// A number or boolean that may not be `undefined` never is.
								const absent =
									optionalBase(otherType) !== null
										? isAbsent(value, otherType)
										: wasmType(otherType, binaryen) === binaryen.i32
											? module.i32.eqz(value)
											: module.i32.const(0);
								return {
									expression:
										operator === "===" ? absent : module.i32.eqz(absent),
									type: "bool"
								};
							}
							// `typeof x === "number"`: told from `x`'s type, absent or not where it may be.
							for (const [asked, literal] of [
								[left, right],
								[right, left]
							]) {
								if (
									(operator !== "===" && operator !== "!==") ||
									site.type(asked) !== NodeType.UnaryExpression ||
									site.textOf(Part.operator, asked) !== "typeof" ||
									site.type(literal) !== NodeType.Literal ||
									typeof site.value(literal) !== "string"
								) {
									continue;
								}
								const argument = site.field(0, Field.argument, asked);
								const type = typeAt(argument);
								tested.add(argument);
								// A boxed value: told by its tag, a number by none.
								if (boxedOf(unwrapped(type) || type) !== null) {
									const boxLocal = addLocal(binaryen.f64);
									const get = () => module.local.get(boxLocal, binaryen.f64);
									const wanted = site.value(literal);
									const absent = module.i64.eq(
										module.i64.reinterpret(get()),
										module.i64.const(ABSENT_FLOAT_BITS)
									);
									const tagged =
										wanted === "string"
											? boxedIs(get(), BOXED_STRING)
											: wanted === "object"
												? boxedIs(get(), BOXED_POINTER)
												: wanted === "boolean"
													? boxedIs(get(), BOXED_BOOL)
													: wanted === "undefined"
														? absent
														: wanted === "number"
															? module.i32.eqz(
																	module.i32.or(
																		module.i32.or(
																			boxedIs(get(), BOXED_STRING),
																			boxedIs(get(), BOXED_POINTER)
																		),
																		module.i32.or(
																			boxedIs(get(), BOXED_BOOL),
																			absent
																		)
																	)
																)
															: module.i32.const(0);
									const same = module.block(
										null,
										[
											module.local.set(boxLocal, valueAs(argument, type)),
											tagged
										],
										binaryen.i32
									);
									return {
										expression:
											operator === "===" ? same : module.i32.eqz(same),
										type: "bool"
									};
								}
								const base = optionalBase(type);
								const named = (/** @type {string} */ held) =>
									held === "string" || isText(held)
										? "string"
										: held === "bool"
											? "boolean"
											: SMALL_INTEGER_BITS.has(held) ||
												  held === "f64" ||
												  held === "f32"
												? "number"
												: functionOf(held) !== null
													? "function"
													: "object";
								const wanted = site.value(literal);
								/** @type {ExpressionRef} */
								let same;
								if (base === null) {
									same = module.block(
										null,
										[
											module.drop(valueAs(argument, type)),
											module.i32.const(named(type) === wanted ? 1 : 0)
										],
										binaryen.i32
									);
								} else {
									const absent = isAbsent(valueAs(argument, type), type);
									same =
										wanted === "undefined"
											? absent
											: named(base) === wanted
												? module.i32.eqz(absent)
												: module.block(
														null,
														[module.drop(absent), module.i32.const(0)],
														binaryen.i32
													);
								}
								return {
									expression: operator === "===" ? same : module.i32.eqz(same),
									type: "bool"
								};
							}
							// Two of several types: one string's units, the same number, or one record.
							if (
								(operator === "===" || operator === "!==") &&
								isBoxed(typeAt(left)) &&
								isBoxed(typeAt(right))
							) {
								const type = typeAt(left);
								const first = addLocal(binaryen.f64);
								const second = addLocal(binaryen.f64);
								const get = (/** @type {number} */ local) =>
									module.local.get(local, binaryen.f64);
								const bits = (/** @type {number} */ local) =>
									module.i64.reinterpret(get(local));
								const same = module.block(
									null,
									[
										module.local.set(
											first,
											readsOnly(right)
												? valueAs(left, type)
												: heldValue(valueAs(left, type), type)
										),
										module.local.set(second, valueAs(right, typeAt(right))),
										module.if(
											module.i64.eq(bits(first), bits(second)),
											// A number that is none equals nothing, itself neither.
											module.i32.or(
												module.f64.eq(get(first), get(second)),
												module.i64.lt_u(
													module.i64.sub(
														bits(first),
														module.i64.const(BigInt(BOXED_BOOL) << BigInt(48))
													),
													module.i64.const(
														BigInt(BOXED_POINTER + 1 - BOXED_BOOL) << BigInt(48)
													)
												)
											),
											module.if(
												module.i32.and(
													boxedIs(get(first), BOXED_STRING),
													boxedIs(get(second), BOXED_STRING)
												),
												equalTexts(
													module.i32.wrap(bits(first)),
													module.i32.wrap(bits(second))
												),
												module.f64.eq(get(first), get(second))
											)
										)
									],
									binaryen.i32
								);
								return {
									expression: operator === "===" ? same : module.i32.eqz(same),
									type: "bool"
								};
							}
							// `value === word` of a boxed value: a string it holds, equal; a
							// number, the same double.
							for (const [box, held] of [
								[left, right],
								[right, left]
							]) {
								const boxType = typeAt(box);
								if (
									(operator !== "===" && operator !== "!==") ||
									boxedOf(unwrapped(boxType) || boxType) === null ||
									boxedOf(unwrapped(typeAt(held)) || typeAt(held)) !== null
								) {
									continue;
								}
								const boxLocal = addLocal(binaryen.f64);
								const get = () => module.local.get(boxLocal, binaryen.f64);
								const heldType = typeAt(held);
								const same =
									heldType === "string"
										? module.block(
												null,
												[
													module.local.set(
														boxLocal,
														readsOnly(held)
															? valueAs(box, boxType)
															: heldValue(valueAs(box, boxType), boxType)
													),
													module.if(
														boxedIs(get(), BOXED_STRING),
														equalTexts(
															module.i32.wrap(module.i64.reinterpret(get())),
															valueAs(held, "string")
														),
														module.i32.const(0)
													)
												],
												binaryen.i32
											)
										: heldType === "bool"
											? module.i64.eq(
													module.i64.reinterpret(valueAs(box, boxType)),
													module.i64.reinterpret(
														boxPointer(valueAs(held, "bool"), BOXED_BOOL)
													)
												)
											: module.f64.eq(
													valueAs(box, boxType),
													valueAs(held, "f64")
												);
								return {
									expression: operator === "===" ? same : module.i32.eqz(same),
									type: "bool"
								};
							}
							// `log === true` of a `bool | C`: `true` is 1 and `false` 2 there;
							// of a `bool | "never"`, 1 and 0, as a boolean.
							for (const [union, flag] of [
								[left, right],
								[right, left]
							]) {
								const unionType = typeAt(union);
								if (
									(operator !== "===" && operator !== "!==") ||
									(boolClassOf(unionType) === null &&
										!isBoolLiteral(unionType)) ||
									typeAt(flag) !== "bool"
								) {
									continue;
								}
								const same = module.i32.eq(
									valueAs(union, unionType),
									isBoolLiteral(unionType)
										? valueAs(flag, "bool")
										: module.i32.sub(module.i32.const(2), valueAs(flag, "bool"))
								);
								return {
									expression: operator === "===" ? same : module.i32.eqz(same),
									type: "bool"
								};
							}
							// `x === "latest"` of `f64 | "latest"`: whether it holds that string's NaN.
							for (const [union, text] of [
								[left, right],
								[right, left]
							]) {
								const unionType = typeAt(union);
								const kept =
									operator === "===" || operator === "!=="
										? keptLiteralOf(text, unionType)
										: null;
								if (kept === null) continue;
								const same = isBoolLiteral(unionType)
									? module.i32.eq(
											valueAs(union, unionType),
											module.i32.const(3)
										)
									: module.i64.eq(
											module.i64.reinterpret(valueAs(union, unionType)),
											module.i64.const(literalFloatBits(kept))
										);
								return {
									expression: operator === "===" ? same : module.i32.eqz(same),
									type: "bool"
								};
							}
							if (
								(operator === "===" || operator === "!==") &&
								(optionalBase(typeAt(left)) !== null ||
									optionalBase(typeAt(right)) !== null)
							) {
								return lowerOptionalEquals(operator, left, right, node);
							}
							const quotient = lowerQuotient(left, right, node);
							if (quotient !== null) return quotient;
							return lowerBinary(
								/** @type {string} */ (site.textOf(Part.operator, node)),
								operandOf(left),
								operandOf(right),
								node
							);
						}
						case NodeType.LogicalExpression: {
							if (
								site.textOf(Part.operator, node) === "||" &&
								typeAt(node) !== "bool"
							) {
								// `a || b || c`: the first true one, else the last.
								/** @type {number[]} */
								const operands = [site.field(0, Field.right, node)];
								let head = site.field(0, Field.left, node);
								while (
									site.type(head) === NodeType.LogicalExpression &&
									site.textOf(Part.operator, head) === "||" &&
									typeAt(head) !== "bool"
								) {
									operands.unshift(site.field(0, Field.right, head));
									head = site.field(0, Field.left, head);
								}
								operands.unshift(head);
								/**
								 * @param {number} operand `match[i]`
								 * @param {[number, string, number]} group its match, the match's type and the index
								 * @returns {ExpressionRef} the group, a new string released when the statement ends, or `0` where it took no part
								 */
								const groupOrAbsent = (operand, group) => {
									const local = addLocal(binaryen.i32);
									pendingTemps.push(local);
									unwound(local, "string");
									const read = lowerMatchRead(
										operand,
										group[0],
										group[1],
										(match) => {
											const held = addLocal(binaryen.i32);
											const get = () => module.local.get(held, binaryen.i32);
											return {
												expression: module.block(
													null,
													[
														module.local.set(held, match),
														module.if(
															module.call(
																`${MATCHES_PREFIX}matchHas`,
																[get(), valueAs(group[2], "i32")],
																binaryen.i32
															),
															module.call(
																`${MATCHES_PREFIX}matchGroup`,
																[get(), valueAs(group[2], "i32")],
																binaryen.i32
															),
															module.i32.const(0)
														)
													],
													binaryen.i32
												),
												type: "string | undefined"
											};
										}
									);
									return module.local.tee(local, read.expression, binaryen.i32);
								};
								const last = /** @type {number} */ (operands.pop());
								// A group last, which took no part, is what the whole gives: `undefined`.
								const type = endsInGroup(node)
									? "string | undefined"
									: typeAt(node);
								let chosen =
									type === "string | undefined" && endsInGroup(node)
										? groupOrAbsent(
												last,
												/** @type {[number, string, number]} */ (
													matchGroupOf(last)
												)
											)
										: valueAs(last, type);
								for (let i = operands.length - 1; i >= 0; i--) {
									const operand = operands[i];
									// A group that took no part is `undefined`: false as `""` is.
									const group = matchGroupOf(operand);
									const operandType =
										group === null ? typeAt(operand) : "string | undefined";
									const local = addLocal(wasmType(operandType, binaryen));
									chosen = module.block(
										null,
										[
											module.local.set(
												local,
												group === null
													? valueAs(operand, operandType)
													: groupOrAbsent(operand, group)
											),
											module.if(
												truthOfLocal(local, operandType),
												convert(
													module.local.get(
														local,
														wasmType(operandType, binaryen)
													),
													group === null ? operandType : "string",
													type,
													operand
												),
												chosen
											)
										],
										wasmType(type, binaryen)
									);
								}
								return { expression: chosen, type };
							}
							const left = truthOf(site.field(0, Field.left, node));
							const right = truthOf(site.field(0, Field.right, node));
							const operator = site.textOf(Part.operator, node);
							if (operator === "&&") {
								return {
									expression: module.if(left, right, module.i32.const(0)),
									type: "bool"
								};
							}
							if (operator === "||") {
								return {
									expression: module.if(left, module.i32.const(1), right),
									type: "bool"
								};
							}
							throw notSupported(node);
						}
						case NodeType.AssignmentExpression:
							return lowerAssignment(node);
						// `a, b`: each runs, the last gives the value.
						case NodeType.SequenceExpression: {
							const count = site.fieldCount(Field.expressions, node);
							/** @type {ExpressionRef[]} */
							const code = [];
							for (let i = 0; i < count - 1; i++) {
								const { expression, type } = lower(
									site.field(i, Field.expressions, node)
								);
								code.push(
									type === "void" ? expression : module.drop(expression)
								);
							}
							const last = lower(
								site.field(count - 1, Field.expressions, node),
								hint
							);
							code.push(last.expression);
							return {
								expression: module.block(
									null,
									code,
									wasmType(last.type, binaryen)
								),
								type: last.type
							};
						}
						case NodeType.ConditionalExpression: {
							const type = hint || typeAt(node);
							// A side that never returns runs, then the program cannot go on.
							const side = (/** @type {number} */ branch) =>
								facts.diverging.has(rangeKey(site, branch))
									? module.block(
											null,
											[lowerCall(branch).expression, module.unreachable()],
											wasmType(type, binaryen)
										)
									: valueAs(branch, type);
							return {
								expression: module.if(
									truthOf(site.field(0, Field.test, node)),
									side(site.field(0, Field.consequent, node)),
									side(site.field(0, Field.alternate, node))
								),
								type
							};
						}
						case NodeType.CallExpression: {
							const result = lowerCall(node);
							// `map.get(key)` lends the map's value, as a function returning a
							// static's field lends it; any other call makes one.
							// A new array or object read in place, `stack().top`: Rust's
							// temporary, released when the statement ends.
							if (
								isOwned(result.type) &&
								tableReceiver(node) === node &&
								!isStaticCall(node)
							) {
								const temporary = addLocal(binaryen.i32);
								pendingOwned.push([temporary, result.type]);
								unwound(temporary, result.type);
								return {
									expression: module.local.tee(
										temporary,
										result.expression,
										binaryen.i32
									),
									type: result.type
								};
							}
							return result;
						}
						case NodeType.MemberExpression:
							return isWeakRead(node)
								? upgraded(lowerMember(node))
								: dictionaryOf(node) === null
									? lowerMember(node)
									: lowerTableCall(
											node,
											site.field(0, Field.object, node),
											/** @type {string} */ (dictionaryOf(node)),
											"get",
											[site.field(0, Field.property, node)],
											true
										);
						case NodeType.ThisExpression:
							if (thisType === null) throw notSupported(node);
							return {
								expression: module.local.get(0, binaryen.i32),
								type: thisType
							};
						default:
							throw notSupported(node);
					}
				};

				/**
				 * @param {number} node an expression
				 * @returns {string | null} the dictionary's type when it is `table[key]`, else `null`
				 */
				const dictionaryOf = (node) => {
					if (
						site.type(node) !== NodeType.MemberExpression ||
						!site.flag(Flag.computed, node)
					) {
						return null;
					}
					const type = facts.types.get(
						rangeKey(site, site.field(0, Field.object, node))
					);
					return type === undefined || mapTypes(type) === null ? null : type;
				};

				/**
				 * @param {number} node an expression
				 * @returns {number} what it freezes when it is `Object.freeze(value)`, else `0`
				 */
				const frozenValue = (node) => {
					if (site.type(node) !== NodeType.CallExpression) return 0;
					const callee = site.field(0, Field.callee, node);
					return sourceOf(site.start(callee), site.end(callee)) ===
						"Object.freeze"
						? site.field(0, Field.arguments, node)
						: 0;
				};

				/**
				 * A template, `a${b}c`, as `"a" + String(b) + "c"`: each string made on
				 * the way is released when the statement ends.
				 * @param {number} node a template literal
				 * @returns {Lowered} its code, a string
				 */
				const lowerTemplate = (node) => {
					/** @type {Lowered[]} */
					const parts = [];
					const count = site.fieldCount(Field.expressions, node);
					for (let i = 0; i <= count; i++) {
						const text = templateText(site, site.field(i, Field.quasis, node));
						if (text !== "" || (i === count && parts.length === 0)) {
							parts.push({
								expression: module.i32.const(literalAddress(text)),
								type: "string"
							});
						}
						if (i < count) {
							const part = site.field(i, Field.expressions, node);
							parts.push(stringOf(part, part));
						}
					}
					let built = parts[0];
					for (let i = 1; i < parts.length; i++) {
						built = {
							expression: stringCall("stringConcat", [
								kept(built),
								kept(parts[i])
							]),
							type: "string",
							fresh: true
						};
					}
					return built;
				};

				/**
				 * A temporary is let go when an error leaves while it is held, as Rust
				 * drops one while unwinding; released, it is `0`, which a release skips.
				 * @param {number} index its local
				 * @param {string} type its type
				 */
				const unwound = (index, type) => {
					/** @type {Binding} */
					const binding = {
						index,
						type,
						global: null,
						owned: true,
						mode: "value",
						mutable: false,
						name: "",
						start: 0
					};
					ownedLocals.push(binding);
					for (const region of tries) region.owned.push(binding);
				};

				/**
				 * @param {number} index a local holding a function value
				 * @returns {ExpressionRef[]} it let go, then none, which a release skips
				 */
				const releaseFunction = (index) => [
					module.call(
						FUNCTION_RELEASE,
						[module.local.get(index, binaryen.i64)],
						binaryen.none
					),
					module.local.set(index, module.i64.const(BigInt(0)))
				];

				/**
				 * @param {ExpressionRef} value a function value
				 * @returns {ExpressionRef} it, held by one more
				 */
				const heldOnce = (value) => {
					const local = addLocal(binaryen.i64);
					const get = () => module.local.get(local, binaryen.i64);
					return module.block(
						null,
						[
							module.local.set(local, value),
							module.call(FUNCTION_RETAIN, [get()], binaryen.none),
							get()
						],
						binaryen.i64
					);
				};

				/**
				 * Holds a function value until the statement ends, so what runs
				 * meanwhile may let go of where it was read.
				 * @param {ExpressionRef} value the function value
				 * @param {string} type its type
				 * @param {boolean} isNew whether it is held already, by what made it
				 * @returns {ExpressionRef} it
				 */
				const heldFunction = (value, type, isNew) => {
					const temporary = addLocal(binaryen.i64);
					pendingOwned.push([temporary, type]);
					unwound(temporary, type);
					return module.local.tee(
						temporary,
						isNew ? value : heldOnce(value),
						binaryen.i64
					);
				};

				// Each function value read only to be tested, which nothing need hold.
				/** @type {Set<number>} */
				const tested = new Set();
				/**
				 * @param {string | null} type a type
				 * @returns {boolean} whether it is a function, or one that may be absent
				 */
				const isFunctionType = (type) =>
					type !== null && functionOf(unwrapped(type) || type) !== null;

				/**
				 * @param {number} given an expression giving a function value
				 * @returns {boolean} whether it may be one whose frame ends with its caller or its function
				 */
				const isLentFunction = (given) => {
					const node = liveOf(given);
					switch (site.type(node)) {
						case NodeType.ArrowFunctionExpression:
						case NodeType.FunctionExpression:
							return true;
						case NodeType.ParenthesizedExpression:
							return isLentFunction(site.field(0, Field.expression, node));
						case NodeType.ConditionalExpression:
							return (
								isLentFunction(site.field(0, Field.consequent, node)) ||
								isLentFunction(site.field(0, Field.alternate, node))
							);
						case NodeType.LogicalExpression:
							return (
								isLentFunction(site.field(0, Field.left, node)) ||
								isLentFunction(site.field(0, Field.right, node))
							);
						case NodeType.Identifier: {
							if (!lookupLocal(site.name(node))) return false;
							const binding = lookup(site.name(node), node);
							return (
								binding.closure !== undefined ||
								lentFunctions.has(originOf(binding))
							);
						}
						default:
							return false;
					}
				};

				/**
				 * Refuses a function only lent for the call where it is kept, E0521.
				 * @param {number} given an expression giving a function value
				 */
				const refuseLent = (given) => {
					const node = liveOf(given);
					if (escapes(node)) return;
					if (
						site.type(node) === NodeType.ConditionalExpression ||
						site.type(node) === NodeType.LogicalExpression
					) {
						const isChoice = site.type(node) === NodeType.ConditionalExpression;
						refuseLent(
							site.field(0, isChoice ? Field.consequent : Field.left, node)
						);
						refuseLent(
							site.field(0, isChoice ? Field.alternate : Field.right, node)
						);
						return;
					}
					if (!isLentFunction(node)) return;
					borrowError(
						"E0521",
						`borrowed data escapes outside of function: ${
							site.type(node) === NodeType.Identifier
								? `\`${site.name(node)}\``
								: "a closure"
						} is only lent for the call`,
						node
					);
				};

				/**
				 * @param {number} node an expression
				 * @returns {boolean} whether it is a closure being stored past its function, which gets a frame of its own
				 */
				const escapes = (node) =>
					escaping.has(node) &&
					(site.type(node) === NodeType.ArrowFunctionExpression ||
						site.type(node) === NodeType.FunctionExpression ||
						(site.type(node) === NodeType.Identifier &&
							lookupLocal(site.name(node)) &&
							lookup(site.name(node), node).closure !== undefined));

				/**
				 * Marks a value stored past its function, each side of a choice too.
				 * @param {number} given the value
				 * @param {Set<number>=} marked the values marked, those stored past their function unless said
				 */
				const escape = (given, marked = escaping) => {
					const node = liveOf(given);
					marked.add(node);
					if (site.type(node) === NodeType.ConditionalExpression) {
						escape(site.field(0, Field.consequent, node), marked);
						escape(site.field(0, Field.alternate, node), marked);
					} else if (site.type(node) === NodeType.LogicalExpression) {
						escape(site.field(0, Field.left, node), marked);
						escape(site.field(0, Field.right, node), marked);
					} else if (site.type(node) === NodeType.ParenthesizedExpression) {
						escape(site.field(0, Field.expression, node), marked);
					}
				};

				// Each function value given where at most one call is made: to an `FnOnce<F>`.
				/** @type {Set<number>} */
				const calledOnce = new Set();
				/**
				 * @param {number} given an expression giving a function value
				 * @returns {number} the name it is, past its casts, `0` for anything else
				 */
				const namedFunction = (given) => {
					let node = liveOf(given);
					while (site.type(node) === NodeType.ParenthesizedExpression) {
						node = liveOf(site.field(0, Field.expression, node));
					}
					return site.type(node) === NodeType.Identifier &&
						lookupLocal(site.name(node))
						? node
						: 0;
				};

				/**
				 * @param {number} given an expression giving a function value
				 * @returns {boolean} whether it may be one that runs at most once: an `FnOnce<F>`, or a closure calling one
				 */
				const isOnce = (given) => {
					const node = liveOf(given);
					if (site.type(node) === NodeType.ConditionalExpression) {
						return (
							isOnce(site.field(0, Field.consequent, node)) ||
							isOnce(site.field(0, Field.alternate, node))
						);
					}
					if (site.type(node) === NodeType.LogicalExpression) {
						return (
							isOnce(site.field(0, Field.left, node)) ||
							isOnce(site.field(0, Field.right, node))
						);
					}
					const named = namedFunction(node);
					if (named === 0) return false;
					const { once, closure: called } = lookup(site.name(named), named);
					return (
						once !== undefined ||
						(called !== undefined && called.consumes.size > 0)
					);
				};

				/**
				 * @param {Lowered} lowered a string
				 * @returns {ExpressionRef} its code; a new one is released when the statement ends
				 */
				const kept = (lowered) => {
					if (lowered.fresh && isBoxed(lowered.type)) {
						return heldNew(lowered.expression, lowered.type);
					}
					if (!lowered.fresh) return lowered.expression;
					const temporary = addLocal(binaryen.i32);
					pendingTemps.push(temporary);
					unwound(temporary, "string");
					return readOnce(lowered, temporary);
				};

				/**
				 * @param {number} node an expression
				 * @param {string} type the type wanted
				 * @param {((temporary: number, none: ExpressionRef) => void)=} keep takes a new value's local and what empties it, kept past the statement
				 * @returns {ExpressionRef} its code, converted to that type
				 */
				const valueAs = (node, type, keep) => {
					// A record written in place goes in a boxed value as its pointer.
					const boxed = boxedOf(unwrapped(type) || type);
					if (
						boxed !== null &&
						boxed.pointer !== null &&
						(site.type(liveOf(node)) === NodeType.ObjectExpression ||
							site.type(liveOf(node)) === NodeType.NewExpression)
					) {
						return heldNew(
							boxPointer(ownedValue(node, boxed.pointer), BOXED_POINTER),
							type,
							keep
						);
					}
					const kept = keptLiteralOf(node, type);
					if (kept !== null) {
						return isBoolLiteral(type)
							? module.i32.const(3)
							: module.f64.reinterpret(
									module.i64.const(literalFloatBits(kept))
								);
					}
					const hosted = hostFunctionValue(node, type);
					if (hosted !== null) return hosted;
					// A closure written in place where it outlives its function: a copy of its frame.
					if (functionOf(unwrapped(type) || type) !== null && escapes(node)) {
						return lowerFunctionValue(node, type, true, !calledOnce.has(node));
					}
					// A function's name, or a closure's, where a function value goes.
					if (
						functionOf(unwrapped(type)) !== null &&
						site.type(node) === NodeType.Identifier &&
						(lookupLocal(site.name(node))
							? lookup(site.name(node), node).closure !== undefined
							: functions.has(site.name(node)) ||
								facts.aliases.has(site.name(node)) ||
								(runtimeImports.has(site.name(node)) &&
									facts.signatures.has(site.name(node))))
					) {
						return lowerFunctionValue(node, type, false, !calledOnce.has(node));
					}
					// A method picked as a value, `c ? this.read : this.skip`.
					if (functionOf(unwrapped(type)) !== null && isMethodValue(node)) {
						return lowerFunctionValue(node, type);
					}
					// An `FnOnce<F>` read as a value moves, and only to what runs it once.
					const named =
						isFunctionType(type) && !tested.has(node) ? namedFunction(node) : 0;
					if (named !== 0) {
						const binding = lookup(site.name(named), named);
						consumeOnce(binding, named);
						if (binding.names !== undefined) lendsOnly(binding.names, node);
						if (binding.once !== undefined && !calledOnce.has(named)) {
							runsOnce(named);
						}
					}
					const lowered = lower(node, type);
					// A cast number that may be absent: its double as it is, a NaN where absent.
					if (
						facts.rawCasts.has(rangeKey(site, node)) &&
						optionalBase(lowered.type) === "f64"
					) {
						return convert(lowered.expression, "f64", type, node);
					}
					// Between an `i32` and a `NonZeroI32 | null`: the same word, `0` for none.
					if (
						facts.rawCasts.has(rangeKey(site, node)) &&
						(optionalBase(lowered.type) === "NonZeroI32" ||
							optionalBase(typeAt(node)) === "NonZeroI32")
					) {
						// An `i32` that may be absent is no such word: absent is `0` too.
						if (optionalBase(lowered.type) === "i32") {
							const wasm = wasmType(lowered.type, binaryen);
							const held = addLocal(wasm);
							const get = () => module.local.get(held, wasm);
							return convert(
								module.block(
									null,
									[
										module.local.set(held, lowered.expression),
										module.if(
											isAbsent(get(), lowered.type),
											module.i32.const(0),
											convert(get(), lowered.type, "i32", node)
										)
									],
									binaryen.i32
								),
								typeAt(node),
								type,
								node
							);
						}
						return convert(lowered.expression, typeAt(node), type, node);
					}
					// A new string only read here is released when its statement ends.
					if (lowered.fresh && isBoxed(lowered.type)) {
						return convert(
							heldNew(lowered.expression, lowered.type, keep),
							lowered.type,
							type,
							node
						);
					}
					if (lowered.fresh) {
						const temporary = addLocal(binaryen.i32);
						if (keep === undefined) pendingTemps.push(temporary);
						else keep(temporary, module.i32.const(0));
						unwound(temporary, "string");
						return convert(
							keep === undefined
								? readOnce(lowered, temporary)
								: module.local.tee(temporary, lowered.expression, binaryen.i32),
							lowered.type,
							type,
							node
						);
					}
					return convert(lowered.expression, lowered.type, type, node);
				};

				/**
				 * @param {ExpressionRef} value a new value of several types
				 * @param {string} type its type
				 * @param {((temporary: number, none: ExpressionRef) => void)=} keep takes its local and what empties it, kept past the statement
				 * @returns {ExpressionRef} it, let go of when its statement ends where nothing keeps it
				 */
				const heldNew = (value, type, keep) => {
					const temporary = addLocal(binaryen.f64);
					if (keep === undefined) pendingOwned.push([temporary, type]);
					else keep(temporary, module.f64.const(0));
					unwound(temporary, type);
					return module.local.tee(temporary, value, binaryen.f64);
				};

				/**
				 * @param {string} type a parameter of a host's function a call does not pass
				 * @returns {ExpressionRef} any value of it: the host sees only as many as the count says
				 */
				const absentArgument = (type) => {
					const wasm = wasmType(type, binaryen);
					return wasm === binaryen.i64
						? module.i64.const(BigInt(0))
						: wasm === binaryen.f64
							? module.f64.const(0)
							: wasm === binaryen.f32
								? module.f32.const(0)
								: module.i32.const(0);
				};

				/**
				 * @param {string} name the host's import
				 * @param {ExpressionRef} handle the host's object
				 * @param {string} type what it reads, `Function` for whether a function is there
				 * @param {string} kind `get` or `has`
				 * @returns {ExpressionRef} the member read, a NaN of its own passed as its bits
				 */
				const hostGet = (name, handle, type, kind) => {
					if (kind === "get" && (isText(type) || boxedOf(unwrapped(type)))) {
						usesStrings = true;
					}
					if (kind === "get" && isBitsAcross(type)) {
						return module.f64.reinterpret(
							module.call(name, [handle], binaryen.i64)
						);
					}
					return module.call(
						name,
						[handle],
						kind === "has" ? binaryen.i32 : wasmType(type, binaryen)
					);
				};

				/**
				 * @param {number} callee what `new` is given
				 * @returns {string} the class it makes: its name, or a binding's `typeof C`
				 */
				const classNamed = (callee) => {
					const name = site.name(callee);
					if (!lookupLocal(name)) return name;
					const { type } = lookup(name, callee);
					return type.startsWith("typeof ") ? type.slice(7) : name;
				};

				/**
				 * @param {number} node an expression
				 * @param {string | null} type the type it goes in as
				 * @returns {string | null} the string it is when that is the number union's own, `"latest"` of `f64 | "latest"`
				 */
				const keptLiteralOf = (node, type) => {
					if (
						type === null ||
						site.type(node) !== NodeType.Literal ||
						typeof site.value(node) !== "string" ||
						(!isFloatHeld(type) && !isBoolLiteral(type))
					) {
						return null;
					}
					const base = optionalBase(type);
					const text =
						unionLiteralOf(type) ||
						(base === null ? null : unionLiteralOf(base));
					return text === site.value(node) ? text : null;
				};

				/**
				 * @param {number} node a string expression whose reference is kept: by a binding, a field or a return
				 * @param {string=} type its type, a string or one that may be `undefined`
				 * @param {Lowered | null=} known it lowered, when it is already
				 * @returns {ExpressionRef} the string, with one more reference when it was not new
				 */
				const ownedString = (node, type = "string", known = null) => {
					const lowered = known === null ? lower(node, type) : known;
					// A boxed value read as its string: unboxed, then a reference of its own.
					const expression = convert(
						lowered.expression,
						lowered.type,
						type,
						node
					);
					// A literal is never freed, so it is not counted.
					if (lowered.fresh || literalOf(expression) !== undefined) {
						return expression;
					}
					const text = addLocal(binaryen.i32);
					return module.block(
						null,
						[
							module.local.set(text, expression),
							stringCall("stringRetain", [
								module.local.get(text, binaryen.i32)
							]),
							module.local.get(text, binaryen.i32)
						],
						binaryen.i32
					);
				};

				/**
				 * @param {number} node an identifier
				 * @returns {number} the field it is a `const` borrow of, `0` when it is none
				 */
				const aliasOf = (node) => {
					const named = site.name(node);
					if (!lookupLocal(named)) return 0;
					const binding = lookup(named, node);
					return binding.owned || !binding.mode.startsWith("borrow")
						? 0
						: aliases.get(binding.start) || 0;
				};

				/**
				 * @param {number} node an expression giving an array
				 * @returns {string} how `TextLoan` names its items: by its field or global, `[]` when it has no one name
				 */
				const itemsOf = (node) => {
					if (site.type(node) === NodeType.Identifier) {
						const named = site.name(node);
						const alias = aliasOf(node);
						if (alias !== 0) return itemsOf(alias);
						return !lookupLocal(named) && globals.has(named)
							? `[]${prefix}${named}`
							: "[]";
					}
					if (
						site.type(node) !== NodeType.MemberExpression ||
						site.flag(Flag.computed, node)
					) {
						return "[]";
					}
					const holder = unwrapped(typeAt(site.field(0, Field.object, node)));
					const field = site.name(site.field(0, Field.property, node));
					// A static's field names an array another name has too.
					return holder !== null &&
						layouts.has(holder) &&
						!isStaticField(holder, field) &&
						!isRawField(holder, field)
						? `[]${field}`
						: "[]";
				};

				/**
				 * Notes that an array's strings may be let go, by a write or as they move out.
				 * @param {number} node an expression giving an array
				 */
				const writesItems = (node) => {
					const type = typeAt(node);
					freesItem(node);
					if (isText(listElement(unwrapped(type) || type))) {
						events.push(WRITES + itemsOf(node), `${WRITES}[]*`);
					}
				};

				/**
				 * @param {number} node an expression
				 * @returns {string | null} where the string it reads is stored, as `TextLoan` names it, `null` when it reads none
				 */
				const textPlaceOf = (node) => {
					if (site.type(node) !== NodeType.MemberExpression) return null;
					const object = site.field(0, Field.object, node);
					const type = typeAt(object);
					const holder = unwrapped(type) || type;
					if (site.flag(Flag.computed, node)) {
						return isText(listElement(holder)) ? itemsOf(object) : null;
					}
					const layout = layouts.get(holder);
					const field = site.name(site.field(0, Field.property, node));
					const stored = layout && layout.fields.get(field);
					return stored !== undefined &&
						isText(stored.type) &&
						!isStaticField(holder, field) &&
						!isRawField(holder, field)
						? field
						: null;
				};

				/**
				 * @param {number} node an identifier or `this`
				 * @returns {boolean} whether it is `this` or a borrowed parameter, which outlives the call
				 */
				const isLentHere = (node) => {
					if (site.type(node) === NodeType.ThisExpression) return true;
					if (site.type(node) !== NodeType.Identifier) return false;
					const named = site.name(node);
					if (!lookupLocal(named)) return false;
					const binding = lookup(named, node);
					return (
						scopes[0].get(named) === binding &&
						(binding.mode === "borrow" || binding.mode === "borrowMut") &&
						!assignsTo(fn, named)
					);
				};

				/**
				 * Reads a stored string into a local, counting one more reference only
				 * where what runs until the loan ends may let the stored one go.
				 * @param {number} text the local
				 * @param {number} keeper the local owning that reference, `0` for none
				 * @param {number} node what reads it
				 * @param {string} type the string's type
				 * @param {string} place where it is stored
				 * @returns {{ code: ExpressionRef[], loan: TextLoan }} what reads it, and the loan, until the function ends
				 */
				const borrowText = (text, keeper, node, type, place) => {
					const flag = `ironclad.loan.${textLoans.length}`;
					const code = [
						module.local.set(text, valueAs(node, type)),
						module.if(
							module.global.get(flag, binaryen.i32),
							module.block(null, [
								stringCall("stringRetain", [
									module.local.get(text, binaryen.i32)
								]),
								module.local.set(keeper, module.local.get(text, binaryen.i32))
							])
						)
					];
					const holder = site.field(0, Field.object, node);
					const holderType = typeAt(holder);
					/** @type {TextLoan} */
					const loan = {
						flag,
						places: [place],
						outlived:
							!isShared(unwrapped(holderType) || holderType) &&
							isLentHere(holder),
						rooted: isRooted(node),
						events,
						from: events.length,
						to: undefined,
						kept: false,
						captured: () => false
					};
					textLoans.push(loan);
					return { code, loan };
				};

				/**
				 * A call of one function returning a string: when that lends a stored one,
				 * the call takes a reference, unless its user reads it as a loan.
				 * @param {string} target the function
				 * @param {ExpressionRef} call the call
				 * @param {string} type what it returns
				 * @returns {Lowered} it, a string its user owns until `borrowResult` says otherwise
				 */
				const calledFor = (target, call, type) => {
					if (!isText(type)) {
						return { expression: call, type, fresh: isBoxed(type) };
					}
					lentCalls.set(target, (lentCalls.get(target) || 0) + 1);
					const text = addLocal(binaryen.i32);
					/** @type {TextLoan} */
					const loan = {
						flag: `ironclad.loan.${textLoans.length}`,
						places: [],
						lender: target,
						outlived: false,
						rooted: false,
						events,
						from: events.length,
						to: undefined,
						kept: true,
						captured: () => false
					};
					textLoans.push(loan);
					return {
						expression: module.block(
							null,
							[
								module.local.set(text, call),
								module.if(
									module.global.get(loan.flag, binaryen.i32),
									stringCall("stringRetain", [
										module.local.get(text, binaryen.i32)
									])
								),
								module.local.get(text, binaryen.i32)
							],
							binaryen.i32
						),
						type,
						fresh: true,
						loan
					};
				};

				/**
				 * Reads what a call returns into a local, its keeper owning the reference
				 * the call gives, `0` when it lends the string and nothing lets that go.
				 * @param {number} text the local
				 * @param {number} keeper the local owning the reference
				 * @param {ExpressionRef} expression the call
				 * @param {TextLoan} loan its loan
				 * @returns {ExpressionRef[]} what reads it
				 */
				const borrowResult = (text, keeper, expression, loan) => {
					loan.kept = false;
					return [
						module.local.set(text, expression),
						module.local.set(
							keeper,
							module.if(
								module.global.get(`${loan.flag}.held`, binaryen.i32),
								module.local.get(text, binaryen.i32),
								module.i32.const(0)
							)
						)
					];
				};

				/**
				 * @param {Lowered} lowered a new string only read here
				 * @param {number} temporary the local owning it until the statement ends
				 * @returns {ExpressionRef} it
				 */
				const readOnce = ({ expression, loan }, temporary) => {
					if (loan === undefined) {
						return module.local.tee(temporary, expression, binaryen.i32);
					}
					openLoans.push(loan);
					const text = addLocal(binaryen.i32);
					return module.block(
						null,
						[
							...borrowResult(text, temporary, expression, loan),
							module.local.get(text, binaryen.i32)
						],
						binaryen.i32
					);
				};

				/**
				 * Where a `const` is used last: a use in a loop begun after it lasts to the
				 * loop's end, and one of a `for`'s own to the end of that.
				 * @param {string} bound the `const`
				 * @param {number} declared where its declaration ends
				 * @returns {number} the position
				 */
				const lastUseOf = (bound, declared) => {
					let last = declared;
					// Past its block another may have its name.
					let limit = site.end(fn);
					for (let inner = fn; inner !== 0;) {
						let holder = 0;
						for (const child of site.children(inner)) {
							if (site.start(child) <= declared && declared < site.end(child)) {
								holder = child;
							}
						}
						inner = holder;
						if (inner === 0) break;
						const type = site.type(inner);
						if (
							type === NodeType.BlockStatement ||
							type === NodeType.SwitchStatement ||
							type === NodeType.ForStatement ||
							type === NodeType.ForOfStatement ||
							type === NodeType.ForInStatement ||
							type === NodeType.ArrowFunctionExpression ||
							type === NodeType.FunctionExpression
						) {
							limit = site.end(inner);
						}
					}
					/**
					 * @param {number} node a node
					 * @param {number} loopEnd the end of the outermost loop it repeats in, `-1` outside one
					 */
					const visit = (node, loopEnd) => {
						for (const child of site.children(node)) {
							if (site.end(child) <= declared) continue;
							const type = site.type(child);
							const init =
								type === NodeType.ForStatement
									? site.field(0, Field.init, child)
									: 0;
							const repeats =
								type === NodeType.ForStatement ||
								type === NodeType.ForOfStatement ||
								type === NodeType.ForInStatement ||
								type === NodeType.WhileStatement ||
								type === NodeType.DoWhileStatement;
							const end =
								loopEnd === -1 &&
								repeats &&
								(site.start(child) > declared ||
									(init !== 0 && site.end(init) >= declared))
									? site.end(child)
									: loopEnd;
							// `x.name` and `{ name: … }` name a member, not the `const`.
							const names =
								(site.type(node) === NodeType.MemberExpression &&
									!site.flag(Flag.computed, node) &&
									child === site.field(0, Field.property, node)) ||
								(site.type(node) === NodeType.Property &&
									!site.flag(Flag.computed, node) &&
									site.start(site.field(0, Field.value, node)) !==
										site.start(child) &&
									child === site.field(0, Field.key, node));
							if (
								type === NodeType.Identifier &&
								site.start(child) < limit &&
								!names &&
								site.name(child) === bound
							) {
								last = Math.max(last, end, site.end(child));
							}
							visit(child, end);
						}
					};
					visit(fn, -1);
					return last;
				};

				/**
				 * Ends each loan to a `const` used no more, as Rust's borrows end.
				 * @param {number} end where the statement just lowered ends
				 */
				const endLoans = (end) => {
					for (const { loan, last } of boundLoans) {
						if (loan.to === undefined && end >= last) loan.to = events.length;
					}
					let count = 0;
					for (const held of heldStates) {
						if (end < held.last) heldStates[count++] = held;
						else if (held.loan.to === Infinity) held.loan.to = events.length;
					}
					heldStates.length = count;
				};

				/**
				 * Rests each borrow of module state or a cell no path from an `if`'s first
				 * side uses, `if (list === undefined) map.set(k, [x]); else list.push(x);`,
				 * as Rust's borrows live only where a use is reached.
				 * @param {number} consequent the first side
				 * @param {number} alternate the other, `0` for none
				 * @returns {() => void} what resumes them once the first is lowered
				 */
				const restStates = (consequent, alternate) => {
					let last = consequent;
					while (site.type(last) === NodeType.BlockStatement) {
						const count = site.fieldCount(Field.body, last);
						if (count === 0) break;
						last = site.field(count - 1, Field.body, last);
					}
					const leaves =
						tries.length === 0 &&
						finalizers.length === 0 &&
						(site.type(last) === NodeType.ReturnStatement ||
							site.type(last) === NodeType.ThrowStatement);
					/**
					 * @param {number} node a node
					 * @param {string} named a name
					 * @returns {boolean} whether it is in it
					 */
					const names = (node, named) =>
						(site.type(node) === NodeType.Identifier &&
							site.name(node) === named) ||
						[...site.children(node)].some((child) => names(child, named));
					const rested = heldStates.filter(
						(held) =>
							held.loan.to === Infinity &&
							(leaves ||
								held.last <= site.start(consequent) ||
								(alternate !== 0 &&
									held.last > site.start(alternate) &&
									held.last <= site.end(alternate))) &&
							!names(consequent, held.binding.name)
					);
					for (const { loan } of rested) loan.to = events.length;
					return () => {
						for (const held of rested) {
							if (held.last <= site.end(consequent)) continue;
							const { state, lender, at, mutable, items } = held.loan;
							openState(state, lender, at, mutable, -1, items);
							held.loan = /** @type {StateLoan} */ (openStates.pop());
						}
					};
				};

				/**
				 * Releases the new strings the statement just lowered only read.
				 */
				const flushTemps = () => {
					for (const loan of openLoans) loan.to = events.length;
					openLoans.length = 0;
					for (const temporary of pendingTemps) {
						current.code.push(
							stringCall("stringRelease", [
								module.local.get(temporary, binaryen.i32)
							]),
							module.local.set(temporary, module.i32.const(0))
						);
					}
					pendingTemps.length = 0;
					for (const [temporary, type] of pendingOwned) {
						if (isCounted(type)) {
							current.code.push(...releaseFunction(temporary));
							continue;
						}
						if (isBoxed(type)) {
							current.code.push(
								releaseBoxed(temporary, type),
								module.local.set(temporary, module.f64.const(0))
							);
							continue;
						}
						current.code.push(
							releaseValue(type, module.local.get(temporary, binaryen.i32)),
							module.local.set(temporary, module.i32.const(0))
						);
					}
					pendingOwned.length = 0;
				};

				/**
				 * @param {number} node a condition
				 * @returns {ExpressionRef} it, computed before the new strings it read are released
				 */
				const conditionOf = (node) => {
					const value = truthOf(node);
					if (pendingTemps.length === 0 && pendingOwned.length === 0) {
						return value;
					}
					const condition = addLocal(binaryen.i32);
					current.code.push(module.local.set(condition, value));
					flushTemps();
					return module.local.get(condition, binaryen.i32);
				};

				/**
				 * @param {number} node an expression
				 * @returns {boolean} whether it is `a || match[i]`, a string `undefined` where the group took no part
				 */
				const endsInGroup = (node) =>
					site.type(node) === NodeType.LogicalExpression &&
					site.textOf(Part.operator, node) === "||" &&
					typeAt(node) === "string" &&
					matchGroupOf(site.field(0, Field.right, node)) !== null;

				/**
				 * @param {number} node an expression
				 * @returns {Operand} it, as an operand
				 */
				const operandOf = (node) => ({
					type: isLiteral(node)
						? ""
						: endsInGroup(node)
							? "string | undefined"
							: typeAt(node),
					literal: isLiteral(node),
					value: isLiteral(node) ? literalValue(node) : undefined,
					emit: (as) => valueAs(node, as),
					node
				});

				/**
				 * `(a / 10) | 0` of an `i32` and a literal above zero, which one integer
				 * division gives.
				 * @param {number} left the left operand of a binary expression
				 * @param {number} right the right one
				 * @param {number} node the expression
				 * @returns {Lowered | null} its code, `null` for any other expression
				 */
				const lowerQuotient = (left, right, node) => {
					if (
						site.textOf(Part.operator, node) !== "|" ||
						!isLiteral(right) ||
						literalValue(right) !== 0
					) {
						return null;
					}
					let division = left;
					while (site.type(division) === NodeType.ParenthesizedExpression) {
						division = site.field(0, Field.expression, division);
					}
					if (
						site.type(division) !== NodeType.BinaryExpression ||
						site.textOf(Part.operator, division) !== "/"
					) {
						return null;
					}
					const divisor = site.field(0, Field.right, division);
					const value = isLiteral(divisor) ? literalValue(divisor) : 0;
					const dividend = site.field(0, Field.left, division);
					if (
						typeof value !== "number" ||
						value !== (value | 0) ||
						value < 1 ||
						typeAt(dividend) !== "i32" ||
						isLiteral(dividend)
					) {
						return null;
					}
					return {
						expression: module.i32.div_s(
							valueAs(dividend, "i32"),
							module.i32.const(value)
						),
						type: "i32"
					};
				};

				/**
				 * @param {string} type an operand's type
				 * @returns {string} it, or `f64` where it is a number or word held in a
				 * double, `number | "latest"`, as arithmetic reads it
				 */
				const numericOf = (type) => {
					const base = optionalBase(type) || type;
					return type !== "f64" && floatLiteralOf(base) !== null ? "f64" : type;
				};

				/**
				 * @param {Operand} operand an operand of a bitwise operator
				 * @param {number} node where it is written
				 * @returns {ExpressionRef} its code, converted as JavaScript's ToInt32 does
				 */
				const toInt32 = (operand, node) => {
					// A literal is converted here, as JavaScript would: `constant` applies `| 0`.
					if (operand.literal) {
						return isCareful && operand.value !== undefined
							? constant("i32", operand.value)
							: operand.emit("i32");
					}
					if (isCareful && operand.node !== undefined) {
						const wide = wideOf(operand.node);
						if (wide !== null) return callToInt32(wide);
					}
					if (SMALL_INTEGER_BITS.has(operand.type) || operand.type === "bool") {
						return operand.emit(operand.type);
					}
					if (operand.type === "f64" || operand.type === "f32") {
						return callToInt32(operand.emit("f64"));
					}
					// An integer a test found there is its value, as arithmetic reads it.
					const present = optionalBase(operand.type);
					if (present !== null && SMALL_INTEGER_BITS.has(present)) {
						return operand.emit(present);
					}
					throw new Refusal(
						`a bitwise operator on \`${operand.type}\` is not supported yet`,
						site.start(node)
					);
				};

				/**
				 * @param {ExpressionRef} value an `f64`
				 * @returns {ExpressionRef} JavaScript's ToInt32 of it
				 */
				const callToInt32 = (value) => {
					usesToInt32 = true;
					return module.call(TO_INT32, [value], binaryen.i32);
				};

				/**
				 * A number literal meets the other operand as its type where it fits
				 * there, as the checker reads it.
				 * @param {Operand} literal the literal
				 * @param {string} type the other operand's type
				 * @returns {string} the type both are computed in
				 */
				const literalMeets = (literal, type) => {
					const bits = SMALL_INTEGER_BITS.get(type);
					const { value } = literal;
					if (bits === undefined || typeof value !== "number") return type;
					const [low, high] = integerRange(type);
					if (Number.isInteger(value) && value >= low && value <= high) {
						return type;
					}
					// One past the integer's range meets it as an `i32` where both fit, else as a double.
					return Number.isInteger(value) &&
						bits < 32 &&
						value >= -(2 ** 31) &&
						value < 2 ** 31
						? "i32"
						: "f64";
				};

				/**
				 * @param {Operand} written one operand
				 * @param {Operand} other the other
				 * @param {number} node the expression
				 * @returns {string} the type both are computed in
				 */
				const operationType = (written, other, node) => {
					// A `T | undefined` takes part as its `T`, as the checker reads it.
					// A `NonZeroI32` is computed as the `i32` it is.
					const computed = (/** @type {string | null} */ type) =>
						unwrapped(type) === "NonZeroI32"
							? "i32"
							: /** @type {string} */ (unwrapped(type));
					const left = { ...written, type: computed(written.type) };
					const right = { ...other, type: computed(other.type) };
					if (left.literal && right.literal) {
						const type = typeAt(node);
						return type === "bool" ? "f64" : type;
					}
					if (left.literal) return literalMeets(left, right.type);
					if (right.literal) return literalMeets(right, left.type);
					if (left.type === right.type) return left.type;
					// Two instances that may be one: their addresses, whatever each is typed as.
					if (
						programClasses.has(left.type) &&
						programClasses.has(right.type) &&
						familyOf(left.type).some((member) =>
							familyOf(right.type).includes(member)
						)
					) {
						return UNION_CLASSES.has(right.type) ? right.type : left.type;
					}
					const leftBits = SMALL_INTEGER_BITS.get(left.type);
					const rightBits = SMALL_INTEGER_BITS.get(right.type);
					if (leftBits !== undefined && rightBits !== undefined) {
						return leftBits >= rightBits ? left.type : right.type;
					}
					// An integer and a float meet as JavaScript's numbers do, as doubles.
					if (
						(leftBits !== undefined ||
							left.type === "f32" ||
							left.type === "f64") &&
						(rightBits !== undefined ||
							right.type === "f32" ||
							right.type === "f64")
					) {
						return "f64";
					}
					throw new Refusal(
						`\`${left.type}\` and \`${right.type}\` in one expression`,
						site.start(node)
					);
				};

				/**
				 * @param {string} operator a binary operator
				 * @param {Operand} given its left operand
				 * @param {Operand} other its right operand
				 * @param {number} node where it is written
				 * @param {boolean=} append whether `+` of strings gives up the left's reference, as `+=` does
				 * @returns {Lowered} its code and type
				 */
				const lowerBinary = (operator, given, other, node, append) => {
					// `number | "latest"` in arithmetic or an order is its number.
					const numeric = operator !== "===" && operator !== "!==";
					const left = numeric
						? { ...given, type: numericOf(given.type) }
						: given;
					const right = numeric
						? { ...other, type: numericOf(other.type) }
						: other;
					if (operator === ">>>") {
						return {
							expression: module.i32.shr_u(
								toInt32(left, node),
								toInt32(right, node)
							),
							type: "u32"
						};
					}
					const type = operationType(left, right, node);
					if (type === "string") {
						if (operator === "+") {
							return {
								expression: stringCall(
									append === true ? "stringAppend" : "stringConcat",
									[left.emit(type), right.emit(type)]
								),
								type,
								fresh: true
							};
						}
						if (operator === "===" || operator === "!==") {
							/** @type {ExpressionRef} */
							let equal;
							// A string that may be `undefined` equals another only both absent or both alike.
							if (
								optionalBase(given.type) === "string" ||
								optionalBase(other.type) === "string"
							) {
								const a = left.emit(given.literal ? type : given.type);
								const b = right.emit(other.literal ? type : other.type);
								/** @type {ExpressionRef[]} */
								const code = [];
								// A literal is read in place, its text still known.
								const [first, second] = [a, b].map((side) => {
									const text = literalOf(side);
									if (text !== undefined) {
										return () => module.i32.const(literalAddress(text));
									}
									const local = addLocal(binaryen.i32);
									code.push(module.local.set(local, side));
									return () => module.local.get(local, binaryen.i32);
								});
								equal = module.block(
									null,
									[
										...code,
										module.if(
											module.i32.or(
												module.i32.eqz(first()),
												module.i32.eqz(second())
											),
											module.i32.eq(first(), second()),
											equalTexts(first(), second())
										)
									],
									binaryen.i32
								);
							} else {
								equal = equalTexts(left.emit(type), right.emit(type));
							}
							return {
								expression: operator === "===" ? equal : module.i32.eqz(equal),
								type: "bool"
							};
						}
						/** @type {Record<string, (a: ExpressionRef, b: ExpressionRef) => ExpressionRef>} */
						const orders = {
							"<": module.i32.lt_s,
							"<=": module.i32.le_s,
							">": module.i32.gt_s,
							">=": module.i32.ge_s
						};
						if (orders[operator] === undefined) {
							throw new Refusal(
								`\`${operator}\` on strings is not supported yet`,
								site.start(node)
							);
						}
						return {
							expression: orders[operator](
								stringCall("stringCompare", [
									left.emit(type),
									right.emit(type)
								]),
								module.i32.const(0)
							),
							type: "bool"
						};
					}
					const big = type === "i64" || type === "u64";
					const unsigned = UNSIGNED.has(type);
					const float = type === "f32" || type === "f64";
					if (BITWISE.has(operator) && !big) {
						const a = toInt32(left, node);
						const b = toInt32(right, node);
						/** @type {Record<string, (a: ExpressionRef, b: ExpressionRef) => ExpressionRef>} */
						const ops = {
							"|": module.i32.or,
							"&": module.i32.and,
							"^": module.i32.xor,
							"<<": module.i32.shl,
							">>": module.i32.shr_s
						};
						// `x |= y` is typed as `x`; what `|` gives is a signed 32-bit integer.
						const result =
							site.type(node) === NodeType.AssignmentExpression
								? "i32"
								: typeAt(node);
						return { expression: ops[operator](a, b), type: result };
					}
					// JavaScript computes `f32` in double and divides integers to a fraction.
					const computeIn =
						type === "f32" || (operator === "/" && SMALL_INTEGER_BITS.has(type))
							? "f64"
							: type;
					const a = left.emit(type);
					const b = right.emit(type);
					const x = convert(a, type, computeIn, node);
					const y = convert(b, type, computeIn, node);
					const ops =
						computeIn === "f64"
							? module.f64
							: computeIn === "f32"
								? module.f32
								: big
									? module.i64
									: module.i32;
					if (COMPARISONS.has(operator)) {
						/** @type {ExpressionRef} */
						let expression;
						if (float) {
							const f = computeIn === "f32" ? module.f32 : module.f64;
							/** @type {Record<string, (a: ExpressionRef, b: ExpressionRef) => ExpressionRef>} */
							const floatComparisons = {
								"<": f.lt,
								">": f.gt,
								"<=": f.le,
								">=": f.ge,
								"===": f.eq,
								"!==": f.ne
							};
							expression = floatComparisons[operator](x, y);
						} else {
							const i = big ? module.i64 : module.i32;
							/** @type {Record<string, (a: ExpressionRef, b: ExpressionRef) => ExpressionRef>} */
							const integerComparisons = {
								"<": unsigned ? i.lt_u : i.lt_s,
								">": unsigned ? i.gt_u : i.gt_s,
								"<=": unsigned ? i.le_u : i.le_s,
								">=": unsigned ? i.ge_u : i.ge_s,
								"===": i.eq,
								"!==": i.ne
							};
							expression = integerComparisons[operator](x, y);
						}
						return { expression, type: "bool" };
					}
					if (computeIn === "f64") {
						/** @type {Record<string, (a: ExpressionRef, b: ExpressionRef) => ExpressionRef>} */
						const floatOps = {
							"+": module.f64.add,
							"-": module.f64.sub,
							"*": module.f64.mul,
							"/": module.f64.div
						};
						// A remainder and a power of doubles, exact as the host's.
						if (operator === "%" || operator === "**") {
							return {
								expression: module.call(
									hostMathFunction(operator === "%" ? "remainder" : "pow", 2),
									[x, y],
									binaryen.f64
								),
								type: "f64"
							};
						}
						if (floatOps[operator] === undefined) {
							throw new Refusal(
								`\`${operator}\` on \`${type}\` is not supported yet`,
								site.start(node)
							);
						}
						return { expression: floatOps[operator](x, y), type: "f64" };
					}
					const integer = big ? module.i64 : module.i32;
					/** @type {Record<string, (a: ExpressionRef, b: ExpressionRef) => ExpressionRef>} */
					const integerOps = {
						"+": integer.add,
						"-": integer.sub,
						"*": integer.mul,
						"/": unsigned ? integer.div_u : integer.div_s,
						"%": unsigned ? integer.rem_u : integer.rem_s,
						"|": integer.or,
						"&": integer.and,
						"^": integer.xor,
						"<<": integer.shl,
						">>": integer.shr_s
					};
					if (integerOps[operator] === undefined || ops !== integer) {
						throw new Refusal(
							`\`${operator}\` on \`${type}\` is not supported yet`,
							site.start(node)
						);
					}
					if (isCareful && !big && "+-*%".includes(operator)) {
						return { expression: carefulInteger(operator, x, y, type), type };
					}
					return { expression: integerOps[operator](x, y), type };
				};

				/**
				 * @param {number} node a unary expression
				 * @param {string=} hint the type a literal is written as
				 * @returns {Lowered} its code and type
				 */
				const lowerUnary = (node, hint) => {
					const argument = site.field(0, Field.argument, node);
					switch (site.textOf(Part.operator, node)) {
						case "!":
							return {
								expression: module.i32.eqz(truthOf(argument)),
								type: "bool"
							};
						case "-": {
							if (isLiteral(argument)) {
								const value = site.value(argument);
								const type = hint || typeAt(node);
								return {
									expression: literalConstant(
										type,
										typeof value === "bigint" ? -value : -Number(value)
									),
									type
								};
							}
							const type = typeAt(argument);
							const value = valueAs(argument, type);
							if (type === "f64") {
								return { expression: module.f64.neg(value), type };
							}
							if (type === "f32") {
								return { expression: module.f32.neg(value), type };
							}
							const integer =
								type === "i64" || type === "u64" ? module.i64 : module.i32;
							if (isCareful && integer === module.i32) {
								if (UNSIGNED.has(type)) throw notSupported(node);
								// `-0` is what `0 * -1` gives.
								return {
									expression: carefulInteger(
										"*",
										value,
										module.i32.const(-1),
										type
									),
									type
								};
							}
							return {
								expression: integer.sub(constant(type, 0), value),
								type
							};
						}
						case "~":
							return {
								expression: module.i32.xor(
									toInt32(operandOf(argument), node),
									module.i32.const(-1)
								),
								type: "i32"
							};
						case "+":
							return { expression: valueAs(argument, "f64"), type: "f64" };
						default:
							throw notSupported(node);
					}
				};

				/**
				 * @param {number} node `instance.property`
				 * @param {"get" | "set"} kind which accessor
				 * @returns {{ type: string, method: string } | null} the instance's class and its accessor, when the property is no field
				 */
				const accessorOf = (node, kind) => {
					if (site.flag(Flag.computed, node)) return null;
					const written = facts.types.get(
						rangeKey(site, site.field(0, Field.object, node))
					);
					if (written === undefined || written === null) return null;
					const base = optionalBase(written);
					const type = base === null ? written : base;
					const layout = layouts.get(type);
					const name = site.name(site.field(0, Field.property, node));
					if (layout === undefined || layout.fields.has(name)) return null;
					const method = methodOf(type, `${kind}:${name}`);
					return method === null ? null : { type, method: `${kind}:${name}` };
				};

				/**
				 * @param {number} node `instance.property`
				 * @param {{ type: string, method: string }} accessor its class and accessor
				 * @param {ExpressionRef[]} values what the accessor takes after `this`
				 * @returns {Lowered} the call
				 */
				const callAccessor = (node, accessor, values) => {
					const method = /** @type {Signature} */ (
						programMethods.get(
							/** @type {string} */ (methodOf(accessor.type, accessor.method))
						)
					);
					const returnType = /** @type {string} */ (method.returns);
					return {
						expression: module.call(
							methodTarget(accessor.type, accessor.method, site.start(node)),
							[
								lendValue(
									site.field(0, Field.object, node),
									accessor.type,
									method.mutatesThis ? "borrowMut" : "borrow",
									[]
								),
								...values
							],
							wasmType(returnType, binaryen)
						),
						type: returnType,
						fresh: isText(returnType) || isBoxed(returnType)
					};
				};

				/**
				 * `instance.property op= value` through its setter, the old value read once by its getter.
				 * @param {number} target `instance.property`
				 * @param {{ type: string, method: string }} setter its class and setter
				 * @param {(old: Operand) => { expression: ExpressionRef, type: string }} compute the new value, from the old
				 * @param {boolean=} returnsOld whether the expression's value is the old one, as `x++` gives
				 * @returns {Lowered} its code, the new value or the old
				 */
				const lowerAccessorWrite = (target, setter, compute, returnsOld) => {
					const written = /** @type {Signature} */ (
						programMethods.get(
							/** @type {string} */ (methodOf(setter.type, setter.method))
						)
					);
					const type = /** @type {string} */ (written.parameters[0]);
					const wasm = wasmType(type, binaryen);
					const old = addLocal(wasm);
					let readsOld = returnsOld === true;
					const result = compute({
						type,
						literal: false,
						emit: (/** @type {string} */ as) => {
							readsOld = true;
							return convert(module.local.get(old, wasm), type, as, target);
						}
					});
					/** @type {ExpressionRef[]} */
					const code = [];
					if (readsOld) {
						const getter = accessorOf(target, "get");
						if (getter === null) {
							throw new Refusal(
								"a property with a setter and no getter is only assigned",
								site.start(target)
							);
						}
						code.push(
							module.local.set(old, callAccessor(target, getter, []).expression)
						);
					}
					const next = addLocal(wasm);
					code.push(
						module.local.set(
							next,
							convert(result.expression, result.type, type, target)
						),
						callAccessor(target, setter, [module.local.get(next, wasm)])
							.expression,
						module.local.get(returnsOld === true ? old : next, wasm)
					);
					return { expression: module.block(null, code, wasm), type };
				};

				/**
				 * @param {number} node `array[index]` or `instance.field`
				 * @param {boolean=} writes whether it is written, where an array's length appends
				 * @returns {{ address: ExpressionRef, element: string }} where the value is, and its type
				 */
				const placeOf = (node, writes = false) => {
					const object = site.field(0, Field.object, node);
					const written = typeAt(object);
					const read = facts.types.get(rangeKey(site, node)) || null;
					if (
						!writes &&
						!site.flag(Flag.computed, node) &&
						read !== null &&
						mayBorrow(read)
					) {
						const field = site.name(site.field(0, Field.property, node));
						// What a weak one gives is held until the statement ends.
						for (const cell of isWeakField(written, field)
							? []
							: cellsOf(written, field)) {
							openCell(cell, site.start(node));
						}
					}
					const base = optionalBase(written);
					const type = base === null ? written : base;
					/**
					 * @returns {ExpressionRef} the array or instance; a `T | undefined` that is `undefined` stops the program, as `unwrap` does
					 */
					const holder = () => {
						if (base === null) return valueAs(object, type);
						const pointer = addLocal(binaryen.i32);
						return module.block(
							null,
							[
								module.local.set(pointer, valueAs(object, written)),
								module.if(
									module.i32.eqz(module.local.get(pointer, binaryen.i32)),
									module.unreachable()
								),
								module.local.get(pointer, binaryen.i32)
							],
							binaryen.i32
						);
					};
					const listed = listElement(type);
					if (listed !== null && site.flag(Flag.computed, node)) {
						usesLists = true;
						// A write past the length of items that may be absent fills the gap
						// with absent ones, as JavaScript's holes read `undefined`.
						if (writes && optionalBase(listed) !== null) {
							const array = addLocal(binaryen.i32);
							const index = addLocal(binaryen.i32);
							const get = (/** @type {number} */ local) =>
								module.local.get(local, binaryen.i32);
							const label = `#holes${site.start(node)}`;
							return {
								address: module.block(
									null,
									[
										module.local.set(array, holder()),
										module.local.set(
											index,
											valueAs(site.field(0, Field.property, node), "i32")
										),
										module.loop(
											label,
											module.if(
												module.i32.lt_s(
													module.call(
														`${ARRAYS_PREFIX}arrayLength`,
														[get(array)],
														binaryen.i32
													),
													get(index)
												),
												module.block(null, [
													storeAt(
														listed,
														module.call(
															`${ARRAYS_PREFIX}arrayPush`,
															[get(array), module.i32.const(slotOf(listed))],
															binaryen.i32
														),
														absentValue(listed)
													),
													module.br(label)
												])
											)
										),
										module.call(
											`${ARRAYS_PREFIX}arraySlotForWrite`,
											[
												get(array),
												get(index),
												module.i32.const(slotOf(listed))
											],
											binaryen.i32
										)
									],
									binaryen.i32
								),
								element: listed
							};
						}
						return {
							// A write at the length appends, as JavaScript's does.
							address: module.call(
								`${ARRAYS_PREFIX}${writes ? "arraySlotForWrite" : "arraySlot"}`,
								[
									holder(),
									valueAs(site.field(0, Field.property, node), "i32"),
									module.i32.const(slotOf(listed))
								],
								binaryen.i32
							),
							element: listed
						};
					}
					const layout = layouts.get(type);
					const property = site.field(0, Field.property, node);
					const union = UNION_CLASSES.get(type);
					if (union !== undefined) {
						return placeInUnion(node, holder(), union);
					}
					// A tuple's item, `pair[0]`, is its field `0`.
					const indexed =
						site.flag(Flag.computed, node) &&
						site.type(property) === NodeType.Literal;
					if (
						layout !== undefined &&
						(indexed || !site.flag(Flag.computed, node))
					) {
						const field = layout.fields.get(
							indexed ? String(site.value(property)) : site.name(property)
						);
						if (field === undefined || field.type === null) {
							throw notSupported(node);
						}
						return {
							address: module.i32.add(holder(), module.i32.const(field.offset)),
							element: field.type
						};
					}
					const element = ARRAY_ELEMENTS.get(type);
					if (element === undefined || !site.flag(Flag.computed, node)) {
						throw notSupported(node);
					}
					usesArrayHelpers = true;
					return {
						address: module.call(
							ELEMENT,
							[
								holder(),
								valueAs(site.field(0, Field.property, node), "i32"),
								module.i32.const(shiftOf(type))
							],
							binaryen.i32
						),
						element
					};
				};

				/**
				 * A field each class of a union has, typed alike: where the class the
				 * instance is keeps it.
				 * @param {number} node `definition.name`
				 * @param {ExpressionRef} instance the instance
				 * @param {string[]} union the union's classes
				 * @returns {{ address: ExpressionRef, element: string }} where it is, and its type
				 */
				const placeInUnion = (node, instance, union) => {
					const name = site.name(site.field(0, Field.property, node));
					const held = addLocal(binaryen.i32);
					const get = () => module.local.get(held, binaryen.i32);
					const fields = union.map((member) => {
						const layout = layouts.get(member);
						const field =
							layout === undefined ? undefined : layout.fields.get(name);
						if (field === undefined || field.type === null) {
							throw notSupported(node);
						}
						return { ...field, member };
					});
					const [{ type }] = fields;
					return {
						address: module.block(
							null,
							[
								module.local.set(held, instance),
								module.i32.add(
									get(),
									fields.reduceRight(
										(others, { member, offset }, i) =>
											i === fields.length - 1
												? module.i32.const(offset)
												: module.if(
														isOneOf(get, member),
														module.i32.const(offset),
														others
													),
										module.i32.const(0)
									)
								)
							],
							binaryen.i32
						),
						element: /** @type {string} */ (type)
					};
				};

				/**
				 * A value as wide as its type: an 8- or 16-bit integer, as a typed array keeps it, sign- or zero-extended.
				 * @param {string} type the value's type
				 * @param {ExpressionRef} address where it is
				 * @returns {ExpressionRef} the value
				 */
				const loadAt = (type, address) => {
					if (type === "u8") return module.i32.load8_u(0, 1, address);
					if (type === "i8") return module.i32.load8_s(0, 1, address);
					if (type === "u16") return module.i32.load16_u(0, 2, address);
					if (type === "i16") return module.i32.load16_s(0, 2, address);
					const wasm = wasmType(type, binaryen);
					if (wasm === binaryen.i64) return module.i64.load(0, 8, address);
					if (wasm === binaryen.f64) return module.f64.load(0, 8, address);
					if (wasm === binaryen.f32) return module.f32.load(0, 4, address);
					return module.i32.load(0, 4, address);
				};

				/**
				 * @param {string} type the value's type
				 * @param {ExpressionRef} address where it goes
				 * @param {ExpressionRef} value what to write
				 * @returns {ExpressionRef} the write
				 */
				const storeAt = (type, address, value) => {
					if (type === "u8" || type === "i8") {
						return module.i32.store8(0, 1, address, value);
					}
					if (type === "u16" || type === "i16") {
						return module.i32.store16(0, 2, address, value);
					}
					const wasm = wasmType(type, binaryen);
					if (wasm === binaryen.i64) {
						return module.i64.store(0, 8, address, value);
					}
					if (wasm === binaryen.f64) {
						return module.f64.store(0, 8, address, value);
					}
					if (wasm === binaryen.f32) {
						return module.f32.store(0, 4, address, value);
					}
					return module.i32.store(0, 4, address, value);
				};

				/**
				 * Reads a match: `null` stops the program, as JavaScript throws; one a
				 * call just made is freed after the read.
				 * @param {number} node the read
				 * @param {number} object the match
				 * @param {string} holder its type, `RegExpExecArray` or `… | null`
				 * @param {(match: ExpressionRef) => Lowered} read what is read from it
				 * @returns {Lowered} the read's code
				 */
				const lowerMatchRead = (node, object, holder, read) => {
					usesMatches = true;
					const match = addLocal(binaryen.i32);
					const value = addLocal(binaryen.i32);
					const get = () => module.local.get(match, binaryen.i32);
					const made = site.type(object) === NodeType.CallExpression;
					const result = read(get());
					return {
						...result,
						expression: module.block(
							null,
							[
								module.local.set(
									match,
									made ? lowerCall(object).expression : valueAs(object, holder)
								),
								module.if(module.i32.eqz(get()), module.unreachable()),
								module.local.set(value, result.expression),
								made
									? module.call(
											`${MATCHES_PREFIX}matchFree`,
											[get()],
											binaryen.none
										)
									: module.nop(),
								module.local.get(value, binaryen.i32)
							],
							binaryen.i32
						)
					};
				};

				/**
				 * @param {number} node `array[index]` or `array.length`
				 * @returns {Lowered} its code and type
				 */
				const lowerMember = (node) => {
					refuseLeftOut(node);
					const listType = site.flag(Flag.computed, node)
						? facts.types.get(rangeKey(site, site.field(0, Field.object, node)))
						: undefined;
					const item =
						listType === undefined || listType === null
							? null
							: listElement(listType);
					// An item that may be absent reads past the end as absent, as a hole reads `undefined`.
					if (
						testedItems.has(node) ||
						(item !== null && optionalBase(item) !== null)
					) {
						const element = /** @type {string} */ (
							listElement(typeAt(site.field(0, Field.object, node)))
						);
						usesLists = true;
						const array = addLocal(binaryen.i32);
						const index = addLocal(binaryen.i32);
						const get = (/** @type {number} */ local) =>
							module.local.get(local, binaryen.i32);
						return {
							expression: module.block(
								null,
								[
									module.local.set(
										array,
										valueAs(
											site.field(0, Field.object, node),
											typeAt(site.field(0, Field.object, node))
										)
									),
									module.local.set(
										index,
										valueAs(site.field(0, Field.property, node), "i32")
									),
									module.if(
										module.i32.lt_u(
											get(index),
											module.call(
												`${ARRAYS_PREFIX}arrayLength`,
												[get(array)],
												binaryen.i32
											)
										),
										loadAt(
											element,
											module.call(
												`${ARRAYS_PREFIX}arraySlot`,
												[
													get(array),
													get(index),
													module.i32.const(slotOf(element))
												],
												binaryen.i32
											)
										),
										optionalBase(element) === null
											? constant(element, 0)
											: absentValue(element)
									)
								],
								wasmType(element, binaryen)
							),
							type: element
						};
					}
					if (isStackTraceLimit(site, node)) {
						return {
							expression: module.global.get(stackTraceLimit(), binaryen.f64),
							type: "f64"
						};
					}
					const owner = site.field(0, Field.object, node);
					const constants =
						site.type(owner) === NodeType.Identifier &&
						!lookupLocal(site.name(owner)) &&
						!site.flag(Flag.computed, node)
							? GLOBAL_CONSTANTS.get(site.name(owner))
							: undefined;
					if (constants !== undefined) {
						const value = constants.get(
							site.name(site.field(0, Field.property, node))
						);
						if (value !== undefined) {
							return { expression: module.f64.const(value), type: "f64" };
						}
					}
					// `NodeType[name]`: each member's name compared in turn, `undefined`
					// where none is it, as a Rust `match` on the name.
					const key = site.field(0, Field.property, node);
					const enumName = site.flag(Flag.computed, node)
						? enumNamed(owner)
						: null;
					if (enumName !== null && typeAt(key) === "string") {
						const type = typeAt(node);
						const base = /** @type {string} */ (optionalBase(type));
						const name = addLocal(binaryen.i32);
						let result = absentValue(type);
						const members = [...globalValues].filter(([member]) =>
							member.startsWith(`${enumName}.`)
						);
						for (const [member, value] of members.reverse()) {
							result = module.if(
								equalTexts(
									module.local.get(name, binaryen.i32),
									module.i32.const(
										literalAddress(member.slice(enumName.length + 1))
									)
								),
								convert(constant(base, value), base, type, node),
								result
							);
						}
						return {
							expression: module.block(
								null,
								[module.local.set(name, valueAs(key, "string")), result],
								wasmType(type, binaryen)
							),
							type
						};
					}
					// `text[i]`: its character, `undefined` past either end.
					if (site.flag(Flag.computed, node) && typeAt(owner) === "string") {
						const text = addLocal(binaryen.i32);
						const at = addLocal(binaryen.i32);
						const get = (/** @type {number} */ local) =>
							module.local.get(local, binaryen.i32);
						return {
							expression: module.block(
								null,
								[
									module.local.set(text, valueAs(owner, "string")),
									module.local.set(
										at,
										valueAs(site.field(0, Field.property, node), "i32")
									),
									module.if(
										module.i32.ge_u(
											get(at),
											stringCall("stringLength", [get(text)])
										),
										module.i32.const(0),
										stringCall("stringCharAt", [get(text), get(at)])
									)
								],
								binaryen.i32
							),
							type: "string | undefined",
							fresh: true
						};
					}
					const getter = accessorOf(node, "get");
					if (getter !== null) return callAccessor(node, getter, []);
					const object = site.field(0, Field.object, node);
					const property = site.field(0, Field.property, node);
					const holder = facts.types.get(rangeKey(site, object));
					if (
						holder !== undefined &&
						holder !== null &&
						facts.hosts.has(holder) &&
						!site.flag(Flag.computed, node)
					) {
						const property = site.name(site.field(0, Field.property, node));
						const read =
							/** @type {Map<string, import("./typecheck").HostMember>} */ (
								facts.hosts.get(holder)
							).get(property);
						if (read === undefined) throw notSupported(node);
						// A function or an array: the array lent when it is one, else the function.
						const either =
							read.type === null
								? null
								: arrayOrFunctionOf(unwrapped(read.type) || read.type);
						if (either !== null) {
							const handle = addLocal(binaryen.i32);
							const pointer = addLocal(binaryen.i32);
							const get = (/** @type {number} */ local) =>
								module.local.get(local, binaryen.i32);
							return {
								expression: module.block(
									null,
									[
										module.local.set(handle, valueAs(object, holder)),
										module.local.set(
											pointer,
											module.call(
												hostImport("get", holder, property).name,
												[get(handle)],
												binaryen.i32
											)
										),
										module.if(
											get(pointer),
											module.i64.or(
												module.i64.const(ARRAY_VARIANT),
												module.i64.extend_u(get(pointer))
											),
											module.if(
												module.call(
													hostImport("has", holder, property).name,
													[get(handle)],
													binaryen.i32
												),
												module.i64.or(
													module.i64.shl(
														module.i64.extend_u(
															module.i32.const(
																tableIndexOf(hostTrampoline(holder, property))
															)
														),
														module.i64.const(BigInt(32))
													),
													module.i64.extend_u(get(handle))
												),
												module.i64.const(ABSENT_FUNCTION)
											)
										)
									],
									binaryen.i64
								),
								type: /** @type {string} */ (read.type)
							};
						}
						const kind = read.parameters === null ? "get" : "has";
						const { name } = hostImport(kind, holder, property);
						const type =
							kind === "has" ? "Function" : /** @type {string} */ (read.type);
						if (type === "string") usesStrings = true;
						return {
							expression: hostGet(name, valueAs(object, holder), type, kind),
							type,
							// A string the host gives is a new one, the caller's to release.
							fresh: isText(type)
						};
					}
					if (holder !== undefined && holder !== null) {
						const base = optionalBase(holder);
						if ((base === null ? holder : base) === MATCH) {
							return lowerMatchRead(node, object, holder, (match) => {
								if (site.flag(Flag.computed, node)) {
									return {
										expression: module.call(
											`${MATCHES_PREFIX}matchGroup`,
											[match, valueAs(property, "i32")],
											binaryen.i32
										),
										type: "string",
										fresh: true
									};
								}
								const name = site.name(property);
								if (name !== "index" && name !== "length") {
									throw notSupported(node);
								}
								return {
									expression: module.call(
										`${MATCHES_PREFIX}${name === "index" ? "matchIndex" : "matchLength"}`,
										[match],
										binaryen.i32
									),
									type: "i32"
								};
							});
						}
					}
					const scanned = regexpOf(object);
					if (
						scanned !== null &&
						hasLastIndex(scanned) &&
						!site.flag(Flag.computed, node) &&
						site.name(property) === "lastIndex"
					) {
						return {
							expression: module.global.get(
								`${prefix}${scanned}.lastIndex`,
								binaryen.i32
							),
							type: "i32"
						};
					}
					const member = enumMember(node);
					if (member !== null) {
						return {
							expression: module.global.get(
								globalName(member),
								wasmType(/** @type {string} */ (globals.get(member)), binaryen)
							),
							type: /** @type {string} */ (globals.get(member))
						};
					}
					const listed = optionalBase(typeAt(object));
					if (
						!site.flag(Flag.computed, node) &&
						site.name(property) === "length" &&
						listElement(listed === null ? typeAt(object) : listed) !== null
					) {
						usesLists = true;
						const list = addLocal(binaryen.i32);
						return {
							expression: module.block(
								null,
								[
									module.local.set(list, valueAs(object, typeAt(object))),
									// A `null` one stops the program, as JavaScript throws.
									listed === null
										? module.nop()
										: module.if(
												module.i32.eqz(module.local.get(list, binaryen.i32)),
												module.unreachable()
											),
									module.call(
										`${ARRAYS_PREFIX}arrayLength`,
										[module.local.get(list, binaryen.i32)],
										binaryen.i32
									)
								],
								binaryen.i32
							),
							type: "i32"
						};
					}
					if (
						!site.flag(Flag.computed, node) &&
						site.name(property) === "size" &&
						keyOf(typeAt(object)) !== null
					) {
						usesTables = true;
						return {
							expression: module.call(
								`${MAPS_PREFIX}mapSize`,
								[valueAs(object, typeAt(object))],
								binaryen.i32
							),
							type: "i32"
						};
					}
					if (
						!site.flag(Flag.computed, node) &&
						site.name(property) === "length" &&
						isText(typeAt(object))
					) {
						return {
							expression: stringCall("stringLength", [
								valueAs(object, "string")
							]),
							type: "i32"
						};
					}
					if (
						!site.flag(Flag.computed, node) &&
						site.name(property) === "length" &&
						ARRAY_ELEMENTS.has(typeAt(object))
					) {
						return {
							expression: module.i32.load(
								0,
								4,
								valueAs(object, typeAt(object))
							),
							type: "i32"
						};
					}
					const { address, element } = placeOf(node);
					return {
						expression: loadAt(element, address),
						type: element
					};
				};

				/**
				 * Lowers a write to an element, `array[index] op= value` or `++`/`--`.
				 * @param {number} target `array[index]`
				 * @param {(old: Operand) => { expression: ExpressionRef, type: string }} compute the new value, from the old
				 * @param {boolean} returnsOld whether the expression's value is the old one, as `x++` gives
				 * @returns {Lowered} its code and type
				 */
				const lowerElementWrite = (target, compute, returnsOld) => {
					checkWritable(target);
					const { address, element } = placeOf(target, true);
					const wasm = wasmType(element, binaryen);
					const where = addLocal(binaryen.i32);
					const old = addLocal(wasm);
					const next = addLocal(wasm);
					// `=` reads no old value: a load kept for nothing, as one may trap.
					let readsOld = returnsOld;
					const result = compute({
						type: element,
						literal: false,
						emit: (/** @type {string} */ as) => {
							readsOld = true;
							return convert(module.local.get(old, wasm), element, as, target);
						}
					});
					return {
						expression: module.block(
							null,
							[
								module.local.set(where, address),
								...(readsOld
									? [
											module.local.set(
												old,
												loadAt(element, module.local.get(where, binaryen.i32))
											)
										]
									: []),
								module.local.set(
									next,
									// A typed array wraps an integer to its element, as JavaScript's does.
									ARRAY_ELEMENTS.has(
										/** @type {string} */ (
											unwrapped(typeAt(site.field(0, Field.object, target)))
										)
									) &&
										SMALL_INTEGER_BITS.has(result.type) &&
										SMALL_INTEGER_BITS.has(element)
										? result.expression
										: convert(result.expression, result.type, element, target)
								),
								storeAt(
									element,
									module.local.get(where, binaryen.i32),
									module.local.get(next, wasm)
								),
								module.local.get(returnsOld ? old : next, wasm)
							],
							wasm
						),
						type: element
					};
				};

				/**
				 * @param {number} node what goes where a `Borrowed<T, "a">` is kept
				 * @returns {boolean} whether it outlives the call: a parameter naming a lifetime, a static, or nothing
				 */
				const isOutliving = (node) => {
					if (isUndefined(node)) return true;
					if (site.type(node) !== NodeType.Identifier) return false;
					const named = site.name(node);
					if (!lookupLocal(named)) {
						return statics.has(named) && !mutableStatics.has(named);
					}
					if (signature.outlives === undefined) return false;
					const scope = scopeOf(named);
					return signature.outlives.some(
						(lifetime, i) =>
							lifetime !== null &&
							scope === scopes[0] &&
							site.type(site.field(i, Field.params, fn)) ===
								NodeType.Identifier &&
							site.name(site.field(i, Field.params, fn)) === named
					);
				};

				/**
				 * Keeps what a constructor is lent in a field, Rust's `&'a T`: the
				 * instance's owner keeps it borrowed for as long as the instance is used.
				 * @param {number} target the field
				 * @param {number} right the value
				 * @param {string} type the field's type
				 * @returns {ExpressionRef} the pointer
				 */
				const keptBorrow = (target, right, type) => {
					const field = site.name(site.field(0, Field.property, target));
					if (
						name !== `${thisType}.constructor` ||
						site.type(site.field(0, Field.object, target)) !==
							NodeType.ThisExpression
					) {
						throw new Refusal(
							`\`${field}\` keeps a \`Borrowed<T, "a">\`, which only its constructor sets: make a new instance instead`,
							site.start(target)
						);
					}
					const node = liveOf(right);
					if (!isOutliving(node)) {
						borrowError(
							"E0621",
							`explicit lifetime required in the type of what \`${field}\` is given: a parameter typed \`${
								isMutableBorrowField(thisType, field)
									? "MutablyBorrowed"
									: "Borrowed"
							}<T, "a">\``,
							node
						);
						return module.i32.const(0);
					}
					const at = signature.parameters.findIndex(
						(_, i) =>
							site.type(node) === NodeType.Identifier &&
							site.type(site.field(i, Field.params, fn)) ===
								NodeType.Identifier &&
							site.name(site.field(i, Field.params, fn)) === site.name(node)
					);
					if (at !== -1 && signature.modes[at] === "borrowMut") {
						keptMutably.push(node);
					} else if (isMutableBorrowField(thisType, field)) {
						borrowError(
							"E0308",
							`mismatched types: \`${field}\` keeps a \`MutablyBorrowed<T, "a">\`, so it is given a parameter typed as one`,
							node
						);
					}
					return isUndefined(node) ? module.i32.const(0) : valueAs(node, type);
				};

				// Each `MutablyBorrowed<T, "a">` parameter kept, where it moves into a field.
				/** @type {number[]} */
				const keptMutably = [];
				/**
				 * Refuses each use of a `MutablyBorrowed<T, "a">` parameter once a field
				 * keeps it, as an `&mut T` moves.
				 */
				const checkKept = () => {
					/**
					 * @param {number} node a node
					 */
					const visit = (node) => {
						if (
							site.type(node) === NodeType.Identifier &&
							keptMutably.some(
								(kept) =>
									site.name(kept) === site.name(node) &&
									site.start(kept) < site.start(node)
							)
						) {
							borrowError(
								"E0382",
								`use of moved value: \`${site.name(node)}\``,
								node
							);
						}
						// `this.hooks` names a field, not the parameter.
						if (
							site.type(node) === NodeType.MemberExpression &&
							!site.flag(Flag.computed, node)
						) {
							visit(site.field(0, Field.object, node));
							return;
						}
						for (const child of site.children(node)) visit(child);
					};
					if (keptMutably.length > 0) visit(site.field(0, Field.body, fn));
				};

				// What each such `const` borrows, by where it is declared.
				/** @type {Map<number, Lending[]>} */
				const borrowedBy = new Map();
				// Each value this function returns that keeps a `Borrowed<T, "a">` of its parameters.
				/** @type {Set<number>} */
				const returnedBorrowers = new Set();
				/**
				 * @param {number} arg what is lent
				 * @returns {string | null} the place it is, `null` for a new value or a counted one read for the statement alone
				 */
				const lentPlaceOf = (arg) =>
					(site.type(arg) === NodeType.Identifier ||
						site.type(arg) === NodeType.MemberExpression ||
						site.type(arg) === NodeType.ThisExpression) &&
					!isWeakRead(arg)
						? placeName(arg)
						: null;
				/**
				 * @param {number} node an expression
				 * @returns {boolean} whether it is a name or `this`, or a field or an array's item either owns however deep, not one a map, a weak or a raw pointer leads to
				 */
				const isOwnPath = (node) => {
					if (site.type(node) !== NodeType.MemberExpression) {
						return (
							site.type(node) === NodeType.Identifier ||
							site.type(node) === NodeType.ThisExpression
						);
					}
					const object = site.field(0, Field.object, node);
					const holder = facts.types.get(rangeKey(site, object)) || null;
					if (holder === null) return false;
					if (site.flag(Flag.computed, node)) {
						return listElement(unwrapped(holder)) !== null && isOwnPath(object);
					}
					return (
						!isWeakRead(node) &&
						!isRawField(
							unwrapped(holder) || holder,
							site.name(site.field(0, Field.property, node))
						) &&
						isOwnPath(object)
					);
				};
				// Each `const` naming another's name or, by a pattern, its field: what it was taken from.
				/** @type {Map<number, { from: number, key: string }>} */
				const patternFields = new Map();
				/**
				 * What a borrow is of past the names of this function's own `const`s:
				 * `hooks.list` of `const { hooks } = box` is `box.hooks.list`.
				 * @param {string | null} place the place borrowed
				 * @returns {string | null} the same place, by the name it is first reached from
				 */
				const throughNames = (place) => {
					let reached = place;
					while (reached !== null) {
						const root = startOf(reached);
						const scope = scopeOf(root);
						const binding = scope === null ? undefined : scope.get(root);
						const captured =
							closure === null ? undefined : closure.captures.get(root);
						if (
							binding === undefined ||
							binding.owned ||
							(captured !== undefined &&
								originOf(captured) === originOf(binding))
						) {
							break;
						}
						const taken = patternFields.get(binding.start);
						const from =
							taken === undefined ? aliases.get(binding.start) : taken.from;
						if (from === undefined || !isOwnPath(from)) break;
						const lender = placeName(from);
						if (lender === null || startOf(lender) === root) break;
						reached = `${lender}${
							taken === undefined || taken.key === "" ? "" : `.${taken.key}`
						}${reached.slice(root.length)}`;
					}
					return reached;
				};
				// A callback's result borrows what a call of its value lends: each argument.
				const isElided = closure !== null && closure.lifted.isCallback;
				/**
				 * Refuses returning what borrows a place but where the function's own types
				 * name the lifetime of both, as Rust's `fn f<'a>(x: &'a T) -> Parser<'a>`.
				 * @param {Lending} lending what is borrowed
				 */
				const checkReturned = (lending) => {
					const { arg, isMutable } = lending;
					const place =
						site.type(arg) !== NodeType.MemberExpression || isOwnPath(arg)
							? throughNames(lending.place)
							: lending.place;
					if (isUndefined(arg)) return;
					const root = place === null ? "" : startOf(place);
					const isField =
						site.type(arg) === NodeType.MemberExpression || place !== root;
					if (
						root !== "" &&
						root !== "this" &&
						(!isField || (isOwnPath(arg) && !cellOf(arg).granted)) &&
						!lookupLocal(root) &&
						statics.has(root) &&
						!mutableStatics.has(root) &&
						!cellGlobals.has(root) &&
						!rawGlobals.has(root)
					) {
						return;
					}
					const scope = scopeOf(root);
					// Each `finally` still to run finds it borrowed by what is returned.
					if (place !== null && !isMutable && finalizers.length > 0) {
						returnedLoans.push({
							place,
							named: "",
							scope: scopes[0],
							from: scope,
							mutable: false,
							lentAt: () => true
						});
					}
					const binding = scope === null ? undefined : scope.get(root);
					const captured =
						closure === null ? undefined : closure.captures.get(root);
					// A closure's caller lends what it captures, as the closure itself borrows it.
					if (
						place !== null &&
						closure !== null &&
						(!isField || isOwnPath(arg)) &&
						(root === "this" ||
							(binding !== undefined &&
								captured !== undefined &&
								originOf(binding) === originOf(captured)))
					) {
						if (isMutable) {
							throw new Refusal(
								`captured variable cannot escape \`FnMut\` closure body: give the closure \`${root}\` as a \`MutablyBorrowed<T, "a">\` parameter`,
								site.start(arg)
							);
						}
						closure.lifted.lends.set(
							place,
							captured === undefined ? null : originOf(captured)
						);
						return;
					}
					const at = signature.parameters.findIndex((_, i) => {
						const parameter = site.field(i, Field.params, fn);
						return (
							binding !== undefined &&
							scope === scopes[0] &&
							site.type(parameter) === NodeType.Identifier &&
							site.name(parameter) === root
						);
					});
					const lifetime = String(signature.returnsLifetime).slice(1);
					const isThis = root === "this" && thisType !== null;
					if (
						(at === -1 || !signature.modes[at].startsWith("borrow")) &&
						!isThis
					) {
						borrowError(
							"E0515",
							`cannot return a value referencing \`${place || "a temporary value"}\`, which is no parameter lent for \`"${lifetime}"\``,
							arg
						);
					} else if (isField && !isOwnPath(arg)) {
						borrowError(
							"E0515",
							`cannot return a value referencing \`${place}\`, reached through a map, a weak or a raw pointer: return one of what holds it`,
							arg
						);
					} else if (
						isThis
							? lifetime !== "this"
							: isElided
								? assignsTo(fn, root)
								: signature.outlives === undefined ||
									signature.outlives[at] !== signature.returnsLifetime ||
									assignsTo(fn, root)
					) {
						borrowError(
							"E0621",
							isThis
								? 'lifetime may not live long enough: what borrows `this` is returned as `Owned<T, "this">`'
								: `explicit lifetime \`"${lifetime}"\` required in the type of \`${root}\``,
							arg
						);
					}
					if (isMutable) {
						checkExclusive(arg, root, unwrapped(returns) || returns);
						checkFinalizers(root);
					}
				};
				/**
				 * Refuses a `finally` still to run that reads what a returned value keeps
				 * as a `MutablyBorrowed<T, "a">`, itself or through a name lent before.
				 * @param {string} root the name that starts from
				 */
				const checkFinalizers = (root) => {
					/**
					 * @param {number} node a node of a `finally`
					 * @returns {boolean} whether it may read it
					 */
					const reads = (node) => {
						if (site.type(node) === NodeType.ThisExpression) {
							return root === "this";
						}
						if (site.type(node) !== NodeType.Identifier) return false;
						const name = site.name(node);
						if (name === root) return true;
						const scope = scopeOf(name);
						if (scope === null) return false;
						const binding = /** @type {Binding} */ (scope.get(name));
						if (binding.closure !== undefined) return true;
						return (
							!binding.owned && scope !== scopes[0] && mayBorrow(binding.type)
						);
					};
					/**
					 * @param {number} node a node of a `finally`
					 */
					const visit = (node) => {
						if (reads(node)) {
							borrowError(
								"E0502",
								`cannot borrow \`${root}\` as immutable because it is also borrowed as mutable by what is returned`,
								node
							);
							return;
						}
						for (const child of site.children(node)) visit(child);
					};
					for (const { node } of finalizers) visit(node);
				};
				/**
				 * @param {Signature | undefined} called what is called, a constructor or a function
				 * @param {number} node the call
				 * @returns {Lending[]} each argument what it makes or returns keeps borrowed
				 */
				const lentBy = (called, node) => {
					const outlives = (called && called.outlives) || [];
					const returned = called && called.returnsLifetime;
					/** @type {Lending[]} */
					const lent = [];
					for (const [i, lifetime] of outlives.entries()) {
						if (
							lifetime === null ||
							(returned !== undefined && lifetime !== returned) ||
							i >= site.fieldCount(Field.arguments, node)
						) {
							continue;
						}
						const arg = liveOf(site.field(i, Field.arguments, node));
						const isMutable =
							/** @type {Signature} */ (called).modes[i] === "borrowMut";
						// `new Parser(hooksOf(box))` borrows what that call lends from.
						const callee = isStaticCall(arg)
							? site.field(0, Field.callee, arg)
							: 0;
						const lender = callee === 0 ? undefined : signatureNamed(callee);
						if (site.type(callee) === NodeType.MemberExpression) {
							const object = site.field(0, Field.object, callee);
							for (const from of [object, ...lentArguments(arg)]) {
								lent.push({ arg: from, place: lentPlaceOf(from), isMutable });
							}
						} else if (lender !== undefined && lender.returnsLifetime) {
							for (const from of lentBy(lender, arg)) {
								lent.push({ ...from, isMutable });
							}
						} else {
							lent.push({ arg, place: lentPlaceOf(arg), isMutable });
						}
					}
					return lent;
				};
				/**
				 * @param {number} given an expression
				 * @returns {Signature | undefined} the signature of the function it names, `undefined` for any other
				 */
				const signatureNamed = (given) => {
					const node = liveOf(given);
					if (site.type(node) !== NodeType.Identifier) return undefined;
					const named = site.name(node);
					if (lookupLocal(named)) {
						const binding = lookup(named, node);
						return binding.closure === undefined
							? binding.names
							: binding.closure.signature;
					}
					return facts.signatures.get(facts.aliases.get(named) || named);
				};
				/**
				 * @param {number} node a call
				 * @returns {Lending[] | null} what the value it returns keeps borrowed: what its types say, or each argument of a function value, whose type names no lifetime; `null` where what it calls is not the program's
				 */
				const lentByCall = (node) => {
					const callee = site.field(0, Field.callee, node);
					if (site.type(callee) === NodeType.Super) return [];
					const chosen = facts.calls.get(
						`${within === undefined ? "" : `${within.name}@`}${rangeKey(site, node)}`
					);
					const called =
						chosen === undefined
							? signatureNamed(callee)
							: facts.signatures.get(chosen);
					if (called !== undefined) return lentBy(called, node);
					if (
						site.type(callee) === NodeType.MemberExpression &&
						!site.flag(Flag.computed, callee)
					) {
						const object = site.field(0, Field.object, callee);
						const method = site.name(site.field(0, Field.property, callee));
						const namespaced =
							site.type(object) === NodeType.Identifier &&
							!lookupLocal(site.name(object))
								? facts.signatures.get(`${site.name(object)}.${method}`)
								: undefined;
						if (namespaced !== undefined) return lentBy(namespaced, node);
						const holder =
							site.type(object) === NodeType.Super
								? programParents.get(String(thisType))
								: facts.types.get(rangeKey(site, object));
						/** @type {Set<string>} */
						const methods = new Set();
						for (const member of holder
							? familyOf(unwrapped(holder) || holder)
							: []) {
							const own = methodOf(member, method);
							if (own !== null) methods.add(own);
						}
						if (methods.size > 0) {
							/** @type {Lending[]} */
							const lent = [];
							for (const own of methods) {
								const run = /** @type {Signature} */ (programMethods.get(own));
								lent.push(...lentBy(run, node));
								if (run.returnsLifetime === "'this") {
									lent.push({
										arg: object,
										place:
											site.type(object) === NodeType.Super
												? "this"
												: lentPlaceOf(object),
										isMutable: run.mutatesThis
									});
								}
							}
							return lent;
						}
					}
					const type = facts.types.get(rangeKey(site, callee)) || null;
					const isLocal =
						site.type(callee) === NodeType.Identifier &&
						lookupLocal(site.name(callee));
					if (
						functionOf(
							unwrapped(isLocal ? lookup(site.name(callee), callee).type : type)
						) === null
					) {
						return null;
					}
					/** @type {Lending[]} */
					const lent = [];
					for (let i = 0; i < site.fieldCount(Field.arguments, node); i++) {
						const arg = liveOf(site.field(i, Field.arguments, node));
						const given = facts.types.get(rangeKey(site, arg)) || null;
						if (given !== null && !isText(given) && !mayBorrow(given)) continue;
						if (isFunctionType(given)) continue;
						lent.push({ arg, place: lentPlaceOf(arg), isMutable: false });
					}
					return lent;
				};
				/**
				 * Lends a `const` what the function called for it says it keeps:
				 * each parameter of the lifetime its result names.
				 * @param {number} node the call
				 * @param {string} type what it returns
				 */
				const lendReturned = (node, type) => {
					const lent = lentByCall(node);
					if (lent === null) {
						throw new Refusal(
							`what is called returns a \`${type}\`, which keeps a \`Borrowed<T, "a">\`, and names no lifetime: call the function by its name`,
							site.start(node)
						);
					}
					const callee = site.field(0, Field.callee, node);
					const called =
						site.type(callee) === NodeType.Identifier &&
						lookupLocal(site.name(callee))
							? lookup(site.name(callee), callee).closure
							: undefined;
					for (const [place, origin] of called === undefined
						? []
						: called.lends) {
						const scope = scopeOf(startOf(place));
						const binding =
							scope === null ? undefined : scope.get(startOf(place));
						const isKnown =
							origin === null ||
							(binding !== undefined && originOf(binding) === origin);
						// Returned by a closure that does not name it, it is what that lends too.
						if (
							closure !== null &&
							returnedBorrowers.has(node) &&
							(!isKnown || origin === null) &&
							(closure.lifted.lends.get(place) || origin) === origin
						) {
							closure.lifted.lends.set(place, origin);
							continue;
						}
						if (!isKnown) {
							throw new Refusal(
								`\`${site.name(callee)}\` returns what borrows \`${startOf(place)}\`, which is not known by that name here: call it where that is declared`,
								site.start(node)
							);
						}
						lent.push({ arg: callee, place, isMutable: false });
					}
					lendBorrower(node, type, lent);
				};
				/**
				 * Lends a new instance what its constructor keeps, for as long as the
				 * `const` it is made for is used, as Rust's `Parser<'a>`.
				 * @param {number} node the `new`, or the call returning one
				 * @param {string} made its class
				 * @param {Lending[]} lent what it keeps
				 */
				const lendBorrower = (node, made, lent) => {
					if (!isBorrowing(made)) return;
					const isReturned = returnedBorrowers.has(node);
					if (!isReturned && (borrower === null || borrower.init !== node)) {
						throw new Refusal(
							`a \`${made}\` keeps a \`Borrowed<T, "a">\`: make it as the value of a \`const\`, whose uses tell how long that is borrowed`,
							site.start(node)
						);
					}
					if (borrower !== null && borrower.init === node) {
						borrowedBy.set(borrower.start, lent);
					}
					for (const lending of lent) {
						const { arg, place, isMutable } = lending;
						if (isReturned) checkReturned(lending);
						if (isReturned || borrower === null || isUndefined(arg)) continue;
						if (place === null) {
							borrowError(
								"E0716",
								`temporary value dropped while borrowed: keep what the \`${made}\` borrows in a \`const\` first`,
								arg
							);
							continue;
						}
						const root = startOf(place);
						if (isMutable) checkExclusive(arg, root, made);
						if (root === "this" || scopeOf(root) !== null) {
							lendTo(place, borrower.named, borrower.declared, isMutable);
							if (isMutable) {
								exclusives.push({
									place,
									named: borrower.named,
									declared: borrower.declared
								});
							}
						} else if (
							mutableStatics.has(root) &&
							!cellGlobals.has(root) &&
							!rawGlobals.has(root)
						) {
							throw new Refusal(
								`\`${root}\` is a \`Mutable<T>\` static, whose borrows go unchecked: type it \`RefCell<T>\` to lend it to a \`${made}\``,
								site.start(arg)
							);
						}
					}
				};

				/**
				 * Refuses moving an instance holding a `Borrowed<T, "a">` out of its `const`.
				 * @param {string} type the type of what moves
				 * @param {number} node where
				 */
				const refuseBorrower = (type, node) => {
					if (!isBorrowing(type)) return;
					throw new Refusal(
						`a \`${unwrapped(type) || type}\` keeps a \`Borrowed<T, "a">\`, so it stays in the \`const\` it is made for: lend it, as \`Borrowed<T>\`, instead of moving it`,
						site.start(node)
					);
				};

				/**
				 * @param {number} place a place written or lent mutably
				 * @param {boolean} whole whether the place itself is, not what holds it
				 * @returns {string | null} the `Borrowed<T, "a">` field it is reached through, `null` for none
				 */
				const behindBorrow = (place, whole) => {
					if (borrowFields.size === 0) return null;
					let node =
						whole || site.type(place) !== NodeType.MemberExpression
							? place
							: site.field(0, Field.object, place);
					for (;;) {
						if (site.type(node) !== NodeType.MemberExpression) {
							const receiver = tableReceiver(node);
							if (receiver === node) return null;
							node = receiver;
							continue;
						}
						if (isShared(facts.types.get(rangeKey(site, node)) || null)) {
							return null;
						}
						const object = site.field(0, Field.object, node);
						const field = site.name(site.field(0, Field.property, node));
						const holder = facts.types.get(rangeKey(site, object)) || null;
						if (
							!site.flag(Flag.computed, node) &&
							isBorrowField(holder, field) &&
							!isMutableBorrowField(holder, field)
						) {
							return field;
						}
						node = object;
					}
				};

				/**
				 * Points a `Weak<C>` field at an instance another holds, as
				 * Rust's `Rc::downgrade`: nothing moves, and no holder is counted.
				 * @param {ExpressionRef} address where the field is
				 * @param {number} right the instance, perhaps `null`
				 * @param {string} type the field's type
				 * @returns {ExpressionRef} the store
				 */
				const storeWeak = (address, right, type) => {
					const node = liveOf(right);
					if (
						site.type(node) === NodeType.NewExpression ||
						(site.type(node) === NodeType.CallExpression && !isStaticCall(node))
					) {
						throw new Refusal(
							"nothing holds what this `Weak<T>` is given, so it is dead once the statement ends: keep it in a `const` or a field first",
							site.start(node)
						);
					}
					const where = addLocal(binaryen.i32);
					const next = addLocal(binaryen.i32);
					const old = addLocal(binaryen.i32);
					const get = () => module.local.get(next, binaryen.i32);
					return module.block(null, [
						module.local.set(where, address),
						module.local.set(
							next,
							isUndefined(node) ? module.i32.const(0) : valueAs(node, type)
						),
						module.if(get(), countWeak(get, type)),
						module.local.set(
							old,
							module.i32.load(0, 4, module.local.get(where, binaryen.i32))
						),
						module.i32.store(
							0,
							4,
							module.local.get(where, binaryen.i32),
							get()
						),
						module.call(
							weakDrop(type),
							[module.local.get(old, binaryen.i32)],
							binaryen.none
						)
					]);
				};

				/**
				 * @param {number} node an expression
				 * @returns {boolean} whether it is a `Weak<C>` field
				 */
				const isWeakRead = (node) =>
					weakFields.size > 0 &&
					site.type(node) === NodeType.MemberExpression &&
					!site.flag(Flag.computed, node) &&
					isWeakField(
						facts.types.get(
							rangeKey(site, site.field(0, Field.object, node))
						) || null,
						site.name(site.field(0, Field.property, node))
					);

				/**
				 * Refuses keeping what a `Weak<C>`'s instance holds past the
				 * statement that reads it, which alone keeps that instance.
				 * @param {number} given what is kept
				 * @param {string} type its type
				 * @param {boolean=} isParted whether its fields are kept, not itself
				 */
				const refuseWeak = (given, type, isParted = false) => {
					if (weakFields.size === 0 || !mayBorrow(type)) return;
					if (isShared(type) && !isParted) return;
					let inner = bareOf(given);
					let isKept = isParted;
					while (!isKept || !isWeakRead(inner)) {
						isKept = true;
						const callee =
							site.type(inner) === NodeType.CallExpression
								? site.field(0, Field.callee, inner)
								: inner;
						if (site.type(callee) !== NodeType.MemberExpression) return;
						inner = bareOf(site.field(0, Field.object, callee));
					}
					borrowError(
						"E0716",
						"a temporary value is dropped while borrowed: a `Weak<T>`'s instance is held until the statement ends, so give it a name first",
						given
					);
				};

				/**
				 * Reads a `Weak<C>` field, as Rust's `upgrade().unwrap()`: held
				 * until the statement ends, one whose instance is gone stopping the program.
				 * @param {Lowered} read the field read
				 * @returns {Lowered} the instance, or `null`
				 */
				const upgraded = ({ expression, type }) => {
					const temporary = addLocal(binaryen.i32);
					const get = () => module.local.get(temporary, binaryen.i32);
					const at = holdersAt(type);
					pendingOwned.push([temporary, type]);
					unwound(temporary, type);
					return {
						expression: module.block(
							null,
							[
								module.local.set(temporary, expression),
								module.if(
									get(),
									module.block(null, [
										module.if(
											module.i32.eqz(module.i32.load(at, 4, get())),
											stop()
										),
										module.i32.store(
											at,
											4,
											get(),
											module.i32.add(
												module.i32.load(at, 4, get()),
												module.i32.const(1)
											)
										)
									])
								),
								get()
							],
							binaryen.i32
						),
						type
					};
				};

				/**
				 * Writes an owning field: the new value moves in, then the old one,
				 * if any, is freed, as Rust drops a field's value when it is replaced.
				 * @param {number} target `instance.field`
				 * @param {number} right the value
				 * @param {number} node the assignment, `=` or a string's `+=`
				 * @returns {Lowered} its code, a statement
				 */
				const lowerOwnedFieldWrite = (target, right, node) => {
					checkWritable(target);
					const type = typeAt(target);
					const { address } = placeOf(target, true);
					const holder = typeAt(site.field(0, Field.object, target));
					const field = site.name(site.field(0, Field.property, target));
					// A `RawPointer<T>` field takes the pointer as it is: nothing moves, nothing is let go.
					if (isRawField(/** @type {string} */ (unwrapped(holder)), field)) {
						const value = isUndefined(right)
							? module.i32.const(0)
							: site.type(right) === NodeType.MemberExpression &&
								  isLentPlace(right)
								? lendValue(right, type, "borrow", [])
								: valueAs(right, type);
						keepStates(site.start(right));
						return {
							expression: module.i32.store(0, 4, address, value),
							type: "void"
						};
					}
					if (isBorrowField(holder, field)) {
						return {
							expression: module.i32.store(
								0,
								4,
								address,
								keptBorrow(target, right, type)
							),
							type: "void"
						};
					}
					if (isWeakField(holder, field)) {
						return {
							expression: storeWeak(address, right, type),
							type: "void"
						};
					}
					if (
						isStaticField(/** @type {string} */ (unwrapped(holder)), field) &&
						!isShared(type)
					) {
						// A `&'static` field takes a static, as no drop ends one.
						if (
							site.type(right) !== NodeType.Identifier ||
							lookupLocal(site.name(right)) ||
							!globals.has(site.name(right))
						) {
							throw new Refusal(
								`the field \`${field}\` holds a static, as Rust's \`&'static\`: only a static may be stored in it`,
								site.start(right)
							);
						}
						const lent = valueAs(right, type);
						keepStates(site.start(right));
						return {
							expression: module.i32.store(0, 4, address, lent),
							type: "void"
						};
					}
					freesPlace(target);
					const where = addLocal(binaryen.i32);
					const value = addLocal(binaryen.i32);
					const appends = site.textOf(Part.operator, node) === "+=";
					if (site.flag(Flag.computed, target)) {
						if (isText(type)) {
							writesItems(site.field(0, Field.object, target));
						}
					} else {
						events.push(
							(name === `${thisType}.constructor` &&
							site.type(site.field(0, Field.object, target)) ===
								NodeType.ThisExpression
								? STARTS
								: WRITES) + field
						);
					}
					return {
						expression: module.block(
							null,
							[
								module.local.set(where, address),
								module.local.set(
									value,
									appends
										? lowerBinary(
												"+",
												{
													type,
													literal: false,
													emit: (/** @type {string} */ as) =>
														convert(
															module.i32.load(
																0,
																4,
																module.local.get(where, binaryen.i32)
															),
															type,
															as,
															node
														)
												},
												operandOf(right),
												node,
												type === "string"
											).expression
										: ownedItem(right, type)
								),
								// `stringAppend` gave the old string's reference up already.
								appends && type === "string"
									? module.nop()
									: releaseValue(
											type,
											module.i32.load(
												0,
												4,
												module.local.get(where, binaryen.i32)
											)
										),
								module.i32.store(
									0,
									4,
									module.local.get(where, binaryen.i32),
									module.local.get(value, binaryen.i32)
								),
								// A string written gives itself, as `return (memo[i] = hit)` reads it.
								...(isText(type) ? [module.local.get(value, binaryen.i32)] : [])
							],
							isText(type) ? binaryen.i32 : binaryen.none
						),
						type: isText(type) ? type : "void"
					};
				};

				/**
				 * Records that the borrows of module state a value holds outlive the function.
				 * @param {number} from where the value starts
				 */
				const keepStates = (from) => {
					const passed = openStates.filter(({ at }) => at >= from);
					if (passed.length === 0) return;
					for (const loan of passed) loan.borrowed = -1;
					const kept = keptStates.get(lowering.owner) || [];
					keptStates.set(lowering.owner, [...kept, ...passed]);
				};

				/**
				 * Stores into module state holding an object: an owned value moves in and
				 * is freed when another replaces it; a borrow is copied. One typed
				 * `RawPointer<T>` frees nothing, as Rust's `static mut X: *mut T`.
				 * @param {Binding} target the module state
				 * @param {number} right the value
				 * @returns {ExpressionRef} the store
				 */
				const storeRaw = (target, right) => {
					const from =
						site.type(right) === NodeType.Identifier && !isUndefined(right)
							? lookup(site.name(right), right)
							: null;
					// A counted instance: the module holds it, one holder more, letting go of the old.
					if (isShared(target.type)) {
						const next = addLocal(binaryen.i32);
						const get = () => module.local.get(next, binaryen.i32);
						const at = holdersAt(target.type);
						const global = /** @type {string} */ (target.global);
						/** @type {ExpressionRef[]} */
						const code = [];
						if (isUndefined(right)) {
							code.push(module.local.set(next, module.i32.const(0)));
						} else if (from !== null && from.mode !== "own") {
							code.push(
								module.local.set(next, readBinding(from, binaryen.i32)),
								module.if(
									get(),
									module.i32.store(
										at,
										4,
										get(),
										module.i32.add(
											module.i32.load(at, 4, get()),
											module.i32.const(1)
										)
									)
								)
							);
						} else {
							code.push(
								module.local.set(
									next,
									from !== null
										? moveValue(right, [])
										: ownedValue(right, target.type)
								)
							);
						}
						code.push(
							releaseValue(
								target.type,
								module.global.get(global, binaryen.i32)
							),
							module.global.set(global, get())
						);
						return module.block(null, code);
					}
					const global = /** @type {string} */ (target.global);
					if (keptRaw.has(target.name)) {
						return module.global.set(
							global,
							isUndefined(right)
								? module.i32.const(0)
								: from !== null && from.mode === "own"
									? moveValue(right, [])
									: from !== null
										? readBinding(from, binaryen.i32)
										: ownedValue(right, target.type)
						);
					}
					const borrows = from !== null && from.mode !== "own";
					const next = addLocal(binaryen.i32);
					// Emptied by a constant, so one never given a value folds away.
					const empties = isUndefined(right);
					const given = empties
						? module.nop()
						: module.local.set(
								next,
								borrows
									? readBinding(from, binaryen.i32)
									: from !== null
										? moveValue(right, [])
										: ownedValue(right, target.type)
							);
					const stored = storeOf(global);
					if (borrows) {
						stored.borrows.add(lowering.owner);
						keepStates(site.start(right));
					} else {
						if (!empties) stored.owns.add(lowering.owner);
						closeStates(site.start(right));
					}
					// What it held is freed when it was its own, as Rust's assignment drops it.
					const held = addLocal(binaryen.i32);
					const owned = `${global}.owned`;
					const code = [
						given,
						module.local.set(
							held,
							module.if(
								module.global.get(owned, binaryen.i32),
								module.global.get(global, binaryen.i32),
								module.i32.const(0)
							)
						),
						module.global.set(
							global,
							empties
								? module.i32.const(0)
								: module.local.get(next, binaryen.i32)
						),
						module.global.set(owned, module.i32.const(borrows ? 0 : 1))
					];
					filled =
						filled || filledStates(site, fn, (named) => rawGlobals.has(named));
					const tested = filled.get(site.start(right));
					if (tested === undefined) {
						events.push(REPLACES + global);
					} else {
						// A test found it empty: what runs from there on may fill it first.
						const places = eventPlaces.get(events) || [];
						const from = places.findIndex((at) => at >= tested);
						stateFills.push({
							state: global,
							events,
							from: from === -1 ? events.length : from,
							to: events.length
						});
						events.push(FILLS + global);
					}
					placeEvent();
					code.push(
						module.call(
							`ironclad.state.free:${global}`,
							[module.local.get(held, binaryen.i32)],
							binaryen.none
						)
					);
					return module.block(null, code);
				};

				/**
				 * @param {string} type a counted value's type, perhaps one that may be `undefined`
				 * @returns {{ type: string, literal: boolean, emit: () => ExpressionRef }} the `1` a step adds or takes away
				 */
				const oneOf = (type) => {
					const counted = unwrapped(type) || type;
					return {
						type: counted,
						literal: false,
						emit: () => constant(counted, 1)
					};
				};

				/**
				 * @param {number} node `x++`, `x--`, `++x` or `--x`
				 * @returns {Lowered} its code and type
				 */
				const lowerUpdate = (node) => {
					const argument = site.field(0, Field.argument, node);
					const operator =
						site.textOf(Part.operator, node) === "++" ? "+" : "-";
					const setter =
						site.type(argument) === NodeType.MemberExpression
							? accessorOf(argument, "set")
							: null;
					if (setter !== null) {
						return lowerAccessorWrite(
							argument,
							setter,
							(old) => lowerBinary(operator, old, oneOf(old.type), node),
							!site.flag(Flag.prefix, node)
						);
					}
					if (site.type(argument) === NodeType.MemberExpression) {
						return lowerElementWrite(
							argument,
							(old) => lowerBinary(operator, old, oneOf(old.type), node),
							!site.flag(Flag.prefix, node)
						);
					}
					if (site.type(argument) !== NodeType.Identifier) {
						throw notSupported(node);
					}
					const counted = writable(argument);
					const { type } = counted;
					const wasm = wasmType(type, binaryen);
					const current = {
						type,
						literal: false,
						emit: () => readBinding(counted, wasm)
					};
					const stepped = lowerBinary(operator, current, oneOf(type), node);
					const next = convert(stepped.expression, stepped.type, type, node);
					if (site.flag(Flag.prefix, node)) {
						return { expression: teeBinding(counted, next, wasm), type };
					}
					const old = addLocal(wasm);
					return {
						expression: module.block(
							null,
							[
								module.local.set(old, readBinding(counted, wasm)),
								writeBinding(counted, next),
								module.local.get(old, wasm)
							],
							wasm
						),
						type
					};
				};

				/**
				 * @param {number} node an assignment
				 * @returns {Lowered} its code and type
				 */
				const lowerAssignment = (node) => {
					const outer = keptBy;
					const lowered = lowerStore(node);
					keptBy = outer;
					const left = site.field(0, Field.left, node);
					if (
						site.type(left) === NodeType.Identifier &&
						lookupLocal(site.name(left))
					) {
						const right = site.field(0, Field.right, node);
						const binding = lookup(site.name(left), left);
						if (!binding.owned && binding.mode !== "own") {
							bindPlaces(binding, right);
							refuseWeak(right, binding.type);
						}
						bindStates(binding, site.start(right));
					}
					return lowered;
				};

				/**
				 * Stores a function value into a field, an item or module state, which
				 * holds it from then on and lets go of the one it held.
				 * @param {number} left where it goes
				 * @param {number} right the value
				 * @param {string} type the type there
				 * @returns {Lowered} its code, a statement
				 */
				const storeFunction = (left, right, type) => {
					const next = addLocal(binaryen.i64);
					const old = addLocal(binaryen.i64);
					const get = (/** @type {number} */ local) =>
						module.local.get(local, binaryen.i64);
					if (site.type(left) === NodeType.Identifier) {
						const global = /** @type {string} */ (writable(left).global);
						return {
							expression: module.block(null, [
								module.local.set(next, heldOnce(valueAs(right, type))),
								module.local.set(old, module.global.get(global, binaryen.i64)),
								module.global.set(global, get(next)),
								module.call(FUNCTION_RELEASE, [get(old)], binaryen.none)
							]),
							type: "void"
						};
					}
					checkWritable(left);
					const object = unwrapped(typeAt(site.field(0, Field.object, left)));
					const isField =
						!site.flag(Flag.computed, left) &&
						object !== null &&
						layouts.has(object);
					if (!isField) refuseKept(right, type);
					const { address } = placeOf(left, true);
					const where = addLocal(binaryen.i32);
					const at = () => module.local.get(where, binaryen.i32);
					return {
						expression: module.block(null, [
							module.local.set(where, address),
							module.local.set(next, heldOnce(valueAs(right, type))),
							module.local.set(old, module.i64.load(0, 8, at())),
							module.i64.store(0, 8, at(), get(next)),
							...(isField
								? [module.call(FUNCTION_RELEASE, [get(old)], binaryen.none)]
								: [])
						]),
						type: "void"
					};
				};

				/**
				 * Refuses a function value an array or map would hold, whose drop counts none yet.
				 * @param {number} node the value
				 * @param {string | null} type the item's type
				 */
				const refuseKept = (node, type) => {
					if (!isCounted(type) || isStaticFunction(node)) return;
					throw new Refusal(
						"a closure kept in an array or map is not supported yet",
						site.start(node)
					);
				};

				/**
				 * @param {number} given an expression giving a function value
				 * @returns {boolean} whether it is a top-level function's name, or nothing: held by no one
				 */
				const isStaticFunction = (given) => {
					const node = liveOf(given);
					return (
						isUndefined(node) ||
						(site.type(node) === NodeType.Identifier &&
							!lookupLocal(site.name(node)) &&
							(functions.has(site.name(node)) ||
								runtimeImports.has(site.name(node))))
					);
				};

				/**
				 * @param {number} node an assignment
				 * @returns {Lowered} its code and type
				 */
				const lowerStore = (node) => {
					const left = site.field(0, Field.left, node);
					const right = site.field(0, Field.right, node);
					// A closure stored in a field or module state outlives its function.
					if (
						site.type(left) === NodeType.MemberExpression ||
						(site.type(left) === NodeType.Identifier &&
							!lookupLocal(site.name(left)))
					) {
						escape(right);
						keptBy = left;
					}
					const operator = /** @type {string} */ (
						site.textOf(Part.operator, node)
					);
					// `lastIndex` is the expression's one mutable part, a `Cell` it keeps.
					const scanned =
						site.type(left) === NodeType.MemberExpression
							? regexpOf(site.field(0, Field.object, left))
							: null;
					if (scanned !== null && operator === "=") {
						const value = addLocal(binaryen.i32);
						return {
							expression: module.block(
								null,
								[
									module.local.set(value, valueAs(right, "i32")),
									module.global.set(
										`${prefix}${scanned}.lastIndex`,
										module.local.get(value, binaryen.i32)
									),
									module.local.get(value, binaryen.i32)
								],
								binaryen.i32
							),
							type: "i32"
						};
					}
					// No code reads a left-out field, so a write of a value that costs
					// nothing to make is dropped, into the field or an item of it.
					const item =
						site.type(left) === NodeType.MemberExpression &&
						site.flag(Flag.computed, left) &&
						readsOnly(site.field(0, Field.property, left))
							? site.field(0, Field.object, left)
							: left;
					if (
						operator === "=" &&
						leftOutField(item) !== null &&
						costsNothing(right)
					) {
						// Dropped, but still a write: a borrow it goes through is checked.
						if (site.type(left) === NodeType.MemberExpression) {
							checkWritable(left);
						}
						return { expression: module.nop(), type: "void" };
					}
					// `table[key] = value` sets a dictionary's entry.
					const dictionary = dictionaryOf(left);
					if (dictionary !== null && operator === "=") {
						return lowerTableCall(
							node,
							site.field(0, Field.object, left),
							dictionary,
							"set",
							[site.field(0, Field.property, left), right]
						);
					}
					const setter =
						site.type(left) === NodeType.MemberExpression
							? accessorOf(left, "set")
							: null;
					if (setter !== null) {
						return lowerAccessorWrite(left, setter, (old) =>
							operator === "="
								? { expression: valueAs(right, old.type), type: old.type }
								: lowerBinary(
										operator.slice(0, -1),
										old,
										operandOf(right),
										node
									)
						);
					}
					// A function value is held by where it is kept, which lets go of the old one.
					if (
						operator === "=" &&
						(site.type(left) === NodeType.MemberExpression ||
							!lookupLocal(site.name(left)))
					) {
						const kept =
							site.type(left) === NodeType.Identifier
								? lookup(site.name(left), left).type
								: typeAt(left);
						if (isFunctionType(kept)) refuseLent(right);
						if (isCounted(kept)) return storeFunction(left, right, kept);
					}
					// A boxed field: a string written is held once more, a record moves in,
					// and the old value is let go.
					if (
						site.type(left) === NodeType.MemberExpression &&
						operator === "=" &&
						boxedOf(unwrapped(typeAt(left)) || typeAt(left)) !== null
					) {
						checkWritable(left);
						freesPlace(left);
						const type = typeAt(left);
						// An item written at the length is appended, as a number `0` to let go.
						const { address } = placeOf(left, true);
						const where = addLocal(binaryen.i32);
						const next = addLocal(binaryen.f64);
						const held = addLocal(binaryen.f64);
						const get = () => module.local.get(next, binaryen.f64);
						return {
							expression: module.block(null, [
								module.local.set(where, address),
								module.local.set(next, ownedBoxed(right, type)),
								module.local.set(
									held,
									module.f64.load(0, 8, module.local.get(where, binaryen.i32))
								),
								releaseBoxed(held, type),
								module.f64.store(
									0,
									8,
									module.local.get(where, binaryen.i32),
									get()
								)
							]),
							type: "void"
						};
					}
					if (
						site.type(left) === NodeType.MemberExpression &&
						(isOwned(typeAt(left)) || isText(typeAt(left)))
					) {
						if (
							operator !== "=" &&
							!(operator === "+=" && isText(typeAt(left)))
						) {
							throw notSupported(node);
						}
						return lowerOwnedFieldWrite(left, right, node);
					}
					if (operator === "=" && isStackTraceLimit(site, left)) {
						return {
							expression: module.global.set(
								stackTraceLimit(),
								valueAs(right, "f64")
							),
							type: "void"
						};
					}
					if (
						operator === "=" &&
						site.type(left) === NodeType.MemberExpression &&
						!site.flag(Flag.computed, left) &&
						site.name(site.field(0, Field.property, left)) === "length" &&
						listElement(
							unwrapped(typeAt(site.field(0, Field.object, left))) || ""
						) !== null
					) {
						return lowerTruncate(left, right);
					}
					if (site.type(left) === NodeType.MemberExpression) {
						// An integer keeps its type, for a typed array to wrap.
						const written =
							site.flag(Flag.computed, left) && !isLiteral(right)
								? facts.types.get(rangeKey(site, right))
								: undefined;
						return lowerElementWrite(
							left,
							(old) =>
								operator === "="
									? written !== undefined &&
										written !== null &&
										SMALL_INTEGER_BITS.has(written) &&
										SMALL_INTEGER_BITS.has(old.type)
										? { expression: valueAs(right, written), type: written }
										: { expression: valueAs(right, old.type), type: old.type }
									: lowerBinary(
											operator.slice(0, -1),
											old,
											operandOf(right),
											node
										),
							false
						);
					}
					if (site.type(left) !== NodeType.Identifier) throw notSupported(node);
					const written = writable(left);
					// Naming what is written reads nothing of it.
					closeStates(site.start(left));
					const { type } = written;
					if (
						operator === "=" &&
						written.global !== null &&
						rawGlobals.has(site.name(left))
					) {
						return { expression: storeRaw(written, right), type: "void" };
					}
					const holder = holders.get(written);
					if (holder !== undefined && operator === "=") {
						// The new value is taken before the old one, which it may read, is let go.
						const next = addLocal(binaryen.i32);
						return {
							expression: module.block(null, [
								module.local.set(next, ownedValue(right, type)),
								releaseValue(
									type,
									module.local.get(holder.index, binaryen.i32)
								),
								module.local.set(
									holder.index,
									module.local.get(next, binaryen.i32)
								),
								module.local.set(
									written.index,
									module.local.get(next, binaryen.i32)
								)
							]),
							type: "void"
						};
					}
					// An owner given a new value drops its old one, as Rust's assignment
					// does; one the new value moved out of is empty, so nothing is freed twice.
					if (
						isOwned(type) &&
						operator === "=" &&
						written.global === null &&
						written.mode === "own"
					) {
						noteWrite(written.name);
						if (isLent(written.name, site.start(node))) {
							borrowError(
								"E0506",
								`cannot assign to \`${written.name}\` because it is borrowed`,
								node
							);
						}
						const next = addLocal(binaryen.i32);
						const read = () => module.local.get(written.index, binaryen.i32);
						const value = module.local.set(next, ownedValue(right, type));
						localGone(REPLACES, written);
						current.events.push({
							kind: "init",
							index: written.index,
							name: written.name,
							start: site.start(node)
						});
						return {
							expression: module.block(null, [
								value,
								releaseValue(type, read()),
								module.local.set(
									written.index,
									module.local.get(next, binaryen.i32)
								)
							]),
							type: "void"
						};
					}
					// A borrow given what a call lends back borrows that instead, as a
					// Rust reborrow does, unchecked as the call's lending is.
					if (
						isOwned(type) &&
						operator === "=" &&
						written.global === null &&
						(written.mode === "borrow" || written.mode === "borrowMut") &&
						isStaticCall(right)
					) {
						refuseTemporary(right);
						lendNamed(right, written.name, site.end(node));
						if (written.mode === "borrowMut" && isLentShared(right)) {
							borrowError(
								"E0308",
								`mismatched types: \`${written.name}\` is lent mutably, and this is a \`Borrowed<T>\``,
								right
							);
						}
						return {
							expression: module.local.set(
								written.index,
								staticValue(right, type)
							),
							type: "void"
						};
					}
					// A borrow of a counted instance borrows another: its holders keep both.
					if (
						isShared(type) &&
						operator === "=" &&
						written.global === null &&
						(written.mode === "borrow" || written.mode === "borrowMut") &&
						(site.type(right) === NodeType.Identifier ||
							site.type(right) === NodeType.MemberExpression)
					) {
						return {
							expression: module.local.set(written.index, valueAs(right, type)),
							type: "void"
						};
					}
					// A counted holder takes the new one and lets go of the old, as
					// `Rc` assignment does.
					if (
						isShared(type) &&
						operator === "=" &&
						written.global === null &&
						written.mode === "own"
					) {
						const next = addLocal(binaryen.i32);
						return {
							expression: module.block(null, [
								module.local.set(next, ownedValue(right, type)),
								releaseValue(
									type,
									module.local.get(written.index, binaryen.i32)
								),
								module.local.set(
									written.index,
									module.local.get(next, binaryen.i32)
								)
							]),
							type: "void"
						};
					}
					if (isOwned(type)) {
						throw new Refusal(
							"reassigning an owning binding is not supported yet: declare a new `const`",
							site.start(node)
						);
					}
					const wasm = wasmType(type, binaryen);
					if (isFunctionType(type) && operator === "=") {
						const isGivenOnce = written.once !== undefined;
						if (isGivenOnce) escape(right, calledOnce);
						if (isLentFunction(right)) lentFunctions.add(originOf(written));
						if (isCounted(type)) {
							const next = addLocal(wasm);
							const given = heldOnce(valueAs(right, type));
							if (isGivenOnce) onceGiven(written, site.start(node));
							return {
								expression: module.block(null, [
									module.local.set(next, given),
									releaseValue(type, readBinding(written, wasm)),
									writeBinding(written, module.local.get(next, wasm))
								]),
								type: "void"
							};
						}
						if (isGivenOnce) {
							const given = valueAs(right, type);
							onceGiven(written, site.start(node));
							return { expression: writeBinding(written, given), type: "void" };
						}
					}
					if (isText(type)) {
						// The new value's reference is taken, then the old one let go.
						const next = addLocal(binaryen.i32);
						/** @type {ExpressionRef} */
						let value;
						if (operator === "=") {
							value = ownedString(right, type);
						} else if (operator === "+=") {
							value = lowerBinary(
								"+",
								{
									type,
									literal: false,
									emit: () => readBinding(written, wasm)
								},
								operandOf(right),
								node,
								type === "string"
							).expression;
						} else {
							throw notSupported(node);
						}
						return {
							expression: module.block(
								null,
								[
									module.local.set(next, value),
									// `stringAppend` gave the old string's reference up already.
									operator === "+=" && type === "string"
										? module.nop()
										: releaseValue(type, readBinding(written, wasm)),
									writeBinding(written, module.local.get(next, wasm)),
									module.local.get(next, wasm)
								],
								wasm
							),
							type
						};
					}
					/** @type {ExpressionRef} */
					let value;
					// A value of several types is held by its local, the old one let go.
					if (operator === "=" && isBoxed(type)) {
						const next = addLocal(wasm);
						const old = addLocal(wasm);
						return {
							expression: module.block(
								null,
								[
									module.local.set(next, ownedBoxed(right, type)),
									module.local.set(old, readBinding(written, wasm)),
									releaseBoxed(old, type),
									writeBinding(written, module.local.get(next, wasm)),
									module.local.get(next, wasm)
								],
								wasm
							),
							type
						};
					}
					if (operator === "=") {
						value = valueAs(right, type);
					} else {
						const result = lowerBinary(
							operator.slice(0, -1),
							{
								type,
								literal: false,
								emit: (/** @type {string} */ as) =>
									convert(readBinding(written, wasm), type, as, node)
							},
							operandOf(right),
							node
						);
						value = convert(result.expression, result.type, type, node);
					}
					return { expression: teeBinding(written, value, wasm), type };
				};

				/**
				 * @param {string} name a function of `memory.js`
				 * @param {number[]} args its arguments
				 * @param {number} node the call
				 * @returns {Lowered} the instruction it stands for
				 */
				const lowerIntrinsic = (name, args, node) => {
					const arg = (/** @type {number} */ i) => valueAs(args[i], "i32");
					switch (name) {
						case "load8":
							return {
								expression: module.i32.load8_u(0, 0, arg(0)),
								type: "i32"
							};
						case "load16":
							return {
								expression: module.i32.load16_u(0, 0, arg(0)),
								type: "i32"
							};
						case "load32":
							return { expression: module.i32.load(0, 4, arg(0)), type: "i32" };
						case "load64":
							return { expression: module.i64.load(0, 8, arg(0)), type: "i64" };
						case "store64":
							return {
								expression: module.i64.store(
									0,
									8,
									arg(0),
									valueAs(args[1], "i64")
								),
								type: "void"
							};
						case "loadF32":
							return {
								expression: module.f64.promote(module.f32.load(0, 4, arg(0))),
								type: "f64"
							};
						case "storeF32":
							return {
								expression: module.f32.store(
									0,
									4,
									arg(0),
									module.f32.demote(valueAs(args[1], "f64"))
								),
								type: "void"
							};
						case "low32":
							return {
								expression: module.i32.wrap(valueAs(args[0], "i64")),
								type: "i32"
							};
						// Replaced by `dynamic.js`, which has the table and the tag.
						case "callFunction":
						case "throwValue": {
							const isCall = name === "callFunction";
							const wasm = `${DYNAMIC_PREFIX}${name}`;
							const results = isCall ? binaryen.i64 : binaryen.none;
							if (module.getFunction(wasm) === 0) {
								module.addFunctionImport(
									wasm,
									"dynamic",
									name,
									isCall
										? binaryen.createType([
												binaryen.i32,
												binaryen.i64,
												binaryen.i64,
												binaryen.i32,
												binaryen.i32
											])
										: binaryen.i64,
									results
								);
							}
							return {
								expression: module.call(
									wasm,
									isCall
										? [
												arg(0),
												valueAs(args[1], "i64"),
												valueAs(args[2], "i64"),
												arg(3),
												arg(4)
											]
										: [valueAs(args[0], "i64")],
									results
								),
								type: isCall ? "i64" : "void"
							};
						}
						case "store16":
							return {
								expression: module.i32.store16(0, 0, arg(0), arg(1)),
								type: "void"
							};
						case "store8":
							return {
								expression: module.i32.store8(0, 0, arg(0), arg(1)),
								type: "void"
							};
						case "store32":
							return {
								expression: module.i32.store(0, 4, arg(0), arg(1)),
								type: "void"
							};
						case "copyBytes":
							return {
								expression: module.memory.copy(arg(0), arg(1), arg(2)),
								type: "void"
							};
						case "fillBytes":
							return {
								expression: module.memory.fill(arg(0), arg(1), arg(2)),
								type: "void"
							};
						case "f64FromBits":
							return {
								expression: module.f64.reinterpret(valueAs(args[0], "i64")),
								type: "f64"
							};
						case "f64Bits":
							return {
								expression: module.i64.reinterpret(valueAs(args[0], "f64")),
								type: "i64"
							};
						case "find8":
						case "find16":
						case "findPair8":
						case "findPair16":
							usesFind = true;
							return {
								expression: module.call(
									`ironclad.${name}`,
									args.map((_arg, i) => arg(i)),
									binaryen.i32
								),
								type: "i32"
							};
						case "copy16":
							return {
								expression: module.v128.store(
									0,
									1,
									arg(0),
									module.v128.load(0, 1, arg(1))
								),
								type: "void"
							};
						case "differing16":
							return {
								expression: module.i32.xor(
									module.i8x16.bitmask(
										module.i8x16.eq(
											module.v128.load(0, 1, arg(0)),
											module.v128.load(0, 1, arg(1))
										)
									),
									module.i32.const(0xffff)
								),
								type: "i32"
							};
						case "memoryPages":
							return { expression: module.memory.size(), type: "i32" };
						case "growMemory":
							return { expression: module.memory.grow(arg(0)), type: "i32" };
						case "trap":
							return { expression: module.unreachable(), type: "void" };
						default:
							throw new Refusal(
								`\`${name}\` of memory.js is not supported yet`,
								site.start(node)
							);
					}
				};

				/**
				 * Runs a regular expression's program on a string, for `test`, `exec`
				 * (which a non-global `match` is) or `search`. A global or sticky
				 * module-level one starts at its `lastIndex` and moves it past the
				 * match, or back to 0, as `exec` does; `search` starts at 0 and leaves it.
				 * @param {string} name the regular expression
				 * @param {number} argument the string
				 * @param {"test" | "exec" | "search"} kind what the call gives
				 * @returns {Lowered} its code
				 */
				const lowerRegExpRun = (name, argument, kind) => {
					const { sticky, program } = /** @type {RegExpEntry} */ (
						regexps.get(name)
					);
					usesRegexps = true;
					usesHeap = true;
					const keeps = kind !== "search" && hasLastIndex(name);
					const lastIndex = `${prefix}${name}.lastIndex`;
					const text = addLocal(binaryen.i32);
					const slots = addLocal(binaryen.i32);
					const found = addLocal(binaryen.i32);
					// The match's slots: an `Int32Array`, its length first.
					const slot = (/** @type {number} */ index) =>
						module.i32.load(
							4 + index * 4,
							4,
							module.local.get(slots, binaryen.i32)
						);
					/** @type {ExpressionRef[]} */
					const code = [
						module.local.set(text, valueAs(argument, "string")),
						module.local.set(
							slots,
							module.call(
								`${REGEXPS_PREFIX}regexpMatch`,
								[
									module.i32.const(program),
									module.local.get(text, binaryen.i32),
									keeps
										? module.global.get(lastIndex, binaryen.i32)
										: module.i32.const(0),
									module.i32.const(sticky ? 1 : 0)
								],
								binaryen.i32
							)
						),
						module.local.set(
							found,
							module.i32.ne(slot(0), module.i32.const(-1))
						),
						keeps
							? module.global.set(
									lastIndex,
									module.select(
										module.local.get(found, binaryen.i32),
										slot(1),
										module.i32.const(0)
									)
								)
							: module.nop()
					];
					if (kind === "exec") {
						// The match takes the slots, and a reference to the text.
						usesMatches = true;
						code.push(
							module.call(
								`${MATCHES_PREFIX}matchNew`,
								[
									module.local.get(text, binaryen.i32),
									module.local.get(slots, binaryen.i32)
								],
								binaryen.i32
							)
						);
						return {
							expression: module.block(null, code, binaryen.i32),
							type: `${MATCH} | null`
						};
					}
					code.push(
						module.local.set(
							found,
							kind === "test" ? module.local.get(found, binaryen.i32) : slot(0)
						),
						module.call(
							`${HEAP_PREFIX}release`,
							[module.local.get(slots, binaryen.i32)],
							binaryen.none
						),
						module.local.get(found, binaryen.i32)
					);
					return {
						expression: module.block(null, code, binaryen.i32),
						type: kind === "test" ? "bool" : "i32"
					};
				};

				/**
				 * A string's method taking a regular expression: `search`, `match`,
				 * `replace` with a string, `split`.
				 * @param {number} node the call
				 * @param {number} object the string
				 * @param {string} property the method
				 * @param {string} name the regular expression
				 * @param {number[]} args the call's arguments
				 * @returns {Lowered} its code
				 */
				const lowerStringRegExp = (node, object, property, name, args) => {
					const entry = /** @type {RegExpEntry} */ (regexps.get(name));
					if (property === "search" && args.length === 1) {
						return lowerRegExpRun(name, object, "search");
					}
					if (property === "match" && args.length === 1 && !entry.global) {
						return lowerRegExpRun(name, object, "exec");
					}
					usesRegexps = true;
					usesHeap = true;
					const keeps = hasLastIndex(name);
					const lastIndex = `${prefix}${name}.lastIndex`;
					const program = module.i32.const(entry.program);
					const result = addLocal(binaryen.i32);
					const get = () => module.local.get(result, binaryen.i32);
					// A global one starts at 0 and ends there, as `replace` and `match` leave it.
					const reset =
						keeps && entry.global
							? module.global.set(lastIndex, module.i32.const(0))
							: module.nop();
					if (property === "match" && args.length === 1) {
						usesLists = true;
						const list = "Array<string>";
						return {
							expression: module.block(
								null,
								[
									module.local.set(
										result,
										module.call(
											`${REGEXPS_PREFIX}regexpAll`,
											[
												program,
												valueAs(object, "string"),
												module.i32.const(entry.sticky ? 1 : 0)
											],
											binaryen.i32
										)
									),
									reset,
									// No match is `null`, not an empty array.
									module.if(
										module.i32.eqz(
											module.call(
												`${ARRAYS_PREFIX}arrayLength`,
												[get()],
												binaryen.i32
											)
										),
										module.block(null, [
											releaseValue(list, get()),
											module.local.set(result, module.i32.const(0))
										])
									),
									get()
								],
								binaryen.i32
							),
							type: `${list} | null`
						};
					}
					if (property === "replace" && args.length === 2) {
						if (entry.sticky && !entry.global) {
							throw new Refusal(
								"`replace` with a sticky regular expression that is not global is not supported yet",
								site.start(node)
							);
						}
						const replacement = args[1];
						if (
							site.type(replacement) === NodeType.ArrowFunctionExpression ||
							site.type(replacement) === NodeType.FunctionExpression ||
							(site.type(replacement) === NodeType.Identifier &&
								typeAt(replacement) !== "string")
						) {
							const text = addLocal(binaryen.i32);
							const replacer = addLocal(binaryen.i64);
							// Lifted first: what it captures gets the slots the call spills.
							const setText = module.local.set(text, valueAs(object, "string"));
							const setReplacer = module.local.set(
								replacer,
								replacerOf(replacement, entry.source)
							);
							const call = spilled(
								module.call(
									`${REGEXPS_PREFIX}regexpReplaceWith`,
									[
										program,
										module.local.get(text, binaryen.i32),
										module.local.get(replacer, binaryen.i64),
										module.i32.const(entry.global ? 1 : 0),
										module.i32.const(entry.sticky ? 1 : 0)
									],
									binaryen.i32
								),
								"string"
							);
							return {
								expression: module.block(
									null,
									[
										setText,
										setReplacer,
										module.local.set(result, call.expression),
										reset,
										get()
									],
									binaryen.i32
								),
								type: "string",
								fresh: true
							};
						}
						const written =
							site.type(replacement) === NodeType.Literal
								? site.value(replacement)
								: null;
						// The program keeps no group names, which `$<name>` reads.
						if (
							NAMED_GROUP_REGEXP.test(entry.source) &&
							(typeof written !== "string" || written.includes("$<"))
						) {
							throw new Refusal(
								"`replace` naming a group, `$<name>`, is not supported yet",
								site.start(replacement)
							);
						}
						return {
							expression: module.block(
								null,
								[
									module.local.set(
										result,
										module.call(
											`${REGEXPS_PREFIX}regexpReplace`,
											[
												program,
												valueAs(object, "string"),
												valueAs(replacement, "string"),
												module.i32.const(entry.global ? 1 : 0),
												module.i32.const(entry.sticky ? 1 : 0)
											],
											binaryen.i32
										)
									),
									reset,
									get()
								],
								binaryen.i32
							),
							type: "string",
							fresh: true
						};
					}
					if (property === "split" && args.length <= 2) {
						usesLists = true;
						return {
							expression: module.call(
								`${REGEXPS_PREFIX}regexpSplit`,
								[
									program,
									valueAs(object, "string"),
									args.length === 2
										? valueAs(args[1], "i32")
										: module.i32.const(-1)
								],
								binaryen.i32
							),
							type: "Array<string>"
						};
					}
					throw notSupported(node);
				};

				/**
				 * `regexp.test(text)`: for one class, whether any unit is in it, or for a
				 * sticky `[…]*`, the run from `lastIndex` scanned and `lastIndex` moved
				 * past it; else whether `regexps.js` finds a match, from `lastIndex` for
				 * a global or sticky one, which then moves past the match or back to 0.
				 * @param {string} name the regular expression
				 * @param {number} argument the string tested
				 * @returns {Lowered} its code, a `bool`
				 */
				const lowerRegExpTest = (name, argument) => {
					const { bits, beyond, sticky } = /** @type {RegExpEntry} */ (
						regexps.get(name)
					);
					const keeps = hasLastIndex(name);
					const lastIndex = `${prefix}${name}.lastIndex`;
					const text = addLocal(binaryen.i32);
					const get = () => module.local.get(text, binaryen.i32);
					const set = module.local.set(text, valueAs(argument, "string"));
					if (bits.length === 0) return lowerRegExpRun(name, argument, "test");
					/**
					 * @param {ExpressionRef} from where to start
					 * @param {boolean} stop the membership to stop at
					 * @returns {ExpressionRef} where the scan stops
					 */
					const scan = (from, stop) => {
						usesStrings = true;
						usesScanClass = true;
						return module.call(
							SCAN_CLASS,
							[
								get(),
								from,
								module.v128.const(classTable(bits)),
								...bits.map((word) => module.i32.const(word)),
								module.i32.const(beyond ? 1 : 0),
								module.i32.const(stop ? 1 : 0)
							],
							binaryen.i32
						);
					};
					if (!sticky) {
						return {
							expression: module.block(
								null,
								[
									set,
									module.i32.lt_s(
										scan(module.i32.const(0), true),
										stringCall("stringLength", [get()])
									)
								],
								binaryen.i32
							),
							type: "bool"
						};
					}
					// A `[…]*` always matches, perhaps empty; past the end it fails and resets, as `test` does.
					if (!keeps) {
						return {
							expression: module.block(
								null,
								[set, module.i32.const(1)],
								binaryen.i32
							),
							type: "bool"
						};
					}
					const from = () => module.global.get(lastIndex, binaryen.i32);
					return {
						expression: module.block(
							null,
							[
								set,
								module.if(
									module.i32.gt_s(from(), stringCall("stringLength", [get()])),
									module.block(
										null,
										[
											module.global.set(lastIndex, module.i32.const(0)),
											module.i32.const(0)
										],
										binaryen.i32
									),
									module.block(
										null,
										[
											module.global.set(lastIndex, scan(from(), false)),
											module.i32.const(1)
										],
										binaryen.i32
									)
								)
							],
							binaryen.i32
						),
						type: "bool"
					};
				};

				/**
				 * @param {number} callee a field or an item holding a function, or a call giving one
				 * @param {string} type its type
				 * @returns {ExpressionRef} the function
				 */
				const calledValue = (callee, type) => {
					// A kept closure holds itself while it runs; one just returned is held by its call.
					const read = liveOf(callee);
					if (site.type(read) !== NodeType.CallExpression) tested.add(read);
					return valueAs(callee, type);
				};

				/**
				 * @param {number} node a call
				 * @returns {Lowered} its code and type
				 */
				const lowerCall = (node) => {
					const worked = selfReceiver(node);
					if (worked !== 0) return lowerSelfCall(node, worked);
					for (
						let i = 0;
						borrowingClasses.size > 0 &&
						i < site.fieldCount(Field.arguments, node);
						i++
					) {
						const given = liveOf(site.field(i, Field.arguments, node));
						const named =
							signatureNamed(given) ||
							facts.signatures.get(`${CLOSURE}${rangeKey(site, given)}`) ||
							functionOf(
								unwrapped(facts.types.get(rangeKey(site, given)) || null)
							);
						if (
							named !== null &&
							isBorrowing(named.returns) &&
							lentByCall(node) === null
						) {
							throw new Refusal(
								'what this returns keeps a `Borrowed<T, "a">` it is given, which only a call by the program shows: do not pass it on, call it in a loop',
								site.start(given)
							);
						}
					}
					const lowered = lowerCalled(node);
					if (
						isBorrowing(lowered.type) &&
						!isStaticCall(node) &&
						tableReceiver(node) === node
					) {
						lendReturned(node, lowered.type);
					}
					if (isStaticCall(node) && mayBorrow(lowered.type)) {
						// What it lends back is as good as what it is called with.
						const callee = site.field(0, Field.callee, node);
						const given =
							site.type(callee) === NodeType.MemberExpression
								? [site.field(0, Field.object, callee)]
								: [];
						for (let i = 0; i < site.fieldCount(Field.arguments, node); i++) {
							given.push(site.field(i, Field.arguments, node));
						}
						for (const from of given) {
							// It may lend an item back, of a list however deep.
							for (const place of [...placesOf(from), ...localsOf(from)]) {
								openState(
									place,
									null,
									site.start(node),
									false,
									-1,
									listElement(lowered.type) === null ? DEEPEST : 0
								);
							}
						}
					}
					return lowered;
				};

				/**
				 * @param {Binding} binding an owning local
				 * @returns {string} its state
				 */
				const localState = (binding) =>
					`${LOCAL}${filename}:${originOf(binding).start}:${binding.name}`;
				/**
				 * Notes that an owning local lets go of what it holds.
				 * @param {string} what how
				 * @param {Binding} binding the local
				 */
				const localGone = (what, binding) => {
					const state = localState(binding);
					if (stateLoans.every((loan) => loan.state !== state)) return;
					events.push(what + state);
					placeEvent();
				};
				/**
				 * @param {number} given an expression
				 * @returns {string[]} the state of each local it is reached through
				 */
				const localsOf = (given) => {
					const place = placeName(liveOf(given));
					if (place === null) return [];
					const root = startOf(place);
					return [
						...new Set([root, ...lentTo(root).map((from) => startOf(from))])
					].flatMap((named) => {
						const scope = scopeOf(named);
						const binding = scope === null ? undefined : scope.get(named);
						if (binding === undefined || binding.global !== null) return [];
						const state = localState(binding);
						notePlace(state, binding.type);
						return named === "this" ? [] : [state];
					});
				};

				// Whether `map.set(k, x)` after `x = map.get(k)` found none is being lowered.
				let inserting = false;
				// What each local borrowed of a field stands for, by its binding, and of
				// those the ones it is itself, not only reached through.
				/** @type {Map<Binding, Set<string>>} */
				const boundPlaces = new Map();
				/** @type {Map<Binding, Set<string>>} */
				const boundOwn = new Map();
				/**
				 * @param {Binding} binding a local given a borrow
				 * @param {number} given what it is given
				 */
				const bindPlaces = (binding, given) => {
					const origin = originOf(binding);
					for (const [places, isOwn] of /** @type {const} */ ([
						[boundPlaces, false],
						[boundOwn, true]
					])) {
						places.set(
							origin,
							new Set([
								...(places.get(origin) || []),
								...placesOf(given, 0, isOwn)
							])
						);
					}
				};
				/**
				 * @param {number} given an expression
				 * @param {number=} items how deep in it an item is meant, `0` for itself
				 * @param {boolean=} isOwn whether what holds the field is left out
				 * @returns {string[]} the state of each field or module object it is reached through, a `[]` for each list an item is read of
				 */
				const placesOf = (given, items = 0, isOwn = false) => {
					const node = bareOf(given);
					switch (site.type(node)) {
						case NodeType.ConditionalExpression:
							return [
								...placesOf(
									site.field(0, Field.consequent, node),
									items,
									isOwn
								),
								...placesOf(site.field(0, Field.alternate, node), items, isOwn)
							];
						case NodeType.LogicalExpression:
							return [
								...placesOf(site.field(0, Field.left, node), items, isOwn),
								...placesOf(site.field(0, Field.right, node), items, isOwn)
							];
						case NodeType.AssignmentExpression:
							return placesOf(site.field(0, Field.left, node), items, isOwn);
						case NodeType.Identifier: {
							const scope = scopeOf(site.name(node));
							if (scope === null) {
								const type = facts.types.get(rangeKey(site, node)) || null;
								if (
									type === null ||
									!globals.has(site.name(node)) ||
									!isFreed(itemTypeOf(type))
								) {
									return [];
								}
								const state = `${PLACE}${prefix}${site.name(node)}`;
								notePlace(state, type);
								return [itemsOfPlace(state, items)];
							}
							const binding = /** @type {Binding} */ (
								scope.get(site.name(node))
							);
							return [
								...((isOwn ? boundOwn : boundPlaces).get(originOf(binding)) ||
									[])
							].map((place) => itemsOfPlace(place, items));
						}
						case NodeType.MemberExpression: {
							const object = site.field(0, Field.object, node);
							if (site.flag(Flag.computed, node)) {
								return placesOf(object, items + 1, isOwn);
							}
							const type = facts.types.get(rangeKey(site, object)) || null;
							const field = site.name(site.field(0, Field.property, node));
							return [
								...(isOwn ? [] : placesOf(object)),
								...placesIn(type, field).map((place) =>
									itemsOfPlace(place, items)
								)
							];
						}
						default: {
							const receiver = tableReceiver(node);
							return receiver === node
								? []
								: placesOf(
										receiver,
										lendsEntry(node) ? items + 1 : items,
										isOwn
									);
						}
					}
				};
				/**
				 * Notes that an item of a list or map is let go of, which a borrow of it
				 * somewhere else may not outlive.
				 * @param {number} container the list or map
				 */
				const freesItem = (container) => {
					const type = facts.types.get(rangeKey(site, container)) || null;
					if (!isFreed(itemTypeOf(type))) return;
					const places = placesOf(container, 1, true);
					const root = placeName(liveOf(container));
					// A local's own list, or one a parameter lends.
					if (
						places.length === 0 &&
						root !== null &&
						!root.includes(".") &&
						root !== "this"
					) {
						const scope = scopeOf(root);
						const binding = scope === null ? undefined : scope.get(root);
						if (binding !== undefined && binding.mode === "own") {
							places.push(
								...localsOf(container).map((state) => itemsOfPlace(state, 1))
							);
							if (places.length === 0) return;
						}
					}
					if (places.length === 0) {
						places.push(
							String(
								withoutCells(unwrapped(/** @type {string} */ (type)) || type)
							)
						);
					}
					for (const place of places) {
						events.push(
							(place.startsWith(PLACE) || place.startsWith(LOCAL)
								? FREES_PLACE
								: FREES_ITEMS) + place
						);
						placeEvent();
					}
				};
				// Where each item written where none was starts, once one is looked for.
				/** @type {Set<number> | null} */
				let appended = null;
				/**
				 * @param {number} target an item written, `list[at]`
				 * @returns {boolean} whether the statement before told that the list has none there, `const known = list[at]; if (known === undefined) list[at] = …;` or `if (at < list.length) return …; list[at] = …;`
				 */
				const isAppended = (target) => {
					if (appended === null) {
						/** @type {Set<number>} */
						const found = new Set();
						const textOf = (/** @type {number} */ node) =>
							code.slice(site.start(node), site.end(node));
						/**
						 * @param {number} given a statement
						 * @returns {number} it, or the first of a block
						 */
						const firstOf = (given) =>
							site.type(given) === NodeType.BlockStatement &&
							site.fieldCount(Field.body, given) > 0
								? site.field(0, Field.body, given)
								: given;
						/**
						 * @param {number} given a statement
						 * @returns {number} the item it writes, `0` for none
						 */
						const written = (given) => {
							const statement = firstOf(given);
							let store =
								site.type(statement) === NodeType.ExpressionStatement
									? site.field(0, Field.expression, statement)
									: site.type(statement) === NodeType.ReturnStatement
										? site.field(0, Field.argument, statement)
										: 0;
							while (
								store !== 0 &&
								site.type(store) === NodeType.ParenthesizedExpression
							) {
								store = site.field(0, Field.expression, store);
							}
							if (
								store === 0 ||
								site.type(store) !== NodeType.AssignmentExpression ||
								site.textOf(Part.operator, store) !== "="
							) {
								return 0;
							}
							const left = site.field(0, Field.left, store);
							// What another call makes could have filled the item itself.
							const made = site.field(0, Field.right, store);
							return (site.type(made) === NodeType.NewExpression ||
								(site.type(made) === NodeType.CallExpression &&
									site.fieldCount(Field.arguments, made) === 0 &&
									site.type(site.field(0, Field.callee, made)) ===
										NodeType.Identifier &&
									!lookupLocal(
										site.name(site.field(0, Field.callee, made))
									))) &&
								site.type(left) === NodeType.MemberExpression &&
								site.flag(Flag.computed, left) &&
								site.type(site.field(0, Field.property, left)) ===
									NodeType.Identifier &&
								isPlainPlace(site.field(0, Field.object, left))
								? left
								: 0;
						};
						/**
						 * @param {number} node an expression
						 * @returns {boolean} whether it is a name or field read of one, which gives the same list twice
						 */
						const isPlainPlace = (node) =>
							site.type(node) === NodeType.Identifier ||
							site.type(node) === NodeType.ThisExpression ||
							(site.type(node) === NodeType.MemberExpression &&
								!site.flag(Flag.computed, node) &&
								isPlainPlace(site.field(0, Field.object, node)) &&
								placesIn(
									facts.types.get(
										rangeKey(site, site.field(0, Field.object, node))
									) || null,
									site.name(site.field(0, Field.property, node))
								).length > 0);
						/**
						 * @param {number} given a statement
						 * @returns {boolean} whether it ends in a `return` or `throw`
						 */
						const leaves = (given) => {
							let last = given;
							while (
								site.type(last) === NodeType.BlockStatement &&
								site.fieldCount(Field.body, last) > 0
							) {
								last = site.field(
									site.fieldCount(Field.body, last) - 1,
									Field.body,
									last
								);
							}
							return (
								site.type(last) === NodeType.ReturnStatement ||
								site.type(last) === NodeType.ThrowStatement
							);
						};
						/**
						 * @param {number} first a statement
						 * @param {number} second the one after it
						 */
						const learn = (first, second) => {
							// `const known = list[at]; if (known === undefined) list[at] = …;`
							if (
								site.type(first) === NodeType.VariableDeclaration &&
								site.fieldCount(Field.declarations, first) === 1 &&
								site.type(second) === NodeType.IfStatement
							) {
								const declarator = site.field(0, Field.declarations, first);
								const init = site.field(0, Field.init, declarator);
								const test = site.field(0, Field.test, second);
								const left = written(site.field(0, Field.consequent, second));
								if (
									left !== 0 &&
									init !== 0 &&
									textOf(init) === textOf(left) &&
									site.type(test) === NodeType.BinaryExpression &&
									site.textOf(Part.operator, test) === "===" &&
									isUndefined(site.field(0, Field.right, test)) &&
									textOf(site.field(0, Field.left, test)) ===
										textOf(site.field(0, Field.id, declarator))
								) {
									found.add(site.start(left));
								}
							}
							// `if (at < list.length) return …; list[at] = …;`
							const left = written(second);
							if (
								left !== 0 &&
								site.type(first) === NodeType.IfStatement &&
								site.field(0, Field.alternate, first) === 0 &&
								leaves(site.field(0, Field.consequent, first)) &&
								textOf(site.field(0, Field.test, first)) ===
									`${textOf(site.field(0, Field.property, left))} < ${textOf(site.field(0, Field.object, left))}.length`
							) {
								found.add(site.start(left));
							}
						};
						/**
						 * @param {number} node a node
						 */
						const visit = (node) => {
							if (site.type(node) === NodeType.BlockStatement) {
								const count = site.fieldCount(Field.body, node);
								for (let i = 1; i < count; i++) {
									learn(
										site.field(i - 1, Field.body, node),
										site.field(i, Field.body, node)
									);
								}
							}
							for (const child of site.children(node)) visit(child);
						};
						visit(fn);
						appended = found;
					}
					return appended.has(site.start(target));
				};
				/**
				 * Notes that what a field holds is let go of, as it is given another.
				 * @param {number} target the field, or an item
				 */
				const freesPlace = (target) => {
					if (site.flag(Flag.computed, target)) {
						if (!isAppended(target)) {
							freesItem(site.field(0, Field.object, target));
						}
						return;
					}
					const object = site.field(0, Field.object, target);
					// Only the constructor itself can have borrowed of a new `this`.
					if (
						name === `${thisType}.constructor` &&
						site.type(object) === NodeType.ThisExpression
					) {
						const field = site.name(site.field(0, Field.property, target));
						for (const place of placesIn(thisType, field)) {
							events.push(LETS_GO + place);
							placeEvent();
						}
						return;
					}
					if (isFilled(target)) return;
					for (const place of placesIn(
						facts.types.get(rangeKey(site, object)) || null,
						site.name(site.field(0, Field.property, target))
					)) {
						for (const loan of lentApart(object)) {
							loan.skipped.push(events.length);
						}
						events.push(FREES_PLACE + place);
						placeEvent();
					}
				};
				/**
				 * @param {number} object what a field written is of
				 * @returns {StateLoan[]} each borrow a `const` keeps of another local's own instance, which that write lets go of nothing of
				 */
				const lentApart = (object) => {
					const written = soleOwner(object);
					if (written === null) return [];
					return heldStates
						.filter(({ binding }) => {
							const lender = lentOf.get(binding.start);
							return lender !== undefined && lender !== written.start;
						})
						.map(({ loan }) => loan);
				};
				/**
				 * @param {number} node an expression
				 * @returns {Binding | null} the `const` of this function it names that alone owns its instance, `null` for anything else
				 */
				const soleOwner = (node) => {
					if (
						site.type(node) !== NodeType.Identifier ||
						!lookupLocal(site.name(node))
					) {
						return null;
					}
					const binding = lookup(site.name(node), node);
					return constStarts.has(binding.start) &&
						binding.owned &&
						binding.mode === "own" &&
						!isShared(binding.type)
						? binding
						: null;
				};
				/**
				 * Tells whose instance a `const` borrows from: a method's result, which
				 * its receiver holds, or a place in one.
				 * @param {number} given what it is given
				 * @returns {number | null} where the owner is declared, `null` where that is not known
				 */
				const lenderOf = (given) => {
					let node = liveOf(given);
					if (site.type(node) === NodeType.CallExpression) {
						const callee = site.field(0, Field.callee, node);
						if (
							site.type(callee) !== NodeType.MemberExpression ||
							site.flag(Flag.computed, callee)
						) {
							return null;
						}
						for (let i = 0; i < site.fieldCount(Field.arguments, node); i++) {
							const type = facts.types.get(
								rangeKey(site, site.field(i, Field.arguments, node))
							);
							if (!type || (!isText(type) && mayBorrow(type))) return null;
						}
						node = site.field(0, Field.object, callee);
						const type = facts.types.get(rangeKey(site, node));
						const method = site.name(site.field(0, Field.property, callee));
						if (!type || methodOf(type, method) === null) return null;
					}
					while (site.type(node) === NodeType.MemberExpression) {
						node = site.field(0, Field.object, node);
					}
					if (
						site.type(node) === NodeType.Identifier &&
						lookupLocal(site.name(node))
					) {
						const lender = lentOf.get(lookup(site.name(node), node).start);
						if (lender !== undefined) return lender;
					}
					const owner = soleOwner(node);
					return owner !== null && ownsAlone(owner.type) ? owner.start : null;
				};

				// Each new array a call works on in place, by its expression: the local holding it.
				/** @type {Map<number, number>} */
				const workedOn = new Map();

				/**
				 * @param {number} node an expression
				 * @returns {number} the array it is a `sort` or `reverse` of, which it gives back, `0` for anything else
				 */
				const selfReceiver = (node) => {
					if (site.type(node) !== NodeType.CallExpression) return 0;
					const callee = site.field(0, Field.callee, node);
					if (
						site.type(callee) !== NodeType.MemberExpression ||
						site.flag(Flag.computed, callee) ||
						!/^(?:sort|reverse)$/.test(
							site.name(site.field(0, Field.property, callee))
						)
					) {
						return 0;
					}
					const object = site.field(0, Field.object, callee);
					const type = facts.types.get(rangeKey(site, object));
					return type !== undefined &&
						type !== null &&
						listElement(unwrapped(type)) !== null
						? object
						: 0;
				};

				/**
				 * @param {number} node an expression giving an array
				 * @returns {boolean} whether it makes a new one, that nothing else names
				 */
				const makesArray = (node) =>
					site.type(node) === NodeType.ArrayExpression ||
					(site.type(node) === NodeType.CallExpression &&
						!isStaticCall(node) &&
						(selfReceiver(node) === 0
							? tableReceiver(node) === node
							: makesArray(selfReceiver(node))));

				/**
				 * `items.sort(…)` or `items.reverse()`: done in place, then the array
				 * itself, a new one the caller's, another lent.
				 * @param {number} node the call
				 * @param {number} object the array
				 * @returns {Lowered} it
				 */
				const lowerSelfCall = (node, object) => {
					const type = /** @type {string} */ (unwrapped(typeAt(object)));
					if (!makesArray(object)) {
						const { expression } = lowerCalled(node);
						return {
							expression: module.block(
								null,
								[expression, valueAs(object, type)],
								binaryen.i32
							),
							type
						};
					}
					const made = addLocal(binaryen.i32);
					const given = addLocal(binaryen.i32);
					unwound(made, type);
					const value = module.local.set(made, ownedValue(object, type));
					workedOn.set(object, made);
					const { expression } = lowerCalled(node);
					return {
						expression: module.block(
							null,
							[
								value,
								expression,
								module.local.set(given, module.local.get(made, binaryen.i32)),
								module.local.set(made, module.i32.const(0)),
								module.local.get(given, binaryen.i32)
							],
							binaryen.i32
						),
						type
					};
				};

				/**
				 * @param {number} node a call
				 * @returns {Lowered} it, but for what gives back the array it works on
				 */
				const lowerCalled = (node) => {
					const callee = site.field(0, Field.callee, node);
					const count = site.fieldCount(Field.arguments, node);
					/** @type {number[]} */
					const args = [];
					for (let i = 0; i < count; i++) {
						args.push(site.field(i, Field.arguments, node));
					}
					// No code reads a left-out field, so emptying one does nothing.
					if (
						count === 0 &&
						site.type(callee) === NodeType.MemberExpression &&
						!site.flag(Flag.computed, callee) &&
						site.name(site.field(0, Field.property, callee)) === "clear" &&
						leftOutField(site.field(0, Field.object, callee)) !== null
					) {
						return { expression: module.nop(), type: "void" };
					}
					if (site.type(callee) === NodeType.Super) {
						// `super(…)`: the base's constructor runs on this instance.
						const parent = /** @type {string} */ (
							programParents.get(/** @type {string} */ (thisType))
						);
						const constructorName = methodOf(parent, "constructor");
						if (constructorName === null) {
							return { expression: module.nop(), type: "void" };
						}
						const constructor = /** @type {Signature} */ (
							programMethods.get(constructorName)
						);
						for (const [i, lifetime] of (isBorrowing(parent)
							? constructor.outlives || []
							: []
						).entries()) {
							if (lifetime === null || i >= args.length) continue;
							const kept = liveOf(args[i]);
							if (isOutliving(kept)) {
								if (
									constructor.modes[i] === "borrowMut" &&
									site.type(kept) === NodeType.Identifier
								) {
									keptMutably.push(kept);
								}
								continue;
							}
							borrowError(
								"E0621",
								'explicit lifetime required in the type of what `super` keeps: a parameter typed `Borrowed<T, "a">`',
								args[i]
							);
						}
						return {
							expression: module.call(
								methodName(constructorName),
								[
									module.local.get(0, binaryen.i32),
									// One it leaves out is passed as a call leaving it out passes it.
									...(args.length < constructor.parameters.length ||
									constructor.parameters.some(
										(type, i) =>
											isFunctionType(type) ||
											// What the base keeps moves out of what is passed; what it writes is lent so.
											(isOwned(type) && constructor.modes[i] !== "borrow")
									)
										? argumentsOf(args, constructor, [])
										: args.map((arg, i) =>
												valueAs(
													arg,
													/** @type {string} */ (constructor.parameters[i])
												)
											))
								],
								binaryen.none
							),
							type: "void"
						};
					}
					// A field, an item or a call's result holding a function value,
					// `S._parseError(…)`, `all[i](…)` or `get()(…)`: through the table.
					const calleeType =
						site.type(callee) === NodeType.MemberExpression ||
						site.type(callee) === NodeType.CallExpression
							? facts.types.get(rangeKey(site, callee))
							: undefined;
					if (
						calleeType !== undefined &&
						calleeType !== null &&
						functionOf(unwrapped(calleeType)) !== null
					) {
						const held = calleeType;
						const value = addLocal(binaryen.i64);
						const call = callValue(
							site.type(callee) === NodeType.MemberExpression &&
								!site.flag(Flag.computed, callee)
								? site.name(site.field(0, Field.property, callee))
								: "this function",
							/** @type {string} */ (unwrapped(held)),
							() => module.local.get(value, binaryen.i64),
							args,
							node
						);
						return {
							...call,
							expression: module.block(
								null,
								[
									module.local.set(value, calledValue(callee, held)),
									// An absent one, a host's it left out, stops the program, as
									// JavaScript throws.
									module.if(
										module.i64.eq(
											module.local.get(value, binaryen.i64),
											module.i64.const(ABSENT_FUNCTION)
										),
										module.unreachable()
									),
									call.expression
								],
								wasmType(call.type, binaryen)
							)
						};
					}
					// A namespace's function, `modes.initial(t)`, is called by its name.
					const namespaced =
						site.type(callee) === NodeType.MemberExpression &&
						!site.flag(Flag.computed, callee) &&
						site.type(site.field(0, Field.object, callee)) ===
							NodeType.Identifier &&
						!facts.classes.has(
							site.name(site.field(0, Field.object, callee))
						) &&
						!lookupLocal(site.name(site.field(0, Field.object, callee)))
							? `${site.name(site.field(0, Field.object, callee))}.${site.name(
									site.field(0, Field.property, callee)
								)}`
							: null;
					// `Number.parseInt` and `Number.parseFloat` are the global functions.
					const global =
						namespaced === "Number.parseInt" ||
						namespaced === "Number.parseFloat"
							? namespaced.slice(7)
							: null;
					consumeStatic(callee);
					// An `@overload` copy the checker chose: its constants are not passed.
					const chosen = facts.calls.get(
						`${within === undefined ? "" : `${within.name}@`}${rangeKey(site, node)}`
					);
					if (chosen !== undefined) {
						const copy = /** @type {Specialization} */ (copyNamed(chosen));
						const copied = /** @type {Signature} */ (
							facts.signatures.get(chosen)
						);
						if (copied.parameters.includes(null) || copied.returns === null) {
							throw new Refusal(
								`\`${chosen}\` is left out: it needs a type for each parameter and for what it returns`,
								site.start(node)
							);
						}
						const returnType = copied.returns;
						// A copy another file declares is called under that file's prefix.
						const origin = facts.origins.get(chosen);
						return {
							expression: module.call(
								origin === undefined
									? prefix + chosen
									: /** @type {string} */ (filePrefixes.get(origin.filename)) +
											origin.name,
								argumentsOf(
									copy.positions
										.filter((place) => place < count)
										.map((place) => args[place]),
									copied,
									[]
								),
								wasmType(returnType, binaryen)
							),
							type: returnType,
							fresh: isText(returnType) || isBoxed(returnType)
						};
					}
					if (
						site.type(callee) === NodeType.Identifier ||
						global !== null ||
						(namespaced !== null && functions.has(namespaced))
					) {
						const written =
							global !== null
								? global
								: namespaced === null
									? lenderNamed(callee) || site.name(callee)
									: namespaced;
						const isAlias =
							namespaced === null && written !== site.name(callee);
						// `decode(…)` of `const decode = decodeEntities` calls that function.
						const name =
							facts.aliases.has(written) && !lookupLocal(written)
								? /** @type {string} */ (facts.aliases.get(written))
								: written;
						const named =
							!isAlias && lookupLocal(name) ? lookup(name, callee) : null;
						if (named !== null && named.closure !== undefined) {
							consumeOnce(named, node);
							return lowerClosureCall(named, args, node);
						}
						if (named !== null && functionOf(named.type) !== null) {
							consumeOnce(named, node);
							return lowerValueCall(named, args, node);
						}
						// `(F) | undefined`, tested first: absent, it stops the program, as JavaScript throws.
						if (named !== null && functionOf(unwrapped(named.type)) !== null) {
							consumeOnce(named, node);
							const read = () => module.local.get(named.index, binaryen.i64);
							const call = callValue(
								named.name,
								/** @type {string} */ (unwrapped(named.type)),
								read,
								args,
								node
							);
							return {
								...call,
								expression: module.block(
									null,
									[
										module.if(
											module.i64.eq(read(), module.i64.const(ABSENT_FUNCTION)),
											module.unreachable()
										),
										call.expression
									],
									wasmType(call.type, binaryen)
								)
							};
						}
						// `parentAt(0)` of module state holding a function: none yet stops the program.
						const kept =
							named === null && !facts.signatures.has(name)
								? unwrapped(globals.get(name) || null)
								: null;
						if (functionOf(kept) !== null) {
							const read = () =>
								module.global.get(globalName(name), binaryen.i64);
							const call = callValue(
								name,
								/** @type {string} */ (kept),
								read,
								args,
								node
							);
							return {
								...call,
								expression: module.block(
									null,
									[
										module.if(
											module.i64.eq(read(), module.i64.const(ABSENT_FUNCTION)),
											module.unreachable()
										),
										call.expression
									],
									wasmType(call.type, binaryen)
								)
							};
						}
						const intrinsic = intrinsics.get(name);
						if (intrinsic !== undefined && !lookupLocal(name)) {
							return lowerIntrinsic(intrinsic, args, node);
						}
						const runtimeName = runtimeImports.get(name);
						const runtime = facts.signatures.get(name);
						// A function with no signature was left out.
						for (const signed of [runtime, facts.signatures.get(name)]) {
							if (
								signed !== undefined &&
								(signed.returns === null || signed.parameters.includes(null)) &&
								!lookupLocal(name)
							) {
								throw new Refusal(
									`\`${name}\` is left out: it needs a type for each parameter and for what it returns`,
									site.start(node)
								);
							}
						}
						if (
							runtimeName !== undefined &&
							runtime !== undefined &&
							!lookupLocal(name)
						) {
							const returnType = /** @type {string} */ (runtime.returns);
							// Another program file's function lends, moves and returns as its signature says.
							if (programImports.has(name)) {
								if (!passes(count, runtime)) {
									throw arityError(name, runtime, node);
								}
								if (
									runtime.parameters.some(
										(type) => functionOf(unwrapped(type)) !== null
									)
								) {
									return spilledCall(
										argumentsOf(args, runtime, []),
										runtime.parameters,
										(values) =>
											module.call(
												runtimeName,
												values,
												wasmType(returnType, binaryen)
											),
										returnType
									);
								}
								return calledFor(
									runtimeName,
									module.call(
										runtimeName,
										argumentsOf(args, runtime, []),
										wasmType(returnType, binaryen)
									),
									returnType
								);
							}
							return {
								expression: module.call(
									runtimeName,
									args.map((arg, i) =>
										valueAs(arg, /** @type {string} */ (runtime.parameters[i]))
									),
									wasmType(returnType, binaryen)
								),
								type: returnType
							};
						}
						const called = facts.signatures.get(name);
						if (called !== undefined && functions.has(name)) {
							if (!passes(count, called)) throw arityError(name, called, node);
							const returnType = /** @type {string} */ (called.returns);
							const wasm = wasmType(returnType, binaryen);
							if (
								called.parameters.some(
									(type) => functionOf(unwrapped(type)) !== null
								)
							) {
								// What it is given may call back a closure reading this function's slots.
								return spilledCall(
									argumentsOf(args, called, []),
									called.parameters,
									(values) => module.call(prefix + name, values, wasm),
									returnType
								);
							}
							return calledFor(
								prefix + name,
								module.call(prefix + name, argumentsOf(args, called, []), wasm),
								returnType
							);
						}
						if (name === "BigInt" && count === 1) {
							const operand = operandOf(args[0]);
							if (operand.literal) {
								return { expression: operand.emit("i64"), type: "i64" };
							}
							if (SMALL_INTEGER_BITS.has(operand.type)) {
								const value = operand.emit(operand.type);
								return {
									expression: UNSIGNED.has(operand.type)
										? module.i64.extend_u(value)
										: module.i64.extend_s(value),
									type: "i64"
								};
							}
							if (operand.type === "i64" || operand.type === "u64") {
								return { expression: operand.emit(operand.type), type: "i64" };
							}
						}
						if (name === "String" && count === 1) {
							return stringOf(args[0], node);
						}
						// `Boolean(x)`: whether JavaScript reads `x` as true.
						if (name === "Boolean" && count === 1) {
							return { expression: truthOf(args[0]), type: "bool" };
						}
						if (name === "parseInt" && (count === 1 || count === 2)) {
							usesNumerals = true;
							return {
								expression: module.call(
									`${NUMERALS_PREFIX}parseInteger`,
									[
										valueAs(args[0], "string"),
										count === 2 ? valueAs(args[1], "i32") : module.i32.const(0)
									],
									binaryen.f64
								),
								type: "f64"
							};
						}
						if ((name === "isNaN" || name === "isFinite") && count === 1) {
							return numberTest(name, args[0]);
						}
						// Text read as a number, exactly as JavaScript reads it.
						if (
							(name === "parseFloat" && count === 1) ||
							(name === "Number" && count === 1 && typeAt(args[0]) === "string")
						) {
							usesNumerals = true;
							return {
								expression: module.call(
									`${NUMERALS_PREFIX}${
										name === "Number" ? "stringToNumber" : "parseDecimal"
									}`,
									[valueAs(args[0], "string")],
									binaryen.f64
								),
								type: "f64"
							};
						}
						if (name === "Number" && count === 1) {
							const type = typeAt(args[0]);
							if (type === "i64" || type === "u64") {
								const value = valueAs(args[0], type);
								return {
									expression:
										type === "u64"
											? module.f64.convert_u.i64(value)
											: module.f64.convert_s.i64(value),
									type: "f64"
								};
							}
							return { expression: valueAs(args[0], "f64"), type: "f64" };
						}
						throw notSupported(node);
					}
					if (
						site.type(callee) !== NodeType.MemberExpression ||
						site.flag(Flag.computed, callee)
					) {
						throw notSupported(node);
					}
					const object = site.field(0, Field.object, callee);
					const owner =
						site.type(object) === NodeType.Identifier ? site.name(object) : "";
					const property = site.name(site.field(0, Field.property, callee));
					// `update.call(self, …)` of a function value: `self` its first argument.
					const valueBinding =
						property === "call" && owner !== "" && lookupLocal(owner)
							? lookup(owner, object)
							: null;
					if (
						valueBinding !== null &&
						functionOf(unwrapped(valueBinding.type)) !== null
					) {
						consumeOnce(valueBinding, node);
						const read = () =>
							module.local.get(valueBinding.index, binaryen.i64);
						const call = callValue(
							owner,
							/** @type {string} */ (unwrapped(valueBinding.type)),
							read,
							args,
							node
						);
						return {
							...call,
							expression: module.block(
								null,
								[
									module.if(
										module.i64.eq(read(), module.i64.const(ABSENT_FUNCTION)),
										module.unreachable()
									),
									call.expression
								],
								wasmType(call.type, binaryen)
							)
						};
					}
					// `fn.call(self, …)`: a function declared `@this {C}`, `self` lent first.
					const bound = property === "call" ? boundThis(owner) : null;
					if (bound !== null && functions.has(owner) && count > 0) {
						const called = /** @type {Signature} */ (
							facts.signatures.get(owner)
						);
						if (!passes(count - 1, called)) {
							throw arityError(owner, called, node);
						}
						/** @type {{ index: number, name: string, kind: string }[]} */
						const lent = [];
						const self = lendValue(
							args[0],
							bound,
							called.mutatesThis ? "borrowMut" : "borrow",
							lent
						);
						const returnType = /** @type {string} */ (called.returns);
						return {
							expression: module.call(
								prefix + owner,
								[self, ...argumentsOf(args.slice(1), called, lent)],
								wasmType(returnType, binaryen)
							),
							type: returnType,
							fresh: isText(returnType) || isBoxed(returnType)
						};
					}
					if (owner === "Array" && property === "from" && count === 2) {
						const items = args[0];
						const listedItems = listElement(typeAt(items));
						if (
							listedItems === null ||
							(site.type(args[1]) !== NodeType.ArrowFunctionExpression &&
								site.type(args[1]) !== NodeType.FunctionExpression)
						) {
							throw new Refusal(
								"`Array.from` maps an array with a callback written in place only yet",
								site.start(node)
							);
						}
						return lowerArrayCallback(
							node,
							items,
							typeAt(items),
							listedItems,
							"map",
							args[1]
						);
					}
					const written = facts.types.get(rangeKey(site, object));
					// What may be `undefined` is called on as what it holds, as `unwrap` reads it.
					const held =
						typeof written === "string" ? optionalBase(written) : null;
					const receiver = held === null ? written : held;
					const listed = receiver === undefined ? null : listElement(receiver);
					const callback = count === 1 ? args[0] : 0;
					if (
						listed !== null &&
						CALLBACK_METHODS.has(property) &&
						(site.type(callback) === NodeType.ArrowFunctionExpression ||
							site.type(callback) === NodeType.FunctionExpression ||
							(site.type(callback) === NodeType.Identifier &&
								!lookupLocal(site.name(callback)) &&
								functions.has(site.name(callback))))
					) {
						return lowerArrayCallback(
							node,
							object,
							/** @type {string} */ (receiver),
							listed,
							property,
							callback
						);
					}
					if (
						receiver !== undefined &&
						receiver !== null &&
						(ARRAY_ELEMENTS.has(receiver) || listed !== null) &&
						(property === "fill" ||
							property === "copyWithin" ||
							(property === "set" && ARRAY_ELEMENTS.has(receiver)))
					) {
						return lowerFillOrSet(node, object, receiver, property, args);
					}
					if (
						listed !== null &&
						(property === "includes" ||
							property === "indexOf" ||
							property === "lastIndexOf" ||
							property === "splice" ||
							property === "slice")
					) {
						return lowerArraySearch(
							node,
							object,
							/** @type {string} */ (receiver),
							listed,
							property,
							args
						);
					}
					if (
						listed !== null &&
						(property === "concat" ||
							property === "join" ||
							property === "reverse" ||
							property === "shift" ||
							property === "sort" ||
							property === "unshift")
					) {
						return lowerArrayMethod(
							node,
							object,
							/** @type {string} */ (receiver),
							listed,
							property,
							args
						);
					}
					if (listed !== null && (property === "push" || property === "pop")) {
						usesLists = true;
						const array = addLocal(binaryen.i32);
						const get = () => module.local.get(array, binaryen.i32);
						const lent = lendWorked(object, /** @type {string} */ (receiver));
						if (property === "push") {
							return {
								expression: module.block(
									null,
									[
										module.local.set(array, lent),
										...args.map((arg) => pushItem(get(), arg, listed)),
										module.call(
											`${ARRAYS_PREFIX}arrayLength`,
											[get()],
											binaryen.i32
										)
									],
									binaryen.i32
								),
								type: "i32"
							};
						}
						if (property === "pop" && count === 0) {
							writesItems(object);
							const popped = loadAt(
								listed,
								module.call(
									`${ARRAYS_PREFIX}arrayPop`,
									[get(), module.i32.const(slotOf(listed))],
									binaryen.i32
								)
							);
							// The item moves out: a string comes with its reference, an owner
							// whole; an empty array of owners gives none, the null pointer.
							return {
								expression: module.block(
									null,
									[
										module.local.set(array, lent),
										isOwned(listed) && optionalBase(listed) === null
											? module.if(
													module.call(
														`${ARRAYS_PREFIX}arrayLength`,
														[get()],
														binaryen.i32
													),
													popped,
													module.i32.const(0)
												)
											: popped
									],
									wasmType(listed, binaryen)
								),
								type: listed,
								fresh: isText(listed) || isBoxed(listed)
							};
						}
						throw notSupported(node);
					}
					if (
						receiver !== undefined &&
						receiver !== null &&
						facts.hosts.has(receiver)
					) {
						const member =
							/** @type {Map<string, import("./typecheck").HostMember>} */ (
								facts.hosts.get(receiver)
							).get(property);
						if (
							member === undefined ||
							member.parameters === null ||
							count > member.parameters.length
						) {
							throw notSupported(node);
						}
						const parameters = member.parameters;
						const { name } = hostImport("call", receiver, property);
						const returns = /** @type {string} */ (member.returns);
						if (isText(returns) || boxedOf(unwrapped(returns)) !== null) {
							usesStrings = true;
						}
						return {
							expression: hostCall(name, member, [
								valueAs(object, receiver),
								// How many the call passes: the host's callback sees no more.
								module.i32.const(count),
								...parameters.map((type, i) =>
									i < count
										? valueAs(args[i], /** @type {string} */ (type))
										: absentArgument(/** @type {string} */ (type))
								)
							]),
							type: returns,
							fresh: isText(returns)
						};
					}
					const tested = regexpOf(object);
					if (tested !== null && property === "test" && count === 1) {
						return lowerRegExpTest(tested, args[0]);
					}
					if (tested !== null && property === "exec" && count === 1) {
						return lowerRegExpRun(tested, args[0], "exec");
					}
					// A string's method taking a regular expression.
					const pattern =
						receiver === "string" && count > 0 ? regexpOf(args[0]) : null;
					if (pattern !== null) {
						return lowerStringRegExp(node, object, property, pattern, args);
					}
					const tableKey = receiver === undefined ? null : keyOf(receiver);
					if (tableKey !== null) {
						return lowerTableCall(
							node,
							object,
							/** @type {string} */ (receiver),
							property,
							args
						);
					}
					if (receiver === "string") {
						const text = valueAs(object, "string");
						const argument = (
							/** @type {number} */ i,
							/** @type {string} */ type,
							/** @type {number} */ fallback
						) =>
							i < count ? valueAs(args[i], type) : module.i32.const(fallback);
						switch (property) {
							case "charCodeAt": {
								const read = (
									/** @type {ExpressionRef} */ from,
									/** @type {ExpressionRef} */ at
								) => stringCall("stringCharCodeAt", [from, at]);
								return {
									expression: isCareful
										? checkedCall(
												read,
												[text, argument(0, "i32", 0)],
												// Past either end it is `NaN`, no integer.
												(from, at) =>
													module.i32.ge_u(
														at(),
														stringCall("stringLength", [from()])
													)
											)
										: read(text, argument(0, "i32", 0)),
									type: "i32"
								};
							}
							case "slice":
								return {
									expression: stringCall("stringSlice", [
										text,
										argument(0, "i32", 0),
										argument(1, "i32", TO_END)
									]),
									type: "string",
									fresh: true
								};
							case "indexOf":
								return {
									expression: indexOf(
										text,
										argument(0, "string", 0),
										argument(1, "i32", 0)
									),
									type: "i32"
								};
							case "startsWith":
								return {
									expression: stringCall("stringStartsWith", [
										text,
										argument(0, "string", 0),
										argument(1, "i32", 0)
									]),
									type: "bool"
								};
							case "includes":
								return {
									expression: module.i32.ne(
										indexOf(
											text,
											argument(0, "string", 0),
											argument(1, "i32", 0)
										),
										module.i32.const(-1)
									),
									type: "bool"
								};
							case "toLowerCase":
								return {
									expression: caseMapped("toLowerCase", text),
									type: "string",
									fresh: true
								};
							case "split":
								return lowerSplit(text, valueAs(args[0], "string"));
							case "codePointAt": {
								// `-1` past the end is `undefined`.
								const point = addLocal(binaryen.i32);
								const read = () => module.local.get(point, binaryen.i32);
								return {
									expression: module.block(
										null,
										[
											module.local.set(
												point,
												stringCall("stringCodePointAt", [
													text,
													argument(0, "i32", 0)
												])
											),
											module.if(
												module.i32.eq(read(), module.i32.const(-1)),
												absentValue("i32 | undefined"),
												module.i64.extend_s(read())
											)
										],
										binaryen.i64
									),
									type: "i32 | undefined"
								};
							}
							case "padEnd":
							case "padStart":
								return {
									expression: stringCall("stringPad", [
										text,
										argument(0, "i32", 0),
										argument(1, "string", literalAddress(" ")),
										module.i32.const(property === "padStart" ? 1 : 0)
									]),
									type: "string",
									fresh: true
								};
							case "charAt":
								return {
									expression: stringCall("stringCharAt", [
										text,
										argument(0, "i32", 0)
									]),
									type: "string",
									fresh: true
								};
							case "endsWith":
								return {
									expression: stringCall("stringEndsWith", [
										text,
										argument(0, "string", 0),
										argument(1, "i32", TO_END)
									]),
									type: "bool"
								};
							case "lastIndexOf":
								return {
									expression: stringCall("stringLastIndexOf", [
										text,
										argument(0, "string", 0),
										argument(1, "i32", TO_END)
									]),
									type: "i32"
								};
							case "repeat":
								return {
									expression: checkedCall(
										(from, times) => stringCall("stringRepeat", [from, times]),
										[text, argument(0, "i32", 0)],
										// Negative or too long, it throws on Node.js.
										(from, times) =>
											module.i64.gt_u(
												module.i64.mul(
													module.i64.extend_u(times()),
													module.i64.extend_u(
														module.i32.add(
															stringCall("stringLength", [from()]),
															module.i32.const(1)
														)
													)
												),
												module.i64.const(LONGEST_REPEATED)
											)
									),
									type: "string",
									fresh: true
								};
							case "toUpperCase":
								return {
									expression: caseMapped("toUpperCase", text),
									type: "string",
									fresh: true
								};
							case "trim":
							case "trimStart":
							case "trimEnd":
								// Which ends lose white space.
								return {
									expression: stringCall("stringTrim", [
										text,
										module.i32.const(property === "trimEnd" ? 0 : 1),
										module.i32.const(property === "trimStart" ? 0 : 1)
									]),
									type: "string",
									fresh: true
								};
							default:
								throw notSupported(node);
						}
					}
					if (
						receiver !== undefined &&
						receiver !== null &&
						programClasses.has(receiver)
					) {
						const implementation = methodOf(receiver, property);
						const method =
							implementation === null
								? undefined
								: programMethods.get(implementation);
						if (method === undefined || !passes(count, method)) {
							throw notSupported(node);
						}
						// `super.method()` runs the base's own; any other call, what the instance runs.
						const target =
							site.type(object) === NodeType.Super
								? methodName(/** @type {string} */ (implementation))
								: methodTarget(receiver, property, site.start(node));
						if (method.returns === null) {
							throw new Refusal(
								`\`${property}\` is left out: it needs a type for each parameter and for what it returns`,
								site.start(node)
							);
						}
						const returnType = method.returns;
						if (method.drops) {
							const holder = bindingOf(object);
							if (holder !== null && holder.using === true) {
								borrowError(
									"E0505",
									`cannot drop \`${holder.name}\` here: \`using\` drops it at the end of its scope, so it would be dropped twice`,
									object
								);
								return { expression: module.nop(), type: "void" };
							}
							// Rust's `drop(x)`: the instance moves in, the method runs, then it is freed.
							const dropped = addLocal(binaryen.i32);
							const instance = () => module.local.get(dropped, binaryen.i32);
							return {
								expression: module.block(null, [
									module.local.set(dropped, moveValue(object, [])),
									(() => {
										const call = module.call(
											target,
											[instance(), ...argumentsOf(args, method, [])],
											wasmType(returnType, binaryen)
										);
										return returnType === "void" ? call : module.drop(call);
									})(),
									releaseValue(receiver, instance())
								]),
								type: "void"
							};
						}
						if (site.type(object) === NodeType.NewExpression) {
							// `new C().method()`: the instance lives for the call, then is released.
							const instance = addLocal(binaryen.i32);
							const wasm = wasmType(returnType, binaryen);
							const call = module.call(
								target,
								[
									module.local.get(instance, binaryen.i32),
									...argumentsOf(args, method, [])
								],
								wasm
							);
							const result = returnType === "void" ? -1 : addLocal(wasm);
							return {
								expression: module.block(
									null,
									[
										module.local.set(instance, ownedValue(object, receiver)),
										result === -1 ? call : module.local.set(result, call),
										releaseValue(
											receiver,
											module.local.get(instance, binaryen.i32)
										),
										...(result === -1 ? [] : [module.local.get(result, wasm)])
									],
									wasm
								),
								type: returnType,
								fresh: isText(returnType) || isBoxed(returnType)
							};
						}
						const call = module.call(
							target,
							(() => {
								/** @type {{ index: number, name: string, kind: string }[]} */
								const lent = [];
								const self = lendValue(
									object,
									receiver,
									method.mutatesThis ? "borrowMut" : "borrow",
									lent
								);
								return [self, ...argumentsOf(args, method, lent)];
							})(),
							wasmType(returnType, binaryen)
						);
						// What it is given may call back a closure reading this function's slots.
						return method.parameters.some(
							(type) => functionOf(unwrapped(type)) !== null
						)
							? spilled(call, returnType)
							: calledFor(target, call, returnType);
					}
					if (owner === "Number" && count === 1 && NUMBER_TESTS.has(property)) {
						return numberTest(property, args[0]);
					}
					// `Array.isArray(x)`: of a function or an array, whether its table index is the array's.
					if (owner === "Array" && count === 1 && property === "isArray") {
						const type = typeAt(args[0]);
						const base = unwrapped(type) || type;
						if (arrayOrFunctionOf(base) !== null) {
							return {
								expression: module.i64.eq(
									module.i64.and(
										valueAs(args[0], type),
										module.i64.const(BigInt("0xffffffff00000000"))
									),
									module.i64.const(ARRAY_VARIANT)
								),
								type: "bool"
							};
						}
						return {
							expression: module.block(
								null,
								[
									module.drop(valueAs(args[0], type)),
									module.i32.const(listElement(base) === null ? 0 : 1)
								],
								binaryen.i32
							),
							type: "bool"
						};
					}
					if (
						(property === "toFixed" || property === "toPrecision") &&
						count === 1 &&
						receiver !== undefined &&
						receiver !== null &&
						(SMALL_INTEGER_BITS.has(receiver) ||
							receiver === "f32" ||
							receiver === "f64")
					) {
						usesNumerals = true;
						const least = property === "toFixed" ? 0 : 1;
						return {
							expression: checkedCall(
								(value, digits) =>
									module.call(
										`${NUMERALS_PREFIX}${
											property === "toFixed" ? "stringFixed" : "stringPrecision"
										}`,
										[value, digits],
										binaryen.i32
									),
								[valueAs(object, "f64"), valueAs(args[0], "i32")],
								// Out of range, it throws on Node.js.
								(_value, digits) =>
									module.i32.gt_u(
										module.i32.sub(digits(), module.i32.const(least)),
										module.i32.const(MOST_DIGITS - least)
									)
							),
							type: "string",
							fresh: true
						};
					}
					if (
						property === "toString" &&
						count === 1 &&
						receiver !== undefined &&
						receiver !== null &&
						(SMALL_INTEGER_BITS.has(receiver) || receiver === "f64")
					) {
						usesNumerals = true;
						return {
							expression: module.call(
								`${NUMERALS_PREFIX}stringInRadix`,
								[valueAs(object, "f64"), valueAs(args[0], "i32")],
								binaryen.i32
							),
							type: "string",
							fresh: true
						};
					}
					if (
						property === "toString" &&
						count === 0 &&
						receiver !== undefined &&
						receiver !== null &&
						TEXT_NUMBERS.has(receiver)
					) {
						return stringOf(object, node);
					}
					// `String.fromCharCode(a, b)`: each unit's string, joined.
					if (
						owner === "String" &&
						(property === "fromCharCode" || property === "fromCodePoint") &&
						count > 1
					) {
						const call =
							property === "fromCharCode"
								? "stringFromCharCode"
								: "stringFromCodePoint";
						/**
						 * @param {number} arg a unit or code point
						 * @returns {ExpressionRef} its string, released when the statement ends
						 */
						const unit = (arg) =>
							kept({
								expression: stringCall(call, [valueAs(arg, "i32")]),
								type: "string",
								fresh: true
							});
						let joined = unit(args[0]);
						for (let i = 1; i < count; i++) {
							const next = stringCall("stringConcat", [joined, unit(args[i])]);
							joined =
								i === count - 1
									? next
									: kept({ expression: next, type: "string", fresh: true });
						}
						return { expression: joined, type: "string", fresh: true };
					}
					if (
						owner === "String" &&
						(property === "fromCharCode" || property === "fromCodePoint") &&
						count === 1
					) {
						return {
							expression: stringCall(
								property === "fromCharCode"
									? "stringFromCharCode"
									: "stringFromCodePoint",
								[valueAs(args[0], "i32")]
							),
							type: "string",
							fresh: true
						};
					}
					// `Object.keys(Enum)`: a new array of its members' names.
					const keyed =
						owner === "Object" && property === "keys" && count === 1
							? enumNamed(args[0])
							: null;
					if (keyed !== null) {
						const array = addLocal(binaryen.i32);
						const get = () => module.local.get(array, binaryen.i32);
						usesLists = true;
						return {
							expression: module.block(
								null,
								[
									module.local.set(
										array,
										module.call(
											`${ARRAYS_PREFIX}arrayNew`,
											[module.i32.const(slotOf("string"))],
											binaryen.i32
										)
									),
									...[...globalValues.keys()]
										.filter((member) => member.startsWith(`${keyed}.`))
										.map((member) =>
											storeAt(
												"string",
												module.call(
													`${ARRAYS_PREFIX}arrayPush`,
													[get(), module.i32.const(slotOf("string"))],
													binaryen.i32
												),
												module.i32.const(
													literalAddress(member.slice(keyed.length + 1))
												)
											)
										),
									get()
								],
								binaryen.i32
							),
							type: "Array<string>"
						};
					}
					// `Object.keys(table)`: a new array of a dictionary's keys.
					if (owner === "Object" && property === "keys" && count === 1) {
						const type = typeAt(node);
						const key = /** @type {string} */ (listElement(type));
						const array = addLocal(binaryen.i32);
						usesLists = true;
						return {
							expression: module.block(
								null,
								[
									module.local.set(
										array,
										module.call(
											`${ARRAYS_PREFIX}arrayNew`,
											[module.i32.const(slotOf(key))],
											binaryen.i32
										)
									),
									spreadItems(
										module.local.get(array, binaryen.i32),
										args[0],
										key,
										true
									),
									module.local.get(array, binaryen.i32)
								],
								binaryen.i32
							),
							type
						};
					}
					if (owner === "Math") {
						if (property === "imul" && count === 2) {
							return {
								expression: module.i32.mul(
									toInt32(operandOf(args[0]), node),
									toInt32(operandOf(args[1]), node)
								),
								type: "i32"
							};
						}
						if (property === "fround" && count === 1) {
							const operand = operandOf(args[0]);
							return {
								expression:
									operand.type === "f32"
										? operand.emit("f32")
										: module.f32.demote(operand.emit("f64")),
								type: "f32"
							};
						}
						if (MATH_UNARY.has(property) && count === 1) {
							const value = valueAs(args[0], "f64");
							/** @type {Record<string, (value: ExpressionRef) => ExpressionRef>} */
							const unary = {
								sqrt: module.f64.sqrt,
								abs: module.f64.abs,
								floor: module.f64.floor,
								ceil: module.f64.ceil,
								trunc: module.f64.trunc
							};
							return { expression: unary[property](value), type: "f64" };
						}
						if (property === "clz32" && count === 1) {
							return {
								expression: module.i32.clz(toInt32(operandOf(args[0]), node)),
								type: "i32"
							};
						}
						if ((property === "round" || property === "sign") && count === 1) {
							const value = addLocal(binaryen.f64);
							const get = () => module.local.get(value, binaryen.f64);
							const half = module.f64.const(0.5);
							// `round`: the ceiling, less one where it is more than half above, as V8 rounds.
							const rounded = addLocal(binaryen.f64);
							return {
								expression: module.block(
									null,
									property === "round"
										? [
												module.local.set(value, valueAs(args[0], "f64")),
												module.local.set(rounded, module.f64.ceil(get())),
												module.if(
													module.f64.gt(
														module.f64.sub(
															module.local.get(rounded, binaryen.f64),
															half
														),
														get()
													),
													module.local.set(
														rounded,
														module.f64.sub(
															module.local.get(rounded, binaryen.f64),
															module.f64.const(1)
														)
													)
												),
												module.local.get(rounded, binaryen.f64)
											]
										: [
												// `sign`: `1` or `-1`, or the value itself for a zero or `NaN`.
												module.local.set(value, valueAs(args[0], "f64")),
												module.select(
													module.f64.gt(get(), module.f64.const(0)),
													module.f64.const(1),
													module.select(
														module.f64.lt(get(), module.f64.const(0)),
														module.f64.const(-1),
														get()
													)
												)
											],
									binaryen.f64
								),
								type: "f64"
							};
						}
						// What WebAssembly has no instruction for, the host's `Math` computes.
						if (HOST_MATH.has(property) && count > 0) {
							return {
								expression: module.call(
									hostMathFunction(property, count),
									args.map((arg) => valueAs(arg, "f64")),
									binaryen.f64
								),
								type: "f64"
							};
						}
						if ((property === "min" || property === "max") && count > 1) {
							const type = typeAt(node);
							if (type === "f64") {
								let result = valueAs(args[0], "f64");
								for (const arg of args.slice(1)) {
									const next = valueAs(arg, "f64");
									result =
										property === "min"
											? module.f64.min(result, next)
											: module.f64.max(result, next);
								}
								return { expression: result, type };
							}
							// Integers: each next one replaces the result when it is less, or greater.
							const wasm = binaryen.i32;
							const ops = module.i32;
							const unsigned = UNSIGNED.has(type);
							const result = addLocal(wasm);
							const next = addLocal(wasm);
							const get = (/** @type {number} */ local) =>
								module.local.get(local, wasm);
							/** @type {ExpressionRef[]} */
							const code = [module.local.set(result, valueAs(args[0], type))];
							for (const arg of args.slice(1)) {
								const better =
									property === "min"
										? unsigned
											? ops.lt_u(get(next), get(result))
											: ops.lt_s(get(next), get(result))
										: unsigned
											? ops.gt_u(get(next), get(result))
											: ops.gt_s(get(next), get(result));
								code.push(
									module.local.set(next, valueAs(arg, type)),
									module.local.set(
										result,
										module.select(better, get(next), get(result))
									)
								);
							}
							code.push(get(result));
							return { expression: module.block(null, code, wasm), type };
						}
					}
					if (
						owner === "BigInt" &&
						(property === "asIntN" || property === "asUintN") &&
						count === 2 &&
						site.type(args[0]) === NodeType.Literal &&
						site.value(args[0]) === 64
					) {
						const type = property === "asIntN" ? "i64" : "u64";
						const from = typeAt(args[1]);
						return {
							expression: valueAs(args[1], from === "u64" ? "u64" : "i64"),
							type
						};
					}
					throw notSupported(node);
				};

				/**
				 * @param {number} node an expression whose value is not used
				 */
				const lowerEffect = (node) => {
					// A call giving something owned whose result is unused: it is let go,
					// as Rust drops a temporary, `stack.pop();`.
					if (
						site.type(node) === NodeType.CallExpression &&
						tableReceiver(node) === node &&
						!isStaticCall(node)
					) {
						const result = lowerCall(node);
						current.code.push(
							result.type === "void"
								? result.expression
								: isOwned(result.type) || isCounted(result.type)
									? releaseValue(result.type, result.expression)
									: // A string no one keeps goes as the statement ends.
										module.drop(kept(result))
						);
						return;
					}
					const { expression, type } = lower(node);
					current.code.push(
						type === "void" ? expression : module.drop(expression)
					);
				};

				/**
				 * In an `@overload` copy, a decided `c ? a : b` is its live side.
				 * @param {number} node an expression
				 * @returns {number} it, or the side the copy runs
				 */
				const liveOf = (node) => {
					if (folded === null) return node;
					let live = node;
					for (;;) {
						if (site.type(live) !== NodeType.ConditionalExpression) return live;
						const truth = folded.get(
							rangeKey(site, site.field(0, Field.test, live))
						);
						if (truth === undefined) return live;
						live = site.field(
							0,
							truth ? Field.consequent : Field.alternate,
							live
						);
					}
				};

				/**
				 * @param {number} statement a statement
				 * @returns {boolean} whether it names, not typed `Mutable<T>`, what a later call takes mutably: a borrow, not a take
				 */
				const isLentUndeclared = (statement) => {
					if (site.type(statement) !== NodeType.VariableDeclaration) {
						return false;
					}
					const id = site.field(
						0,
						Field.id,
						site.field(0, Field.declarations, statement)
					);
					if (
						site.type(id) !== NodeType.Identifier ||
						facts.mutable.has(rangeKey(site, id))
					) {
						return false;
					}
					const name = site.name(id);
					/**
					 * @param {number} node a node
					 * @returns {boolean} whether a call in it past the declaration takes the name, or a field of it, mutably
					 */
					const lends = (node) => {
						if (site.end(node) <= site.end(statement)) return false;
						if (site.type(node) === NodeType.CallExpression) {
							const callee = site.field(0, Field.callee, node);
							const called =
								site.type(callee) === NodeType.Identifier
									? facts.signatures.get(site.name(callee))
									: undefined;
							for (let i = 0; i < site.fieldCount(Field.arguments, node); i++) {
								let root = site.field(i, Field.arguments, node);
								while (site.type(root) === NodeType.MemberExpression) {
									root = site.field(0, Field.object, root);
								}
								if (
									called !== undefined &&
									called.modes[i] === "borrowMut" &&
									site.type(root) === NodeType.Identifier &&
									site.name(root) === name
								) {
									return true;
								}
							}
						}
						return [...site.children(node)].some(lends);
					};
					return lends(site.field(0, Field.body, fn));
				};

				/**
				 * @param {number} statement a statement
				 * @param {number} next the one after it
				 * @returns {boolean} whether they are `const x = …; if (x === null) return;`
				 */
				const leavesWhereAbsent = (statement, next) => {
					if (
						site.type(statement) !== NodeType.VariableDeclaration ||
						site.type(next) !== NodeType.IfStatement ||
						site.field(0, Field.alternate, next) !== 0
					) {
						return false;
					}
					const id = site.field(
						0,
						Field.id,
						site.field(0, Field.declarations, statement)
					);
					const test = site.field(0, Field.test, next);
					const left = site.field(0, Field.consequent, next);
					const returned =
						site.type(left) === NodeType.BlockStatement &&
						site.fieldCount(Field.body, left) === 1
							? site.field(0, Field.body, left)
							: left;
					return (
						site.type(id) === NodeType.Identifier &&
						site.type(test) === NodeType.BinaryExpression &&
						site.textOf(Part.operator, test) === "===" &&
						site.type(site.field(0, Field.left, test)) ===
							NodeType.Identifier &&
						site.name(site.field(0, Field.left, test)) === site.name(id) &&
						isUndefined(site.field(0, Field.right, test)) &&
						site.type(returned) === NodeType.ReturnStatement &&
						(site.field(0, Field.argument, returned) === 0 ||
							site.type(site.field(0, Field.argument, returned)) ===
								NodeType.UnaryExpression ||
							readsOnly(site.field(0, Field.argument, returned)))
					);
				};

				/**
				 * @param {number} node a list's owner
				 * @param {number} field the list's `Field`
				 */
				const lowerList = (node, field) => {
					const count = site.fieldCount(field, node);
					for (let i = 0; i < count; i++) {
						const statement = site.field(i, field, node);
						// `let x;`: each read needs an assignment first, on every path.
						if (site.type(statement) === NodeType.VariableDeclaration) {
							for (
								let j = 0;
								j < site.fieldCount(Field.declarations, statement);
								j++
							) {
								const declarator = site.field(j, Field.declarations, statement);
								const id = site.field(0, Field.id, declarator);
								const type =
									site.type(id) === NodeType.Identifier
										? facts.types.get(rangeKey(site, id))
										: undefined;
								// One that may be `undefined` starts so, as JavaScript's does.
								if (
									site.field(0, Field.init, declarator) === 0 &&
									type !== undefined &&
									type !== null &&
									!type.endsWith(" | undefined")
								) {
									checkAssigned(site.name(id), node, field, i + 1);
								}
							}
						}
						// A `CompiledAs<T, null>` function's result is never built.
						if (
							site.type(statement) === NodeType.VariableDeclaration &&
							facts.cfgNull.has(
								rangeKey(site, site.field(0, Field.declarations, statement))
							)
						) {
							nullLocals.add(
								site.name(
									site.field(
										0,
										Field.id,
										site.field(0, Field.declarations, statement)
									)
								)
							);
							continue;
						}
						const next = i + 1 < count ? site.field(i + 1, field, node) : 0;
						markTestedItem(statement, next);
						if (lowerTake(statement, next) || lowerEntry(statement, next)) {
							i++;
							continue;
						}
						// `const x = holder.field; if (x === null) return; holder.field = null;`:
						// Rust's `let Some(x) = holder.field.take() else { return };`.
						if (
							i + 2 < count &&
							!isLentUndeclared(statement) &&
							leavesWhereAbsent(statement, next) &&
							lowerTake(statement, site.field(i + 2, field, node))
						) {
							lowerStatement(next);
							flushTemps();
							i += 2;
							continue;
						}
						lowerStatement(statement);
						flushTemps();
					}
				};

				/**
				 * @param {number} node an expression
				 * @returns {string} its type, or what it holds when it may be absent
				 */
				const heldType = (node) => optionalBase(typeAt(node)) || typeAt(node);

				/**
				 * @param {number} call an expression
				 * @param {number} map the map `x` came from
				 * @param {number} id `x`
				 * @returns {boolean} whether it is `map.set(k, x)`
				 */
				const isInserted = (call, map, id) => {
					const callee = site.field(0, Field.callee, call);
					return (
						site.type(call) === NodeType.CallExpression &&
						site.fieldCount(Field.arguments, call) === 2 &&
						site.type(callee) === NodeType.MemberExpression &&
						site.name(site.field(0, Field.property, callee)) === "set" &&
						placeName(site.field(0, Field.object, callee)) === placeName(map) &&
						site.type(site.field(1, Field.arguments, call)) ===
							NodeType.Identifier &&
						site.name(site.field(1, Field.arguments, call)) === site.name(id)
					);
				};

				/**
				 * @param {number} write an expression
				 * @param {number} item the item `x` came from, `items[i]`
				 * @param {number} id `x`
				 * @returns {boolean} whether it is `items[i] = x`, the same place written the same way
				 */
				const isPutBack = (write, item, id) => {
					const left = site.field(0, Field.left, write);
					const right = site.field(0, Field.right, write);
					return (
						site.type(write) === NodeType.AssignmentExpression &&
						site.textOf(Part.operator, write) === "=" &&
						sourceOf(site.start(left), site.end(left)) ===
							sourceOf(site.start(item), site.end(item)) &&
						site.type(right) === NodeType.Identifier &&
						site.name(right) === site.name(id)
					);
				};

				// Each `items[i]` a `const` holds that the next statement tests against
				// `undefined`: read as Rust's `items.get(i)`, past the end giving none.
				/** @type {Set<number>} */
				const testedItems = new Set();

				/**
				 * Marks `const x = items[i]; if (x === undefined) …`'s item read, or `!==`'s.
				 * @param {number} statement a statement
				 * @param {number} next the one after it, `0` for none
				 */
				const markTestedItem = (statement, next) => {
					if (
						site.type(statement) !== NodeType.VariableDeclaration ||
						site.fieldCount(Field.declarations, statement) !== 1 ||
						next === 0 ||
						site.type(next) !== NodeType.IfStatement
					) {
						return;
					}
					const declarator = site.field(0, Field.declarations, statement);
					const id = site.field(0, Field.id, declarator);
					const init = site.field(0, Field.init, declarator);
					const test = site.field(0, Field.test, next);
					if (
						init !== 0 &&
						site.type(id) === NodeType.Identifier &&
						site.type(init) === NodeType.MemberExpression &&
						site.flag(Flag.computed, init) &&
						listElement(typeAt(site.field(0, Field.object, init))) !== null &&
						site.type(test) === NodeType.BinaryExpression &&
						(site.textOf(Part.operator, test) === "===" ||
							site.textOf(Part.operator, test) === "!==") &&
						site.type(site.field(0, Field.left, test)) ===
							NodeType.Identifier &&
						site.name(site.field(0, Field.left, test)) === site.name(id) &&
						isUndefined(site.field(0, Field.right, test))
					) {
						testedItems.add(init);
					}
				};

				/**
				 * `let x = map.get(k); if (x === undefined) { x = v; map.set(k, x); }`:
				 * Rust's `let x = map.entry(k).or_insert_with(|| v);`; or an array's
				 * `items[i]`, put back by `items[i] = x`, as `get_or_insert_with`. `x` is lent from
				 * the map, but not while it is absent, so the insert in between is free.
				 * @param {number} statement a statement
				 * @param {number} next the one after it, `0` for none
				 * @returns {boolean} whether the two were that, and lowered
				 */
				const lowerEntry = (statement, next) => {
					if (
						site.type(statement) !== NodeType.VariableDeclaration ||
						site.fieldCount(Field.declarations, statement) !== 1 ||
						next === 0 ||
						site.type(next) !== NodeType.IfStatement ||
						site.field(0, Field.alternate, next) !== 0
					) {
						return false;
					}
					const declarator = site.field(0, Field.declarations, statement);
					const id = site.field(0, Field.id, declarator);
					const init = site.field(0, Field.init, declarator);
					const map = tableReceiver(init);
					// `let x = items[i]`, put back by `items[i] = x`.
					const array =
						map === init &&
						site.type(init) === NodeType.MemberExpression &&
						site.flag(Flag.computed, init) &&
						isLentPlace(init);
					const test = site.field(0, Field.test, next);
					const body = site.field(0, Field.consequent, next);
					if (
						site.type(id) !== NodeType.Identifier ||
						// A number or string the map copies out needs no entry held.
						!isOwned(optionalBase(typeAt(id)) || typeAt(id)) ||
						(!array &&
							(map === init ||
								keyOf(optionalBase(typeAt(map)) || typeAt(map)) === null)) ||
						site.type(test) !== NodeType.BinaryExpression ||
						site.textOf(Part.operator, test) !== "===" ||
						site.type(site.field(0, Field.left, test)) !==
							NodeType.Identifier ||
						site.name(site.field(0, Field.left, test)) !== site.name(id) ||
						!isUndefined(site.field(0, Field.right, test)) ||
						site.type(body) !== NodeType.BlockStatement ||
						site.fieldCount(Field.body, body) !== 2
					) {
						return false;
					}
					const assign = site.field(
						0,
						Field.expression,
						site.field(0, Field.body, body)
					);
					const insert = site.field(1, Field.body, body);
					const call = site.field(0, Field.expression, insert);
					if (
						assign === 0 ||
						site.type(assign) !== NodeType.AssignmentExpression ||
						site.type(site.field(0, Field.left, assign)) !==
							NodeType.Identifier ||
						site.name(site.field(0, Field.left, assign)) !== site.name(id) ||
						!(array ? isPutBack(call, init, id) : isInserted(call, map, id))
					) {
						return false;
					}
					lowerStatement(statement);
					flushTemps();
					const lent = lookup(site.name(id), id);
					closeStates(site.start(statement));
					const held = heldStates.filter(({ binding }) => binding === lent);
					for (const { loan } of held) loan.to = events.length;
					// Its loan, the last one taken, rests while it is absent.
					const loan = loans[loans.length - 1];
					const { lentAt } = loan;
					let absent = false;
					loan.lentAt = (at) => !absent && lentAt(at);
					const insertBlock = newBlock();
					const joinBlock = newBlock();
					current.terminator = {
						kind: "branch",
						condition: module.i32.eqz(
							module.local.get(lent.index, binaryen.i32)
						),
						ifTrue: insertBlock,
						ifFalse: joinBlock
					};
					current = insertBlock;
					absent = true;
					const value = addLocal(binaryen.i32);
					current.code.push(
						module.local.set(
							value,
							ownedValue(site.field(0, Field.right, assign), lent.type)
						)
					);
					current.events.push({
						kind: "init",
						index: value,
						name: lent.name,
						start: site.start(assign)
					});
					// The new value, under its name, moves into the map.
					scopes.push(new Map());
					declare(scopes[scopes.length - 1], site.name(id), {
						...lent,
						index: value,
						owned: false,
						mode: "own"
					});
					// What the read before found missing: the insert frees nothing.
					inserting = true;
					lowerStatement(insert);
					inserting = false;
					flushTemps();
					// A counted value the insert copied, one holder more: this one lets go.
					if (isShared(lent.type)) {
						current.code.push(
							releaseValue(lent.type, module.local.get(value, binaryen.i32))
						);
					}
					scopes.pop();
					// Then it is lent from there, as `or_insert` gives `&mut V`.
					current.code.push(
						module.local.set(
							lent.index,
							array
								? lendValue(
										init,
										lent.type,
										/** @type {"borrow" | "borrowMut"} */ (lent.mode),
										[]
									)
								: lowerTableCall(
										init,
										map,
										heldType(map),
										"get",
										[site.field(0, Field.arguments, init)],
										true
									).expression
						)
					);
					closeStates(site.start(statement));
					for (const entry of held) {
						const { state, lender, at, mutable, items } = entry.loan;
						openState(state, lender, at, mutable, -1, items);
						entry.loan = /** @type {StateLoan} */ (openStates.pop());
					}
					absent = false;
					jump(joinBlock);
					current = joinBlock;
					return true;
				};

				/**
				 * `const x = holder.field; holder.field = null;`: Rust's
				 * `let x = holder.field.take().unwrap();`, the value moved out whole.
				 * With `= []` in place of `null`, Rust's `mem::take`: a new empty one stays;
				 * with a call making one of its type or a local moving in, `mem::replace`.
				 * @param {number} statement a statement
				 * @param {number} next the one after it, `0` for none
				 * @returns {boolean} whether the two were that, and lowered
				 */
				const lowerTake = (statement, next) => {
					/**
					 * @param {number} node an expression
					 * @returns {boolean} whether it is `[]`, `new Map()` or `new Set()`
					 */
					const isEmptyArray = (node) =>
						(site.type(node) === NodeType.ArrayExpression &&
							site.fieldCount(Field.elements, node) === 0) ||
						(site.type(node) === NodeType.NewExpression &&
							site.fieldCount(Field.arguments, node) === 0 &&
							site.type(site.field(0, Field.callee, node)) ===
								NodeType.Identifier &&
							(site.name(site.field(0, Field.callee, node)) === "Map" ||
								site.name(site.field(0, Field.callee, node)) === "Set"));
					if (
						site.type(statement) !== NodeType.VariableDeclaration ||
						site.fieldCount(Field.declarations, statement) !== 1 ||
						next === 0 ||
						site.type(next) !== NodeType.ExpressionStatement
					) {
						return false;
					}
					const declarator = site.field(0, Field.declarations, statement);
					const id = site.field(0, Field.id, declarator);
					const init = site.field(0, Field.init, declarator);
					const write = site.field(0, Field.expression, next);
					const type =
						site.type(id) === NodeType.Identifier
							? facts.types.get(rangeKey(site, id))
							: null;
					const replacement =
						site.type(write) === NodeType.AssignmentExpression
							? site.field(0, Field.right, write)
							: 0;
					const replacing =
						replacement !== 0 &&
						((site.type(replacement) === NodeType.CallExpression &&
							!isStaticCall(replacement) &&
							typeAt(replacement) === type) ||
							(site.type(replacement) === NodeType.Identifier &&
								lookupLocal(site.name(replacement)) &&
								lookup(site.name(replacement), replacement).type === type));
					// Module state holding an object, taken whole: what it held is a local's now.
					const left =
						site.type(write) === NodeType.AssignmentExpression
							? site.field(0, Field.left, write)
							: 0;
					if (
						typeof type === "string" &&
						init !== 0 &&
						left !== 0 &&
						site.type(init) === NodeType.Identifier &&
						site.type(left) === NodeType.Identifier &&
						site.name(init) === site.name(left) &&
						!lookupLocal(site.name(init)) &&
						rawGlobals.has(site.name(init)) &&
						!keptRaw.has(site.name(init)) &&
						!isShared(type) &&
						(optionalBase(type) || type) ===
							(unwrapped(typeAt(init)) || typeAt(init)) &&
						site.textOf(Part.operator, write) === "=" &&
						(isUndefined(replacement) || isEmptyArray(replacement))
					) {
						const global = globalName(site.name(init));
						const local = addLocal(binaryen.i32);
						current.code.push(
							module.local.set(local, module.global.get(global, binaryen.i32)),
							...(optionalBase(type) === null
								? [
										module.if(
											module.i32.eqz(module.local.get(local, binaryen.i32)),
											module.unreachable()
										)
									]
								: []),
							module.global.set(
								global,
								isUndefined(replacement)
									? module.i32.const(0)
									: ownedValue(replacement, type)
							)
						);
						storeOf(global).taken.push({
							owner: lowering.owner,
							file: filename,
							at: site.start(init)
						});
						closeStates(site.start(statement));
						events.push(REPLACES + global);
						placeEvent();
						declare(scopes[scopes.length - 1], site.name(id), {
							index: local,
							type,
							global: null,
							owned: true,
							mode: "own",
							mutable: facts.mutable.has(rangeKey(site, id)),
							name: site.name(id),
							start: site.start(id)
						});
						flushTemps();
						return true;
					}
					if (
						typeof type !== "string" ||
						!isOwned(type) ||
						site.type(init) !== NodeType.MemberExpression ||
						site.flag(Flag.computed, init) ||
						isWeakRead(init) ||
						site.type(write) !== NodeType.AssignmentExpression ||
						site.textOf(Part.operator, write) !== "=" ||
						!(
							isUndefined(site.field(0, Field.right, write)) ||
							isEmptyArray(site.field(0, Field.right, write)) ||
							replacing
						) ||
						placeName(init) === null ||
						placeName(site.field(0, Field.left, write)) !== placeName(init)
					) {
						return false;
					}
					checkWritable(init);
					const { address } = placeOf(init, true);
					const where = addLocal(binaryen.i32);
					const local = addLocal(binaryen.i32);
					const get = (/** @type {number} */ index) =>
						module.local.get(index, binaryen.i32);
					const right = site.field(0, Field.right, write);
					current.code.push(
						module.local.set(where, address),
						module.local.set(local, module.i32.load(0, 4, get(where))),
						...(isEmptyArray(right) || replacing
							? [module.i32.store(0, 4, get(where), ownedValue(right, type))]
							: optionalBase(type) !== null
								? // Rust's `take()`: an `Option` left `None`, what it held moved out.
									[module.i32.store(0, 4, get(where), module.i32.const(0))]
								: [
										// A cast past `null`, as `unwrap`: an absent one stops the program.
										module.if(module.i32.eqz(get(local)), module.unreachable()),
										module.i32.store(0, 4, get(where), module.i32.const(0))
									])
					);
					// What it held is a local's now, freed with it.
					const outer = lowering.at;
					lowering.at = site.start(statement);
					closeStates(lowering.at);
					freesPlace(init);
					lowering.at = outer;
					declare(scopes[scopes.length - 1], site.name(id), {
						index: local,
						type,
						global: null,
						owned: true,
						mode: "own",
						mutable: facts.mutable.has(rangeKey(site, id)),
						name: site.name(id),
						start: site.start(id)
					});
					flushTemps();
					return true;
				};

				/**
				 * @param {number} node an expression
				 * @returns {string | null} the module-level regular expression it names, which no local hides
				 */
				const regexpOf = (node) => {
					// One written in place is a new object each time: its `lastIndex` starts at 0.
					if (
						site.type(node) === NodeType.Literal &&
						site.value(node) instanceof RegExp
					) {
						const regexp = /** @type {RegExp} */ (site.value(node));
						const key = String(regexp);
						if (!regexps.has(key)) {
							regexps.set(key, regExpEntry(regexp, site.start(node)));
						}
						return key;
					}
					return site.type(node) === NodeType.Identifier &&
						regexps.has(site.name(node)) &&
						!lookupLocal(site.name(node))
						? site.name(node)
						: null;
				};

				/**
				 * @param {string} name a regular expression
				 * @returns {boolean} whether it keeps a `lastIndex`: a module-level one, sticky or global
				 */
				const hasLastIndex = (name) => {
					const entry = /** @type {RegExpEntry} */ (regexps.get(name));
					return !name.startsWith("/") && (entry.sticky || entry.global);
				};

				/**
				 * @param {number} node an expression
				 * @returns {[number, string, number] | null} for `match[i]`, the match, its type and the index; else `null`
				 */
				const matchGroupOf = (node) => {
					if (
						site.type(node) !== NodeType.MemberExpression ||
						!site.flag(Flag.computed, node)
					) {
						return null;
					}
					const object = site.field(0, Field.object, node);
					// The checker typed the comparison, so it typed the object too.
					const holder = /** @type {string | null} */ (
						facts.types.get(rangeKey(site, object))
					);
					return unwrapped(holder) === MATCH
						? /** @type {[number, string, number]} */ ([
								object,
								holder,
								site.field(0, Field.property, node)
							])
						: null;
				};

				/**
				 * @param {number} node an expression
				 * @returns {boolean} whether it is `undefined`, which no local hides
				 */
				const isUndefined = (node) =>
					(site.type(node) === NodeType.Identifier &&
						(site.name(node) === "undefined" ||
							nullConstants.has(site.name(node)) ||
							nullLocals.has(site.name(node))) &&
						!lookupLocal(site.name(node))) ||
					(site.type(node) === NodeType.Literal && site.value(node) === null);

				/**
				 * @param {number} node an expression
				 * @returns {string | null} the constant it names when it is a member of an enum no local hides, as `Quote.Double`
				 */
				const enumMember = (node) => {
					if (
						site.type(node) !== NodeType.MemberExpression ||
						site.flag(Flag.computed, node)
					) {
						return null;
					}
					const object = site.field(0, Field.object, node);
					if (
						site.type(object) !== NodeType.Identifier ||
						lookupLocal(site.name(object))
					) {
						return null;
					}
					const member = `${site.name(object)}.${site.name(
						site.field(0, Field.property, node)
					)}`;
					return globals.has(member) ? member : null;
				};

				/**
				 * @param {number} node a `case` test
				 * @returns {number | bigint | null} its value, when it is a literal or a module-level constant
				 */
				const constantOf = (node) => {
					const type = site.type(node);
					if (type === NodeType.Literal) {
						const value = site.value(node);
						return typeof value === "number" || typeof value === "bigint"
							? value
							: null;
					}
					if (type === NodeType.Identifier) {
						const value = globalValues.get(site.name(node));
						return value === undefined || lookupLocal(site.name(node))
							? null
							: value;
					}
					const member = enumMember(node);
					if (member !== null) {
						return /** @type {number | bigint} */ (globalValues.get(member));
					}
					if (
						type === NodeType.UnaryExpression &&
						site.textOf(Part.operator, node) === "-"
					) {
						const value = constantOf(site.field(0, Field.argument, node));
						return value === null ? null : -value;
					}
					return null;
				};

				/**
				 * Lowers a `switch`: its cases are blocks in source order, so one
				 * falls through to the next. Dense integer cases dispatch through
				 * one `br_table`; others are tested with `===` in order.
				 * @param {number} node a `switch` statement
				 */
				const lowerSwitch = (node) => {
					const discriminant = site.field(0, Field.discriminant, node);
					const type = typeAt(discriminant);
					const count = site.fieldCount(Field.cases, node);
					/** @type {number[]} */
					const cases = [];
					for (let i = 0; i < count; i++) {
						cases.push(site.field(i, Field.cases, node));
					}
					const exit = newBlock();
					const bodies = cases.map(() => newBlock());
					const defaultIndex = cases.findIndex(
						(switchCase) => site.field(0, Field.test, switchCase) === 0
					);
					const fallback = defaultIndex === -1 ? exit : bodies[defaultIndex];
					let held = -1;
					/** @type {[number, Block][]} */
					const table = [];
					let dense = SMALL_INTEGER_BITS.has(type);
					for (const [i, switchCase] of cases.entries()) {
						const test = site.field(0, Field.test, switchCase);
						if (test === 0) continue;
						const value = constantOf(test);
						if (typeof value !== "number" || !Number.isInteger(value)) {
							dense = false;
							break;
						}
						table.push([value | 0, bodies[i]]);
					}
					const low = Math.min(...table.map(([value]) => value));
					const span = Math.max(...table.map(([value]) => value)) - low + 1;
					// Three cases or more over up to 128 values, character codes for one, take a `br_table`.
					if (
						dense &&
						table.length >= 3 &&
						span <= Math.max(128, 4 * table.length)
					) {
						/** @type {Map<Block, number[]>} */
						const targets = new Map();
						/** @type {Set<number>} */
						const seen = new Set();
						for (const [value, block] of table) {
							// JavaScript takes the first case that matches.
							if (seen.has(value)) continue;
							seen.add(value);
							const indexes = targets.get(block) || [];
							indexes.push(value - low);
							targets.set(block, indexes);
						}
						targets.delete(fallback);
						// The new strings it read are released before any case runs.
						const tested = addLocal(binaryen.i32);
						current.code.push(
							module.local.set(tested, valueAs(discriminant, type))
						);
						flushTemps();
						current.terminator = {
							kind: "switch",
							index: module.i32.sub(
								module.local.get(tested, binaryen.i32),
								module.i32.const(low)
							),
							targets,
							fallback
						};
					} else {
						const wasm = wasmType(type, binaryen);
						const temporary = addLocal(wasm);
						current.code.push(
							module.local.set(
								temporary,
								type === "string"
									? ownedString(discriminant)
									: valueAs(discriminant, type)
							)
						);
						// One that may be `undefined` is itself among them.
						if (type === "string" || !isText(type)) flushTemps();
						// A string is held by the switch's scope, released on every way out.
						if (type === "string") held = temporary;
						/** @type {Operand} */
						const value = {
							type,
							literal: false,
							emit: (/** @type {string} */ as) =>
								convert(module.local.get(temporary, wasm), type, as, node)
						};
						for (const [i, switchCase] of cases.entries()) {
							const test = site.field(0, Field.test, switchCase);
							if (test === 0) continue;
							const next = newBlock();
							current.terminator = {
								kind: "branch",
								condition: lowerBinary("===", value, operandOf(test), test)
									.expression,
								ifTrue: bodies[i],
								ifFalse: next
							};
							current = next;
						}
						jump(fallback);
					}
					pushLoop({ breakTo: exit, continueTo: null, depth: scopes.length });
					scopes.push(new Map());
					if (held !== -1) {
						declare(scopes[scopes.length - 1], "", {
							index: held,
							type,
							global: null,
							owned: true,
							mode: "value",
							mutable: false,
							name: "",
							start: site.start(discriminant)
						});
					}
					for (const [i, switchCase] of cases.entries()) {
						current = bodies[i];
						lowerList(switchCase, Field.consequent);
						jump(i + 1 < bodies.length ? bodies[i + 1] : exit);
					}
					loops.pop();
					current = exit;
					endLocals();
					releaseDownTo(scopes.length - 1);
					scopes.pop();
				};

				/**
				 * @param {number} depth how many scopes stay
				 * @returns {boolean} whether a scope from that depth on owns a typed array
				 */
				const ownsAny = (depth) =>
					scopes
						.slice(depth)
						.some((scope) => [...scope.values()].some(({ owned }) => owned));

				/** Notes that the innermost scope's owning locals end, where its end is reached. */
				const endLocals = () => {
					if (current.terminator !== null) return;
					for (const binding of scopes[scopes.length - 1].values()) {
						if (binding.owned) localGone(LETS_GO, binding);
					}
				};

				/**
				 * Releases each typed array owned by the scopes from `depth` on, the
				 * innermost first; a released local is set to `0`, which `release` skips.
				 * @param {number} depth how many scopes stay
				 * @param {number=} kept a local that moves out instead, as `return value` moves it
				 */
				const releaseDownTo = (depth, kept = -1) => {
					for (let i = scopes.length - 1; i >= depth; i--) {
						for (const binding of [...scopes[i].values()].reverse()) {
							const { index, owned, type } = binding;
							if (!owned || index === kept) continue;
							// `using` drops it here itself; any other owner owes a call.
							if (dropMethods.has(type) && binding.using !== true) {
								current.events.push({
									kind: "release",
									index,
									name: binding.name,
									start: binding.start
								});
							}
							current.code.push(...releaseBinding(binding));
						}
					}
				};

				/**
				 * @param {string} code rustc's error code
				 * @param {string} message what is wrong, as rustc says it
				 * @param {number} node where
				 */
				const borrowError = (code, message, node) => {
					refused.push(
						new Refusal(`error[${code}]: ${message}`, site.start(node))
					);
				};

				/**
				 * Rust's E0381: reports a read of `name`, declared `let name;`, that some
				 * path reaches before an assignment does. A state is whether it is assigned.
				 * @param {string} name the binding
				 * @param {number} block what declares it
				 * @param {number} field the `Field` holding its statements
				 * @param {number} from the index of the first statement after it
				 */
				const checkAssigned = (name, block, field, from) => {
					// Each enclosing `switch` or loop, with the states each `break` and `continue` leaves with.
					/** @type {{ loop: boolean, breaks: boolean[], continues: boolean[] }[]} */
					const targets = [];
					let reported = false;
					/**
					 * @param {number} node a read of the binding
					 * @param {boolean} assigned whether it is assigned there
					 */
					const read = (node, assigned) => {
						if (assigned || reported) return;
						reported = true;
						borrowError(
							"E0381",
							`used binding \`${name}\` is possibly-uninitialized`,
							node
						);
					};
					/**
					 * @param {number} node an expression, or `0`
					 * @param {boolean} assigned the state before it
					 * @returns {boolean} the state after it
					 */
					const expression = (node, assigned) => {
						if (node === 0) return assigned;
						switch (site.type(node)) {
							case NodeType.Identifier:
								if (site.name(node) === name) read(node, assigned);
								return assigned;
							case NodeType.AssignmentExpression: {
								const left = site.field(0, Field.left, node);
								const right = site.field(0, Field.right, node);
								if (
									site.type(left) === NodeType.Identifier &&
									site.name(left) === name
								) {
									if (site.textOf(Part.operator, node) !== "=") {
										read(left, assigned);
									}
									expression(right, assigned);
									return true;
								}
								return expression(right, expression(left, assigned));
							}
							case NodeType.MemberExpression: {
								const after = expression(
									site.field(0, Field.object, node),
									assigned
								);
								return site.flag(Flag.computed, node)
									? expression(site.field(0, Field.property, node), after)
									: after;
							}
							case NodeType.Property: {
								const after = site.flag(Flag.computed, node)
									? expression(site.field(0, Field.key, node), assigned)
									: assigned;
								return expression(site.field(0, Field.value, node), after);
							}
							case NodeType.ConditionalExpression: {
								const tested = expression(
									site.field(0, Field.test, node),
									assigned
								);
								const consequent = expression(
									site.field(0, Field.consequent, node),
									tested
								);
								return (
									expression(site.field(0, Field.alternate, node), tested) &&
									consequent
								);
							}
							case NodeType.LogicalExpression: {
								const tested = expression(
									site.field(0, Field.left, node),
									assigned
								);
								expression(site.field(0, Field.right, node), tested);
								return tested;
							}
							case NodeType.ArrowFunctionExpression:
							case NodeType.FunctionExpression:
								// A closure may run later or never: its reads need the state here.
								statement(site.field(0, Field.body, node), assigned);
								return assigned;
							default: {
								let after = assigned;
								for (const child of site.children(node)) {
									after = expression(child, after);
								}
								return after;
							}
						}
					};
					/**
					 * @param {number} node a statement holding a list
					 * @param {number} list the `Field` holding it
					 * @param {boolean} assigned the state before it
					 * @param {number=} start the first statement
					 * @returns {boolean} the state after it
					 */
					const statements = (node, list, assigned, start = 0) => {
						let after = assigned;
						for (let i = start; i < site.fieldCount(list, node); i++) {
							after = statement(site.field(i, list, node), after);
						}
						return after;
					};
					/**
					 * @param {number} node a statement, or `0`
					 * @param {boolean} assigned the state before it
					 * @returns {boolean} the state after it; `true` where no path goes on
					 */
					const statement = (node, assigned) => {
						if (node === 0) return assigned;
						const field = (/** @type {number} */ which) =>
							site.field(0, which, node);
						switch (site.type(node)) {
							case NodeType.BlockStatement:
								return statements(node, Field.body, assigned);
							case NodeType.ExpressionStatement:
								return expression(field(Field.expression), assigned);
							case NodeType.VariableDeclaration: {
								let after = assigned;
								for (
									let i = 0;
									i < site.fieldCount(Field.declarations, node);
									i++
								) {
									after = expression(
										site.field(
											0,
											Field.init,
											site.field(i, Field.declarations, node)
										),
										after
									);
								}
								return after;
							}
							case NodeType.ReturnStatement:
							case NodeType.ThrowStatement:
								expression(field(Field.argument), assigned);
								return true;
							case NodeType.ContinueStatement:
							case NodeType.BreakStatement: {
								// One leaving the declaring block ends the path: nothing after reads.
								const loop = site.type(node) === NodeType.ContinueStatement;
								for (let i = targets.length - 1; i >= 0; i--) {
									if (loop && !targets[i].loop) continue;
									(loop ? targets[i].continues : targets[i].breaks).push(
										assigned
									);
									break;
								}
								return true;
							}
							case NodeType.IfStatement: {
								const tested = expression(field(Field.test), assigned);
								return (
									statement(field(Field.consequent), tested) &&
									statement(field(Field.alternate), tested)
								);
							}
							case NodeType.SwitchStatement: {
								const tested = expression(field(Field.discriminant), assigned);
								/** @type {boolean[]} */
								const states = [];
								targets.push({ loop: false, breaks: states, continues: [] });
								// Before the first case nothing falls through.
								let fallen = true;
								let covered = false;
								for (let i = 0; i < site.fieldCount(Field.cases, node); i++) {
									const entry = site.field(i, Field.cases, node);
									const test = site.field(0, Field.test, entry);
									if (test === 0) covered = true;
									expression(test, tested);
									fallen = statements(
										entry,
										Field.consequent,
										tested && fallen
									);
								}
								targets.pop();
								return fallen && (covered || tested) && states.every(Boolean);
							}
							case NodeType.TryStatement: {
								const tried = statement(field(Field.block), assigned);
								const handler = field(Field.handler);
								const caught =
									handler === 0
										? true
										: statement(site.field(0, Field.body, handler), assigned);
								return (
									statement(field(Field.finalizer), assigned) ||
									(tried && caught)
								);
							}
							case NodeType.WhileStatement:
							case NodeType.DoWhileStatement:
							case NodeType.ForStatement:
							case NodeType.ForOfStatement:
							case NodeType.ForInStatement: {
								// A loop leaves where its test fails, unless it is `true`, and at each `break`.
								const kind = site.type(node);
								const before =
									kind === NodeType.ForStatement
										? statement(field(Field.init), assigned)
										: kind === NodeType.ForOfStatement ||
											  kind === NodeType.ForInStatement
											? expression(field(Field.right), assigned)
											: assigned;
								const test =
									kind === NodeType.ForOfStatement ||
									kind === NodeType.ForInStatement
										? 0
										: field(Field.test);
								const endless =
									kind !== NodeType.ForOfStatement &&
									kind !== NodeType.ForInStatement &&
									(test === 0 ||
										(site.type(test) === NodeType.Literal &&
											site.value(test) === true));
								const tested =
									kind === NodeType.DoWhileStatement
										? before
										: expression(test, before);
								const target = {
									loop: true,
									breaks: /** @type {boolean[]} */ ([]),
									continues: /** @type {boolean[]} */ ([])
								};
								targets.push(target);
								const body = statement(field(Field.body), tested);
								targets.pop();
								const next = expression(field(Field.update), body);
								// A `do…while` tests after its body, or after a `continue`.
								const ended =
									kind === NodeType.DoWhileStatement
										? expression(test, next && target.continues.every(Boolean))
										: tested;
								return (endless || ended) && target.breaks.every(Boolean);
							}
							case NodeType.FunctionDeclaration:
								statement(field(Field.body), assigned);
								return assigned;
							default:
								return expression(node, assigned);
						}
					};
					statements(block, field, false, from);
				};

				/**
				 * Reports each use of a value after it moved, on any path, as rustc does.
				 * @param {Block[]} graph the function's blocks
				 */
				const checkMoves = (graph) => {
					/** @type {Set<number>} */
					const missed = new Set();
					for (const event of missedDrops(graph)) {
						if (missed.has(event.index)) continue;
						missed.add(event.index);
						refused.push(
							new Refusal(
								`error[drop-missed]: \`${event.name}\` is let go on some path without being dropped: JavaScript runs \`[Symbol.dispose]()\` only where told, so call \`${event.name}[Symbol.dispose]()\` or declare \`using ${event.name} = …\``,
								event.start
							)
						);
					}
					/** @type {Set<number>} */
					const reported = new Set();
					/**
					 * @param {number} first a place
					 * @param {number} second a later one
					 * @returns {boolean} whether they are the two sides of one `c ? a : b`
					 */
					const isEither = (first, second) => {
						/**
						 * @param {number} node a node
						 * @returns {boolean} whether a choice in it has one on each side
						 */
						const search = (node) => {
							if (site.start(node) > first || site.end(node) <= second) {
								return false;
							}
							if (site.type(node) === NodeType.ConditionalExpression) {
								const alternate = site.start(
									site.field(0, Field.alternate, node)
								);
								const consequent = site.start(
									site.field(0, Field.consequent, node)
								);
								if (
									first >= consequent &&
									first < alternate &&
									second >= alternate
								) {
									return true;
								}
							}
							return [...site.children(node)].some(search);
						};
						return search(fn);
					};
					for (const event of movedUses(graph, protectedSpans, isEither)) {
						if (reported.has(event.start)) continue;
						reported.add(event.start);
						refused.push(
							new Refusal(
								`error[E0382]: use of moved value: \`${event.name}\``,
								event.start
							)
						);
					}
				};

				// rustc says once per binding that it is not declared mutable.
				/** @type {Set<number>} */
				const notMutable = new Set();

				/**
				 * @param {Binding} binding an owner borrowed mutably, or written to as a `Vec` is
				 * @param {number} node where
				 */
				const notDeclaredMutable = (binding, node) => {
					if (notMutable.has(binding.index)) return;
					notMutable.add(binding.index);
					borrowError(
						"E0596",
						`cannot borrow \`${binding.name}\` as mutable, as it is not declared as mutable`,
						node
					);
				};

				// Each enclosing `finally` block, with how many loops and scopes were open
				// around its `try`, and the region an error in that leaves by.
				/** @type {{ node: number, loops: number, depth: number, region: TryRegion | null }[]} */
				const finalizers = [];
				// What the value being returned borrows, while each of those still runs.
				/** @type {typeof loans} */
				const returnedLoans = [];

				// What each enclosing `for…of` lends while its body runs, and each value
				// `map.get` lent while its binding is used, as places: `list`, `this.items`.
				/** @type {PlaceLoan[]} */
				const loans = [];
				/**
				 * @param {string} place a place
				 * @returns {string} the name it starts from
				 */
				const startOf = (place) => {
					const dot = place.indexOf(".");
					return dot === -1 ? place : place.slice(0, dot);
				};
				/**
				 * @param {string} named a name
				 * @returns {Map<string, Binding> | null} the innermost scope binding it, `null` where none here does
				 */
				const scopeOf = (named) => {
					for (let i = scopes.length - 1; i >= 0; i--) {
						if (scopes[i].has(named)) return scopes[i];
					}
					return null;
				};
				/**
				 * Lends a place to a name for as long as the name is used, itself or
				 * through a closure made of it.
				 * @param {string | null} place the place
				 * @param {string} named the name
				 * @param {number} declared where its declaration ends
				 * @param {boolean=} mutable whether as Rust's `&mut T`
				 */
				const lendTo = (place, named, declared, mutable = false) => {
					if (place === null) return;
					/** @type {[string, number][] | null} */
					let closures = null;
					loans.push({
						place,
						named,
						scope: scopes[scopes.length - 1],
						from: scopeOf(startOf(place)),
						mutable,
						lentAt: (at) => {
							// What makes it is given it: no other's use of it.
							if (mutable && at < declared) return false;
							if (usedAfter(named, declared, at)) return true;
							closures = closures || closuresOf(named, declared);
							return closures.some(([closed, end]) =>
								usedAfter(closed, end, at)
							);
						}
					});
				};
				/**
				 * @param {string} named a name
				 * @param {number} declared where its declaration ends
				 * @returns {[string, number][]} each closure declared after it that reads it, itself or through another, by name, and where its declaration ends
				 */
				const closuresOf = (named, declared) => {
					/** @type {Map<string, number>} */
					const found = new Map();
					/**
					 * @param {number} node a node
					 * @param {Set<string>} read names
					 * @returns {boolean} whether it reads one
					 */
					const reads = (node, read) =>
						(site.type(node) === NodeType.Identifier &&
							read.has(site.name(node))) ||
						[...site.children(node)].some((child) => reads(child, read));
					/**
					 * @param {number} node a node
					 */
					const visit = (node) => {
						for (const child of site.children(node)) {
							if (site.end(child) <= declared) continue;
							const type = site.type(child);
							const init =
								type === NodeType.VariableDeclarator
									? site.field(0, Field.init, child)
									: 0;
							const closed =
								type === NodeType.FunctionDeclaration ||
								(init !== 0 &&
									(site.type(init) === NodeType.ArrowFunctionExpression ||
										site.type(init) === NodeType.FunctionExpression));
							const id = closed ? site.field(0, Field.id, child) : 0;
							if (
								id !== 0 &&
								site.type(id) === NodeType.Identifier &&
								site.start(child) >= declared &&
								!found.has(site.name(id)) &&
								reads(child, new Set([named, ...found.keys()]))
							) {
								found.set(site.name(id), site.end(child));
							}
							visit(child);
						}
					};
					// One declared before the closure it calls is found the next time round.
					for (let known = -1; known !== found.size;) {
						known = found.size;
						visit(fn);
					}
					return [...found];
				};
				/**
				 * @param {PlaceLoan} loan a loan
				 * @param {number} at a point
				 * @param {Set<PlaceLoan>=} seen those asked already
				 * @returns {boolean} whether the name it is lent to is used after, or one lent from that
				 */
				const isActive = (loan, at, seen = new Set()) =>
					loan.lentAt(at) ||
					loans.some((other) => {
						if (
							other === loan ||
							other.from !== loan.scope ||
							startOf(other.place) !== loan.named ||
							seen.has(other)
						) {
							return false;
						}
						seen.add(other);
						return isActive(other, at, seen);
					});
				/**
				 * Notes a write of what a function around this closure declares, which
				 * its caller's borrows of that may not outlive.
				 * @param {string | null} place the place written
				 */
				const noteWrite = (place) => {
					if (closure === null || place === null) return;
					const named = startOf(place);
					const scope = scopeOf(named);
					const binding = scope === null ? undefined : scope.get(named);
					const captured = closure.captures.get(named);
					if (
						binding === undefined ||
						captured === undefined ||
						originOf(binding) !== originOf(captured)
					) {
						return;
					}
					closure.lifted.writes.set(place, originOf(captured));
				};
				/**
				 * @param {string} place a place
				 * @param {string} other another
				 * @returns {boolean} whether one holds the other, or they are one
				 */
				const overlaps = (place, other) =>
					place === other ||
					other.startsWith(`${place}.`) ||
					place.startsWith(`${other}.`);
				/**
				 * @param {string} named a local
				 * @returns {string[]} the places lent to it, itself or through another local
				 */
				const lentTo = (named) => {
					/** @type {Set<string>} */
					const places = new Set();
					const names = new Set([named]);
					for (const name of names) {
						const scope = scopeOf(name);
						for (const loan of loans) {
							if (loan.named !== name || loan.scope !== scope) continue;
							places.add(loan.place);
							names.add(startOf(loan.place));
						}
					}
					return [...places];
				};

				/**
				 * @param {number} node an expression
				 * @returns {string | null} the place it names, as `a.b`; an item, as its array
				 */
				const placeName = (node) => {
					if (site.type(node) === NodeType.Identifier) return site.name(node);
					if (site.type(node) === NodeType.ThisExpression) return "this";
					const holder = tableReceiver(node);
					if (holder !== node) return placeName(holder);
					if (site.type(node) !== NodeType.MemberExpression) return null;
					const object = placeName(site.field(0, Field.object, node));
					if (object === null || site.flag(Flag.computed, node)) return object;
					return `${object}.${site.name(site.field(0, Field.property, node))}`;
				};

				/**
				 * Whether a binding is used after a point, as Rust's non-lexical lifetimes
				 * read it: in a loop begun after the binding, a use lasts to the loop's end;
				 * past a block around the point that ends in `return`, none is reached.
				 * @param {string} name the binding
				 * @param {number} declared where its declaration ends
				 * @param {number} at the point
				 * @returns {boolean} whether a use is reached from there
				 */
				const usedAfter = (name, declared, at) => {
					/** @type {number[]} */
					const cuts = [];
					// What runs once a `return` around the point is reached: each `finally`.
					/** @type {number[]} */
					const landings = [];
					/** @type {[number, number][]} */
					const uses = [];
					/**
					 * @param {number} node a node
					 * @param {number} loopEnd the end of the outermost loop begun after the declaration, `-1` outside one
					 * @param {boolean} switched whether a `switch` begun after the declaration holds the node
					 */
					const visit = (node, loopEnd, switched) => {
						for (const child of site.children(node)) {
							const type = site.type(child);
							const end =
								loopEnd === -1 &&
								site.start(child) > declared &&
								(type === NodeType.ForStatement ||
									type === NodeType.ForOfStatement ||
									type === NodeType.ForInStatement ||
									type === NodeType.WhileStatement ||
									type === NodeType.DoWhileStatement)
									? site.end(child)
									: loopEnd;
							const inSwitch =
								switched ||
								(type === NodeType.SwitchStatement &&
									site.start(child) > declared);
							const count =
								type === NodeType.BlockStatement
									? site.fieldCount(Field.body, child)
									: 0;
							const lastNode =
								count > 0 ? site.field(count - 1, Field.body, child) : 0;
							const last = lastNode === 0 ? 0 : site.type(lastNode);
							if (
								type === NodeType.TryStatement &&
								site.start(child) <= at &&
								at < site.end(child)
							) {
								for (const part of [Field.handler, Field.finalizer]) {
									const landing = site.field(0, part, child);
									if (landing !== 0) landings.push(landing);
								}
							}
							// A `continue` ends the turn of a loop the binding is declared in, and
							// a `break` without a label leaves it; a `return` written alone,
							// `if (x) return (…)`, ends the path too.
							if (
								site.start(child) <= at &&
								at < site.end(child) &&
								(last === NodeType.ReturnStatement ||
									type === NodeType.ReturnStatement ||
									(last === NodeType.ContinueStatement && loopEnd === -1) ||
									(last === NodeType.BreakStatement &&
										loopEnd === -1 &&
										!switched &&
										site.field(0, Field.label, lastNode) === 0))
							) {
								cuts.push(child);
							}
							// `x.name` names a property, not the binding.
							if (
								type === NodeType.Identifier &&
								site.start(child) > declared &&
								site.name(child) === name &&
								!(
									site.type(node) === NodeType.MemberExpression &&
									!site.flag(Flag.computed, node) &&
									site.field(0, Field.property, node) === child
								)
							) {
								uses.push([
									site.start(child),
									end === -1 ? site.end(child) : end
								]);
							}
							visit(child, end, inSwitch);
						}
					};
					visit(fn, -1, false);
					return uses.some(
						([start, until]) =>
							until > at &&
							cuts.every((block) =>
								[block, ...landings].some(
									(part) => start >= site.start(part) && start < site.end(part)
								)
							)
					);
				};

				/**
				 * @param {string | null} place a place
				 * @param {number} at where it is moved, borrowed mutably or written
				 * @returns {boolean} whether it is lent there, or a place it holds or is held by
				 */
				const isLent = (place, at) =>
					place !== null &&
					loans.some(
						(loan) => overlaps(place, loan.place) && isActive(loan, at)
					);

				// Each place a `const`'s instance keeps as a `MutablyBorrowed<T, "a">`.
				/** @type {{ place: string, named: string, declared: number }[]} */
				const exclusives = [];
				/**
				 * Refuses keeping as a `MutablyBorrowed<T, "a">` what others may hold,
				 * whose uses this function does not show.
				 * @param {number} arg what is lent
				 * @param {string} root the name it starts from
				 * @param {string} made the class keeping it
				 */
				const checkExclusive = (arg, root, made) => {
					const scope = scopeOf(root);
					const binding = scope === null ? undefined : scope.get(root);
					const captured =
						closure === null ? undefined : closure.captures.get(root);
					const isOutside =
						(root !== "this" && binding === undefined) ||
						(root === "this" && closure !== null) ||
						(binding !== undefined &&
							captured !== undefined &&
							originOf(binding) === originOf(captured));
					let isHeld =
						isOutside ||
						(binding !== undefined && binding.raw === true) ||
						cellOf(arg).granted;
					for (let node = arg; !isHeld;) {
						const type = facts.types.get(rangeKey(site, node)) || null;
						if (type !== null && isShared(unwrapped(type) || type)) {
							isHeld = true;
						}
						const receiver = tableReceiver(node);
						if (receiver !== node) {
							node = receiver;
							continue;
						}
						if (site.type(node) !== NodeType.MemberExpression) break;
						const object = site.field(0, Field.object, node);
						const holder = facts.types.get(rangeKey(site, object)) || null;
						if (
							!site.flag(Flag.computed, node) &&
							holder !== null &&
							isRawField(
								unwrapped(holder) || holder,
								site.name(site.field(0, Field.property, node))
							)
						) {
							isHeld = true;
						}
						node = object;
					}
					if (!isHeld) return;
					throw new Refusal(
						`a \`${made}\` keeps a \`MutablyBorrowed<T, "a">\`, which only what this function owns or is lent mutably gives: not a static, a \`RefCell<T>\`, a counted instance or what a closure captures`,
						site.start(arg)
					);
				};
				/**
				 * Refuses each use of what an instance keeps as a `MutablyBorrowed<T, "a">`
				 * while that instance, or what it lends, is still used, as rustc does.
				 */
				const checkExclusives = () => {
					/** @type {Set<number>} */
					const told = new Set(refused.map(({ start }) => start));
					/**
					 * @param {number} node an expression
					 * @returns {boolean} whether it is a number, a boolean or a string, which holds no borrow
					 */
					const isPlain = (node) => {
						const type = facts.types.get(rangeKey(site, node)) || null;
						/** @type {Set<string>} */
						const types = new Set(type === null ? [] : [type]);
						if (type === null) {
							if (site.type(node) !== NodeType.Identifier) return false;
							const name = site.name(node);
							for (const each of declaredTypes.get(name) || []) types.add(each);
							const captured =
								closure === null ? undefined : closure.captures.get(name);
							if (captured !== undefined) types.add(captured.type);
							// Nothing lent is given to the module's own.
							if (types.size === 0) return globals.has(name);
						}
						return [...types].every(
							(each) =>
								!isFunctionType(each) && (isText(each) || !mayBorrow(each))
						);
					};
					/**
					 * @param {number} node a node
					 * @param {(child: number) => boolean} test what is looked for
					 * @returns {boolean} whether it is there
					 */
					const some = (node, test) => {
						if (test(node)) return true;
						// `box.hooks` and `{ hooks: 1 }` name a property, not a local.
						const type = site.type(node);
						const isKeyed =
							(type === NodeType.MemberExpression ||
								type === NodeType.Property) &&
							!site.flag(Flag.computed, node);
						const part =
							type === NodeType.Property ? Field.key : Field.property;
						const key = isKeyed ? site.field(0, part, node) : 0;
						const value =
							type === NodeType.Property ? site.field(0, Field.value, node) : 0;
						return [...site.children(node)].some(
							(child) => (child !== key || child === value) && some(child, test)
						);
					};
					/**
					 * @param {number} node a node
					 * @returns {boolean} whether it is a function
					 */
					const isFunction = (node) =>
						site.type(node) === NodeType.ArrowFunctionExpression ||
						site.type(node) === NodeType.FunctionExpression;
					/**
					 * Each name given a value made of what is looked for, which may borrow it.
					 * @param {(node: number) => boolean} names whether a node is what is looked for
					 * @param {number} left the declarator left out
					 * @param {string | null=} lent the place looked for, `null` for a name
					 * @returns {Map<string, number>} each, and the last assignment giving it one, `0` for none
					 */
					const heldBy = (names, left, lent = null) => {
						/** @type {Map<string, number>} */
						const held = new Map();
						/** @type {Set<string>} */
						const closures = new Set();
						/**
						 * @param {number} node a node
						 * @returns {boolean} whether it is a name already found
						 */
						const isNamed = (node) =>
							site.type(node) === NodeType.Identifier &&
							held.has(site.name(node));
						/**
						 * @param {number} node a node
						 * @returns {boolean} whether it is what is looked for, or a name already found
						 */
						const isHeld = (node) => names(node) || isNamed(node);
						/**
						 * Whether an expression reaches what is looked for: `x.a` is that field
						 * alone, though `x` holds others too.
						 * @param {number} node an expression
						 * @returns {boolean} whether it does
						 */
						const reaches = (node) => {
							if (isHeld(node)) return true;
							if (
								site.type(node) === NodeType.MemberExpression &&
								!site.flag(Flag.computed, node) &&
								placeName(node) !== null
							) {
								const object = site.field(0, Field.object, node);
								const shape = layouts.get(
									unwrapped(facts.types.get(rangeKey(site, object)) || "") || ""
								);
								if (
									shape !== undefined &&
									shape.fields.has(
										site.name(site.field(0, Field.property, node))
									)
								) {
									return some(object, isNamed);
								}
							}
							return [...site.children(node)].some(reaches);
						};
						/**
						 * @param {number} pattern a name or a pattern
						 * @param {number} given what it is given
						 * @param {number} assignment the assignment, `0` for a declaration
						 */
						const bind = (pattern, given, assignment) => {
							if (given === 0 || !reaches(given)) return;
							const place = placeName(given);
							const shape = layouts.get(
								unwrapped(facts.types.get(rangeKey(site, given)) || "") || ""
							);
							// `const { a, b } = x` holds of `x` the fields it names, each its own.
							if (
								lent !== null &&
								site.type(pattern) === NodeType.ObjectPattern &&
								place !== null &&
								shape !== undefined &&
								!some(given, isNamed)
							) {
								const count = site.fieldCount(Field.properties, pattern);
								for (let i = 0; i < count; i++) {
									const property = site.field(i, Field.properties, pattern);
									const name = site.field(0, Field.value, property);
									const key = site.name(site.field(0, Field.key, property));
									if (!isPlain(name) && overlaps(`${place}.${key}`, lent)) {
										held.set(site.name(name), held.get(site.name(name)) || 0);
									}
								}
								return;
							}
							const isClosure = some(
								given,
								(node) =>
									isFunction(node) ||
									(site.type(node) === NodeType.Identifier &&
										closures.has(site.name(node)))
							);
							some(pattern, (node) => {
								if (
									site.type(node) === NodeType.Identifier &&
									(isFunction(bareOf(given)) || !isPlain(node)) &&
									(isClosure || !ownedStarts.has(site.start(node)))
								) {
									const name = site.name(node);
									held.set(name, assignment || held.get(name) || 0);
									if (isClosure) closures.add(name);
								}
								return false;
							});
						};
						/**
						 * @param {number} node a node
						 */
						const visit = (node) => {
							const type = site.type(node);
							if (type === NodeType.VariableDeclarator && node !== left) {
								bind(
									site.field(0, Field.id, node),
									site.field(0, Field.init, node),
									0
								);
							} else if (type === NodeType.AssignmentExpression) {
								const target = site.field(0, Field.left, node);
								if (site.type(target) !== NodeType.MemberExpression) {
									bind(target, site.field(0, Field.right, node), node);
								}
							} else if (type === NodeType.ForOfStatement) {
								bind(
									site.field(0, Field.left, node),
									site.field(0, Field.right, node),
									0
								);
							} else if (
								type === NodeType.FunctionDeclaration &&
								some(site.field(0, Field.body, node), isHeld)
							) {
								const name = site.name(site.field(0, Field.id, node));
								held.set(name, 0);
								closures.add(name);
							}
							for (const child of site.children(node)) visit(child);
						};
						for (let known = -1; known !== held.size;) {
							known = held.size;
							visit(site.field(0, Field.body, fn));
						}
						return held;
					};
					for (const { place, named, declared } of exclusives) {
						/** @type {number} */
						let declarator = 0;
						some(fn, (node) => {
							if (
								site.type(node) === NodeType.VariableDeclarator &&
								site.end(node) === declared
							) {
								declarator = node;
							}
							return declarator !== 0;
						});
						const users = heldBy(
							(node) =>
								site.type(node) === NodeType.Identifier &&
								site.name(node) === named,
							0
						);
						for (const [name, assignment] of users) {
							if (assignment === 0) continue;
							throw new Refusal(
								`\`${name}\` is assigned what \`${named}\` lends, which keeps a \`MutablyBorrowed<T, "a">\`: declare it with that value`,
								site.start(assignment)
							);
						}
						// Refused where it is made, it refuses no use of what it met.
						const [from, to] = [site.start(declarator), site.end(declarator)];
						if (refused.some(({ start }) => from <= start && start < to)) {
							continue;
						}
						const lenders = heldBy(
							(node) => {
								const read = placeName(node);
								return read !== null && overlaps(read, place);
							},
							declarator,
							place
						);
						// Another instance keeping it is refused where it is made.
						for (const { named: other } of exclusives) lenders.delete(other);
						/** @type {[number, number][]} */
						const looped = [];
						const isUser = (/** @type {number} */ node) =>
							site.type(node) === NodeType.Identifier &&
							(site.name(node) === named || users.has(site.name(node)));
						some(fn, (node) => {
							if (
								site.type(node) === NodeType.ForOfStatement &&
								some(site.field(0, Field.right, node), isUser)
							) {
								looped.push([
									site.start(site.field(0, Field.body, node)),
									site.end(node)
								]);
							}
							return false;
						});
						/**
						 * @param {number} at a point
						 * @returns {boolean} whether the instance, or what it lends, is used from there on
						 */
						const isUsed = (at) =>
							[named, ...users.keys()].some((name) =>
								usedAfter(name, declared, at)
							) || looped.some(([from, to]) => from <= at && at < to);
						/**
						 * @param {number} node a place read
						 * @param {string} read its name
						 * @param {number} at where what holds it starts
						 */
						const refuse = (node, read, at) => {
							const start = site.start(node);
							if (start <= declared || told.has(start) || !isUsed(at)) return;
							told.add(start);
							borrowError(
								isPlain(node) ? "E0503" : "E0502",
								isPlain(node)
									? `cannot use \`${read}\` because it was mutably borrowed`
									: `cannot borrow \`${read}\` as immutable because it is also borrowed as mutable`,
								node
							);
						};
						/**
						 * @param {number} node a place
						 * @param {number} at where what holds it starts
						 */
						const visitPlace = (node, at) => {
							let read = node;
							for (let part = node; ;) {
								const receiver = tableReceiver(part);
								if (receiver !== part) {
									const count = site.fieldCount(Field.arguments, part);
									for (let i = 0; i < count; i++) {
										visit(site.field(i, Field.arguments, part), at);
									}
									part = receiver;
									continue;
								}
								if (site.type(part) !== NodeType.MemberExpression) {
									const root = placeName(part);
									if (root !== null && lenders.has(root)) read = part;
									break;
								}
								const object = site.field(0, Field.object, part);
								const property = site.field(0, Field.property, part);
								if (site.flag(Flag.computed, part)) {
									visit(property, at);
								} else {
									// What is no field reads all of its object: a method, a getter, a length.
									const holder =
										facts.types.get(rangeKey(site, object)) || null;
									const layout =
										holder === null
											? undefined
											: layouts.get(unwrapped(holder) || holder);
									if (
										layout === undefined ||
										!layout.fields.has(site.name(property))
									) {
										read = object;
									}
								}
								part = object;
							}
							const name = placeName(read);
							if (
								name !== null &&
								(lenders.has(startOf(name)) || overlaps(name, place))
							) {
								refuse(read, name, at);
							}
						};
						/**
						 * Whether `const { a } = x` names only fields apart from the place.
						 * @param {number} declarator a declaration's `pattern = value`
						 * @param {number} init its value
						 * @returns {boolean} whether it does
						 */
						const namesOthers = (declarator, init) => {
							const id = site.field(0, Field.id, declarator);
							const taken = placeName(init);
							const type = facts.types.get(rangeKey(site, init)) || "";
							if (
								site.type(id) !== NodeType.ObjectPattern ||
								taken === null ||
								lenders.has(startOf(taken)) ||
								!layouts.has(unwrapped(type) || type)
							) {
								return false;
							}
							const count = site.fieldCount(Field.properties, id);
							for (let i = 0; i < count; i++) {
								const property = site.field(i, Field.properties, id);
								if (
									site.type(property) !== NodeType.Property ||
									site.flag(Flag.computed, property) ||
									overlaps(
										`${taken}.${site.name(site.field(0, Field.key, property))}`,
										place
									)
								) {
									return false;
								}
							}
							return true;
						};
						/**
						 * @param {number} node a node
						 * @param {number} at where the outermost call or function around it starts, `-1` outside one
						 */
						const visit = (node, at) => {
							const type = site.type(node);
							const from =
								at === -1 &&
								(type === NodeType.CallExpression ||
									type === NodeType.NewExpression ||
									type === NodeType.FunctionDeclaration ||
									isFunction(node))
									? site.start(node)
									: at;
							const point = from === -1 ? site.start(node) : from;
							// `a.b[i].c` is one place, which none of its parts is read apart from.
							if (placeName(node) !== null) {
								visitPlace(node, point);
							} else if (type === NodeType.Property) {
								if (site.flag(Flag.computed, node)) {
									visit(site.field(0, Field.key, node), point);
								}
								visit(site.field(0, Field.value, node), from);
							} else if (
								type === NodeType.MemberExpression &&
								!site.flag(Flag.computed, node)
							) {
								visit(site.field(0, Field.object, node), from);
							} else if (type === NodeType.VariableDeclarator) {
								const init = site.field(0, Field.init, node);
								if (init !== 0 && !namesOthers(node, init)) visit(init, from);
							} else {
								for (const child of site.children(node)) visit(child, from);
							}
						};
						visit(site.field(0, Field.body, fn), -1);
					}
				};

				/**
				 * Reports a mutable borrow of what is lent, as rustc does.
				 * @param {string} place the place borrowed
				 * @param {number} at where the borrow starts
				 * @param {number} node where it is reported
				 * @param {string=} by what borrows it, where that is not the place's own use
				 */
				const refuseMutable = (place, at, node, by = "") => {
					const twice = loans.some(
						(loan) =>
							loan.mutable && overlaps(place, loan.place) && isActive(loan, at)
					);
					borrowError(
						twice ? "E0499" : "E0502",
						`cannot borrow \`${place}\` as mutable${by} ${
							twice
								? "more than once at a time"
								: "because it is also borrowed as immutable"
						}`,
						node
					);
				};

				// `this` in a method: a borrow, mutable in a constructor or `&mut self` method.
				const mutatesThis =
					closure === null ? signature.mutatesThis : closure.mutatesThis;
				/** @type {Binding} */
				const thisBinding = {
					index: 0,
					type: thisType === null ? "" : thisType,
					global: null,
					owned: false,
					mode: mutatesThis ? "borrowMut" : "borrow",
					mutable: mutatesThis,
					name: "this",
					start: site.start(fn)
				};

				/**
				 * @param {number} node an expression
				 * @returns {number} the map when it is `map.get(key)`, else itself
				 */
				const tableReceiver = (node) => {
					if (site.type(node) !== NodeType.CallExpression) return node;
					// `items.sort()` gives its array back, one that has a name lent.
					const worked = selfReceiver(node);
					if (worked !== 0) return makesArray(worked) ? node : worked;
					const callee = site.field(0, Field.callee, node);
					if (
						site.type(callee) !== NodeType.MemberExpression ||
						site.flag(Flag.computed, callee)
					) {
						return node;
					}
					const object = site.field(0, Field.object, callee);
					const property = site.name(site.field(0, Field.property, callee));
					const written = facts.types.get(rangeKey(site, object));
					const type = written === undefined ? null : written;
					// A method returning only `this` lends its receiver back.
					const method =
						type === null
							? null
							: methodOf(/** @type {string} */ (unwrapped(type)), property);
					if (method !== null) {
						const called = facts.signatures.get(method);
						return called !== undefined && called.lendsThis ? object : node;
					}
					// A map that may be `null` lends its value too, read as its `unwrap` would.
					return property === "get" &&
						mapTypes(optionalBase(String(type)) || type) !== null
						? object
						: node;
				};

				/**
				 * @param {number} node an expression
				 * @returns {boolean} whether it is `map.get(k)`, which lends the map's value
				 */
				const lendsEntry = (node) => {
					const map = tableReceiver(node);
					if (map === node || selfReceiver(node) !== 0) return false;
					const type = facts.types.get(rangeKey(site, map)) || null;
					return (
						type !== null && tableValueOf(unwrapped(type) || type) !== null
					);
				};

				/**
				 * @param {number} node an identifier or `this`
				 * @returns {Binding | null} its binding, `null` for anything else
				 */
				const bindingOf = (node) => {
					if (
						(site.type(node) === NodeType.ThisExpression ||
							site.type(node) === NodeType.Super) &&
						thisType !== null
					) {
						return thisBinding;
					}
					return site.type(node) === NodeType.Identifier
						? lookup(site.name(node), node)
						: null;
				};

				/**
				 * @param {number} node an expression
				 * @returns {boolean} whether it only reads: names, literals, fields and items of them, and operators over those
				 */
				const readsOnly = (node) => {
					switch (site.type(node)) {
						case NodeType.Identifier:
						case NodeType.Literal:
						case NodeType.ThisExpression:
							return true;
						case NodeType.ParenthesizedExpression:
							return readsOnly(site.field(0, Field.expression, node));
						case NodeType.MemberExpression:
							return (
								readsOnly(site.field(0, Field.object, node)) &&
								(!site.flag(Flag.computed, node) ||
									readsOnly(site.field(0, Field.property, node)))
							);
						case NodeType.BinaryExpression:
							return (
								readsOnly(site.field(0, Field.left, node)) &&
								readsOnly(site.field(0, Field.right, node))
							);
						default:
							return false;
					}
				};

				/**
				 * @param {number} node an expression
				 * @returns {boolean} whether making its value costs nothing but memory: `undefined`, a literal, a name, an empty `[]`, an empty `new Map()`, `Set` or `WeakMap`, an object of such values however cast, or `Array.from({ length: n }, () => …)` of one
				 */
				const costsNothing = (node) => {
					while (site.type(node) === NodeType.ParenthesizedExpression) {
						node = site.field(0, Field.expression, node);
					}
					switch (site.type(node)) {
						case NodeType.Identifier:
						case NodeType.Literal:
							return true;
						case NodeType.NewExpression: {
							// An empty `new Map()`, `new Set()` or `new WeakMap()`.
							const made = site.field(0, Field.callee, node);
							return (
								site.fieldCount(Field.arguments, node) === 0 &&
								site.type(made) === NodeType.Identifier &&
								(site.name(made) === "Map" ||
									site.name(made) === "Set" ||
									site.name(made) === "WeakMap")
							);
						}
						case NodeType.ArrayExpression:
							return site.fieldCount(Field.elements, node) === 0;
						case NodeType.ObjectExpression: {
							// Or of properties each costing nothing, `{ writer: undefined }`.
							const count = site.fieldCount(Field.properties, node);
							for (let i = 0; i < count; i++) {
								const property = site.field(i, Field.properties, node);
								if (
									site.type(property) !== NodeType.Property ||
									site.flag(Flag.computed, property) ||
									!costsNothing(site.field(0, Field.value, property))
								) {
									return false;
								}
							}
							return true;
						}
						case NodeType.CallExpression: {
							const callee = site.field(0, Field.callee, node);
							const made = site.field(1, Field.arguments, node);
							return (
								site.type(callee) === NodeType.MemberExpression &&
								!site.flag(Flag.computed, callee) &&
								site.type(site.field(0, Field.object, callee)) ===
									NodeType.Identifier &&
								site.name(site.field(0, Field.object, callee)) === "Array" &&
								site.name(site.field(0, Field.property, callee)) === "from" &&
								site.fieldCount(Field.arguments, node) === 2 &&
								site.type(site.field(0, Field.arguments, node)) ===
									NodeType.ObjectExpression &&
								site.type(made) === NodeType.ArrowFunctionExpression &&
								site.fieldCount(Field.params, made) === 0 &&
								site.flag(Flag.expression, made) &&
								costsNothing(site.field(0, Field.body, made))
							);
						}
						default:
							return false;
					}
				};

				/**
				 * @param {string} type a record
				 * @param {() => ExpressionRef} record a new one
				 * @returns {ExpressionRef[]} what gives it its one holder, and no weak one, where those are counted
				 */
				const firstHolder = (type, record) => [
					...(isShared(type)
						? [
								module.i32.store(
									holdersAt(type),
									4,
									record(),
									module.i32.const(1)
								)
							]
						: []),
					...(programWeak.has(type)
						? [
								module.i32.store(
									holdersAt(type) + 4,
									4,
									record(),
									module.i32.const(0)
								)
							]
						: [])
				];

				/**
				 * A counted instance read where it is held, one more holder counted.
				 * @param {number} node a name or a field holding one, perhaps `null`
				 * @returns {ExpressionRef} the instance, held once more
				 */
				const sharedCopy = (node) => {
					if (programStatic.has(optionalBase(typeAt(node)) || typeAt(node))) {
						return lower(node).expression;
					}
					const held = addLocal(binaryen.i32);
					const get = () => module.local.get(held, binaryen.i32);
					const at = holdersAt(typeAt(node));
					const read = lower(node);
					return module.block(
						null,
						[
							module.local.set(
								held,
								convert(read.expression, read.type, typeAt(node), node)
							),
							module.if(
								get(),
								module.i32.store(
									at,
									4,
									get(),
									module.i32.add(
										module.i32.load(at, 4, get()),
										module.i32.const(1)
									)
								)
							),
							get()
						],
						binaryen.i32
					);
				};

				/**
				 * Rust's E0505 for what `using` declares: JavaScript drops it at its
				 * scope's end whatever holds it then, so it never moves out.
				 * @param {Binding} binding a `using` binding
				 * @param {number} node where it moves
				 */
				const usingMoved = (binding, node) => {
					borrowError(
						"E0505",
						`cannot move out of \`${binding.name}\`: \`using\` drops it at the end of its scope whatever holds it then, so lend it instead`,
						node
					);
				};

				/**
				 * Moves an owned value out of where it is: a binding, set to `0` as
				 * Rust's drop flag, so its scope's end releases nothing; or a new value.
				 * @param {number} node what moves
				 * @param {{ index: number, name: string, kind: string }[]} lent what the same call borrows before it
				 * @returns {ExpressionRef} the value
				 */
				const moveValue = (node, lent) => {
					const binding = bindingOf(node);
					if (binding === null) return ownedValue(node, typeAt(node));
					refuseBorrower(binding.type, node);
					// A counted instance is copied, one more holder, as Rust's `Rc::clone`.
					if (isShared(typeAt(node))) return sharedCopy(node);
					const empty =
						binding.global === null ? undefined : emptyArrays.get(binding.name);
					if (empty !== undefined) {
						usesArrayHelpers = true;
						return module.call(
							NEW_ARRAY,
							[module.i32.const(0), module.i32.const(shiftOf(empty))],
							binaryen.i32
						);
					}
					if (binding.mode === "borrow" || binding.mode === "borrowMut") {
						borrowError(
							"E0507",
							binding.global !== null
								? `cannot move out of static item \`${binding.name}\``
								: `cannot move out of \`${binding.name}\`, which is behind a ${
										binding.mode === "borrow" ? "shared" : "mutable"
									} reference`,
							node
						);
						return module.local.get(binding.index, binaryen.i32);
					}
					if (binding.using === true) usingMoved(binding, node);
					if (
						lent.some(
							({ index, name: other }) =>
								index === binding.index ||
								lentTo(other).some((from) => overlaps(from, binding.name))
						) ||
						isLent(binding.name, site.start(node))
					) {
						borrowError(
							"E0505",
							`cannot move out of \`${binding.name}\` because it is borrowed`,
							node
						);
					}
					localGone(MOVES, binding);
					current.events.push({
						kind: "move",
						index: binding.index,
						name: binding.name,
						start: site.start(node)
					});
					const moved = addLocal(binaryen.i32);
					return module.block(
						null,
						[
							module.local.set(
								moved,
								module.local.get(binding.index, binaryen.i32)
							),
							module.local.set(binding.index, module.i32.const(0)),
							module.local.get(moved, binaryen.i32)
						],
						binaryen.i32
					);
				};

				/**
				 * Lends a binding to a call, checking the borrow against the binding
				 * and against what the same call borrows already.
				 * @param {number} given what is lent
				 * @param {string} type its type
				 * @param {"borrow" | "borrowMut"} kind a shared or a mutable borrow
				 * @param {{ index: number, name: string, kind: string }[]} lent what the call borrows so far
				 * @param {number=} activates where a mutable borrow starts, past the call's arguments as Rust's two-phase borrows
				 * @param {string[]=} fields the only fields lent, as a pattern's: Rust splits a borrow by field
				 * @returns {ExpressionRef} the value lent
				 */
				const lendValue = (given, type, kind, lent, activates, fields) => {
					const node = liveOf(given);
					// A new array a call works on in place, held where the call keeps it.
					const working = workedOn.get(node);
					if (working !== undefined) {
						return module.local.get(working, binaryen.i32);
					}
					/**
					 * @param {number} side an expression
					 * @returns {boolean} whether it is `c ? { … } : undefined`, each side a new record or absent
					 */
					const isFresh = (side) =>
						site.type(side) === NodeType.ConditionalExpression &&
						[Field.consequent, Field.alternate].every((part) => {
							const value = site.field(0, part, side);
							return (
								isUndefined(value) ||
								site.type(value) === NodeType.ObjectExpression
							);
						});
					// Nothing lent, `f(null)` to a `T | null`: the null pointer.
					if (isUndefined(node) && optionalBase(type) !== null) {
						return module.i32.const(0);
					}
					// A field is lent through what holds it, as Rust borrows `x.field` from `x`.
					// An item is lent through its array, as Rust borrows `a[i]` from `a`.
					// A map's value is lent through its map, as Rust borrows `m[&k]` from `m`.
					const holder =
						site.type(node) === NodeType.MemberExpression
							? site.field(0, Field.object, node)
							: tableReceiver(node);
					if (isStaticCall(node)) {
						const lentBack = staticValue(node, type);
						if (kind === "borrowMut") {
							changesCell(node, false);
							if (isLentShared(node)) refuseShared(node);
						}
						const callee = site.field(0, Field.callee, node);
						if (site.type(callee) === NodeType.MemberExpression) {
							const lender = site.field(0, Field.object, callee);
							const place = isBorrowing(typeAt(lender))
								? placeName(lender)
								: null;
							if (place !== null) {
								lent.push({ index: -1, name: startOf(place), kind: "borrow" });
							}
						}
						return lentBack;
					}
					// `S.items[i]` is lent through `S`, the place's root, as Rust borrows it;
					// `this.stack[i].declared` through `this`, an array's item as a field.
					let root = holder;
					while (
						root !== node &&
						site.type(root) === NodeType.MemberExpression &&
						(!site.flag(Flag.computed, root) ||
							listElement(
								unwrapped(typeAt(site.field(0, Field.object, root))) || ""
							) !== null)
					) {
						root = site.field(0, Field.object, root);
					}
					if (kind === "borrowMut" && isLentShared(root)) refuseShared(node);
					const binding = bindingOf(root);
					// A new array or object lent, `[…].includes(x)`, or one a function
					// returns: Rust's temporary, released when the statement ends.
					if (
						binding === null &&
						holder === node &&
						(isFresh(node) ||
							site.type(node) === NodeType.ArrayExpression ||
							site.type(node) === NodeType.ObjectExpression ||
							site.type(node) === NodeType.NewExpression ||
							(site.type(node) === NodeType.CallExpression &&
								(site.type(site.field(0, Field.callee, node)) ===
									NodeType.Identifier ||
									// `this.parseClass(this.startNode())`: a method's new value.
									isOwned(typeAt(node)))))
					) {
						const temporary = addLocal(binaryen.i32);
						pendingOwned.push([temporary, type]);
						unwound(temporary, type);
						return module.local.tee(
							temporary,
							ownedValue(node, type),
							binaryen.i32
						);
					}
					if (binding === null) {
						throw new Refusal(
							"a borrowed array or object needs a binding: a temporary waits for drops",
							site.start(node)
						);
					}
					// What a `RefCell<T>` holds is written through any borrow, checked apart.
					const written = kind === "borrowMut" ? cellOf(node) : null;
					const lendable = () => {
						if (binding === thisBinding && holder === node) {
							return module.local.get(0, binaryen.i32);
						}
						const value = valueAs(node, type);
						if (kind === "borrowMut") changesCell(node, false);
						return value;
					};
					if (written !== null && written.granted) {
						lent.push({
							index: binding.index,
							name: binding.name,
							kind: "borrow"
						});
						return lendable();
					}
					const lender = kind === "borrowMut" ? behindBorrow(node, true) : null;
					if (lender !== null) {
						borrowError(
							"E0596",
							`cannot borrow \`${placeName(node)}\` as mutable, as \`${lender}\` is behind a \`&\` reference`,
							node
						);
						return lendable();
					}
					// A field lent, `grow(b.inner)`, is named whole, as rustc names it.
					const lentPlace =
						root === node ? binding.name : placeName(node) || binding.name;
					if (kind === "borrowMut" && binding.mode === "borrow") {
						borrowError(
							"E0596",
							binding.global === null
								? `cannot borrow \`${lentPlace}\` as mutable, as it is behind a \`&\` reference`
								: `cannot borrow immutable static item \`${binding.name}\` as mutable`,
							node
						);
					} else if (
						kind === "borrowMut" &&
						binding.mode === "own" &&
						!binding.mutable
					) {
						if (root === node) {
							notDeclaredMutable(binding, node);
						} else {
							borrowError(
								"E0596",
								`cannot borrow \`${lentPlace}\` as mutable, as \`${binding.name}\` is not declared as mutable`,
								node
							);
						}
					}
					// A raw pointer's borrows go unchecked, as in `unsafe`.
					if (binding.raw === true) return lendable();
					for (const other of lent) {
						// Every static has index -1, so its name tells two apart.
						if (other.index !== binding.index || other.name !== binding.name) {
							continue;
						}
						if (kind === "borrowMut" && other.kind === "borrowMut") {
							borrowError(
								"E0499",
								`cannot borrow \`${binding.name}\` as mutable more than once at a time`,
								node
							);
						} else if (kind === "borrowMut" || other.kind === "borrowMut") {
							borrowError(
								"E0502",
								`cannot borrow \`${binding.name}\` as ${
									kind === "borrowMut" ? "mutable" : "immutable"
								} because it is also borrowed as ${
									kind === "borrowMut" ? "immutable" : "mutable"
								}`,
								node
							);
						}
					}
					const place = placeName(node);
					if (kind === "borrowMut") noteWrite(place);
					// `f(items, scope)`: a name lent from what the same call borrows mutably.
					const aliased =
						kind === "borrowMut" && place !== null
							? lent.find(
									({ name: other }) =>
										other !== binding.name &&
										lentTo(other).some((from) => overlaps(from, place))
								)
							: undefined;
					if (aliased !== undefined) {
						borrowError(
							"E0502",
							`cannot borrow \`${place}\` as mutable because \`${aliased.name}\` borrows it as immutable`,
							node
						);
					}
					const conflict =
						kind === "borrowMut"
							? (fields === undefined || place === null
									? [place]
									: fields.map((field) => `${place}.${field}`)
								).find((part) =>
									isLent(
										part,
										activates === undefined ? site.start(node) : activates
									)
								)
							: undefined;
					if (typeof conflict === "string") {
						refuseMutable(
							conflict,
							activates === undefined ? site.start(node) : activates,
							node
						);
					}
					lent.push({ index: binding.index, name: binding.name, kind });
					return lendable();
				};

				/**
				 * What a call passes for a parameter it leaves out: a default written as
				 * a literal, else `undefined`, which a pointer holds as `0`.
				 * @param {Signature} called what it calls
				 * @param {number} i the parameter's place
				 * @returns {ExpressionRef} the value passed
				 */
				const leftOutArgument = (called, i) => {
					const type = /** @type {string} */ (called.parameters[i]);
					const given =
						called.defaults === undefined ? undefined : called.defaults[i];
					if (given !== undefined) return constant(type, Number(given));
					return optionalBase(type) !== null && !isOwned(type)
						? absentValue(type)
						: module.i32.const(0);
				};

				/**
				 * @param {number[]} args a call's arguments
				 * @param {Signature} called what it calls
				 * @param {{ index: number, name: string, kind: string }[]} lent what the call borrows already, its receiver's borrow
				 * @returns {ExpressionRef[]} each argument, moved, lent or copied as its parameter takes it
				 */
				const argumentsOf = (args, called, lent) =>
					called.parameters.map((written, i) => {
						const type = /** @type {string} */ (written);
						// A rest parameter gets a new array of what is passed from there on.
						if (called.rest === true && i === called.parameters.length - 1) {
							return restArray(args.slice(i), type);
						}
						if (i >= args.length) return leftOutArgument(called, i);
						const arg = args[i];
						const mode = called.modes[i];
						if (called.once !== undefined && called.once[i]) {
							escape(arg, calledOnce);
						}
						// One the callee keeps takes a frame of its own, as Rust's `F: 'static`.
						if (isFunctionType(type) && keepsParameter(called, i)) {
							keptBy = 0;
							escape(arg);
							refuseLent(arg);
						}
						if (
							functionOf(type) !== null ||
							(functionOf(unwrapped(type)) !== null &&
								(site.type(arg) === NodeType.ArrowFunctionExpression ||
									site.type(arg) === NodeType.FunctionExpression ||
									isMethodValue(arg)))
						) {
							return lowerFunctionValue(
								arg,
								type,
								escapes(liveOf(arg)),
								called.once === undefined || !called.once[i]
							);
						}
						// `null` is no left-out one: where the callee makes a default it stops
						// the program, as a `T | null` does wherever a `T` goes.
						if (
							called.made !== undefined &&
							called.made[i] === true &&
							!isUndefined(arg) &&
							typeAt(arg).endsWith(" | null")
						) {
							const held = /** @type {string} */ (optionalBase(type));
							return boxValue(valueAs(arg, held), held);
						}
						// An optional string's `undefined` is the `0` a left-out one is.
						if (
							i >= called.required &&
							isText(type) &&
							optionalBase(type) === null
						) {
							return valueAs(arg, optionalOf(type));
						}
						// A field's string, or boxed value, held for the call: the callee may
						// write the field, as the parser's `next()` does `this.value`.
						if (
							site.type(liveOf(arg)) === NodeType.MemberExpression &&
							(isText(type) || boxedOf(unwrapped(type) || type) !== null)
						) {
							return heldArgument(arg, type);
						}
						// A local record passed where a boxed value goes moves in, as it
						// does into a boxed field: the callee keeps it.
						// So is the string of what a call lends back of a field.
						if (
							site.type(arg) === NodeType.CallExpression &&
							!isFreed(typeAt(arg)) &&
							(isText(type) || boxedOf(unwrapped(type) || type) !== null)
						) {
							const open = openStates.length;
							const value = valueAs(arg, type);
							if (openStates.length === open) return value;
							closeStates(0, open);
							return heldValue(value, type);
						}
						// A default stands in for a number that is `undefined` when passed.
						const defaulted =
							called.defaults !== undefined &&
							called.defaults[i] !== undefined &&
							optionalBase(type) === null;
						if (defaulted && isUndefined(arg)) {
							return leftOutArgument(called, i);
						}
						const passed = defaulted ? typeAt(arg) : type;
						if (defaulted && optionalBase(passed) !== null) {
							const wasm = wasmType(passed, binaryen);
							const held = addLocal(wasm);
							const get = () => module.local.get(held, wasm);
							return module.block(
								null,
								[
									module.local.set(held, valueAs(arg, passed)),
									module.if(
										isAbsent(get(), passed),
										leftOutArgument(called, i),
										convert(
											unwrapValue(get(), passed),
											/** @type {string} */ (optionalBase(passed)),
											type,
											arg
										)
									)
								],
								wasmType(type, binaryen)
							);
						}
						if (!isOwned(type)) return valueAs(arg, type);
						// `undefined` where an owner may be left out: the null pointer, `None`.
						const mayBeLeftOut =
							optionalBase(type) === null && i >= called.required;
						if (
							(optionalBase(type) !== null || mayBeLeftOut) &&
							isUndefined(arg)
						) {
							return module.i32.const(0);
						}
						if (mode === "borrow" || mode === "borrowMut") {
							const open = openStates.length;
							// One that may be `undefined` is passed on as it is, left out there too.
							const value = lendValue(
								arg,
								mayBeLeftOut && optionalBase(typeAt(arg)) !== null
									? optionalOf(type)
									: type,
								mode,
								lent
							);
							// The callee may read an item of a list only lent to it.
							if (mode === "borrow") {
								for (const loan of openStates.slice(open)) {
									loan.items = DEEPEST;
								}
							}
							return value;
						}
						return moveValue(arg, lent);
					});

				/**
				 * @param {number} node an expression
				 * @returns {boolean} whether it names a method of its receiver, `this.parseParenItem`
				 */
				const isMethodValue = (node) => {
					if (
						site.type(node) !== NodeType.MemberExpression ||
						site.flag(Flag.computed, node)
					) {
						return false;
					}
					const receiver = unwrapped(typeAt(site.field(0, Field.object, node)));
					return (
						receiver !== null &&
						layouts.has(receiver) &&
						methodOf(
							receiver,
							site.name(site.field(0, Field.property, node))
						) !== null
					);
				};

				/**
				 * @param {number} given an expression
				 * @returns {number} it out of the parentheses of a cast
				 */
				const bareOf = (given) => {
					let node = liveOf(given);
					while (site.type(node) === NodeType.ParenthesizedExpression) {
						node = liveOf(site.field(0, Field.expression, node));
					}
					return node;
				};

				/**
				 * @param {number} arg a field read passed to a string or boxed parameter
				 * @param {string} type the parameter's type
				 * @returns {ExpressionRef} it, its string held once more until the statement ends
				 */
				const heldArgument = (arg, type) => {
					const text = addLocal(binaryen.i32);
					pendingTemps.push(text);
					unwound(text, "string");
					const place = isText(type) ? textPlaceOf(arg) : null;
					if (place !== null) {
						const read = addLocal(binaryen.i32);
						const { code, loan } = borrowText(read, text, arg, type, place);
						openLoans.push(loan);
						return module.block(
							null,
							[...code, module.local.get(read, binaryen.i32)],
							binaryen.i32
						);
					}
					return isText(type)
						? module.local.tee(text, ownedString(arg, type), binaryen.i32)
						: heldValue(valueAs(arg, type), type, text);
				};

				/**
				 * @param {ExpressionRef} value a string or boxed value
				 * @param {string} type its type
				 * @param {number=} text the local its string is held in, a new one when left out
				 * @returns {ExpressionRef} it, its string held once more until the statement ends
				 */
				const heldValue = (value, type, text = addLocal(binaryen.i32)) => {
					if (isText(type)) {
						if (!pendingTemps.includes(text)) {
							pendingTemps.push(text);
							unwound(text, "string");
						}
						return module.block(
							null,
							[
								module.local.set(text, value),
								stringCall("stringRetain", [
									module.local.get(text, binaryen.i32)
								]),
								module.local.get(text, binaryen.i32)
							],
							binaryen.i32
						);
					}
					const held = addLocal(binaryen.f64);
					const get = () => module.local.get(held, binaryen.f64);
					pendingOwned.push([held, type]);
					unwound(held, type);
					return module.block(
						null,
						[module.local.set(held, value), holdBoxed(held, type), get()],
						binaryen.f64
					);
				};

				/**
				 * @param {number[]} items what a call passes to a rest parameter
				 * @param {string} type the parameter's array type
				 * @returns {ExpressionRef} a new array of them, which moves in
				 */
				const restArray = (items, type) => {
					usesLists = true;
					const element = /** @type {string} */ (listElement(type));
					const array = addLocal(binaryen.i32);
					return module.block(
						null,
						[
							module.local.set(
								array,
								module.call(
									`${ARRAYS_PREFIX}arrayNew`,
									[module.i32.const(slotOf(element))],
									binaryen.i32
								)
							),
							...items.map((item) =>
								pushItem(module.local.get(array, binaryen.i32), item, element)
							),
							module.local.get(array, binaryen.i32)
						],
						binaryen.i32
					);
				};

				/**
				 * @param {number} count how many arguments a call passes
				 * @param {Signature} called what it calls
				 * @returns {boolean} whether that is all it takes, or all but optional parameters a pointer can leave `undefined`
				 */
				const passes = (count, called) => {
					const { parameters } = called;
					if (called.rest === true) return count >= called.required;
					return (
						count <= parameters.length &&
						count >= called.required &&
						parameters.slice(count).every(
							// A boolean left out is `false`, as `undefined` reads in a condition.
							(type, i) =>
								(called.defaults !== undefined &&
									called.defaults[count + i] !== undefined) ||
								type === "string" ||
								type === "bool" ||
								(type !== null && optionalBase(type) !== null) ||
								isOwned(type) ||
								(type !== null && hostTypes.has(type))
						)
					);
				};

				/**
				 * Finds the `RefCell<T>` a place is written through, the innermost one, as
				 * Rust borrows that one mutably and those around it shared.
				 * @param {number} place `x.cell`, `x.cell[0].field` or a name
				 * @returns {{ cells: string[], granted: boolean, whole: boolean, call: boolean, root: number }} the cells written, whether one lets any borrow write, whether it is the place itself, whether what a call lends is written, and what the place starts from
				 */
				const cellOf = (place) => {
					/** @type {string[]} */
					const cells = [];
					let whole = false;
					for (let node = liveOf(place); ;) {
						if (site.type(node) === NodeType.MemberExpression) {
							const object = site.field(0, Field.object, node);
							if (!site.flag(Flag.computed, node)) {
								const type = facts.types.get(rangeKey(site, object)) || null;
								const field = site.name(site.field(0, Field.property, node));
								if (
									type !== null &&
									facts.rawFields.has(`${unwrapped(type) || type}.${field}`)
								) {
									return { cells, granted: false, whole, call: false, root: 0 };
								}
								const found = cellsOf(type, field);
								if (found.length > 0) {
									if (node === place) whole = true;
									cells.push(...found);
								}
								if (isCellField(type, field)) {
									return { cells, granted: true, whole, call: false, root: 0 };
								}
							}
							const reached = facts.types.get(rangeKey(site, node)) || null;
							if (node !== place && isShared(reached)) {
								return { cells, granted: false, whole, call: false, root: 0 };
							}
							node = object;
							continue;
						}
						const receiver = tableReceiver(node);
						if (receiver !== node) {
							node = receiver;
							continue;
						}
						const named =
							site.type(node) === NodeType.Identifier ? site.name(node) : "";
						const local = named === "" ? undefined : localOf(named);
						const own = local === undefined ? undefined : local.cells;
						const granted =
							own !== undefined ||
							(named !== "" && local === undefined && cellGlobals.has(named));
						if (own !== undefined) cells.push(...own);
						else if (granted) cells.push(globalName(named));
						return {
							cells,
							granted,
							whole,
							call: site.type(node) === NodeType.CallExpression,
							root: node
						};
					}
				};

				// Where each field assigned right after a test found it empty starts.
				/** @type {Set<number> | null} */
				let fills = null;
				/**
				 * @param {number} place a field assigned to
				 * @returns {boolean} whether a test just found it empty, `if (this.x === undefined) this.x = f();`: Rust's `OnceCell::get_or_init`, which no borrow of what it held meets
				 */
				const isFilled = (place) => {
					if (fills === null) {
						/** @type {Set<number>} */
						const found = new Set();
						/**
						 * @param {number} node a node
						 */
						const visit = (node) => {
							if (site.type(node) === NodeType.IfStatement) {
								const test = site.field(0, Field.test, node);
								let first = site.field(0, Field.consequent, node);
								if (
									site.type(first) === NodeType.BlockStatement &&
									site.fieldCount(Field.body, first) > 0
								) {
									first = site.field(0, Field.body, first);
								}
								const store =
									site.type(first) === NodeType.ExpressionStatement
										? site.field(0, Field.expression, first)
										: 0;
								if (
									store !== 0 &&
									site.type(store) === NodeType.AssignmentExpression &&
									site.textOf(Part.operator, store) === "=" &&
									site.type(test) === NodeType.BinaryExpression &&
									site.textOf(Part.operator, test) === "===" &&
									isUndefined(site.field(0, Field.right, test))
								) {
									const tested = site.field(0, Field.left, test);
									const left = site.field(0, Field.left, store);
									const object =
										site.type(tested) === NodeType.MemberExpression
											? site.type(site.field(0, Field.object, tested))
											: NodeType.Program;
									if (
										(object === NodeType.Identifier ||
											object === NodeType.ThisExpression) &&
										code.slice(site.start(tested), site.end(tested)) ===
											code.slice(site.start(left), site.end(left))
									) {
										found.add(site.start(left));
									}
								}
							}
							for (const child of site.children(node)) visit(child);
						};
						visit(fn);
						fills = found;
					}
					return fills.has(site.start(place));
				};

				/**
				 * Notes that a place is written, as Rust's `borrow_mut()` of the cell it is
				 * in: no other borrow of what that holds may be live then.
				 * @param {number} place what is written
				 * @param {boolean} assigned whether it is assigned to, not lent
				 * @returns {boolean} whether a `RefCell<T>` lets any borrow write it
				 */
				const changesCell = (place, assigned) => {
					if (!hasCells() && cellGlobals.size === 0) return false;
					const { cells, granted, whole, call, root } = cellOf(place);
					const start = site.start(place);
					// A number, boolean or symbol replaced frees nothing a borrow reads.
					const frees = !whole || !assigned || mayBorrow(typeAt(place));
					// A constructor's `this` is new: only the constructor may have borrowed of it.
					const isNew =
						whole &&
						assigned &&
						name === `${thisType}.constructor` &&
						site.type(place) === NodeType.MemberExpression &&
						site.type(site.field(0, Field.object, place)) ===
							NodeType.ThisExpression &&
						stateLoans.every(
							({ owner, state }) =>
								owner !== lowering.owner ||
								state === null ||
								!cells.includes(state)
						);
					if (!frees || isNew || (whole && assigned && isFilled(place))) {
						return granted;
					}
					const own = openStates.filter(({ at }) => at >= start);
					/**
					 * @param {string} event what is written
					 * @param {(loan: StateLoan) => boolean} isOwn whether a borrow is the write's own
					 */
					const note = (event, isOwn) => {
						for (const loan of own) {
							if (isOwn(loan)) loan.skipped.push(events.length);
						}
						events.push(event);
						placeEvent();
					};
					// Replaced whole, a name of the cell itself would read the old value on.
					if (whole && assigned && cells.length > 0) {
						note(REPLACES + cells[0] + CELL_ITSELF, () => false);
					}
					for (const cell of cells) {
						cellStates.add(cell);
						note(
							(whole && assigned ? REPLACES : CHANGES) + cell,
							({ state }) => state === cell
						);
					}
					if (call) {
						for (const { lender } of own) {
							if (lender === null) continue;
							note(CHANGES_LENT + lender, (loan) => loan.lender === lender);
						}
					}
					// What a call lent, kept in a local that writes unchecked: written there.
					const local =
						root !== 0 && site.type(root) === NodeType.Identifier
							? scopes.reduce(
									/**
									 * @param {Binding | undefined} found the innermost so far
									 * @param {Map<string, Binding>} scope a scope
									 * @returns {Binding | undefined} that of the name
									 */
									(found, scope) => scope.get(site.name(root)) || found,
									undefined
								)
							: undefined;
					if (local !== undefined && local.raw === true) {
						const held = heldStates.filter(({ binding }) => binding === local);
						for (const { state, lender } of boundStates.get(originOf(local)) ||
							[]) {
							for (const { loan } of held) loan.skipped.push(events.length);
							note(
								state === null ? CHANGES_LENT + lender : CHANGES + state,
								(loan) => loan.state === state && loan.lender === lender
							);
						}
					}
					if (cells.length === 0 && !call) events.push(MUTATES);
					if (!assigned) {
						for (const loan of own) {
							if (
								call
									? loan.lender !== null
									: loan.state !== null && cells.includes(loan.state)
							) {
								loan.mutable = true;
								loan.borrowed = -1;
							}
						}
					}
					return granted;
				};

				/**
				 * Lends what a built-in method writes: Rust's two-phase borrow, shared
				 * while the arguments are computed.
				 * @param {number} given what the method is called on
				 * @param {string} type its type
				 * @param {number=} activates where the write is, past the call's arguments
				 * @returns {ExpressionRef} the value lent
				 */
				const lendWorked = (given, type, activates) => {
					const lent = lendValue(given, type, "borrowMut", [], activates);
					for (const loan of openStates) {
						if (loan.at >= site.start(given)) loan.mutable = false;
					}
					return lent;
				};

				/**
				 * @param {number} target `binding.field` or `binding[index]` written to
				 */
				const checkWritable = (target) => {
					const object = site.field(0, Field.object, target);
					// A `RefCell<T>` field is written through any borrow, as Rust's `borrow_mut()`.
					if (changesCell(target, true)) return;
					noteWrite(placeName(target));
					const lender = behindBorrow(target, false);
					if (lender !== null) {
						borrowError(
							"E0594",
							`cannot assign to \`${placeName(target)}\`, as \`${lender}\` is behind a \`&\` reference`,
							target
						);
						return;
					}
					if (
						site.flag(Flag.computed, target) &&
						isLent(placeName(object), site.start(target))
					) {
						refuseMutable(
							/** @type {string} */ (placeName(object)),
							site.start(target),
							target
						);
					} else if (isLent(placeName(target), site.start(target))) {
						borrowError(
							"E0506",
							`cannot assign to \`${placeName(target)}\` because it is borrowed`,
							target
						);
					}
					// `b.inner.size = 1` writes through every holder to the binding at
					// its root, as Rust's `&` is deep; a field reached through a `RefCell<T>`,
					// `RawPointer<T>` or counted one is interior mutable, and stops it.
					let root = object;
					while (site.type(root) === NodeType.MemberExpression) {
						const holder = site.field(0, Field.object, root);
						const held = facts.types.get(rangeKey(site, holder));
						const heldClass =
							held === undefined || held === null ? null : unwrapped(held);
						if (
							!site.flag(Flag.computed, root) &&
							heldClass !== null &&
							facts.rawFields.has(
								`${heldClass}.${site.name(site.field(0, Field.property, root))}`
							)
						) {
							return;
						}
						const reached = facts.types.get(rangeKey(site, root));
						if (
							reached !== undefined &&
							reached !== null &&
							isShared(/** @type {string} */ (unwrapped(reached)))
						) {
							return;
						}
						root = holder;
					}
					if (isLentShared(root)) {
						borrowError(
							"E0594",
							"cannot assign to what a call lends back behind a `&` reference",
							target
						);
					}
					const binding = bindingOf(root);
					if (binding === null) return;
					const holderPlace =
						root === object ? binding.name : placeName(object) || binding.name;
					const place = `${holderPlace}${
						site.flag(Flag.computed, target)
							? "[_]"
							: `.${site.name(site.field(0, Field.property, target))}`
					}`;
					// An item of a nested array borrows that array mutably, as `IndexMut`
					// does: rustc names the array, `b.list`, rather than the item.
					const nestedItem =
						site.flag(Flag.computed, target) && root !== object;
					if (binding.mode === "borrow") {
						borrowError(
							nestedItem ? "E0596" : "E0594",
							nestedItem
								? `cannot borrow \`${holderPlace}\` as mutable, as it is behind a \`&\` reference`
								: `cannot assign to \`${place}\`, which is behind a \`&\` reference`,
							target
						);
					} else if (binding.mode === "own" && !binding.mutable) {
						if (nestedItem) {
							borrowError(
								"E0596",
								`cannot borrow \`${holderPlace}\` as mutable, as \`${binding.name}\` is not declared as mutable`,
								target
							);
							return;
						}
						// Writing an element borrows the whole array mutably, as `IndexMut` does.
						if (site.flag(Flag.computed, target)) {
							notDeclaredMutable(binding, target);
							return;
						}
						borrowError(
							"E0594",
							`cannot assign to \`${place}\`, as \`${binding.name}\` is not declared as mutable`,
							target
						);
					}
				};

				/**
				 * A key as a table's two words: a number by its bits, `-0` as `0` and
				 * one NaN, as SameValueZero compares; anything else by its address.
				 * @param {ExpressionRef} computed the key, lent or owned as the table takes it
				 * @param {string} type its type
				 * @returns {{ code: ExpressionRef, value: () => ExpressionRef, low: () => ExpressionRef, high: () => ExpressionRef }} the code computing it once, then its parts
				 */
				const keyWords = (computed, type) => {
					const wasm = wasmType(type, binaryen);
					const key = addLocal(wasm);
					const value = () => module.local.get(key, wasm);
					const zero = () => module.i32.const(0);
					if (wasm === binaryen.i32) {
						return {
							code: module.local.set(key, computed),
							value,
							low: value,
							high: zero
						};
					}
					const float = wasm === binaryen.f64 || wasm === binaryen.f32;
					const kind = wasm === binaryen.f32 ? module.f32 : module.f64;
					/** @type {ExpressionRef[]} */
					const code = [module.local.set(key, computed)];
					if (float) {
						code.push(
							module.local.set(
								key,
								module.select(
									kind.ne(value(), value()),
									kind.const(NaN),
									kind.add(value(), kind.const(0))
								)
							)
						);
					}
					if (wasm === binaryen.f32) {
						return {
							code: module.block(null, code),
							value,
							low: () => module.i32.reinterpret(value()),
							high: zero
						};
					}
					const bits = addLocal(binaryen.i64);
					const word = () => module.local.get(bits, binaryen.i64);
					code.push(
						module.local.set(
							bits,
							float ? module.i64.reinterpret(value()) : value()
						)
					);
					return {
						code: module.block(null, code),
						value,
						low: () => module.i32.wrap(word()),
						high: () =>
							module.i32.wrap(module.i64.shr_u(word(), constant("i64", 32)))
					};
				};

				/**
				 * A table folded when the program compiles, built from its entries.
				 * @param {import("./regexp-program").FoldedTable} table its entries
				 * @param {string} type its type
				 * @returns {ExpressionRef} the new table
				 */
				const foldedTableValue = (table, type) => {
					usesTables = true;
					const keyType = /** @type {string} */ (keyOf(type));
					const valueType = tableValueOf(type);
					const local = addLocal(binaryen.i32);
					const get = () => module.local.get(local, binaryen.i32);
					/**
					 * @param {string | number | boolean | undefined} value a key or value
					 * @param {string} as its type
					 * @returns {ExpressionRef} it, a string its literal
					 */
					const valueOf = (value, as) =>
						typeof value === "string"
							? module.i32.const(literalAddress(value))
							: constant(as, Number(value));
					/** @type {ExpressionRef[]} */
					const code = [
						module.local.set(
							local,
							module.call(
								`${MAPS_PREFIX}mapNew`,
								[
									module.i32.const(valueType === null ? 0 : slotOf(valueType)),
									module.i32.const(keyType === "string" ? STRING : BITS)
								],
								binaryen.i32
							)
						)
					];
					for (const [key, value] of table.entries) {
						code.push(
							insertEntry(
								get,
								type,
								valueOf(key, keyType),
								0,
								valueType === null ? undefined : valueOf(value, valueType)
							)
						);
					}
					code.push(get());
					return module.block(null, code, binaryen.i32);
				};

				/**
				 * Puts a key, and for a map its value, into a table: a new key is added;
				 * for one it has, the new key is released and the value replaced.
				 * @param {() => ExpressionRef} table the table
				 * @param {string} type its type
				 * @param {ExpressionRef} owned the key, owned
				 * @param {number} valueNode the value, `0` for a set
				 * @param {ExpressionRef=} given the value already lowered, in place of `valueNode`
				 * @returns {ExpressionRef} the insertion
				 */
				const insertEntry = (table, type, owned, valueNode, given) => {
					if (valueNode !== 0) refuseKept(valueNode, tableValueOf(type));
					const keyType = /** @type {string} */ (keyOf(type));
					const valueType = tableValueOf(type);
					const key = keyWords(owned, keyType);
					/** @type {ExpressionRef[]} */
					const code = [key.code];
					/** @type {(() => ExpressionRef) | null} */
					let value = null;
					if (valueType !== null) {
						const wasm = wasmType(valueType, binaryen);
						const local = addLocal(wasm);
						code.push(
							module.local.set(
								local,
								given === undefined ? ownedItem(valueNode, valueType) : given
							)
						);
						value = () => module.local.get(local, wasm);
					}
					const entry = addLocal(binaryen.i32);
					const at = () => module.local.get(entry, binaryen.i32);
					// Hashed once, for the search and for the entry it may add.
					const hash = addLocal(binaryen.i32);
					/** @type {ExpressionRef[]} */
					const existing = [];
					if (isOwned(keyType) || isText(keyType)) {
						existing.push(releaseValue(keyType, key.value()));
					}
					if (
						valueType !== null &&
						(isOwned(valueType) || isText(valueType) || isBoxed(valueType))
					) {
						existing.push(
							releaseValue(valueType, loadOwned(valueType, VALUE, at()))
						);
					}
					code.push(
						module.local.set(
							hash,
							module.call(
								`${MAPS_PREFIX}mapHash`,
								[table(), key.low(), key.high()],
								binaryen.i32
							)
						),
						module.local.set(
							entry,
							module.call(
								`${MAPS_PREFIX}mapFindHashed`,
								[
									table(),
									key.low(),
									key.high(),
									module.local.get(hash, binaryen.i32)
								],
								binaryen.i32
							)
						),
						module.if(
							module.i32.eqz(at()),
							module.local.set(
								entry,
								module.call(
									`${MAPS_PREFIX}mapAdd`,
									[
										table(),
										key.low(),
										key.high(),
										module.local.get(hash, binaryen.i32)
									],
									binaryen.i32
								)
							),
							existing.length === 0 ? undefined : module.block(null, existing)
						)
					);
					if (valueType !== null && value !== null) {
						code.push(
							storeAt(
								valueType,
								module.i32.add(at(), module.i32.const(VALUE)),
								value()
							)
						);
					}
					return module.block(null, code);
				};

				/**
				 * @param {number} node a key a table's method takes
				 * @param {string} keyType the table's key type
				 * @param {boolean} kept whether the table keeps it
				 * @returns {ExpressionRef} the key: a `RawPointer<T>`'s address, which nothing owns, else moved in or read
				 */
				const tableKeyOf = (node, keyType, kept) => {
					const pointed = rawTargetOf(keyType);
					if (pointed !== null) return lendValue(node, pointed, "borrow", []);
					return kept ? ownedItem(node, keyType) : valueAs(node, keyType);
				};

				/**
				 * @param {number} node a call of a map's or set's method
				 * @param {number} object its receiver
				 * @param {string} type the receiver's type
				 * @param {string} property the method
				 * @param {number[]} args the arguments
				 * @param {boolean=} lends whether `get` lends a value that may be missing, `undefined` then
				 * @returns {Lowered} its code and type
				 */
				const lowerTableCall = (node, object, type, property, args, lends) => {
					usesTables = true;
					const keyType = /** @type {string} */ (keyOf(type));
					const valueType = tableValueOf(type);
					const local = addLocal(binaryen.i32);
					const table = () => module.local.get(local, binaryen.i32);
					const writes =
						property === "set" ||
						property === "add" ||
						property === "delete" ||
						property === "clear";
					/** @type {ExpressionRef[]} */
					const code = [
						module.local.set(
							local,
							writes
								? lendWorked(object, type, site.end(node))
								: lendValue(object, type, "borrow", [], site.end(node))
						)
					];
					if (property === "clear" && args.length === 0) {
						freesItem(object);
						const empty = tableEmpty(type);
						if (empty !== null) {
							code.push(module.call(empty, [table()], binaryen.none));
						}
						code.push(
							module.call(`${MAPS_PREFIX}mapClear`, [table()], binaryen.none)
						);
						return { expression: module.block(null, code), type: "void" };
					}
					if (property === "delete" || (property === "set" && !inserting)) {
						freesItem(object);
					}
					if (
						(property === "set" && valueType !== null && args.length === 2) ||
						(property === "add" && valueType === null && args.length === 1)
					) {
						code.push(
							insertEntry(
								table,
								type,
								tableKeyOf(args[0], keyType, true),
								property === "set" ? args[1] : 0
							)
						);
						return { expression: module.block(null, code), type: "void" };
					}
					if (args.length !== 1) throw notSupported(node);
					const key = keyWords(tableKeyOf(args[0], keyType, false), keyType);
					code.push(key.code);
					const words = () => [table(), key.low(), key.high()];
					const found = () =>
						keyType === "string"
							? module.call(
									`${MAPS_PREFIX}mapFindText`,
									[table(), key.low()],
									binaryen.i32
								)
							: module.call(`${MAPS_PREFIX}mapFind`, words(), binaryen.i32);
					if (property === "has") {
						code.push(module.i32.ne(found(), module.i32.const(0)));
						return {
							expression: module.block(null, code, binaryen.i32),
							type: "bool"
						};
					}
					// A copied value, a number, string, boolean or function, is read as `get` reads it.
					const copied =
						valueType !== null &&
						(optionalBase(valueType) === null
							? valueType === "string" ||
								valueType === "bool" ||
								DOUBLES.has(valueType) ||
								boxedOf(valueType) !== null ||
								functionOf(valueType) !== null
							: lends === true && !isOwned(valueType));
					if (lends && valueType !== null && !copied) {
						const entry = addLocal(binaryen.i32);
						const at = () => module.local.get(entry, binaryen.i32);
						code.push(
							module.local.set(entry, found()),
							module.if(
								module.i32.eqz(at()),
								module.i32.const(0),
								module.i32.load(VALUE, 4, at())
							)
						);
						return {
							expression: module.block(null, code, binaryen.i32),
							type: entryOf(valueType)
						};
					}
					if ((property === "get" || lends) && copied) {
						// A missing key gives `undefined`, as Rust's `get` gives `None`.
						const optional = entryOf(valueType);
						const entry = addLocal(binaryen.i32);
						code.push(module.local.set(entry, found()));
						const present = loadAt(
							valueType,
							module.i32.add(
								module.local.get(entry, binaryen.i32),
								module.i32.const(VALUE)
							)
						);
						code.push(
							module.if(
								module.i32.eqz(module.local.get(entry, binaryen.i32)),
								absentValue(optional),
								convert(present, valueType, optional, node)
							)
						);
						return {
							expression: module.block(
								null,
								code,
								wasmType(optional, binaryen)
							),
							type: optional
						};
					}
					if (property === "get" && valueType !== null) {
						// The value stays the table's: a missing key stops the program.
						code.push(
							loadAt(
								valueType,
								module.call(`${MAPS_PREFIX}mapGet`, words(), binaryen.i32)
							)
						);
						return {
							expression: module.block(
								null,
								code,
								wasmType(valueType, binaryen)
							),
							type: valueType
						};
					}
					if (property === "delete") {
						const entry = addLocal(binaryen.i32);
						const at = () => module.local.get(entry, binaryen.i32);
						/** @type {ExpressionRef[]} */
						const released = [];
						for (const [
							offset,
							owner
						] of /** @type {[number, string | null][]} */ ([
							[LOW, keyType],
							[VALUE, valueType]
						])) {
							if (
								owner !== null &&
								(isOwned(owner) || isText(owner) || isBoxed(owner))
							) {
								released.push(
									releaseValue(owner, loadOwned(owner, offset, at()))
								);
							}
						}
						code.push(
							module.local.set(
								entry,
								module.call(`${MAPS_PREFIX}mapRemove`, words(), binaryen.i32)
							)
						);
						if (released.length > 0) {
							code.push(module.if(at(), module.block(null, released)));
						}
						code.push(module.i32.ne(at(), module.i32.const(0)));
						return {
							expression: module.block(null, code, binaryen.i32),
							type: "bool"
						};
					}
					throw notSupported(node);
				};

				/**
				 * @param {number} local the local holding a boxed value
				 * @param {string} type its type
				 * @returns {ExpressionRef} what holds it once more
				 */
				const holdBoxed = (local, type) => {
					const { pointer } = /** @type {{ pointer: string | null }} */ (
						boxedOf(unwrapped(type) || type)
					);
					const reason = pointer === null ? undefined : singleHeld.get(pointer);
					if (reason !== undefined) {
						throw new Refusal(
							`a value of several types that holds a \`${pointer}\` cannot have a second holder: that class ${reason}, so its holders are not counted`,
							lowering.at
						);
					}
					const get = () => module.local.get(local, binaryen.f64);
					return module.if(
						module.i64.ge_u(
							module.i64.reinterpret(get()),
							module.i64.const(BigInt(BOXED_STRING) << BigInt(48))
						),
						module.call(boxedHold(type), [get()], binaryen.none)
					);
				};

				/**
				 * @param {number} node a value of several types something keeps
				 * @param {string} type its type
				 * @returns {ExpressionRef} it, its string or record held for that: a new one as it is
				 */
				const ownedBoxed = (node, type) => {
					/** @type {ExpressionRef | undefined} */
					let emptied;
					const value = valueAs(node, type, (temporary, none) => {
						emptied = module.local.set(temporary, none);
					});
					const bare = bareOf(node);
					const given = facts.types.get(rangeKey(site, node)) || "";
					// A number, a boolean or nothing has no holder to count.
					if (
						emptied === undefined &&
						(isUndefined(bare) ||
							isLiteral(bare) ||
							/^(?:[fiu]\d+|bool|NonZeroI32)$/.test(given))
					) {
						return value;
					}
					const held = addLocal(binaryen.f64);
					return module.block(
						null,
						[
							module.local.set(held, value),
							// What a new one was held in lets go of nothing.
							emptied === undefined
								? holdBoxed(held, isText(given) ? "f64 | string" : type)
								: emptied,
							module.local.get(held, binaryen.f64)
						],
						binaryen.f64
					);
				};

				/**
				 * @param {number} node a value an array, field or binding keeps
				 * @param {string} type its type
				 * @returns {ExpressionRef} it, owned: moved, new, a counted reference, or a copied number
				 */
				const ownedItem = (node, type) => {
					if (isText(type)) return ownedString(node, type);
					if (isFunctionType(type)) {
						escape(node);
						keptBy = 0;
						refuseLent(node);
						if (isCounted(type)) return heldOnce(valueAs(node, type));
					}
					const base = optionalBase(type);
					if (base !== null && isOwned(base)) {
						if (isUndefined(node)) return module.i32.const(0);
						// One that may be absent itself, `this.here()`, stays so: never unwrapped.
						const given = facts.types.get(rangeKey(site, liveOf(node)));
						return ownedValue(
							node,
							typeof given === "string" && optionalBase(given) === base
								? type
								: base
						);
					}
					if (isOwned(type)) return ownedValue(node, type);
					if (isBoxed(type)) return ownedBoxed(node, type);
					return valueAs(node, type);
				};

				/**
				 * Appends an item: its value first, then a slot, so a growing array never moves under it.
				 * @param {ExpressionRef} array the array, an expression read once
				 * @param {number} item the item
				 * @param {string} element the element type
				 * @returns {ExpressionRef} the append
				 */
				const pushItem = (array, item, element) => {
					refuseKept(item, element);
					const wasm = wasmType(element, binaryen);
					const value = addLocal(wasm);
					return module.block(null, [
						module.local.set(value, ownedItem(item, element)),
						storeAt(
							element,
							module.call(
								`${ARRAYS_PREFIX}arrayPush`,
								[array, module.i32.const(slotOf(element))],
								binaryen.i32
							),
							module.local.get(value, wasm)
						)
					]);
				};

				/**
				 * `for (const key of FIELDS) swap(other, key)`, each listed field of a
				 * module instance exchanged with another's: Rust's `mem::swap` of them.
				 * Each instance still owns one value per field, so ownership holds.
				 * @param {number} node a `for…of`
				 * @returns {ExpressionRef | null} the swaps, `null` when it is no such loop
				 */
				const lowerFieldSwap = (node) => {
					const right = site.field(0, Field.right, node);
					const left = site.field(0, Field.left, node);
					let body = site.field(0, Field.body, node);
					if (
						site.type(body) === NodeType.BlockStatement &&
						site.fieldCount(Field.body, body) === 1
					) {
						body = site.field(0, Field.body, body);
					}
					const call =
						site.type(body) === NodeType.ExpressionStatement
							? site.field(0, Field.expression, body)
							: 0;
					const callee =
						call !== 0 && site.type(call) === NodeType.CallExpression
							? site.field(0, Field.callee, call)
							: 0;
					const list =
						site.type(right) === NodeType.Identifier &&
						!lookupLocal(site.name(right))
							? fieldLists.get(site.name(right))
							: undefined;
					const instance =
						callee !== 0 &&
						site.type(callee) === NodeType.Identifier &&
						!lookupLocal(site.name(callee))
							? fieldSwappers.get(site.name(callee))
							: undefined;
					const key =
						site.type(left) === NodeType.VariableDeclaration
							? site.field(0, Field.id, site.field(0, Field.declarations, left))
							: 0;
					if (
						list === undefined ||
						instance === undefined ||
						key === 0 ||
						site.fieldCount(Field.arguments, call) !== 2 ||
						site.type(site.field(1, Field.arguments, call)) !==
							NodeType.Identifier ||
						site.name(site.field(1, Field.arguments, call)) !== site.name(key)
					) {
						return null;
					}
					const other = site.field(0, Field.arguments, call);
					if (
						facts.constants.get(instance) !== list.className ||
						unwrapped(typeAt(other)) !== list.className ||
						!mutableStatics.has(instance)
					) {
						throw new Refusal(
							"`mem::swap` of fields needs two instances of one class, the module's one typed `Mutable<T>`",
							site.start(node)
						);
					}
					const { fields } =
						/** @type {{ fields: Map<string, { offset: number, type: string | null }> }} */ (
							layouts.get(list.className)
						);
					const theirs = addLocal(binaryen.i32);
					const ours = addLocal(binaryen.i32);
					/** @type {ExpressionRef[]} */
					const code = [
						module.local.set(
							theirs,
							lendValue(other, list.className, "borrowMut", [])
						),
						module.local.set(
							ours,
							module.global.get(globalName(instance), binaryen.i32)
						)
					];
					for (const name of list.names) {
						const { offset, type } =
							/** @type {{ offset: number, type: string | null }} */ (
								fields.get(name)
							);
						// A field left out has no storage.
						if (type === null) continue;
						// What this one held is now the other's, to let go of when it likes.
						if (isText(type)) events.push(WRITES + name);
						const at = (/** @type {number} */ local) =>
							module.i32.add(
								module.local.get(local, binaryen.i32),
								module.i32.const(offset)
							);
						const held = addLocal(wasmType(type, binaryen));
						code.push(
							module.local.set(held, loadAt(type, at(ours))),
							storeAt(type, at(ours), loadAt(type, at(theirs))),
							storeAt(
								type,
								at(theirs),
								module.local.get(held, wasmType(type, binaryen))
							)
						);
					}
					return module.block(null, code);
				};

				/**
				 * @param {number} node an expression
				 * @returns {boolean} whether it is `x.field` or an array's `x[i]`, lent through `x`
				 */
				const isLentPlace = (node) =>
					site.type(node) === NodeType.MemberExpression &&
					(!site.flag(Flag.computed, node) ||
						listElement(
							unwrapped(
								facts.types.get(
									rangeKey(site, site.field(0, Field.object, node))
								) || null
							)
						) !== null);

				/**
				 * @param {number} node a method's call
				 * @returns {Signature[]} each method that may run, its overrides too; none where that is not known
				 */
				const methodsOf = (node) => {
					const callee = site.field(0, Field.callee, node);
					if (site.type(callee) !== NodeType.MemberExpression) return [];
					const object = site.field(0, Field.object, callee);
					const method = site.name(site.field(0, Field.property, callee));
					const holder = facts.types.get(rangeKey(site, object));
					return (holder ? familyOf(unwrapped(holder) || holder) : []).flatMap(
						(member) => {
							const own = methodOf(member, method);
							const run = own === null ? undefined : programMethods.get(own);
							return run === undefined ? [] : [run];
						}
					);
				};
				/**
				 * @param {number} node a method's call
				 * @returns {number[]} each argument whose lifetime its result names, or each where which method runs is not known
				 */
				const lentArguments = (node) => {
					const methods = methodsOf(node);
					/** @type {number[]} */
					const lent = [];
					for (let i = 0; i < site.fieldCount(Field.arguments, node); i++) {
						if (
							methods.length === 0 ||
							methods.some(
								({ outlives, returnsLifetime }) =>
									returnsLifetime !== undefined &&
									outlives !== undefined &&
									outlives[i] === returnsLifetime
							)
						) {
							lent.push(site.field(i, Field.arguments, node));
						}
					}
					return lent;
				};
				/**
				 * @param {number} given what is kept: a call lending back a field or a parameter, or what one gave
				 * @returns {{ node: number, binding: Binding | null }[]} what that may point into: each local owning it, and each new value, which the statement lets go
				 */
				const lentFrom = (given) => {
					const node = bareOf(given);
					const type = site.type(node);
					if (type === NodeType.ConditionalExpression) {
						return [
							...lentFrom(site.field(0, Field.consequent, node)),
							...lentFrom(site.field(0, Field.alternate, node))
						];
					}
					if (isStaticCall(node)) {
						const callee = site.field(0, Field.callee, node);
						if (site.type(callee) === NodeType.MemberExpression) {
							return [
								site.field(0, Field.object, callee),
								...lentArguments(node)
							].flatMap(lentFrom);
						}
						const called = signatureNamed(callee);
						if (called === undefined) return [];
						const { modes, outlives, returnsLifetime } = called;
						const named = lenderNamed(callee) || site.name(callee);
						const origin = facts.origins.get(named) || {
							filename,
							name: named
						};
						const lent = lentParameters.get(
							`${origin.filename}\0${origin.name}`
						);
						return modes.flatMap((mode, i) =>
							(lent === undefined || lent.has(i)) &&
							mode.startsWith("borrow") &&
							isOwned(called.parameters[i]) &&
							i < site.fieldCount(Field.arguments, node) &&
							(returnsLifetime === undefined ||
								(outlives !== undefined && outlives[i] === returnsLifetime))
								? lentFrom(site.field(i, Field.arguments, node))
								: []
						);
					}
					const holder = tableReceiver(node);
					if (holder !== node) return lentFrom(holder);
					if (type === NodeType.MemberExpression) {
						return lentFrom(site.field(0, Field.object, node));
					}
					if (
						type === NodeType.NewExpression ||
						type === NodeType.CallExpression ||
						type === NodeType.ArrayExpression ||
						type === NodeType.ObjectExpression
					) {
						return [{ node, binding: null }];
					}
					if (type !== NodeType.Identifier || !lookupLocal(site.name(node))) {
						return [];
					}
					const binding = lookup(site.name(node), node);
					if (binding.owned) return [{ node, binding }];
					const states = heldStates
						.filter((held) => held.binding === binding)
						.map(({ loan }) => String(loan.state));
					return scopes
						.flatMap((scope) => [...scope.values()])
						.filter(
							(owner) => owner.owned && states.includes(localState(owner))
						)
						.map((owner) => ({ node, binding: owner }));
				};
				/**
				 * @param {number} given an expression
				 * @returns {boolean} whether it calls a function or method lending back a `Borrowed<T>`, read only
				 */
				const isLentShared = (given) => {
					const node = bareOf(given);
					if (!isStaticCall(node)) return false;
					const called = signatureNamed(site.field(0, Field.callee, node));
					return (called === undefined ? methodsOf(node) : [called]).some(
						(signature) =>
							signature.lendsShared === true ||
							signature.modes.some((_, i) => lendsParameter(signature, i))
					);
				};
				/**
				 * Refuses lending mutably what a call lends back shared.
				 * @param {number} node what is lent
				 */
				const refuseShared = (node) => {
					borrowError(
						"E0596",
						"cannot borrow as mutable what a call lends back behind a `&` reference",
						node
					);
				};
				/**
				 * Lends a local each argument the call it is given names the lifetime of.
				 * @param {number} given what it is given
				 * @param {string} named the local
				 * @param {number} declared where that ends
				 */
				const lendNamed = (given, named, declared) => {
					const node = bareOf(given);
					if (!isStaticCall(node)) return;
					const called = signatureNamed(site.field(0, Field.callee, node));
					if (called === undefined || called.returnsLifetime === undefined) {
						return;
					}
					for (const { place, isMutable } of lentBy(called, node)) {
						// `node = next(node)` borrows on from what `node` borrowed.
						if (place === null || startOf(place) === named) continue;
						lendTo(place, named, declared, isMutable);
						if (isMutable) exclusives.push({ place, named, declared });
					}
				};
				/**
				 * Refuses keeping what a call lends back of a value the statement lets go.
				 * @param {number} given what is kept
				 */
				const refuseTemporary = (given) => {
					if (!isStaticCall(bareOf(given))) return;
					for (const { node, binding } of lentFrom(given)) {
						if (binding !== null) continue;
						borrowError(
							"E0716",
							"temporary value dropped while borrowed: keep what is lent from in a `const` first",
							node
						);
					}
				};
				/**
				 * Keeps each field a pattern takes of what a call lends back borrowed
				 * while its name is used.
				 * @param {number} pattern the pattern
				 * @param {number} init the call
				 */
				const lendFields = (pattern, init) => {
					refuseTemporary(init);
					for (const property of site.children(pattern)) {
						if (site.type(property) !== NodeType.Property) {
							throw notSupported(property);
						}
						let id = site.field(0, Field.value, property);
						if (site.type(id) === NodeType.AssignmentPattern) {
							id = site.field(0, Field.left, id);
						}
						if (site.type(id) !== NodeType.Identifier) {
							throw notSupported(property);
						}
						lendNamed(init, site.name(id), site.end(init));
						const binding = lookup(site.name(id), id);
						if (binding.owned) continue;
						for (const place of placesIn(
							typeAt(init),
							site.name(site.field(0, Field.key, property))
						)) {
							openState(place, null, site.start(id));
						}
						bindStates(binding, site.start(id));
					}
				};
				/**
				 * @param {number} node a static's field, or a call lending one back
				 * @param {string} type its type
				 * @returns {ExpressionRef} its address, lent with no loan, as Rust leaves a `static mut` unchecked
				 */
				const staticValue = (node, type) => {
					if (isStaticCall(node)) return lowerCall(node).expression;
					// `(S = value)`: the static given its value, then lent.
					let bare = node;
					while (site.type(bare) === NodeType.ParenthesizedExpression) {
						bare = site.field(0, Field.expression, bare);
					}
					if (site.type(bare) === NodeType.AssignmentExpression) {
						return module.block(
							null,
							[
								lower(bare, "void").expression,
								lendValue(
									site.field(0, Field.left, bare),
									type,
									"borrowMut",
									[]
								)
							],
							binaryen.i32
						);
					}
					const map = tableReceiver(bare);
					// `return this.map.get(k);`: none where it is missing, as `HashMap::get`.
					if (lendsEntry(bare) && optionalBase(type) !== null) {
						return lowerTableCall(
							bare,
							map,
							heldType(map),
							"get",
							[site.field(0, Field.arguments, bare)],
							true
						).expression;
					}
					let root = map;
					while (site.type(root) === NodeType.MemberExpression) {
						root = tableReceiver(site.field(0, Field.object, root));
					}
					// A field of `&self` is lent back shared, Rust's `&T` from `fn f(&self)`,
					// and one of a `Borrowed<T, "a">` parameter.
					const shared =
						site.type(root) === NodeType.ThisExpression
							? !signature.mutatesThis
							: site.type(root) === NodeType.Identifier &&
								lookupLocal(site.name(root)) &&
								signature.returnsLifetime !== undefined &&
								lookup(site.name(root), root).mode === "borrow";
					// What a `RefCell<T>` holds is lent back shared too.
					return lendValue(
						node,
						type,
						shared ||
							(site.type(node) !== NodeType.CallExpression &&
								cellOf(node).granted)
							? "borrow"
							: "borrowMut",
						[]
					);
				};

				/**
				 * @param {number} node one side of `?:`
				 * @returns {boolean} whether it lends what it reads: a module instance, a borrow, or a field
				 */
				const isLendable = (node) => {
					// Nothing lent: the null pointer, as Rust's `None`.
					if (isStaticCall(node) || isUndefined(node)) return true;
					if (lendsEntry(node)) return true;
					if (site.type(node) === NodeType.MemberExpression) {
						return isLentPlace(node);
					}
					if (site.type(node) !== NodeType.Identifier) return false;
					if (!lookupLocal(site.name(node))) {
						return globals.has(site.name(node));
					}
					const { mode } = lookup(site.name(node), node);
					return mode === "borrow" || mode === "borrowMut";
				};

				/**
				 * Cuts an array of numbers, strings or boxed values: its length written
				 * at once, then what each string past it held let go.
				 * @param {number} array the local holding it
				 * @param {number} wanted the local holding its new, smaller length
				 * @param {string} listed its items' type
				 * @param {string} label the loop's name
				 * @returns {ExpressionRef} the code
				 */
				const cutTo = (array, wanted, listed, label) => {
					const get = (/** @type {number} */ local) =>
						module.local.get(local, binaryen.i32);
					const cut = module.i32.store(0, 4, get(array), get(wanted));
					const boxed = boxedOf(optionalBase(listed) || listed) !== null;
					if (!isText(listed) && !boxed) return cut;
					const slot = module.i32.const(slotOf(listed));
					const at = addLocal(binaryen.i32);
					const end = addLocal(binaryen.i32);
					const itemAt = (/** @type {ExpressionRef} */ index) =>
						module.i32.add(
							module.i32.load(12, 4, get(array)),
							module.i32.mul(index, module.i32.const(slotOf(listed)))
						);
					const item = boxed ? addLocal(binaryen.f64) : 0;
					return module.block(null, [
						module.local.set(end, itemAt(module.i32.load(0, 4, get(array)))),
						module.local.set(at, itemAt(get(wanted))),
						cut,
						module.loop(
							label,
							module.block(null, [
								...(boxed
									? [
											module.local.set(item, module.f64.load(0, 8, get(at))),
											releaseBoxed(item, listed)
										]
									: [releaseValue(listed, module.i32.load(0, 4, get(at)))]),
								module.local.set(at, module.i32.add(get(at), slot)),
								module.br(label, module.i32.lt_u(get(at), get(end)))
							])
						)
					]);
				};

				/**
				 * Lets go of a boxed value. Most hold nothing: only a string's or a
				 * pointer's tag, or one past them, a negative number's, is worth a call.
				 * @param {number} local the local holding it
				 * @param {string} type its type
				 * @returns {ExpressionRef} the code
				 */
				const releaseBoxed = (local, type) => {
					const get = () => module.local.get(local, binaryen.f64);
					return module.if(
						module.i64.ge_u(
							module.i64.reinterpret(get()),
							module.i64.const(BigInt(BOXED_STRING) << BigInt(48))
						),
						module.call(boxedGlue(type), [get()], binaryen.none)
					);
				};

				/**
				 * `array.length = n`: Rust's `truncate`, each item past `n` released, a boxed one by its glue; a
				 * longer one Rust's `resize`, each new item its type's default (`""`, `0`,
				 * absent) where JavaScript leaves a hole, an owned one stopping the program.
				 * @param {number} target `array.length`
				 * @param {number} right the new length
				 * @returns {Lowered} its code, a statement
				 */
				const lowerTruncate = (target, right) => {
					usesLists = true;
					const object = site.field(0, Field.object, target);
					// An array that may be `undefined` is cut as what it holds, as `unwrap` reads it.
					const type = /** @type {string} */ (unwrapped(typeAt(object)));
					const listed = /** @type {string} */ (listElement(type));
					const array = addLocal(binaryen.i32);
					const wanted = addLocal(binaryen.i32);
					const get = (/** @type {number} */ local) =>
						module.local.get(local, binaryen.i32);
					const length = () =>
						module.call(
							`${ARRAYS_PREFIX}arrayLength`,
							[get(array)],
							binaryen.i32
						);
					const popped = isOwned(listed)
						? module.call(
								`${ARRAYS_PREFIX}arrayPop`,
								[get(array), module.i32.const(slotOf(listed))],
								binaryen.i32
							)
						: 0;
					const label = `#truncate${site.start(target)}`;
					writesItems(object);
					return {
						expression: module.block(null, [
							module.local.set(array, lendWorked(object, type)),
							module.local.set(wanted, valueAs(right, "i32")),
							module.loop(
								`${label}.grow`,
								module.if(
									module.i32.gt_u(get(wanted), length()),
									module.block(null, [
										isOwned(listed) && optionalBase(listed) === null
											? module.unreachable()
											: storeAt(
													listed,
													module.call(
														`${ARRAYS_PREFIX}arrayPush`,
														[get(array), module.i32.const(slotOf(listed))],
														binaryen.i32
													),
													optionalBase(listed) !== null
														? absentValue(listed)
														: isText(listed)
															? module.i32.const(literalAddress(""))
															: constant(listed, 0)
												),
										module.br(`${label}.grow`)
									])
								)
							),
							isOwned(listed)
								? module.loop(
										label,
										module.if(
											module.i32.gt_u(length(), get(wanted)),
											module.block(null, [
												releaseValue(listed, loadAt(listed, popped)),
												module.br(label)
											])
										)
									)
								: module.if(
										module.i32.gt_u(length(), get(wanted)),
										cutTo(array, wanted, listed, label)
									)
						]),
						type: "void"
					};
				};

				/**
				 * @param {ExpressionRef} index an index as `fill` takes it, negative from the end
				 * @param {() => ExpressionRef} length the length, read as often as needed
				 * @returns {ExpressionRef} the index, within `0` to the length
				 */
				const relativeIndex = (index, length) => {
					const at = addLocal(binaryen.i32);
					const read = () => module.local.get(at, binaryen.i32);
					return module.block(
						null,
						[
							module.local.set(at, index),
							module.if(
								module.i32.lt_s(read(), module.i32.const(0)),
								module.local.set(at, module.i32.add(read(), length()))
							),
							module.select(
								module.i32.lt_s(read(), module.i32.const(0)),
								module.i32.const(0),
								module.select(
									module.i32.gt_s(read(), length()),
									length(),
									read()
								)
							)
						],
						binaryen.i32
					);
				};

				/**
				 * `a.fill(value, start, end)` of a typed array or an array of copied items,
				 * a string or boxed one released as it is replaced; `a.set(b, at)` of two typed
				 * arrays of one class, a copy, past `a`'s end stopping the program as
				 * JavaScript throws a `RangeError`; `a.copyWithin(to, from, end)` of a typed array.
				 * @param {number} node the call
				 * @param {number} object the array
				 * @param {string} type its type
				 * @param {string} property `fill`, `set` or `copyWithin`
				 * @param {number[]} args what the call passes
				 * @returns {Lowered} the call
				 */
				const lowerFillOrSet = (node, object, type, property, args) => {
					const typed = ARRAY_ELEMENTS.get(type);
					const element =
						typed === undefined
							? /** @type {string} */ (listElement(type))
							: typed;
					const array = addLocal(binaryen.i32);
					const get = (/** @type {number} */ local) =>
						module.local.get(local, binaryen.i32);
					const length = () =>
						typed === undefined
							? module.call(
									`${ARRAYS_PREFIX}arrayLength`,
									[get(array)],
									binaryen.i32
								)
							: module.i32.load(0, 4, get(array));
					if (typed === undefined) {
						usesLists = true;
						writesItems(object);
					}
					// `new Int8Array(n).fill(-1)`: the new array, filled, is the value.
					const fresh =
						typed !== undefined &&
						property === "fill" &&
						site.type(object) === NodeType.NewExpression;
					/** @type {ExpressionRef[]} */
					const code = [
						module.local.set(
							array,
							fresh ? ownedValue(object, type) : lendWorked(object, type)
						)
					];
					if (property === "set") {
						const source = addLocal(binaryen.i32);
						const at = addLocal(binaryen.i32);
						const shift = shiftOf(type);
						code.push(
							module.local.set(source, lendValue(args[0], type, "borrow", [])),
							module.local.set(
								at,
								args.length === 2
									? valueAs(args[1], "i32")
									: module.i32.const(0)
							),
							module.if(
								module.i32.gt_u(
									module.i32.add(get(at), module.i32.load(0, 4, get(source))),
									length()
								),
								module.unreachable()
							),
							module.memory.copy(
								module.i32.add(
									module.i32.add(get(array), module.i32.const(4)),
									module.i32.shl(get(at), module.i32.const(shift))
								),
								module.i32.add(get(source), module.i32.const(4)),
								module.i32.shl(
									module.i32.load(0, 4, get(source)),
									module.i32.const(shift)
								)
							)
						);
						return { expression: module.block(null, code), type: "void" };
					}
					if (property === "copyWithin") {
						const to = addLocal(binaryen.i32);
						const from = addLocal(binaryen.i32);
						const count = addLocal(binaryen.i32);
						const shift = shiftOf(type);
						const address = (/** @type {number} */ at) =>
							module.i32.add(
								module.i32.add(get(array), module.i32.const(4)),
								module.i32.shl(get(at), module.i32.const(shiftOf(type)))
							);
						code.push(
							module.local.set(
								to,
								relativeIndex(valueAs(args[0], "i32"), length)
							),
							module.local.set(
								from,
								relativeIndex(valueAs(args[1], "i32"), length)
							),
							module.local.set(
								count,
								module.i32.sub(
									args.length > 2
										? relativeIndex(valueAs(args[2], "i32"), length)
										: length(),
									get(from)
								)
							),
							// No more than fit before the array's end.
							module.if(
								module.i32.gt_s(get(count), module.i32.sub(length(), get(to))),
								module.local.set(count, module.i32.sub(length(), get(to)))
							),
							module.if(
								module.i32.gt_s(get(count), module.i32.const(0)),
								module.memory.copy(
									address(to),
									address(from),
									module.i32.shl(get(count), module.i32.const(shift))
								)
							)
						);
						return { expression: module.block(null, code), type: "void" };
					}
					const wasm = wasmType(element, binaryen);
					const value = addLocal(wasm);
					const index = addLocal(binaryen.i32);
					const end = addLocal(binaryen.i32);
					const label = `#fill${site.start(node)}`;
					const replaced = addLocal(binaryen.f64);
					const address = () =>
						typed === undefined
							? module.call(
									`${ARRAYS_PREFIX}arraySlot`,
									[get(array), get(index), module.i32.const(slotOf(element))],
									binaryen.i32
								)
							: module.i32.add(
									module.i32.add(get(array), module.i32.const(4)),
									module.i32.shl(get(index), module.i32.const(shiftOf(type)))
								);
					const filled = valueAs(args[0], element);
					const isLiteralText =
						isText(element) && literalOf(filled) !== undefined;
					code.push(
						module.local.set(value, filled),
						module.local.set(
							index,
							args.length > 1
								? relativeIndex(valueAs(args[1], "i32"), length)
								: module.i32.const(0)
						),
						module.local.set(
							end,
							args.length > 2
								? relativeIndex(valueAs(args[2], "i32"), length)
								: length()
						),
						module.loop(
							label,
							module.if(
								module.i32.lt_s(get(index), get(end)),
								module.block(null, [
									...(isText(element)
										? [
												stringCall("stringRelease", [
													loadAt(element, address())
												]),
												isLiteralText
													? module.nop()
													: stringCall("stringRetain", [
															module.local.get(value, wasm)
														])
											]
										: boxedOf(optionalBase(element) || element) !== null
											? [
													module.local.set(
														replaced,
														module.f64.load(0, 8, address())
													),
													releaseBoxed(replaced, element),
													holdBoxed(value, element)
												]
											: []),
									storeAt(element, address(), module.local.get(value, wasm)),
									module.local.set(
										index,
										module.i32.add(get(index), module.i32.const(1))
									),
									module.br(label)
								])
							)
						)
					);
					if (fresh) {
						code.push(get(array));
						return {
							expression: module.block(null, code, binaryen.i32),
							type
						};
					}
					return { expression: module.block(null, code), type: "void" };
				};

				/**
				 * @param {ExpressionRef} copy a new array of copied items
				 * @param {string} listed its item type
				 * @returns {ExpressionRef} it, one more reference to each string taken
				 */
				const copiedItems = (copy, listed) => {
					if (!isText(listed)) return copy;
					const array = addLocal(binaryen.i32);
					const get = () => module.local.get(array, binaryen.i32);
					return module.block(
						null,
						[
							module.local.set(array, copy),
							stringCall("stringsRetain", itemsIn(get)),
							get()
						],
						binaryen.i32
					);
				};

				/**
				 * @param {() => ExpressionRef} array reads an array
				 * @returns {ExpressionRef[]} where its items are, and how many
				 */
				const itemsIn = (array) => [
					module.i32.load(12, 4, array()),
					module.call(`${ARRAYS_PREFIX}arrayLength`, [array()], binaryen.i32)
				];

				/**
				 * An array's `concat`, `join`, `reverse`, `shift`, `sort` of strings by
				 * their units, or `unshift`.
				 * @param {number} node the call
				 * @param {number} object the array
				 * @param {string} type its type
				 * @param {string} listed its item type
				 * @param {string} property the method
				 * @param {number[]} args the arguments
				 * @returns {Lowered} the call
				 */
				const lowerArrayMethod = (
					node,
					object,
					type,
					listed,
					property,
					args
				) => {
					usesLists = true;
					const array = addLocal(binaryen.i32);
					const get = () => module.local.get(array, binaryen.i32);
					const length = () =>
						module.call(`${ARRAYS_PREFIX}arrayLength`, [get()], binaryen.i32);
					if (
						facts.types.get(rangeKey(site, node)) === null ||
						// The default order compares numbers as text.
						(property === "sort" && (listed !== "string" || args.length > 0))
					) {
						throw notSupported(node);
					}
					switch (property) {
						case "concat": {
							const second = addLocal(binaryen.i32);
							return {
								expression: module.block(
									null,
									[
										module.local.set(
											array,
											lendValue(object, type, "borrow", [])
										),
										module.local.set(
											second,
											lendValue(args[0], type, "borrow", [])
										),
										copiedItems(
											module.call(
												`${ARRAYS_PREFIX}arrayConcat`,
												[get(), module.local.get(second, binaryen.i32)],
												binaryen.i32
											),
											listed
										)
									],
									binaryen.i32
								),
								type
							};
						}
						case "join":
							return {
								expression: module.block(
									null,
									[
										module.local.set(
											array,
											lendValue(object, type, "borrow", [])
										),
										stringCall("stringsJoin", [
											...itemsIn(get),
											args.length === 0
												? module.i32.const(literalAddress(","))
												: valueAs(args[0], "string")
										])
									],
									binaryen.i32
								),
								type: "string",
								fresh: true
							};
						case "unshift": {
							const wasm = wasmType(listed, binaryen);
							const value = addLocal(wasm);
							refuseKept(args[0], listed);
							return {
								expression: module.block(
									null,
									[
										module.local.set(array, lendWorked(object, type)),
										module.local.set(value, ownedItem(args[0], listed)),
										storeAt(
											listed,
											module.call(
												`${ARRAYS_PREFIX}arraySplice`,
												[
													get(),
													module.i32.const(0),
													module.i32.const(0),
													module.i32.const(1)
												],
												binaryen.i32
											),
											module.local.get(value, wasm)
										),
										length()
									],
									binaryen.i32
								),
								type: "i32"
							};
						}
						case "shift": {
							// The first moves out, as `pop` moves the last.
							writesItems(object);
							const wasm = wasmType(listed, binaryen);
							const taken = addLocal(wasm);
							const lent = lendWorked(object, type);
							const shifted = module.block(
								null,
								[
									module.local.set(
										taken,
										loadAt(
											listed,
											module.call(
												`${ARRAYS_PREFIX}arraySlot`,
												[
													get(),
													module.i32.const(0),
													module.i32.const(slotOf(listed))
												],
												binaryen.i32
											)
										)
									),
									module.drop(
										module.call(
											`${ARRAYS_PREFIX}arraySplice`,
											[
												get(),
												module.i32.const(0),
												module.i32.const(1),
												module.i32.const(0)
											],
											binaryen.i32
										)
									),
									module.local.get(taken, wasm)
								],
								wasm
							);
							return {
								expression: module.block(
									null,
									[
										module.local.set(array, lent),
										isOwned(listed) && optionalBase(listed) === null
											? module.if(length(), shifted, module.i32.const(0))
											: shifted
									],
									wasm
								),
								type: listed,
								fresh: isText(listed) || isBoxed(listed)
							};
						}
						default: {
							writesItems(object);
							return {
								expression: module.block(null, [
									module.local.set(array, lendWorked(object, type)),
									property === "reverse"
										? module.call(
												`${ARRAYS_PREFIX}arrayReverse`,
												[get()],
												binaryen.none
											)
										: stringCall("stringsSort", itemsIn(get))
								]),
								type: "void"
							};
						}
					}
				};

				/**
				 * `includes`, `indexOf`, `slice` and `splice(start, count)` over copied
				 * items: a loop comparing as JavaScript does, a copy or the items moved.
				 * @param {number} node the call
				 * @param {number} object the array
				 * @param {string} type its type
				 * @param {string} listed its item type
				 * @param {string} property the method
				 * @param {number[]} args what the call passes
				 * @returns {Lowered} the call
				 */
				const lowerArraySearch = (
					node,
					object,
					type,
					listed,
					property,
					args
				) => {
					usesLists = true;
					const array = addLocal(binaryen.i32);
					const get = (/** @type {number} */ local) =>
						module.local.get(local, binaryen.i32);
					if (property === "slice") {
						return {
							expression: module.block(
								null,
								[
									module.local.set(
										array,
										lendValue(object, type, "borrow", [])
									),
									copiedItems(
										module.call(
											`${ARRAYS_PREFIX}arraySlice`,
											[
												get(array),
												args.length > 0
													? valueAs(args[0], "i32")
													: module.i32.const(0),
												args.length > 1
													? valueAs(args[1], "i32")
													: module.i32.const(0x7fffffff)
											],
											binaryen.i32
										),
										listed
									)
								],
								binaryen.i32
							),
							type: `Array<${listed}>`
						};
					}
					if (property === "splice") {
						writesItems(object);
						// The added items are read before the array changes, as JavaScript does.
						const wasm = wasmType(listed, binaryen);
						const added = args.slice(2).map(() => addLocal(wasm));
						const slot = addLocal(binaryen.i32);
						return {
							expression: module.block(null, [
								module.local.set(array, lendWorked(object, type)),
								...added.map((local, i) =>
									module.local.set(local, valueAs(args[i + 2], listed))
								),
								module.local.set(
									slot,
									module.call(
										`${ARRAYS_PREFIX}arraySplice`,
										[
											get(array),
											valueAs(args[0], "i32"),
											valueAs(args[1], "i32"),
											module.i32.const(added.length)
										],
										binaryen.i32
									)
								),
								...added.map((local, i) =>
									storeAt(
										listed,
										module.i32.add(
											get(slot),
											module.i32.const(i * slotOf(listed))
										),
										module.local.get(local, wasm)
									)
								)
							]),
							type: "void"
						};
					}
					const wasm = wasmType(listed, binaryen);
					const sought = addLocal(wasm);
					const index = addLocal(binaryen.i32);
					const found = addLocal(binaryen.i32);
					const label = `#search${site.start(node)}`;
					const current = addLocal(wasm);
					const item = () => module.local.get(current, wasm);
					const value = () => module.local.get(sought, wasm);
					const float = listed === "f64" ? module.f64 : module.f32;
					// `includes` finds a NaN, as SameValueZero does; `indexOf` never does.
					const equal =
						listed === "string"
							? stringCall("stringEquals", [item(), value()])
							: listed === "f64" || listed === "f32"
								? property === "includes"
									? module.i32.or(
											float.eq(item(), value()),
											module.i32.and(
												float.ne(item(), item()),
												float.ne(value(), value())
											)
										)
									: float.eq(item(), value())
								: wasm === binaryen.i64
									? module.i64.eq(item(), value())
									: module.i32.eq(item(), value());
					const done = `${label}.done`;
					// From the end, `lastIndexOf` stops before the start.
					const isLast = property === "lastIndexOf";
					const length = () =>
						module.call(
							`${ARRAYS_PREFIX}arrayLength`,
							[get(array)],
							binaryen.i32
						);
					const search = module.block(done, [
						module.local.set(
							index,
							isLast
								? module.i32.sub(length(), module.i32.const(1))
								: module.i32.const(0)
						),
						module.local.set(found, module.i32.const(-1)),
						module.loop(
							label,
							module.block(null, [
								module.br(
									done,
									isLast
										? module.i32.lt_s(get(index), module.i32.const(0))
										: module.i32.ge_s(get(index), length())
								),
								module.local.set(
									current,
									loadAt(
										listed,
										module.call(
											`${ARRAYS_PREFIX}arraySlot`,
											[
												get(array),
												get(index),
												module.i32.const(slotOf(listed))
											],
											binaryen.i32
										)
									)
								),
								module.if(
									equal,
									module.block(null, [
										module.local.set(found, get(index)),
										module.br(done)
									])
								),
								module.local.set(
									index,
									module.i32.add(get(index), module.i32.const(isLast ? -1 : 1))
								),
								module.br(label)
							])
						)
					]);
					return {
						expression: module.block(
							null,
							[
								module.local.set(array, lendValue(object, type, "borrow", [])),
								module.local.set(sought, valueAs(args[0], listed)),
								search,
								property === "includes"
									? module.i32.ne(get(found), module.i32.const(-1))
									: get(found)
							],
							binaryen.i32
						),
						type: property === "includes" ? "bool" : "i32"
					};
				};

				/**
				 * `text.split(separator)`: each piece between two separators, a new
				 * string the array owns; an empty separator gives each code unit.
				 * @param {ExpressionRef} text the text
				 * @param {ExpressionRef} separator the separator
				 * @returns {Lowered} the new array of pieces
				 */
				const lowerSplit = (text, separator) => {
					usesLists = true;
					const label = `split${spreads++}`;
					const [whole, between, array, kept, at] = [0, 0, 0, 0, 0].map(() =>
						addLocal(binaryen.i32)
					);
					const get = (/** @type {number} */ local) =>
						module.local.get(local, binaryen.i32);
					/**
					 * @param {ExpressionRef} end where the piece ends
					 * @returns {ExpressionRef} the piece from the last separator, appended
					 */
					const push = (end) => {
						const piece = addLocal(binaryen.i32);
						return module.block(null, [
							module.local.set(
								piece,
								stringCall("stringSlice", [get(whole), get(kept), end])
							),
							storeAt(
								"string",
								module.call(
									`${ARRAYS_PREFIX}arrayPush`,
									[get(array), module.i32.const(slotOf("string"))],
									binaryen.i32
								),
								get(piece)
							)
						]);
					};
					const next = () =>
						module.local.set(
							at,
							stringCall("stringIndexOf", [get(whole), get(between), get(kept)])
						);
					return {
						expression: module.block(
							null,
							[
								module.local.set(whole, text),
								module.local.set(between, separator),
								module.local.set(
									array,
									module.call(
										`${ARRAYS_PREFIX}arrayNew`,
										[module.i32.const(slotOf("string"))],
										binaryen.i32
									)
								),
								module.local.set(kept, module.i32.const(0)),
								module.block(`${label}.all`, [
									module.if(
										module.i32.eqz(stringCall("stringLength", [get(between)])),
										module.block(null, [
											module.loop(
												`${label}.unit`,
												module.block(null, [
													module.br(
														`${label}.all`,
														module.i32.ge_s(
															get(kept),
															stringCall("stringLength", [get(whole)])
														)
													),
													push(module.i32.add(get(kept), module.i32.const(1))),
													module.local.set(
														kept,
														module.i32.add(get(kept), module.i32.const(1))
													),
													module.br(`${label}.unit`)
												])
											)
										])
									),
									next(),
									module.block(`${label}.done`, [
										module.loop(
											`${label}.next`,
											module.block(null, [
												module.br(
													`${label}.done`,
													module.i32.eq(get(at), module.i32.const(-1))
												),
												push(get(at)),
												module.local.set(
													kept,
													module.i32.add(
														get(at),
														stringCall("stringLength", [get(between)])
													)
												),
												next(),
												module.br(`${label}.next`)
											])
										)
									]),
									push(module.i32.const(TO_END))
								]),
								get(array)
							],
							binaryen.i32
						),
						type: "Array<string>"
					};
				};

				/**
				 * @param {number} node what is spread
				 * @returns {{ table: number, values: boolean } | null} the map or set whose `keys()` or `values()` it is, and which
				 */
				const tablePartOf = (node) => {
					if (
						site.type(node) !== NodeType.CallExpression ||
						site.fieldCount(Field.arguments, node) !== 0
					) {
						return null;
					}
					const callee = site.field(0, Field.callee, node);
					if (
						site.type(callee) !== NodeType.MemberExpression ||
						site.flag(Flag.computed, callee)
					) {
						return null;
					}
					const table = site.field(0, Field.object, callee);
					const method = site.name(site.field(0, Field.property, callee));
					const type = facts.types.get(rangeKey(site, table));
					if (
						(method !== "keys" && method !== "values") ||
						type === undefined ||
						type === null ||
						keyOf(type) === null
					) {
						return null;
					}
					return {
						table,
						values: method === "values" && tableValueOf(type) !== null
					};
				};

				/**
				 * `[...items]`: each item of an array or set appended, a string with a
				 * new reference; a set or array made for it released after.
				 * @param {ExpressionRef} array the array appended to
				 * @param {number} given the spread array or set, or a map's `keys()` or `values()`
				 * @param {string} element the array's item type
				 * @param {boolean=} keys whether a map gives its keys, as `Object.keys` does
				 * @returns {ExpressionRef} the appending
				 */
				const spreadItems = (array, given, element, keys) => {
					// `[...map.keys()]` and `[...map.values()]`: the map's, each entry's half.
					const part = tablePartOf(given);
					const source = part === null ? given : part.table;
					const isValue = part !== null && part.values;
					const type = typeAt(source);
					const keyed = keyOf(type);
					if (
						isOwned(element) ||
						(keyed !== null &&
							((tableValueOf(type) !== null && !keys && part === null) ||
								(!isValue && wasmType(keyed, binaryen) === binaryen.i64)))
					) {
						throw new Refusal(
							"a spread gives the numbers or strings of an array, or of a set of them, yet",
							site.start(source)
						);
					}
					const made =
						site.type(source) !== NodeType.Identifier &&
						site.type(source) !== NodeType.MemberExpression;
					const items = addLocal(binaryen.i32);
					const index = addLocal(binaryen.i32);
					const entry = addLocal(binaryen.i32);
					const get = () => module.local.get(items, binaryen.i32);
					const at = () => module.local.get(index, binaryen.i32);
					const label = `spread${spreads++}`;
					const value = () => {
						const read = loadAt(
							element,
							keyed === null
								? module.call(
										`${ARRAYS_PREFIX}arraySlot`,
										[get(), at(), module.i32.const(slotOf(element))],
										binaryen.i32
									)
								: module.i32.add(
										module.local.get(entry, binaryen.i32),
										module.i32.const(isValue ? VALUE : LOW)
									)
						);
						return read;
					};
					const push = () => {
						const wasm = wasmType(element, binaryen);
						const held = addLocal(wasm);
						return module.block(null, [
							module.local.set(held, value()),
							...(isText(element)
								? [stringCall("stringRetain", [module.local.get(held, wasm)])]
								: []),
							storeAt(
								element,
								module.call(
									`${ARRAYS_PREFIX}arrayPush`,
									[array, module.i32.const(slotOf(element))],
									binaryen.i32
								),
								module.local.get(held, wasm)
							)
						]);
					};
					usesLists = true;
					if (keyed !== null) usesTables = true;
					return module.block(null, [
						module.local.set(
							items,
							made
								? ownedValue(source, type)
								: lendValue(source, type, "borrow", [])
						),
						module.local.set(index, module.i32.const(0)),
						module.block(`${label}.done`, [
							module.loop(
								`${label}.next`,
								module.block(null, [
									module.br(
										`${label}.done`,
										module.i32.ge_s(
											at(),
											module.call(
												keyed === null
													? `${ARRAYS_PREFIX}arrayLength`
													: `${MAPS_PREFIX}mapUsed`,
												[get()],
												binaryen.i32
											)
										)
									),
									keyed === null
										? push()
										: module.block(null, [
												module.local.set(
													entry,
													module.call(
														`${MAPS_PREFIX}mapEntryAt`,
														[get(), at()],
														binaryen.i32
													)
												),
												module.if(module.local.get(entry, binaryen.i32), push())
											]),
									module.local.set(
										index,
										module.i32.add(at(), module.i32.const(1))
									),
									module.br(`${label}.next`)
								])
							)
						]),
						...(made ? [releaseValue(type, get())] : [])
					]);
				};

				/**
				 * `Array.from({ length: n })`, each item `undefined`, or with `() => value`,
				 * each item that value: Rust's `vec![value; n]`.
				 * @param {number} node an expression
				 * @param {string} type the array it makes
				 * @returns {ExpressionRef | null} the new array, `null` when it is no such call
				 */
				const arrayOfLength = (node, type) => {
					const element = listElement(type);
					// `new Array(n)` of items that may be absent: each hole reads `undefined`.
					if (
						site.type(node) === NodeType.NewExpression &&
						site.type(site.field(0, Field.callee, node)) ===
							NodeType.Identifier &&
						site.name(site.field(0, Field.callee, node)) === "Array" &&
						site.fieldCount(Field.arguments, node) === 1 &&
						element !== null &&
						optionalBase(element) !== null
					) {
						return filledArray(
							site.field(0, Field.arguments, node),
							element,
							0,
							node
						);
					}
					const callee =
						site.type(node) === NodeType.CallExpression
							? site.field(0, Field.callee, node)
							: 0;
					const sizes =
						callee !== 0 && site.fieldCount(Field.arguments, node) > 0
							? site.field(0, Field.arguments, node)
							: 0;
					const property =
						sizes !== 0 &&
						site.type(sizes) === NodeType.ObjectExpression &&
						site.fieldCount(Field.properties, sizes) === 1
							? site.field(0, Field.properties, sizes)
							: 0;
					const filler =
						site.fieldCount(Field.arguments, node) === 2
							? site.field(1, Field.arguments, node)
							: 0;
					// As the checker reads it: `{ length }`, and a fill of no parameter.
					if (
						element === null ||
						property === 0 ||
						sourceOf(site.start(callee), site.end(callee)) !== "Array.from" ||
						site.name(site.field(0, Field.key, property)) !== "length" ||
						(filler !== 0 &&
							(site.type(filler) !== NodeType.ArrowFunctionExpression ||
								site.fieldCount(Field.params, filler) !== 0 ||
								site.type(site.field(0, Field.body, filler)) ===
									NodeType.BlockStatement))
					) {
						return null;
					}
					return filledArray(
						site.field(0, Field.value, property),
						element,
						filler === 0 ? 0 : site.field(0, Field.body, filler),
						node
					);
				};

				/**
				 * Rust's `vec![value; n]`: a new array of `n` items, each `value`.
				 * @param {number} length how many
				 * @param {string} element the item type
				 * @param {number} fill each item's value, `0` for `undefined`
				 * @param {number} node the expression making it
				 * @returns {ExpressionRef} the new array
				 */
				const filledArray = (length, element, fill, node) => {
					usesLists = true;
					const array = addLocal(binaryen.i32);
					const count = addLocal(binaryen.i32);
					const get = (/** @type {number} */ local) =>
						module.local.get(local, binaryen.i32);
					const label = `#sized${site.start(node)}`;
					return module.block(
						null,
						[
							module.local.set(count, valueAs(length, "i32")),
							module.local.set(
								array,
								module.call(
									`${ARRAYS_PREFIX}arrayNew`,
									[module.i32.const(slotOf(element))],
									binaryen.i32
								)
							),
							module.loop(
								label,
								module.if(
									module.i32.gt_s(get(count), module.i32.const(0)),
									module.block(null, [
										fill === 0
											? storeAt(
													element,
													module.call(
														`${ARRAYS_PREFIX}arrayPush`,
														[get(array), module.i32.const(slotOf(element))],
														binaryen.i32
													),
													absentValue(element)
												)
											: pushItem(get(array), fill, element),
										module.local.set(
											count,
											module.i32.sub(get(count), module.i32.const(1))
										),
										module.br(label)
									])
								)
							),
							get(array)
						],
						binaryen.i32
					);
				};

				/**
				 * A field a spread fills, copied as Rust's `..r.clone()` copies it.
				 * @param {string} type the field's type
				 * @param {number} source the local holding the record spread
				 * @param {number} offset the field's offset
				 * @param {ExpressionRef} record the new record
				 * @param {number} spread the spread's argument, where a refusal points
				 * @returns {ExpressionRef} the copy
				 */
				const copiedField = (type, source, offset, record, spread) => {
					const at = () =>
						module.i32.add(
							module.local.get(source, binaryen.i32),
							module.i32.const(offset)
						);
					// A value of several types, or a record counted, is held once more.
					if (isBoxed(type) || isShared(type)) {
						const wasm = wasmType(type, binaryen);
						const value = addLocal(wasm);
						const count = holdersAt(type);
						const get = () => module.local.get(value, wasm);
						return module.block(null, [
							module.local.set(value, loadAt(type, at())),
							isBoxed(type)
								? holdBoxed(value, type)
								: module.if(
										get(),
										module.i32.store(
											count,
											4,
											get(),
											module.i32.add(
												module.i32.load(count, 4, get()),
												module.i32.const(1)
											)
										)
									),
							storeAt(
								type,
								module.i32.add(record, module.i32.const(offset)),
								get()
							)
						]);
					}
					if (isOwned(type)) {
						const base = optionalBase(type) || type;
						const item = listElement(base);
						// An array of numbers or booleans is cloned whole, as `slice()` clones it.
						if (
							item !== null &&
							/^(?:f64|i32|NonZeroI32|u32|u16|u8|bool)$/.test(item)
						) {
							usesLists = true;
							const held = addLocal(binaryen.i32);
							const get = () => module.local.get(held, binaryen.i32);
							return module.block(null, [
								module.local.set(held, loadAt(type, at())),
								storeAt(
									type,
									module.i32.add(record, module.i32.const(offset)),
									module.if(
										get(),
										module.call(
											`${ARRAYS_PREFIX}arraySlice`,
											[
												get(),
												module.i32.const(0),
												module.i32.const(0x7fffffff)
											],
											binaryen.i32
										),
										module.i32.const(0)
									)
								)
							]);
						}
						if (!base.startsWith("record#")) {
							throw new Refusal(
								`a spread copies numbers, strings, records and arrays of numbers: its field of \`${recordShape(type)}\` would need a clone`,
								site.start(spread)
							);
						}
						// A record field is cloned: shared, it would be freed twice.
						const { size, fields } =
							/** @type {{ size: number, fields: Map<string, { offset: number, type: string | null }> }} */ (
								layouts.get(base)
							);
						const held = addLocal(binaryen.i32);
						const made = addLocal(binaryen.i32);
						const get = (/** @type {number} */ local) =>
							module.local.get(local, binaryen.i32);
						return module.block(null, [
							module.local.set(held, loadAt(type, at())),
							module.local.set(made, module.i32.const(0)),
							module.if(
								get(held),
								module.block(null, [
									module.local.set(
										made,
										module.call(
											`${HEAP_PREFIX}allocate`,
											[module.i32.const(size)],
											binaryen.i32
										)
									),
									module.if(module.i32.eqz(get(made)), module.unreachable()),
									...[...fields.values()].map((field) =>
										copiedField(
											/** @type {string} */ (field.type),
											held,
											field.offset,
											get(made),
											spread
										)
									)
								])
							),
							storeAt(
								type,
								module.i32.add(record, module.i32.const(offset)),
								get(made)
							)
						]);
					}
					if (!isText(type)) {
						const value = loadAt(type, at());
						return storeAt(
							type,
							module.i32.add(record, module.i32.const(offset)),
							isCounted(type) ? heldOnce(value) : value
						);
					}
					const text = addLocal(binaryen.i32);
					const get = () => module.local.get(text, binaryen.i32);
					return module.block(null, [
						module.local.set(text, loadAt(type, at())),
						module.if(get(), stringCall("stringRetain", [get()])),
						storeAt(
							type,
							module.i32.add(record, module.i32.const(offset)),
							get()
						)
					]);
				};

				/**
				 * `{ ...table }` of a dictionary: each entry put in another, its key and its
				 * value held once more there. One that may be absent gives none.
				 * @param {() => ExpressionRef} table the dictionary filled
				 * @param {string} type its type
				 * @param {number} spread the dictionary spread
				 * @returns {ExpressionRef} the loop
				 */
				const spreadEntries = (table, type, spread) => {
					const valueType = /** @type {string} */ (tableValueOf(type));
					const given = typeAt(spread);
					if ((optionalBase(given) || given) !== type) {
						throw new Refusal(
							`a dictionary takes the entries of one of its own type, \`${type}\``,
							site.start(spread)
						);
					}
					if (
						isOwned(valueType) &&
						!isCounted(valueType) &&
						!isShared(valueType)
					) {
						throw new Refusal(
							"a spread copies a dictionary's numbers, strings and functions: its arrays, records and instances would need a clone",
							site.start(spread)
						);
					}
					const label = `spread${spreads++}`;
					const [source, index, entry, key] = [0, 0, 0, 0].map(() =>
						addLocal(binaryen.i32)
					);
					const wasm = wasmType(valueType, binaryen);
					const value = addLocal(wasm);
					const read = (/** @type {number} */ local) =>
						module.local.get(local, binaryen.i32);
					const held = () => module.local.get(value, wasm);
					/** @type {ExpressionRef[]} */
					const hold = [];
					if (isText(valueType)) {
						hold.push(module.if(held(), stringCall("stringRetain", [held()])));
					} else if (isCounted(valueType)) {
						hold.push(module.local.set(value, heldOnce(held())));
					} else if (isBoxed(valueType)) {
						hold.push(holdBoxed(value, valueType));
					} else if (isShared(valueType)) {
						const count = holdersAt(valueType);
						hold.push(
							module.if(
								held(),
								module.i32.store(
									count,
									4,
									held(),
									module.i32.add(
										module.i32.load(count, 4, held()),
										module.i32.const(1)
									)
								)
							)
						);
					}
					return module.block(null, [
						module.local.set(source, lendValue(spread, given, "borrow", [])),
						module.local.set(index, module.i32.const(0)),
						module.block(`${label}.done`, [
							module.br(`${label}.done`, module.i32.eqz(read(source))),
							module.loop(
								`${label}.next`,
								module.block(null, [
									module.br(
										`${label}.done`,
										module.i32.ge_s(
											read(index),
											module.call(
												`${MAPS_PREFIX}mapUsed`,
												[read(source)],
												binaryen.i32
											)
										)
									),
									module.local.set(
										entry,
										module.call(
											`${MAPS_PREFIX}mapEntryAt`,
											[read(source), read(index)],
											binaryen.i32
										)
									),
									module.if(
										read(entry),
										module.block(null, [
											module.local.set(
												key,
												module.i32.load(LOW, 4, read(entry))
											),
											stringCall("stringRetain", [read(key)]),
											module.local.set(
												value,
												loadAt(
													valueType,
													module.i32.add(read(entry), module.i32.const(VALUE))
												)
											),
											...hold,
											insertEntry(table, type, read(key), 0, held())
										])
									),
									module.local.set(
										index,
										module.i32.add(read(index), module.i32.const(1))
									),
									module.br(`${label}.next`)
								])
							)
						])
					]);
				};

				/**
				 * `const { a, b = "x" } = options` of a host's object: each name reads
				 * its member, a string the host leaves out taking the default.
				 * @param {number} pattern an object pattern
				 * @param {number} init the host's object
				 * @param {string} type its host type
				 * @param {boolean} isLet whether it is a `let`
				 */
				const lowerHostPattern = (pattern, init, type, isLet) => {
					const holder = addLocal(binaryen.i32);
					current.code.push(module.local.set(holder, valueAs(init, type)));
					const members =
						/** @type {Map<string, import("./typecheck").HostMember>} */ (
							facts.hosts.get(type)
						);
					const count = site.fieldCount(Field.properties, pattern);
					for (let i = 0; i < count; i++) {
						const property = site.field(i, Field.properties, pattern);
						const key =
							site.type(property) === NodeType.Property
								? site.field(0, Field.key, property)
								: 0;
						if (
							key === 0 ||
							site.flag(Flag.computed, property) ||
							site.type(key) !== NodeType.Identifier
						) {
							throw notSupported(property);
						}
						const value = site.field(0, Field.value, property);
						const fallback =
							site.type(value) === NodeType.AssignmentPattern
								? site.field(0, Field.right, value)
								: 0;
						const name =
							fallback === 0 ? value : site.field(0, Field.left, value);
						const read = members.get(site.name(key));
						const bound = facts.types.get(rangeKey(site, name));
						if (
							site.type(name) !== NodeType.Identifier ||
							read === undefined ||
							read.type === null ||
							bound === undefined ||
							bound === null ||
							(fallback !== 0 && !isText(read.type))
						) {
							throw notSupported(property);
						}
						const wasm = wasmType(bound, binaryen);
						const local = addLocal(wasm);
						const either = arrayOrFunctionOf(unwrapped(read.type) || read.type);
						if (either !== null) {
							current.code.push(
								module.local.set(
									local,
									hostEither(
										holder,
										type,
										site.name(key),
										/** @type {{ parameters: string[] }} */ (
											functionOf(either.fn)
										).parameters
									)
								)
							);
						} else {
							const { name: imported } = hostImport(
								"get",
								type,
								site.name(key)
							);
							if (isText(read.type)) usesStrings = true;
							current.code.push(
								module.local.set(
									local,
									hostGet(
										imported,
										module.local.get(holder, binaryen.i32),
										read.type,
										"get"
									)
								)
							);
						}
						// A string the host gives is new; one it leaves out is the default.
						if (fallback !== 0) {
							current.code.push(
								module.if(
									module.i32.eqz(module.local.get(local, wasm)),
									module.local.set(local, ownedString(fallback, bound))
								)
							);
						}
						declare(scopes[scopes.length - 1], site.name(name), {
							index: local,
							type: bound,
							global: null,
							owned: isText(bound),
							mode: "value",
							mutable: isLet,
							name: site.name(name),
							start: site.start(name)
						});
						closeStates(site.start(name));
					}
					flushTemps();
				};

				/**
				 * Whether the function writes through a name a pattern binds, which is then
				 * a `&mut`, as Rust's patterns take their mode from what they take apart.
				 * @param {string} name the name
				 * @returns {boolean} whether one of its uses needs `&mut`
				 */
				const writesThrough = (name) => {
					/**
					 * @param {number} given an expression
					 * @returns {boolean} whether it is the name or a place under it no cell or counted value is on the way to
					 */
					const isUnder = (given) => {
						let node = liveOf(given);
						while (site.type(node) === NodeType.MemberExpression) {
							const object = site.field(0, Field.object, node);
							if (
								isShared(facts.types.get(rangeKey(site, node)) || null) ||
								(!site.flag(Flag.computed, node) &&
									isCellField(
										facts.types.get(rangeKey(site, object)) || null,
										site.name(site.field(0, Field.property, node))
									))
							) {
								return false;
							}
							node = liveOf(object);
						}
						return (
							site.type(node) === NodeType.Identifier &&
							site.name(node) === name
						);
					};
					/**
					 * @param {number} target what is assigned
					 * @returns {boolean} whether that writes under the name, not the name itself
					 */
					const writes = (target) =>
						site.type(target) === NodeType.MemberExpression && isUnder(target);
					/**
					 * @param {number} node a call or `new`
					 * @returns {boolean} whether it takes the name, or a place under it, as `&mut`
					 */
					const lends = (node) => {
						const callee = site.field(0, Field.callee, node);
						/** @type {Signature | undefined} */
						let called;
						if (site.type(callee) === NodeType.Identifier) {
							called = facts.signatures.get(
								site.type(node) === NodeType.NewExpression
									? `${site.name(callee)}.constructor`
									: site.name(callee)
							);
						} else if (
							site.type(callee) === NodeType.MemberExpression &&
							!site.flag(Flag.computed, callee)
						) {
							const object = site.field(0, Field.object, callee);
							const method = site.name(site.field(0, Field.property, callee));
							const written = facts.types.get(rangeKey(site, object)) || "";
							const type = unwrapped(written) || written;
							const target = layouts.has(type) ? methodOf(type, method) : null;
							if (target !== null) called = programMethods.get(target);
							if (
								isUnder(object) &&
								(called === undefined
									? !layouts.has(type) && MUTATORS.has(method)
									: called.mutatesThis)
							) {
								return true;
							}
						}
						if (called === undefined) return false;
						const { modes } = called;
						return modes.some(
							(mode, i) =>
								mode === "borrowMut" &&
								i < site.fieldCount(Field.arguments, node) &&
								isUnder(site.field(i, Field.arguments, node))
						);
					};
					/**
					 * @param {number} node a node
					 * @returns {boolean} whether the name is written through in it
					 */
					const visit = (node) => {
						switch (site.type(node)) {
							case NodeType.AssignmentExpression:
								if (writes(site.field(0, Field.left, node))) return true;
								break;
							case NodeType.UpdateExpression:
								if (writes(site.field(0, Field.argument, node))) return true;
								break;
							case NodeType.CallExpression:
							case NodeType.NewExpression:
								if (lends(node)) return true;
								break;
							case NodeType.VariableDeclarator: {
								const init = site.field(0, Field.init, node);
								if (
									init !== 0 &&
									facts.lentMutably.has(
										rangeKey(site, site.field(0, Field.id, node))
									) &&
									isUnder(init)
								) {
									return true;
								}
								break;
							}
						}
						return [...site.children(node)].some(visit);
					};
					return visit(fn);
				};

				/**
				 * @param {number} init what a pattern takes apart, `0` for a parameter
				 * @param {string} type its type
				 * @param {string} key the field a name of it takes, `""` for an item
				 * @param {string} bound the name's type
				 * @returns {string[]} the state of each field the name borrows, as `borrowsField` tells of `init.key`
				 */
				const borrowsTaken = (init, type, key, bound) => {
					if (!isFreed(bound) || isShared(bound)) return [];
					let root = init;
					while (root !== 0) {
						const node = liveOf(root);
						const receiver = tableReceiver(node);
						if (receiver !== node) {
							root = receiver;
						} else if (site.type(node) === NodeType.MemberExpression) {
							root = site.field(0, Field.object, node);
						} else {
							root = node;
							break;
						}
					}
					if (root !== 0 && site.type(root) === NodeType.Identifier) {
						const scope = scopeOf(site.name(root));
						const binding =
							scope === null ? undefined : scope.get(site.name(root));
						// An owning local's field is checked where it is declared.
						if (binding !== undefined && binding.mode === "own") return [];
					}
					const places = init === 0 ? [] : placesOf(init, key === "" ? 1 : 0);
					return key === "" ? places : [...places, ...placesIn(type, key)];
				};

				/**
				 * `const [a, b] = f()` or `const { a, b: c } = record`: Rust's
				 * `let (a, b) = f();` or `let R { a, b: c, .. } = &record;`. What is taken
				 * apart is held once, owned when new, else lent; each name binds a field
				 * or an item, an owned one lent, a string with a reference of its own.
				 * @param {number} pattern an array or object pattern
				 * @param {number} init what it takes apart, `0` for a parameter
				 * @param {number} declared where the declaration ends, after which its names are used
				 * @param {boolean} isLet whether it is a `let`
				 * @param {Binding=} given the parameter it takes apart, in place of `init`
				 * @param {string=} doc its declaration's JSDoc
				 */
				const lowerPattern = (
					pattern,
					init,
					declared,
					isLet,
					given,
					doc = ""
				) => {
					const written =
						given === undefined
							? facts.types.get(rangeKey(site, init))
							: given.type;
					const whole = typeof written === "string" ? written : "";
					// One a test found there: Rust's `unwrap()`, absent stops the program.
					const type =
						given === undefined
							? /** @type {string} */ (unwrapped(whole))
							: whole;
					if (
						given === undefined &&
						facts.hosts.has(type) &&
						site.type(pattern) === NodeType.ObjectPattern
					) {
						lowerHostPattern(pattern, init, type, isLet);
						return;
					}
					const shape = layouts.get(type);
					const listed = listElement(type);
					if (shape === undefined && listed === null) {
						throw new Refusal(
							"a pattern takes apart a record, a tuple or an array",
							site.start(given === undefined ? init : pattern)
						);
					}
					/** @type {[number, string][]} */
					const names = [];
					if (site.type(pattern) === NodeType.ArrayPattern) {
						const count = site.fieldCount(Field.elements, pattern);
						for (let i = 0; i < count; i++) {
							const name = site.field(i, Field.elements, pattern);
							// A hole, as in `[, b]`, binds nothing.
							if (name === 0) continue;
							if (site.type(name) !== NodeType.Identifier) {
								throw notSupported(name);
							}
							names.push([name, String(i)]);
						}
					} else {
						const count = site.fieldCount(Field.properties, pattern);
						for (let i = 0; i < count; i++) {
							const property = site.field(i, Field.properties, pattern);
							const name =
								site.type(property) === NodeType.Property
									? site.field(0, Field.value, property)
									: 0;
							if (
								name === 0 ||
								site.flag(Flag.computed, property) ||
								site.type(name) !== NodeType.Identifier
							) {
								throw notSupported(property);
							}
							names.push([name, site.name(site.field(0, Field.key, property))]);
						}
					}
					// Taken from a `&`, each name is one too: its write is what is refused.
					let source = init === 0 ? 0 : liveOf(init);
					while (site.type(source) === NodeType.MemberExpression) {
						source = site.field(0, Field.object, source);
					}
					const holding =
						given || (source === 0 ? null : bindingOf(source)) || null;
					const isWritable =
						holding === null ||
						(holding.mode !== "borrow" && holding.mutable) ||
						(source !== 0 && cellOf(init).granted);
					/** @type {Map<number, string[]>} */
					const named = new Map();
					/** @type {Set<number>} */
					const changed = new Set();
					for (const [name, key] of names) {
						const bound = facts.types.get(rangeKey(site, name));
						if (!isOwned(bound || "")) continue;
						if (facts.lentMutably.has(rangeKey(site, name))) {
							changed.add(name);
						} else if (shape !== undefined && isCellField(type, key)) {
							// Its value held elsewhere is a borrow of that, not of the cell alone.
							if (!isShared(bound || null)) named.set(name, cellsOf(type, key));
						} else if (isWritable && writesThrough(site.name(name))) {
							changed.add(name);
						}
					}
					const lent = changed.size > 0 ? "borrowMut" : "borrow";
					const holder = addLocal(binaryen.i32);
					const fresh =
						given === undefined &&
						(site.type(init) === NodeType.ArrayExpression ||
							site.type(init) === NodeType.ObjectExpression ||
							site.type(init) === NodeType.NewExpression ||
							(site.type(init) === NodeType.CallExpression &&
								tableReceiver(init) === init &&
								!isStaticCall(init)));
					if (given !== undefined) {
						current.code.push(
							module.local.set(holder, readBinding(given, binaryen.i32))
						);
					} else if (fresh) {
						current.code.push(module.local.set(holder, ownedValue(init, type)));
						declare(
							scopes[scopes.length - 1],
							`#pattern ${site.start(pattern)}`,
							{
								index: holder,
								type,
								global: null,
								owned: true,
								mode: "value",
								mutable: false,
								name: "",
								start: site.start(pattern)
							}
						);
					} else {
						// An object pattern lends each field it names alone.
						const fields =
							site.type(pattern) === NodeType.ObjectPattern
								? names.map(([, key]) => key)
								: undefined;
						current.code.push(
							module.local.set(
								holder,
								lendValue(init, type, lent, [], undefined, fields)
							)
						);
						const place = placeName(init);
						for (const [name, key] of names) {
							if (place === null) break;
							const bound = facts.types.get(rangeKey(site, name)) || null;
							// A value of several types is held once more by its name; a number
							// or boolean is copied, as Rust's `Copy` ones are.
							if (
								isBoxed(bound) ||
								bound === "bool" ||
								NUMBER_TYPES.has(String(bound))
							) {
								continue;
							}
							const lentPlace =
								fields === undefined ? place : `${place}.${key}`;
							const isMutable = changed.has(name);
							lendTo(lentPlace, site.name(name), declared, isMutable);
							const holderType = unwrapped(type) || type;
							if (
								fields !== undefined &&
								!isRawField(holderType, key) &&
								!isWeakField(holderType, key)
							) {
								patternFields.set(site.start(name), { from: init, key });
							}
							// An array's names all lend the one array, so they share it.
							if (isMutable && lentPlace !== null && fields !== undefined) {
								exclusives.push({
									place: lentPlace,
									named: site.name(name),
									declared
								});
							}
						}
					}
					refuseWeak(init, type, true);
					if (site.type(pattern) === NodeType.ArrayPattern) {
						for (const held of openStates) {
							if (held.at >= site.start(init)) held.items++;
						}
					}
					if (type !== whole) {
						current.code.push(
							module.if(
								module.i32.eqz(module.local.get(holder, binaryen.i32)),
								stop()
							)
						);
					}
					for (const [name, key] of names) {
						const bound = facts.types.get(rangeKey(site, name));
						const field =
							shape === undefined ? undefined : shape.fields.get(key);
						if (
							bound === undefined ||
							bound === null ||
							(shape !== undefined && field === undefined)
						) {
							throw new Refusal(
								"a variable needs a number type and an initial value",
								site.start(name)
							);
						}
						if (isWeakField(type, key)) {
							throw new Refusal(
								`\`${key}\` is a \`Weak<T>\`: read it by its field, \`x.${key}\``,
								site.start(name)
							);
						}
						const address =
							field === undefined
								? module.call(
										`${ARRAYS_PREFIX}arraySlot`,
										[
											module.local.get(holder, binaryen.i32),
											module.i32.const(Number(key)),
											module.i32.const(slotOf(bound))
										],
										binaryen.i32
									)
								: module.i32.add(
										module.local.get(holder, binaryen.i32),
										module.i32.const(field.offset)
									);
						const wasm = wasmType(bound, binaryen);
						const local = addLocal(wasm);
						current.code.push(module.local.set(local, loadAt(bound, address)));
						if (isText(bound)) {
							current.code.push(
								module.if(
									module.local.get(local, wasm),
									stringCall("stringRetain", [module.local.get(local, wasm)])
								)
							);
						}
						if (isBoxed(bound)) current.code.push(holdBoxed(local, bound));
						if (isCounted(bound)) {
							current.code.push(
								module.call(
									FUNCTION_RETAIN,
									[module.local.get(local, wasm)],
									binaryen.none
								)
							);
						}
						const owned = isOwned(bound);
						const mode = changed.has(name) ? "borrowMut" : "borrow";
						const open = openStates.length;
						const from = fresh
							? []
							: borrowsTaken(init, type, field === undefined ? "" : key, bound);
						for (const place of from) openState(place, null, site.start(name));
						const cells = named.get(name);
						for (const cell of cells || []) {
							openCell(cell + CELL_ITSELF, site.start(name));
						}
						for (const cell of cells === undefined &&
						mayBorrow(bound) &&
						field !== undefined
							? cellsOf(type, key)
							: []) {
							openCell(cell, site.start(name));
							if (!owned || mode !== "borrowMut") continue;
							const loan = openStates[openStates.length - 1];
							loan.mutable = true;
							loan.skipped.push(events.length);
							events.push(CHANGES + cell);
							placeEvent();
						}
						declare(scopes[scopes.length - 1], site.name(name), {
							index: local,
							type: bound,
							global: null,
							owned: isText(bound) || isCounted(bound) || isBoxed(bound),
							mode: owned ? mode : "value",
							mutable: owned ? mode === "borrowMut" : isLet,
							cells,
							name: site.name(name),
							start: site.start(name)
						});
						if (from.length > 0) {
							const origin = originOf(
								/** @type {Binding} */ (
									scopes[scopes.length - 1].get(site.name(name))
								)
							);
							for (const places of [boundPlaces, boundOwn]) {
								places.set(
									origin,
									new Set([...(places.get(origin) || []), ...from])
								);
							}
							// No other name borrows it.
							closeStates(0, open);
						}
						if (fieldMarker(doc, key) === "once") markOnce(site.name(name));
					}
					flushTemps();
				};

				/**
				 * @param {number} given what an owning binding is initialized with, or a function returns
				 * @param {string} type a typed array or class
				 * @returns {ExpressionRef} a new array or instance, or one a call moves out
				 */
				const ownedValue = (given, type) => {
					const node = liveOf(given);
					// `T | null` of something owned is Rust's `Option<Box<T>>`: a pointer,
					// null for `None`, the same one as a `T` for `Some`.
					const held = optionalBase(type);
					if (held !== null && isUndefined(node)) return module.i32.const(0);
					if (
						held !== null &&
						(site.type(node) === NodeType.ObjectExpression ||
							site.type(node) === NodeType.ArrayExpression ||
							site.type(node) === NodeType.NewExpression)
					) {
						return ownedValue(node, held);
					}
					if (site.type(node) === NodeType.ConditionalExpression) {
						return module.if(
							truthOf(site.field(0, Field.test, node)),
							ownedValue(site.field(0, Field.consequent, node), type),
							ownedValue(site.field(0, Field.alternate, node), type)
						);
					}
					// A module's constant record where one is owned, `push(LOOP_LABEL)`:
					// a copy, as Rust's `LOOP_LABEL.clone()`.
					if (
						site.type(node) === NodeType.Identifier &&
						!lookupLocal(site.name(node)) &&
						globals.has(site.name(node)) &&
						!mutableStatics.has(site.name(node)) &&
						type.startsWith("record#") &&
						layouts.has(type) &&
						!isShared(type)
					) {
						const { size, fields } =
							/** @type {{ size: number, fields: Map<string, { offset: number, type: string | null }> }} */ (
								layouts.get(type)
							);
						const held = addLocal(binaryen.i32);
						const made = addLocal(binaryen.i32);
						return module.block(
							null,
							[
								module.local.set(
									held,
									module.global.get(globalName(site.name(node)), binaryen.i32)
								),
								module.local.set(
									made,
									module.call(
										`${HEAP_PREFIX}allocate`,
										[module.i32.const(size)],
										binaryen.i32
									)
								),
								...[...fields.values()]
									.filter((field) => field.type !== null)
									.map((field) =>
										copiedField(
											/** @type {string} */ (field.type),
											held,
											field.offset,
											module.local.get(made, binaryen.i32),
											node
										)
									),
								module.local.get(made, binaryen.i32)
							],
							binaryen.i32
						);
					}
					if (site.type(node) === NodeType.Identifier) {
						return moveValue(node, []);
					}
					if (
						tableReceiver(node) !== node &&
						selfReceiver(node) === 0 &&
						isFreed(type) &&
						!isShared(type)
					) {
						borrowError(
							"E0507",
							lendsEntry(node)
								? "cannot move out of a map: what `get` gives is lent"
								: "cannot move out of what is lent: this method gives its receiver back, so move the receiver itself",
							node
						);
					}
					if (
						site.type(node) === NodeType.MemberExpression &&
						isShared(typeAt(node))
					) {
						return sharedCopy(node);
					}
					// A host's array, lent for the call: held as owned, its drop doing nothing.
					if (
						site.type(node) === NodeType.MemberExpression &&
						facts.hosts.has(typeAt(site.field(0, Field.object, node))) &&
						listElement(optionalBase(type) || type) !== null
					) {
						return lower(node, type).expression;
					}
					if (site.type(node) === NodeType.LogicalExpression) {
						const left = site.field(0, Field.left, node);
						return module.if(
							truthOf(left),
							ownedValue(left, typeAt(left)),
							ownedValue(site.field(0, Field.right, node), type)
						);
					}
					const thawed = frozenValue(node);
					if (thawed !== 0) return ownedValue(thawed, type);
					// An object literal of a record: each field written, `undefined` where left out.
					// Or an array literal of a tuple: each item its field, `0`, `1`, ….
					if (
						(site.type(node) === NodeType.ObjectExpression ||
							site.type(node) === NodeType.ArrayExpression) &&
						type.startsWith("record#")
					) {
						const { size, fields } =
							/** @type {{ size: number, fields: Map<string, { offset: number, type: string | null }> }} */ (
								layouts.get(type)
							);
						/** @type {Map<string, number>} */
						const written = new Map();
						if (site.type(node) === NodeType.ArrayExpression) {
							const count = site.fieldCount(Field.elements, node);
							for (let i = 0; i < count; i++) {
								written.set(String(i), site.field(i, Field.elements, node));
							}
						} else {
							const count = site.fieldCount(Field.properties, node);
							for (let i = 0; i < count; i++) {
								const property = site.field(i, Field.properties, node);
								if (site.type(property) === NodeType.SpreadElement) continue;
								const key = site.field(0, Field.key, property);
								// A key written as a number or a string, `5:` or `"5module":`.
								written.set(
									site.type(key) === NodeType.Identifier
										? site.name(key)
										: String(site.value(key)),
									site.field(0, Field.value, property)
								);
							}
						}
						usesHeap = true;
						const record = addLocal(binaryen.i32);
						const get = () => module.local.get(record, binaryen.i32);
						const first =
							site.type(node) === NodeType.ObjectExpression &&
							site.fieldCount(Field.properties, node) > 0
								? site.field(0, Field.properties, node)
								: 0;
						const spread =
							first !== 0 && site.type(first) === NodeType.SpreadElement
								? site.field(0, Field.argument, first)
								: 0;
						const source = spread === 0 ? -1 : addLocal(binaryen.i32);
						// `{ ...options }` of an `options` that may be absent: none of its fields.
						const absentSource =
							spread !== 0 && optionalBase(typeAt(spread)) === type;
						/** @type {ExpressionRef[]} */
						const code = [
							...(spread === 0
								? []
								: [
										module.local.set(
											source,
											valueAs(spread, absentSource ? typeAt(spread) : type)
										)
									]),
							module.local.set(
								record,
								module.call(
									`${HEAP_PREFIX}allocate`,
									[module.i32.const(size)],
									binaryen.i32
								)
							),
							module.if(module.i32.eqz(get()), module.unreachable()),
							...firstHolder(type, get)
						];
						for (const [name, { offset, type: field }] of fields) {
							const item = written.get(name);
							// A field of no type the compiler has stays zero: no code can read it, so
							// a write that costs nothing but memory is dropped.
							if (field === null) {
								if (item !== undefined && !isUndefined(item)) {
									droppedOf(type).add(name);
								}
								if (item !== undefined && !costsNothing(item)) {
									throw new Refusal(
										`the field \`${name}\` is left out: it needs a type, a number, a string, an array, a table or a class`,
										site.start(item)
									);
								}
								code.push(
									module.i32.store(offset, 4, get(), module.i32.const(0))
								);
								continue;
							}
							const fieldType = field;
							const leftOut = () =>
								storeAt(
									fieldType,
									module.i32.add(get(), module.i32.const(offset)),
									optionalBase(fieldType) !== null
										? absentValue(fieldType)
										: // A union's layout: another member's field, never read,
											// zero as every release skips one.
											constant(fieldType, 0)
								);
							if (item === undefined && spread !== 0) {
								const copied = copiedField(
									fieldType,
									source,
									offset,
									get(),
									spread
								);
								code.push(
									absentSource
										? module.if(
												module.i32.eqz(module.local.get(source, binaryen.i32)),
												leftOut(),
												copied
											)
										: copied
								);
								continue;
							}
							code.push(
								item === undefined
									? leftOut()
									: storeAt(
											fieldType,
											module.i32.add(get(), module.i32.const(offset)),
											ownedItem(item, fieldType)
										)
							);
						}
						code.push(get());
						return module.block(null, code, binaryen.i32);
					}
					const listed = listElement(type);
					if (listed !== null && site.type(node) === NodeType.ArrayExpression) {
						usesLists = true;
						const array = addLocal(binaryen.i32);
						/** @type {ExpressionRef[]} */
						const code = [
							module.local.set(
								array,
								module.call(
									`${ARRAYS_PREFIX}arrayNew`,
									[module.i32.const(slotOf(listed))],
									binaryen.i32
								)
							)
						];
						const count = site.fieldCount(Field.elements, node);
						for (let i = 0; i < count; i++) {
							const item = site.field(i, Field.elements, node);
							if (item === 0) throw notSupported(node);
							code.push(
								site.type(item) === NodeType.SpreadElement
									? spreadItems(
											module.local.get(array, binaryen.i32),
											site.field(0, Field.argument, item),
											listed
										)
									: pushItem(
											module.local.get(array, binaryen.i32),
											item,
											listed
										)
							);
						}
						code.push(module.local.get(array, binaryen.i32));
						return module.block(null, code, binaryen.i32);
					}
					const tableKey = keyOf(type);
					// `Object.assign(Object.create(null), { key: value })`: a dictionary of those entries.
					// An object literal, a dictionary of its entries.
					const literal = site.type(node) === NodeType.ObjectExpression;
					const assigned = literal
						? node
						: site.type(node) === NodeType.CallExpression &&
							  sourceOf(
									site.start(site.field(0, Field.callee, node)),
									site.end(site.field(0, Field.callee, node))
							  ) === "Object.assign"
							? site.field(1, Field.arguments, node)
							: 0;
					// One by number, `{ [Kind.A]: 1 }`, is filled from its keys as from its values.
					const keyed =
						assigned !== 0 &&
						NUMBER_TYPES.has(/** @type {string} */ (tableKey));
					if (assigned !== 0 && (keyed || tableKey === "string")) {
						const table = addLocal(binaryen.i32);
						const get = () => module.local.get(table, binaryen.i32);
						usesTables = true;
						/** @type {ExpressionRef[]} */
						const filled = [
							module.local.set(
								table,
								literal
									? module.call(
											`${MAPS_PREFIX}mapNew`,
											[
												module.i32.const(
													slotOf(/** @type {string} */ (tableValueOf(type)))
												),
												module.i32.const(keyed ? BITS : STRING)
											],
											binaryen.i32
										)
									: ownedValue(site.field(0, Field.arguments, node), type)
							)
						];
						const properties = site.fieldCount(Field.properties, assigned);
						for (let i = 0; i < properties; i++) {
							const property = site.field(i, Field.properties, assigned);
							if (site.type(property) === NodeType.SpreadElement) {
								filled.push(
									spreadEntries(
										get,
										type,
										site.field(0, Field.argument, property)
									)
								);
								continue;
							}
							const key = site.field(0, Field.key, property);
							filled.push(
								insertEntry(
									get,
									type,
									keyed
										? valueAs(key, /** @type {string} */ (tableKey))
										: module.i32.const(
												literalAddress(
													site.type(key) === NodeType.Identifier
														? site.name(key)
														: String(site.value(key))
												)
											),
									site.field(0, Field.value, property)
								)
							);
						}
						filled.push(get());
						return module.block(null, filled, binaryen.i32);
					}
					// `Object.create(null)` is an empty dictionary, as `new Map()` is.
					const created =
						site.type(node) === NodeType.CallExpression &&
						sourceOf(
							site.start(site.field(0, Field.callee, node)),
							site.end(site.field(0, Field.callee, node))
						) === "Object.create";
					if (
						tableKey !== null &&
						(site.type(node) === NodeType.NewExpression || created)
					) {
						usesTables = true;
						const valueType = tableValueOf(type);
						const table = addLocal(binaryen.i32);
						const get = () => module.local.get(table, binaryen.i32);
						/** @type {ExpressionRef[]} */
						const code = [
							module.local.set(
								table,
								module.call(
									`${MAPS_PREFIX}mapNew`,
									[
										module.i32.const(
											valueType === null ? 0 : slotOf(valueType)
										),
										module.i32.const(tableKey === "string" ? STRING : BITS)
									],
									binaryen.i32
								)
							)
						];
						const count = created ? 0 : site.fieldCount(Field.arguments, node);
						const items =
							count === 1 ? site.field(0, Field.arguments, node) : 0;
						// A module-level array is a binding the checker typed, not an expression.
						const source =
							items !== 0 && site.type(items) === NodeType.Identifier
								? /** @type {Binding} */ (bindingOf(items)).type
								: items !== 0 && site.type(items) !== NodeType.ArrayExpression
									? unwrapped(facts.types.get(rangeKey(site, items)) || null)
									: null;
						const copied = listElement(source);
						// A set of an array's numbers or strings, each string one more reference.
						if (copied === tableKey && valueType === null && !isOwned(copied)) {
							usesLists = true;
							const array = addLocal(binaryen.i32);
							const index = addLocal(binaryen.i32);
							const at = () => module.local.get(index, binaryen.i32);
							const item = loadAt(
								copied,
								module.call(
									`${ARRAYS_PREFIX}arraySlot`,
									[
										module.local.get(array, binaryen.i32),
										at(),
										module.i32.const(slotOf(copied))
									],
									binaryen.i32
								)
							);
							/** @type {ExpressionRef} */
							let owned = item;
							if (copied === "string") {
								const text = addLocal(binaryen.i32);
								owned = module.block(
									null,
									[
										module.local.set(text, item),
										stringCall("stringRetain", [
											module.local.get(text, binaryen.i32)
										]),
										module.local.get(text, binaryen.i32)
									],
									binaryen.i32
								);
							}
							code.push(
								module.local.set(
									array,
									lendValue(items, /** @type {string} */ (source), "borrow", [])
								),
								module.local.set(index, module.i32.const(0)),
								module.block("copied", [
									module.loop(
										"copy",
										module.block(null, [
											module.br(
												"copied",
												module.i32.ge_s(
													at(),
													module.call(
														`${ARRAYS_PREFIX}arrayLength`,
														[module.local.get(array, binaryen.i32)],
														binaryen.i32
													)
												)
											),
											insertEntry(get, type, owned, 0),
											module.local.set(
												index,
												module.i32.add(at(), module.i32.const(1))
											),
											module.br("copy")
										])
									)
								]),
								get()
							);
							return module.block(null, code, binaryen.i32);
						}
						if (
							count > 1 ||
							(items !== 0 && site.type(items) !== NodeType.ArrayExpression)
						) {
							throw notSupported(node);
						}
						const length =
							items === 0 ? 0 : site.fieldCount(Field.elements, items);
						for (let i = 0; i < length; i++) {
							const item = site.field(i, Field.elements, items);
							if (valueType === null) {
								code.push(insertEntry(get, type, ownedItem(item, tableKey), 0));
								continue;
							}
							if (
								site.type(item) !== NodeType.ArrayExpression ||
								site.fieldCount(Field.elements, item) !== 2
							) {
								throw notSupported(item);
							}
							code.push(
								insertEntry(
									get,
									type,
									ownedItem(site.field(0, Field.elements, item), tableKey),
									site.field(1, Field.elements, item)
								)
							);
						}
						code.push(get());
						return module.block(null, code, binaryen.i32);
					}
					const sized = arrayOfLength(node, type);
					if (sized !== null) return sized;
					if (isStaticCall(node)) {
						throw new Refusal(
							"error[E0507]: cannot move out of a static's field, which its function lends back",
							site.start(node)
						);
					}
					// `return items.sort();`: sorted, then the array itself moves.
					const worked = selfReceiver(node);
					if (worked !== 0 && !makesArray(worked)) {
						const { expression } = lowerCalled(node);
						return module.block(
							null,
							[expression, ownedValue(worked, type)],
							binaryen.i32
						);
					}
					if (site.type(node) === NodeType.CallExpression) {
						const result = lowerCall(node);
						if (result.type === type || result.type === optionalBase(type)) {
							return result.expression;
						}
						// An array of `T` owned as one of `T | null`, or cast back, held
						// alike: the same array.
						const made = listElement(result.type);
						const wanted = listElement(type);
						if (
							made !== null &&
							wanted !== null &&
							(optionalBase(wanted) === made ||
								optionalBase(made) === wanted) &&
							wasmType(made, binaryen) === wasmType(wanted, binaryen)
						) {
							return result.expression;
						}
						// `T | null` cast to `T`: `null` stops the program, as Rust's `unwrap`.
						if (optionalBase(result.type) === type) {
							const held = addLocal(binaryen.i32);
							return module.block(
								null,
								[
									module.local.set(held, result.expression),
									module.if(
										module.i32.eqz(module.local.get(held, binaryen.i32)),
										module.unreachable()
									),
									module.local.get(held, binaryen.i32)
								],
								binaryen.i32
							);
						}
					}
					// `saved.field` of an owned record: Rust's partial move out of a
					// binding it owns, the field left `0` so the record's drop skips it.
					const holder =
						site.type(node) === NodeType.MemberExpression &&
						!site.flag(Flag.computed, node)
							? site.field(0, Field.object, node)
							: 0;
					const holding =
						holder !== 0 &&
						site.type(holder) === NodeType.Identifier &&
						lookupLocal(site.name(holder))
							? lookup(site.name(holder), holder)
							: null;
					if (
						holding !== null &&
						holding.mode === "own" &&
						String(unwrapped(holding.type)).startsWith("record#")
					) {
						const { address } = placeOf(node);
						const where = addLocal(binaryen.i32);
						const taken = addLocal(binaryen.i32);
						return module.block(
							null,
							[
								module.local.set(where, address),
								module.local.set(
									taken,
									module.i32.load(0, 4, module.local.get(where, binaryen.i32))
								),
								module.i32.store(
									0,
									4,
									module.local.get(where, binaryen.i32),
									module.i32.const(0)
								),
								module.local.get(taken, binaryen.i32)
							],
							binaryen.i32
						);
					}
					const written =
						site.type(node) === NodeType.NewExpression
							? site.field(0, Field.callee, node)
							: 0;
					// `new (array.constructor)(n)`: another typed array of its own type.
					let callee = written;
					while (
						callee !== 0 &&
						site.type(callee) === NodeType.ParenthesizedExpression
					) {
						callee = site.field(0, Field.expression, callee);
					}
					const sameKind =
						callee !== 0 &&
						site.type(callee) === NodeType.MemberExpression &&
						!site.flag(Flag.computed, callee) &&
						site.name(site.field(0, Field.property, callee)) === "constructor"
							? unwrapped(typeAt(site.field(0, Field.object, callee)))
							: null;
					if (
						sameKind !== null &&
						sameKind === type &&
						ARRAY_ELEMENTS.has(sameKind)
					) {
						usesArrayHelpers = true;
						return module.call(
							NEW_ARRAY,
							[
								valueAs(site.field(0, Field.arguments, node), "i32"),
								module.i32.const(shiftOf(sameKind))
							],
							binaryen.i32
						);
					}
					if (
						callee === 0 ||
						site.type(callee) !== NodeType.Identifier ||
						!extendsClass(classNamed(callee), type)
					) {
						throw new Refusal(
							"an owning binding needs a `new` value, a call that returns one, or a binding to move",
							site.start(node)
						);
					}
					// A subclass's instance may be owned as its base, as `Box<dyn Base>`.
					const made = classNamed(callee);
					if (ARRAY_ELEMENTS.has(made)) {
						usesArrayHelpers = true;
						const items = site.field(0, Field.arguments, node);
						// From a list written in place: each item stored, wrapped as JavaScript's are.
						if (site.type(items) === NodeType.ArrayExpression) {
							const element = /** @type {string} */ (ARRAY_ELEMENTS.get(made));
							const count = site.fieldCount(Field.elements, items);
							const array = addLocal(binaryen.i32);
							/** @type {ExpressionRef[]} */
							const code = [
								module.local.set(
									array,
									module.call(
										NEW_ARRAY,
										[module.i32.const(count), module.i32.const(shiftOf(made))],
										binaryen.i32
									)
								)
							];
							for (let i = 0; i < count; i++) {
								const item = site.field(i, Field.elements, items);
								if (item === 0) throw notSupported(items);
								code.push(
									storeAt(
										element,
										module.call(
											ELEMENT,
											[
												module.local.get(array, binaryen.i32),
												module.i32.const(i),
												module.i32.const(shiftOf(made))
											],
											binaryen.i32
										),
										valueAs(item, element)
									)
								);
							}
							code.push(module.local.get(array, binaryen.i32));
							return module.block(null, code, binaryen.i32);
						}
						return module.call(
							NEW_ARRAY,
							[
								valueAs(site.field(0, Field.arguments, node), "i32"),
								module.i32.const(shiftOf(made))
							],
							binaryen.i32
						);
					}
					const constructorName = methodOf(made, "constructor");
					const constructor =
						constructorName === null
							? undefined
							: programMethods.get(constructorName);
					const count = site.fieldCount(Field.arguments, node);
					const parameters =
						constructor === undefined ? [] : constructor.parameters;
					if (count > parameters.length) throw notSupported(node);
					lendBorrower(node, made, lentBy(constructor, node));
					const layout = /** @type {{ size: number }} */ (layouts.get(made));
					const instance = addLocal(binaryen.i32);
					const get = () => module.local.get(instance, binaryen.i32);
					/** @type {ExpressionRef[]} */
					const code = [
						module.local.set(
							instance,
							module.call(
								`${HEAP_PREFIX}allocate`,
								[module.i32.const(layout.size)],
								binaryen.i32
							)
						),
						module.if(module.i32.eqz(get()), module.unreachable()),
						module.memory.fill(
							get(),
							module.i32.const(0),
							module.i32.const(layout.size)
						)
					];
					if (constructor !== undefined) {
						/** @type {ExpressionRef[]} */
						const args = [get()];
						/** @type {number[]} */
						const given = [];
						for (let i = 0; i < count; i++) {
							given.push(site.field(i, Field.arguments, node));
						}
						// Moved, lent or copied as each parameter takes it, as any call's.
						args.push(...argumentsOf(given, constructor, []));
						const call = module.call(
							methodName(/** @type {string} */ (constructorName)),
							args,
							binaryen.none
						);
						code.push(
							parameters.some((type) => functionOf(unwrapped(type)) !== null)
								? spilled(call, "void").expression
								: call
						);
					}
					// A field that may be absent starts so, as a symbol's slot or an added field does:
					// zero, but for a number's own sentinel; the constructor sets the rest.
					const { fields: slots } =
						/** @type {{ fields: Map<string, { offset: number, type: string | null }> }} */ (
							layouts.get(made)
						);
					for (const { offset, type: held } of slots.values()) {
						if (
							held !== null &&
							optionalBase(held) !== null &&
							wasmType(held, binaryen) !== binaryen.i32
						) {
							code.splice(
								3,
								0,
								storeAt(
									held,
									module.i32.add(get(), module.i32.const(offset)),
									absentValue(held)
								)
							);
						}
					}
					const id = classIds.get(made);
					// A class's id first, then a counted instance's count of holders.
					if (programShared.has(made)) {
						code.splice(
							3,
							0,
							module.i32.store(holdersAt(made), 4, get(), module.i32.const(1))
						);
					}
					if (id !== undefined) {
						code.splice(
							3,
							0,
							module.i32.store(0, 4, get(), module.i32.const(id))
						);
					}
					code.push(get());
					return module.block(null, code, binaryen.i32);
				};

				/**
				 * `for (const k of Object.keys(D)) if (Object.prototype.hasOwnProperty.call(S, k))
				 * T[k] = S[k];` of records, or testing `S[k] !== undefined`: unrolled over `D`'s fields when the program
				 * compiles, each field `S` holds written to `T`, as Rust's struct update.
				 * A field `S` holds as `undefined` is left as `T` has it.
				 * @param {number} node a `for…of`
				 * @returns {ExpressionRef | null} the copies, `null` when it is no such loop
				 */
				const lowerFieldCopy = (node) => {
					/**
					 * @param {number} at a node
					 * @returns {number} it, past any parentheses a cast puts around it
					 */
					const bare = (at) => {
						while (
							at !== 0 &&
							site.type(at) === NodeType.ParenthesizedExpression
						) {
							at = site.field(0, Field.expression, at);
						}
						return at;
					};
					/**
					 * @param {number} at a node
					 * @returns {number} the one statement it holds, or it
					 */
					const only = (at) =>
						at !== 0 &&
						site.type(at) === NodeType.BlockStatement &&
						site.fieldCount(Field.body, at) === 1
							? site.field(0, Field.body, at)
							: at;
					const left = site.field(0, Field.left, node);
					const right = site.field(0, Field.right, node);
					const key =
						site.type(left) === NodeType.VariableDeclaration
							? site.field(0, Field.id, site.field(0, Field.declarations, left))
							: 0;
					// `const value = S[k]; if (value !== undefined) T[k] = value;` too.
					const body = site.field(0, Field.body, node);
					const bound =
						site.type(body) === NodeType.BlockStatement &&
						site.fieldCount(Field.body, body) === 2
							? site.field(0, Field.body, body)
							: 0;
					const declared =
						bound !== 0 &&
						site.type(bound) === NodeType.VariableDeclaration &&
						site.textOf(Part.kind, bound) === "const" &&
						site.fieldCount(Field.declarations, bound) === 1
							? site.field(0, Field.declarations, bound)
							: 0;
					const test =
						declared === 0 ? only(body) : site.field(1, Field.body, body);
					if (
						key === 0 ||
						site.type(key) !== NodeType.Identifier ||
						site.type(right) !== NodeType.CallExpression ||
						sourceOf(
							site.start(site.field(0, Field.callee, right)),
							site.end(site.field(0, Field.callee, right))
						) !== "Object.keys" ||
						site.fieldCount(Field.arguments, right) !== 1 ||
						site.type(test) !== NodeType.IfStatement ||
						site.field(0, Field.alternate, test) !== 0
					) {
						return null;
					}
					const has = site.field(0, Field.test, test);
					const statement = only(site.field(0, Field.consequent, test));
					const write =
						site.type(statement) === NodeType.ExpressionStatement
							? site.field(0, Field.expression, statement)
							: 0;
					if (
						write === 0 ||
						site.type(write) !== NodeType.AssignmentExpression ||
						site.textOf(Part.operator, write) !== "="
					) {
						return null;
					}
					const target = bare(site.field(0, Field.left, write));
					const given = bare(site.field(0, Field.right, write));
					/**
					 * @param {number} at a node
					 * @param {number} name an identifier
					 * @returns {boolean} whether it names that
					 */
					const isNamed = (at, name) =>
						site.type(name) === NodeType.Identifier &&
						site.type(bare(at)) === NodeType.Identifier &&
						site.name(bare(at)) === site.name(name);
					const value = declared === 0 ? 0 : site.field(0, Field.id, declared);
					const isTested =
						declared === 0
							? site.type(has) === NodeType.CallExpression &&
								sourceOf(
									site.start(site.field(0, Field.callee, has)),
									site.end(site.field(0, Field.callee, has))
								) === "Object.prototype.hasOwnProperty.call" &&
								site.fieldCount(Field.arguments, has) === 2 &&
								isNamed(site.field(1, Field.arguments, has), key)
							: site.type(has) === NodeType.BinaryExpression &&
								site.textOf(Part.operator, has) === "!==" &&
								isNamed(site.field(0, Field.left, has), value) &&
								isUndefined(site.field(0, Field.right, has)) &&
								isNamed(given, value);
					const read =
						declared === 0 ? given : bare(site.field(0, Field.init, declared));
					if (
						!isTested ||
						site.type(target) !== NodeType.MemberExpression ||
						site.type(read) !== NodeType.MemberExpression ||
						!site.flag(Flag.computed, target) ||
						!site.flag(Flag.computed, read) ||
						!isNamed(site.field(0, Field.property, target), key) ||
						!isNamed(site.field(0, Field.property, read), key)
					) {
						return null;
					}
					const source = bare(site.field(0, Field.object, read));
					if (
						declared === 0 &&
						sourceOf(
							site.start(bare(site.field(0, Field.arguments, has))),
							site.end(bare(site.field(0, Field.arguments, has)))
						) !== sourceOf(site.start(source), site.end(source))
					) {
						return null;
					}
					const written = bare(site.field(0, Field.object, target));
					const keysType = unwrapped(
						typeAt(site.field(0, Field.arguments, right))
					);
					const sourceType = unwrapped(typeAt(source));
					const writtenType = unwrapped(typeAt(written));
					const keys = keysType === null ? undefined : layouts.get(keysType);
					const from =
						sourceType === null ? undefined : layouts.get(sourceType);
					const members =
						sourceType === null ? undefined : facts.hosts.get(sourceType);
					const to =
						writtenType === null ? undefined : layouts.get(writtenType);
					if (
						keys === undefined ||
						(from === undefined && members === undefined) ||
						to === undefined
					) {
						throw new Refusal(
							"a loop copying fields by `Object.keys` copies between records",
							site.start(node)
						);
					}
					const theirs = addLocal(binaryen.i32);
					const ours = addLocal(binaryen.i32);
					/** @type {ExpressionRef[]} */
					const code = [
						module.local.set(
							theirs,
							valueAs(source, /** @type {string} */ (sourceType))
						),
						module.local.set(
							ours,
							lendValue(
								written,
								/** @type {string} */ (writtenType),
								"borrowMut",
								[]
							)
						)
					];
					for (const name of keys.fields.keys()) {
						const member =
							members === undefined ? undefined : members.get(name);
						const given =
							from !== undefined
								? from.fields.get(name)
								: member === undefined || member.parameters !== null
									? undefined
									: { type: member.type, offset: 0 };
						const kept = to.fields.get(name);
						if (
							given === undefined ||
							kept === undefined ||
							given.type === null ||
							kept.type === null
						) {
							continue;
						}
						if (isOwned(given.type) || isOwned(kept.type)) {
							throw new Refusal(
								`a loop copying fields by \`Object.keys\` copies numbers, booleans, strings and functions: \`${name}\` is owned`,
								site.start(node)
							);
						}
						const wasm = wasmType(given.type, binaryen);
						const value = addLocal(wasm);
						const get = () => module.local.get(value, wasm);
						events.push(WRITES + name);
						const stored = module.block(
							null,
							isText(kept.type)
								? [
										stringCall("stringRetain", [get()]),
										// The string it held, let go.
										stringCall("stringRelease", [
											loadAt(
												kept.type,
												module.i32.add(
													module.local.get(ours, binaryen.i32),
													module.i32.const(kept.offset)
												)
											)
										]),
										storeAt(
											kept.type,
											module.i32.add(
												module.local.get(ours, binaryen.i32),
												module.i32.const(kept.offset)
											),
											convert(get(), given.type, kept.type, node)
										)
									]
								: [
										...(isCounted(kept.type)
											? [
													module.call(FUNCTION_RETAIN, [get()], binaryen.none),
													releaseValue(
														kept.type,
														loadAt(
															kept.type,
															module.i32.add(
																module.local.get(ours, binaryen.i32),
																module.i32.const(kept.offset)
															)
														)
													)
												]
											: []),
										storeAt(
											kept.type,
											module.i32.add(
												module.local.get(ours, binaryen.i32),
												module.i32.const(kept.offset)
											),
											convert(get(), given.type, kept.type, node)
										)
									]
						);
						code.push(
							module.local.set(
								value,
								from === undefined
									? hostGet(
											hostImport(
												"get",
												/** @type {string} */ (sourceType),
												name
											).name,
											module.local.get(theirs, binaryen.i32),
											given.type,
											"get"
										)
									: loadAt(
											given.type,
											module.i32.add(
												module.local.get(theirs, binaryen.i32),
												module.i32.const(given.offset)
											)
										)
							),
							optionalBase(given.type) === null
								? stored
								: module.if(module.i32.eqz(isAbsent(get(), given.type)), stored)
						);
					}
					return module.block(null, code);
				};

				/**
				 * An index loop over an array's items, a string's code points or a
				 * table's live entries, the collection lent while the body runs.
				 * @param {number} node a `for…of`
				 */
				const lowerForOf = (node) => {
					const head = site.field(0, Field.left, node);
					if (
						site.type(head) === NodeType.VariableDeclaration &&
						site.textOf(Part.kind, head) === "using"
					) {
						throw notSupported(head);
					}
					const swapped = lowerFieldSwap(node) || lowerFieldCopy(node);
					if (swapped !== null) {
						current.code.push(swapped);
						return;
					}
					const right = site.field(0, Field.right, node);
					const callee =
						site.type(right) === NodeType.CallExpression &&
						site.fieldCount(Field.arguments, right) === 0
							? site.field(0, Field.callee, right)
							: 0;
					const method =
						callee !== 0 &&
						site.type(callee) === NodeType.MemberExpression &&
						!site.flag(Flag.computed, callee)
							? site.name(site.field(0, Field.property, callee))
							: "";
					const viewed =
						method === "keys" || method === "values" || method === "entries";
					const source = viewed ? site.field(0, Field.object, callee) : right;
					// One that may be `null` is iterated as what it holds: `null` stops
					// the program there, as JavaScript throws.
					const type = /** @type {string} */ (unwrapped(typeAt(source)));
					const listed = listElement(type);
					const tableKey = keyOf(type);
					const valueType = tableKey === null ? null : tableValueOf(type);
					// A map gives `[key, value]`, a set its items; a map's `keys()` and `values()` one part.
					const part =
						valueType === null && method !== "entries"
							? "keys"
							: viewed
								? method
								: "entries";
					if (
						(listed === null && type !== "string" && tableKey === null) ||
						(viewed && tableKey === null) ||
						(part !== "keys" && valueType === null)
					) {
						throw new Refusal(
							"`for…of` iterates an array, a string, a `Map` or a `Set`, or a map's `keys()`, `values()` or `entries()`",
							site.start(right)
						);
					}
					const left = site.field(0, Field.left, node);
					const declarator =
						site.type(left) === NodeType.VariableDeclaration &&
						site.fieldCount(Field.declarations, left) === 1
							? site.field(0, Field.declarations, left)
							: 0;
					const id = declarator === 0 ? 0 : site.field(0, Field.id, declarator);
					const pattern =
						id !== 0 && site.type(id) === NodeType.ArrayPattern ? id : 0;
					// An array of tuples is taken apart, `[kind, names]`, each a field.
					const tuple =
						pattern !== 0 && listed !== null && listed.startsWith("record#")
							? /** @type {{ fields: Map<string, { offset: number, type: string | null }> }} */ (
									layouts.get(listed)
								).fields
							: null;
					if (
						id === 0 ||
						(part === "entries" && tuple === null
							? pattern === 0 || site.fieldCount(Field.elements, id) !== 2
							: tuple === null && site.type(id) !== NodeType.Identifier)
					) {
						throw new Refusal(
							"`for…of` needs a `const` or `let` naming each item, or `[key, value]` for a map's entries",
							site.start(left)
						);
					}
					scopes.push(new Map());
					const collection = addLocal(binaryen.i32);
					const items = () => module.local.get(collection, binaryen.i32);
					if (type === "string") {
						// A string is iterated through a reference of its own, released with the loop.
						current.code.push(
							module.local.set(collection, ownedString(source))
						);
						declare(scopes[scopes.length - 1], "#iterated", {
							index: collection,
							type,
							global: null,
							owned: true,
							mode: "value",
							mutable: false,
							name: "#iterated",
							start: site.start(source)
						});
					} else if (
						site.type(source) === NodeType.ArrayExpression ||
						site.type(source) === NodeType.NewExpression ||
						(site.type(source) === NodeType.CallExpression &&
							tableReceiver(source) === source) ||
						// `c ? [] : text.split(" ")`: each side made for the loop.
						(site.type(source) === NodeType.ConditionalExpression &&
							[Field.consequent, Field.alternate].every((part) => {
								const side = site.field(0, part, source);
								return (
									site.type(side) === NodeType.ArrayExpression ||
									site.type(side) === NodeType.NewExpression ||
									(site.type(side) === NodeType.CallExpression &&
										tableReceiver(side) === side &&
										!isStaticCall(side))
								);
							}))
					) {
						// One made for the loop is owned by it, released when it ends.
						current.code.push(
							module.local.set(collection, ownedValue(source, type))
						);
						declare(scopes[scopes.length - 1], "#iterated", {
							index: collection,
							type,
							global: null,
							owned: true,
							mode: "own",
							mutable: false,
							name: "#iterated",
							start: site.start(source)
						});
					} else {
						current.code.push(
							module.local.set(
								collection,
								lendValue(source, type, "borrow", [])
							)
						);
					}
					flushTemps();
					const index = addLocal(binaryen.i32);
					const at = () => module.local.get(index, binaryen.i32);
					// How far the index moves: one item, or a code point's one or two units.
					const step = addLocal(binaryen.i32);
					current.code.push(
						module.local.set(index, module.i32.const(0)),
						module.local.set(step, module.i32.const(1))
					);
					const header = newBlock();
					const probe = tableKey === null ? null : newBlock();
					const body = newBlock();
					const update = newBlock();
					const exit = newBlock();
					jump(header);
					current = header;
					if (listed !== null) usesLists = true;
					if (tableKey !== null) usesTables = true;
					current.terminator = {
						kind: "branch",
						condition: module.i32.lt_s(
							at(),
							listed !== null
								? module.call(
										`${ARRAYS_PREFIX}arrayLength`,
										[items()],
										binaryen.i32
									)
								: tableKey !== null
									? module.call(
											`${MAPS_PREFIX}mapUsed`,
											[items()],
											binaryen.i32
										)
									: stringCall("stringLength", [items()])
						),
						ifTrue: probe === null ? body : probe,
						ifFalse: exit
					};
					const entry = addLocal(binaryen.i32);
					const entryAt = () => module.local.get(entry, binaryen.i32);
					if (probe !== null) {
						// A deleted entry keeps its place in the order, and is skipped.
						current = probe;
						current.code.push(
							module.local.set(
								entry,
								module.call(
									`${MAPS_PREFIX}mapEntryAt`,
									[items(), at()],
									binaryen.i32
								)
							)
						);
						current.terminator = {
							kind: "branch",
							condition: entryAt(),
							ifTrue: body,
							ifFalse: update
						};
					}
					const place = type === "string" ? null : placeName(source);
					const loan = {
						place: place === null ? "" : place,
						named: "",
						scope: scopes[scopes.length - 1],
						from: place === null ? null : scopeOf(startOf(place)),
						mutable: false,
						lentAt: () => true
					};
					if (place !== null) loans.push(loan);
					refuseWeak(source, type);
					// Each turn holds an item of what is gone through.
					for (const held of openStates) {
						if (held.at >= site.start(source)) held.items++;
					}
					pushLoop({
						breakTo: exit,
						continueTo: update,
						depth: scopes.length
					});
					current = body;
					scopes.push(new Map());
					/**
					 * @param {number} name an identifier the loop binds, `0` for a hole
					 * @param {string} itemType its type
					 * @param {ExpressionRef} value what it holds this turn
					 * @param {boolean} owned whether it owns that, a string made for this turn
					 */
					const bind = (name, itemType, value, owned) => {
						// A hole, as in `[, value]`, binds nothing.
						if (name === 0) return;
						if (site.type(name) !== NodeType.Identifier) {
							throw notSupported(name);
						}
						const local = addLocal(wasmType(itemType, binaryen));
						current.code.push(module.local.set(local, value));
						declare(scopes[scopes.length - 1], site.name(name), {
							index: local,
							type: itemType,
							global: null,
							owned,
							mode: isOwned(itemType) ? "borrow" : "value",
							mutable: false,
							name: site.name(name),
							start: site.start(name)
						});
						if (declaresOnce(head, 0)) markOnce(site.name(name));
					};
					if (tuple !== null) {
						const item = addLocal(binaryen.i32);
						current.code.push(
							module.local.set(
								item,
								module.i32.load(
									0,
									4,
									module.call(
										`${ARRAYS_PREFIX}arraySlot`,
										[items(), at(), module.i32.const(4)],
										binaryen.i32
									)
								)
							)
						);
						const count = site.fieldCount(Field.elements, id);
						for (let i = 0; i < count; i++) {
							const field = tuple.get(String(i));
							if (field === undefined) throw notSupported(id);
							const type = /** @type {string} */ (field.type);
							bind(
								site.field(i, Field.elements, id),
								type,
								loadAt(
									type,
									module.i32.add(
										module.local.get(item, binaryen.i32),
										module.i32.const(field.offset)
									)
								),
								false
							);
						}
					} else if (listed !== null) {
						bind(
							id,
							listed,
							loadAt(
								listed,
								module.call(
									`${ARRAYS_PREFIX}arraySlot`,
									[items(), at(), module.i32.const(slotOf(listed))],
									binaryen.i32
								)
							),
							false
						);
					} else if (tableKey === null) {
						current.code.push(
							module.local.set(
								step,
								stringCall("stringPointLength", [items(), at()])
							)
						);
						bind(
							id,
							"string",
							stringCall("stringSlice", [
								items(),
								at(),
								module.i32.add(at(), module.local.get(step, binaryen.i32))
							]),
							true
						);
					} else {
						/** @type {[number, string, number][]} */
						const parts =
							part === "entries"
								? [
										[site.field(0, Field.elements, id), tableKey, LOW],
										[
											site.field(1, Field.elements, id),
											/** @type {string} */ (valueType),
											VALUE
										]
									]
								: [
										part === "keys"
											? [id, tableKey, LOW]
											: [id, /** @type {string} */ (valueType), VALUE]
									];
						for (const [name, itemType, offset] of parts) {
							bind(
								name,
								itemType,
								loadAt(
									itemType,
									module.i32.add(entryAt(), module.i32.const(offset))
								),
								false
							);
						}
					}
					lowerStatement(site.field(0, Field.body, node));
					endLocals();
					releaseDownTo(scopes.length - 1);
					scopes.pop();
					jump(update);
					loops.pop();
					if (place !== null) loans.splice(loans.indexOf(loan), 1);
					current = update;
					current.code.push(
						module.local.set(
							index,
							module.i32.add(at(), module.local.get(step, binaryen.i32))
						)
					);
					jump(header);
					current = exit;
					endLocals();
					releaseDownTo(scopes.length - 1);
					scopes.pop();
				};

				/**
				 * @param {string} called a function's or closure's name
				 * @param {Signature} calledSignature its signature
				 * @param {number} node a call passing it too few or too many arguments
				 * @returns {Refusal} the refusal
				 */
				const arityError = (called, calledSignature, node) => {
					const count = calledSignature.parameters.length;
					return new Refusal(
						`\`${called}\` takes ${count} argument${count === 1 ? "" : "s"}`,
						site.start(node)
					);
				};

				/**
				 * @param {number} node a node
				 * @param {Set<string>} names every variable it mentions, filled
				 */
				const namesIn = (node, names) => {
					if (site.type(node) === NodeType.Identifier) {
						names.add(site.name(node));
					}
					// `inner.list` and `{ list: 1 }` name a field, no variable.
					const label =
						site.type(node) === NodeType.MemberExpression &&
						!site.flag(Flag.computed, node)
							? site.field(0, Field.property, node)
							: site.type(node) === NodeType.Property &&
								  !site.flag(Flag.computed, node)
								? site.field(0, Field.key, node)
								: 0;
					for (const child of site.children(node)) {
						if (child !== label) namesIn(child, names);
					}
				};

				/**
				 * Lifts a closure the function defines to a function of its own,
				 * which gets the frame; each variable it names declared here gets a slot there.
				 * @param {number} id its binding, `0` for a callback written in place
				 * @param {number} fn the function
				 * @returns {LiftedClosure} the closure
				 */
				const lowerClosure = (id, fn) => {
					if (frameIndex === -1) frameIndex = addLocal(binaryen.i32);
					/** @type {Set<string>} */
					const names = new Set();
					namesIn(fn, names);
					/** @type {Map<string, Binding>} */
					const captures = new Map();
					/** @type {Set<Binding>} */
					const reads = new Set();
					/** @type {LiftedClosure[]} */
					const closures = [];
					for (const captured of names) {
						if (!lookupLocal(captured)) continue;
						// Module state a top-level closure names is read where it is, once it is built.
						if (
							startup &&
							globals.has(captured) &&
							scopes.every((scope, i) => i === 0 || !scope.has(captured))
						) {
							continue;
						}
						const binding = lookup(captured, fn);
						captures.set(captured, binding);
						if (binding.closure !== undefined) {
							closures.push(binding.closure);
							continue;
						}
						reads.add(originOf(binding));
						// A closure may read it whenever it is called.
						for (const held of heldStates) {
							if (held.binding === binding) held.last = Infinity;
						}
						if (tree.homes.has(binding)) continue;
						tree.homes.set(binding, { level, offset: frameSize });
						frameSize += 8;
					}
					const key = `${CLOSURE}${rangeKey(site, fn)}`;
					/** @type {LiftedClosure} */
					const lifted = {
						name: `${name}~${id === 0 ? "callback" : site.name(id)}@${site.start(fn)}`,
						signature: /** @type {Signature} */ (facts.signatures.get(key)),
						level,
						reads,
						node: fn,
						isCallback: id === 0,
						closures,
						writes: new Map(),
						consumes: new Set(),
						taken: new Set(),
						lends: new Map()
					};
					if (id !== 0) {
						/** @type {Binding} */
						const binding = {
							index: -1,
							type: key,
							global: null,
							owned: false,
							mode: "value",
							mutable: false,
							name: site.name(id),
							start: site.start(id),
							closure: lifted
						};
						scopes[scopes.length - 1].set(site.name(id), binding);
						// It may call itself.
						captures.set(site.name(id), binding);
					}
					lowerFunction(site, fn, lifted.name, functions, thisType, {
						key,
						lifted,
						tree,
						captures,
						mutatesThis
					});
					if (isMoveCast(fn) && !escapes(fn)) takeCaptures(lifted, fn);
					return lifted;
				};

				/**
				 * @param {number} fn a closure
				 * @returns {boolean} whether it is cast to `Move<F>`, Rust's `move ||`
				 */
				const isMoveCast = (fn) =>
					/Move<[^]*\*\/\s*\(\s*$/.test(
						code
							.slice(0, site.start(fn))
							.slice(code.lastIndexOf("/**", site.start(fn)))
					);

				/**
				 * Refuses taking over what is still borrowed, as rustc does.
				 * @param {Binding} read the owner a `Move<F>` closure takes
				 * @param {number} fn the closure
				 */
				const takeOwner = (read, fn) => {
					refuseBorrower(unwrapped(read.type) || read.type, fn);
					if (read.using === true) usingMoved(read, fn);
					if (isLent(read.name, site.start(fn))) {
						borrowError(
							"E0505",
							`cannot move out of \`${read.name}\` because it is borrowed`,
							fn
						);
					}
					localGone(MOVES, read);
				};

				/**
				 * Takes what a `Move<F>` closure that ends with its function captures:
				 * the frame keeps it, and nothing else reads it from here on.
				 * @param {LiftedClosure} lifted the closure
				 * @param {number} fn its function
				 */
				const takeCaptures = (lifted, fn) => {
					for (const read of lifted.reads) {
						const home = /** @type {Home} */ (tree.homes.get(read));
						const type = unwrapped(read.type) || read.type;
						if (
							home.level !== level ||
							read.mode !== "own" ||
							!read.owned ||
							isText(type) ||
							isShared(type) ||
							isBoxed(type)
						) {
							continue;
						}
						takeOwner(read, fn);
						lifted.taken.add(read);
						current.events.push({
							kind: "capture",
							index: read.index,
							name: read.name,
							start: site.start(fn)
						});
					}
				};

				/**
				 * Calls a closure by its name.
				 * @param {Binding} named the closure's binding
				 * @param {number[]} args its arguments
				 * @param {number} node the call
				 * @returns {Lowered} the call
				 */
				const lowerClosureCall = (named, args, node) => {
					const called = /** @type {LiftedClosure} */ (named.closure);
					const { signature: calledSignature } = called;
					if (!passes(args.length, calledSignature)) {
						throw arityError(named.name, calledSignature, node);
					}
					useReads(called, node);
					return spilledCall(
						argumentsOf(args, calledSignature, []),
						calledSignature.parameters,
						(values) => closureCall(called, values),
						/** @type {string} */ (calledSignature.returns)
					);
				};

				/**
				 * @param {LiftedClosure} called a closure
				 * @param {ExpressionRef[]} values its arguments
				 * @returns {ExpressionRef} the call itself, given `this` and the frame it reads
				 */
				const closureCall = (called, values) =>
					module.call(
						prefix + called.name,
						[
							...(thisType === null ? [] : [module.local.get(0, binaryen.i32)]),
							framePointer(called.level),
							...values
						],
						wasmType(/** @type {string} */ (called.signature.returns), binaryen)
					);

				/**
				 * An `FnOnce<F>` called or handed on, which moves it, as Rust's
				 * takes itself by value: a use on any path after that is E0382.
				 * @param {Binding} binding what is called or handed on
				 * @param {number} node where
				 */
				const consumeOnce = (binding, node) => {
					if (binding.once === undefined) return;
					if (binding.once !== level && closure !== null) {
						closure.lifted.consumes.add(binding);
					}
					current.events.push({
						kind: "move",
						// No local's: what a closure calls is another function's binding.
						index: -2 - binding.start,
						name: binding.name,
						start: site.start(node)
					});
				};

				/**
				 * @param {number} node a declaration, or what it gives
				 * @returns {string} the JSDoc right before it, past a cast's `(`, or `""`
				 */
				const docOf = (node) => jsdocBefore(code, site.start(node));

				/**
				 * Moves a module-level `FnOnce<F>` the top-level code names, once as
				 * Rust's `main` does: a use on any path after that is E0382.
				 * @param {number} node an expression, perhaps that name
				 */
				const consumeStatic = (node) => {
					const start = site.start(node);
					const used = startup
						? onceUses.uses.find((use) => use.start === start && !use.isInside)
						: undefined;
					if (used === undefined || site.type(node) !== NodeType.Identifier) {
						return;
					}
					movedStatics.add(start);
					const given = /** @type {number} */ (onceUses.names.get(used.name));
					current.events.push({
						kind: "move",
						index: -2 - site.start(given),
						name: used.name,
						start
					});
				};

				/**
				 * @param {number} node a declaration
				 * @param {number} init what it gives its name, `0` for nothing
				 * @returns {boolean} whether its name is an `FnOnce<F>`: its JSDoc says so, a cast does, or it says nothing and is given one
				 */
				const declaresOnce = (node, init) => {
					const doc = docOf(node);
					if (typeMarkers(doc).includes("once")) return true;
					if (init === 0) return false;
					return (
						typeMarkers(docOf(init)).includes("once") ||
						(!doc.includes("@type") && isOnce(init))
					);
				};

				/**
				 * Notes that an `FnOnce<F>` holds a function that has not run.
				 * @param {Binding} binding its binding
				 * @param {number} start where
				 */
				const onceGiven = (binding, start) => {
					current.events.push({
						kind: "init",
						index: -2 - binding.start,
						name: binding.name,
						start
					});
				};

				/**
				 * Types a function value or closure just declared as an `FnOnce<F>`.
				 * @param {string} declared its name
				 */
				const markOnce = (declared) => {
					const binding = /** @type {Binding} */ (
						scopes[scopes.length - 1].get(declared)
					);
					binding.once = level;
					onceGiven(binding, binding.start);
				};

				/**
				 * @param {number} node a function that may run once, passed where it may be called again
				 * @returns {void}
				 */
				const runsOnce = (node) =>
					borrowError(
						"E0525",
						"expected a closure that implements the `Fn` trait, but this closure only implements `FnOnce`: type the parameter `FnOnce<F>`",
						node
					);

				/**
				 * Refuses a callback run once an item that calls an `FnOnce<F>` around it.
				 * @param {LiftedClosure} lifted the callback
				 * @param {number} node where it is written
				 */
				const refuseConsuming = (lifted, node) => {
					for (const { name } of lifted.consumes) {
						borrowError(
							"E0507",
							`cannot move out of \`${name}\`, a captured variable in an \`FnMut\` closure`,
							node
						);
					}
				};

				/**
				 * Records that a closure, once called, reads this function's owners
				 * it captures: they are used there, so not moved before.
				 * @param {LiftedClosure} called the closure
				 * @param {number} node where it is called or passed
				 */
				const useReads = (called, node) => {
					for (const consumed of called.consumes) consumeOnce(consumed, node);
					for (const [place, origin] of called.writes) {
						const scope = scopeOf(startOf(place));
						const binding =
							scope === null ? undefined : scope.get(startOf(place));
						if (binding === undefined || originOf(binding) !== origin) continue;
						noteWrite(place);
						if (!isLent(place, site.start(node))) continue;
						refuseMutable(
							place,
							site.start(node),
							node,
							", which this closure does,"
						);
					}
					for (const read of called.reads) {
						if (closure !== null) closure.lifted.reads.add(read);
						const home = /** @type {Home} */ (tree.homes.get(read));
						if (
							home.level === level &&
							read.mode === "own" &&
							!called.taken.has(read)
						) {
							current.events.push({
								kind: "use",
								index: read.index,
								name: read.name,
								start: site.start(node)
							});
						}
					}
				};

				/**
				 * @param {LiftedClosure} called a closure
				 * @param {ExpressionRef[]} values its arguments, read once spilled
				 * @param {number} node where it is called
				 * @returns {Lowered} the call, the slotted variables spilled around it
				 */
				const callClosure = (called, values, node) => {
					useReads(called, node);
					return spilled(
						closureCall(called, values),
						/** @type {string} */ (called.signature.returns)
					);
				};

				/**
				 * A call that may run a closure: its arguments computed first, as
				 * they may write what is spilled, then the call spilled around.
				 * @param {ExpressionRef[]} values the arguments
				 * @param {(string | null)[]} types their types
				 * @param {(values: ExpressionRef[]) => ExpressionRef} make the call, given them
				 * @param {string} returnType what it returns
				 * @returns {Lowered} the call
				 */
				const spilledCall = (values, types, make, returnType) => {
					/** @type {ExpressionRef[]} */
					const code = [];
					/** @type {ExpressionRef[]} */
					const kept = [];
					for (const [i, value] of values.entries()) {
						const wasm = wasmType(/** @type {string} */ (types[i]), binaryen);
						const argument = addLocal(wasm);
						code.push(module.local.set(argument, value));
						kept.push(module.local.get(argument, wasm));
					}
					const call = spilled(make(kept), returnType);
					code.push(call.expression);
					return {
						expression: module.block(
							null,
							code,
							wasmType(returnType, binaryen)
						),
						type: returnType,
						fresh: isText(returnType) || isBoxed(returnType)
					};
				};

				/**
				 * @param {ExpressionRef} call a call that may run a closure
				 * @param {string} returnType what it returns
				 * @returns {Lowered} it, every variable with a slot stored first and reloaded after
				 */
				const spilled = (call, returnType) => {
					/** @type {ExpressionRef[]} */
					const code = [];
					/** @type {Binding[]} */
					const slotted = [];
					for (const scope of scopes) {
						for (const binding of scope.values()) {
							if (tree.homes.has(binding)) slotted.push(binding);
						}
					}
					for (const binding of slotted) code.push(frameStore(binding));
					const wasm = wasmType(returnType, binaryen);
					const result = returnType === "void" ? -1 : addLocal(wasm);
					code.push(result === -1 ? call : module.local.set(result, call));
					for (const binding of slotted) {
						code.push(
							module.local.set(
								binding.index,
								frameLoad(
									wasmType(binding.type, binaryen),
									/** @type {Home} */ (tree.homes.get(binding))
								)
							)
						);
					}
					if (result !== -1) code.push(module.local.get(result, wasm));
					return {
						expression: module.block(null, code, wasm),
						type: returnType,
						fresh: isText(returnType) || isBoxed(returnType)
					};
				};

				/**
				 * @param {number} index a function's index in the table
				 * @param {ExpressionRef} frame the frame it gets
				 * @returns {ExpressionRef} the function value: the index above the frame
				 */
				const packFunction = (index, frame) =>
					module.i64.or(
						module.i64.shl(
							module.i64.extend_u(module.i32.const(index)),
							module.i64.const(BigInt(32))
						),
						module.i64.extend_u(frame)
					);

				/**
				 * Refuses handing on a function whose result borrows what its type does not
				 * say: a call of the value lends each argument, as an elided lifetime does.
				 * @param {Signature} passed its signature
				 * @param {number} node where it is passed
				 */
				const refuseCarrying = (passed, node) => {
					const { parameters, modes, returnsLifetime, mutatesThis } = passed;
					if (
						parameters.every((type, i) =>
							isOwned(type) ? modes[i] === "borrow" : !isText(type)
						) &&
						(returnsLifetime !== "'this" || !mutatesThis)
					) {
						return;
					}
					throw new Refusal(
						`a function value returning a \`${passed.returns}\`, which keeps a \`Borrowed<T, "a">\`, takes only what it borrows, as \`Borrowed<T>\`, and numbers: call this one by its name`,
						site.start(node)
					);
				};
				/**
				 * @param {Signature} passed a closure's or function's signature
				 * @param {number} node where it is passed
				 */
				const lendsOnly = (passed, node) => {
					if (
						lenderNamed(node) !== undefined &&
						(borrower === null || borrower.init !== node)
					) {
						throw new Refusal(
							`a function value owns what it returns: \`${site.name(node)}\` lends that back, so call it by its name`,
							site.start(node)
						);
					}
					if (
						isBorrowing(passed.returns) &&
						(borrower === null || borrower.init !== node)
					) {
						refuseCarrying(passed, node);
					}
					if (passed.parameters.some((_, i) => keepsParameter(passed, i))) {
						throw new Refusal(
							"a function value lends what it takes: this one keeps a function it is given",
							site.start(node)
						);
					}
					if (
						passed.parameters.some(
							(type, i) =>
								isOwned(type) &&
								passed.modes[i] !== "borrow" &&
								passed.modes[i] !== "borrowMut"
						)
					) {
						throw new Refusal(
							"a function value lends what it takes: type an array or instance parameter `Borrowed<T>`",
							site.start(node)
						);
					}
				};

				/**
				 * @param {string} functionName a top-level function
				 * @param {Signature} passed its signature
				 * @param {{ parameters: string[] } | null} wanted the function type it goes where, `null` for its own
				 * @param {string=} target the function it calls, a method's or its dispatcher's
				 * @param {string=} base the class whose method is called, where the method is a subclass's
				 * @returns {string} a function calling it that takes a frame first, as a closure does
				 */
				const trampolineOf = (
					functionName,
					passed,
					wanted,
					target = prefix + functionName,
					base = passed.thisType
				) => {
					const isDown = base !== undefined && base !== passed.thisType;
					const own = passed.thisType === undefined ? 0 : 1;
					const count = passed.parameters.length + own;
					const taken = wanted === null ? count : wanted.parameters.length;
					// Where more parameters are taken, the rest are dropped, as JavaScript does.
					const ignored = wanted === null ? [] : wanted.parameters.slice(count);
					const trampoline = `${prefix}${functionName}~value${
						taken === count
							? ""
							: taken > count
								? `+${taken - count}`
								: `-${count - taken}`
					}${isDown ? `:${base}` : ""}`;
					if (!trampolines.has(trampoline)) {
						trampolines.add(trampoline);
						// A `@this` function takes its `this` first, as `call` passes it.
						const types = [
							...(passed.thisType === undefined ? [] : [passed.thisType]),
							...passed.parameters
						].map((type) => wasmType(/** @type {string} */ (type), binaryen));
						const result = wasmType(
							/** @type {string} */ (passed.returns),
							binaryen
						);
						separately(() =>
							module.addFunction(
								trampoline,
								binaryen.createType([
									binaryen.i32,
									...types.slice(0, taken),
									...ignored.map((type) => wasmType(type, binaryen))
								]),
								result,
								[],
								module.block(
									null,
									[
										...(isDown
											? [
													module.if(
														module.i32.eqz(
															isOneOf(
																() => module.local.get(1, binaryen.i32),
																/** @type {string} */ (passed.thisType)
															)
														),
														module.unreachable()
													)
												]
											: []),
										module.call(
											target,
											// One the type has no place for is left out, as in a call.
											types.map((type, i) =>
												i < taken
													? module.local.get(i + 1, type)
													: leftOutArgument(passed, i - own)
											),
											result
										)
									],
									result
								)
							)
						)();
					}
					return trampoline;
				};

				/**
				 * @param {Binding} binding a local
				 * @param {number} node a closure stored past its function
				 * @returns {number} an assignment to it once the closure is made, `0` for none
				 */
				const writtenPast = ({ name: written, start: declared }, node) => {
					const start = site.start(node);
					const end = site.end(node);
					/**
					 * @param {number} at a node
					 * @param {boolean} looped whether a loop the closure is made in holds it
					 * @returns {number} an assignment inside it, `0` for none
					 */
					const search = (at, looped) => {
						const type = site.type(at);
						const target =
							type === NodeType.AssignmentExpression
								? site.field(0, Field.left, at)
								: type === NodeType.UpdateExpression
									? site.field(0, Field.argument, at)
									: 0;
						if (
							target !== 0 &&
							site.type(target) === NodeType.Identifier &&
							site.name(target) === written &&
							(looped || site.start(at) >= start)
						) {
							return at;
						}
						// `for (let i = 0; …; i++)`: each turn has an `i` of its own, as Rust's
						// `for i in 0..n`; so has what is declared inside a loop.
						const isOwn =
							type === NodeType.ForStatement &&
							site.field(0, Field.init, at) !== 0 &&
							site.start(site.field(0, Field.init, at)) <= declared &&
							site.end(site.field(0, Field.init, at)) > declared;
						if (isOwn) return search(site.field(0, Field.body, at), looped);
						const isLoop =
							looped ||
							(!(site.start(at) <= declared && site.end(at) > declared) &&
								(type === NodeType.ForStatement ||
									type === NodeType.ForOfStatement ||
									type === NodeType.ForInStatement ||
									type === NodeType.WhileStatement ||
									type === NodeType.DoWhileStatement) &&
								site.start(at) <= start &&
								site.end(at) >= end);
						for (const child of site.children(at)) {
							const found = child === 0 ? 0 : search(child, isLoop);
							if (found !== 0) return found;
						}
						return 0;
					};
					return search(site.field(0, Field.body, fn), false);
				};

				/**
				 * What a closure stored past its function captured, made its own, as
				 * Rust's `move ||` takes it: a string gets a reference of its own, an
				 * owner moves in when the closure says `Move<F>`; else the closure may
				 * outlive what it borrows, and is refused.
				 * @param {LiftedClosure} lifted the closure
				 * @param {number} node where it is stored
				 * @returns {{ taken: ExpressionRef[], texts: ExpressionRef[], owns: [number, string][] }} the code run once its frame is copied, and before, and each slot of what the frame owns, with its type
				 */
				const keepCaptured = (lifted, node) => {
					/** @type {ExpressionRef[]} */
					const taken = [];
					/** @type {ExpressionRef[]} */
					const texts = [];
					/** @type {[number, string][]} */
					const owns = [];
					const isMoved = isMoveCast(node);
					if (thisType !== null && readsThis(lifted)) {
						keptTypes.add(thisType);
					}
					for (const read of lifted.reads) {
						keptTypes.add(read.type);
						const home = /** @type {Home} */ (tree.homes.get(read));
						if (home.level !== level) {
							throw new Refusal(
								"a closure stored past its function captures only its function's own names yet",
								site.start(node)
							);
						}
						// A pointer to module state goes with it: what it borrows is kept too.
						if (read.raw === true) {
							const kept = keptStates.get(lowering.owner) || [];
							const passed = boundStates.get(read) || [];
							if (passed.length > 0) {
								keptStates.set(lowering.owner, [...kept, ...passed]);
							}
							continue;
						}
						const type = unwrapped(read.type) || read.type;
						const written = writtenPast(read, node);
						if (written !== 0) {
							borrowError(
								"E0506",
								`cannot assign to \`${read.name}\` because it is borrowed`,
								written
							);
							continue;
						}
						if (isText(type)) {
							const text = () => module.local.get(read.index, binaryen.i32);
							texts.push(
								module.if(text(), stringCall("stringRetain", [text()]))
							);
							owns.push([home.offset, "string"]);
							continue;
						}
						const isFunction = functionOf(type) !== null;
						if (!isFunction && !isOwned(type) && boxedOf(type) === null) {
							continue;
						}
						if (isFunction) {
							// One read from a field is held once more; a frame lent ends with its caller.
							if (lentFunctions.has(read)) {
								borrowError(
									"E0521",
									`borrowed data escapes outside of function: \`${read.name}\` is only lent for the call`,
									node
								);
								continue;
							}
							texts.push(
								module.call(
									FUNCTION_RETAIN,
									[module.local.get(read.index, binaryen.i64)],
									binaryen.none
								)
							);
							owns.push([home.offset, read.type]);
							continue;
						}
						if (read.mode === "borrow" || read.mode === "borrowMut") {
							borrowError(
								"E0521",
								`borrowed data escapes outside of function: \`${read.name}\` is only lent for the call`,
								node
							);
						} else if (!read.owned || boxedOf(type) !== null) {
							throw new Refusal(
								`a closure stored past its function captures \`${read.name}\`, a value of several types, which is not supported yet`,
								site.start(node)
							);
						} else if (isMoved) {
							takeOwner(read, node);
							current.events.push({
								kind: "move",
								index: read.index,
								name: read.name,
								start: site.start(node)
							});
							taken.push(
								module.local.set(read.index, module.i32.const(0)),
								frameStore(read)
							);
							owns.push([home.offset, type]);
						} else {
							borrowError(
								"E0373",
								`closure may outlive the current function, but it borrows \`${read.name}\`, which is owned by the current function: cast it to \`Move<F>\``,
								node
							);
						}
					}
					return { taken, texts, owns };
				};

				/**
				 * A function passed as a value: a closure, a callback written in
				 * place, a top-level function or a function-typed parameter.
				 * @param {number} node what is passed
				 * @param {string=} wanted the function type it goes where, perhaps `| undefined`
				 * @param {boolean=} moved whether it outlives its function, stored in a field or module state
				 * @param {boolean=} repeated whether the parameter it goes to is no `FnOnce<F>`, so may call it again
				 * @returns {ExpressionRef} the function value
				 */
				const lowerFunctionValue = (
					node,
					wanted,
					moved = false,
					repeated = false
				) => {
					/** @type {LiftedClosure | null} */
					let lifted = null;
					if (
						site.type(node) === NodeType.ArrowFunctionExpression ||
						site.type(node) === NodeType.FunctionExpression
					) {
						lifted = lowerClosure(0, node);
					} else if (site.type(node) === NodeType.Identifier) {
						const written = site.name(node);
						const valueName =
							(!lookupLocal(written) && facts.aliases.get(written)) || written;
						if (onceUses.names.has(written)) {
							consumeStatic(node);
							if (repeated && movedStatics.has(site.start(node))) {
								runsOnce(node);
							}
						}
						const binding = lookupLocal(valueName)
							? lookup(valueName, node)
							: null;
						if (binding !== null) {
							consumeOnce(binding, node);
							if (repeated && binding.once !== undefined) runsOnce(node);
						}
						if (binding !== null && binding.closure !== undefined) {
							lifted = binding.closure;
						} else if (binding !== null && functionOf(binding.type) !== null) {
							if (binding.names !== undefined) lendsOnly(binding.names, node);
							return module.local.get(binding.index, binaryen.i64);
						} else if (
							binding === null &&
							(functions.has(valueName) ||
								(runtimeImports.has(valueName) &&
									facts.signatures.has(valueName)))
						) {
							// Another file's function, `require`d by name, is called by its name there.
							const imported = functions.has(valueName)
								? undefined
								: runtimeImports.get(valueName);
							const passed = /** @type {Signature} */ (
								facts.signatures.get(valueName)
							);
							if (passed.parameters.includes(null) || passed.returns === null) {
								throw new Refusal(
									`\`${valueName}\` is left out: it needs a type for each parameter and for what it returns`,
									site.start(node)
								);
							}
							lendsOnly(passed, node);
							return packFunction(
								tableIndexOf(
									trampolineOf(
										valueName,
										passed,
										wanted === undefined ? null : functionOf(unwrapped(wanted)),
										imported
									)
								),
								module.i32.const(0)
							);
						}
					}
					// A method as a value, `this.readWord`: called with its instance first.
					const receiver =
						lifted === null &&
						site.type(node) === NodeType.MemberExpression &&
						!site.flag(Flag.computed, node)
							? unwrapped(typeAt(site.field(0, Field.object, node)))
							: null;
					const method =
						receiver === null || !layouts.has(receiver)
							? null
							: methodOf(
									receiver,
									site.name(site.field(0, Field.property, node))
								);
					if (receiver !== null && method !== null) {
						const passed = {
							.../** @type {Signature} */ (programMethods.get(method)),
							thisType: receiver
						};
						if (passed.parameters.includes(null) || passed.returns === null) {
							throw new Refusal(
								`\`${method}\` is left out: it needs a type for each parameter and for what it returns`,
								site.start(node)
							);
						}
						lendsOnly(passed, node);
						if (staticReturners.has(method)) {
							throw new Refusal(
								`a function value owns what it returns: \`${method}\` lends that back, so call it by its name`,
								site.start(node)
							);
						}
						const taken =
							wanted === undefined ? null : functionOf(unwrapped(wanted));
						return packFunction(
							tableIndexOf(
								trampolineOf(
									`${receiver}.${site.name(site.field(0, Field.property, node))}`,
									passed,
									taken,
									methodTarget(
										receiver,
										site.name(site.field(0, Field.property, node)),
										site.start(node)
									),
									taken !== null &&
										taken.parameters.length > 0 &&
										extendsClass(receiver, taken.parameters[0])
										? taken.parameters[0]
										: receiver
								)
							),
							module.i32.const(0)
						);
					}
					// One a field holds, a call gives or a choice picks.
					if (
						lifted === null &&
						wanted !== undefined &&
						(site.type(node) === NodeType.MemberExpression ||
							site.type(node) === NodeType.CallExpression ||
							site.type(node) === NodeType.ConditionalExpression ||
							site.type(node) === NodeType.LogicalExpression) &&
						isFunctionType(typeAt(node))
					) {
						return valueAs(node, wanted);
					}
					if (lifted === null) {
						throw new Refusal(
							"a function value is a closure, a callback written in place or a function's name yet",
							site.start(node)
						);
					}
					lendsOnly(lifted.signature, node);
					if (lifted.lends.size > 0) {
						throw new Refusal(
							`this closure returns what borrows \`${[...lifted.lends.keys()].join("`, `")}\`, which it captures: call it by its name, or give it that as a \`Borrowed<T, "a">\` parameter`,
							site.start(node)
						);
					}
					if (repeated && lifted.consumes.size > 0) runsOnce(node);
					useReads(lifted, node);
					if (!moved) {
						return packFunction(
							tableIndexOf(valueTarget(lifted, wanted)),
							framePointer(lifted.level)
						);
					}
					// Stored past its function, as Rust's `move` closure: its own copy of the
					// frame, what it captured copied in, freed when its last holder lets go.
					if (lifted.level !== level) {
						throw new Refusal(
							"a closure stored past its function captures only its function's own names yet",
							site.start(node)
						);
					}
					const usesThis = readsThis(lifted);
					if (usesThis) checkKeptThis(node);
					if (lifted.reads.size === 0 && !usesThis) {
						return packFunction(
							tableIndexOf(valueTarget(lifted, wanted)),
							module.i32.const(0)
						);
					}
					// Where the program reaches this, it is built once more, counting them.
					const kind = /** @type {string} */ (unwrapped(wanted || null));
					if (!counts(kind)) {
						uncounted.push({ owner: lowering.owner, type: kind });
						return module.call(KEEPS, [], binaryen.i64);
					}
					const { taken, texts, owns } = keepCaptured(lifted, node);
					usesHeap = true;
					const block = addLocal(binaryen.i32);
					const allocated = module.i32.const(0);
					const copied = module.i32.const(0);
					frameSizes.push([allocated, KEPT_FRAME], [copied, 0]);
					// What has a slot is kept in locals until a call: stored before the copy.
					/** @type {ExpressionRef[]} */
					const stored = [];
					for (const scope of scopes) {
						for (const binding of scope.values()) {
							if (tree.homes.has(binding)) stored.push(frameStore(binding));
						}
					}
					const index = keptIndexOf(lifted, kind, owns);
					return heldFunction(
						module.block(
							null,
							[
								...stored,
								...texts,
								module.local.set(
									block,
									module.call(
										`${HEAP_PREFIX}allocate`,
										[allocated],
										binaryen.i32
									)
								),
								module.if(
									module.i32.eqz(module.local.get(block, binaryen.i32)),
									module.unreachable()
								),
								module.i32.store(
									0,
									4,
									module.local.get(block, binaryen.i32),
									module.i32.const(1)
								),
								module.memory.copy(
									module.i32.add(
										module.local.get(block, binaryen.i32),
										module.i32.const(KEPT_FRAME)
									),
									framePointer(lifted.level),
									copied
								),
								...taken,
								packFunction(
									index,
									module.i32.add(
										module.local.get(block, binaryen.i32),
										module.i32.const(KEPT_FRAME)
									)
								)
							],
							binaryen.i64
						),
						/** @type {string} */ (wanted),
						true
					);
				};

				/**
				 * @param {LiftedClosure} lifted a closure kept past its function
				 * @param {string} kind the function type it is kept as
				 * @param {[number, string][]} owns each slot of what its frame owns, with its type
				 * @returns {number} its place in the table, one of its own that tells its frame is counted
				 */
				const keptIndexOf = (lifted, kind, owns) => {
					const target = valueTarget(lifted, kind);
					const known = valueFunctions.indexOf(`${target}~kept`);
					if (known !== -1) return known;
					const drop = `ironclad.closure.drop:${target}`;
					separately(() => {
						module.addFunction(
							drop,
							binaryen.i32,
							binaryen.none,
							[],
							module.block(
								null,
								owns.map(([offset, type]) => {
									const slot = module.local.get(0, binaryen.i32);
									return releaseValue(
										type,
										isCounted(type)
											? module.i64.load(offset, 8, slot)
											: module.i32.load(offset, 4, slot)
									);
								})
							)
						);
					})();
					const index = valueFunctions.length;
					addKeptTarget(target, lifted, kind, index);
					valueFunctions.push(`${target}~kept`);
					keptClosures.push({ index, drop });
					return index;
				};

				/**
				 * Adds the function a kept closure's value calls, holding the frame while
				 * the closure runs, as what it does may let go of it.
				 * @param {string} target the function a kept closure's value calls
				 * @param {LiftedClosure} lifted the closure
				 * @param {string} kind the function type it is kept as
				 * @param {number} index its place in the table
				 */
				const addKeptTarget = (target, lifted, kind, index) => {
					const { parameters: taken } =
						/** @type {{ parameters: string[] }} */ (functionOf(kind));
					const types = [
						binaryen.i32,
						...taken.map((type) => wasmType(type, binaryen))
					];
					const result = wasmType(
						/** @type {string} */ (lifted.signature.returns),
						binaryen
					);
					const count = () =>
						module.i32.sub(
							module.local.get(0, binaryen.i32),
							module.i32.const(KEPT_FRAME)
						);
					const given = types.length;
					const error = given + 1;
					const release = () =>
						module.call(
							FUNCTION_RELEASE,
							[packFunction(index, module.local.get(0, binaryen.i32))],
							binaryen.none
						);
					separately(() => {
						const called = module.call(
							target,
							types.map((type, i) => module.local.get(i, type)),
							result
						);
						const run =
							result === binaryen.none
								? called
								: module.local.set(given, called);
						if (programThrows) usesErrors = true;
						module.addFunction(
							`${target}~kept`,
							binaryen.createType(types),
							result,
							[result === binaryen.none ? binaryen.i32 : result, binaryen.i32],
							module.block(
								null,
								[
									module.i32.store(
										0,
										4,
										count(),
										module.i32.add(
											module.i32.load(0, 4, count()),
											module.i32.const(1)
										)
									),
									programThrows
										? module.try(
												"#body",
												run,
												[ERROR_TAG],
												[
													module.block(null, [
														module.local.set(error, module.i32.pop()),
														release(),
														module.throw(ERROR_TAG, [
															module.local.get(error, binaryen.i32)
														])
													])
												]
											)
										: run,
									release(),
									...(result === binaryen.none
										? []
										: [module.local.get(given, result)])
								],
								result
							)
						);
					})();
				};

				/**
				 * Whether a `const` holding a function a field gives is only tested, then
				 * called before anything runs that may let go of the field's.
				 * @param {string} name the `const`
				 * @param {number} declared where its declaration ends
				 * @returns {boolean} whether it need not hold the function
				 */
				const isBrieflyRead = (name, declared) => {
					/** @type {number[]} */
					const runs = [];
					let called = 0;
					let kept = false;
					/**
					 * @param {number} node a node
					 * @param {number} parent what holds it
					 * @param {boolean} looped whether a loop past the declaration holds it
					 */
					const visit = (node, parent, looped) => {
						if (site.end(node) <= declared) return;
						const type = site.type(node);
						const isLater = site.start(node) >= declared;
						if (type === NodeType.Identifier && site.name(node) === name) {
							const isTest =
								site.type(parent) === NodeType.IfStatement ||
								site.type(parent) === NodeType.BinaryExpression;
							const isCallee =
								site.type(parent) === NodeType.CallExpression &&
								site.field(0, Field.callee, parent) === node;
							if (isCallee && called === 0 && !looped) called = parent;
							else if (!isTest) kept = true;
							return;
						}
						if (
							isLater &&
							(type === NodeType.NewExpression ||
								type === NodeType.AssignmentExpression ||
								type === NodeType.UpdateExpression ||
								(type === NodeType.CallExpression && node !== called) ||
								(type === NodeType.MemberExpression &&
									accessorOf(node, "get") !== null))
						) {
							runs.push(node);
						}
						const loops =
							looped ||
							(isLater &&
								(type === NodeType.ForStatement ||
									type === NodeType.ForOfStatement ||
									type === NodeType.WhileStatement ||
									type === NodeType.DoWhileStatement));
						const closed =
							type === NodeType.ArrowFunctionExpression ||
							type === NodeType.FunctionExpression ||
							type === NodeType.FunctionDeclaration;
						for (const child of site.children(node)) {
							visit(child, node, loops || (isLater && closed));
						}
					};
					visit(site.field(0, Field.body, fn), fn, false);
					// What runs after the call no longer matters: nothing reads it then.
					return (
						!kept &&
						runs.every(
							(node) =>
								node === called ||
								(called !== 0 && site.start(node) >= site.end(called))
						)
					);
				};

				/**
				 * @param {LiftedClosure} lifted a closure
				 * @returns {boolean} whether it reads the `this` of the method around it, itself or through a closure in it
				 */
				const readsThis = (lifted) => {
					if (thisType === null) return false;
					/**
					 * @param {number} node a node
					 * @returns {boolean} whether `this` is read in it, outside a function with one of its own
					 */
					const reads = (node) => {
						for (const child of site.children(node)) {
							const type = site.type(child);
							if (
								type === NodeType.ThisExpression ||
								type === NodeType.Super ||
								(type !== NodeType.FunctionExpression &&
									type !== NodeType.FunctionDeclaration &&
									reads(child))
							) {
								return true;
							}
						}
						return false;
					};
					// One naming another closure runs it with the same `this`.
					return reads(lifted.node) || lifted.closures.some(readsThis);
				};

				/**
				 * A kept closure reading `this` borrows the instance: only a field of that
				 * instance may hold it, read by calls alone, so it never outlives it.
				 * @param {number} node the closure stored
				 */
				const checkKeptThis = (node) => {
					if (
						level === 0 &&
						keptBy !== 0 &&
						site.type(keptBy) === NodeType.MemberExpression &&
						!site.flag(Flag.computed, keptBy) &&
						site.type(site.field(0, Field.object, keptBy)) ===
							NodeType.ThisExpression &&
						selfFields.has(
							`${thisType}.${site.name(site.field(0, Field.property, keptBy))}`
						)
					) {
						return;
					}
					borrowError(
						"E0521",
						"borrowed data escapes outside of method: `this` is only lent for the call",
						node
					);
				};

				/**
				 * @param {ExpressionRef} frame a closure's frame, its definer's
				 * @param {number} depth its definer's depth
				 * @returns {ExpressionRef} the `this` of the method around it, kept in the top-level frame
				 */
				const thisFrom = (frame, depth) => {
					let pointer = frame;
					for (let i = 0; i < depth; i++) {
						pointer = module.i32.load(0, 4, pointer);
					}
					return module.i32.load(tree.reserveThis(), 4, pointer);
				};

				/**
				 * @param {LiftedClosure} lifted a closure
				 * @param {number} frame the local holding its frame
				 * @param {ExpressionRef[]} values its arguments
				 * @returns {ExpressionRef} the call, given a method's `this` from the frame
				 */
				const callFromFrame = (lifted, frame, values) =>
					module.call(
						prefix + lifted.name,
						[
							...(thisType === null
								? []
								: [
										thisFrom(
											module.local.get(frame, binaryen.i32),
											lifted.level
										)
									]),
							module.local.get(frame, binaryen.i32),
							...values
						],
						wasmType(/** @type {string} */ (lifted.signature.returns), binaryen)
					);

				/**
				 * @param {LiftedClosure} lifted a closure
				 * @param {string=} wanted the function type it goes where, perhaps `| undefined`
				 * @returns {string} the function a value of it calls: itself, or one that
				 * reads a method's `this` from the frame first, or drops what it takes no part of
				 */
				const valueTarget = (lifted, wanted) => {
					const called =
						wanted === undefined ? null : functionOf(unwrapped(wanted));
					const ignored =
						called === null
							? []
							: called.parameters.slice(lifted.signature.parameters.length);
					if (thisType === null && ignored.length === 0) {
						return prefix + lifted.name;
					}
					const target = `${prefix}${lifted.name}~value${
						ignored.length === 0 ? "" : `+${ignored.length}`
					}`;
					if (trampolines.has(target)) return target;
					trampolines.add(target);
					const types = lifted.signature.parameters.map((type) =>
						wasmType(/** @type {string} */ (type), binaryen)
					);
					separately(() =>
						module.addFunction(
							target,
							binaryen.createType([
								binaryen.i32,
								...types,
								...ignored.map((type) => wasmType(type, binaryen))
							]),
							wasmType(
								/** @type {string} */ (lifted.signature.returns),
								binaryen
							),
							[],
							callFromFrame(
								lifted,
								0,
								types.map((type, i) => module.local.get(i + 1, type))
							)
						)
					)();
					return target;
				};

				/**
				 * `text.replace(regexp, (match, ...groups) => …)`: the callback lifted,
				 * or a closure or top-level function named, reached through a function
				 * `regexps.js` calls with the text and the match's slots.
				 * @param {number} fn the callback
				 * @param {string} source the regular expression's pattern
				 * @returns {ExpressionRef} the function value `regexpReplaceWith` takes
				 */
				const replacerOf = (fn, source) => {
					/** @type {LiftedClosure | null} */
					let lifted = null;
					let functionName = "";
					if (site.type(fn) === NodeType.Identifier) {
						const binding = lookupLocal(site.name(fn))
							? lookup(site.name(fn), fn)
							: null;
						if (binding === null) functionName = site.name(fn);
						else if (binding.closure !== undefined) lifted = binding.closure;
					} else {
						lifted = lowerClosure(0, fn);
					}
					if (lifted === null && functionName === "") {
						throw new Refusal(
							"a function replacing is written in place, a closure or a function's name yet, not a function value",
							site.start(fn)
						);
					}
					const signature =
						lifted === null
							? /** @type {Signature} */ (facts.signatures.get(functionName))
							: lifted.signature;
					const count = signature.parameters.length;
					if (count > 1 + groupCount(source)) {
						throw new Refusal(
							"a function replacing reads the match and its groups only, not the offset or text yet",
							site.start(fn)
						);
					}
					if (lifted !== null) {
						refuseConsuming(lifted, fn);
						useReads(lifted, fn);
					}
					const adapter = `${prefix}${lifted === null ? functionName : lifted.name}~replace`;
					const frame =
						lifted === null ? module.i32.const(0) : framePointer(lifted.level);
					if (trampolines.has(adapter)) {
						return packFunction(tableIndexOf(adapter), frame);
					}
					trampolines.add(adapter);
					const text = () => module.local.get(1, binaryen.i32);
					const slot = (/** @type {number} */ index) =>
						module.i32.load(
							4 + index * 4,
							4,
							module.local.get(2, binaryen.i32)
						);
					/** @type {ExpressionRef[]} */
					const code = [];
					/** @type {ExpressionRef[]} */
					const parts = [];
					for (let i = 0; i < count; i++) {
						const local = 3 + i;
						const slice = stringCall("stringSlice", [
							text(),
							slot(i * 2),
							slot(i * 2 + 1)
						]);
						// A group taking no part gives `undefined` where one may be, else stops the program.
						code.push(
							module.local.set(
								local,
								module.if(
									module.i32.lt_s(slot(i * 2), module.i32.const(0)),
									signature.parameters[i] === "string | undefined"
										? module.i32.const(0)
										: module.unreachable(),
									slice
								)
							)
						);
						parts.push(module.local.get(local, binaryen.i32));
					}
					const result = 3 + count;
					code.push(
						module.local.set(
							result,
							lifted === null
								? module.call(prefix + functionName, parts, binaryen.i32)
								: callFromFrame(lifted, 0, parts)
						),
						...parts.map((_part, i) =>
							stringCall("stringRelease", [
								module.local.get(3 + i, binaryen.i32)
							])
						),
						module.local.get(result, binaryen.i32)
					);
					module.addFunction(
						adapter,
						binaryen.createType([binaryen.i32, binaryen.i32, binaryen.i32]),
						binaryen.i32,
						Array.from({ length: count + 1 }, () => binaryen.i32),
						module.block(null, code, binaryen.i32)
					);
					return packFunction(tableIndexOf(adapter), frame);
				};

				/**
				 * A host's member that is a function or an array: its array lent, else its
				 * function through a trampoline taking `wanted`, else `undefined`.
				 * @param {number} handle a local holding the host's object
				 * @param {string} host its type
				 * @param {string} property the member
				 * @param {string[]} wanted the parameters a call passes
				 * @returns {ExpressionRef} the 64-bit value
				 */
				const hostEither = (handle, host, property, wanted) => {
					const read = () => module.local.get(handle, binaryen.i32);
					const pointer = addLocal(binaryen.i32);
					return module.block(
						null,
						[
							module.local.set(
								pointer,
								module.call(
									hostImport("get", host, property).name,
									[read()],
									binaryen.i32
								)
							),
							module.if(
								module.local.get(pointer, binaryen.i32),
								module.i64.or(
									module.i64.const(ARRAY_VARIANT),
									module.i64.extend_u(module.local.get(pointer, binaryen.i32))
								),
								module.if(
									module.call(
										hostImport("has", host, property).name,
										[read()],
										binaryen.i32
									),
									module.i64.or(
										module.i64.shl(
											module.i64.extend_u(
												module.i32.const(
													tableIndexOf(hostTrampoline(host, property, wanted))
												)
											),
											module.i64.const(BigInt(32))
										),
										module.i64.extend_u(read())
									),
									module.i64.const(ABSENT_FUNCTION)
								)
							)
						],
						binaryen.i64
					);
				};

				/**
				 * A host's function kept as a value, `options.parseError`: the table
				 * index of a function calling the host's, with the host object's handle
				 * as its frame, as Rust's `Box<dyn Fn>` holds what it calls; absent when
				 * the host leaves it out.
				 * @param {number} node an expression
				 * @param {string} type the function type wanted, perhaps `| undefined`
				 * @returns {ExpressionRef | null} the value, `null` when it is no host's function
				 */
				const hostFunctionValue = (node, type) => {
					const target = unwrapped(type) || type;
					const called = functionOf(target);
					if (
						called === null ||
						site.type(node) !== NodeType.MemberExpression ||
						site.flag(Flag.computed, node)
					) {
						return null;
					}
					const object = site.field(0, Field.object, node);
					const holder = facts.types.get(rangeKey(site, object));
					const property = site.name(site.field(0, Field.property, node));
					const member = (facts.hosts.get(String(holder)) || new Map()).get(
						property
					);
					if (member === undefined || member.parameters === null) return null;
					if (member.parameters.includes(null) || member.returns === null) {
						throw new Refusal(
							`the host's \`${property}\` needs a type for each parameter and for what it returns`,
							site.start(node)
						);
					}
					// A function or an array is read as one where one goes, its array lent first.
					const either =
						member.type === null
							? null
							: arrayOrFunctionOf(unwrapped(member.type) || member.type);
					if ((either === null) !== (arrayOrFunctionOf(target) === null)) {
						return null;
					}
					const host = /** @type {string} */ (holder);
					const handle = addLocal(binaryen.i32);
					const read = () => module.local.get(handle, binaryen.i32);
					// The host's function, through a trampoline taking what a call here passes.
					const function_ = module.if(
						module.call(
							hostImport("has", host, property).name,
							[read()],
							binaryen.i32
						),
						module.i64.or(
							module.i64.shl(
								module.i64.extend_u(
									module.i32.const(
										tableIndexOf(
											hostTrampoline(host, property, called.parameters)
										)
									)
								),
								module.i64.const(BigInt(32))
							),
							module.i64.extend_u(read())
						),
						module.i64.const(ABSENT_FUNCTION)
					);
					if (either === null) {
						return module.block(
							null,
							[module.local.set(handle, valueAs(object, host)), function_],
							binaryen.i64
						);
					}
					const pointer = addLocal(binaryen.i32);
					return module.block(
						null,
						[
							module.local.set(handle, valueAs(object, host)),
							module.local.set(
								pointer,
								module.call(
									hostImport("get", host, property).name,
									[read()],
									binaryen.i32
								)
							),
							module.if(
								module.local.get(pointer, binaryen.i32),
								module.i64.or(
									module.i64.const(ARRAY_VARIANT),
									module.i64.extend_u(module.local.get(pointer, binaryen.i32))
								),
								function_
							)
						],
						binaryen.i64
					);
				};

				/**
				 * @param {string} host a host's object type
				 * @param {string} property one of its functions
				 * @param {string[]=} wanted the parameters a call passes, when fewer than it takes
				 * @returns {string} a function of the module calling it, given the object's handle as its frame
				 */
				const hostTrampoline = (host, property, wanted) => {
					const { name: imported, member } = hostImport("call", host, property);
					const all = /** @type {string[]} */ (member.parameters);
					// Called with fewer, those past them are absent, as JavaScript leaves them.
					const parameters =
						wanted === undefined || wanted.length >= all.length
							? all
							: all.slice(0, wanted.length);
					const name = `ironclad.host.fn:${host}.${property}${
						parameters === all ? "" : `/${parameters.length}`
					}`;
					if (hostTrampolines.has(name)) return name;
					hostTrampolines.add(name);
					const returns = /** @type {string} */ (member.returns);
					separately(() =>
						module.addFunction(
							name,
							binaryen.createType([
								binaryen.i32,
								...parameters.map((type) => wasmType(type, binaryen))
							]),
							wasmType(returns, binaryen),
							[],
							hostCall(imported, member, [
								module.local.get(0, binaryen.i32),
								module.i32.const(parameters.length),
								...all.map((type, i) =>
									i < parameters.length
										? module.local.get(i + 1, wasmType(type, binaryen))
										: absentArgument(type)
								)
							])
						)
					)();
					return name;
				};

				/**
				 * Calls a function value: through the table, given its frame.
				 * @param {Binding} named its binding
				 * @param {number[]} args its arguments
				 * @param {number} node the call
				 * @returns {Lowered} the call
				 */
				const lowerValueCall = (named, args, node) =>
					callValue(
						named.name,
						named.type,
						() => module.local.get(named.index, binaryen.i64),
						args,
						node
					);

				/**
				 * @param {string} name what is called, for messages
				 * @param {string} type its function type
				 * @param {() => ExpressionRef} value reads the value, as often as needed
				 * @param {number[]} args its arguments
				 * @param {number} node the call
				 * @returns {Lowered} the call through the table
				 */
				const callValue = (name, type, value, args, node) => {
					const { parameters: types, returns: returnType } =
						/** @type {{ parameters: string[], returns: string }} */ (
							functionOf(type)
						);
					// Trailing parameters that may be `undefined` may be left out, `loc?: T`.
					let required = types.length;
					while (required > 0 && types[required - 1].endsWith(" | undefined")) {
						required--;
					}
					/** @type {Signature} */
					const calledSignature = {
						parameters: types,
						returns: returnType,
						modes: types.map(() => /** @type {ParameterMode} */ ("borrow")),
						mutatesThis: false,
						drops: false,
						required
					};
					if (!passes(args.length, calledSignature)) {
						throw arityError(name, calledSignature, node);
					}
					callsTable = true;
					const open = openStates.length;
					const values = argumentsOf(args, calledSignature, []);
					// What dynamic code is given it keeps from being freed as it runs.
					for (const loan of openStates.slice(open)) {
						loan.isHanded = args.some(
							(arg, i) =>
								loan.at >= site.start(arg) &&
								loan.at < site.end(arg) &&
								exposedClasses.has(
									unwrapped(calledSignature.parameters[i]) ||
										String(calledSignature.parameters[i])
								)
						);
					}
					const called = binaryen.createType([
						binaryen.i32,
						...types.map((type) => wasmType(type, binaryen))
					]);
					const through = `${TABLE} ${called} ${wasmType(returnType, binaryen)}`;
					events.push(through);
					placeEvent();
					if (mayBorrow(returnType)) openState(null, through, site.start(node));
					return spilledCall(
						values,
						types,
						(values) =>
							module.call_indirect(
								TABLE,
								module.i32.wrap(
									module.i64.shr_u(value(), module.i64.const(BigInt(32)))
								),
								[module.i32.wrap(value()), ...values],
								binaryen.createType([
									binaryen.i32,
									...types.map((type) => wasmType(type, binaryen))
								]),
								wasmType(returnType, binaryen)
							),
						returnType
					);
				};

				/**
				 * An array's method taking a callback written in place: the callback
				 * lifted as a closure, called by a loop over the items.
				 * @param {number} node the call
				 * @param {number} object the array
				 * @param {string} type its type
				 * @param {string} listed its item type
				 * @param {string} property the method
				 * @param {number} fn the callback
				 * @returns {Lowered} the call
				 */
				const lowerArrayCallback = (
					node,
					object,
					type,
					listed,
					property,
					fn
				) => {
					usesLists = true;
					const sorting = property === "sort";
					if (property === "filter" && isOwned(listed)) {
						throw new Refusal(
							"`filter` over arrays or instances would own each kept one twice",
							site.start(node)
						);
					}
					const items = addLocal(binaryen.i32);
					const index = addLocal(binaryen.i32);
					const get = (/** @type {number} */ local) =>
						module.local.get(local, binaryen.i32);
					/** @type {ExpressionRef[]} */
					const code = [
						module.local.set(
							items,
							lendValue(object, type, sorting ? "borrowMut" : "borrow", [])
						)
					];
					// A function of the file named, `some(isEmpty)`, is called directly.
					const named =
						site.type(fn) === NodeType.Identifier
							? /** @type {Signature} */ (facts.signatures.get(site.name(fn)))
							: null;
					const lifted = named === null ? lowerClosure(0, fn) : null;
					if (lifted !== null) refuseConsuming(lifted, fn);
					const { parameters } =
						named === null
							? /** @type {LiftedClosure} */ (lifted).signature
							: named;
					const returnType = /** @type {string} */ (
						named === null
							? /** @type {LiftedClosure} */ (lifted).signature.returns
							: named.returns
					);
					const slot = (/** @type {ExpressionRef} */ at) =>
						module.call(
							`${ARRAYS_PREFIX}arraySlot`,
							[get(items), at, module.i32.const(slotOf(listed))],
							binaryen.i32
						);
					const length = () =>
						module.call(
							`${ARRAYS_PREFIX}arrayLength`,
							[get(items)],
							binaryen.i32
						);
					/**
					 * @param {ExpressionRef[]} given what the callback may take, in order
					 * @returns {ExpressionRef} the call, given what it declares
					 */
					const call = (given) =>
						named === null
							? callClosure(
									/** @type {LiftedClosure} */ (lifted),
									given.slice(0, parameters.length),
									node
								).expression
							: module.call(
									prefix + site.name(fn),
									given.slice(0, parameters.length),
									wasmType(returnType, binaryen)
								);
					/**
					 * @param {ExpressionRef} value what a comparator returned
					 * @returns {ExpressionRef} whether it is above zero
					 */
					const above = (value) =>
						lowerBinary(
							">",
							{ type: returnType, literal: false, emit: () => value },
							{
								type: returnType,
								literal: true,
								emit: (/** @type {string} */ as) => constant(as, 0)
							},
							node
						).expression;
					const label = `#each${site.start(node)}`;
					const done = `${label}.done`;
					/**
					 * @param {number} counter the local counting up
					 * @param {ExpressionRef} from where it starts
					 * @param {ExpressionRef[]} body each turn, which may leave by `done`
					 * @returns {ExpressionRef} the loop
					 */
					const each = (counter, from, body) =>
						module.block(done, [
							module.local.set(counter, from),
							module.loop(
								label,
								module.block(null, [
									module.br(done, module.i32.ge_s(get(counter), length())),
									...body,
									module.local.set(
										counter,
										module.i32.add(get(counter), module.i32.const(1))
									),
									module.br(label)
								])
							)
						]);
					const item = () => loadAt(listed, slot(get(index)));
					if (sorting) {
						// Insertion sort: stable, as `Array.prototype.sort` is.
						const wasm = wasmType(listed, binaryen);
						const held = addLocal(wasm);
						const back = addLocal(binaryen.i32);
						const shift = `${label}.shift`;
						const shifted = `${shift}.done`;
						const before = () =>
							loadAt(
								listed,
								slot(module.i32.sub(get(back), module.i32.const(1)))
							);
						code.push(
							each(index, module.i32.const(1), [
								module.local.set(held, item()),
								module.local.set(back, get(index)),
								module.block(shifted, [
									module.loop(
										shift,
										module.block(null, [
											module.br(shifted, module.i32.eqz(get(back))),
											module.br(
												shifted,
												module.i32.eqz(
													above(call([before(), module.local.get(held, wasm)]))
												)
											),
											storeAt(listed, slot(get(back)), before()),
											module.local.set(
												back,
												module.i32.sub(get(back), module.i32.const(1))
											),
											module.br(shift)
										])
									)
								]),
								storeAt(listed, slot(get(back)), module.local.get(held, wasm))
							])
						);
						return { expression: module.block(null, code), type: "void" };
					}
					const given = [item(), get(index)];
					if (property === "forEach") {
						const result = call(given);
						code.push(
							each(index, module.i32.const(0), [
								returnType === "void" ? result : module.drop(result)
							])
						);
						return { expression: module.block(null, code), type: "void" };
					}
					if (property === "map" || property === "filter") {
						const element = property === "map" ? returnType : listed;
						const made = addLocal(binaryen.i32);
						code.push(
							module.local.set(
								made,
								module.call(
									`${ARRAYS_PREFIX}arrayNew`,
									[module.i32.const(slotOf(element))],
									binaryen.i32
								)
							)
						);
						const wasm = wasmType(element, binaryen);
						const value = addLocal(wasm);
						const push = () =>
							storeAt(
								element,
								module.call(
									`${ARRAYS_PREFIX}arrayPush`,
									[get(made), module.i32.const(slotOf(element))],
									binaryen.i32
								),
								module.local.get(value, wasm)
							);
						code.push(
							each(
								index,
								module.i32.const(0),
								property === "map"
									? [module.local.set(value, call(given)), push()]
									: [
											module.if(
												call(given),
												module.block(null, [
													module.local.set(value, item()),
													// The kept string is held by both arrays.
													...(listed === "string"
														? [
																stringCall("stringRetain", [
																	module.local.get(value, wasm)
																])
															]
														: []),
													push()
												])
											)
										]
							),
							get(made)
						);
						return {
							expression: module.block(null, code, binaryen.i32),
							type: `Array<${element}>`
						};
					}
					// `find`: the first item the callback keeps, or `undefined`.
					if (property === "find") {
						if (isOwned(listed)) {
							throw new Refusal(
								"`find` over arrays or instances would lend one past the call: not supported yet",
								site.start(node)
							);
						}
						const type = optionalOf(listed);
						const wasm = wasmType(type, binaryen);
						const itemWasm = wasmType(listed, binaryen);
						const answer = addLocal(wasm);
						const item = addLocal(itemWasm);
						const test = call([module.local.get(item, itemWasm), get(index)]);
						code.push(
							module.local.set(answer, absentValue(type)),
							each(index, module.i32.const(0), [
								module.local.set(item, loadAt(listed, slot(get(index)))),
								module.if(
									test,
									module.block(null, [
										// A string found is kept by a reference of its own.
										...(listed === "string"
											? [
													stringCall("stringRetain", [
														module.local.get(item, binaryen.i32)
													])
												]
											: []),
										module.local.set(
											answer,
											boxValue(module.local.get(item, itemWasm), listed)
										),
										module.br(done)
									])
								)
							]),
							module.local.get(answer, wasm)
						);
						return {
							expression: module.block(null, code, wasm),
							type,
							fresh: listed === "string"
						};
					}
					// `some`, `every` and `findIndex` stop at the first answer.
					const answer = addLocal(binaryen.i32);
					const found =
						property === "findIndex"
							? get(index)
							: module.i32.const(property === "some" ? 1 : 0);
					const otherwise =
						property === "findIndex" ? -1 : property === "every" ? 1 : 0;
					const test = call(given);
					code.push(
						module.local.set(answer, module.i32.const(otherwise)),
						each(index, module.i32.const(0), [
							module.if(
								property === "every" ? module.i32.eqz(test) : test,
								module.block(null, [
									module.local.set(answer, found),
									module.br(done)
								])
							)
						]),
						get(answer)
					);
					return {
						expression: module.block(null, code, binaryen.i32),
						type: property === "findIndex" ? "i32" : "bool"
					};
				};

				// The locals errors use, made on first use: the error caught, the
				// region running, and the handler a caught error resumes at.
				let errorLocal = -1;
				let handlerLocal = -1;
				const resumeLocal = { index: -1 };
				/** @type {Block[]} */
				const handlers = [];
				/**
				 * @returns {number} the local holding the error caught
				 */
				const errorIndex = () => {
					if (errorLocal === -1) errorLocal = addLocal(binaryen.i32);
					return errorLocal;
				};
				/**
				 * @returns {number} the local holding the `try` region running, `0` for none
				 */
				const handlerIndex = () => {
					if (handlerLocal === -1) handlerLocal = addLocal(binaryen.i32);
					return handlerLocal;
				};

				/**
				 * @param {Binding} binding an owning local
				 * @returns {ExpressionRef[]} it released, its `[Symbol.dispose]()` run first when `using` declares it, then set to `0`, which a release skips
				 */
				const releaseBinding = (binding) => {
					if (isCounted(binding.type)) return releaseFunction(binding.index);
					if (isBoxed(binding.type)) {
						return [
							releaseBoxed(binding.index, binding.type),
							module.local.set(binding.index, module.f64.const(0))
						];
					}
					const value = () => module.local.get(binding.index, binaryen.i32);
					/** @type {ExpressionRef[]} */
					const dropped = [];
					if (binding.using === true) {
						const own = /** @type {string} */ (
							methodOf(binding.type, DROP_METHOD)
						);
						const { returns } = /** @type {Signature} */ (
							programMethods.get(own)
						);
						const call = module.call(
							methodTarget(binding.type, DROP_METHOD, binding.start),
							[value()],
							wasmType(/** @type {string} */ (returns), binaryen)
						);
						dropped.push(
							module.if(value(), returns === "void" ? call : module.drop(call))
						);
					}
					const released = releaseValue(binding.type, value());
					return [
						...dropped,
						// Nothing to let go of, as one moved out or never set is `0`: no call.
						isText(binding.type) ? released : module.if(value(), released),
						module.local.set(binding.index, module.i32.const(0))
					];
				};

				/**
				 * @param {Binding[]} owners owning locals
				 * @returns {ExpressionRef[]} each released, the last declared first, then set to `0`, which a release skips
				 */
				const releaseAll = (owners) =>
					[...owners].reverse().flatMap(releaseBinding);

				/**
				 * Starts a `try` region: its code runs with the handler local naming it.
				 * @returns {TryRegion} the region
				 */
				const enterTry = () => {
					const handler = newBlock();
					handlers.push(handler);
					/** @type {TryRegion} */
					const region = {
						id: handlers.length,
						handler,
						outer: tries.length === 0 ? 0 : tries[tries.length - 1].id,
						loops: loops.length,
						owned: [],
						entry: current,
						from: 0,
						blocks: 0
					};
					startProtection(region);
					current.code.push(
						module.local.set(handlerIndex(), module.i32.const(region.id))
					);
					tries.push(region);
					return region;
				};

				/**
				 * Notes that what is lowered from here on is in a `try` region.
				 * @param {TryRegion} region the region
				 */
				const startProtection = (region) => {
					region.entry = current;
					region.from = current.events.length;
					region.blocks = blocks.length;
				};

				/**
				 * Notes that what is lowered from here on is in a `try` region no more:
				 * of the block being filled what is there, all of any other it made.
				 * @param {TryRegion} region the region
				 */
				const endProtection = ({ entry, from, handler, blocks: first }) => {
					for (const block of new Set([entry, ...blocks.slice(first)])) {
						protectedSpans.set(block, [
							...(protectedSpans.get(block) || []),
							{
								handler,
								from: block === entry ? from : 0,
								to: block === current ? block.events.length : Infinity
							}
						]);
					}
				};

				/**
				 * Ends a `try` region on its way out without an error.
				 * @param {TryRegion} region the region
				 */
				const leaveTry = (region) => {
					tries.pop();
					endProtection(region);
					current.code.push(
						module.local.set(handlerIndex(), module.i32.const(region.outer))
					);
				};

				/**
				 * Starts lowering where an error caught in a region resumes: what the
				 * region owned is released, and what closures wrote is read back.
				 * @param {TryRegion} region the region
				 */
				const resumeAt = (region) => {
					current = region.handler;
					current.code.push(
						...releaseAll(region.owned),
						module.local.set(handlerIndex(), module.i32.const(region.outer))
					);
					for (const scope of scopes) {
						for (const binding of scope.values()) {
							const home = tree.homes.get(binding);
							if (home === undefined) continue;
							current.code.push(
								module.local.set(
									binding.index,
									frameLoad(wasmType(binding.type, binaryen), home)
								)
							);
						}
					}
				};

				/**
				 * `try`, `catch` and `finally`: an error thrown in the block resumes at
				 * the `catch`, which owns it; `finally` runs on every way out, an error's too.
				 * @param {number} node the statement
				 */
				const lowerTry = (node) => {
					const block = site.field(0, Field.block, node);
					const clause = site.field(0, Field.handler, node);
					const finalizer = site.field(0, Field.finalizer, node);
					/** @type {TryRegion | null} */
					let protectedRegion = null;
					// Where nothing throws, `finally` runs on the ways out a program takes.
					if (finalizer !== 0 && programThrows) protectedRegion = enterTry();
					if (finalizer !== 0) {
						finalizers.push({
							node: finalizer,
							loops: loops.length,
							depth: scopes.length,
							region: protectedRegion
						});
					}
					if (clause === 0) {
						lowerStatement(block);
					} else {
						const region = enterTry();
						lowerStatement(block);
						leaveTry(region);
						const join = newBlock();
						jump(join);
						resumeAt(region);
						scopes.push(new Map());
						const param = site.field(0, Field.param, clause);
						const caught = addLocal(binaryen.i32);
						current.code.push(
							module.local.set(
								caught,
								module.local.get(errorIndex(), binaryen.i32)
							)
						);
						declare(
							scopes[scopes.length - 1],
							param === 0 ? "" : site.name(param),
							{
								index: caught,
								type: "Error",
								global: null,
								owned: true,
								mode: "own",
								mutable: false,
								name: param === 0 ? "" : site.name(param),
								start: site.start(clause)
							}
						);
						current.events.push({
							kind: "init",
							index: caught,
							name: param === 0 ? "" : site.name(param),
							start: site.start(clause)
						});
						lowerStatement(site.field(0, Field.body, clause));
						endLocals();
						releaseDownTo(scopes.length - 1);
						scopes.pop();
						jump(join);
						current = join;
					}
					if (finalizer !== 0 && protectedRegion === null) {
						finalizers.pop();
						lowerStatement(finalizer);
					}
					if (protectedRegion === null) return;
					finalizers.pop();
					leaveTry(protectedRegion);
					lowerStatement(finalizer);
					// An error passing through runs `finally`, then goes on.
					const after = current;
					resumeAt(protectedRegion);
					const passing = addLocal(binaryen.i32);
					current.code.push(
						module.local.set(
							passing,
							module.local.get(errorIndex(), binaryen.i32)
						)
					);
					lowerStatement(finalizer);
					flushTemps();
					current.code.push(
						module.throw(ERROR_TAG, [module.local.get(passing, binaryen.i32)])
					);
					current.terminator = { kind: "unreachable" };
					current = after;
				};

				/**
				 * `value.kind !== undefined` of a union some classes of which have the
				 * field, always given: whether the instance is of one of those.
				 * @param {number} node what is compared with `undefined`
				 * @returns {ExpressionRef | null} it, `null` for any other
				 */
				const lowerHasField = (node) => {
					if (
						site.type(node) !== NodeType.MemberExpression ||
						site.flag(Flag.computed, node)
					) {
						return null;
					}
					const object = site.field(0, Field.object, node);
					// A cast to the class it asks about says nothing yet: the name's own type does.
					const type =
						site.type(object) === NodeType.Identifier &&
						lookupLocal(site.name(object))
							? lookup(site.name(object), object).type
							: typeAt(object);
					const union = UNION_CLASSES.get(unwrapped(type) || type);
					if (union === undefined) return null;
					const field = site.name(site.field(0, Field.property, node));
					const having = union.filter((member) => {
						const layout = layouts.get(member);
						return layout !== undefined && layout.fields.has(field);
					});
					if (
						having.length === 0 ||
						having.length === union.length ||
						// One extending a class without it may have it.
						union.some(
							(member) =>
								!having.includes(member) &&
								familyOf(member).some((extending) => {
									const layout = layouts.get(extending);
									return layout !== undefined && layout.fields.has(field);
								})
						) ||
						having.some((member) => {
							const { type: held } = /** @type {{ type: string | null }} */ (
								/** @type {{ fields: Map<string, { offset: number, type: string | null }> }} */ (
									layouts.get(member)
								).fields.get(field)
							);
							return held === null || optionalBase(held) !== null;
						})
					) {
						return null;
					}
					const instance = addLocal(binaryen.i32);
					const get = () => module.local.get(instance, binaryen.i32);
					const read =
						site.type(object) === NodeType.Identifier
							? readBinding(lookup(site.name(object), object), binaryen.i32)
							: valueAs(object, type);
					return module.block(
						null,
						[
							module.local.set(instance, read),
							// Reading a field of nothing throws on Node.js.
							module.if(module.i32.eqz(get()), module.unreachable()),
							having
								.map((member) => isOneOf(get, member))
								.reduce((either, next) => module.i32.or(either, next))
						],
						binaryen.i32
					);
				};

				/**
				 * `value instanceof Class`: its class id among the ids of the class's family;
				 * a class no other extends has no id, so its type tells.
				 * @param {number} left the instance
				 * @param {number} right the class
				 * @returns {Lowered} whether it is one
				 */
				const lowerInstanceOf = (left, right) => {
					const written = typeAt(left);
					const tested =
						site.type(right) === NodeType.Identifier ? site.name(right) : "";
					// `bool | C` holds an instance where it is no spare value, at 4 or past.
					const held = boolClassOf(written);
					if (held !== null && programClasses.has(tested)) {
						const value = addLocal(binaryen.i32);
						const narrowed = extendsClass(held, tested)
							? module.i32.ge_u(
									module.local.get(value, binaryen.i32),
									module.i32.const(4)
								)
							: module.i32.const(0);
						return {
							expression: module.block(
								null,
								[module.local.set(value, valueAs(left, written)), narrowed],
								binaryen.i32
							),
							type: "bool"
						};
					}
					// One that may be absent: `undefined` is an instance of nothing.
					const absentToo = optionalBase(written) !== null;
					const type = absentToo
						? /** @type {string} */ (unwrapped(written))
						: written;
					if (!programClasses.has(type) || !programClasses.has(tested)) {
						throw new Refusal(
							"`instanceof` tests an instance against a class of the program",
							site.start(right)
						);
					}
					const instance = addLocal(binaryen.i32);
					const read = valueAs(left, written);
					if (!classIds.has(tested)) {
						return {
							expression: module.block(
								null,
								[
									module.local.set(instance, read),
									absentToo && extendsClass(type, tested)
										? module.i32.ne(
												module.local.get(instance, binaryen.i32),
												module.i32.const(0)
											)
										: module.i32.const(extendsClass(type, tested) ? 1 : 0)
								],
								binaryen.i32
							),
							type: "bool"
						};
					}
					// A node of its own per test: Binaryen's passes rewrite nodes in place.
					const id = () =>
						module.i32.load(0, 4, module.local.get(instance, binaryen.i32));
					const matched = familyOf(tested)
						.map((member) =>
							module.i32.eq(
								id(),
								module.i32.const(/** @type {number} */ (classIds.get(member)))
							)
						)
						.reduce((either, next) => module.i32.or(either, next));
					return {
						expression: module.block(
							null,
							[
								module.local.set(instance, read),
								absentToo
									? module.if(
											module.local.get(instance, binaryen.i32),
											matched,
											module.i32.const(0)
										)
									: matched
							],
							binaryen.i32
						),
						type: "bool"
					};
				};

				/**
				 * `String(value)` or `value.toString()`: a string as it is, a boolean's
				 * name, a number's decimal text.
				 * @param {number} value what is written
				 * @param {number} node the call
				 * @returns {Lowered} the string
				 */
				const stringOf = (value, node) => {
					const type = /** @type {string} */ (unwrapped(typeAt(value)));
					if (type === "string") {
						return { expression: valueAs(value, "string"), type };
					}
					// A boxed value: its string with a reference of its own, a boolean's
					// name, `undefined`, or a number's text; a record stops the program.
					const boxed = boxedOf(type);
					if (boxed !== null) {
						usesNumerals = true;
						const held = addLocal(binaryen.f64);
						const get = () => module.local.get(held, binaryen.f64);
						const text = addLocal(binaryen.i32);
						const payload = () =>
							module.i32.wrap(module.i64.reinterpret(get()));
						const literal = (/** @type {string} */ word) =>
							module.i32.const(literalAddress(word));
						return {
							expression: module.block(
								null,
								[
									module.local.set(held, valueAs(value, typeAt(value))),
									module.if(
										boxedIs(get(), BOXED_STRING),
										module.block(null, [
											module.local.set(text, payload()),
											stringCall("stringRetain", [
												module.local.get(text, binaryen.i32)
											])
										]),
										module.local.set(
											text,
											module.if(
												boxedIs(get(), BOXED_BOOL),
												module.select(
													payload(),
													literal("true"),
													literal("false")
												),
												module.if(
													module.i64.eq(
														module.i64.reinterpret(get()),
														module.i64.const(ABSENT_FLOAT_BITS)
													),
													literal("undefined"),
													module.if(
														boxedIs(get(), BOXED_POINTER),
														module.unreachable(),
														module.call(
															`${NUMERALS_PREFIX}stringFromNumber`,
															[get()],
															binaryen.i32
														)
													)
												)
											)
										)
									),
									module.local.get(text, binaryen.i32)
								],
								binaryen.i32
							),
							type: "string",
							fresh: true
						};
					}
					if (type === "bool") {
						return {
							expression: module.select(
								valueAs(value, "bool"),
								module.i32.const(literalAddress("true")),
								module.i32.const(literalAddress("false"))
							),
							type: "string"
						};
					}
					usesNumerals = true;
					if (type === "f64" || type === "f32") {
						return {
							expression: module.call(
								`${NUMERALS_PREFIX}stringFromNumber`,
								[valueAs(value, "f64")],
								binaryen.i32
							),
							type: "string",
							fresh: true
						};
					}
					if (type === "u64") {
						throw new Refusal(
							"`String` of a `u64` is not supported yet",
							site.start(node)
						);
					}
					const integer = valueAs(value, type);
					return {
						expression: module.call(
							`${NUMERALS_PREFIX}stringFromInteger`,
							[
								type === "i64"
									? integer
									: UNSIGNED.has(type)
										? module.i64.extend_u(integer)
										: module.i64.extend_s(integer)
							],
							binaryen.i32
						),
						type: "string",
						fresh: true
					};
				};

				/**
				 * `isNaN`, `isFinite` and `Number`'s tests of a number.
				 * @param {string} test which
				 * @param {number} argument the number
				 * @returns {Lowered} the answer
				 */
				const numberTest = (test, argument) => {
					const value = addLocal(binaryen.f64);
					const get = () => module.local.get(value, binaryen.f64);
					// `x - x` is `0` for a finite `x`, `NaN` for an infinite one or `NaN`.
					const finite = () =>
						module.f64.eq(module.f64.sub(get(), get()), module.f64.const(0));
					const integral = () =>
						module.i32.and(
							finite(),
							module.f64.eq(module.f64.trunc(get()), get())
						);
					const answer =
						test === "isNaN"
							? module.f64.ne(get(), get())
							: test === "isFinite"
								? finite()
								: test === "isInteger"
									? integral()
									: module.i32.and(
											integral(),
											module.f64.le(
												module.f64.abs(get()),
												module.f64.const(9007199254740991)
											)
										);
					return {
						expression: module.block(
							null,
							[module.local.set(value, valueAs(argument, "f64")), answer],
							binaryen.i32
						),
						type: "bool"
					};
				};

				/**
				 * @param {number} node an expression naming a place, `a.b[c].d`
				 * @returns {boolean} whether what holds it outlives the call: `this`, a borrowed parameter or a static
				 */
				const isRooted = (node) => {
					let root = node;
					while (site.type(root) === NodeType.MemberExpression) {
						root = site.field(0, Field.object, root);
					}
					if (isLentHere(root)) return true;
					if (site.type(root) !== NodeType.Identifier) return false;
					if (!lookupLocal(site.name(root))) return true;
					const alias = aliasOf(root);
					return alias !== 0 && isRooted(alias);
				};

				/**
				 * @param {number} given what a function returns
				 * @returns {string[] | null} each place it may be stored, outliving the call, `null` when it may be elsewhere
				 */
				const lentPlacesOf = (given) => {
					const node = liveOf(given);
					if (isUndefined(node)) return [];
					if (site.type(node) === NodeType.Literal) {
						return typeof site.value(node) === "string" ? [] : null;
					}
					if (site.type(node) === NodeType.ConditionalExpression) {
						const first = lentPlacesOf(site.field(0, Field.consequent, node));
						const second = lentPlacesOf(site.field(0, Field.alternate, node));
						return first === null || second === null
							? null
							: [...first, ...second];
					}
					if (
						site.type(node) === NodeType.Identifier &&
						lookupLocal(site.name(node))
					) {
						const loan = lentBindings.get(lookup(site.name(node), node));
						if (loan === undefined || !loan.rooted) return null;
						passedLoans.push(loan);
						return loan.places;
					}
					// `return (memo[slot] = hit)`: what is stored now.
					const stored =
						site.type(node) === NodeType.AssignmentExpression &&
						site.textOf(Part.operator, node) === "="
							? site.field(0, Field.left, node)
							: node;
					const place = textPlaceOf(stored);
					return place !== null && isRooted(stored) ? [place] : null;
				};

				/**
				 * @param {number} argument a string returned
				 * @returns {ExpressionRef} it, its reference taken by the caller when every `return` lends a stored one
				 */
				const returnedText = (argument) => {
					// A `finally` or a disposal still to run may let the stored one go.
					const places =
						finalizers.length > 0 ||
						scopes.some((scope) =>
							[...scope.values()].some(({ using }) => using === true)
						)
							? null
							: lentPlacesOf(argument);
					if (places === null || returnedPlaces === null) {
						returnedPlaces = null;
						return ownedString(argument, returns);
					}
					for (const place of places) returnedPlaces.add(place);
					const lender = ownName(name, thisType);
					textReturners.add(lender);
					const text = addLocal(binaryen.i32);
					return module.block(
						null,
						[
							module.local.set(text, valueAs(argument, returns)),
							module.if(
								module.global.get(`ironclad.gives.${lender}`, binaryen.i32),
								stringCall("stringRetain", [
									module.local.get(text, binaryen.i32)
								])
							),
							module.local.get(text, binaryen.i32)
						],
						binaryen.i32
					);
				};

				/**
				 * Returns a value, or nothing: a returned owned local moves out, and is not released.
				 * @param {number} given what is returned, `0` for nothing
				 */
				const lowerReturn = (given) => {
					const argument = given === 0 ? 0 : liveOf(given);
					const returnsBorrower =
						argument !== 0 &&
						(signature.returnsLifetime !== undefined || isElided) &&
						isBorrowing(returns);
					if (returnsBorrower) {
						/**
						 * @param {number} node what is returned, or a side of it
						 */
						const mark = (node) => {
							const side = liveOf(node);
							if (site.type(side) === NodeType.ConditionalExpression) {
								mark(site.field(0, Field.consequent, side));
								mark(site.field(0, Field.alternate, side));
							} else {
								returnedBorrowers.add(side);
							}
						};
						mark(argument);
					}
					// `return undefined` in an `@overload` copy whose type has no `undefined`:
					// the overload says it is never reached, Rust's `unreachable!()`.
					if (
						argument !== 0 &&
						copy !== undefined &&
						isUndefined(argument) &&
						returns !== "void" &&
						optionalBase(returns) === null &&
						!isOwned(returns) &&
						!isText(returns)
					) {
						current.code.push(module.unreachable());
						current.terminator = { kind: "unreachable" };
						current = newBlock();
						return;
					}
					// `return undefined` in a function returning nothing returns nothing.
					if (argument !== 0 && returns === "void" && isUndefined(argument)) {
						lowerReturn(0);
						return;
					}
					// `return f()` in a function returning nothing: the call runs, then nothing returns.
					if (argument !== 0 && returns === "void") {
						lowerEffect(argument);
						flushTemps();
						lowerReturn(0);
						return;
					}
					// `return this.unexpected()`: a call that never returns, Rust's `!`.
					if (argument !== 0 && facts.diverging.has(rangeKey(site, argument))) {
						lowerEffect(argument);
						current.code.push(module.unreachable());
						current.terminator = { kind: "unreachable" };
						current = newBlock();
						return;
					}
					// A method returning only `this` lends it back, as Rust's `&Self`.
					const lendsBack =
						argument !== 0 &&
						site.type(argument) === NodeType.ThisExpression &&
						signature.lendsThis === true;
					// A static's field lent back, as Rust's `&'static mut T`: nothing moves.
					const lendsField = argument !== 0 && lendsStatic;
					for (const { node, binding } of lendsField
						? lentFrom(argument)
						: []) {
						borrowError(
							"E0515",
							binding === null
								? "cannot return a value referencing a temporary value"
								: `cannot return a value referencing local variable \`${binding.name}\``,
							node
						);
					}
					const named =
						!lendsField &&
						argument !== 0 &&
						isOwned(returns) &&
						site.type(argument) === NodeType.Identifier &&
						!isUndefined(argument)
							? lookup(site.name(argument), argument)
							: null;
					// A borrowed counted value returned is one holder more, Rust's `Rc::clone`.
					const cloned = named !== null && !named.owned && isShared(named.type);
					const moved = cloned ? null : named;
					if (moved !== null && !moved.owned) {
						borrowError(
							"E0507",
							`cannot move out of \`${moved.name}\`, which is behind a ${
								moved.mode === "borrow" ? "shared" : "mutable"
							} reference`,
							argument
						);
					} else if (moved !== null) {
						const borrowed = returnsBorrower
							? borrowedBy.get(moved.start)
							: undefined;
						if (borrowed === undefined) refuseBorrower(moved.type, argument);
						else for (const lending of borrowed) checkReturned(lending);
						// What it borrows stays so for each `finally` still to run, and the caller.
						for (const { loan, binding } of borrowed === undefined
							? []
							: [...heldStates]) {
							if (binding !== moved) continue;
							const { state, lender, mutable, items } = loan;
							openState(
								state,
								lender,
								site.start(argument),
								mutable,
								-1,
								items
							);
						}
						if (moved.using === true) usingMoved(moved, argument);
						current.events.push({
							kind: "move",
							index: moved.index,
							name: moved.name,
							start: site.start(argument)
						});
					}
					// A closure returned is given to the caller, with a frame of its own.
					if (argument !== 0 && isFunctionType(returns)) {
						escape(argument);
						keptBy = 0;
						refuseLent(argument);
					}
					/** @type {ExpressionRef | null} */
					let value =
						argument === 0
							? null
							: lendsBack
								? module.local.get(0, binaryen.i32)
								: cloned
									? sharedCopy(argument)
									: lendsField
										? staticValue(argument, returns)
										: moved !== null
											? module.local.get(moved.index, binaryen.i32)
											: isOwned(returns)
												? ownedValue(argument, returns)
												: isText(returns)
													? returnedText(argument)
													: isCounted(returns)
														? heldOnce(valueAs(argument, returns))
														: isBoxed(returns)
															? ownedBoxed(argument, returns)
															: valueAs(argument, returns);
					if (
						argument !== 0 &&
						mayBorrow(returns) &&
						!isBoxed(returns) &&
						(lendsField || !isOwned(returns) || returnsBorrower)
					) {
						for (const place of placesOf(argument)) {
							lentStates.states.add(place);
						}
						refuseWeak(argument, returns);
						for (const loan of openStates) {
							const { state, lender, at } = loan;
							if (at < site.start(argument)) continue;
							loan.borrowed = -1;
							if (state !== null) lentStates.states.add(state);
							if (lender !== null) {
								lentStates.lenders.add(lender + "[]".repeat(loan.items));
							}
						}
					}
					if (
						value !== null &&
						(ownsAny(0) ||
							pendingTemps.length > 0 ||
							pendingOwned.length > 0 ||
							finalizers.length > 0)
					) {
						// The value is computed before what it reads is released.
						const wasm = wasmType(returns, binaryen);
						const temporary = addLocal(wasm);
						current.code.push(module.local.set(temporary, value));
						value = module.local.get(temporary, wasm);
						// A new one is let go where a `finally` throws in its place.
						if (
							finalizers.length > 0 &&
							(isOwned(returns) ||
								isText(returns) ||
								isCounted(returns) ||
								isBoxed(returns)) &&
							moved === null &&
							!lendsBack &&
							!lendsField
						) {
							unwound(temporary, returns);
						}
					}
					flushTemps();
					// Each enclosing `finally` runs, innermost first, once the value is computed:
					// past its `try`, whose names it does not see and whose handler it leaves.
					const kept = moved === null ? -1 : moved.index;
					const enclosing = finalizers.splice(0);
					const inside = [...scopes];
					const protecting = [...tries];
					const lent = returnedLoans.splice(0);
					finallyDepth++;
					for (const { node: finalizer, depth, region } of [
						...enclosing
					].reverse()) {
						releaseDownTo(depth, kept);
						scopes.length = depth;
						if (region !== null) {
							for (const left of tries.splice(tries.indexOf(region))) {
								endProtection(left);
							}
							current.code.push(
								module.local.set(handlerIndex(), module.i32.const(region.outer))
							);
						}
						loans.push(...lent);
						lowerStatement(finalizer);
						for (const loan of lent) loans.splice(loans.indexOf(loan), 1);
						flushTemps();
					}
					finallyDepth--;
					finalizers.push(...enclosing);
					releaseDownTo(0, kept);
					current.terminator = { kind: "return", value };
					current = newBlock();
					scopes.push(...inside.slice(scopes.length));
					for (const region of protecting.slice(tries.length)) {
						startProtection(region);
						tries.push(region);
					}
				};

				/**
				 * @param {number} node a statement
				 */
				// Each statement's code by where it starts, mapped for a profiler.
				/** @type {Map<ExpressionRef, number>} */
				const located = new Map();
				/**
				 * @param {number} node a statement
				 */
				const lowerStatement = (node) => {
					const block = current;
					const before = block.code.length;
					const { at } = lowering;
					lowering.at = site.start(node);
					lowerStatementCode(node);
					closeStates(site.start(node));
					lowering.at = at;
					if (finallyDepth === 0) endLoans(site.end(node));
					if (!options.sourceMap) return;
					// A nested statement's own position wins: it was mapped first.
					for (let i = before; i < block.code.length; i++) {
						if (!located.has(block.code[i])) {
							located.set(block.code[i], site.start(node));
						}
					}
				};
				/**
				 * Refuses a `using` declarator but of a new instance of a class with
				 * `[Symbol.dispose]()`, a call's or a local's moved in: one lent would drop what another owns.
				 * @param {number} declarator a declarator of a `using` declaration
				 */
				const checkUsing = (declarator) => {
					const id = site.field(0, Field.id, declarator);
					const init = site.field(0, Field.init, declarator);
					const type =
						site.type(id) === NodeType.Identifier
							? facts.types.get(rangeKey(site, id))
							: undefined;
					const fresh =
						init !== 0 &&
						(site.type(init) === NodeType.NewExpression ||
							(site.type(init) === NodeType.CallExpression &&
								tableReceiver(init) === init &&
								!isStaticCall(init)) ||
							(site.type(init) === NodeType.Identifier &&
								lookupLocal(site.name(init)) &&
								lookup(site.name(init), init).mode === "own"));
					if (
						!fresh ||
						typeof type !== "string" ||
						!programClasses.has(type) ||
						methodOf(type, DROP_METHOD) === null
					) {
						throw new Refusal(
							"`using` takes an instance of a class with `[Symbol.dispose]()`, made or moved in where it is declared",
							site.start(declarator)
						);
					}
				};

				/**
				 * @param {number} node a statement
				 */
				const lowerStatementCode = (node) => {
					switch (site.type(node)) {
						case NodeType.BlockStatement:
							scopes.push(new Map());
							lowerList(node, Field.body);
							endLocals();
							releaseDownTo(scopes.length - 1);
							scopes.pop();
							break;
						case NodeType.EmptyStatement:
							break;
						case NodeType.FunctionDeclaration:
							lowerClosure(site.field(0, Field.id, node), node);
							break;
						case NodeType.VariableDeclaration: {
							const count = site.fieldCount(Field.declarations, node);
							// `using x = …` runs `x[Symbol.dispose]()` at the scope's end, on every exit.
							const using = site.textOf(Part.kind, node) === "using";
							for (let i = 0; i < count; i++) {
								const declarator = site.field(i, Field.declarations, node);
								if (using) checkUsing(declarator);
								// A `require` in a function, which Node.js runs late: linked, it is a name.
								const imported = importOf(site, declarator, filename);
								if (imported !== null) {
									bindImports(imported, site.start(declarator));
									continue;
								}
								// A `CompiledAs<T, null>` function's result: never built, read only where it decides.
								if (facts.cfgNull.has(rangeKey(site, declarator))) {
									nullLocals.add(
										site.name(site.field(0, Field.id, declarator))
									);
									continue;
								}
								const id = site.field(0, Field.id, declarator);
								const given = site.field(0, Field.init, declarator);
								const init = given === 0 ? 0 : liveOf(given);
								// A copy's `const` decided absent is read only where it decides: none is kept.
								if (init !== given && isUndefined(init)) continue;
								if (
									init !== 0 &&
									(site.type(id) === NodeType.ObjectPattern ||
										site.type(id) === NodeType.ArrayPattern)
								) {
									lowerPattern(
										id,
										init,
										site.end(declarator),
										site.textOf(Part.kind, node) === "let",
										undefined,
										docOf(node)
									);
									if (isStaticCall(init)) lendFields(id, init);
									continue;
								}
								if (site.type(id) !== NodeType.Identifier) {
									throw notSupported(id);
								}
								borrower =
									init !== 0 && site.textOf(Part.kind, node) === "const"
										? {
												init,
												named: site.name(id),
												start: site.start(id),
												declared: site.end(declarator)
											}
										: null;
								if (borrower !== null) {
									constStarts.add(borrower.start);
									const lender = lenderOf(init);
									if (lender !== null) lentOf.set(borrower.start, lender);
								}
								declaring = init === 0 ? null : { init, named: site.name(id) };
								const written = facts.types.get(rangeKey(site, id));
								const type =
									written === undefined || written === null
										? written
										: keptType(written, id);
								if (
									site.type(init) === NodeType.ArrowFunctionExpression ||
									site.type(init) === NodeType.FunctionExpression
								) {
									lowerClosure(id, init);
									if (declaresOnce(node, 0)) markOnce(site.name(id));
									continue;
								}
								if (type === undefined || type === null) {
									throw new Refusal(
										"a variable needs a number type and an initial value",
										site.start(id)
									);
								}
								if (
									init !== 0 &&
									isOwned(type) &&
									site.type(init) === NodeType.MemberExpression &&
									site.textOf(Part.kind, node) === "const"
								) {
									aliases.set(site.start(id), init);
								}
								if (
									init !== 0 &&
									isOwned(type) &&
									site.type(init) === NodeType.Identifier &&
									site.textOf(Part.kind, node) === "const"
								) {
									patternFields.set(site.start(id), { from: init, key: "" });
								}
								// `let x;`: E0381 holds each read until a write, so its start is unread.
								if (init === 0) {
									if (isOwned(type) && optionalBase(type) === null) {
										throw new Refusal(
											"an array or object declared with no value is not supported yet: give it one",
											site.start(id)
										);
									}
									// One that may be absent starts so, Rust's `let mut x: Option<T> = None`.
									if (isOwned(type)) {
										const index = addLocal(binaryen.i32);
										current.code.push(
											module.local.set(index, module.i32.const(0))
										);
										declare(scopes[scopes.length - 1], site.name(id), {
											index,
											type,
											global: null,
											owned: true,
											mode: "own",
											mutable: true,
											name: site.name(id),
											start: site.start(id)
										});
										continue;
									}
									const index = addLocal(wasmType(type, binaryen));
									current.code.push(
										module.local.set(
											index,
											optionalBase(type) !== null
												? absentValue(type)
												: isText(type)
													? module.i32.const(literalAddress(""))
													: constant(type, 0)
										)
									);
									declare(scopes[scopes.length - 1], site.name(id), {
										index,
										type,
										global: null,
										owned: isText(type) || isCounted(type) || isBoxed(type),
										mode: "value",
										mutable: true,
										name: site.name(id),
										start: site.start(id)
									});
									if (isFunctionType(type) && declaresOnce(node, 0)) {
										markOnce(site.name(id));
									}
									continue;
								}
								const once = isFunctionType(type) && declaresOnce(node, init);
								if (once) escape(init, calledOnce);
								const owned = isOwned(type);
								const map = tableReceiver(init);
								const field = isLentPlace(init);
								// A field read into a binding is lent, as Rust's `&self.field`;
								// one typed `MutablyBorrowed<T>`, as `&mut self.field`.
								const lent = facts.lentMutably.has(rangeKey(site, id))
									? "borrowMut"
									: "borrow";
								const lender =
									init !== 0 &&
									site.type(init) === NodeType.CallExpression &&
									site.type(site.field(0, Field.callee, init)) ===
										NodeType.MemberExpression
										? site.field(
												0,
												Field.object,
												site.field(0, Field.callee, init)
											)
										: 0;
								// What a method of one keeping a `Borrowed<T, "a">` gives: lent through it.
								if (
									owned &&
									lender !== 0 &&
									isStaticCall(init) &&
									isBorrowing(typeAt(lender))
								) {
									const local = addLocal(binaryen.i32);
									current.code.push(
										module.local.set(local, staticValue(init, type))
									);
									lendTo(
										placeName(lender),
										site.name(id),
										site.end(declarator)
									);
									declare(scopes[scopes.length - 1], site.name(id), {
										index: local,
										type,
										global: null,
										owned: false,
										mode: "borrow",
										mutable: false,
										name: site.name(id),
										start: site.start(id)
									});
									continue;
								}
								if (owned && isStaticCall(init)) {
									const isShared = isLentShared(init);
									refuseTemporary(init);
									lendNamed(init, site.name(id), site.end(declarator));
									const local = addLocal(binaryen.i32);
									current.code.push(
										module.local.set(local, staticValue(init, type))
									);
									declare(scopes[scopes.length - 1], site.name(id), {
										index: local,
										type,
										global: null,
										owned: false,
										mode: isShared ? "borrow" : "borrowMut",
										mutable: !isShared,
										raw: true,
										name: site.name(id),
										start: site.start(id)
									});
									continue;
								}
								// A `RawPointer<T>` field's pointer is lent as it is, mutably, unchecked.
								const raw =
									owned &&
									field &&
									site.type(init) === NodeType.MemberExpression &&
									!site.flag(Flag.computed, init) &&
									isRawField(
										/** @type {string} */ (
											unwrapped(typeAt(site.field(0, Field.object, init)))
										),
										site.name(site.field(0, Field.property, init))
									);
								if (raw) {
									const local = addLocal(binaryen.i32);
									current.code.push(
										module.local.set(local, lendValue(init, type, "borrow", []))
									);
									declare(scopes[scopes.length - 1], site.name(id), {
										index: local,
										type,
										global: null,
										owned: false,
										mode: "borrowMut",
										mutable: true,
										raw: true,
										name: site.name(id),
										start: site.start(id)
									});
									continue;
								}
								// A counted field or array item is taken as one holder more, below.
								const sharedField =
									isShared(type) &&
									site.type(init) === NodeType.MemberExpression &&
									(!site.flag(Flag.computed, init) ||
										listElement(typeAt(site.field(0, Field.object, init))) !==
											null);
								if (owned && field && !sharedField) {
									const local = addLocal(binaryen.i32);
									current.code.push(
										module.local.set(local, lendValue(init, type, lent, []))
									);
									const declared = site.end(declarator);
									lendTo(placeName(init), site.name(id), declared);
									declare(scopes[scopes.length - 1], site.name(id), {
										index: local,
										type,
										global: null,
										owned: false,
										mode: lent,
										mutable: lent === "borrowMut",
										name: site.name(id),
										start: site.start(id)
									});
									continue;
								}
								// `c ? A : x.f`, each side lent: Rust's `if c { &A } else { &x.f }`;
								// `a || f()` the same, `a` tested.
								const choice =
									site.type(init) === NodeType.ConditionalExpression
										? [
												site.field(0, Field.test, init),
												site.field(0, Field.consequent, init),
												site.field(0, Field.alternate, init)
											]
										: site.type(init) === NodeType.LogicalExpression &&
											  site.textOf(Part.operator, init) === "||"
											? [
													site.field(0, Field.left, init),
													site.field(0, Field.left, init),
													site.field(0, Field.right, init)
												]
											: null;
								if (
									owned &&
									choice !== null &&
									isLendable(choice[1]) &&
									isLendable(choice[2])
								) {
									const local = addLocal(binaryen.i32);
									const declared = site.end(declarator);
									/** @type {ExpressionRef[]} */
									const sides = [];
									// First, as what it borrows ends before either side borrows.
									const chosen = truthOf(choice[0]);
									for (const branch of choice.slice(1)) {
										const open = openStates.length;
										refuseTemporary(branch);
										sides.push(
											isStaticCall(branch) || lendsEntry(branch)
												? staticValue(branch, type)
												: site.type(branch) === NodeType.MemberExpression
													? lendValue(branch, type, "borrow", [])
													: valueAs(branch, type)
										);
										if (lendsEntry(branch)) borrowsItems(branch, open);
										const place = placeName(branch);
										lendTo(place, site.name(id), declared);
									}
									current.code.push(
										module.local.set(
											local,
											module.if(chosen, sides[0], sides[1])
										)
									);
									declare(scopes[scopes.length - 1], site.name(id), {
										index: local,
										type,
										global: null,
										owned: false,
										mode: "borrow",
										mutable: false,
										name: site.name(id),
										start: site.start(id)
									});
									continue;
								}
								// A counted instance of module state, `let tree = spareTree`, of a
								// field, `const prevType = this.type`, or an item: one holder more,
								// owned, as Rust's `Rc::clone`, so the field may be written meanwhile.
								if (
									sharedField ||
									(isShared(type) &&
										site.type(init) === NodeType.Identifier &&
										!lookupLocal(site.name(init)) &&
										globals.has(site.name(init)))
								) {
									const local = addLocal(binaryen.i32);
									current.code.push(module.local.set(local, sharedCopy(init)));
									// Written through as Rust's `RefCell` is, with no `mut` binding.
									declare(scopes[scopes.length - 1], site.name(id), {
										index: local,
										type,
										global: null,
										owned: true,
										mode: "own",
										mutable: true,
										name: site.name(id),
										start: site.start(id)
									});
									current.events.push({
										kind: "init",
										index: local,
										name: site.name(id),
										start: site.start(id)
									});
									continue;
								}
								// A static named into a binding is lent, as Rust's `&mut T` of a
								// `static mut`, which Rust leaves unchecked (`unsafe`): no loan.
								// A borrow named into one is copied, as a `&T` is, or reborrowed.
								const aliased =
									owned &&
									site.type(init) === NodeType.Identifier &&
									lookupLocal(site.name(init))
										? lookup(site.name(init), init)
										: null;
								if (
									(aliased !== null &&
										(aliased.mode === "borrow" ||
											aliased.mode === "borrowMut")) ||
									(owned &&
										site.type(init) === NodeType.Identifier &&
										!lookupLocal(site.name(init)) &&
										globals.has(site.name(init)))
								) {
									// One of a `RefCell<T>` is shared unless typed `MutablyBorrowed<T>`.
									const isCell =
										aliased === null && cellGlobals.has(site.name(init));
									const mutable = isCell
										? facts.lentMutably.has(rangeKey(site, id))
										: aliased === null
											? mutableStatics.has(site.name(init))
											: aliased.mode === "borrowMut";
									const local = addLocal(binaryen.i32);
									current.code.push(
										module.local.set(local, valueAs(init, type))
									);
									if (isCell && mutable) changesCell(init, false);
									if (aliased !== null) {
										const declared = site.end(declarator);
										lendTo(site.name(init), site.name(id), declared);
									}
									declare(scopes[scopes.length - 1], site.name(id), {
										index: local,
										type,
										global: null,
										owned: false,
										mode: mutable ? "borrowMut" : "borrow",
										mutable,
										raw:
											aliased === null
												? rawGlobals.has(site.name(init)) && !isCell
												: aliased.raw === true,
										name: site.name(id),
										start: site.start(id)
									});
									continue;
								}
								if (owned && map !== init) {
									// `map.get(key)` lends the map's value, as Rust's gives `Option<&V>`.
									const local = addLocal(binaryen.i32);
									// Or a method lends its receiver back.
									const open = openStates.length;
									current.code.push(
										module.local.set(
											local,
											keyOf(heldType(map)) === null
												? lowerCall(init).expression
												: lowerTableCall(
														init,
														map,
														heldType(map),
														"get",
														[site.field(0, Field.arguments, init)],
														true
													).expression
										)
									);
									borrowsItems(init, open);
									const declared = site.end(declarator);
									lendTo(placeName(map), site.name(id), declared);
									declare(scopes[scopes.length - 1], site.name(id), {
										index: local,
										type,
										global: null,
										owned: false,
										mode: lent,
										mutable: lent === "borrowMut",
										name: site.name(id),
										start: site.start(id)
									});
									continue;
								}
								const index = addLocal(wasmType(type, binaryen));
								// A stored string is borrowed while that lasts, one a call lends too.
								const unchanged =
									isText(type) && site.textOf(Part.kind, node) === "const";
								const place = unchanged ? textPlaceOf(init) : null;
								const called =
									unchanged && site.type(init) === NodeType.CallExpression
										? lower(init, type)
										: null;
								if (
									place !== null ||
									(called !== null &&
										called.loan !== undefined &&
										called.type === type)
								) {
									const keeper = addLocal(binaryen.i32);
									/** @type {TextLoan} */
									let loan;
									if (place !== null) {
										const borrowed = borrowText(
											index,
											keeper,
											init,
											type,
											place
										);
										current.code.push(...borrowed.code);
										loan = borrowed.loan;
									} else {
										const { expression, loan: given } =
											/** @type {Lowered & { loan: TextLoan }} */ (called);
										current.code.push(
											...borrowResult(index, keeper, expression, given)
										);
										loan = given;
									}
									/** @type {Binding} */
									const binding = {
										index,
										type,
										global: null,
										owned: false,
										mode: "value",
										mutable: false,
										name: site.name(id),
										start: site.start(id)
									};
									loan.captured = () => tree.homes.has(binding);
									boundLoans.push({
										loan,
										last: lastUseOf(site.name(id), site.end(declarator))
									});
									if (place !== null) lentBindings.set(binding, loan);
									const scope = scopes[scopes.length - 1];
									declare(scope, site.name(id), binding);
									declare(scope, `#kept:${site.name(id)}`, {
										...binding,
										index: keeper,
										type: "string",
										owned: true,
										mutable: true,
										name: ""
									});
									continue;
								}
								// A string binding holds one reference, released with its scope.
								const counted = isText(type);
								const isHeld =
									isCounted(type) &&
									!(
										site.textOf(Part.kind, node) === "const" &&
										site.type(init) === NodeType.MemberExpression &&
										isBrieflyRead(site.name(id), site.end(declarator))
									);
								if (isCounted(type) && !isHeld) tested.add(init);
								const several = isBoxed(type);
								current.code.push(
									module.local.set(
										index,
										owned
											? ownedValue(init, type)
											: counted
												? ownedString(init, type, called)
												: several
													? ownedBoxed(init, type)
													: isHeld
														? heldOnce(valueAs(init, type))
														: valueAs(init, type)
									)
								);
								declare(scopes[scopes.length - 1], site.name(id), {
									index,
									type,
									global: null,
									owned: owned || counted || isHeld || several,
									mode: owned ? "own" : "value",
									mutable: facts.mutable.has(rangeKey(site, id)),
									name: site.name(id),
									start: site.start(id),
									...(using && { using })
								});
								if (once) markOnce(site.name(id));
								if (isFunctionType(type) && isLentFunction(init)) {
									lentFunctions.add(
										/** @type {Binding} */ (
											scopes[scopes.length - 1].get(site.name(id))
										)
									);
								}
								if (owned) {
									current.events.push({
										kind: "init",
										index,
										name: site.name(id),
										start: site.start(id)
									});
								}
							}
							break;
						}
						case NodeType.ExpressionStatement:
							lowerEffect(site.field(0, Field.expression, node));
							// A loop's or branch's one statement releases its temporaries each turn.
							flushTemps();
							break;
						case NodeType.ReturnStatement:
							lowerReturn(site.field(0, Field.argument, node));
							break;
						case NodeType.IfStatement: {
							// A condition the copy decides runs one branch, the other never built.
							const decided =
								folded === null
									? undefined
									: folded.get(rangeKey(site, site.field(0, Field.test, node)));
							if (decided !== undefined) {
								const live = site.field(
									0,
									decided ? Field.consequent : Field.alternate,
									node
								);
								if (live !== 0) lowerStatement(live);
								break;
							}
							const condition = conditionOf(site.field(0, Field.test, node));
							const alternate = site.field(0, Field.alternate, node);
							const thenBlock = newBlock();
							const joinBlock = newBlock();
							const elseBlock = alternate === 0 ? joinBlock : newBlock();
							current.terminator = {
								kind: "branch",
								condition,
								ifTrue: thenBlock,
								ifFalse: elseBlock
							};
							current = thenBlock;
							const consequent = site.field(0, Field.consequent, node);
							const resumed = restStates(consequent, alternate);
							lowerStatement(consequent);
							resumed();
							jump(joinBlock);
							if (alternate !== 0) {
								current = elseBlock;
								lowerStatement(alternate);
								jump(joinBlock);
							}
							current = joinBlock;
							break;
						}
						case NodeType.WhileStatement: {
							const header = newBlock();
							const body = newBlock();
							const exit = newBlock();
							jump(header);
							current = header;
							current.terminator = {
								kind: "branch",
								condition: conditionOf(site.field(0, Field.test, node)),
								ifTrue: body,
								ifFalse: exit
							};
							pushLoop({
								breakTo: exit,
								continueTo: header,
								depth: scopes.length
							});
							current = body;
							lowerStatement(site.field(0, Field.body, node));
							jump(header);
							loops.pop();
							current = exit;
							break;
						}
						case NodeType.DoWhileStatement: {
							const body = newBlock();
							const test = newBlock();
							const exit = newBlock();
							jump(body);
							pushLoop({
								breakTo: exit,
								continueTo: test,
								depth: scopes.length
							});
							current = body;
							lowerStatement(site.field(0, Field.body, node));
							jump(test);
							loops.pop();
							current = test;
							current.terminator = {
								kind: "branch",
								condition: conditionOf(site.field(0, Field.test, node)),
								ifTrue: body,
								ifFalse: exit
							};
							current = exit;
							break;
						}
						case NodeType.ForStatement: {
							scopes.push(new Map());
							const init = site.field(0, Field.init, node);
							if (
								init !== 0 &&
								site.type(init) === NodeType.VariableDeclaration
							) {
								lowerStatement(init);
								flushTemps();
							} else if (init !== 0) {
								lowerEffect(init);
								flushTemps();
							}
							const header = newBlock();
							const body = newBlock();
							const update = newBlock();
							const exit = newBlock();
							jump(header);
							current = header;
							const test = site.field(0, Field.test, node);
							current.terminator =
								test === 0
									? { kind: "jump", target: body }
									: {
											kind: "branch",
											condition: conditionOf(test),
											ifTrue: body,
											ifFalse: exit
										};
							pushLoop({
								breakTo: exit,
								continueTo: update,
								depth: scopes.length
							});
							current = body;
							lowerStatement(site.field(0, Field.body, node));
							jump(update);
							loops.pop();
							current = update;
							const updateExpression = site.field(0, Field.update, node);
							if (updateExpression !== 0) lowerEffect(updateExpression);
							flushTemps();
							jump(header);
							current = exit;
							endLocals();
							releaseDownTo(scopes.length - 1);
							scopes.pop();
							break;
						}
						case NodeType.ForOfStatement:
							lowerForOf(node);
							break;
						case NodeType.SwitchStatement:
							lowerSwitch(node);
							break;
						case NodeType.ThrowStatement: {
							if (isCareful) {
								// Whoever gave way to this function throws the error itself.
								current.code.push(stop());
								current.terminator = { kind: "unreachable" };
								current = newBlock();
								break;
							}
							const argument = site.field(0, Field.argument, node);
							// The error is made before the strings it read are released.
							const thrown = addLocal(binaryen.i32);
							const thrownType = typeAt(argument);
							current.code.push(
								module.local.set(
									thrown,
									optionalBase(thrownType) === null
										? ownedValue(argument, thrownType)
										: unwrapValue(ownedValue(argument, thrownType), thrownType)
								)
							);
							flushTemps();
							usesErrors = true;
							current.code.push(
								module.throw(ERROR_TAG, [
									module.local.get(thrown, binaryen.i32)
								])
							);
							current.terminator = { kind: "unreachable" };
							current = newBlock();
							break;
						}
						case NodeType.TryStatement: {
							const ends = site.field(0, Field.finalizer, node) !== 0;
							if (ends) finallyDepth++;
							lowerTry(node);
							if (ends) finallyDepth--;
							break;
						}
						case NodeType.LabeledStatement:
							pendingLabel = site.name(site.field(0, Field.label, node));
							lowerStatement(site.field(0, Field.body, node));
							break;
						case NodeType.BreakStatement:
						case NodeType.ContinueStatement: {
							// The innermost loop, or the one a label names, `continue outer`.
							const label = site.field(0, Field.label, node);
							let target = loops.length - 1;
							if (label !== 0) {
								while (loops[target].label !== site.name(label)) target--;
							} else if (site.type(node) === NodeType.ContinueStatement) {
								while (loops[target].continueTo === null) target--;
							}
							if (finalizers.some(({ loops: depth }) => depth > target)) {
								throw new Refusal(
									"leaving a `try` by `break` or `continue` is not supported yet",
									site.start(node)
								);
							}
							// Leaving a `try` this way, the handler is the one around the loop's.
							const kept = tries.filter((region) => region.loops <= target);
							if (kept.length < tries.length) {
								current.code.push(
									module.local.set(
										handlerIndex(),
										module.i32.const(
											kept.length === 0 ? 0 : kept[kept.length - 1].id
										)
									)
								);
							}
							releaseDownTo(loops[target].depth);
							jump(
								site.type(node) === NodeType.BreakStatement
									? loops[target].breakTo
									: /** @type {Block} */ (loops[target].continueTo)
							);
							current = newBlock();
							break;
						}
						default:
							throw notSupported(node);
					}
				};

				const body = startup ? 0 : site.field(0, Field.body, fn);
				/**
				 * A number's, boolean's or string's default, `count = list.length`, made
				 * where a call leaves it out: the body reads a local that always holds one.
				 * @param {number} given the parameter's local
				 * @param {string} type its type, `T | undefined`
				 * @param {number} fallback the default
				 */
				const makeDefault = (given, type, fallback) => {
					const [name, binding] = /** @type {[string, Binding]} */ (
						[...scopes[0]].find(([, { index }]) => index === given)
					);
					const base = /** @type {string} */ (optionalBase(type));
					const wasm = wasmType(base, binaryen);
					const read = () => module.local.get(given, wasmType(type, binaryen));
					const held = addLocal(wasm);
					current.code.push(
						module.if(
							isAbsent(read(), type),
							module.local.set(
								held,
								base === "string"
									? ownedString(fallback)
									: valueAs(fallback, base)
							),
							module.block(null, [
								...(base === "string"
									? [stringCall("stringRetain", [read()])]
									: []),
								module.local.set(held, unwrapValue(read(), type))
							])
						)
					);
					declare(scopes[0], name, {
						...binding,
						index: held,
						type: base,
						owned: base === "string",
						mutable: true
					});
				};
				/**
				 * @param {string} tableName a module-level table the start function built
				 */
				const publish = (tableName) => {
					const built = /** @type {Binding} */ (scopes[0].get(tableName));
					current.code.push(
						module.global.set(
							prefix + tableName,
							module.local.get(built.index, binaryen.i32)
						)
					);
				};
				if (startup) {
					// The tables are owned and writable while top-level code runs, then kept for good.
					for (const statement of statementsOf(site)) {
						if (site.type(statement) === NodeType.VariableDeclaration) {
							// `const again = once;` moves it to another name.
							for (const each of site.children(statement)) {
								const given = site.field(0, Field.init, each);
								if (given !== 0) consumeStatic(given);
							}
						}
						if (!topLevel.has(statement)) continue;
						const declarator =
							site.type(statement) === NodeType.VariableDeclaration
								? site.field(0, Field.declarations, statement)
								: 0;
						const id =
							declarator === 0 ? 0 : site.field(0, Field.id, declarator);
						const table =
							id !== 0 &&
							site.type(id) === NodeType.Identifier &&
							statics.has(site.name(id))
								? site.name(id)
								: null;
						const folded =
							table === null || !mayFold(code)
								? undefined
								: foldConstants(code, filename).tables.get(table);
						const from = events.length;
						const before = refused.length;
						try {
							if (
								table !== null &&
								options.leftOutTables !== undefined &&
								options.leftOutTables.has(`${filename}\0${table}`)
							) {
								throw new Refusal(
									"a function it is made by is refused",
									site.start(statement)
								);
							}
							if (folded !== undefined && typeof folded !== "string") {
								const name = /** @type {string} */ (table);
								const type = /** @type {string} */ (globals.get(name));
								const index = addLocal(binaryen.i32);
								current.code.push(
									module.local.set(index, foldedTableValue(folded, type))
								);
								declare(scopes[0], name, {
									index,
									type,
									global: null,
									owned: true,
									mode: "own",
									mutable: true,
									name,
									start: site.start(statement)
								});
								publish(name);
								continue;
							}
							const making = current;
							const made = making.code.length;
							lowerStatement(statement);
							// One of literals alone is made only where something reads it.
							if (
								table !== null &&
								making === current &&
								site.fieldCount(Field.declarations, statement) === 1 &&
								holdsLiterals(site, site.field(0, Field.init, declarator))
							) {
								flushTemps();
								const global = prefix + table;
								making.code.push(
									module.if(
										module.global.get(`${global}.read`, binaryen.i32),
										module.block(null, making.code.splice(made))
									)
								);
								literalTables.push({
									table: global,
									events,
									from,
									to: events.length
								});
							}
							// A borrow its closures break leaves it out, as any other refusal.
							if (table !== null && refused.length > before) {
								const [first] = refused.splice(before);
								throw first;
							}
							// Published as soon as it is built: a function the rest of the
							// top-level code calls reads it, as Rust's statics are set first.
							if (table !== null) publish(table);
							if (table !== null && events.length > from) {
								tableCalls.push({
									table: `${filename}\0${table}`,
									calls: events.slice(from)
								});
							}
						} catch (err) {
							if (!(err instanceof Refusal) || table === null) throw err;
							refused.length = before;
							// A table its start cannot build is left out: code reading it refuses.
							unreadable.set(table, err.message);
							statics.delete(table);
							globals.delete(table);
							leaveOutFieldsOf(table);
							continue;
						}
						flushTemps();
						for (const tableName of statics.keys()) {
							const table = scopes[0].get(tableName);
							if (table !== undefined) table.mutable = true;
						}
					}
					for (const tableName of statics.keys()) {
						/** @type {Binding} */ (scopes[0].get(tableName)).owned = false;
					}
				} else {
					// `options = {}` of an object a host passes: left out, an empty one.
					for (const [i, place] of places.entries()) {
						const written = site.field(place, Field.params, fn);
						const fallback =
							site.type(written) === NodeType.AssignmentPattern
								? site.field(0, Field.right, written)
								: 0;
						const type = signature.parameters[i];
						if (
							site.type(fallback) === NodeType.ObjectExpression &&
							site.fieldCount(Field.properties, fallback) === 0 &&
							type !== null &&
							hostTypes.has(type)
						) {
							const index = i + shift;
							current.code.push(
								module.if(
									module.i32.eqz(module.local.get(index, binaryen.i32)),
									module.local.set(index, module.i32.const(EMPTY_HANDLE))
								)
							);
						} else if (
							type !== null &&
							signature.made !== undefined &&
							signature.made[i] === true
						) {
							makeDefault(i + shift, type, fallback);
						} else if (
							fallback !== 0 &&
							type !== null &&
							isOwned(type) &&
							!isUndefined(fallback)
						) {
							// `p = new C(…)` owned, or `t = ts.next()` lent: made here when a
							// call leaves it out or passes `undefined`, the `0` it passes.
							const owning = signature.modes[i] === "move";
							const index = i + shift;
							// `p = { from: end }` only lent: the function owns it, and drops it.
							if (
								!owning &&
								(site.type(fallback) === NodeType.ObjectExpression ||
									site.type(fallback) === NodeType.ArrayExpression ||
									site.type(fallback) === NodeType.NewExpression)
							) {
								const held = addLocal(binaryen.i32);
								current.code.push(
									module.if(
										module.i32.eqz(module.local.get(index, binaryen.i32)),
										module.block(null, [
											module.local.set(held, ownedValue(fallback, type)),
											module.local.set(
												index,
												module.local.get(held, binaryen.i32)
											)
										])
									)
								);
								declare(scopes[0], `#default ${i}`, {
									index: held,
									type,
									global: null,
									owned: true,
									mode: "value",
									mutable: false,
									name: "",
									start: site.start(fallback)
								});
								continue;
							}
							current.code.push(
								module.if(
									module.i32.eqz(module.local.get(index, binaryen.i32)),
									module.local.set(
										index,
										owning
											? ownedValue(fallback, type)
											: valueAs(fallback, type)
									)
								)
							);
						}
					}
					// A string parameter the body assigns takes a reference of its own, as a
					// string local holds one: the caller's is only lent.
					for (let i = 0; i < site.fieldCount(Field.params, fn); i++) {
						const declared = site.field(i, Field.params, fn);
						const parameter =
							site.type(declared) === NodeType.AssignmentPattern
								? site.field(0, Field.left, declared)
								: declared;
						if (site.type(parameter) !== NodeType.Identifier) continue;
						const parameterName = site.name(parameter);
						const binding = scopes[0].get(parameterName);
						if (
							binding === undefined ||
							binding.owned ||
							binding.mode !== "value" ||
							binding.index < 0 ||
							(!isText(binding.type) &&
								!isCounted(binding.type) &&
								!isBoxed(binding.type)) ||
							!assignsTo(fn, parameterName)
						) {
							continue;
						}
						current.code.push(
							isBoxed(binding.type)
								? holdBoxed(binding.index, binding.type)
								: isCounted(binding.type)
									? module.call(
											FUNCTION_RETAIN,
											[module.local.get(binding.index, binaryen.i64)],
											binaryen.none
										)
									: stringCall("stringRetain", [
											module.local.get(binding.index, binaryen.i32)
										])
						);
						binding.owned = true;
						ownedLocals.push(binding);
					}
					for (const [pattern, hidden] of patternParameters) {
						lowerPattern(
							pattern,
							0,
							site.start(body),
							false,
							/** @type {Binding} */ (scopes[0].get(hidden))
						);
					}
					if (site.type(body) === NodeType.BlockStatement) {
						lowerList(body, Field.body);
					} else {
						lowerReturn(body);
					}
				}
				if (current.terminator === null) releaseDownTo(0);
				if (current.terminator === null) {
					// Falling off the end gives `undefined`, where the type has it.
					current.terminator =
						returns === "void"
							? { kind: "return", value: null }
							: optionalBase(returns) !== null &&
								  returns.endsWith(" | undefined")
								? { kind: "return", value: absentValue(returns) }
								: { kind: "unreachable" };
				}

				checkKept();
				checkExclusives();
				checkMoves(blocks);
				// Closures of a top-level function that capture nothing get a null frame, never read.
				// Binaryen's typings leave out the constant's setter its API has.
				/** @type {{ setValueI32: (expression: number, value: number) => void }} */
				const constants = Reflect.get(binaryen, "Const");
				for (const [size, more] of frameSizes) {
					constants.setValueI32(size, frameSize + more);
				}
				const framed = frameIndex !== -1 && frameSize > 0;
				if (framed) {
					usesHeap = true;
					const pointer = () => module.local.get(frameIndex, binaryen.i32);
					blocks[0].code.unshift(
						module.local.set(
							frameIndex,
							module.call(
								`${HEAP_PREFIX}allocate`,
								[module.i32.const(frameSize)],
								binaryen.i32
							)
						),
						module.if(module.i32.eqz(pointer()), module.unreachable()),
						...(level === 0
							? tree.thisOffset === -1
								? []
								: [
										module.i32.store(
											tree.thisOffset,
											4,
											pointer(),
											module.local.get(0, binaryen.i32)
										)
									]
							: [
									module.i32.store(
										0,
										4,
										pointer(),
										module.local.get(parentIndex, binaryen.i32)
									)
								])
					);
				}
				const relooper = new binaryen.Relooper(module);
				const relooperBlocks = blocks.map((block) => {
					const { terminator } = block;
					const code = [...block.code];
					if (terminator !== null && terminator.kind === "return") {
						let value = terminator.value;
						// A closure writes back what it captured; a function frees its frame.
						const leaving = held.map(frameStore);
						if (framed) {
							leaving.push(
								module.call(
									`${HEAP_PREFIX}release`,
									[module.local.get(frameIndex, binaryen.i32)],
									binaryen.none
								)
							);
						}
						if (leaving.length > 0 && value !== null) {
							const wasm = wasmType(returns, binaryen);
							const temporary = addLocal(wasm);
							code.push(module.local.set(temporary, value));
							value = module.local.get(temporary, wasm);
						}
						code.push(
							...leaving,
							module.return(value === null ? undefined : value)
						);
					} else if (terminator === null || terminator.kind === "unreachable") {
						code.push(module.unreachable());
					}
					const contents = module.block(null, code);
					return terminator !== null && terminator.kind === "switch"
						? relooper.addBlockWithSwitch(contents, terminator.index)
						: relooper.addBlock(contents);
				});
				for (const [index, block] of blocks.entries()) {
					const { terminator } = block;
					if (terminator === null) continue;
					if (terminator.kind === "jump") {
						relooper.addBranch(
							relooperBlocks[index],
							relooperBlocks[blocks.indexOf(terminator.target)],
							0,
							0
						);
					} else if (terminator.kind === "switch") {
						for (const [target, indexes] of terminator.targets) {
							relooper.addBranchForSwitch(
								relooperBlocks[index],
								relooperBlocks[blocks.indexOf(target)],
								indexes,
								0
							);
						}
						relooper.addBranchForSwitch(
							relooperBlocks[index],
							relooperBlocks[blocks.indexOf(terminator.fallback)],
							[],
							0
						);
					} else if (terminator.kind === "branch") {
						relooper.addBranch(
							relooperBlocks[index],
							relooperBlocks[blocks.indexOf(terminator.ifTrue)],
							terminator.condition,
							0
						);
						relooper.addBranch(
							relooperBlocks[index],
							relooperBlocks[blocks.indexOf(terminator.ifFalse)],
							0,
							0
						);
					}
				}
				// A caught error re-enters the body here, at the handler of the region it left.
				let entry = relooperBlocks[0];
				if (handlers.length > 0) {
					resumeLocal.index = addLocal(binaryen.i32);
					entry = relooper.addBlockWithSwitch(
						module.nop(),
						module.local.get(resumeLocal.index, binaryen.i32)
					);
					for (const [i, handler] of handlers.entries()) {
						relooper.addBranchForSwitch(
							entry,
							relooperBlocks[blocks.indexOf(handler)],
							[i + 1],
							0
						);
					}
					relooper.addBranchForSwitch(entry, relooperBlocks[0], [], 0);
				}
				const labelHelper = addLocal(binaryen.i32);
				let rendered = relooper.renderAndDispose(entry, labelHelper);
				// An error leaving the function releases what it owns, writes back
				// what a closure captured and frees the frame, then goes on.
				const unwinds =
					programThrows &&
					(handlers.length > 0 ||
						ownedLocals.length > 0 ||
						held.length > 0 ||
						framed);
				if (unwinds) {
					usesErrors = true;
					const error = errorIndex();
					const body = "#body";
					const again = "#again";
					rendered = module.loop(
						again,
						module.block(null, [
							module.try(
								body,
								rendered,
								[ERROR_TAG],
								[
									module.block(null, [
										module.local.set(error, module.i32.pop()),
										...(handlers.length === 0
											? []
											: [
													module.if(
														module.local.get(handlerIndex(), binaryen.i32),
														module.block(null, [
															module.local.set(
																resumeLocal.index,
																module.local.get(handlerIndex(), binaryen.i32)
															),
															module.br(again)
														])
													)
												]),
										...releaseAll(ownedLocals),
										...held.map(frameStore),
										...(framed
											? [
													module.call(
														`${HEAP_PREFIX}release`,
														[module.local.get(frameIndex, binaryen.i32)],
														binaryen.none
													)
												]
											: []),
										module.throw(ERROR_TAG, [
											module.local.get(error, binaryen.i32)
										])
									])
								]
							),
							module.unreachable()
						])
					);
				}
				const added = module.addFunction(
					ownName(name, thisType),
					binaryen.createType(parameterTypes),
					wasmType(returns, binaryen),
					localTypes,
					returns === "void"
						? rendered
						: module.block(null, [rendered, module.unreachable()])
				);
				// Registered with its effects even where a report builds no module.
				effects.set(ownName(name, thisType), events);
				events = outerEvents;
				openStates = outerStates;
				lowering = outerLowering;
				if (returnedPlaces !== null && returnedPlaces.size > 0) {
					textLenders.set(ownName(name, thisType), {
						places: [...returnedPlaces],
						loans: passedLoans
					});
				}
				if (options.sourceMap) {
					let fileIndex = debugFiles.get(filename);
					if (fileIndex === undefined) {
						fileIndex = module.addDebugInfoFileName(filename);
						debugFiles.set(filename, fileIndex);
					}
					for (const [expression, start] of located) {
						const { line, column } = locations.get(start);
						module.setDebugLocation(added, expression, fileIndex, line, column);
					}
				}
			};

			/**
			 * @param {string} name a top-level function
			 * @returns {string | null} the class it takes as `this`, when it declares `@this`
			 */
			const boundThis = (name) => {
				const signature = facts.signatures.get(name);
				return signature === undefined || signature.thisType === undefined
					? null
					: signature.thisType;
			};

			new JavascriptSourceProcessor()
				.use({
					[NodeType.Program]: (site) => {
						/** @type {Map<string, number>} */
						const functions = new Map();
						// Each method's class, by its name `Class.method`.
						/** @type {Map<string, string>} */
						const thisTypes = new Map();
						/** @type {[string, string | null, number][]} */
						const exported = [];
						// Before any code: the literals, then the memory, then what reads it.
						let readsMemory =
							usesArrays ||
							usesListTypes ||
							usesTableTypes ||
							facts.classes.size > 0 ||
							[...facts.signatures.values()].some(
								({ parameters, returns }) =>
									isText(returns) || parameters.some(isText)
							);
						const compileTimeOnly = compileTimeOnlyOf(code, filename);
						for (const statement of statementsOf(site)) {
							const type = site.type(statement);
							// What only folding reads is never compiled, as `placeFileLiterals` skips it.
							if (isCompileTimeOnly(site, statement, compileTimeOnly)) continue;
							if (type !== NodeType.VariableDeclaration) {
								placeLiterals(site, statement);
							} else {
								const imported = importOf(
									site,
									site.field(0, Field.declarations, statement),
									filename
								);
								if (
									imported !== null &&
									(imported.filename === MEMORY_FILE ||
										RUNTIME_FILES.has(imported.filename))
								) {
									readsMemory = true;
								}
								// A module-level table's string literals.
								if (imported === null) placeLiterals(site, statement);
							}
						}
						if (readsMemory || literals.size > 0) ensureMemory();
						// Each record this file writes, its drop glue added once.
						for (const className of facts.classes.keys()) {
							// A runtime file's records are none of the program's.
							if (
								!/^(?:record|union)#/.test(className) ||
								gluedRecords.has(className) ||
								!layouts.has(className)
							) {
								continue;
							}
							gluedRecords.add(className);
							if (UNION_CLASSES.has(className)) {
								addUnionGlue(className);
								continue;
							}
							addDropGlue(
								className,
								/** @type {{ fields: Map<string, { offset: number, type: string | null }> }} */ (
									layouts.get(className)
								).fields
							);
						}
						for (const statement of statementsOf(site)) {
							if (site.type(statement) !== NodeType.VariableDeclaration) {
								continue;
							}
							for (
								let i = 0;
								i < site.fieldCount(Field.declarations, statement);
								i++
							) {
								addEmptyArray(
									site,
									site.field(i, Field.declarations, statement)
								);
							}
						}
						for (const statement of statementsOf(site)) {
							if (site.type(statement) === NodeType.ClassDeclaration) {
								addStaticFields(site, statement);
							}
							if (site.type(statement) === NodeType.VariableDeclaration) {
								addFieldSwaps(site, statement);
							}
						}
						// The prelude's functions, `decodeURIComponent`, as if required.
						const prelude = runtime ? null : preludeOf(code);
						if (prelude !== null) bindImports(prelude, 0);
						for (const statement of statementsOf(site)) {
							// What only a folded `new RegExp` read is not part of the program.
							if (isCompileTimeOnly(site, statement, compileTimeOnly)) continue;
							try {
								if (site.type(statement) === NodeType.ClassDeclaration) {
									try {
										addClass(site, statement, functions, thisTypes);
									} catch (err) {
										if (!(err instanceof Refusal)) throw err;
										// Left out: code that uses the class refuses.
										const { line, column } = locations.get(err.start);
										const left = {
											start: err.start,
											text: `${file}:${line}:${column + 1}: ${err.message}`
										};
										stubbed.push(left);
										leftOut.push(statement);
										leftOutClasses.set(
											site.name(site.field(0, Field.id, statement)),
											err.message
										);
									}
									continue;
								}
								if (site.type(statement) === NodeType.FunctionDeclaration) {
									const id = site.field(0, Field.id, statement);
									functions.set(site.name(id), statement);
									continue;
								}
								if (
									site.type(statement) === NodeType.VariableDeclaration &&
									site.textOf(Part.kind, statement) === "const"
								) {
									const declarator = site.field(
										0,
										Field.declarations,
										statement
									);
									const imported = importOf(site, declarator, filename);
									if (imported === null) {
										addConstants(site, statement, functions);
									} else if (imported.filename === MEMORY_FILE) {
										for (const [name, local] of imported.names) {
											intrinsics.set(local, name);
										}
									} else if (RUNTIME_FILES.has(imported.filename)) {
										const runtimePrefix = /** @type {string} */ (
											RUNTIME_FILES.get(imported.filename)
										);
										if (imported.filename === HEAP_FILE) usesHeap = true;
										if (imported.filename === STRINGS_FILE) usesStrings = true;
										if (imported.filename === NUMERALS_FILE) {
											usesNumerals = true;
										}
										for (const [name, local] of imported.names) {
											runtimeImports.set(local, runtimePrefix + name);
										}
									} else {
										bindImports(imported, site.start(statement));
									}
									continue;
								}
								if (site.type(statement) === NodeType.VariableDeclaration) {
									addState(site, statement);
									continue;
								}
								// `modes.initial = (t) => {…}`: a function of a namespace.
								const expression =
									site.type(statement) === NodeType.ExpressionStatement
										? site.field(0, Field.expression, statement)
										: 0;
								const left =
									expression !== 0 &&
									site.type(expression) === NodeType.AssignmentExpression
										? site.field(0, Field.left, expression)
										: 0;
								const namespaced =
									left !== 0 &&
									site.type(left) === NodeType.MemberExpression &&
									!site.flag(Flag.computed, left) &&
									site.type(site.field(0, Field.object, left)) ===
										NodeType.Identifier
										? `${site.name(site.field(0, Field.object, left))}.${site.name(
												site.field(0, Field.property, left)
											)}`
										: "";
								if (facts.signatures.has(namespaced)) {
									functions.set(
										namespaced,
										site.field(0, Field.right, expression)
									);
									continue;
								}
								const made = exportedFunction(site, statement);
								if (made !== null) functions.set(made.name, made.fn);
								const entries = exportsOf(site, statement);
								if (entries !== null) {
									exported.push(...entries);
								} else if (!runtime) {
									topLevel.add(statement);
								} else {
									throw notSupportedAt(site, statement);
								}
							} catch (err) {
								if (!(err instanceof Refusal)) throw err;
								refused.push(err);
							}
						}
						// A module-level `FnOnce<F>` is a `static` to every function: none moves out of it.
						onceUses = onceStatics(site, code);
						for (const { name, start, isInside } of onceUses.uses) {
							if (!isInside) continue;
							const { line, column } = locations.get(start);
							located.push({
								start,
								text: `${file}:${line}:${column + 1}: error[E0507]: cannot move out of static item \`${name}\`: a function may run again, so only top-level code calls it`
							});
						}
						for (const { name, start } of onceUses.unwrapped) {
							refused.push(
								new Refusal(
									`error[E0525]: expected a closure that implements the \`Fn\` trait, but this closure only implements \`FnOnce\`: type what \`${name}\` is given to \`FnOnce<F>\``,
									start
								)
							);
						}
						// The tables and the code between declarations, run once when the program starts;
						// lowered first, so a function reading a table left out refuses.
						if (topLevel.size > 0 || onceUses.uses.length > 0) {
							try {
								lowerFunction(
									site,
									site.node,
									"ironclad.start",
									functions,
									null
								);
								starts.push(`${prefix}ironclad.start`);
							} catch (err) {
								if (!(err instanceof Refusal)) throw err;
								refused.push(err);
							}
						}
						for (const { name, start, isInside } of onceUses.uses) {
							if (isInside || movedStatics.has(start)) continue;
							if (onceUses.unwrapped.some((given) => given.start === start)) {
								continue;
							}
							refused.push(
								new Refusal(
									`error[E0507]: cannot move out of static item \`${name}\`: top-level code calls it, or hands it on to an \`FnOnce<F>\`, and nothing else keeps or exports it`,
									start
								)
							);
						}
						// Where each function's declaration starts: `const f = () => …` at `f`.
						/** @type {Map<string, number>} */
						const declared = new Map();
						for (const statement of statementsOf(site)) {
							if (site.type(statement) !== NodeType.VariableDeclaration) {
								continue;
							}
							const count = site.fieldCount(Field.declarations, statement);
							for (let i = 0; i < count; i++) {
								const declarator = site.field(i, Field.declarations, statement);
								const id = site.field(0, Field.id, declarator);
								if (site.type(id) !== NodeType.Identifier) continue;
								const name = site.name(id);
								if (functions.has(name)) {
									declared.set(name, site.start(declarator));
									continue;
								}
								// A problem in a module-level constant is refused where it is read.
								const inside = located.filter(
									({ start }) =>
										start >= site.start(declarator) &&
										start < site.end(declarator)
								);
								if (inside.length === 0) continue;
								unreadable.set(name, inside[0].text.replace(/^[^ ]* /, ""));
								for (const problem of inside) {
									located.splice(located.indexOf(problem), 1);
								}
							}
						}
						/**
						 * @param {string} name a function
						 * @param {number} fn its node
						 * @param {number} start where a problem is
						 * @returns {boolean} whether the problem is in its declaration
						 */
						const within = (name, fn, start) =>
							start >= (declared.get(name) || site.start(fn)) &&
							start < site.end(fn);
						// A problem outside every function stops the file, as before any code is built.
						const outside = located.filter(
							({ start }) =>
								[...functions].every(
									([name, fn]) => !within(name, fn, start)
								) &&
								leftOut.every(
									(node) => start < site.start(node) || start >= site.end(node)
								)
						);
						if (outside.length > 0 && tried === undefined) {
							throw new Error(outside.map(({ text }) => text).join("\n"));
						}
						// A function of `@overload`s is compiled as its copies, each with its own types.
						/** @type {[string, number, string][]} */
						const lowered = [];
						for (const [name, fn] of isTried ? functions : []) {
							const copies = facts.specializations.get(name);
							if (copies === undefined) {
								lowered.push([name, fn, name]);
							} else {
								for (const copy of copies) lowered.push([copy.name, fn, name]);
							}
						}
						for (const [name, fn, written] of lowered) {
							if (isExternal(filename)) {
								addExternal(
									prefix + name,
									/** @type {Signature} */ (facts.signatures.get(name))
								);
								continue;
							}
							if (tried !== undefined) {
								tried.lowered.push(originOf(site.start(fn)));
							}
							const thisType = thisTypes.get(written) || boundThis(written);
							const found = located.filter(({ start }) =>
								within(written, fn, start)
							);
							if (found.length === 0) {
								// A borrow error stops only the function it is in.
								const before = refused.length;
								/** @type {Refusal[]} */
								const stopped = [];
								const copy = copyNamed(name);
								const shared = facts.types;
								if (copy !== undefined) facts.types = copy.types;
								try {
									lowerFunction(site, fn, name, functions, thisType);
									if (refused.length === before) continue;
									module.removeFunction(ownName(name, thisType));
								} catch (err) {
									if (err instanceof Refusal) {
										stopped.push(err);
									} else if (tried === undefined) {
										throw err;
									} else {
										// A report goes on past what the compiler itself fails on.
										stopped.push(
											new Refusal("the compiler fails on it", site.start(fn))
										);
									}
								} finally {
									facts.types = shared;
								}
								for (const error of [...refused.splice(before), ...stopped]) {
									const { line, column } = locations.get(error.start);
									found.push({
										start: error.start,
										text: `${file}:${line}:${column + 1}: ${error.message}`
									});
								}
							}
							// Stopped: a stub stands in, refused only if the program reaches it.
							const signature = facts.signatures.get(name);
							// With no signature to stand in for, it is left out: a call to it
							// refuses. One that may stay refused traps whatever it is given.
							if (
								(signature === undefined ||
									signature.returns === null ||
									signature.parameters.includes(null)) &&
								(options.stubs === undefined || !options.stubs.includes(name))
							) {
								unsigned.set(name, found);
								continue;
							}
							const types = signature === undefined ? [] : signature.parameters;
							const returns =
								signature === undefined ? null : signature.returns;
							module.addFunction(
								ownName(name, thisType),
								binaryen.createType([
									...(thisType === null ? [] : [binaryen.i32]),
									...types.map((type) =>
										type === null ? binaryen.i32 : wasmType(type, binaryen)
									)
								]),
								returns === null ? binaryen.i32 : wasmType(returns, binaryen),
								[],
								module.unreachable()
							);
							stubs.set(ownName(name, thisType), {
								file,
								name,
								own: found,
								found: stubbed
							});
							stubbed.push(...found);
						}
						if (exposure !== undefined) {
							for (const { name, className, method } of exposure.methods) {
								if (
									!programClasses.has(className) ||
									classPrefix(className) !== prefix ||
									files.every((other) => other.filename !== filename)
								) {
									continue;
								}
								try {
									module.addFunctionExport(
										methodTarget(className, method, 0),
										name
									);
								} catch (err) {
									if (!(err instanceof Refusal)) throw err;
									refused.push(err);
								}
							}
						}
						// A runtime file's exports are reached through its prefixed names.
						for (const [exportName, functionName, start] of prefix === ""
							? exported
							: []) {
							if (functionName === null) {
								refused.push(
									new Refusal("an export needs to name a function", start)
								);
								continue;
							}
							if (exportName === MODULE_EXPORT) {
								unexported.push({
									name: exportName,
									reason:
										"a whole-module export is not shared with JavaScript yet"
								});
								continue;
							}
							const own = facts.signatures.get(functionName);
							if (
								facts.generics.has(functionName) &&
								(own === undefined ||
									own.returns === null ||
									own.parameters.includes(null))
							) {
								unexported.push({
									name: exportName,
									reason:
										"a generic is compiled as the copies the program uses, none of which is the whole of it"
								});
								continue;
							}
							// A table, an enum or a class stays inside: the module's facade gives them to JavaScript.
							const kept = statics.has(functionName)
								? "a table"
								: enums.has(functionName)
									? "an enum"
									: facts.classes.has(functionName)
										? "a class"
										: null;
							if (kept !== null) {
								unexported.push({
									name: exportName,
									reason: `${kept} is not shared with JavaScript yet`
								});
								continue;
							}
							// A module-level constant is exported as an immutable global.
							if (globals.has(functionName) && !functions.has(functionName)) {
								module.addGlobalExport(prefix + functionName, exportName);
								continue;
							}
							const why = unreadable.get(functionName);
							if (why !== undefined) {
								refused.push(new Refusal(`\`${functionName}\`: ${why}`, start));
								continue;
							}
							const left = unsigned.get(functionName);
							if (left !== undefined) {
								stubbed.push(...left);
								stopsFile = true;
								continue;
							}
							const signature = facts.signatures.get(functionName);
							// A function another program file declares, exported on.
							if (
								!functions.has(functionName) &&
								programImports.has(functionName) &&
								signature !== undefined
							) {
								module.addFunctionExport(
									/** @type {string} */ (runtimeImports.get(functionName)),
									exportName
								);

								exports[exportName] = signature;

								defaults[exportName] = [];
								continue;
							}
							if (!functions.has(functionName) || signature === undefined) {
								refused.push(
									new Refusal(
										`\`${functionName}\` is not a function in this file`,
										start
									)
								);
								continue;
							}
							if (
								[signature.returns, ...signature.parameters].some((type, i) => {
									const base = optionalBase(type);
									return (
										base !== null &&
										!isText(type) &&
										!isOwned(base) &&
										!facts.hosts.has(base) &&
										// Its default is refused below.
										!(signature.made && signature.made[i - 1] === true)
									);
								})
							) {
								refused.push(
									new Refusal(
										"an exported function takes and returns no number or boolean that may be `undefined` yet",
										start
									)
								);
								continue;
							}
							if (
								[signature.returns, ...signature.parameters].some(
									(type) => type !== null && boxedOf(type) !== null
								)
							) {
								refused.push(
									new Refusal(
										"an exported function takes and returns no value of several types, `number | string`, yet",
										start
									)
								);
								continue;
							}
							if (signature.thisType !== undefined) {
								refused.push(
									new Refusal(
										"an exported function takes no `this`: JavaScript calls it without one",
										start
									)
								);
								continue;
							}
							if (
								[signature.returns, ...signature.parameters].some(
									(type) => functionOf(type) !== null
								)
							) {
								refused.push(
									new Refusal(
										"an exported function takes and returns no function: JavaScript's are not called from WebAssembly yet",
										start
									)
								);
								continue;
							}
							if (isBorrowing(signature.returns)) {
								refused.push(
									new Refusal(
										`an exported function returns no \`${signature.returns}\`, which keeps a \`Borrowed<T, "a">\` JavaScript could free first`,
										start
									)
								);
								continue;
							}
							// An instance crosses as a facade over its memory: returned, it moves out; taken, it is lent.
							if (
								(isOwned(signature.returns) &&
									!programClasses.has(
										/** @type {string} */ (signature.returns)
									)) ||
								signature.parameters.some(
									(type, i) =>
										isOwned(type) &&
										!(
											isSharedClass(/** @type {string} */ (type)) &&
											(signature.modes[i] === "borrow" ||
												signature.modes[i] === "borrowMut")
										)
								)
							) {
								refused.push(
									new Refusal(
										"an exported function takes and returns numbers, strings and instances only, an instance taken as `Borrowed<T>`: an array or table is not shared with JavaScript yet",
										start
									)
								);
								continue;
							}
							// A string crosses the boundary as a copy `instantiate` makes.
							if (
								signature.returns === "string" ||
								signature.parameters.includes("string")
							) {
								usesStrings = true;
							}
							module.addFunctionExport(functionName, exportName);

							exports[exportName] = signature;

							defaults[exportName] = defaultsOf(
								site,
								/** @type {number} */ (functions.get(functionName)),
								refused,
								signature
							);
						}
					}
				})
				.process(code, { sourceType: "script" });
			if (tried !== undefined) {
				tried.refused.push(
					...refused.map(({ start, message }) => {
						const { line, column } = locations.get(start);
						return { start, text: `${file}:${line}:${column + 1}: ${message}` };
					}),
					...stubbed,
					...[...unsigned.values()].flat()
				);
				if (written !== null) {
					tried.refused = tried.refused
						.filter(({ start }) => !isMoot(start))
						.map(({ start, text }) => ({ start: originOf(start), text }));
				}
				for (const [name, why] of [...leftOutClasses].slice(leftOutBefore)) {
					tried.classes.set(name, why);
				}
			}
			// With what the file refuses outright, every function it stopped, in source order.
			if (trial === undefined && (refused.length > 0 || stopsFile)) {
				throw new Error(
					[
						...refused.map(({ start, message }) => {
							const { line, column } = locations.get(start);
							return {
								start,
								text: `${file}:${line}:${column + 1}: ${message}`
							};
						}),
						...stubbed
					]
						.sort(
							(a, b) =>
								originOf(a.start) - originOf(b.start) || a.start - b.start
						)
						.map(({ text }) => text)
						.join("\n")
				);
			}
			fileGlobals.set(filename, {
				prefix,
				globals,
				values: globalValues,
				texts: textValues,
				enums,
				unreadable,
				mutable: mutableStatics,
				cells: cellGlobals,
				regexps
			});
			return exports;
		};

		const files = programFiles(
			code,
			filename,
			options.trial !== undefined,
			options.trial !== undefined || options.linksReads === true
		);
		// The files a report is about before what they require, which may be left out.
		const { trial } = options;
		const asked = trial === undefined ? undefined : trial.files;
		const inOrder = () =>
			asked === undefined
				? files
				: [...files].sort(
						(a, b) =>
							Number(asked.has(b.filename)) - Number(asked.has(a.filename))
					);
		// Each round checks the program with the copies the ones before asked for.
		const generics = programGenerics();
		for (;;) {
			for (const file of inOrder()) {
				checked(file.code, file.filename, false);
			}
			if (generics === null) break;
			const changed = generics.endRound();
			if (changed.files.size === 0) break;
			for (const filename of rereadFiles(changed.files, changed.retyped)) {
				checks.delete(filename);
			}
			// Copies come from files the program holds: it reads no other.
			for (const program of files) {
				if (!changed.files.has(program.filename)) continue;
				program.code = withCompiledBodies(
					withCopies(generics.unexpanded(program.filename), program.filename)
				);
			}
		}
		programThrows =
			options.careful !== undefined ||
			files.some((file) => THROWS.test(file.code));
		programMutating = mutatingMethods(
			files.map((file) => ({ code: file.code }))
		);
		for (const program of inOrder()) {
			const name =
				program.filename === filename
					? file
					: path.relative(path.dirname(filename), program.filename);
			program.file = name;
			program.prefix = program.filename === filename ? "" : `${name}:`;
			filePrefixes.set(program.filename, program.prefix);
			// A report takes in files no one program holds: of two that declare a class
			// of one name, the later is left out.
			if (options.trial !== undefined) {
				const { classes, origins } = checked(
					program.code,
					program.filename,
					false
				).facts;
				const taken = [...classes.keys()].find(
					(className) =>
						!origins.has(className) &&
						!/^(?:record|union)#/.test(className) &&
						classFiles.has(className)
				);
				if (taken !== undefined) {
					leftOutFiles.set(
						program.filename,
						`the class \`${taken}\` is declared in another file of the program too`
					);
					continue;
				}
			}
			addProgramClasses(
				checked(program.code, program.filename, false).facts,
				program.prefix,
				name,
				program.filename
			);
		}
		for (const program of files) {
			if (leftOutFiles.has(program.filename)) continue;
			addTypeOnlyClasses(
				checked(program.code, program.filename, false).facts,
				program.filename
			);
		}
		for (const { code: source } of files) {
			for (const field of selfFieldsOf(source)) selfFields.add(field);
		}
		for (const program of files) {
			if (leftOutFiles.has(program.filename)) continue;
			const { facts } = checked(program.code, program.filename, false);
			const written = new Set(facts.types.values());
			for (const { parameters, returns } of facts.signatures.values()) {
				for (const type of [returns, ...parameters]) written.add(type);
			}
			for (const fields of facts.classes.values()) {
				for (const type of fields.values()) written.add(type);
			}
			for (const type of written) {
				for (const held of type === null ? [] : boxedPointersIn(type)) {
					boxedTypes.add(held);
				}
			}
		}
		layOutClasses();
		for (const className of exposedClasses) {
			for (const member of familyOf(className)) exposedClasses.add(member);
		}
		for (const className of loadTimeClasses(files)) {
			if (programShared.has(className) && !classIds.has(className)) {
				programStatic.add(className);
			}
		}
		// Every file's literals before the memory is laid out, which the first file to read it does.
		for (const program of files) {
			placeFileLiterals(program.code, program.filename);
		}
		// `regexps.js` is compiled in when a program runs one, after the memory is laid out.
		if (programs.size > 0) {
			placeFileLiterals(fs.readFileSync(REGEXPS_FILE, "utf8"), REGEXPS_FILE);
		}
		/** @type {Record<string, Signature>} */
		let exports = {};
		// Dependencies first, as Node.js runs them: a file reads what it imports already lowered.
		for (const program of files) {
			if (leftOutFiles.has(program.filename)) continue;
			const started = starts.length;
			/** @type {Record<string, Signature>} */
			let lowered;
			try {
				lowered = lowerFile(
					program.code,
					program.file,
					program.filename,
					program.prefix,
					false
				);
			} catch (err) {
				// A file only a function requires, whose top-level code refuses, is left
				// out: a function requiring it refuses, which matters where it is reached.
				if (
					(!program.lazy && options.trial === undefined) ||
					!(err instanceof Error)
				) {
					throw err;
				}
				starts.length = started;
				leftOutFiles.set(program.filename, err.message.split("\n", 1)[0]);
				continue;
			}
			if (program.prefix === "") exports = lowered;
		}
		// What one lends was taken as given: compiled once more, knowing it.
		const lentLater = [...calledAhead].filter((key) => {
			const [where, name] = key.split("\0", 2);
			const theirs = lendersByFile.get(where);
			return theirs !== undefined && theirs.has(name);
		});
		if (lentLater.length > 0) throw new LendsLater(lentLater);
		if (options.trial !== undefined) {
			for (const { file: where, at, text } of checkStates(() => true).found) {
				const tried = options.trial.found.get(where);
				if (tried === undefined) continue;
				tried.refused.push({
					start: generics === null ? at : generics.placeOf(where, at),
					text
				});
			}
			const { calls } = options.trial;
			if (calls !== undefined) {
				for (const [where, prefix] of filePrefixes) {
					calls.files.set(prefix, where);
				}
				for (const [name, called] of effects) calls.calls.set(name, called);
				calls.always.push(...starts, ...valueFunctions);
				for (const [name, { own }] of stubs) {
					calls.refused.set(name, own.length === 0 ? "" : own[0].text);
				}
			}
			return {
				binary: new Uint8Array(),
				exports,
				functions: [],
				defaults,
				unexported,
				imports: hostImports,
				hostTypes: [],
				classes: sharedClasses,
				trapped: [],
				guarded: { holders: [], writers: [] }
			};
		}
		// An export's types are known: the checker refuses one that is not.
		for (const signature of Object.values(exports)) {
			share(/** @type {string} */ (signature.returns));
			for (const type of signature.parameters) {
				keptTypes.add(/** @type {string} */ (type));
				share(/** @type {string} */ (type));
			}
			if (exposure !== undefined) {
				externalTypes.push(String(signature.returns));
			}
		}
		const exposed =
			exposure === undefined
				? undefined
				: {
						classes: exposeClasses(),
						methods: exposeMethods(),
						lenders: lendersByFile,
						values: valueFunctions
					};
		if (usesNumerals) {
			lowerFile(
				fs.readFileSync(NUMERALS_FILE, "utf8"),
				"numerals.js",
				NUMERALS_FILE,
				NUMERALS_PREFIX,
				true
			);
			usesStrings = true;
		}
		if (usesMatches) {
			lowerFile(
				fs.readFileSync(MATCHES_FILE, "utf8"),
				"matches.js",
				MATCHES_FILE,
				MATCHES_PREFIX,
				true
			);
			usesRegexps = true;
			usesStrings = true;
		}
		// Before the arrays and the heap, which it uses.
		if (usesRegexps) {
			lowerFile(
				fs.readFileSync(REGEXPS_FILE, "utf8"),
				"regexps.js",
				REGEXPS_FILE,
				REGEXPS_PREFIX,
				true
			);
			usesLists = true;
			usesHeap = true;
		}
		if (usesLists) {
			lowerFile(
				fs.readFileSync(ARRAYS_FILE, "utf8"),
				"arrays.js",
				ARRAYS_FILE,
				ARRAYS_PREFIX,
				true
			);
			usesHeap = true;
		}
		if (usesTables) {
			lowerFile(
				fs.readFileSync(MAPS_FILE, "utf8"),
				"maps.js",
				MAPS_FILE,
				MAPS_PREFIX,
				true
			);
			usesHeap = true;
		}
		if (usesStrings) {
			lowerFile(
				fs.readFileSync(STRINGS_FILE, "utf8"),
				"strings.js",
				STRINGS_FILE,
				STRINGS_PREFIX,
				true
			);
			// What `instantiate` copies strings in and out with.
			module.addFunctionExport(
				`${STRINGS_PREFIX}stringNew`,
				"ironclad.stringNew"
			);
			module.addFunctionExport(
				`${STRINGS_PREFIX}stringRelease`,
				"ironclad.stringRelease"
			);
		}
		if (usesHeap) {
			lowerFile(
				fs.readFileSync(HEAP_FILE, "utf8"),
				"heap.js",
				HEAP_FILE,
				HEAP_PREFIX,
				true
			);
			module.addFunctionExport(
				`${HEAP_PREFIX}liveBlocks`,
				"ironclad.liveBlocks"
			);
		}
		// What `instantiate` lends a host's arrays with, and frees them once written back.
		if (usesLentArrays) {
			module.addFunctionExport(
				`${ARRAYS_PREFIX}arrayLend`,
				"ironclad.arrayLend"
			);
			module.addFunctionExport(
				`${ARRAYS_PREFIX}arrayReturn`,
				"ironclad.arrayReturn"
			);
		}
		events = [];
		addTypeOnlyBodies();
		if (usesToInt32) addToInt32(module, binaryen);
		if (usesArrayHelpers) addArrayHelpers(module, binaryen);
		if (usesFind) addFindHelpers(module, binaryen);
		if (usesScanClass) addScanClass(module, binaryen);
		// They call nothing, so their list ends before what is added next.
		events = [];
		// One start function: each file's top-level code, in the order Node.js runs it.
		if (starts.length === 1) {
			module.setStart(module.getFunction(starts[0]));
		} else if (starts.length > 1) {
			module.addFunction(
				"ironclad.startAll",
				binaryen.none,
				binaryen.none,
				[],
				module.block(
					null,
					starts.map((name) => module.call(name, [], binaryen.none))
				)
			);
			module.setStart(module.getFunction("ironclad.startAll"));
		}
		if (usesErrors) {
			module.addTag(ERROR_TAG, binaryen.i32, binaryen.none);
			module.addTagExport(ERROR_TAG, ERROR_TAG);
			// What `instantiate` reads of an error leaving an export, then releases.
			const { fields } =
				/** @type {{ fields: Map<string, { offset: number }> }} */ (
					layouts.get("Error")
				);
			for (const part of ["name", "message"]) {
				const reader = `ironclad.error.${part}`;
				module.addFunction(
					reader,
					binaryen.i32,
					binaryen.i32,
					[],
					module.i32.load(
						/** @type {{ offset: number }} */ (fields.get(part)).offset,
						4,
						module.local.get(0, binaryen.i32)
					)
				);
				module.addFunctionExport(reader, reader);
			}
			module.addFunction(
				"ironclad.error.release",
				binaryen.i32,
				binaryen.none,
				[],
				module.call(
					`${classPrefix("Error")}ironclad.drop.Error`,
					[module.local.get(0, binaryen.i32)],
					binaryen.none
				)
			);
			module.addFunctionExport(
				"ironclad.error.release",
				"ironclad.error.release"
			);
		}
		if (valueFunctions.length > 0 || callsTable) {
			module.addTable(TABLE, valueFunctions.length, valueFunctions.length);
			module.addActiveElementSegment(
				TABLE,
				`${TABLE}.functions`,
				valueFunctions,
				module.i32.const(0)
			);
		}
		for (const [name] of textLenders) {
			// A call that takes what it returns as a reference: it gives each one.
			if (
				lentCalls.get(name) !== namedCalls.get(name) ||
				valueFunctions.includes(name)
			) {
				textLenders.delete(name);
			}
		}
		// A call through the table may run any function of its signature.
		for (const name of new Set(valueFunctions)) {
			const found = module.getFunction(name);
			if (found === 0) continue;
			const { params, results } = binaryen.getFunctionInfo(found);
			const through = `${TABLE} ${params} ${results}`;
			const runs = effects.get(through) || [];
			effects.set(through, [...runs, name]);
		}
		// A dynamic function may call any export, so run what it runs.
		for (const name of externalNames) effects.set(name, exportedNames);
		// Each has effects of its own: none but the frees it calls.
		events = [];
		if (counted.length > 0) {
			addFunctionCounts(module, binaryen, keptClosures);
		}
		if (uncounted.length > 0) {
			module.addFunction(
				KEEPS,
				binaryen.none,
				binaryen.i64,
				[],
				module.unreachable()
			);
		}
		const { nested } = checkStates(() => true);
		events = [];
		addStateFrees(module, binaryen, [...stateStores.keys()], nested);
		for (const state of stateStores.keys()) {
			effects.set(`ironclad.state.free:${state}`, [
				`ironclad.state.drop:${state}`
			]);
		}
		addLoanFlags(module, binaryen, textLoans, textLenders, effects);
		addTableReads(module, binaryen, literalTables, effects, [
			...exportedNames,
			...starts,
			...valueFunctions
		]);
		for (const name of textReturners) {
			module.addGlobal(
				`ironclad.gives.${name}`,
				binaryen.i32,
				false,
				module.i32.const(textLenders.has(name) ? 0 : 1)
			);
		}
		// Only what the exports and the start function reach stays: a program links what it calls.
		module.runPasses(["remove-unused-module-elements"]);
		if (uncounted.length > 0 && module.getFunction(KEEPS) !== 0) {
			throw new KeepsClosure(
				uncounted
					.filter(({ owner }) => module.getFunction(owner) !== 0)
					.map(({ type }) => type)
			);
		}
		// A stub the exports or the start function still reach: its function is refused.
		// Each file one is in lists every function it stopped, as a stub hides what it calls.
		/** @type {Map<string, { start: number, text: string }[]>} */
		const reached = new Map();
		// Those the options let stay refused trap instead, and are listed.
		const allowed = new Set(options.stubs);
		/** @type {string[]} */
		const trapped = [];
		for (const [name, { file: where, name: written, found }] of stubs) {
			if (module.getFunction(name) === 0) continue;
			if (allowed.has(written)) trapped.push(written);
			else reached.set(where, found);
		}
		// A borrow a replacement ends, where the function holding it is reached.
		const runs = (/** @type {string} */ owner) =>
			module.getFunction(owner) !== 0;
		let borrows = checkStates(runs);
		/** @type {CompiledModule["guarded"]} */
		const guarded = { holders: [], writers: [] };
		if (borrows.found.length > 0 && externalNames.length > 0) {
			// A borrow only a dynamic function calling back ends is checked as it runs.
			const alone = checkStates(runs, true);
			const ended = borrows.conflicts.filter(({ event }) => event !== -1);
			const writers = exportsRunning(ended.flatMap(alone.writersOf));
			// What the collector runs cannot be refused.
			if (writers.every((name) => !name.startsWith("ironclad."))) {
				guarded.holders = exportsRunning(ended.map(({ loan }) => loan.owner));
				guarded.writers = writers;
				borrows = alone;
			}
		}
		for (const { file: where, at, text } of borrows.found) {
			const shown = /** @type {(at: number) => string} */ (placesOf.get(where))(
				0
			).replace(/:\d+:\d+$/, "");
			const known = reached.get(shown) || [];
			// One a borrow of the place itself is refused for there is said once.
			const code = text.slice(0, text.indexOf("]"));
			if (known.some((other) => other.text.startsWith(code))) continue;
			reached.set(shown, [...known, { start: at, text }]);
		}
		// A state nothing the program reaches gives a value of its own frees nothing.
		for (const [state, { owns }] of stateStores) {
			const free = `ironclad.state.free:${state}`;
			if (module.getFunction(free) === 0 || [...owns].some(runs)) continue;
			module.removeFunction(free);
			module.addFunction(free, binaryen.i32, binaryen.none, [], module.nop());
		}
		if (reached.size > 0) {
			// A table made by one is left out, if the program reads none of it: found
			// only now, so the program is built once more without it.
			const refusedTables = tableCalls.filter(({ calls }) => {
				const seen = new Set(calls);
				for (const name of seen) {
					const stub = stubs.get(name);
					if (stub !== undefined && !allowed.has(stub.name)) return true;
					for (const called of effects.get(name) || []) seen.add(called);
				}
				return false;
			});
			if (refusedTables.length > 0) {
				throw new RefusedTables(refusedTables.map(({ table }) => table));
			}
			throw new Error(
				[...reached]
					.flatMap(([where, found]) => {
						const originOf = /** @type {(at: number) => number} */ (
							originsOf.get(where)
						);
						return [...found]
							.sort(
								(a, b) =>
									originOf(a.start) - originOf(b.start) || a.start - b.start
							)
							.map(({ text }) => text);
					})
					.join("\n")
			);
		}
		// Binaryen's optimizer and the engines assume a valid module; Binaryen prints what is wrong.
		if (!module.validate()) {
			throw new Error(`${file}: ironclad built an invalid module`);
		}
		if (starts.length > 0 && hasMemory) keepStarted(module, binaryen);
		// Every module runs Binaryen's optimizer at -O3; its settings are global: set
		// for this module, then put back.
		const optimizeLevel = binaryen.getOptimizeLevel();
		const shrinkLevel = binaryen.getShrinkLevel();
		const alwaysInline = binaryen.getAlwaysInlineMaxSize();
		const flexibleInline = binaryen.getFlexibleInlineMaxSize();
		const lowMemoryUnused = binaryen.getLowMemoryUnused();
		binaryen.setOptimizeLevel(3);
		binaryen.setShrinkLevel(0);
		// Inlines string and array helpers too, and larger functions that call none,
		// which V8 leaves as calls: a parse makes millions. Higher limits only grow the module.
		binaryen.setAlwaysInlineMaxSize(36);
		binaryen.setFlexibleInlineMaxSize(150);
		// Binaryen keeps debug locations through its passes only while asked to.
		const debugInfo = binaryen.getDebugInfo();
		if (options.sourceMap) binaryen.setDebugInfo(true);
		try {
			// Each loan's flag first, so what is inlined is what is left of it.
			module.runPasses(["simplify-globals", "precompute-propagate", "vacuum"]);
			module.optimize();
			// Folds a field's offset into its load or store, as no pointer is near 2^32
			// to wrap round. FnOnce, at the end: throughout, compiling takes 1.6 times as long.
			binaryen.setLowMemoryUnused(true);
			module.runPasses([
				"optimize-added-constants",
				"optimize-instructions",
				"vacuum"
			]);
			threadBranches(module, binaryen);
		} finally {
			binaryen.setDebugInfo(debugInfo);
			binaryen.setOptimizeLevel(optimizeLevel);
			binaryen.setShrinkLevel(shrinkLevel);
			binaryen.setAlwaysInlineMaxSize(alwaysInline);
			binaryen.setFlexibleInlineMaxSize(flexibleInline);
			binaryen.setLowMemoryUnused(lowMemoryUnused);
		}
		/** @type {string[]} */
		const functions = [];
		for (let i = 0; i < module.getNumFunctions(); i++) {
			functions.push(
				binaryen.getFunctionInfo(module.getFunctionByIndex(i)).name
			);
		}
		// Binaryen copies the binary out of its own memory into a fresh buffer.
		/** @type {{ binary: Uint8Array, sourceMap: string | null }} */
		let emitted;
		if (options.sourceMap) {
			// Function names too, so a profile names what has no position.
			binaryen.setDebugInfo(true);
			try {
				emitted = module.emitBinary("ironclad.wasm.map");
			} finally {
				binaryen.setDebugInfo(debugInfo);
			}
		} else {
			if (options.keepNames) binaryen.setDebugInfo(true);
			try {
				emitted = { binary: module.emitBinary(), sourceMap: null };
			} finally {
				binaryen.setDebugInfo(debugInfo);
			}
		}
		const binary = /** @type {Uint8Array<ArrayBuffer>} */ (emitted.binary);
		return {
			...(emitted.sourceMap !== null && { sourceMap: emitted.sourceMap }),
			binary,
			exports,
			functions,
			defaults,
			unexported,
			imports: hostImports,
			hostTypes: [...hostTypes],
			classes: sharedClasses,
			trapped,
			guarded,
			...(exposed !== undefined && { exposed })
		};
	} finally {
		module.dispose();
	}
};

/**
 * @param {string} code the source
 * @param {string} file its name, for messages
 * @param {string=} filename its absolute path, to follow `@import` from
 * @param {CompileOptions=} options how to build it
 * @returns {Promise<CompiledModule>} the WebAssembly module and its exports
 */
const compile = async (
	code,
	file,
	filename = path.resolve(file),
	options = {}
) => {
	const { default: binaryen } = await import("binaryen");
	return withRedirects(options.redirects || new Map(), () => {
		forgetGenerics();
		const build = (/** @type {string} */ source) => {
			let given = options;
			// Built again, the program is the same: each file is checked once.
			/** @type {Checks} */
			const checks = new Map();
			for (;;) {
				try {
					return buildModule(binaryen, source, file, filename, given, checks);
				} catch (err) {
					if (err instanceof RefusedTables) {
						given = {
							...given,
							leftOutTables: new Set([
								...(given.leftOutTables || []),
								...err.tables
							])
						};
						continue;
					}
					if (err instanceof LendsLater) {
						given = {
							...given,
							lenders: new Set([...(given.lenders || []), ...err.lenders])
						};
						continue;
					}
					// Few programs keep a closure that captures: only those count function values.
					if (err instanceof KeepsClosure) {
						given = {
							...given,
							counts: [...(given.counts || []), ...err.types]
						};
						continue;
					}
					// Few programs reach what a function requires a file for: only those link it.
					if (
						given.linksReads !== undefined ||
						!(err instanceof Error) ||
						!err.message.includes(UNLINKED_READ)
					) {
						throw err;
					}
					given = { ...given, linksReads: true };
				}
			}
		};
		if (!isTypeScript(filename)) {
			readImportedTypes(code, filename);
			return withGenerics(() => build(code));
		}
		try {
			return withGenerics(() => build(convert(code, filename, true).code));
		} catch (err) {
			throw require("./typescript").namedFrom(err, file, filename);
		}
	});
};

// Two runs of bytes this close are one segment: a segment's own header costs as much.
const SEGMENT_GAP = 16;

/**
 * @param {Uint8Array} memory a memory
 * @returns {{ address: number, data: Uint8Array }[]} what of it is not zero
 */
const segmentsOf = (memory) => {
	/** @type {{ address: number, data: Uint8Array }[]} */
	const segments = [];
	let start = -1;
	let end = 0;
	for (let at = 0; at < memory.length; at++) {
		if (memory[at] === 0) continue;
		if (start !== -1 && at - end > SEGMENT_GAP) {
			segments.push({ address: start, data: memory.slice(start, end) });
			start = at;
		} else if (start === -1) {
			start = at;
		}
		end = at + 1;
	}
	if (start !== -1) {
		segments.push({ address: start, data: memory.slice(start, end) });
	}
	return segments;
};

/**
 * Runs the start function here, once, and keeps the memory and globals it
 * leaves as the module's own: engines compiled it at each start, 88 ms for the
 * HTML parser's tables. One that calls the host stays, as the host may differ.
 * @param {BinaryenModule} module a valid module with a start function
 * @param {Binaryen} binaryen the Binaryen module
 * @returns {void}
 */
const keepStarted = (module, binaryen) => {
	const PREFIX = "ironclad.started.";
	/** @type {{ name: string, type: number }[]} */
	const globals = [];
	for (let i = 0; i < module.getNumGlobals(); i++) {
		const {
			name,
			type,
			mutable,
			module: from
		} = binaryen.getGlobalInfo(module.getGlobalByIndex(i));
		if (mutable && !from) globals.push({ name, type });
	}
	// Read through a function: a NaN's payload, which tags a value, crosses as bits.
	for (const { name, type } of globals) {
		const isFloat = type === binaryen.f64;
		const value = module.global.get(name, type);
		module.addFunction(
			PREFIX + name,
			binaryen.none,
			isFloat ? binaryen.i64 : type,
			[],
			isFloat ? module.i64.reinterpret(value) : value
		);
		module.addFunctionExport(PREFIX + name, PREFIX + name);
	}
	/** @type {WebAssembly.Exports | undefined} */
	let started;
	try {
		const compiled = new WebAssembly.Module(
			/** @type {Uint8Array<ArrayBuffer>} */ (module.emitBinary())
		);
		/** @type {WebAssembly.Imports} */
		const host = {};
		for (const { module: from, name } of WebAssembly.Module.imports(compiled)) {
			if (host[from] === undefined) host[from] = {};
			host[from][name] = () => {
				throw new Error("the start function calls the host");
			};
		}
		started = new WebAssembly.Instance(compiled, host).exports;
	} catch (_err) {
		// It runs where the module starts, as before.
	}
	for (const { name, type } of globals) {
		const read = PREFIX + name;
		module.removeExport(read);
		module.removeFunction(read);
		if (started === undefined) continue;
		const value = /** @type {() => number | bigint} */ (started[read])();
		module.removeGlobal(name);
		module.addGlobal(
			name,
			type,
			true,
			constantOf(module, binaryen, type, value)
		);
	}
	if (started === undefined) return;
	const { buffer } = /** @type {WebAssembly.Memory} */ (started.memory);
	module.removeExport("memory");
	module.setMemory(
		buffer.byteLength / 65536,
		MAXIMUM_PAGES,
		"memory",
		segmentsOf(new Uint8Array(buffer)).map(({ address, data }) => ({
			offset: module.i32.const(address),
			data,
			passive: false
		}))
	);
	// Binaryen drops a start function that does nothing.
	const { name } = binaryen.getFunctionInfo(module.getStart());
	module.removeFunction(name);
	module.addFunction(name, binaryen.none, binaryen.none, [], module.nop());
};

/**
 * @param {BinaryenModule} module the module
 * @param {Binaryen} binaryen the Binaryen module
 * @param {number} type a global's type
 * @param {number | bigint} value its value, an `f64`'s as its bits
 * @returns {ExpressionRef} the constant
 */
const constantOf = (module, binaryen, type, value) => {
	if (type === binaryen.i32) return module.i32.const(Number(value));
	if (type === binaryen.i64) return module.i64.const(BigInt(value));
	return module.f64.const_bits(BigInt.asIntN(64, BigInt(value)));
};

/**
 * @param {JavascriptPath} site the path
 * @param {number} node a template element
 * @returns {string} its text, escapes read
 */
const templateText = (site, node) =>
	/** @type {{ cooked: string }} */ (site.value(node)).cooked;

/**
 * @param {JavascriptPath} site the path
 * @param {number} node a node the compiler does not handle
 * @returns {Refusal} the refusal
 */
const notSupportedAt = (site, node) =>
	new Refusal(
		`${NODE_TYPE_NAMES.get(site.type(node))} is not supported yet`,
		site.start(node)
	);

/**
 * @param {string[]} args the command line after the script
 * @returns {Promise<void>} once the module is written
 */
const main = async (args) => {
	/**
	 * @param {string} name a flag
	 * @returns {boolean} whether it was given, which is taken out
	 */
	const takes = (name) => {
		const index = args.indexOf(name);
		if (index !== -1) args.splice(index, 1);
		return index !== -1;
	};
	const isDynamic = takes("--dynamic");
	const isStrict = takes("--strict");
	const isReporting = takes("--report");
	// What may stay out of the strict part, a trap when called.
	const stubsIndex = args.indexOf("--stubs");
	const stubs =
		stubsIndex === -1 ? [] : (args.splice(stubsIndex, 2)[1] || "").split(",");
	const outputIndex = args.indexOf("-o");
	const input = args.find(
		(arg, index) => index !== outputIndex + 1 && arg !== "-o"
	);
	if (
		!input ||
		outputIndex === -1 ||
		!args[outputIndex + 1] ||
		(isDynamic && isStrict)
	) {
		throw new Error(
			"usage: compile.js [--strict | --dynamic] [--report] [--stubs <name,...>] <file> -o <module.wasm>"
		);
	}
	const file = path.resolve(input);
	const code = fs.readFileSync(file, "utf8");

	const { programUnits } = require("./dynamic/program");

	const units = await programUnits(
		file,
		isStrict ? "strict" : isDynamic ? "dynamic" : "automatic",
		{},
		stubs
	);
	/** @type {{ binary: Uint8Array, choices?: import("./dynamic/index.js").DynamicModule["choices"] }} */
	const { binary, choices } = units.some(({ isStrict }) => isStrict === false)
		? await require("./dynamic").compileDynamic(units, { stubs })
		: await compile(code, input, file, { stubs });
	if (isReporting) {
		const { formatChoices, formatOwned } = require("./dynamic/report");

		process.stdout.write(formatOwned(units));
		if (choices !== undefined) {
			process.stdout.write(`${formatChoices(choices)}\n`);
		}
	}
	fs.writeFileSync(path.resolve(args[outputIndex + 1]), binary);
};

module.exports = { compile, instantiate };

if (require.main === module) {
	main(process.argv.slice(2)).catch((err) => {
		console.error(err.message);
		process.exitCode = 1;
	});
}
