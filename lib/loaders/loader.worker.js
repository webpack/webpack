/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

const fs = require("fs");
const NativeModule = require("module");
const querystring = require("querystring");
const { serialize } = require("v8");
const { toError } = require("../errors/ErrorHelpers");
const { getScheme } = require("../util/URLAbsoluteSpecifier");
const createHash = require("../util/createHash");
const { absolutify, contextify } = require("../util/identifier");
const parseJson = require("../util/parseJson");
const { asCloneable, decodeError, encodeError } = require("../worker/protocol");
const { runLoaders } = require("./LoaderRunner");

/** @import { CloneableObject, CloneableValue, EncodedError, RpcContext as LoaderContext } from "../worker/protocol.js" */
/** @import Compilation from "../Compilation.js" */
/** @import Compiler from "../Compiler.js" */
/** @import NormalModule, { AnyLoaderContext, LoaderItem, LoaderResult } from "../module/NormalModule.js" */
/** @import { ImportModuleOptions } from "./LoaderPlugin.js" */
/** @import { PrecompiledCheck, ValidatedValue } from "../util/validateSchema.js" */
/** @import { Logger } from "../logging/Logger.js" */
/** @import { LoaderResultArgs } from "./LoaderRunner.js" */
/** @import { Environment, HashFunction, RuleSetLoaderOptions } from "../../declarations/WebpackOptions.js" */
/** @typedef {Exclude<RuleSetLoaderOptions, string>} LoaderOptions */
/** @import { Schema, ValidationErrorConfiguration } from "schema-utils" */
/** @import { RawSourceMap } from "webpack-sources" */
/** @import Hash from "../util/Hash.js" */
/** @typedef {typeof import("module") & { _nodeModulePaths: (context: string) => string[], new (id: string, parent: WorkerLoaderContext): NodeModuleInstance }} NodeModuleConstructor */
/** @typedef {import("module") & { paths: string[], filename: string, _compile: (code: string, filename: string) => void }} NodeModuleInstance */

// --- Remote objects: `this._module`, `this._compilation` and `this._compiler` ---
// The thread holds proxies; every access is a synchronous call the main thread
// answers with `createRemoteServer`. Both sides live here so they cannot drift.

/**
 * A value on the wire. Objects and functions travel as handles, so a write
 * through a proxy reaches the real object and identity holds; data a loader
 * passes in travels as a copy.
 * - `["v", value]` a primitive or a copied value (buffers, dates, regexps)
 * - `["h", id, kind]` a main-thread object (`"o"`), array (`"a"`) or function (`"f"`)
 * - `["b", owner, key]` a generic built-in method, run on the thread itself
 * - `["o", entries]` / `["a", items]` a plain object or array from the thread, whose values are `Wire`s too
 * @typedef {["v", CloneableValue] | ["h", number, "o" | "a" | "f"] | ["b", "Array" | "Object" | "Function", string] | ["o", [string, CloneableValue][]] | ["a", CloneableValue[]]} Wire
 */

/**
 * What a remote operation answers: a value, a key listing, or whether a key is enumerable.
 * @typedef {Wire | [string, boolean][] | { enumerable: boolean } | null} RemoteReply
 */

/** @typedef {(...args: never[]) => void} RemoteFunction */
/** @typedef {{ [key: string]: RemoteValue }} RemoteRecord */
/** @typedef {RemoteValue[]} RemoteArray */

/**
 * A value on either side: a primitive, an object, an array or a function.
 * @typedef {CloneableValue | bigint | symbol | RemoteRecord | RemoteArray | RemoteFunction} RemoteValue
 */

/** @typedef {RemoteRecord | RemoteArray | RemoteFunction} RemoteObject */

/**
 * Views a webpack object as a remote one, which reads and writes any key.
 * @template {object} T
 * @param {T} value an object
 * @returns {RemoteObject} the same object
 */
const toRemote = (value) => /** @type {RemoteObject} */ (value);

/**
 * Views a remote value as the webpack type it stands for.
 * @template T
 * @param {RemoteValue} value a remote value
 * @returns {T} the same value
 */
const fromRemote = (value) => /** @type {T} */ (value);

/**
 * A property key on the wire: a string, the name of a well-known symbol, or
 * the description of another symbol, which each thread creates on its own (a
 * plugin's `Symbol("name")`): the main thread finds the object's own symbol
 * with that description.
 * @typedef {string | ["s", string] | ["d", string]} WireKey
 */

/**
 * @typedef {["get", number, WireKey] | ["set", number, WireKey, Wire] | ["has", number, WireKey] | ["delete", number, WireKey] | ["keys", number] | ["describe", number, WireKey] | ["apply", number, Wire, Wire[]] | ["construct", number, Wire[]]} RemoteOp
 */

/** Handles of the roots both sides know without asking */
const ROOT_MODULE = 1;
const ROOT_COMPILATION = 2;
const ROOT_COMPILER = 3;
/** The main-thread loader context, for what the thread's context lacks */
const ROOT_CONTEXT = 4;
/** How a loader reaches each root */
const ROOT_NAMES = ["", "_module", "_compilation", "_compiler", "this"];

/** Well-known symbols a remote object answers, by name */
const WELL_KNOWN_SYMBOLS = /** @type {const} */ ([
	"iterator",
	"asyncIterator",
	"toPrimitive",
	"toStringTag",
	"hasInstance",
	"isConcatSpreadable"
]);

/**
 * Built-in prototypes whose methods are generic: they work on a proxy through
 * its traps, so a callback a loader passes to them stays on the thread.
 */
const GENERIC_OWNERS = /** @type {const} */ ([
	["Array", Array.prototype],
	["Object", Object.prototype],
	["Function", Function.prototype]
]);

/**
 * Array methods that change the array. They run on the main thread as one
 * call: run on the thread, they would be several round trips another job's
 * calls could interleave with, losing entries a concurrent `push` added.
 * `sort` is not one of them: its comparator is a thread function, which would
 * send the job to the main thread and replay what the loader already did.
 */
