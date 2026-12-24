/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

/*

Format:

File -> Section*
Section -> ObjectSection | ReferenceSection | EscapeSection | OtherSection

ObjectSection -> ESCAPE (
	number:relativeOffset (number > 0) |
	string:request (string|null):export
) Section:value* ESCAPE ESCAPE_END_OBJECT
ReferenceSection -> ESCAPE number:relativeOffset (number < 0)
EscapeSection -> ESCAPE ESCAPE_ESCAPE_VALUE (escaped value ESCAPE)
OtherSection -> any (except ESCAPE), undefined included

Why using null as escape value?
Multiple null values can merged by the BinaryMiddleware, which makes it very efficient
Technically any value can be used.

*/

"use strict";

const createHash = require("../util/createHash");
const testRegExp = require("../util/testRegExp");
const SerializerMiddleware = require("./SerializerMiddleware");
const registry = require("./registry");

const { NOT_SERIALIZABLE, serializers, serializerInversed, loaders } = registry;

registry.registerBuiltinSerializers();

/** @import { Loader } from "./registry.js" */

/** @import { Logger } from "../logging/Logger.js" */
/** @import { HashFunction } from "../util/Hash.js" */
/**
 * @import {
 * 	LazyFunction,
 * 	LazyOptions,
 * 	LazyTarget
 * } from "./SerializerMiddleware.js"
 */
/**
 * @import {
 * 	ComplexSerializableType,
 * 	PrimitiveSerializableType
 * } from "./types.js"
 */

/** @typedef {KnownSerializedObjectTypes[keyof KnownSerializedObjectTypes]} KnownSerializedObject */

// TODO in the next major release: drop the `EXPECTED_OBJECT` fallback; registered classes go in `KnownSerializedObjectTypes`
// types-coverage-ignore object: a plugin can register a class this type does not list
/**
 * An object the middleware writes, of any class a serializer is registered for.
 * @typedef {KnownSerializedObject | EXPECTED_OBJECT} SerializedObject
 */

/**
 * A class a serializer can be registered for; it finds one by an object's.
 * @typedef {abstract new (...params: never[]) => SerializedObject} Constructor
 */

/**
 * Defines the object serializer snapshot type used by this module.
 * @typedef {object} ObjectSerializerSnapshot
 * @property {number} length
 * @property {number} cycleStackSize
 * @property {number} referenceableSize
 * @property {number} currentPos
 * @property {number} objectTypeLookupSize
 * @property {number} currentPosTypeLookup
 */

/** @typedef {SerializedObject | string} ReferenceableItem */

/**
 * Holds `read`, `setCircularReference` and `rest` for a deserializer context.
 * An own `rest` accessor would put the context into dictionary mode, making
 * every `read` and `rest` a dictionary lookup on a per-module hot path.
 */
class ObjectDeserializerContextBase {
	/**
	 * @param {() => ComplexSerializableType} read reads the next value of the stream
	 * @param {(value: ReferenceableItem) => void} setCircularReference registers an item being deserialized
	 */
	constructor(read, setCircularReference) {
		this.read = read;
		this.setCircularReference = setCircularReference;
	}

	// type-only cursor advance; same object, retyped to the tuple tail
	get rest() {
		return this;
	}
}

/**
 * First tuple element; element type for an open array; `never` once exhausted,
 * so a read or write past the declared tuple fails to type-check.
 * @template T
 * @typedef {T extends readonly [infer H, ...infer _Rest] ? H : T extends readonly [] ? never : T extends readonly (infer E)[] ? E : never} Head
 */

/**
 * Tuple without its first element; unchanged when `T` is an open array.
 * @template T
 * @typedef {T extends readonly [infer _First, ...infer R] ? R : T} Tail
 */

/**
 * Writes the head of `T`. A method, so a context positioned on a tuple passes
 * where a base class takes one positioned on any serializable values.
 * @template T
 * @typedef {{ write(value: Head<T>): ObjectSerializerContext<Tail<T>> }["write"]} SerializerWrite
 */

