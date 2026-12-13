/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

/** @type {Map<string, () => void>} */
const deprecationCache = new Map();

/** @type {Set<string>} */
const warnedCodes = new Set();

/**
 * Wraps a function so its first call per code emits a deprecation warning.
 * Uses `util.deprecate()` of Node.js, Bun or Deno, else `process.emitWarning()` or `console.warn()`.
 * @template {EXPECTED_FUNCTION} T any function, constructors included, as `util.deprecate()` accepts
 * @param {T} fn function to deprecate
 * @param {string} message deprecation message
 * @param {string} code deprecation code
 * @returns {T} function that warns once, then calls `fn`
 */
const deprecate = (fn, message, code) => {
	const hasEmitWarning =
		typeof process !== "undefined" && typeof process.emitWarning === "function";
	if (hasEmitWarning) {
		// TODO in the next major release: use only process.getBuiltinModule() once the minimum Node.js version has it
		const util =
			// eslint-disable-next-line n/no-unsupported-features/node-builtins
			typeof process.getBuiltinModule === "function"
				? // eslint-disable-next-line n/no-unsupported-features/node-builtins
					process.getBuiltinModule("node:util")
				: require("util");
		// a bundle for the universal target reads `util` as `false` on a Node.js without process.getBuiltinModule()
		if (util) return util.deprecate(fn, message, code);
	}
	let warned = false;
	/**
	 * Warns on the first call, then calls or constructs the deprecated function.
	 * @this {ThisParameterType<T>} receiver of the call, passed through to `fn`
	 * @param {...EXPECTED_ANY} args arguments of `fn`, passed through unchanged
	 * @returns {EXPECTED_ANY} result of `fn`, passed through unchanged
	 */
	function deprecated(...args) {
		if (!warned) {
			warned = true;
			if (!warnedCodes.has(code)) {
				warnedCodes.add(code);
				if (hasEmitWarning) {
					process.emitWarning(message, "DeprecationWarning", code);
				} else {
					// eslint-disable-next-line no-console
					console.warn(`[${code}] DeprecationWarning: ${message}`);
				}
			}
		}
		if (new.target) return Reflect.construct(fn, args, new.target);
		return Reflect.apply(fn, this, args);
	}
	Object.setPrototypeOf(deprecated, fn);
	if (fn.prototype) deprecated.prototype = fn.prototype;
	return /** @type {T} */ (/** @type {unknown} */ (deprecated));
};

/**
 * Defines the fake hook marker type used by this module.
 * @typedef {object} FakeHookMarker
 * @property {true} _fakeHook it's a fake hook
 */

/**
 * Defines the shared type used by this module.
 * @template T
 * @typedef {T & FakeHookMarker} FakeHook<T>
 */

/**
 * Creates a deprecation.
 * @param {string} message deprecation message
 * @param {string} code deprecation code
 * @returns {() => void} function to trigger deprecation
 */
const createDeprecation = (message, code) => {
	const cached = deprecationCache.get(message);
	if (cached !== undefined) return cached;
	const fn = deprecate(() => {}, message, `DEP_WEBPACK_DEPRECATION_${code}`);
	deprecationCache.set(message, fn);
	return fn;
};

/** @typedef {"concat" | "entry" | "filter" | "find" | "findIndex" | "includes" | "indexOf" | "join" | "lastIndexOf" | "map" | "reduce" | "reduceRight" | "slice" | "some"} COPY_METHODS_NAMES */

/** @type {COPY_METHODS_NAMES[]} */
const COPY_METHODS = [
	"concat",
	"entry",
	"filter",
	"find",
	"findIndex",
	"includes",
	"indexOf",
	"join",
	"lastIndexOf",
	"map",
	"reduce",
	"reduceRight",
	"slice",
	"some"
];

/** @typedef {"copyWithin" | "entries" | "fill" | "keys" | "pop" | "reverse" | "shift" | "splice" | "sort" | "unshift"} DISABLED_METHODS_NAMES */

/** @type {DISABLED_METHODS_NAMES[]} */
const DISABLED_METHODS = [
	"copyWithin",
	"entries",
	"fill",
	"keys",
	"pop",
	"reverse",
	"shift",
	"splice",
	"sort",
	"unshift"
];

/**
 * Defines the set with deprecated array methods type used by this module.
 * @template T
 * @typedef {Set<T> & { [Symbol.isConcatSpreadable]: boolean } & { push: (...items: T[]) => void, length?: number } & { [P in DISABLED_METHODS_NAMES]: () => void } & { [P in COPY_METHODS_NAMES]: P extends keyof Array<T> ? () => Pick<Array<T>, P> : never }} SetWithDeprecatedArrayMethods
 */

/* eslint-disable unicorn/no-collection-bracket-access */

/**
 * Processes the provided set.
 * @template T
 * @param {Set<T>} set new set
 * @param {string} name property name
 * @returns {void}
 */