const ARRAY_MUTATORS = new Set([
	"copyWithin",
	"fill",
	"pop",
	"push",
	"reverse",
	"shift",
	"splice",
	"unshift"
]);

/** @type {Map<RemoteFunction, ["Array" | "Object" | "Function", string]> | undefined} */
let genericMethods;

/**
 * @param {RemoteFunction} value a function
 * @returns {["Array" | "Object" | "Function", string] | undefined} the built-in generic method it is
 */
const genericMethod = (value) => {
	if (genericMethods === undefined) {
		genericMethods = new Map();
		for (const [owner, prototype] of GENERIC_OWNERS) {
			for (const key of Object.getOwnPropertyNames(prototype)) {
				const descriptor = Object.getOwnPropertyDescriptor(prototype, key);
				if (
					key !== "constructor" &&
					!(owner === "Array" && ARRAY_MUTATORS.has(key)) &&
					descriptor !== undefined &&
					typeof descriptor.value === "function" &&
					!genericMethods.has(descriptor.value)
				) {
					genericMethods.set(descriptor.value, [owner, key]);
				}
			}
		}
	}
	return genericMethods.get(value);
};

/**
 * @param {symbol} key a symbol
 * @returns {string | undefined} its well-known name
 */
const wellKnownName = (key) => {
	for (const name of WELL_KNOWN_SYMBOLS) {
		if (Symbol[name] === key) return name;
	}
	return undefined;
};

/**
 * @param {WireKey} key a key on the wire
 * @param {RemoteObject} object the object it is a key of
 * @returns {string | symbol} the key
 */
const readKey = (key, object) => {
	if (typeof key === "string") return key;
	if (key[0] === "s") {
		return /** @type {symbol} */ (
			Symbol[/** @type {(typeof WELL_KNOWN_SYMBOLS)[number]} */ (key[1])]
		);
	}
	for (const own of Object.getOwnPropertySymbols(object)) {
		if (own.description === key[1]) return own;
	}
	// No such symbol: a fresh one reads as missing
	return Symbol(key[1]);
};

/**
 * @param {RemoteValue} value a value
 * @returns {boolean} whether it is copied rather than sent as a handle
 */
const isCopied = (value) =>
	ArrayBuffer.isView(value) ||
	value instanceof ArrayBuffer ||
	value instanceof Date ||
	value instanceof RegExp;

/**
 * The objects a job's operations start from, by the root each stands for. A
 * test hands the server and client stand-ins with only the keys it reads.
 * @typedef {{ module: NormalModule, compilation: Compilation, compiler: Compiler, loaderContext: AnyLoaderContext }} RemoteRoots
 */

/**
 * The main-thread side: answers a thread's operations on the job's real
 * objects, handing out a handle per object.
 * @template {Record<keyof RemoteRoots, object>} [R=RemoteRoots]
 * @param {R} roots the job's objects
 * @returns {(op: RemoteOp) => RemoteReply} the handler
 */
const createRemoteServer = (roots) => {
	const module = toRemote(roots.module);
	const compilation = toRemote(roots.compilation);
	const compiler = toRemote(roots.compiler);
	const loaderContext = toRemote(roots.loaderContext);
	/** @type {Map<number, RemoteObject>} */
	const objects = new Map([
		[ROOT_MODULE, module],
		[ROOT_COMPILATION, compilation],
		[ROOT_COMPILER, compiler],
		[ROOT_CONTEXT, loaderContext]
	]);
	/** @type {Map<RemoteObject, number>} */
	const ids = new Map([
		[module, ROOT_MODULE],
		[compilation, ROOT_COMPILATION],
		[compiler, ROOT_COMPILER],
		[loaderContext, ROOT_CONTEXT]
	]);
	let nextId = ROOT_CONTEXT + 1;

	/**
	 * @param {RemoteValue} value a main-thread value
	 * @returns {Wire} it on the wire
	 */
	const write = (value) => {
		if (
			value === null ||
			(typeof value !== "object" && typeof value !== "function")
		) {
			return [
				"v",
				typeof value === "symbol"
					? undefined
					: /** @type {CloneableValue} */ (value)
			];
		}
		if (isCopied(value)) return ["v", /** @type {CloneableValue} */ (value)];
		if (typeof value === "function") {
			const generic = genericMethod(value);
			if (generic !== undefined) return ["b", generic[0], generic[1]];
		}
		const object = toRemote(value);
		let id = ids.get(object);
		if (id === undefined) {
			id = nextId++;
			ids.set(object, id);
			objects.set(id, object);
		}
		return [
			"h",
			id,
			typeof value === "function" ? "f" : Array.isArray(value) ? "a" : "o"
		];
	};

	/**
	 * @param {Wire} wire a value from the thread
	 * @returns {RemoteValue} the main-thread value
	 */
	const read = (wire) => {
		switch (wire[0]) {
			case "v":
				return wire[1];
			case "h":
				return objects.get(wire[1]);
			case "o": {
				/** @type {RemoteRecord} */
				const object = {};
				for (const [key, value] of wire[1]) {
					object[key] = read(/** @type {Wire} */ (value));
				}
				return object;
			}
			case "a":
				return wire[1].map((item) => read(/** @type {Wire} */ (item)));
			default:
				throw new Error(`Unknown remote value: ${wire[0]}`);
		}
	};

	/**
	 * @param {number} id a handle
	 * @returns {RemoteObject} its object
	 */
	const target = (id) => {
		const object = objects.get(id);
		if (object === undefined) throw new Error(`Unknown remote handle ${id}`);
		return object;
	};

	return (op) => {
		switch (op[0]) {
			case "get":
				return write(Reflect.get(target(op[1]), readKey(op[2], target(op[1]))));
			case "set":
				return [
					"v",
					Reflect.set(target(op[1]), readKey(op[2], target(op[1])), read(op[3]))
				];
			case "has":
				return ["v", Reflect.has(target(op[1]), readKey(op[2], target(op[1])))];
			case "delete":
				return [
					"v",
					Reflect.deleteProperty(target(op[1]), readKey(op[2], target(op[1])))
				];
			case "keys": {
				const object = target(op[1]);
				/** @type {[string, boolean][]} */
				const keys = [];
				for (const key of Reflect.ownKeys(object)) {
					if (typeof key !== "string") continue;
					const descriptor = Reflect.getOwnPropertyDescriptor(object, key);
					keys.push([key, Boolean(descriptor && descriptor.enumerable)]);
				}
				return keys;
			}
			case "describe": {
				const descriptor = Reflect.getOwnPropertyDescriptor(
					target(op[1]),
					readKey(op[2], target(op[1]))
				);
				return descriptor === undefined
					? null
					: { enumerable: Boolean(descriptor.enumerable) };
			}
			case "apply":
				return write(
					Reflect.apply(
						/** @type {RemoteFunction} */ (target(op[1])),
						read(op[2]),
						op[3].map(read)
					)
				);
			case "construct":
				return write(
					Reflect.construct(
						/** @type {RemoteFunction} */ (target(op[1])),
						op[2].map(read)
					)
				);
			default:
				throw new Error(
					`Unknown remote operation: ${/** @type {string[]} */ (op)[0]}`
				);
		}
	};
};