/**
 * Defines the object serializer context type used by this module.
 * `T` is the tuple of values written in order; each `write` consumes the head.
 * @template [T=readonly ComplexSerializableType[]]
 * @typedef {object} ObjectSerializerContext
 * @property {SerializerWrite<T>} write
 * @property {(value: ReferenceableItem) => void} setCircularReference
 * @property {() => ObjectSerializerSnapshot} snapshot
 * @property {(snapshot: ObjectSerializerSnapshot) => void} rollback
 * @property {((item: ComplexSerializableType) => void)=} writeLazy
 * @property {(<T>(item: T | (() => T | Promise<T>), obj: LazyOptions | undefined) => LazyFunction<T, PrimitiveSerializableType[], LazyTarget, LazyOptions>)=} writeSeparate
 */

/**
 * Defines the object deserializer context type used by this module.
 * `T` is the tuple of values read in order: `read` returns the head, and `rest`
 * re-types the same context to `Tail<T>` so successive reads stay positional.
 * @template [T=readonly ComplexSerializableType[]]
 * @typedef {object} ObjectDeserializerContext
 * @property {() => Head<T>} read
 * @property {ObjectDeserializerContext<Tail<T>>} rest
 * @property {(value: ReferenceableItem) => void} setCircularReference
 */

/**
 * Defines the object serializer type used by this module.
 * Methods, so a serializer may narrow `value` to the class it is registered for.
 * @template {object} [T=SerializedObject]
 * @typedef {{ serialize(value: T, context: ObjectSerializerContext): void, deserialize(context: ObjectDeserializerContext): T }} ObjectSerializer
 */

/**
 * Updates map size using the provided map.
 * @template K, X
 * @param {Map<K, X>} map map
 * @param {number} size count of items to keep
 */
const setMapSize = (map, size) => {
	let i = 0;
	for (const item of map.keys()) {
		if (i++ >= size) {
			map.delete(item);
		}
	}
};

/**
 * Returns hash.
 * @param {Buffer} buffer buffer
 * @param {HashFunction} hashFunction hash function to use
 * @returns {string} hash
 */
const toHash = (buffer, hashFunction) => {
	const hash = createHash(hashFunction);
	hash.update(buffer);
	return hash.digest("latin1");
};

/** Marks an object whose children are still being written; never a real position. */
const IN_PROGRESS = -1;

const ESCAPE = null;
const ESCAPE_ESCAPE_VALUE = null;
const ESCAPE_END_OBJECT = true;

const CURRENT_VERSION = 2;

/** @typedef {{ request?: string, name?: string | number | null, serializer?: ObjectSerializer }} SerializerConfig */
/** @typedef {{ request?: string, name?: string | number | null, serializer: ObjectSerializer }} SerializerConfigWithSerializer */

/** @type {Set<string>} */
const loadedRequests = new Set();

/** @type {((request: string) => Promise<void>) | undefined} */
let deprecatedImportFromCache;

// TODO in the next major release: remove, so a request read from the cache is only loaded through `registerLoader`
/**
 * Imports a request read from the cache that no `registerLoader` loader claims.
 * @param {string} request request read from the cache
 * @returns {Promise<void>} resolves once the request is loaded
 */
const importFromCache = (request) => {
	if (deprecatedImportFromCache === undefined) {
		deprecatedImportFromCache = require("util").deprecate(
			/**
			 * @param {string} request request read from the cache
			 * @returns {Promise<void>} resolves once the request is loaded
			 */
			(request) => {
				// resolve as `require` did, so a request without an extension still loads
				let specifier = request;
				try {
					specifier = require("../util/path").pathToFileURL(
						require.resolve(request)
					).href;
				} catch (_err) {
					// left to `import()`, e.g. for a package that only exports "import"
				}
				return import(specifier).then(
					() => {},
					(err) => {
						// Node.js 10 parses `import()` but can't run it
						if (err && err.message === "Not supported") {
							require(request);
							return;
						}
						throw err;
					}
				);
			},
			"Loading a cached class by import() of the request it was registered with is deprecated. Register the class before the cache is restored, or load its request with webpack.util.serialization.registerLoader().",
			"DEP_WEBPACK_SERIALIZATION_REQUIRE_FROM_CACHE"
		);
	}
	return deprecatedImportFromCache(request);
};

