/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const UnsupportedLoaderThreadApiError = require("../errors/UnsupportedLoaderThreadApiError");
const getSymbolDescription = require("../util/getSymbolDescription");

/** @import Compilation from "../Compilation.js" */
/** @import Compiler from "../Compiler.js" */
/** @import NormalModule, { AnyLoaderContext } from "../module/NormalModule.js" */
/** @import { CloneableValue } from "../worker/protocol.js" */

// --- Remote objects: `this._module`, `this._compilation` and `this._compiler` ---
// The thread holds proxies; every access is a synchronous call the main thread
// answers with `createRemoteServer`. Both sides live here so they cannot drift.

/**
 * A value on the wire. Objects and functions travel as handles, so a write
 * through a proxy reaches the real object and identity holds; data a loader
 * passes in travels as a copy.
 * - `["v", value]` a primitive or a copied value (typed arrays, dates, regexps)
 * - `["B", bytes]` a copied `Buffer`, which a clone turns into a plain `Uint8Array`
 * - `["h", id, kind]` a main-thread object (`"o"`), array (`"a"`) or function (`"f"`)
 * - `["b", owner, key]` a generic built-in method, run on the thread itself
 * - `["o", entries]` / `["a", items]` a plain object or array from the thread, whose values are `Wire`s too
 * - `["u", reason]` an unsupported value, reported by the thread before it falls back
 * @typedef {["v", CloneableValue] | ["B", Uint8Array] | ["h", number, "o" | "a" | "f"] | ["b", "Array" | "Object" | "Function", string] | ["o", [string, CloneableValue][]] | ["a", CloneableValue[]] | ["u", string]} Wire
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
		if (getSymbolDescription(own) === key[1]) return own;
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
 * Puts a copied value on the wire, tagging a `Buffer` so the other side gets one back.
 * @param {RemoteValue} value a value `isCopied` accepts
 * @returns {Wire} it on the wire
 */
const writeCopied = (value) => {
	if (!Buffer.isBuffer(value)) {
		return ["v", /** @type {CloneableValue} */ (value)];
	}
	// A clone copies the whole `ArrayBuffer`: for a small `Buffer`, the 8 KiB
	// pool it shares, which the other side would then keep alive
	return [
		"B",
		value.byteLength === value.buffer.byteLength ? value : new Uint8Array(value)
	];
};

/**
 * Restores a `Buffer` over the bytes the clone already copied.
 * @param {Uint8Array} bytes the cloned bytes
 * @returns {Buffer} a `Buffer` sharing them
 */
const readBuffer = (bytes) =>
	Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);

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
			if (typeof value === "symbol") {
				return ["u", "Reading a symbol from webpack's objects"];
			}
			return ["v", /** @type {CloneableValue} */ (value)];
		}
		if (isCopied(value)) return writeCopied(value);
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
			case "B":
				return readBuffer(wire[1]);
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
	/** @type {Set<RemoteObject> | undefined} */
	let ancestors;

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
		const description = getSymbolDescription(/** @type {symbol} */ (key));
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
		const array = Array.isArray(value);
		const prototype = array ? undefined : Object.getPrototypeOf(value);
		if (array || prototype === Object.prototype || prototype === null) {
			const object = toRemote(value);
			if (ancestors === undefined) ancestors = new Set();
			if (ancestors.has(object)) {
				return unsupported("Passing a circular object to webpack's objects");
			}
			ancestors.add(object);
			try {
				if (array) return ["a", value.map(write)];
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
			} finally {
				ancestors.delete(object);
			}
		}
		if (isCopied(value)) return writeCopied(value);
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
			case "u":
				return unsupported(wire[1]);
			case "v":
				return wire[1];
			case "B":
				return readBuffer(wire[1]);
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
			defineProperty() {
				return unsupported("Defining a property on webpack's objects");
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

module.exports.createRemoteClient = createRemoteClient;
module.exports.createRemoteServer = createRemoteServer;