/**
 * Thrown on the thread when a loader uses its webpack objects in a way that
 * cannot cross threads; the module then builds on the main thread.
 */
class UnsupportedLoaderThreadApiError extends Error {
	/**
	 * @param {string} what what the loader did
	 */
	constructor(what) {
		super(
			`${what} is not supported in a loader thread; the module builds on the main thread instead`
		);
		this.name = "UnsupportedLoaderThreadApiError";
		/** Read by the main thread after the error crossed the port */
		this.loaderThreadUnsupported = true;
	}
}

/**
 * The thread side: proxies for the job's `_module`, `_compilation` and
 * `_compiler`. Every operation on them runs on the real objects through a
 * synchronous call, so a loader sees them as on the main thread.
 * @param {(op: RemoteOp) => RemoteReply} call runs an operation on the main thread
 * @param {(error: UnsupportedLoaderThreadApiError) => void} onUnsupported told when the loader does what cannot cross threads
 * @param {(api: string) => void} onInternal told which webpack internal the loader reads, such as `_compilation.getPath`
 * @template {Record<keyof RemoteRoots, object>} [R=RemoteRoots]
 * @returns {R} the proxies, of the objects they stand for
 */
const createRemoteClient = (call, onUnsupported, onInternal) => {
	/** @type {Map<number, RemoteObject>} */
	const proxies = new Map();
	/** @type {WeakMap<RemoteObject, number>} */
	const handles = new WeakMap();

	/**
	 * @param {RemoteOp} op an operation that answers with a value
	 * @returns {Wire} the value
	 */
	const ask = (op) => /** @type {Wire} */ (call(op));

	/**
	 * @param {string} what what the loader did
	 * @returns {never} always throws
	 */
	const unsupported = (what) => {
		const error = new UnsupportedLoaderThreadApiError(what);
		onUnsupported(error);
		throw error;
	};

	/**
	 * @param {string | symbol} key a key
	 * @returns {WireKey | undefined} it on the wire, or `undefined` for a symbol no other thread knows
	 */
	const writeKey = (key) => {
		if (typeof key === "string") return key;
		const name = wellKnownName(key);
		return name === undefined ? undefined : ["s", name];
	};

	/**
	 * A key to read on an object: on the loader context also a plugin's symbol,
	 * found by its description, which the main thread said the context has; on
	 * other objects an unknown symbol reads as missing without a call.
	 * @param {number} id the object's handle
	 * @param {string | symbol} key a key
	 * @returns {WireKey | undefined} it on the wire, or `undefined` when it reads as missing
	 */
	const readableKey = (id, key) => {
		const wireKey = writeKey(key);
		if (wireKey !== undefined || id !== ROOT_CONTEXT) return wireKey;
		const description = /** @type {symbol} */ (key).description;
		return description === undefined ? undefined : ["d", description];
	};

	/**
	 * @param {RemoteValue} value a thread value
	 * @returns {Wire} it on the wire
	 */
	const write = (value) => {
		if (
			typeof value === "function" ||
			(typeof value === "object" && value !== null)
		) {
			const id = handles.get(toRemote(value));
			if (id !== undefined) return ["h", id, "o"];
		}
		if (typeof value === "function") {
			return unsupported("Passing a function to webpack's objects");
		}
		if (typeof value === "symbol") {
			return unsupported("Passing a symbol to webpack's objects");
		}
		if (value === null || typeof value !== "object") {
			return ["v", /** @type {CloneableValue} */ (value)];
		}
		if (Array.isArray(value)) return ["a", value.map(write)];
		const prototype = Object.getPrototypeOf(value);
		if (prototype === Object.prototype || prototype === null) {
			return [
				"o",
				Object.keys(value).map(
					(key) =>
						/** @type {[string, CloneableValue]} */ ([
							key,
							write(/** @type {RemoteRecord} */ (value)[key])
						])
				)
			];
		}
		if (isCopied(value)) return ["v", /** @type {CloneableValue} */ (value)];
		// A clone keeps only own data, so a class instance (a `RawSource`) would
		// reach the main thread without its methods
		return unsupported("Passing a class instance to webpack's objects");
	};

	/**
	 * @param {Wire} wire a value from the main thread
	 * @returns {RemoteValue} the thread value
	 */
	const read = (wire) => {
		switch (wire[0]) {
			case "v":
				return wire[1];
			case "b": {
				const owner = GENERIC_OWNERS.find(([name]) => name === wire[1]);
				return (
					owner && /** @type {RemoteRecord} */ (toRemote(owner[1]))[wire[2]]
				);
			}
			case "h":
				return proxy(wire[1], wire[2]);
			default:
				throw new Error(`Unknown remote value: ${wire[0]}`);
		}
	};

	/**
	 * @param {number} id a handle
	 * @param {"o" | "a" | "f"} kind what it points to
	 * @returns {RemoteObject} its proxy, the same one each time
	 */
	const proxy = (id, kind) => {
		const existing = proxies.get(id);
		if (existing !== undefined) return existing;
		/** @type {RemoteObject} */
		const shell =
			kind === "a"
				? []
				: kind === "f"
					? // A plain function, so `new` works; its `prototype` is non-configurable, which the traps keep
						function remote() {}
					: {};
		const created = new Proxy(shell, {
			get(_shell, key) {
				const wireKey = readableKey(id, key);
				if (wireKey === undefined) return undefined;
				if (id <= ROOT_COMPILER && typeof key === "string") {
					onInternal(`${ROOT_NAMES[id]}.${key}`);
				}
				return read(ask(["get", id, wireKey]));
			},
			set(_shell, key, value) {
				const wireKey = writeKey(key);
				if (wireKey === undefined) {
					return unsupported("Setting a symbol key on webpack's objects");
				}
				return read(ask(["set", id, wireKey, write(value)])) === true;
			},
			has(_shell, key) {
				const wireKey = readableKey(id, key);
				return (
					wireKey !== undefined && read(ask(["has", id, wireKey])) === true
				);
			},
			deleteProperty(_shell, key) {
				const wireKey = writeKey(key);
				return (
					wireKey !== undefined && read(ask(["delete", id, wireKey])) === true
				);
			},
			ownKeys() {
				const keys = /** @type {[string, boolean][]} */ (
					call(["keys", id])
				).map(([key]) => key);
				// A shell's non-configurable key has to be listed
				if (kind === "f" && !keys.includes("prototype")) keys.push("prototype");
				return keys;
			},
			getOwnPropertyDescriptor(_shell, key) {
				const wireKey = readableKey(id, key);
				if (wireKey === undefined) return undefined;
				const described = /** @type {{ enumerable: boolean } | null} */ (
					call(["describe", id, wireKey])
				);
				// A shell's non-configurable keys must stay so, whatever the real object has
				const shellKey =
					(kind === "a" && key === "length") ||
					(kind === "f" && key === "prototype");
				if (described === null && !shellKey) return undefined;
				const value = read(ask(["get", id, wireKey]));
				return shellKey
					? { value, writable: true, enumerable: false, configurable: false }
					: {
							value,
							writable: true,
							enumerable: /** @type {{ enumerable: boolean }} */ (described)
								.enumerable,
							configurable: true
						};
			},
			defineProperty(_shell, key, descriptor) {
				const wireKey = writeKey(key);
				if (wireKey === undefined || !("value" in descriptor)) {
					return unsupported("Defining an accessor on webpack's objects");
				}
				return (
					read(ask(["set", id, wireKey, write(descriptor.value)])) === true
				);
			},
			getPrototypeOf() {
				return kind === "a"
					? Array.prototype
					: kind === "f"
						? Function.prototype
						: Object.prototype;
			},
			apply(_shell, thisArg, args) {
				return read(ask(["apply", id, write(thisArg), args.map(write)]));
			},
			construct(_shell, args) {
				return /** @type {RemoteRecord} */ (
					read(ask(["construct", id, args.map(write)]))
				);
			}
		});
		proxies.set(id, created);
		handles.set(created, id);
		return created;
	};

	return /** @type {R} */ ({
		module: fromRemote(proxy(ROOT_MODULE, "o")),
		compilation: fromRemote(proxy(ROOT_COMPILATION, "o")),
		compiler: fromRemote(proxy(ROOT_COMPILER, "o")),
		loaderContext: fromRemote(proxy(ROOT_CONTEXT, "o"))
	});
};