module.exports.arrayToSetDeprecation = (set, name) => {
	for (const method of COPY_METHODS) {
		if (/** @type {SetWithDeprecatedArrayMethods<T>} */ (set)[method]) continue;
		const d = createDeprecation(
			`${name} was changed from Array to Set (using Array method '${method}' is deprecated)`,
			"ARRAY_TO_SET"
		);
		/** @type {Set<T> & Record<COPY_METHODS_NAMES, (this: Set<T>) => void>} */
		(set)[method] =
			/**
			 * Runs the Array method on a copy of the set's items.
			 * @this {Set<T>}
			 * @param {...Parameters<T[][Extract<COPY_METHODS_NAMES, keyof T[]>]>[number]} args the Array method's arguments
			 * @returns {ReturnType<T[][Extract<COPY_METHODS_NAMES, keyof T[]>]>} the Array method's result
			 */
			function copyMethod(...args) {
				d();
				const array = [...this];
				return /** @type {{ apply(thisArg: T[], args: Parameters<T[][Extract<COPY_METHODS_NAMES, keyof T[]>]>[number][]): ReturnType<T[][Extract<COPY_METHODS_NAMES, keyof T[]>]> }} */ (
					Array.prototype[/** @type {keyof COPY_METHODS} */ (method)]
				).apply(array, args);
			};
	}
	const dPush = createDeprecation(
		`${name} was changed from Array to Set (using Array method 'push' is deprecated)`,
		"ARRAY_TO_SET_PUSH"
	);
	const dLength = createDeprecation(
		`${name} was changed from Array to Set (using Array property 'length' is deprecated)`,
		"ARRAY_TO_SET_LENGTH"
	);
	const dIndexer = createDeprecation(
		`${name} was changed from Array to Set (indexing Array is deprecated)`,
		"ARRAY_TO_SET_INDEXER"
	);
	/** @type {SetWithDeprecatedArrayMethods<T>} */
	(set).push =
		/**
		 * Adds the items, as `Array#push` would.
		 * @this {Set<T>}
		 * @param {...T} items items to add
		 * @returns {number} the new size
		 */
		function push(...items) {
			dPush();
			for (const item of items) {
				this.add(item);
			}
			return this.size;
		};
	for (const method of DISABLED_METHODS) {
		if (/** @type {SetWithDeprecatedArrayMethods<T>} */ (set)[method]) continue;

		/** @type {SetWithDeprecatedArrayMethods<T>} */
		(set)[method] = () => {
			throw new Error(
				`${name} was changed from Array to Set (using Array method '${method}' is not possible)`
			);
		};
	}
	/**
	 * Creates an index getter.
	 * @param {number} index index
	 * @returns {() => T | undefined} value
	 */
	const createIndexGetter = (index) => {
		/**
		 * Returns the value at this location.
		 * @this {Set<T>} a Set
		 * @returns {T | undefined} the value at this location
		 */
		function fn() {
			dIndexer();
			let i = 0;
			for (const item of this) {
				if (i++ === index) return item;
			}
		}
		return fn;
	};
	/**
	 * Define index getter.
	 * @param {number} index index
	 */
	const defineIndexGetter = (index) => {
		/** @type {TypedPropertyDescriptor<T | undefined>} */
		const descriptor = {
			get: createIndexGetter(index),
			/**
			 * @param {T | undefined} value value written at the index
			 */
			set(value) {
				throw new Error(
					`${name} was changed from Array to Set (indexing Array with write is not possible)`
				);
			}
		};
		Object.defineProperty(set, index, descriptor);
	};
	defineIndexGetter(0);
	let indexerDefined = 1;
	Object.defineProperty(set, "length", {
		/**
		 * @this {Set<T>}
		 * @returns {number} the number of items
		 */
		get() {
			dLength();
			const length = this.size;
			for (indexerDefined; indexerDefined < length + 1; indexerDefined++) {
				defineIndexGetter(indexerDefined);
			}
			return length;
		},
		/**
		 * @param {number} value length written to the set
		 */
		set(value) {
			throw new Error(
				`${name} was changed from Array to Set (writing to Array property 'length' is not possible)`
			);
		}
	});
	/** @type {SetWithDeprecatedArrayMethods<T>} */
	(set)[Symbol.isConcatSpreadable] = true;
};

/* eslint-enable unicorn/no-collection-bracket-access */

/**
 * Returns } SetDeprecatedArray.
 * @param {string} name name
 * @returns {{ new <T>(values?: ReadonlyArray<T> | null): SetDeprecatedArray<T> }} SetDeprecatedArray
 */
module.exports.createArrayToSetDeprecationSet = (name) => {
	let initialized = false;

	/**
	 * Represents SetDeprecatedArray.
	 * @template T
	 * @extends {Set<T>}
	 */
	class SetDeprecatedArray extends Set {
		/**
		 * Creates an instance of SetDeprecatedArray.
		 * @param {ReadonlyArray<T> | null=} items items
		 */
		constructor(items) {
			super(items);
			if (!initialized) {
				initialized = true;
				module.exports.arrayToSetDeprecation(
					/** @type {SetWithDeprecatedArrayMethods<T>} */
					(SetDeprecatedArray.prototype),
					name
				);
			}
		}
	}
	return SetDeprecatedArray;
};

