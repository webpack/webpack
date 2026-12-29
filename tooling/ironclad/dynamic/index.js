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
const { planBoundary } = require("./boundary");
const { linkBoundary } = require("./crossings");
const { ProgramEmitter } = require("./emit");
const { INTRINSICS } = require("./intrinsics");
const { lowerProgram } = require("./lower");

/** @typedef {import("binaryen").default.Module} BinaryenModule */
/** @import { Boundary } from "./boundary.js" */
/** @import { Binaryen, Kind, RuntimeLink, RuntimeSignature } from "./emit.js" */
/** @import { LoweredProgram, Unit } from "./lower.js" */

/**
 * @typedef {object} DynamicModule
 * @property {Uint8Array<ArrayBuffer>} binary the WebAssembly
 * @property {Uint8Array<ArrayBuffer>=} library the runtime and the library, when the program is a module of its own
 */

/**
 * @typedef {object} DynamicOptions
 * @property {boolean=} optimize whether Binaryen optimizes the program, at `-O3`; true by default
 * @property {boolean=} keepNames whether functions keep their names, for a profile
 * @property {boolean=} isSplit whether the program is a module of its own beside the library's, which compiles far faster and runs slower; false by default
 */

const RUNTIME_FILE = path.join(__dirname, "runtime.js");
const LIBRARY = path.join(__dirname, "library");
const TABLE = "ironclad.dynamic.functions";
const TAG = "ironclad.dynamic.thrown";
// How many functions the table has room for: a module read back keeps its size.
const TABLE_SIZE = 65536;
const MEMORY = "memory";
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
	"collect",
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
	"viewLength",
	"viewOffset"
];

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
 * Finds which functions of the runtime may call the program back, by what the
 * text of each one names.
 * @returns {Set<string>} their names
 */
const findCollecting = () => {
	/** @type {Map<string, string[]>} */
	const calls = new Map();
	for (const file of [
		"arrays.js",
		"bigints.js",
		"buffers.js",
		"cells.js",
		"collections.js",
		"math.js",
		"regexps.js",
		"regexp-matcher.js",
		"regexp-results.js",
		"json.js",
		"objects.js",
		"operators.js",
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
	const found = new Set(["callFunction"]);
	for (let size = 0; size !== found.size;) {
		size = found.size;
		for (const [name, called] of calls) {
			if (called.some((other) => found.has(other))) found.add(name);
		}
	}
	found.add("collect");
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
	binaryen.setDebugInfo(debugInfo);
	binaryen.setOptimizeLevel(optimize);
	binaryen.setShrinkLevel(0);
	try {
		return run();
	} finally {
		binaryen.setDebugInfo(before);
		binaryen.setOptimizeLevel(level);
		binaryen.setShrinkLevel(shrink);
	}
};

/**
 * Gives the runtime the two functions it leaves to the module it is part of.
 * @param {BinaryenModule} module the runtime's module
 * @param {Binaryen} binaryen Binaryen
 * @returns {void}
 */
const linkRuntime = (module, binaryen) => {
	const { i32, i64, none } = binaryen;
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
		]
	])) {
		module.addFunctionImport(`host.${name}`, "host", name, parameters, results);
		module.addFunctionExport(`host.${name}`, name);
	}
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
					module.i32.load(40, 4, module.local.get(0, i32)),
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
 * Adds a program's functions to a module that has the runtime.
 * @param {BinaryenModule} module the module
 * @param {Binaryen} binaryen Binaryen
 * @param {LoweredProgram} program the program
 * @param {{ units: Unit[], first: number, prefix: string, tableBase: number, signatures: Map<string, RuntimeSignature>, isSplit: boolean }} options its files, the place of the first one among all, what its names start with, where its functions go in the table, the runtime's signatures and whether that is another module
 * @returns {string} the function that starts it
 */