// --- The loader runner on a thread ---

/**
 * A main-thread resolve: the error or the result, then the file, context and missing dependencies it recorded.
 * @typedef {[error: EncodedError | null, result: string | false | null, fileDependencies: string[], contextDependencies: string[], missingDependencies: string[]]} ResolveReply
 */

/**
 * @typedef {object} WorkerLoaderContext
 * @property {number} version
 * @property {(schema?: Schema, configuration?: ValidationErrorConfiguration, check?: PrecompiledCheck<ValidatedValue>) => LoaderOptions} getOptions
 * @property {(warning: Error | string) => void} emitWarning
 * @property {(error: Error | string) => void} emitError
 * @property {(name?: string) => import("../logging/Logger").Logger} getLogger
 * @property {(context: string, request: string, callback: (error: Error | null, result?: string) => void) => void} resolve
 * @property {(options?: import("../../declarations/WebpackOptions").ResolveOptions) => (context: string, request: string, callback?: (error: Error | null, result?: string) => void) => Promise<string> | void} getResolve
 * @property {(request: string, callback: (error: Error | null, source?: string | Buffer, sourceMap?: string | RawSourceMap | null) => void) => void} loadModule
 * @property {(request: string, options: ImportModuleOptions | undefined, callback?: (error: Error | null | undefined, result?: CloneableValue) => void) => Promise<CloneableValue> | void} importModule
 * @property {(code: string, filename: string) => NodeModuleInstance["exports"]} exec
 * @property {(filename: string) => void} addBuildDependency
 * @property {typeof import("fs")} fs
 * @property {{ context: string }} options
 * @property {{ absolutify: (context: string, request: string) => string, contextify: (context: string, request: string) => string, createHash: (type?: HashFunction) => Hash }} utils
 * @property {true} webpack
 * @property {string=} mode
 * @property {boolean} sourceMap
 * @property {string=} target
 * @property {boolean=} minimize
 * @property {string} resourceQuery
 * @property {string} resourceFragment
 * @property {string} resourcePath
 * @property {Environment=} environment
 * @property {string} rootContext
 * @property {boolean=} hot
 * @property {string} context
 * @property {HashFunction} hashFunction
 * @property {string=} hashDigest
 * @property {number=} hashDigestLength
 * @property {string=} hashSalt
 * @property {Compilation} _compilation the main thread's compilation, through a synchronous proxy
 * @property {Compiler} _compiler the main thread's compiler, through a synchronous proxy
 * @property {NormalModule} _module the main thread's module, through a synchronous proxy
 * @property {AnyLoaderContext["emitFile"]} emitFile
 * @property {(file: string) => void} addDependency set by the loader runner
 * @property {(directory: string) => void} addContextDependency set by the loader runner
 * @property {(file: string) => void} addMissingDependency set by the loader runner
 * @property {LoaderItem[]} loaders
 * @property {number} loaderIndex
 */