/** @type {Map<string, Promise<void>>} */
const pendingLoads = new Map();

/**
 * Runs the loaders matching a request, from `index` on, until one claims it.
 * A loader's RegExp is tested only once its turn comes, as it may be stateful.
 * @param {string} request request read from the cache
 * @param {[RegExp, Loader][]} entries the registered loaders
 * @param {number} index the first loader to try
 * @returns {boolean | Promise<boolean>} whether a loader claimed the request
 */
const runLoaders = (request, entries, index) => {
	for (let i = index; i < entries.length; i++) {
		const [regExp, loader] = entries[i];
		if (!testRegExp(regExp, request)) continue;
		const result = loader(request);
		if (
			result &&
			typeof (/** @type {Promise<boolean>} */ (result).then) === "function"
		) {
			// a later loader may still claim a request this one declines
			return /** @type {Promise<boolean>} */ (result).then(
				(claimed) => claimed || runLoaders(request, entries, i + 1)
			);
		}
		if (result) return true;
	}
	return false;
};

/**
 * Loads a request read from the cache with its loaders, or else by `import()`.
 * Restores waiting on the same request share one load.
 * @param {string} request request read from the cache
 * @returns {Promise<void> | undefined} a promise while the request loads
 */
const loadRequest = (request) => {
	const pending = pendingLoads.get(request);
	if (pending !== undefined) return pending;
	const claimed = runLoaders(request, [...loaders], 0);
	if (claimed === true) {
		loadedRequests.add(request);
		return;
	}
	const promise = (
		claimed === false
			? importFromCache(request)
			: claimed.then((isClaimed) =>
					isClaimed ? undefined : importFromCache(request)
				)
	).then(
		() => {
			pendingLoads.delete(request);
			loadedRequests.add(request);
		},
		(err) => {
			// a later restore loads the request again
			pendingLoads.delete(request);
			throw err;
		}
	);
	pendingLoads.set(request, promise);
	return promise;
};

/**
 * Thrown inside `deserialize` while a request loads asynchronously, so the
 * data is read again once the request is ready.
 */
class PendingLoad {
	/**
	 * @param {Promise<void>} promise resolves once the request is loaded
	 */
	constructor(promise) {
		this.promise = promise;
	}
}

/** @typedef {ComplexSerializableType[]} DeserializedType */
/** @typedef {PrimitiveSerializableType[]} SerializedType */
/** @typedef {{ logger?: Logger }} Context */

/** @typedef {(context: ObjectSerializerContext<ComplexSerializableType[]> | ObjectDeserializerContext<ComplexSerializableType[]>) => void} ExtendContext */

/**
 * Represents ObjectMiddleware.
 * @extends {SerializerMiddleware<DeserializedType, SerializedType, Context>}
 */
class ObjectMiddleware extends SerializerMiddleware {
	/**
	 * Creates an instance of ObjectMiddleware.
	 * @param {ExtendContext} extendContext context extensions
	 * @param {HashFunction} hashFunction hash function to use
	 */
	constructor(extendContext, hashFunction) {
		super();
		/** @type {ExtendContext} */
		this.extendContext = extendContext;
		/** @type {HashFunction} */
		this._hashFunction = hashFunction;
	}

	/**
	 * Gets serializer for.
	 * @param {ComplexSerializableType} object for serialization
	 * @returns {SerializerConfigWithSerializer} Serializer config
	 */
	static getSerializerFor(object) {
		/** @type {{ constructor: Constructor } | null} */
		const proto = Object.getPrototypeOf(object);
		/** @type {null | Constructor} */
		let c;
		if (proto === null) {
			// Object created with Object.create(null)
			c = null;
		} else {
			c = proto.constructor;
			if (!c) {
				throw new Error(
					"Serialization of objects with prototype without valid constructor property not possible"
				);
			}
		}
		const config = serializers.get(c);

		if (!config) {
			throw new Error(
				`No serializer registered for ${/** @type {Constructor} */ (c).name}`
			);
		}
		if (config === NOT_SERIALIZABLE) throw NOT_SERIALIZABLE;

		return /** @type {SerializerConfigWithSerializer} */ (config);
	}