/**
 * Returns fake hook which redirects.
 * @template {object} T
 * @param {T} fakeHook fake hook implementation
 * @param {string=} message deprecation message (not deprecated when unset)
 * @param {string=} code deprecation code (not deprecated when unset)
 * @returns {FakeHook<T>} fake hook which redirects
 */
module.exports.createFakeHook = (fakeHook, message, code) => {
	if (message && code) {
		fakeHook = deprecateAllProperties(fakeHook, message, code);
	}
	return Object.freeze(
		Object.assign(fakeHook, { _fakeHook: /** @type {true} */ (true) })
	);
};
module.exports.deprecate = deprecate;

/**
 * Deprecate all properties.
 * @template T
 * @param {T} obj object
 * @param {string} message deprecation message
 * @param {string} code deprecation code
 * @returns {T} object with property access deprecated
 */
const deprecateAllProperties = (obj, message, code) => {
	const newObj = {};
	const descriptors = Object.getOwnPropertyDescriptors(obj);
	for (const name of Object.keys(descriptors)) {
		/** @type {TypedPropertyDescriptor<T[keyof T]>} */
		const descriptor = descriptors[name];
		if (typeof descriptor.value === "function") {
			/** @type {TypedPropertyDescriptor<T[keyof T]>} */
			const deprecatedDescriptor = {
				...descriptor,
				value: deprecate(descriptor.value, message, code)
			};
			Object.defineProperty(newObj, name, deprecatedDescriptor);
		} else if (descriptor.get || descriptor.set) {
			/** @type {TypedPropertyDescriptor<T[keyof T]>} */
			const deprecatedDescriptor = {
				...descriptor,
				get: descriptor.get && deprecate(descriptor.get, message, code),
				set: descriptor.set && deprecate(descriptor.set, message, code)
			};
			Object.defineProperty(newObj, name, deprecatedDescriptor);
		} else {
			let value = descriptor.value;
			/** @type {TypedPropertyDescriptor<T[keyof T] | undefined>} */
			const deprecatedDescriptor = {
				configurable: descriptor.configurable,
				enumerable: descriptor.enumerable,
				get: deprecate(() => value, message, code),
				set: descriptor.writable
					? deprecate(
							/**
							 * Sets the property's value.
							 * @param {T[keyof T] | undefined} v value
							 * @returns {T[keyof T] | undefined} the value set
							 */
							(v) => (value = v),
							message,
							code
						)
					: undefined
			};
			Object.defineProperty(newObj, name, deprecatedDescriptor);
		}
	}
	return /** @type {T} */ (newObj);
};

module.exports.deprecateAllProperties = deprecateAllProperties;

/**
 * Returns frozen object with deprecation when modifying.
 * @template {object} T
 * @param {T} obj object
 * @param {string} name property name
 * @param {string} code deprecation code
 * @param {string} note additional note
 * @returns {T} frozen object with deprecation when modifying
 */
module.exports.soonFrozenObjectDeprecation = (obj, name, code, note = "") => {
	const message = `${name} will be frozen in future, all modifications are deprecated.${
		note && `\n${note}`
	}`;
	return /** @type {T} */ (
		new Proxy(obj, {
			set: deprecate(
				/**
				 * Handles the callback logic for this hook.
				 * @template V
				 * @param {T} target target
				 * @param {string | symbol} property property
				 * @param {V} value value
				 * @param {T} receiver receiver
				 * @returns {boolean} result
				 */
				(target, property, value, receiver) =>
					Reflect.set(target, property, value, receiver),
				message,
				code
			),
			defineProperty: deprecate(
				/**
				 * Handles the define property callback for this hook.
				 * @param {T} target target
				 * @param {string | symbol} property property
				 * @param {PropertyDescriptor} descriptor descriptor
				 * @returns {boolean} result
				 */
				(target, property, descriptor) =>
					Reflect.defineProperty(target, property, descriptor),
				message,
				code
			),
			deleteProperty: deprecate(
				/**
				 * Handles the delete property callback for this hook.
				 * @param {T} target target
				 * @param {string | symbol} property property
				 * @returns {boolean} result
				 */
				(target, property) => Reflect.deleteProperty(target, property),
				message,
				code
			),
			setPrototypeOf: deprecate(
				/**
				 * Updates prototype of using the provided target.
				 * @param {T} target target
				 * @param {Parameters<typeof Reflect.setPrototypeOf>[1]} proto proto
				 * @returns {boolean} result
				 */
				(target, proto) => Reflect.setPrototypeOf(target, proto),
				message,
				code
			)
		})
	);
};