/**
 * @typedef {object} WorkerOutputOptions
 * @property {HashFunction} hashFunction
 * @property {string=} hashDigest
 * @property {number=} hashDigestLength
 * @property {string=} hashSalt
 * @property {string=} uniqueName
 */

/**
 * @typedef {object} WorkerCompilation
 * @property {WorkerOutputOptions} outputOptions
 * @property {{ devtool?: string | false }} options
 * @property {string=} hash
 * @property {string=} fullHash
 */

/**
 * @typedef {object} WorkerLoaderResult
 * @property {LoaderResultArgs | undefined} result
 * @property {boolean} cacheable
 * @property {string[]} notCacheableReasons
 * @property {string[]} fileDependencies
 * @property {string[]} contextDependencies
 * @property {string[]} missingDependencies
 * @property {string[]} buildDependencies
 * @property {number=} loaderIndex
 */

/**
 * Gives the thread's loader context what the main-thread one has and it
 * lacks: a plugin's API, or a key webpack adds later. Plain data comes as
 * copies; anything else (functions, objects, symbol keys) is read through
 * the main-thread context, like `this._module`: a prototype answers keys
 * the thread's context does not have, so its own reads stay local.
 * @param {WorkerLoaderContext} loaderContext the thread's loader context
 * @param {ContextKeysData} keys what the main-thread context has
 * @param {AnyLoaderContext} mainContext a proxy for the main-thread context
 * @returns {void}
 */
const addContextKeys = (loaderContext, keys, mainContext) => {
	for (const key of Object.keys(keys.values)) {
		if (!Object.prototype.hasOwnProperty.call(loaderContext, key)) {
			Reflect.set(loaderContext, key, keys.values[key]);
		}
	}
	const names = new Set(
		keys.names.filter(
			(name) => !Object.prototype.hasOwnProperty.call(loaderContext, name)
		)
	);
	const symbols = new Set(keys.symbols);
	if (names.size === 0 && symbols.size === 0) return;
	/**
	 * @param {string | symbol} key a key missing on the context
	 * @returns {boolean} whether the main-thread context has it
	 */
	const isMainKey = (key) =>
		typeof key === "symbol"
			? key.description !== undefined && symbols.has(key.description)
			: names.has(key);
	/**
	 * Methods read through the main-thread context, bound to it: a loader calls
	 * them on its own context (`this.pluginFn()`), which the main thread cannot
	 * receive. One per key, so a method keeps its identity.
	 * @type {Map<string | symbol, (...args: RemoteValue[]) => RemoteValue>}
	 */
	const bound = new Map();
	/**
	 * @param {string | symbol} key a key the main-thread context has
	 * @returns {RemoteValue} its value, a method bound to that context
	 */
	const readMain = (key) => {
		/** @type {RemoteValue} */
		const value = Reflect.get(mainContext, key);
		if (typeof value !== "function") return value;
		let method = bound.get(key);
		if (method === undefined) {
			method = (...args) => Reflect.apply(value, mainContext, args);
			bound.set(key, method);
		}
		return method;
	};
	Object.setPrototypeOf(
		loaderContext,
		new Proxy(Object.prototype, {
			get: (target, key, receiver) =>
				isMainKey(key) ? readMain(key) : Reflect.get(target, key, receiver),
			has: (target, key) =>
				Reflect.has(isMainKey(key) ? mainContext : target, key)
		})
	);
};

/**
 * @typedef {object} ContextKeysData
 * @property {CloneableObject} values string keys holding plain data, copied to the thread
 * @property {string[]} names other string keys, read through the main-thread context
 * @property {string[]} symbols descriptions of symbol keys, read through the main-thread context
 */

/**
 * @typedef {object} LoaderWorkerData
 * @property {string} resource path + query of the resource
 * @property {string} resourcePath path of the resource
 * @property {string} resourceQuery query of the resource
 * @property {string} resourceFragment fragment of the resource
 * @property {string} context context directory for resolving
 * @property {LoaderItem[]} loaders loaders to run
 * @property {boolean} sourceMap whether source maps are enabled
 * @property {boolean} extractSourceMap whether to extract a source map from the resource
 * @property {boolean} useSourceMap whether the module uses source maps
 * @property {boolean} useSimpleSourceMap whether the module uses simple source maps
 * @property {boolean} validate whether loader options are validated
 * @property {import("../../declarations/WebpackOptions").Loader=} loader custom values available in the loader context
 * @property {ContextKeysData} contextKeys what the main-thread loader context has, for the keys the thread's lacks
 * @property {string=} mode mode
 * @property {string=} target target
 * @property {boolean=} minimize minimize
 * @property {string} rootContext root context
 * @property {Environment=} environment environment
 * @property {boolean=} hot hot
 * @property {WorkerCompilation} compilation compilation snapshot
 */