	/**
	 * Gets deserializer for.
	 * @param {string} request request
	 * @param {string | null} name name
	 * @returns {ObjectSerializer} serializer
	 */
	static getDeserializerFor(request, name) {
		const key = `${request}/${name}`;
		const config = serializerInversed.get(key);
		const serializer = config === undefined ? undefined : config.serializer;

		if (serializer === undefined) {
			throw new Error(
				`No deserializer registered for ${key}. Register it before the cache is restored, or load its request with webpack.util.serialization.registerLoader()`
			);
		}

		return serializer;
	}

	/**
	 * Get deserializer for without error.
	 * @param {string} request request
	 * @param {string | null} name name
	 * @returns {ObjectSerializer | undefined} serializer
	 */
	static _getDeserializerForWithoutError(request, name) {
		const key = `${request}/${name}`;
		const config = serializerInversed.get(key);
		const serializer = config === undefined ? undefined : config.serializer;
		return serializer;
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {DeserializedType} data data
	 * @param {Context} context context object
	 * @returns {SerializedType | Promise<SerializedType> | null} serialized data
	 */
	serialize(data, context) {
		/** @type {PrimitiveSerializableType[]} */
		let result = [CURRENT_VERSION];
		let currentPos = 0;
		/** @type {Map<ReferenceableItem, number>} */
		let referenceable = new Map();
		/**
		 * Adds referenceable.
		 * @param {ReferenceableItem} item referenceable item
		 */
		const addReferenceable = (item) => {
			referenceable.set(item, currentPos++);
		};
		/** @type {Map<number, Buffer | [Buffer, Buffer] | Map<string, Buffer>>} */
		let bufferDedupeMap = new Map();
		/**
		 * Returns deduped buffer.
		 * @param {Buffer} buf buffer
		 * @returns {Buffer} deduped buffer
		 */
		const dedupeBuffer = (buf) => {
			const len = buf.length;
			const entry = bufferDedupeMap.get(len);
			if (entry === undefined) {
				bufferDedupeMap.set(len, buf);
				return buf;
			}
			if (Buffer.isBuffer(entry)) {
				// Comparing stops at the first differing byte; hashing reads both buffers whole
				if (buf.equals(entry)) {
					return entry;
				}
				bufferDedupeMap.set(len, [entry, buf]);
				return buf;
			} else if (Array.isArray(entry)) {
				if (entry.length < 16) {
					for (const item of entry) {
						if (buf.equals(item)) {
							return item;
						}
					}
					entry.push(buf);
					return buf;
				}
				/** @type {Map<string, Buffer>} */
				const newMap = new Map();
				const hash = toHash(buf, this._hashFunction);
				/** @type {undefined | Buffer} */
				let found;
				for (const item of entry) {
					const itemHash = toHash(item, this._hashFunction);
					newMap.set(itemHash, item);
					if (found === undefined && itemHash === hash) found = item;
				}
				bufferDedupeMap.set(len, newMap);
				if (found === undefined) {
					newMap.set(hash, buf);
					return buf;
				}
				return found;
			}
			const hash = toHash(buf, this._hashFunction);
			const item = entry.get(hash);
			if (item !== undefined) {
				return item;
			}
			entry.set(hash, buf);
			return buf;
		};
		let currentPosTypeLookup = 0;
		/** @type {Map<SerializerConfigWithSerializer, number>} */
		let objectTypeLookup = new Map();
		/**
		 * One-entry cache in front of `objectTypeLookup`, since runs of one class are common.
		 * @type {SerializerConfigWithSerializer | undefined}
		 */
		let lastConfig;
		/** @type {number} */
		let lastConfigIndex = 0;
		/** @type {ComplexSerializableType[]} */
		const cycleStack = [];
		/**
		 * Returns stack.
		 * @param {ComplexSerializableType} item item to stack
		 * @returns {string} stack
		 */
		const stackToString = (item) => {
			const arr = [...cycleStack, item];
			return arr
				.map((item) => {
					if (typeof item === "string") {
						if (item.length > 100) {
							return `String ${JSON.stringify(item.slice(0, 100)).slice(
								0,
								-1
							)}..."`;
						}
						return `String ${JSON.stringify(item)}`;
					}
					try {
						const { request, name } = ObjectMiddleware.getSerializerFor(item);
						if (request) {
							return `${request}${name ? `.${name}` : ""}`;
						}
					} catch (_err) {
						// ignore -> fallback
					}
					if (typeof item === "object" && item !== null) {
						if (item.constructor) {
							if (item.constructor === Object) {
								return `Object { ${Object.keys(item).join(", ")} }`;
							}
							if (item.constructor === Map) {
								return `Map { ${
									/** @type {Map<ComplexSerializableType, ComplexSerializableType>} */ (
										item
									).size
								} items }`;
							}
							if (item.constructor === Array) {
								return `Array { ${
									/** @type {ComplexSerializableType[]} */ (item).length
								} items }`;
							}
							if (item.constructor === Set) {
								return `Set { ${
									/** @type {Set<ComplexSerializableType>} */ (item).size
								} items }`;
							}
							if (item.constructor === RegExp) {
								return item.toString();
							}
							return `${item.constructor.name}`;
						}
						return `Object [null prototype] { ${Object.keys(item).join(
							", "
						)} }`;
					}
					if (typeof item === "bigint") {
						return `BigInt ${item}n`;
					}
					try {
						return `${item}`;
					} catch (err) {
						return `(${/** @type {Error} */ (err).message})`;
					}
				})
				.join(" -> ");
		};
		/** @type {undefined | WeakSet<Error>} */
		let hasDebugInfoAttached;
		/**
		 * Appends the path from the root to `item`, once per error.
		 * @param {Error} err error thrown while writing `item`
		 * @param {ComplexSerializableType} item item being written
		 * @returns {Error} err
		 */
		const attachSerializationPath = (err, item) => {
			if (hasDebugInfoAttached === undefined) {
				hasDebugInfoAttached = new WeakSet();
			}
			if (!hasDebugInfoAttached.has(err)) {
				err.message += `\nwhile serializing ${stackToString(item)}`;
				hasDebugInfoAttached.add(err);
			}
			return err;
		};
		// Dispatched on `typeof` first: two thirds of the items are numbers,
		// booleans and `undefined`, and only 3% are buffers.
		/**
		 * Writes one item into the output; the context is returned so writes chain.
		 * @param {ComplexSerializableType} item item to serialize
		 * @returns {ObjectSerializerContext<ComplexSerializableType[]>} context
		 */
		const process = (item) => {
			switch (typeof item) {
				case "number":
				case "boolean":
					result.push(item);
					return ctx;
				case "string": {
					if (item.length > 1) {
						// short strings are shorter when not emitting a reference (this saves 1 byte per empty string)
						// check if we can emit a reference
						const ref = referenceable.get(item);
						if (ref !== undefined) {
							const offset = ref - currentPos;
							if (
								// One far ref -> 5 bytes (`null` + offset), one near ref -> 2/3 bytes
								offset >= -32768 ||
								// long enough that the ref wins, keep it
								item.length >= 4 ||
								// multibyte -> inline would be even bigger, keep it
								Buffer.byteLength(item) !== item.length
							) {
								// A back-reference is `null` + the offset.
								result.push(ESCAPE, offset);
								return ctx;
							}
						}
						referenceable.set(item, currentPos++);
					}

					if (item.length > 102400 && context.logger) {
						context.logger.warn(
							`Serializing big strings (${Math.round(
								item.length / 1024
							)}kiB) impacts deserialization performance (consider using Buffer instead and decode when needed)`
						);
					}

					result.push(item);
					return ctx;
				}
				case "undefined":
					// the binary middleware stores it natively, in half the entries
					result.push(item);
					return ctx;
				case "object": {
					// ESCAPE is null, so this covers null too
					if (item === ESCAPE) {
						result.push(ESCAPE, ESCAPE_ESCAPE_VALUE);
						return ctx;
					}

					// buffers and objects share one reference table, so a single
					// lookup answers both before the costlier buffer test
					const ref = referenceable.get(item);
					if (ref !== undefined) {
						if (ref === IN_PROGRESS) {
							throw attachSerializationPath(
								new Error(
									"This is a circular references. To serialize circular references use 'setCircularReference' somewhere in the circle during serialize and deserialize."
								),
								item
							);
						}
						result.push(ESCAPE, ref - currentPos);
						return ctx;
					}

					if (Buffer.isBuffer(item)) {
						const alreadyUsedBuffer = dedupeBuffer(item);
						if (alreadyUsedBuffer !== item) {
							const ref = referenceable.get(alreadyUsedBuffer);
							if (ref !== undefined) {
								referenceable.set(item, ref);
								result.push(ESCAPE, ref - currentPos);
								return ctx;
							}
							item = alreadyUsedBuffer;
						}
						referenceable.set(item, currentPos++);

						result.push(/** @type {Buffer} */ (item));
						return ctx;
					}

					// Keyed by the registration itself: one per class, so it stands in for
					// `${request}/${name}` without building that string per object.
					/** @type {{ constructor: Constructor } | null} */
					const proto = Object.getPrototypeOf(item);
					const registered = serializers.get(
						proto === null ? null : proto.constructor
					);
					/** @type {SerializerConfigWithSerializer} */
					let config;
					if (registered !== undefined && registered.serializer !== undefined) {
						config = /** @type {SerializerConfigWithSerializer} */ (registered);
					} else {
						try {
							// re-resolved so the miss reports which class is unregistered
							config = ObjectMiddleware.getSerializerFor(
								/** @type {Constructor} */
								(item)
							);
						} catch (err) {
							if (err === NOT_SERIALIZABLE) throw err;
							throw attachSerializationPath(/** @type {Error} */ (err), item);
						}
					}
					const { request, name, serializer } = config;
					const lastIndex =
						config === lastConfig
							? lastConfigIndex
							: objectTypeLookup.get(config);

					if (lastIndex === undefined) {
						lastConfigIndex = currentPosTypeLookup++;
						objectTypeLookup.set(config, lastConfigIndex);

						result.push(ESCAPE, request, name);
					} else {
						lastConfigIndex = lastIndex;
						result.push(ESCAPE, currentPosTypeLookup - lastIndex);
					}
					lastConfig = config;

					referenceable.set(item, IN_PROGRESS);
					cycleStack.push(item);

					try {
						serializer.serialize(item, ctx);
					} catch (err) {
						cycleStack.pop();
						if (err !== NOT_SERIALIZABLE) {
							attachSerializationPath(/** @type {Error} */ (err), item);
						}
						throw err;
					}
					cycleStack.pop();

					result.push(ESCAPE, ESCAPE_END_OBJECT);

					referenceable.set(item, currentPos++);
					return ctx;
				}
				case "function": {
					if (!SerializerMiddleware.isLazy(item)) {
						throw attachSerializationPath(
							new Error(`Unexpected function ${item}`),
							item
						);
					}

					/** @type {SerializedType | LazyFunction<SerializedType, ComplexSerializableType[], LazyTarget, LazyOptions | undefined> | undefined} */
					const serializedData =
						SerializerMiddleware.getLazySerializedValue(item);

					if (serializedData !== undefined) {
						if (typeof serializedData === "function") {
							result.push(serializedData);
						} else {
							throw attachSerializationPath(new Error("Not implemented"), item);
						}
					} else if (SerializerMiddleware.isLazy(item, this)) {
						throw attachSerializationPath(new Error("Not implemented"), item);
					} else {
						const data =
							/** @type {() => PrimitiveSerializableType[] | Promise<PrimitiveSerializableType[]>} */
							(
								SerializerMiddleware.serializeLazy(
									item,
									(/** @type {ComplexSerializableType} */ data) =>
										this.serialize([data], context)
								)
							);
						SerializerMiddleware.setLazySerializedValue(item, data);
						result.push(data);
					}
					return ctx;
				}
				default:
					result.push(item);
			}
			return ctx;
		};
		/** @type {ObjectSerializerContext<ComplexSerializableType[]>} */
		let ctx = {
			write: process,
			setCircularReference(ref) {
				addReferenceable(ref);
			},
			snapshot() {
				return {
					length: result.length,
					cycleStackSize: cycleStack.length,
					referenceableSize: referenceable.size,
					currentPos,
					objectTypeLookupSize: objectTypeLookup.size,
					currentPosTypeLookup
				};
			},
			rollback(snapshot) {
				result.length = snapshot.length;
				cycleStack.length = snapshot.cycleStackSize;
				// a `setCircularReference` since the snapshot replaced a marker on an
				// item already keyed here, which `setMapSize` cannot undo
				for (let i = 0; i < cycleStack.length; i++) {
					const item = /** @type {ReferenceableItem} */ (cycleStack[i]);
					const ref = referenceable.get(item);
					if (ref !== undefined && ref >= snapshot.currentPos) {
						referenceable.set(item, IN_PROGRESS);
					}
				}
				setMapSize(referenceable, snapshot.referenceableSize);
				currentPos = snapshot.currentPos;
				setMapSize(objectTypeLookup, snapshot.objectTypeLookupSize);
				lastConfig = undefined;
				currentPosTypeLookup = snapshot.currentPosTypeLookup;
			},
			...context
		};
		this.extendContext(ctx);

		try {
			for (const item of data) {
				process(item);
			}
			return result;
		} catch (err) {
			if (err === NOT_SERIALIZABLE) return null;

			throw err;
		} finally {
			// Drop these references, which would otherwise leak: v8 optimizes the
			// generated code for this `ctx.write`, so an inline cache on
			// `Dependency.prototype.serialize` keeps pointing at it.
			data =
				result =
				referenceable =
				bufferDedupeMap =
				objectTypeLookup =
				ctx =
					/** @type {never} */
					(undefined);
		}
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {SerializedType} data data
	 * @param {Context} context context object
	 * @returns {DeserializedType | Promise<DeserializedType>} deserialized data
	 */
	deserialize(data, context) {
		try {
			return this._deserialize(data, context);
		} catch (err) {
			if (!(err instanceof PendingLoad)) throw err;
			return err.promise.then(() => this.deserialize(data, context));
		}
	}

	/**
	 * Restores the data, throwing a `PendingLoad` when a loader returns a promise.
	 * @param {SerializedType} data data
	 * @param {Context} context context object
	 * @returns {DeserializedType} deserialized data
	 */
	_deserialize(data, context) {
		let currentDataPos = 0;
		const read = () => {
			if (currentDataPos >= data.length) {
				throw new Error("Unexpected end of stream");
			}

			return data[currentDataPos++];
		};

		if (read() !== CURRENT_VERSION) {
			throw new Error("Version mismatch, serializer changed");
		}

		let currentPos = 0;
		/** @type {ReferenceableItem[]} */
		let referenceable = [];
		/**
		 * Adds referenceable.
		 * @param {ReferenceableItem} item referenceable item
		 */
		const addReferenceable = (item) => {
			referenceable.push(item);
			currentPos++;
		};
		let currentPosTypeLookup = 0;
		/** @type {ObjectSerializer[]} */
		let objectTypeLookup = [];
		/** @type {ComplexSerializableType[]} */
		let result = [];
		/** @type {ObjectDeserializerContext<ComplexSerializableType[]>} */
		let ctx = Object.assign(
			new ObjectDeserializerContextBase(
				() => decodeValue(),
				(ref) => addReferenceable(ref)
			),
			context
		);
		this.extendContext(ctx);
		/**
		 * Decodes the provided value.
		 * @returns {ComplexSerializableType} deserialize value
		 */
		const decodeValue = () => {
			const item = read();

			if (item === ESCAPE) {
				const nextItem = read();

				if (nextItem === ESCAPE_ESCAPE_VALUE) {
					return ESCAPE;
				} else if (nextItem === ESCAPE_END_OBJECT) {
					throw new Error(
						`Unexpected end of object at position ${currentDataPos - 1}`
					);
				} else {
					const request = nextItem;
					/** @type {undefined | ObjectSerializer} */
					let serializer;

					if (typeof request === "number") {
						if (request < 0) {
							// relative reference
							return referenceable[currentPos + request];
						}
						serializer = objectTypeLookup[currentPosTypeLookup - request];
					} else {
						if (typeof request !== "string") {
							throw new Error(
								`Unexpected type (${typeof request}) of request ` +
									`at position ${currentDataPos - 1}`
							);
						}
						const name = /** @type {string} */ (read());

						// a loader may register a class before its load settles
						const pending = request && pendingLoads.get(request);
						if (pending) throw new PendingLoad(pending);

						serializer = ObjectMiddleware._getDeserializerForWithoutError(
							request,
							name
						);

						if (serializer === undefined) {
							if (request && !loadedRequests.has(request)) {
								const pending = loadRequest(request);
								if (pending !== undefined) throw new PendingLoad(pending);
							}

							serializer = ObjectMiddleware.getDeserializerFor(request, name);
						}

						objectTypeLookup.push(serializer);
						currentPosTypeLookup++;
					}
					try {
						const item = serializer.deserialize(ctx);
						const end1 = read();

						if (end1 !== ESCAPE) {
							throw new Error("Expected end of object");
						}

						const end2 = read();

						if (end2 !== ESCAPE_END_OBJECT) {
							throw new Error("Expected end of object");
						}

						addReferenceable(item);

						return item;
					} catch (err) {
						if (err instanceof PendingLoad) throw err;
						// As this is only for error handling, we omit creating a Map for
						// faster access to this information, as this would affect performance
						// in the good case
						/** @type {undefined | [Constructor | null, SerializerConfig]} */
						let serializerEntry;
						for (const entry of serializers) {
							if (entry[1].serializer === serializer) {
								serializerEntry = entry;
								break;
							}
						}
						const name = !serializerEntry
							? "unknown"
							: !serializerEntry[1].request
								? /** @type {Constructor[]} */ (serializerEntry)[0].name
								: serializerEntry[1].name
									? `${serializerEntry[1].request} ${serializerEntry[1].name}`
									: serializerEntry[1].request;
						/** @type {Error} */
						(err).message += `\n(during deserialization of ${name})`;
						throw err;
					}
				}
			} else if (typeof item === "string") {
				if (item.length > 1) {
					addReferenceable(item);
				}

				return item;
			} else if (typeof item === "object") {
				// Only non-null objects reach here (ESCAPE/null handled above), and
				// the stream's only object type is Buffer - avoids a Buffer.isBuffer call
				addReferenceable(item);

				return item;
			} else if (typeof item === "function") {
				return SerializerMiddleware.deserializeLazy(item, (data) => {
					const restored = this.deserialize(data, context);
					return "then" in restored
						? restored.then((items) => items[0])
						: restored[0];
				});
			} else {
				return item;
			}
		};

		try {
			while (currentDataPos < data.length) {
				result.push(decodeValue());
			}
			return result;
		} finally {
			// Drop these references, which would otherwise leak: v8 optimizes the
			// generated code for this `ctx.read`, so an inline cache on
			// `Dependency.prototype.deserialize` keeps pointing at it.
			result =
				referenceable =
				data =
				objectTypeLookup =
				ctx =
					/** @type {never} */
					(undefined);
		}
	}
}

// TODO in the next major release: remove these compatibility aliases.
// Callers should use webpack.util.serialization instead.
ObjectMiddleware.register = registry.register;
ObjectMiddleware.registerLegacyRequest = registry.registerLegacyRequest;
ObjectMiddleware.registerNotSerializable = registry.registerNotSerializable;
ObjectMiddleware.registerLoader = registry.registerLoader;
ObjectMiddleware.NOT_SERIALIZABLE = NOT_SERIALIZABLE;

module.exports = ObjectMiddleware;
