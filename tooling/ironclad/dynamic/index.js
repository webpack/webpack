/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Compiles plain JavaScript, without types, to WebAssembly: ironclad's dynamic
 * mode. The runtime and the library are compiled once a process; a program is
 * added to a copy of them.
 */

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const v8 = require("v8");
const { compile } = require("../compile");
const { HEAP_START } = require("../heap");
const { splitAutomatic } = require("./automatic");
const { planBoundary } = require("./boundary");
const { linkBoundary } = require("./crossings");
const { ProgramTypes } = require("./declared");
const { ProgramEmitter } = require("./emit");
const { inlineCalls } = require("./inline");
const { INTRINSICS } = require("./intrinsics");
const { callsAcross, dropKinds } = require("./kinds");
const { globalsOf, lowerProgram } = require("./lower");
const { optimizeModule, shapesOf } = require("./optimize");
const { asksForCalls, reach, takeApart, usesOf } = require("./reach");
const { fillOnUse } = require("./segments");
const { addSites } = require("./sites");

/** @typedef {import("binaryen").default.Module} BinaryenModule */
/** @import { Choice } from "./automatic.js" */
/** @import { Boundary } from "./boundary.js" */
/** @import { Binaryen, Kind, RuntimeLink, RuntimeSignature, WrittenProgram } from "./emit.js" */
/** @import { LoweredProgram, Unit } from "./lower.js" */
/** @import { LibraryParts, ProgramUses } from "./reach.js" */

/**
 * @typedef {object} DynamicModule
 * @property {Uint8Array<ArrayBuffer>} binary the WebAssembly
 * @property {Uint8Array<ArrayBuffer>=} library the runtime and the library, when the program is a module of its own
 * @property {Map<Unit, Choice[]>=} choices for each dynamic file, what became of its functions
 */

/**
 * @typedef {object} DynamicOptions
 * @property {boolean=} optimize whether Binaryen optimizes the program, at `-O3`; true by default
 * @property {boolean=} keepNames whether functions keep their names, for a profile
 * @property {boolean=} isSplit whether the program is a module of its own beside the library's, which compiles far faster and runs slower; false by default
 * @property {boolean=} keepSource whether `toString` of a function gives its source, which the program then holds; false by default
 * @property {string[]=} globals the globals the program has beside those it reaches, such as those of what its host gives it; it has all of them beside the library's module
 * @property {boolean=} assumesNames whether whatever the program asks of a built-in stands in its source by name, which a name it computes breaks; false by default
 * @property {boolean=} isSmall whether the program's functions take less room, and run slower outside their loops; false by default
 * @property {boolean=} hasShortMessages whether an error the language throws says only which of them it is, as `Failure 2`: its class stays, and the library's `errors.js` has what each number stands for; false by default
 * @property {boolean=} evaluates whether it is linked with what compiles and runs source text; by default when a file names the global `eval` or `Function`
 * @property {boolean=} tellsCalls whether what it did not catch and what stopped it tell where in its source; false by default
 * @property {string[]=} stubs functions of its strict files that `CompileOptions.stubs` lets stay refused: each traps when called
 * @property {string[]=} parts the other parts of the library it is linked with, of `PARTS`; by default those a file names
 */

const RUNTIME_FILE = path.join(__dirname, "runtime.js");
const LIBRARY = path.join(__dirname, "library");
const PARSER = path.join(__dirname, "../../../lib");
// What compiles source text at run time: the first file, then those of the
// A block's header: see `heap.js`.
const HEADER = 8;
// parser and the lowering that it reaches. The others they name are never loaded.
const EVALUATOR = fs.realpathSync(path.join(__dirname, "evaluator.js"));
const EVALUATOR_FILES = new Set(
	[
		EVALUATOR,
		path.join(__dirname, "bytecode.js"),
		path.join(__dirname, "intrinsics.js"),
		path.join(__dirname, "lower.js"),
		path.join(__dirname, "modules.js"),
		path.join(__dirname, "parse.js"),
		path.join(__dirname, "callees.js"),
		path.join(__dirname, "scopes.js"),
		path.join(PARSER, "javascript/data.js"),
		path.join(PARSER, "javascript/regexp.js"),
		path.join(PARSER, "javascript/syntax-core.js"),
		path.join(PARSER, "javascript/syntax-parser.js"),
		path.join(PARSER, "javascript/syntax-tokenizer.js"),
		path.join(PARSER, "javascript/syntax-tree-fields.js"),
		path.join(PARSER, "javascript/syntax.js"),
		path.join(PARSER, "util/memoize.js")
	].map((file) => fs.realpathSync(file))
);
const TABLE = "ironclad.dynamic.functions";
const TAG = "ironclad.dynamic.thrown";
// How many functions the table has room for: a module read back keeps its size.
const TABLE_SIZE = 65536;
const MEMORY = "memory";
// The functions of the table that run those made from strings, and those of
// other realms, and where `cells.js` keeps their places.
const INTERPRETED = "library:interpreted";
const CROSSING = "library:crossing";
const DYNAMIC_STATE = 352;
const INTERPRETER_PLACE = DYNAMIC_STATE + 272;
const CROSSING_PLACE = DYNAMIC_STATE + 276;
// The table of intrinsics in use, and whether it is another realm's.
const INTRINSICS_PLACE = DYNAMIC_STATE + 72;
const IS_ABROAD = DYNAMIC_STATE + 284;
// The literals the runtime reads itself, in the order `startKeys` takes them.
const KEYS = ["length", "name", "prototype", "constructor"];
// The runtime's functions the host calls: see `host.js`.
const HOST_FUNCTIONS = [
	"bigIntOfText",
	"bufferLength",
	"bytesOf",
	"callArray",
	"classOf",
	"dataOf",
	"defineData",
	"extraOf",
	"fromText",
	"get",
	"intrinsic",
	"liveCells",
	"collectAll",
	"newArray",
	"newBytes",
	"newObject",
	"newPlain",
	"ownKeys",
	"protect",
	"push",
	"setData",
	"setView",
	"stress",
	"textOf",
	"toKey",
	"toText",
	"unprotect",
	"useStack",
	"viewLength",
	"viewOffset"
];

// What the host has the library do, by the intrinsic holding it.
const HOOKS = [
	["RUN_JOBS", "runJobs"],
	["DESCRIBE", "describe"],
	["RUN_TIMERS", "runTimers"],
	["WATCH", "watch"]
];

// The parts of the library only some programs need, each the files called so or
// starting so, by what a program that needs it names.
const PARTS = new Map([
	["temporal", ["Temporal", "toTemporalInstant"]],
	["intl", ["Intl"]]
]);
// What compiles source text at run time, which is a part, too.
const EVALUATOR_PART = "evaluator";
// The files of those that `library/index.js` runs, where they are linked.
const ENTRIES = ["./temporal", "./intl", "./intl-methods", "./intl-temporal"];
// What only the parts above need, and more than one of them.
const SHARED = new Set(["rounding.js", "zones.js"]);

/** @type {Record<string, Kind>} */
const KINDS = {
	i64: "value",
	f64: "number",
	i32: "int",
	boolean: "bool",
	bool: "bool",
	void: "none"
};

/**
 * @param {string} type a type of the subset
 * @returns {Kind} what `emit.js` calls it
 */