const LOGGER_METHODS = [
	"error",
	"warn",
	"info",
	"log",
	"debug",
	"assert",
	"trace",
	"clear",
	"status",
	"group",
	"groupCollapsed",
	"groupEnd",
	"profile",
	"profileEnd",
	"time",
	"timeLog",
	"timeEnd",
	"timeAggregate",
	"timeAggregateEnd"
];

/**
 * Reads a resource and extracts its source map when asked.
 * @param {LoaderContext} context the RPC context
 * @param {LoaderWorkerData} data the job
 * @param {string} resourcePath the path to read, as the pitch phase left it
 * @returns {Promise<{ source: string | Buffer, map: RawSourceMap | string | undefined }>} the resource
 */
const readResource = async (context, data, resourcePath) => {
	// A pitch may leave a path with a scheme; only the main thread's
	// `readResource` taps can read that, as on the main-thread path
	const source = getScheme(resourcePath)
		? await context.callMain("readResource", [resourcePath]).then((result) => {
				const value = /** @type {string | Buffer} */ (result);
				return value instanceof Uint8Array && !Buffer.isBuffer(value)
					? Buffer.from(value)
					: value;
			})
		: await /** @type {Promise<Buffer>} */ (
				new Promise((resolve, reject) => {
					fs.readFile(resourcePath, (error, result) =>
						error ? reject(error) : resolve(result)
					);
				})
			);
	if (!data.extractSourceMap) return { source, map: undefined };

	const extractSourceMap = require("../module/extractSourceMap");

	if (!data.useSourceMap && !data.useSimpleSourceMap) {
		return {
			source: extractSourceMap.removeSourceMappingURL(source),
			map: undefined
		};
	}
	try {
		const result = await extractSourceMap(
			source,
			resourcePath,
			(resourcePath) =>
				/** @type {Promise<string | Buffer>} */ (
					context.callMain("readResource", [resourcePath]).then(
						(result) => {
							const value = /** @type {string | Buffer} */ (result);
							return value instanceof Uint8Array && !Buffer.isBuffer(value)
								? Buffer.from(value)
								: value;
						},
						(/** @type {ThrownValue} */ error) => {
							throw new Error(
								`Failed to parse source map. ${toError(error).message}`
							);
						}
					)
				)
		);
		return { source: result.source, map: result.sourceMap };
	} catch (error) {
		context.callMainNoWait("emitWarning", [encodeError(toError(error))]);
		return { source, map: undefined };
	}
};

/**
 * The context thread-side loaders receive. It mirrors the subset thread-loader supports.
 * @param {LoaderContext} context the RPC context
 * @param {LoaderWorkerData} data the job
 * @returns {{ loaderContext: WorkerLoaderContext, buildDependencies: string[], state: { unsupported: (Error & { loader?: string }) | undefined, internal: boolean } }} the loader context, and what the loader did that must run on the main thread
 */