const addProgram = (
	module,
	binaryen,
	program,
	{ units, first, prefix, tableBase, signatures, isSplit }
) => {
	const { i32, i64, none } = binaryen;
	const names = isSplit ? new Map() : exportedFunctions(module, binaryen);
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
		tableBase
	});
	const literals = emitter.emit();
	module.addActiveElementSegment(
		TABLE,
		`${prefix}functions`,
		emitter.tableFunctions(),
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
	if (isLibrary) steps.push(call("start", [], none));
	steps.push(module.call(literals, [], none));
	if (isLibrary) {
		steps.push(
			call("startKeys", [module.global.get(`${prefix}base`, i32)], none)
		);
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
	// Whatever runs first may import any of the modules.
	if (program.linker !== -1) steps.push(run(program.linker));
	for (const [i, unit] of units.entries()) {
		if (unit.goal === "module") {
			if (!unit.isImported) {
				steps.push(
					module.drop(
						hook("RUN_MODULES", [module.i64.reinterpret(module.f64.const(i))])
					)
				);
			}
			continue;
		}
		// The library's first file makes what the others are registered with.
		if (unit.goal !== "commonjs" || (isLibrary && i === 0)) {
			steps.push(run(program.entries[i]));
			continue;
		}
		steps.push(
			module.drop(hook("REGISTER", [place(i), entry(program.entries[i])]))
		);
		if (requires.length === 0) {
			requires.push(
				call(
					"setIntrinsic",
					[
						module.i32.const(INTRINSICS.PROGRAM_EXPORTS),
						hook("REQUIRE", [place(i)])
					],
					none
				)
			);
		}
	}
	const start = `${prefix}run`;
	module.addFunction(
		start,
		none,
		none,
		[],
		module.block(null, [...steps, ...requires])
	);
	return start;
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
 * What the library is once compiled.
 * @typedef {object} Library
 * @property {Uint8Array} binary the runtime and the library, its functions named
 * @property {Map<string, RuntimeSignature>} signatures the runtime's functions
 * @property {number} functions how many functions of the table it takes
 * @property {number} units how many files it has
 */

/** @type {Promise<Library> | undefined} */
let building;

/**
 * @returns {Unit[]} the library's files: `start.js`, then `index.js`, then the others
 */
const libraryUnits = () => {
	const files = fs
		.readdirSync(LIBRARY)
		.filter((name) => name.endsWith(".js"))
		.sort();
	const ordered = [
		"start.js",
		"index.js",
		...files.filter((name) => name !== "start.js" && name !== "index.js")
	];
	/** @type {Map<string, number>} */
	const requires = new Map(
		ordered.map((name, i) => [`./${name.slice(0, -3)}`, i])
	);
	return ordered.map((name) => ({
		code: fs.readFileSync(path.join(LIBRARY, name), "utf8"),
		file: `library/${name}`,
		goal: "commonjs",
		isLibrary: true,
		requires
	}));
};

/**
 * Compiles the runtime and the library.
 * @param {Boundary=} boundary the strict files compiled with them
 * @returns {Promise<Library>} them
 */
const buildLibrary = async (boundary) => {
	const binaryen = await loadBinaryen();
	const { binary, exports } =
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
					{ keepNames: true, redirects: boundary.redirects }
				);
	const collecting = findCollecting();
	/** @type {Map<string, RuntimeSignature>} */
	const signatures = new Map();
	for (const [name, { parameters, returns }] of Object.entries(exports)) {
		if (name.startsWith("strict$")) continue;
		signatures.set(name, {
			parameters: parameters.map((type) => kindOf(String(type))),
			returns: kindOf(String(returns)),
			collects: collecting.has(name)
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
	const units = libraryUnits();
	const program = lowerProgram(units, KEYS);
	const module = binaryen.readBinary(binary);
	try {
		module.setFeatures(features(binaryen));
		module.addTable(TABLE, TABLE_SIZE, TABLE_SIZE);
		linkRuntime(module, binaryen);
		if (boundary !== undefined) {
			for (const [name, signature] of linkBoundary(
				module,
				binaryen,
				boundary,
				TAG
			)) {
				signatures.set(name, signature);
			}
		}
		const start = addProgram(module, binaryen, program, {
			units,
			first: 0,
			prefix: "library:",
			tableBase: 0,
			signatures,
			isSplit: false
		});
		module.addFunctionExport(start, "startLibrary");
		addHook(module, binaryen, "RUN_JOBS", "runJobs");
		addHook(module, binaryen, "DESCRIBE", "describe");
		addHook(module, binaryen, "RUN_TIMERS", "runTimers");
		addHook(module, binaryen, "WATCH", "watch");
		module.addTableExport(TABLE, "table");
		if (!module.validate()) {
			throw new Error("the dynamic library is not valid WebAssembly");
		}
		return withSettings(binaryen, { debugInfo: true, optimize: 2 }, () => {
			module.optimize();
			return {
				binary: module.emitBinary(),
				signatures,
				functions: program.functions.length,
				units: units.length
			};
		});
	} finally {
		module.dispose();
	}
};

/**
 * @param {Binaryen} binaryen Binaryen
 * @returns {number} the features of WebAssembly dynamic code uses, as `compile.js` does
 */
const features = (binaryen) =>
	binaryen.Features.MVP |
	binaryen.Features.MutableGlobals |
	binaryen.Features.NontrappingFPToInt |
	binaryen.Features.BulkMemory |
	binaryen.Features.BulkMemoryOpt |
	binaryen.Features.SIMD128 |
	binaryen.Features.SignExt |
	binaryen.Features.ExceptionHandling;

/**
 * @returns {string} where the library built from the sources as they are is kept
 */
const libraryCache = () => {
	const hash = crypto.createHash("sha256");
	const compiler = path.join(__dirname, "..");
	for (const directory of [compiler, __dirname, LIBRARY]) {
		for (const name of fs.readdirSync(directory).sort()) {
			if (!name.endsWith(".js")) continue;
			hash.update(name).update(fs.readFileSync(path.join(directory, name)));
		}
	}
	hash.update(require("binaryen/package.json").version);
	return path.join(
		compiler,
		"../../node_modules/.cache/ironclad",
		`library-${hash.digest("hex").slice(0, 32)}`
	);
};

/**
 * Reads the library a process before this one built from the same sources.
 * @returns {Promise<Library>} it, built and kept when there is none
 */
const readOrBuildLibrary = async () => {
	const file = libraryCache();
	try {
		return v8.deserialize(fs.readFileSync(file));
	} catch (_err) {
		// None yet, or one that cannot be read.
	}
	const library = await buildLibrary();
	const directory = path.dirname(file);
	try {
		fs.mkdirSync(directory, { recursive: true });
		// Only the newest is kept; renamed into place, so no reader sees half of it.
		for (const name of fs.readdirSync(directory)) {
			if (name.startsWith("library-")) {
				fs.unlinkSync(path.join(directory, name));
			}
		}
		const written = `${file}.${process.pid}`;
		fs.writeFileSync(written, v8.serialize(library));
		fs.renameSync(written, file);
	} catch (_err) {
		// Without the cache the next process builds it again.
	}
	return library;
};

/**
 * @returns {Promise<Library>} the library, compiled the first time
 */
const loadLibrary = () => {
	if (building === undefined) building = readOrBuildLibrary();
	return building;
};

// The last library with strict files of a program's own, by what decided it.
/** @type {{ key: string, library: Promise<Library> } | undefined} */
let mixed;

/**
 * @param {Boundary} boundary the strict files of a program
 * @returns {Promise<Library>} the library compiled with them, kept until others are
 */
const loadMixedLibrary = (boundary) => {
	if (mixed === undefined || mixed.key !== boundary.key) {
		mixed = { key: boundary.key, library: buildLibrary(boundary) };
	}
	return mixed.library;
};

/**
 * Takes a library another process compiled.
 * @param {Library} library what `loadLibrary` gave there
 * @returns {void}
 */
const useLibrary = (library) => {
	building = Promise.resolve(library);
};

/**
 * Compiles a program of plain JavaScript.
 * @param {Unit[]} files its files, the first `commonjs` one required once the others can be; any may be strict
 * @param {DynamicOptions=} options how
 * @returns {Promise<DynamicModule>} the module, for `instantiate` of `host.js`
 */
const compileDynamic = async (
	files,
	{ optimize = true, isSplit = false, keepNames = !optimize } = {}
) => {
	const binaryen = await loadBinaryen();
	const boundary = files.some(({ isStrict }) => isStrict)
		? planBoundary(files)
		: undefined;
	const units = boundary === undefined ? files : boundary.units;
	const library = await (boundary === undefined
		? loadLibrary()
		: loadMixedLibrary(boundary));
	const first = library.units;
	const program = lowerProgram(
		units.map((unit) => ({
			...unit,
			requires:
				unit.requires &&
				new Map([...unit.requires].map(([name, i]) => [name, i + first]))
		}))
	);
	const module = isSplit
		? new binaryen.Module()
		: binaryen.readBinary(library.binary);
	try {
		module.setFeatures(features(binaryen));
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
		const start = addProgram(module, binaryen, program, {
			units,
			first,
			prefix: "program:",
			tableBase: library.functions,
			signatures: library.signatures,
			isSplit
		});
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
			if (!kept.has(name)) module.removeExport(name);
		}
		if (!module.validate()) {
			throw new Error("the dynamic program is not valid WebAssembly");
		}
		const binary = withSettings(
			binaryen,
			{ debugInfo: keepNames, optimize: 3 },
			() => {
				if (optimize) module.optimize();
				return module.emitBinary();
			}
		);
		return {
			binary: /** @type {Uint8Array<ArrayBuffer>} */ (binary),
			...(isSplit && {
				library: /** @type {Uint8Array<ArrayBuffer>} */ (library.binary)
			})
		};
	} finally {
		module.dispose();
	}
};

module.exports = { compileDynamic, loadLibrary, useLibrary };