const kindOf = (type) => {
	const kind = KINDS[type];
	if (kind === undefined) throw new Error(`no kind for \`${type}\``);
	return kind;
};

/**
 * Finds which functions of the runtime may call one of some others, by what
 * the text of each one names.
 * @param {string[]} from those others
 * @returns {Set<string>} their names, those among them
 */
const findCalling = (from) => {
	/** @type {Map<string, string[]>} */
	const calls = new Map();
	for (const file of [
		"arrays.js",
		"bigints.js",
		"buffers.js",
		"cells.js",
		"interpreter.js",
		"instances.js",
		"collections.js",
		"math.js",
		"regexps.js",
		"regexp-matcher.js",
		"regexp-results.js",
		"json.js",
		"objects.js",
		"operators.js",
		"quick.js",
		"runtime.js",
		"texts.js",
		"unicode.js"
	]) {
		const code = fs.readFileSync(path.join(__dirname, file), "utf8");
		const parts = code.split(/^function (\w+)\(/m);
		for (let i = 1; i < parts.length; i += 2) {
			calls.set(
				parts[i],
				[...parts[i + 1].matchAll(/\b(\w+)\(/g)].map(([, name]) => name)
			);
		}
	}
	const found = new Set(from);
	for (let size = 0; size !== found.size;) {
		size = found.size;
		for (const [name, called] of calls) {
			if (called.some((other) => found.has(other))) found.add(name);
		}
	}
	return found;
};

/** @type {Promise<Binaryen> | undefined} */
let loading;

/**
 * @returns {Promise<Binaryen>} Binaryen
 */
const loadBinaryen = () => {
	if (loading === undefined) {
		loading = import("binaryen").then(({ default: binaryen }) => binaryen);
	}
	return loading;
};

// How large a function with one caller may be to go into it. Without a limit
// every function goes into the one its value calls, and Binaryen then takes
// minutes over a large program, as it optimizes each again.
const ONE_CALLER_SIZE = 200;

/**
 * Runs something with Binaryen's settings changed, then puts them back.
 * @template T
 * @param {Binaryen} binaryen Binaryen
 * @param {{ debugInfo: boolean, optimize: number }} settings whether names are kept, and how much is optimized
 * @param {() => T} run what runs
 * @returns {T} what it returned
 */
const withSettings = (binaryen, { debugInfo, optimize }, run) => {
	const before = binaryen.getDebugInfo();
	const level = binaryen.getOptimizeLevel();
	const shrink = binaryen.getShrinkLevel();
	const oneCaller = binaryen.getOneCallerInlineMaxSize();
	binaryen.setDebugInfo(debugInfo);
	binaryen.setOptimizeLevel(optimize);
	binaryen.setShrinkLevel(0);
	binaryen.setOneCallerInlineMaxSize(ONE_CALLER_SIZE);
	try {
		return run();
	} finally {
		binaryen.setDebugInfo(before);
		binaryen.setOptimizeLevel(level);
		binaryen.setShrinkLevel(shrink);
		binaryen.setOneCallerInlineMaxSize(oneCaller);
	}
};

/**
 * Gives the runtime the two functions it leaves to the module it is part of.
 * @param {BinaryenModule} module the runtime's module
 * @param {Binaryen} binaryen Binaryen
 * @param {boolean} evaluates whether there may be other realms
 * @returns {void}
 */
const linkRuntime = (module, binaryen, evaluates) => {
	const { f64, i32, i64, none } = binaryen;
	module.addTag(TAG, i64, none);
	module.addTagExport(TAG, "thrown");
	// What only the host knows; a library calls each as `runtime.name(…)`.
	for (const [name, parameters, results] of /** @type {const} */ ([
		["print", i64, none],
		["now", none, binaryen.f64],
		["random", none, binaryen.f64],
		["zoneOffset", binaryen.f64, binaryen.f64],
		[
			"zoneUnit",
			binaryen.createType([binaryen.f64, binaryen.f64]),
			binaryen.f64
		],
		// What `library/node/` has of the system: see `systems.js`.
		["ask", binaryen.createType([f64, i32, i32]), f64],
		["takeAnswer", i32, none],
		["give", binaryen.createType([f64, i32, i32, i32, i32]), f64],
		["exit", f64, none],
		// What `library/stacks.js` has of the stack: see `traces.js`.
		["trace", f64, f64],
		["traceAt", f64, f64],
		["traceStop", binaryen.createType([f64, f64]), f64],
		["traceNumber", binaryen.createType([f64, f64]), f64],
		["traceText", binaryen.createType([f64, f64]), i64],
		[
			"zoneData",
			binaryen.createType([binaryen.f64, i64, binaryen.f64]),
			binaryen.f64
		]
	])) {
		module.addFunctionImport(`host.${name}`, "host", name, parameters, results);
		module.addFunctionExport(`host.${name}`, name);
	}
	// Whether the program can compile source text, for the library.
	module.addFunction(
		"library:canEvaluate",
		none,
		i32,
		[],
		module.i32.const(evaluates ? 1 : 0)
	);
	module.addFunctionExport("library:canEvaluate", "canEvaluate");
	const signature = binaryen.createType([i32, i64, i64, i32, i32]);
	/** @type {string[]} */
	const imports = [];
	for (let i = 0; i < module.getNumFunctions(); i++) {
		const info = binaryen.getFunctionInfo(module.getFunctionByIndex(i));
		if (info.module === "dynamic") imports.push(`${info.base} ${info.name}`);
	}
	for (const item of imports) {
		const [base, name] = item.split(" ", 2);
		module.removeFunction(name);
		if (base === "throwValue") {
			module.addFunction(
				name,
				i64,
				none,
				[],
				module.throw(TAG, [module.local.get(0, i64)])
			);
		} else {
			module.addFunction(
				name,
				signature,
				i64,
				[],
				module.call_indirect(
					TABLE,
					evaluates
						? module.if(
								module.i32.load(0, 4, module.i32.const(IS_ABROAD)),
								module.i32.load(0, 4, module.i32.const(CROSSING_PLACE)),
								module.i32.load(40, 4, module.local.get(0, i32))
							)
						: module.i32.load(40, 4, module.local.get(0, i32)),
					[
						module.local.get(0, i32),
						module.local.get(1, i64),
						module.local.get(2, i64),
						module.local.get(3, i32),
						module.local.get(4, i32)
					],
					signature,
					i64
				)
			);
		}
	}
};

/**
 * Adds the function that every one made from a string is at run time: it has
 * `interpreter.js` run the function's code, and go on where that catches what
 * was thrown.
 * @param {BinaryenModule} module the runtime's module
 * @param {Binaryen} binaryen Binaryen
 * @returns {void}
 */
const addInterpreted = (module, binaryen) => {
	const { i32, i64 } = binaryen;
	const names = exportedFunctions(module, binaryen);
	const call = (
		/** @type {string} */ name,
		/** @type {number[]} */ args,
		/** @type {number} */ type
	) => module.call(/** @type {string} */ (names.get(name)), args, type);
	const callee = () => module.local.get(0, i32);
	const receiver = () => module.local.get(1, i64);
	const count = () => module.local.get(3, i32);
	const args = () => module.local.get(4, i32);
	const frame = () => module.local.get(5, i32);
	const thrown = () => module.local.get(6, i64);
	module.addFunction(
		INTERPRETED,
		binaryen.createType([i32, i64, i64, i32, i32]),
		i64,
		[i32, i64],
		module.block(
			null,
			[
				module.if(
					module.i32.eqz(
						module.local.tee(
							5,
							call(
								"enterInterpreted",
								[
									callee(),
									receiver(),
									module.local.get(2, i64),
									count(),
									args()
								],
								i32
							),
							i32
						)
					),
					module.return(
						call(
							"startInterpreted",
							[callee(), receiver(), count(), args()],
							i64
						)
					)
				),
				module.loop(
					"again",
					module.block(null, [
						module.try(
							"",
							module.return(call("interpret", [frame()], i64)),
							[TAG],
							[
								module.block(null, [
									module.local.set(6, module.i64.pop()),
									module.if(
										module.i32.eqz(
											call("catchInterpreted", [frame(), thrown()], i32)
										),
										module.throw(TAG, [thrown()])
									)
								])
							]
						),
						module.br("again")
					])
				),
				module.unreachable()
			],
			i64
		)
	);
};

/**
 * @param {BinaryenModule} module a module
 * @param {Binaryen} binaryen Binaryen
 * @returns {Map<string, string>} the name of each function it exports, by the export's
 */
const exportedFunctions = (module, binaryen) => {
	/** @type {Map<string, string>} */
	const names = new Map();
	for (let i = 0; i < module.getNumExports(); i++) {
		const { kind, name, value } = binaryen.getExportInfo(
			module.getExportByIndex(i)
		);
		if (kind === binaryen.ExternalFunction) names.set(name, value);
	}
	return names;
};

/**
 * Adds what goes from one realm to another and back, whatever is thrown: the
 * function that those of other realms are called through, and `callWithin`.
 * @param {BinaryenModule} module the runtime's module
 * @param {Binaryen} binaryen Binaryen
 * @returns {void}
 */
const addCrossing = (module, binaryen) => {
	const { i32, i64, none } = binaryen;
	const names = exportedFunctions(module, binaryen);
	const call = (
		/** @type {string} */ name,
		/** @type {number[]} */ args,
		/** @type {number} */ type
	) => module.call(/** @type {string} */ (names.get(name)), args, type);
	const signature = binaryen.createType([i32, i64, i64, i32, i32]);
	const read = (/** @type {number} */ address) =>
		module.i32.load(0, 4, module.i32.const(address));
	/**
	 * @param {number} first the first of three locals: the realm to go back to, whether that is abroad, and what is given
	 * @param {number} enter what enters the realm
	 * @param {number} run what runs there
	 * @returns {number[]} what does both, then goes back
	 */
	const within = (first, enter, run) => {
		const back = () =>
			module.block(null, [
				module.i32.store(
					0,
					4,
					module.i32.const(INTRINSICS_PLACE),
					module.local.get(first, i32)
				),
				module.i32.store(
					0,
					4,
					module.i32.const(IS_ABROAD),
					module.local.get(first + 1, i32)
				)
			]);
		return [
			module.local.set(first, read(INTRINSICS_PLACE)),
			module.local.set(first + 1, read(IS_ABROAD)),
			enter,
			module.try(
				"",
				module.local.set(first + 2, run),
				[TAG],
				[
					module.block(null, [
						module.local.set(first + 2, module.i64.pop()),
						back(),
						module.throw(TAG, [module.local.get(first + 2, i64)])
					])
				]
			),
			back(),
			module.return(module.local.get(first + 2, i64))
		];
	};
	const callee = () => module.local.get(0, i32);
	const run = () =>
		module.call_indirect(
			TABLE,
			call("functionIndex", [callee()], i32),
			[
				callee(),
				module.local.get(1, i64),
				module.local.get(2, i64),
				module.local.get(3, i32),
				module.local.get(4, i32)
			],
			signature,
			i64
		);
	const realm = () => call("homeOf", [callee()], i32);
	module.addFunction(
		CROSSING,
		signature,
		i64,
		[i32, i32, i64],
		module.block(
			null,
			[
				module.if(
					module.i32.eq(realm(), read(INTRINSICS_PLACE)),
					module.return(run())
				),
				...within(5, call("enterRealm", [realm()], none), run()),
				module.unreachable()
			],
			i64
		)
	);
	module.addFunction(
		"library:callWithin",
		binaryen.createType([i32, i64, i64]),
		i64,
		[i32, i32, i64],
		module.block(
			null,
			[
				...within(
					3,
					module.block(null, [
						module.i32.store(
							0,
							4,
							module.i32.const(INTRINSICS_PLACE),
							module.local.get(0, i32)
						),
						module.i32.store(
							0,
							4,
							module.i32.const(IS_ABROAD),
							module.i32.const(0)
						)
					]),
					call(
						"callArray",
						[
							module.local.get(1, i64),
							// Which nothing reads there.
							module.local.get(1, i64),
							module.local.get(2, i64)
						],
						i64
					)
				),
				module.unreachable()
			],
			i64
		)
	);
};

/**
 * Adds a program's functions to a module that has the runtime.
 * @param {BinaryenModule} module the module
 * @param {Binaryen} binaryen Binaryen
 * @param {LoweredProgram} program the program
 * @param {{ units: Unit[], first: number, prefix: string, tableBase: number, signatures: Map<string, RuntimeSignature>, isSplit: boolean, base: number | undefined, cold: number, isPlain?: boolean, hasSites?: boolean }} options its files, the place of the first one among all, what its names start with, where its functions go in the table, the runtime's signatures, whether that is another module, where its values are when that is fixed, how many functions are cold, whether it is not optimized and whether it notes where its calls stand
 * @returns {{ start: string, end: number, emitter: WrittenProgram }} the function that starts it, where its values end, and what wrote it
 */
const addProgram = (
	module,
	binaryen,
	program,
	{
		units,
		first,
		prefix,
		tableBase,
		signatures,
		isSplit,
		base,
		cold,
		isPlain = false,
		hasSites = false
	}
) => {
	const { i32, i64, none } = binaryen;
	const names = isSplit ? new Map() : exportedFunctions(module, binaryen);
	const hasInterpreter = module.getFunction(INTERPRETED) !== 0 && first === 0;
	if (first === 0) {
		names.set("callWithin", "library:callWithin");
		names.set("makeRealm", "library:makeRealm");
	}
	const typeOf = (/** @type {Kind} */ kind) =>
		kind === "value"
			? i64
			: kind === "number"
				? binaryen.f64
				: kind === "none"
					? none
					: i32;
	/** @type {RuntimeLink} */
	const runtime = {
		signatures,
		nameOf: (name) => {
			const known = names.get(name);
			if (known !== undefined) return known;
			const signature = signatures.get(name);
			if (!isSplit || signature === undefined) {
				throw new Error(`the runtime has no ${name}`);
			}
			module.addFunctionImport(
				name,
				"library",
				name,
				binaryen.createType(signature.parameters.map(typeOf)),
				typeOf(signature.returns)
			);
			names.set(name, name);
			return name;
		}
	};
	const emitter = new ProgramEmitter(module, binaryen, program, runtime, {
		prefix,
		table: TABLE,
		tag: TAG,
		memory: MEMORY,
		tableBase,
		base,
		isShared: hasInterpreter,
		isPlain,
		hasSites,
		cold
	});
	const literals = emitter.emit();
	module.addActiveElementSegment(
		TABLE,
		`${prefix}functions`,
		[
			...emitter.tableFunctions(),
			...(hasInterpreter ? [INTERPRETED, CROSSING] : [])
		],
		module.i32.const(tableBase)
	);
	const call = (
		/** @type {string} */ name,
		/** @type {number[]} */ args,
		/** @type {number} */ type
	) => module.call(runtime.nameOf(name), args, type);
	const nothing = () => emitter.word(BigInt("0x7ff4000000000001"));
	const entry = (/** @type {number} */ index) =>
		call(
			"newFunction",
			[
				module.i32.const(index + tableBase),
				module.i32.const(0),
				nothing(),
				module.i32.const(0),
				module.i32.const(0)
			],
			i64
		);
	const isLibrary = first === 0;
	/** @type {number[]} */
	const steps = [];
	const end = base === undefined ? 0 : (base + emitter.size() + 15) & -16;
	if (isLibrary) {
		steps.push(
			call(
				"reserve",
				[module.i32.const(base || 0), module.i32.const(end)],
				none
			),
			call("start", [], none)
		);
	}
	if (hasInterpreter) {
		for (const [i, address] of [INTERPRETER_PLACE, CROSSING_PLACE].entries()) {
			steps.push(
				module.i32.store(
					0,
					4,
					module.i32.const(address),
					module.i32.const(tableBase + program.functions.length + i)
				)
			);
		}
	}
	steps.push(module.call(literals, [], none));
	// What fills a realm: the first one's, and any other's.
	/** @type {number[]} */
	const fill = [];
	if (isLibrary) {
		fill.push(call("startKeys", [module.i32.const(base || 0)], none));
	}
	const run = (/** @type {number} */ index) =>
		module.drop(
			call(
				"callArray",
				[
					entry(index),
					// A script's `this` is the global object, in strict mode too.
					call("intrinsic", [module.i32.const(INTRINSICS.GLOBAL_OBJECT)], i64),
					call("newArray", [module.i32.const(0), module.i32.const(0)], i64)
				],
				i64
			)
		);
	const hook = (/** @type {string} */ name, /** @type {number[]} */ args) =>
		call(
			"callHook",
			[
				module.i32.const(INTRINSICS[name]),
				module.i32.const(args.length),
				...args,
				...Array.from({ length: 4 - args.length }, nothing)
			],
			i64
		);
	const place = (/** @type {number} */ i) =>
		module.i64.reinterpret(module.f64.const(first + i));
	/** @type {number[]} */
	const requires = [];
	/** @type {number[]} */
	const globals = [];
	if (program.sources !== -1) fill.push(run(program.sources));
	// Whatever runs first may import any of the modules.
	if (program.linker !== -1) fill.push(run(program.linker));
	for (const [i, unit] of units.entries()) {
		if (unit.goal === "module") {
			const own = module.i64.reinterpret(module.f64.const(i));
			if (!unit.isImported) {
				requires.push(module.drop(hook("RUN_MODULES", [own])));
			}
			// For a file that requires it.
			fill.push(module.drop(hook("REGISTER_MODULE", [place(i), own])));
			continue;
		}
		// The library's first file makes what the others are registered with.
		if (unit.goal !== "commonjs" || (isLibrary && i === 0)) {
			fill.push(run(program.entries[i]));
			continue;
		}
		const name = program.strings.indexOf(unit.file);
		fill.push(
			module.drop(
				hook("REGISTER", [
					place(i),
					entry(program.entries[i]),
					...(isLibrary || name === -1
						? []
						: [module.i64.load(name * 8, 8, emitter.baseAt())])
				])
			)
		);
		if (unit.isEager) {
			globals.push(module.drop(hook("REQUIRE", [place(i)])));
		} else if (requires.length === 0) {
			requires.push(
				call(
					"setIntrinsic",
					[
						module.i32.const(INTRINSICS.PROGRAM_EXPORTS),
						hook("REQUIRE", [
							place(i),
							emitter.word(BigInt("0x7ff3000000000001"))
						])
					],
					none
				)
			);
		}
	}
	const start = `${prefix}run`;
	const filled = `${prefix}fill`;
	module.addFunction(
		filled,
		none,
		none,
		[],
		module.block(null, [...fill, ...globals, ...requires])
	);
	module.addFunction(
		start,
		none,
		none,
		[],
		module.block(null, [...steps, module.call(filled, [], none)])
	);
	if (isLibrary) {
		// For a program that is its own module, as a test's host may be.
		for (const name of ["callWithin", "makeRealm"]) {
			module.addFunctionExport(`library:${name}`, name);
		}
	}
	if (isLibrary && !hasInterpreter) {
		// Nothing calls them without the evaluator.
		for (const [name, parameters, results] of /** @type {const} */ ([
			["callWithin", binaryen.createType([i32, i64, i64]), i64],
			["makeRealm", i32, i32]
		])) {
			module.addFunction(
				`library:${name}`,
				parameters,
				results,
				[],
				module.unreachable()
			);
		}
	}
	if (hasInterpreter) {
		const read = (/** @type {number} */ address) =>
			module.i32.load(0, 4, module.i32.const(address));
		module.addFunction(
			"library:makeRealm",
			i32,
			i32,
			[i32, i32],
			module.block(
				null,
				[
					module.local.set(1, read(INTRINSICS_PLACE)),
					module.local.set(2, read(IS_ABROAD)),
					module.local.set(
						0,
						call("newRealm", [module.local.get(0, i32)], i32)
					),
					module.call(filled, [], none),
					...[INTRINSICS_PLACE, IS_ABROAD].map((address, i) =>
						module.i32.store(
							0,
							4,
							module.i32.const(address),
							module.local.get(i + 1, i32)
						)
					),
					module.local.get(0, i32)
				],
				i32
			)
		);
	}
	return { start, end, emitter };
};

/**
 * Exports a function of the library the host calls: one that runs the jobs a
 * program left, or writes what a program threw.
 * @param {BinaryenModule} module the library's module
 * @param {Binaryen} binaryen Binaryen
 * @param {string} hook the intrinsic holding it
 * @param {string} name the export's name; it takes a value and gives one
 * @returns {void}
 */
const addHook = (module, binaryen, hook, name) => {
	const { i64 } = binaryen;
	const value = () => module.local.get(0, i64);
	module.addFunction(
		`library:${name}`,
		i64,
		i64,
		[],
		module.call(
			/** @type {string} */ (
				exportedFunctions(module, binaryen).get("callHook")
			),
			[
				module.i32.const(INTRINSICS[hook]),
				module.i32.const(1),
				value(),
				value(),
				value(),
				value()
			],
			i64
		)
	);
	module.addFunctionExport(`library:${name}`, name);
};

/**
 * Adds the library's functions to a module that has the runtime, and exports
 * what starts it and what the host calls.
 * @param {BinaryenModule} module the module
 * @param {Binaryen} binaryen Binaryen
 * @param {LoweredProgram} program the library
 * @param {Unit[]} units its files
 * @param {Map<string, RuntimeSignature>} signatures the runtime's signatures
 * @param {number} base where its values in memory start
 * @returns {number} where they end
 */
const addLibrary = (module, binaryen, program, units, signatures, base) => {
	const { start, end } = addProgram(module, binaryen, program, {
		units,
		first: 0,
		prefix: "library:",
		tableBase: 0,
		signatures,
		isSplit: false,
		base,
		// The evaluator's own files are a parser, which is all but cold.
		cold: program.entries[units.filter((unit) => unit.isLibrary).length - 1] + 1
	});
	module.addFunctionExport(start, "startLibrary");
	for (const [hook, name] of HOOKS) addHook(module, binaryen, hook, name);
	return end;
};

/**
 * What the library is once compiled.
 * @typedef {object} Library
 * @property {Uint8Array} binary the runtime and the library, its functions named
 * @property {Map<string, RuntimeSignature>} signatures the runtime's functions
 * @property {number} functions how many functions of the table it takes
 * @property {number} units how many files it has
 * @property {number} base where its values in memory start, with the whole library or a part
 * @property {number} statics where those of the whole library end
 * @property {Uint8Array} runtime the runtime alone, for a program with only what it reaches of the library
 * @property {LibraryParts=} parts what the library is made of, for that; none with the evaluator, which may ask for any of it
 */

/**
 * @typedef {Pick<Library, "units" | "parts">} LibraryMakeup
 */

// For a program that has only what it reaches of the library.
const NO_LIBRARY = { binary: new Uint8Array(), functions: 0, statics: 0 };

// Each library, by the parts it has.
/** @type {Map<string, Promise<Library>>} */
const building = new Map();

/**
 * @param {number} first the place of the evaluator's first file among the library's
 * @returns {Promise<Unit[]>} the evaluator's files
 */
const evaluatorUnits = async (first) => {
	const { graphOf } = require("./graph");

	const files = await graphOf([EVALUATOR], {
		isWanted: (file) => EVALUATOR_FILES.has(file)
	});
	/** @type {Unit[]} */
	const units = [];
	// The files grow as their requests are read, and are read in that order.
	for (const { code, file, requests } of files) {
		/** @type {Map<string, number>} */
		const requires = new Map();
		for (const { request, target } of requests) {
			if (typeof target === "string") continue;
			let place = files.indexOf(target);
			if (place === -1) place = files.push(target) - 1;
			requires.set(request, first + place);
		}
		units.push({
			code,
			file: `evaluator/${path.basename(file)}`,
			goal: "commonjs",
			requires
		});
	}
	return units;
};

/**
 * @param {string} name a file of the library
 * @returns {string[]} the parts it belongs to, each of which has to be linked; none for what every program has
 */
const partsOf = (name) =>
	name
		.slice(0, -3)
		.split("-")
		.filter((part) => PARTS.has(part));

/**
 * @param {string[]} parts the parts it has
 * @returns {string[]} the names of the library's files: `start.js`, then `index.js`, then the others
 */
const libraryNames = (parts) => {
	const files = fs.readdirSync(LIBRARY).filter((name) => {
		if (!name.endsWith(".js")) return false;
		if (SHARED.has(name)) return parts.some((part) => PARTS.has(part));
		return partsOf(name).every((part) => parts.includes(part));
	});
	files.sort();
	return [
		"start.js",
		"index.js",
		...files.filter((name) => name !== "start.js" && name !== "index.js")
	];
};

/**
 * @param {string[]} parts the parts it has
 * @returns {Promise<Unit[]>} the library's files, in the order of `libraryNames`, then the evaluator's
 */
const libraryUnits = async (parts) => {
	const evaluates = parts.includes(EVALUATOR_PART);
	const ordered = libraryNames(parts);
	/** @type {Map<string, number>} */
	const requires = new Map(
		ordered.map((name, i) => [`./${name.slice(0, -3)}`, i])
	);
	if (evaluates) requires.set("../evaluator", ordered.length);
	return [
		...ordered.map((name) => ({
			// `index.js` requires what every program has, then its parts.
			code: [
				fs.readFileSync(path.join(LIBRARY, name), "utf8"),
				...(name === "index.js"
					? ENTRIES.filter((entry) => requires.has(entry)).map(
							(entry) => `require("${entry}");`
						)
					: [])
			].join("\n"),
			file: `library/${name}`,
			goal: /** @type {const} */ ("commonjs"),
			isLibrary: true,
			requires
		})),
		...(evaluates ? await evaluatorUnits(ordered.length) : [])
	];
};

/**
 * @param {Uint8Array} binary the runtime
 * @returns {number} where its heap starts, past what it lays out itself: the first word of its memory, `0` when it lays out nothing
 */
const heapStart = (binary) => {
	const module = new WebAssembly.Module(
		/** @type {Uint8Array<ArrayBuffer>} */ (binary)
	);
	/** @type {WebAssembly.Imports} */
	const imports = {};
	for (const { module: from, name } of WebAssembly.Module.imports(module)) {
		if (imports[from] === undefined) imports[from] = {};
		imports[from][name] = () => 0;
	}
	const { memory } = new WebAssembly.Instance(module, imports).exports;
	const { buffer } = /** @type {WebAssembly.Memory} */ (memory);
	return new DataView(buffer).getInt32(0, true) || HEAP_START;
};

/**
 * What a library is added to.
 * @typedef {object} Runtime
 * @property {Uint8Array} runtime its module, its functions named
 * @property {Map<string, RuntimeSignature>} signatures its functions
 * @property {number} base where the library's values in memory start
 * @property {Set<string>=} across the functions of it that strict files call, themselves or to cross, when there are some
 */

/**
 * Compiles the runtime.
 * @param {boolean} evaluates whether the evaluator is part of it
 * @param {Boundary=} boundary the strict files compiled with them
 * @returns {Promise<Runtime>} them
 */
const buildRuntime = async (evaluates, boundary) => {
	const binaryen = await loadBinaryen();
	const compiled =
		boundary === undefined
			? await compile(
					fs.readFileSync(RUNTIME_FILE, "utf8"),
					RUNTIME_FILE,
					RUNTIME_FILE,
					{ keepNames: true }
				)
			: await compile(
					boundary.code,
					path.basename(boundary.filename),
					boundary.filename,
					{
						keepNames: true,
						redirects: boundary.redirects,
						exposure: boundary.exposure,
						stubs: boundary.adapters,
						...(boundary.careful.size > 0 && { careful: boundary.careful })
					}
				);
	const { binary, exports } = compiled;
	const collecting = findCalling(["callFunction"])
		.add("collect")
		.add("collectAll");
	const throwing = findCalling(["callFunction", "throwValue"]);
	/** @type {Map<string, RuntimeSignature>} */
	const signatures = new Map();
	for (const [name, { parameters, returns }] of Object.entries(exports)) {
		if (name.startsWith("strict$")) continue;
		signatures.set(name, {
			parameters: parameters.map((type) => kindOf(String(type))),
			returns: kindOf(String(returns)),
			collects: collecting.has(name),
			throws: throwing.has(name)
		});
	}
	signatures.set("print", {
		parameters: ["value"],
		returns: "none",
		collects: false
	});
	for (const name of ["now", "random"]) {
		signatures.set(name, {
			parameters: [],
			returns: "number",
			collects: false
		});
	}
	signatures.set("zoneOffset", {
		parameters: ["number"],
		returns: "number",
		collects: false
	});
	signatures.set("zoneUnit", {
		parameters: ["number", "number"],
		returns: "number",
		collects: false
	});
	for (const [name, parameters, returns] of /** @type {const} */ ([
		["ask", ["number", "int", "int"], "number"],
		["takeAnswer", ["int"], "none"],
		["give", ["number", "int", "int", "int", "int"], "number"],
		["exit", ["number"], "none"],
		["trace", ["number"], "number"],
		["traceAt", ["number"], "number"],
		["traceStop", ["number", "number"], "number"],
		["traceNumber", ["number", "number"], "number"],
		["traceText", ["number", "number"], "value"]
	])) {
		signatures.set(name, {
			parameters: [...parameters],
			returns,
			collects: false
		});
	}
	signatures.set("zoneData", {
		parameters: ["number", "value", "number"],
		returns: "number",
		collects: false
	});
	signatures.set("makeRealm", {
		parameters: ["int"],
		returns: "int",
		collects: true
	});
	signatures.set("canEvaluate", {
		parameters: [],
		returns: "bool",
		collects: false
	});
	signatures.set("callWithin", {
		parameters: ["int", "value", "value"],
		returns: "value",
		collects: true
	});
	const module = withSettings(
		binaryen,
		{ debugInfo: true, optimize: 0 },
		() => {
			const read = binaryen.readBinary(binary);
			try {
				return binaryen.parseText(fillOnUse(read.emitText()));
			} finally {
				read.dispose();
			}
		}
	);
	try {
		module.setFeatures(features(binaryen, boundary));
		module.addTable(TABLE, TABLE_SIZE, TABLE_SIZE);
		linkRuntime(module, binaryen, evaluates);
		if (evaluates) {
			addInterpreted(module, binaryen);
			addCrossing(module, binaryen);
		}
		if (boundary !== undefined) {
			for (const [name, signature] of linkBoundary(
				module,
				binaryen,
				boundary,
				TAG,
				compiled
			)) {
				signatures.set(name, signature);
			}
		}
		return {
			...(boundary !== undefined && { across: callsAcross(module.emitText()) }),
			runtime: withSettings(binaryen, { debugInfo: true, optimize: 0 }, () =>
				module.emitBinary()
			),
			signatures,
			base: heapStart(binary) + HEADER
		};
	} finally {
		module.dispose();
	}
};

/**
 * @param {string[]} linked the parts of the library it has
 * @returns {Promise<{ units: Unit[], program: LoweredProgram, parts: LibraryParts | undefined }>} the library's files, lowered, and what they are made of
 */
const lowerLibrary = async (linked) => {
	const units = await libraryUnits(linked);
	/** @type {LibraryParts | undefined} */
	let parts;
	const program = lowerProgram(
		units,
		KEYS,
		false,
		linked.includes(EVALUATOR_PART)
			? undefined
			: (parsed, lowered) => {
					parts = takeApart(
						parsed,
						units.map(({ file }) => path.basename(file)),
						lowered
					);
				}
	);
	return { units, program, parts };
};

/**
 * Compiles the runtime and the library.
 * @param {string[]} linked the parts of the library it has
 * @param {Boundary=} boundary the strict files compiled with them
 * @returns {Promise<Library>} them
 */
const buildLibrary = async (linked, boundary) => {
	const evaluates = linked.includes(EVALUATOR_PART);
	const binaryen = await loadBinaryen();
	const { runtime, signatures, base } = await buildRuntime(evaluates, boundary);
	const { units, program, parts } = await lowerLibrary(linked);
	const module = binaryen.readBinary(runtime);
	try {
		module.setFeatures(features(binaryen, boundary));
		const end = addLibrary(module, binaryen, program, units, signatures, base);
		module.addTableExport(TABLE, "table");
		if (!module.validate()) {
			throw new Error("the dynamic library is not valid WebAssembly");
		}
		return withSettings(binaryen, { debugInfo: true, optimize: 3 }, () => {
			optimizeModule(module, binaryen, { isLibrary: true });
			return {
				binary: addSites(module.emitBinary(), "", null, true),
				signatures,
				functions: program.functions.length + (evaluates ? 2 : 0),
				units: units.length,
				runtime,
				parts,
				base,
				statics: end
			};
		});
	} finally {
		module.dispose();
	}
};

/**
 * @param {Binaryen} binaryen Binaryen
 * @param {Boundary=} boundary the strict files among a program's, whose function values have a table of their own
 * @returns {number} the features of WebAssembly dynamic code uses, as `compile.js` does
 */
const features = (binaryen, boundary) =>
	(boundary === undefined ? 0 : binaryen.Features.ReferenceTypes) |
	binaryen.Features.MVP |
	binaryen.Features.MutableGlobals |
	binaryen.Features.NontrappingFPToInt |
	binaryen.Features.BulkMemory |
	binaryen.Features.BulkMemoryOpt |
	binaryen.Features.SIMD128 |
	binaryen.Features.SignExt |
	binaryen.Features.ExceptionHandling;

/**
 * @param {string} kind what is kept: `library`, or what a program's strict files are compiled with
 * @param {string[]} parts the parts of the library it has
 * @param {string=} key what else decides it
 * @returns {string} where what was built from the sources as they are is kept
 */
const builtCache = (kind, parts, key = "") => {
	const hash = crypto.createHash("sha256").update(key);
	const compiler = path.join(__dirname, "..");
	for (const directory of [compiler, __dirname]) {
		for (const name of fs.readdirSync(directory).sort()) {
			if (!name.endsWith(".js")) continue;
			hash.update(name).update(fs.readFileSync(path.join(directory, name)));
		}
	}
	hash.update(require("binaryen/package.json").version);
	const files = [
		...libraryNames(parts).map((name) => path.join(LIBRARY, name)),
		...(parts.includes(EVALUATOR_PART) ? EVALUATOR_FILES : [])
	];
	for (const file of files) {
		hash.update(path.basename(file)).update(fs.readFileSync(file));
	}
	return path.join(
		compiler,
		"../../node_modules/.cache/ironclad",
		`${[kind, ...parts].join("+")}-${hash.digest("hex").slice(0, 32)}`
	);
};

// How many programs' strict files are kept as they were compiled.
const MOST_KEPT = 4;

/**
 * Reads what a process before this one built from the same sources.
 * @template T
 * @param {string} file where it is kept
 * @param {() => Promise<T>} build builds it
 * @param {number=} most how many of its kind are kept, the newest ones
 * @returns {Promise<T>} it, built and kept when there is none
 */
const readOrBuild = async (file, build, most = 1) => {
	try {
		return v8.deserialize(fs.readFileSync(file));
	} catch (_err) {
		// None yet, or one that cannot be read.
	}
	const built = await build();
	const directory = path.dirname(file);
	try {
		fs.mkdirSync(directory, { recursive: true });
		// Renamed into place, so no reader sees half of it.
		const [kind] = path.basename(file).split("-", 1);
		const known = fs
			.readdirSync(directory)
			.filter((name) => name.startsWith(`${kind}-`))
			.map((name) => path.join(directory, name))
			.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
		for (const name of known.slice(most - 1)) fs.unlinkSync(name);
		const written = `${file}.${process.pid}`;
		fs.writeFileSync(written, v8.serialize(built));
		fs.renameSync(written, file);
	} catch (_err) {
		// Without the cache the next process builds it again.
	}
	return built;
};

/**
 * @param {string[]=} parts the parts it has, as `usedParts` gives them
 * @returns {Promise<Library>} the library, compiled the first time
 */
const loadLibrary = (parts = []) => {
	const key = parts.join("+");
	let library = building.get(key);
	if (library === undefined) {
		library = readOrBuild(builtCache("library", parts), () =>
			buildLibrary(parts)
		);
		building.set(key, library);
	}
	return library;
};

// What each library is made of, by the parts it has.
/** @type {Map<string, Promise<LibraryMakeup>>} */
const makeups = new Map();

/**
 * @param {string[]} parts the parts of the library it has
 * @returns {Promise<LibraryMakeup>} what a library is made of, for a program that is compiled with a runtime of its own
 */
const loadMakeup = (parts) => {
	const key = parts.join("+");
	let makeup = makeups.get(key);
	if (makeup === undefined) {
		makeup = readOrBuild(builtCache("makeup", parts), async () => {
			const { units, parts: made } = await lowerLibrary(parts);
			return { units: units.length, parts: made };
		});
		makeups.set(key, makeup);
	}
	return makeup;
};

// The last library with strict files of a program's own, by what decided it.
/** @type {{ key: string, library: Promise<Library> } | undefined} */
let mixed;

/**
 * @param {Boundary} boundary the strict files of a program
 * @param {string[]} parts the parts of the library it has
 * @returns {Promise<Library>} the library compiled with them, kept until others are
 */
const loadMixedLibrary = (boundary, parts) => {
	const key = `${parts.join("+")} ${boundary.key}`;
	if (mixed === undefined || mixed.key !== key) {
		mixed = {
			key,
			library: readOrBuild(
				builtCache("mixed", parts, key),
				() => buildLibrary(parts, boundary),
				MOST_KEPT
			)
		};
	}
	return mixed.library;
};

// The same of the runtime alone.
/** @type {{ key: string, runtime: Promise<Runtime> } | undefined} */
let mixedRuntime;

/**
 * @param {Boundary} boundary the strict files of a program
 * @returns {Promise<Runtime>} the runtime compiled with them, kept until others are
 */
const loadMixedRuntime = (boundary) => {
	const { key } = boundary;
	if (mixedRuntime === undefined || mixedRuntime.key !== key) {
		mixedRuntime = {
			key,
			runtime: readOrBuild(
				builtCache("runtime", [], key),
				() => buildRuntime(false, boundary),
				MOST_KEPT
			)
		};
	}
	return mixedRuntime.runtime;
};

// Those for errors both sides may have, which most programs have none of.
const SHARED_ERROR_PLACES = new Set([
	"STRICT_CHANGED",
	"STRICT_CROSSED",
	"STRICT_DESCRIBE"
]);

/**
 * @param {Unit[]} units a program's files
 * @param {Boundary | undefined} boundary the strict ones among them
 * @returns {string[]} the intrinsics that what is around the program reads
 */
const placesOf = (units, boundary) => {
	const places = ["DESCRIBE"];
	if (units.some(({ goal }) => goal === "module")) {
		places.push("REGISTER_MODULE", "RUN_MODULES");
	}
	if (boundary !== undefined) {
		for (const name of Object.keys(INTRINSICS)) {
			if (
				name.startsWith("STRICT_") &&
				(boundary.sharesErrors || !SHARED_ERROR_PLACES.has(name))
			) {
				places.push(name);
			}
		}
	}
	return places;
};

/**
 * Takes a library another process compiled.
 * @param {Library} library what `loadLibrary` gave there
 * @param {string[]=} parts what that was given
 * @returns {void}
 */
const useLibrary = (library, parts = []) => {
	building.set(parts.join("+"), Promise.resolve(library));
};

/**
 * @param {string} code a file's source
 * @returns {boolean} whether it seems to give a method a locale or its options, which only `Intl` reads
 */
const passesLocale = (code) => {
	const calls = /\b(localeCompare|toLocale\w+)\s*\(/g;
	for (let call = calls.exec(code); call !== null; call = calls.exec(code)) {
		// A comparison takes them after what it compares with.
		let missing = call[1] === "localeCompare" ? 1 : 0;
		let depth = 0;
		for (let i = calls.lastIndex; i < code.length && depth >= 0; i++) {
			const unit = code[i];
			if ("([{".includes(unit)) depth++;
			else if (")]}".includes(unit)) depth--;
			else if (unit === "," && depth === 0) missing--;
			if (missing === 0 && depth >= 0 && !/[\s,]/.test(unit)) return true;
		}
	}
	return false;
};

/**
 * @param {Unit[]} units a program's files
 * @returns {boolean} whether they make code from strings, as far as their names tell
 */
const namesEvaluation = (units) =>
	units.some((unit) => {
		if (!/\b(?:eval|Function)\b/.test(unit.code)) return false;
		const globals = globalsOf(unit);
		return globals.has("eval") || globals.has("Function");
	});

/**
 * @param {Unit[]} units a program's files
 * @returns {string[]} the parts of the library they use but the evaluator, as far as their names tell
 */
const usedParts = (units) => {
	// As a property's name or in a string, or as a name of no variable.
	const isNamed = (/** @type {string} */ name) =>
		units.some(
			(unit) =>
				unit.code.includes(name) &&
				(new RegExp(`(?:[.["'\`{,]\\s*|\\?\\.)${name}\\b`).test(unit.code) ||
					globalsOf(unit).has(name))
		);
	const used = [...PARTS.keys()].filter((part) =>
		/** @type {string[]} */ (PARTS.get(part)).some(isNamed)
	);
	// The dates of `Temporal` are only written for people with `Intl`.
	const isWritten = units.some(
		({ code }) =>
			passesLocale(code) ||
			(used.includes("temporal") && /\.\s*toLocale\w*String\b/.test(code))
	);
	return isWritten && !used.includes("intl") ? [...used, "intl"] : used;
};

/**
 * Compiles a program of plain JavaScript.
 * @param {Unit[]} written its files, the first `commonjs` one required once the others can be; any may be strict
 * @param {DynamicOptions=} options how
 * @param {Map<string, string>=} refusedFiles the strict files with a method the strict compiler refuses, each with why
 * @returns {Promise<DynamicModule>} the module, for `instantiate` of `host.js`
 */
const compileProgram = async (
	written,
	{
		optimize = true,
		isSplit = false,
		keepNames = !optimize,
		keepSource = false,
		globals = [],
		assumesNames = false,
		isSmall = false,
		hasShortMessages = false,
		evaluates,
		tellsCalls = false,
		parts,
		stubs = []
	} = {},
	refusedFiles = undefined
) => {
	const binaryen = await loadBinaryen();
	const { units: files, choices } = written.some(
		({ isAutomatic }) => isAutomatic
	)
		? await splitAutomatic(written)
		: { units: written, choices: undefined };
	const boundary = files.some(({ isStrict }) => isStrict)
		? planBoundary(files, refusedFiles)
		: undefined;
	if (boundary !== undefined) boundary.adapters.push(...stubs);
	const units = boundary === undefined ? files : boundary.units;
	const linked = parts === undefined ? usedParts(units) : [...parts];
	const isEvaluating =
		evaluates === undefined ? namesEvaluation(units) : evaluates;
	if (isEvaluating) linked.unshift(EVALUATOR_PART);
	const isReduced = !isSplit && !isEvaluating;
	// Without its binary where another follows: what the program reaches decides which.
	const { units: first, parts: made } = await (boundary === undefined
		? loadLibrary(linked)
		: isReduced
			? loadMakeup(linked)
			: loadMixedLibrary(boundary, linked));
	/** @type {ProgramUses | undefined} */
	let uses;
	const program = lowerProgram(
		units.map((unit) => ({
			...unit,
			requires:
				unit.requires &&
				new Map([...unit.requires].map(([name, i]) => [name, i + first]))
		})),
		// As in a program that names it.
		tellsCalls ? ["stack"] : [],
		keepSource,
		isReduced
			? (parsed) => {
					uses = usesOf(parsed, globals, assumesNames);
				}
			: undefined,
		(parsed) => new ProgramTypes(parsed, first)
	);
	const reached =
		uses === undefined
			? null
			: reach(
					/** @type {LibraryParts} */ (made),
					program,
					uses,
					{
						places: placesOf(units, boundary),
						calls: HOST_FUNCTIONS,
						across:
							boundary === undefined
								? null
								: (await loadMixedRuntime(boundary)).across || null,
						hasShortMessages,
						keepsSource: keepSource
					},
					(own) => lowerProgram(own, KEYS)
				);
	inlineCalls(program, isSmall ? program.functions.length : 0);
	/** @type {Library | undefined} */
	const library =
		boundary === undefined
			? await loadLibrary(linked)
			: reached === null
				? await loadMixedLibrary(boundary, linked)
				: undefined;
	const {
		runtime,
		signatures,
		base: heap
	} = library || (await loadMixedRuntime(/** @type {Boundary} */ (boundary)));
	const { binary: whole, functions, statics } = library || NO_LIBRARY;
	let base = isSplit ? undefined : statics;
	const module = isSplit
		? new binaryen.Module()
		: binaryen.readBinary(reached === null ? whole : runtime);
	try {
		module.setFeatures(features(binaryen, boundary));
		const optimized = shapesOf(module, binaryen);
		if (isSplit) {
			module.addMemoryImport(MEMORY, "library", MEMORY);
			module.addTableImport(TABLE, "library", "table");
			module.addTagImport(
				TAG,
				"library",
				"thrown",
				binaryen.i64,
				binaryen.none
			);
		}
		/** @type {Set<string>} */
		let unused = new Set();
		if (reached !== null) {
			unused = dropKinds(module, binaryen, reached.missing);
			base = addLibrary(
				module,
				binaryen,
				reached.program,
				reached.units,
				signatures,
				heap
			);
		}
		const hasSites = isEvaluating || asksForCalls(program);
		const tableBase =
			reached === null ? functions : reached.program.functions.length;
		const { start, end, emitter } = addProgram(module, binaryen, program, {
			units,
			first,
			prefix: "program:",
			tableBase,
			signatures,
			isSplit,
			base,
			cold: isSmall ? program.functions.length : 0,
			isPlain: !optimize,
			hasSites
		});
		if (!isSplit) {
			// The program's values go after the library's: both are made room for first.
			const names = exportedFunctions(module, binaryen);
			module.addFunction(
				"program:startLibrary",
				binaryen.none,
				binaryen.none,
				[],
				module.block(null, [
					module.call(
						/** @type {string} */ (names.get("reserve")),
						[module.i32.const(heap), module.i32.const(end)],
						binaryen.none
					),
					module.call(
						/** @type {string} */ (names.get("startLibrary")),
						[],
						binaryen.none
					)
				])
			);
			module.removeExport("startLibrary");
			module.addFunctionExport("program:startLibrary", "startLibrary");
		}
		module.addFunctionExport(start, "startProgram");
		const kept = new Set([
			...HOST_FUNCTIONS,
			"describe",
			"runJobs",
			"runTimers",
			"startLibrary",
			"startProgram",
			"watch",
			"ironclad.stringNew",
			"ironclad.liveBlocks"
		]);
		for (const name of exportedFunctions(module, binaryen).keys()) {
			if (!kept.has(name) || unused.has(name)) module.removeExport(name);
		}
		if (!module.validate()) {
			throw new Error("the dynamic program is not valid WebAssembly");
		}
		const binary = withSettings(
			binaryen,
			{ debugInfo: keepNames, optimize: 3 },
			() => {
				if (optimize) {
					optimizeModule(module, binaryen, {
						optimized,
						thrown: hasSites ? emitter.throwing : undefined
					});
				}
				if (!hasSites) return module.emitBinary();
				binaryen.setDebugInfo(true);
				const { binary: named, sourceMap } = module.emitBinary("sites");
				return addSites(
					named,
					/** @type {string} */ (sourceMap),
					{ emitter, units, tableBase },
					keepNames
				);
			}
		);
		return {
			binary: /** @type {Uint8Array<ArrayBuffer>} */ (binary),
			...(choices !== undefined && { choices }),
			...(isSplit && {
				library: /** @type {Uint8Array<ArrayBuffer>} */ (whole)
			})
		};
	} finally {
		module.dispose();
	}
};

/**
 * @param {Unit[]} units a program's files
 * @param {ThrownValue} error what compiling them threw
 * @returns {Map<string, string>} the strict files with a class that the strict compiler refuses something in, each with the first of it
 */
const refusedFilesOf = (units, error) => {
	/** @type {Map<string, string>} */
	const found = new Map();
	if (!(error instanceof Error)) return found;
	const directory = path.dirname(units[0].file);
	const strict = new Set(
		units.filter(({ isStrict }) => isStrict).map(({ file }) => file)
	);
	for (const line of error.message.split("\n")) {
		const place = /^(.+?):\d+:\d+: /.exec(line);
		if (place === null) continue;
		const file = path.resolve(directory, place[1]);
		if (!strict.has(file)) return new Map();
		if (!found.has(file)) {
			found.set(file, `${path.basename(file)}${line.slice(place[1].length)}`);
		}
	}
	return found;
};

/**
 * Compiles a program of plain JavaScript.
 * @param {Unit[]} written its files, the first `commonjs` one required once the others can be; any may be strict
 * @param {DynamicOptions=} options how
 * @returns {Promise<DynamicModule>} the module, for `instantiate` of `host.js`
 */
const compileDynamic = async (written, options) => {
	try {
		return await compileProgram(written, options);
	} catch (err) {
		// Giving dynamic code a method may be all that has it compiled.
		const refusedFiles = refusedFilesOf(written, err);
		if (refusedFiles.size === 0) throw err;
		try {
			return await compileProgram(written, options, refusedFiles);
		} catch (_err) {
			throw err;
		}
	}
};

module.exports = {
	EVALUATOR_PART,
	compileDynamic,
	loadLibrary,
	useLibrary,
	usedParts
};