const createLoaderContext = (context, data) => {
	/** @type {string[]} */
	const buildDependencies = [];
	/** @type {Map<string, import("../logging/Logger").Logger>} */
	const loggers = new Map();
	/** @type {{ unsupported: (Error & { loader?: string }) | undefined, internal: boolean }} */
	const state = { unsupported: undefined, internal: false };
	/**
	 * Records the first thing the running loader did that needs the main
	 * thread, which then builds the module and later ones with that loader.
	 * @param {Error} error what the loader did
	 * @returns {Error} the same error, for the caller to throw
	 */
	const reportUnsupported = (error) => {
		if (state.unsupported !== undefined) return error;
		const loader = loaderContext.loaders[loaderContext.loaderIndex];
		/** @type {Error & { loader?: string }} */ (error).loader =
			loader && /** @type {{ path?: string }} */ (loader).path;
		state.unsupported = error;
		return error;
	};
	const remote = createRemoteClient(
		(op) => /** @type {RemoteReply} */ (context.callMainSync("remote", [op])),
		reportUnsupported,
		(api) => {
			// The first one per job is enough: the main thread tells once per loader
			if (state.internal) return;
			state.internal = true;
			context.callMainNoWait("internalApi", [api, loaderContext.loaderIndex]);
		}
	);
	/**
	 * Adds what a main-thread resolve recorded, failed lookups included, to this
	 * context before the loader goes on, so it owns those dependencies.
	 * @param {Promise<CloneableValue>} reply the RPC reply
	 * @returns {Promise<string | false>} the resolved path
	 */
	const resolveOnMain = (reply) =>
		reply.then((value) => {
			const [error, result, files, directories, missing] =
				/** @type {ResolveReply} */ (value);
			for (const file of files) loaderContext.addDependency(file);
			for (const directory of directories) {
				loaderContext.addContextDependency(directory);
			}
			for (const file of missing) loaderContext.addMissingDependency(file);
			if (error !== null) throw decodeError(error);
			return /** @type {string | false} */ (result);
		});
	/**
	 * @param {string} key a key from `getValidationKey`
	 * @returns {boolean} whether a thread found these options valid for this schema
	 */
	const isValidated = (key) => {
		if (knownValidations.has(key)) return true;
		const known = context.callMainSync("isValidatedOptions", [key]) === true;
		if (known) rememberValidation(key);
		return known;
	};
	/** @type {WorkerLoaderContext} */
	const loaderContext = {
		version: 2,
		getOptions: (schema, configuration, check) => {
			let { options } = loaderContext.loaders[loaderContext.loaderIndex];
			if (typeof options === "string") {
				if (options.startsWith("{") && options.endsWith("}")) {
					try {
						options = /** @type {LoaderOptions} */ (parseJson(options));
					} catch (error) {
						throw new Error(
							`Cannot parse string options: ${toError(error).message}`,
							{ cause: error }
						);
					}
				} else {
					options = querystring.parse(options, "&", "=", { maxKeys: 0 });
				}
			}
			if (options === null || options === undefined) options = {};
			if (schema && data.validate) {
				const key = getValidationKey(
					schema,
					options,
					data.loaders[loaderContext.loaderIndex].loader,
					data.compilation.outputOptions.hashFunction
				);
				if (key !== undefined && isValidated(key)) return options;

				const validateSchema = require("../util/validateSchema");

				validateSchema(
					schema,
					/** @type {ValidatedValue} */ (options),
					configuration,
					check,
					{
						name: "Loader",
						baseDataPath: "options"
					}
				);
				if (key !== undefined) {
					rememberValidation(key);
					context.callMainNoWait("validatedOptions", [key]);
				}
			}
			return options;
		},
		emitWarning: (/** @type {Error | string} */ warning) => {
			context.callMainNoWait("emitWarning", [
				encodeError(toError(warning)),
				loaderContext.loaderIndex
			]);
		},
		emitError: (/** @type {Error | string} */ error) => {
			context.callMainNoWait("emitError", [
				encodeError(toError(error)),
				loaderContext.loaderIndex
			]);
		},
		getLogger: (name = "webpack") => {
			const loggerIndex = loaderContext.loaderIndex;
			/**
			 * @param {string} loggerName logger name
			 * @returns {import("../logging/Logger").Logger} the facade
			 */
			const create = (loggerName) => {
				const loggerKey = `${loggerIndex}|${loggerName}`;
				const cached = loggers.get(loggerKey);
				if (cached !== undefined) return cached;
				context.callMainNoWait("getLogger", [loggerName, loggerIndex]);
				/** @type {Record<string, (...args: CloneableValue[]) => void>} */
				const methods = {};
				for (const method of LOGGER_METHODS) {
					methods[method] = (...args) => {
						context.callMainNoWait("logger", [
							loggerName,
							method,
							args,
							loggerIndex
						]);
					};
				}
				const created = /** @type {Logger} */ (
					/** @type {Partial<Logger>} */ (methods)
				);
				created.getChildLogger = (childName) =>
					create(
						`${loggerName}/${
							typeof childName === "function" ? childName() : childName
						}`
					);
				loggers.set(loggerKey, created);
				return created;
			};
			return create(name);
		},
		resolve: (resolveContext, request, callback) => {
			resolveOnMain(
				context.callMain("resolve", [resolveContext, request])
			).then(
				(result) => callback(null, /** @type {string} */ (result)),
				(/** @type {ThrownValue} */ error) => callback(toError(error))
			);
		},
		getResolve: (options) => (resolveContext, request, callback) => {
			const promise = resolveOnMain(
				context.callMain("getResolve", [
					asCloneable(options),
					resolveContext,
					request
				])
			);
			if (callback) {
				promise.then(
					(result) => callback(null, /** @type {string} */ (result)),
					(/** @type {ThrownValue} */ error) => callback(toError(error))
				);
				return;
			}
			return /** @type {Promise<string>} */ (promise);
		},
		loadModule: (request, callback) => {
			context.callMain("loadModule", [request]).then(
				(result) => {
					const values =
						/** @type {[string | Buffer | undefined, string | RawSourceMap | undefined]} */ (
							result
						);
					const source = values[0];
					callback(
						null,
						source instanceof Uint8Array && !Buffer.isBuffer(source)
							? Buffer.from(source)
							: source,
						values[1]
					);
				},
				(/** @type {ThrownValue} */ error) => callback(toError(error))
			);
		},
		importModule: (request, options, callback) => {
			const promise = context.callMain("importModule", [request, options]);
			if (callback) {
				promise.then(
					(result) => callback(null, result),
					(/** @type {ThrownValue} */ error) => callback(toError(error))
				);
				return;
			}
			return promise;
		},
		exec: (/** @type {string} */ code, /** @type {string} */ filename) => {
			const NodeModule = /** @type {NodeModuleConstructor} */ (NativeModule);
			const module =
				// The loader context as parent, as on the main thread
				new NodeModule(filename, loaderContext);
			module.paths = NodeModule._nodeModulePaths(loaderContext.context);
			module.filename = filename;
			module._compile(code, filename);
			return module.exports;
		},
		addBuildDependency: (/** @type {string} */ filename) => {
			buildDependencies.push(filename);
		},
		fs,
		options: { context: data.rootContext },
		utils: {
			absolutify: (
				/** @type {string} */ context,
				/** @type {string} */ request
			) => absolutify(context, request),
			contextify: (
				/** @type {string} */ context,
				/** @type {string} */ request
			) => contextify(context, request),
			createHash: (type) =>
				createHash(type || data.compilation.outputOptions.hashFunction)
		},
		webpack: true,
		mode: data.mode,
		sourceMap: data.sourceMap,
		target: data.target,
		minimize: data.minimize,
		resourceQuery: data.resourceQuery,
		resourceFragment: data.resourceFragment,
		resourcePath: data.resourcePath,
		environment: data.environment,
		rootContext: data.rootContext,
		hot: data.hot,
		context: data.context,
		hashFunction: data.compilation.outputOptions.hashFunction,
		hashDigest: data.compilation.outputOptions.hashDigest,
		hashDigestLength: data.compilation.outputOptions.hashDigestLength,
		hashSalt: data.compilation.outputOptions.hashSalt,
		_compilation: remote.compilation,
		loaders: data.loaders,
		loaderIndex: 0,
		_compiler: remote.compiler,
		_module: remote.module,
		// The loader runner replaces these before any loader runs
		addDependency: () => {},
		addContextDependency: () => {},
		addMissingDependency: () => {},
		// The main thread's: it records the asset on the real module
		emitFile: (name, content, sourceMap, assetInfo) =>
			remote.loaderContext.emitFile(name, content, sourceMap, assetInfo)
	};
	Object.assign(loaderContext, data.loader);
	addContextKeys(loaderContext, data.contextKeys, remote.loaderContext);
	loaderContext.target = data.target;
	loaderContext.environment = data.environment;
	return { loaderContext, buildDependencies, state };
};

/**
 * Distinct loader option sets a thread keeps, so the next job of the same rule
 * gets the same object. A thread rarely sees more than a few.
 */
const MAX_SHARED_OPTIONS = 64;

/** @type {Map<string, LoaderItem["options"]>} */
const sharedOptions = new Map();

/** @type {WeakMap<Schema | LoaderOptions, Map<HashFunction, string>>} */
const objectDigests = new WeakMap();

/** @type {Set<string>} */
const knownValidations = new Set();

/**
 * @param {string} key a key from `getValidationKey` of options found valid
 * @returns {void}
 */
const rememberValidation = (key) => {
	if (knownValidations.size >= MAX_SHARED_OPTIONS) knownValidations.clear();
	knownValidations.add(key);
};

/**
 * @param {Schema | LoaderOptions} value a schema or options object
 * @param {HashFunction} hashFunction `output.hashFunction`
 * @returns {string} a digest of it, kept while the object lives
 */
const digest = (value, hashFunction) => {
	let digests = objectDigests.get(value);
	if (digests === undefined) {
		digests = new Map();
		objectDigests.set(value, digests);
	}
	let result = digests.get(hashFunction);
	if (result === undefined) {
		result = /** @type {string} */ (
			createHash(hashFunction).update(serialize(value)).digest("hex")
		);
		digests.set(hashFunction, result);
	}
	return result;
};

/**
 * WHY: compiling a loader's schema costs a fresh thread 110-150ms, the time
 * of 20-30 Babel jobs, though another thread already found the same options
 * valid. The key names a loader, its schema and its options.
 * @param {Schema | (() => Schema)} schema the schema, or a function returning it
 * @param {LoaderOptions} options the options
 * @param {string} loader the loader's path
 * @param {HashFunction} hashFunction `output.hashFunction`
 * @returns {string | undefined} the key, unless the schema or options are not plain data
 */
const getValidationKey = (schema, options, loader, hashFunction) => {
	// A schema function is called only when the options are invalid
	if (typeof schema === "function") return undefined;
	try {
		return `${loader}\0${digest(schema, hashFunction)}\0${digest(
			options,
			hashFunction
		)}`;
	} catch (_err) {
		// A value v8 cannot serialize is validated each time
		return undefined;
	}
};

/**
 * Gives each loader the options object an earlier job in this thread got for
 * equal options. Every job brings a fresh copy, but loaders cache what they
 * build from their options by the object: babel-loader's `@babel/core` would
 * load its presets again for every module, which costs more than the thread
 * saves.
 * @param {LoaderItem[]} loaders the job's loaders
 * @returns {LoaderItem[]} the loaders, with shared options objects
 */
const shareOptions = (loaders) =>
	loaders.map((item) => {
		const { options } = item;
		if (options === null || typeof options !== "object") return item;
		const key = `${item.loader}\0${serialize(options).toString("latin1")}`;
		let shared = sharedOptions.get(key);
		if (shared === undefined) {
			if (sharedOptions.size >= MAX_SHARED_OPTIONS) sharedOptions.clear();
			sharedOptions.set(key, (shared = options));
		}
		return shared === options ? item : { ...item, options: shared };
	});

/**
 * Runs a loader chain in a worker.
 * @param {LoaderContext} context the RPC context
 * @param {LoaderWorkerData} data the job
 * @returns {Promise<LoaderResult>} the loader result
 */
const runLoadersInWorker = async (context, data) => {
	data.loaders = shareOptions(data.loaders);
	const { loaderContext, buildDependencies, state } = createLoaderContext(
		context,
		data
	);
	return new Promise((resolve, reject) => {
		runLoaders(
			{
				resource: data.resource,
				resourceContext: data.context,
				loaders: data.loaders,
				context: loaderContext,
				// Read only when no pitch answered, and the path the pitch phase left
				// A path with a scheme is the `readResource` taps' to depend on
				processResource: (ctx, resourcePath, callback) => {
					if (!getScheme(resourcePath)) {
						ctx.addDependency(resourcePath);
					}
					readResource(context, data, resourcePath).then(
						(resource) => callback(null, resource.source, resource.map),
						(/** @type {ThrownValue} */ error) => callback(toError(error))
					);
				}
			},
			(error, result) => {
				// Even when the loader caught it: the result could depend on what failed
				if (state.unsupported !== undefined) {
					reject(state.unsupported);
					return;
				}
				if (error) {
					const loaderError =
						/** @type {Error & { loaderIndex?: number, buildDependencies?: string[] }} */ (
							toError(error)
						);
					if (result) {
						Object.assign(loaderError, {
							cacheable: result.cacheable,
							notCacheableReasons: result.notCacheableReasons || [],
							fileDependencies: result.fileDependencies || [],
							contextDependencies: result.contextDependencies || [],
							missingDependencies: result.missingDependencies || [],
							buildDependencies
						});
					} else {
						loaderError.buildDependencies = buildDependencies;
					}
					loaderError.loaderIndex = loaderContext.loaderIndex;
					loaderError.message = `Loader thread (worker ${context.workerId}): ${loaderError.message}`;
					reject(loaderError);
					return;
				}
				if (!result) {
					reject(new Error("Loader runner returned no result"));
					return;
				}
				const {
					result: loaderResult,
					cacheable,
					fileDependencies,
					contextDependencies,
					missingDependencies
				} = result;
				resolve({
					result: loaderResult,
					cacheable: cacheable === undefined ? true : cacheable,
					notCacheableReasons: [...(result.notCacheableReasons || [])],
					fileDependencies: [...fileDependencies],
					contextDependencies: [...contextDependencies],
					missingDependencies: [...missingDependencies],
					buildDependencies
				});
			}
		);
	});
};

module.exports.UnsupportedLoaderThreadApiError =
	UnsupportedLoaderThreadApiError;
module.exports.createRemoteClient = createRemoteClient;
module.exports.createRemoteServer = createRemoteServer;
module.exports.runLoaders = runLoadersInWorker;
