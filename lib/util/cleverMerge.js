/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

/**
 * The merges cached for one first object, keyed by the second object.
 * @template T
 * @typedef {object} InnerMergeCache
 * @property {<O extends WeakKey>(second: O) => T & O | undefined} get the merge of the first object with `second`
 * @property {<O extends WeakKey>(second: O, merged: T & O) => void} set caches the merge of the first object with `second`
 */

/**
 * A cache from a first object to the merges cached for it.
 * @typedef {object} MergeCache
 * @property {<T extends WeakKey>(first: T) => InnerMergeCache<T> | undefined} get the merges cached for `first`
 * @property {<T extends WeakKey>(first: T, inner: InnerMergeCache<T>) => void} set caches the merges of `first`
 */

/**
 * The copies made of one object, keyed by property name, then by assigned value.
 * @template T
 * @typedef {Map<string, Map<string | number | boolean, T>>} InnerPropertyCache
 */

/**
 * A cache from an object to the copies `cachedSetProperty` made of it.
 * @typedef {object} PropertyCache
 * @property {<T>(obj: Partial<T>) => InnerPropertyCache<T> | undefined} get the copies made of `obj`
 * @property {<T>(obj: Partial<T>, inner: InnerPropertyCache<T>) => void} set caches the copies made of `obj`
 */

// Each object is stored with merges and copies of its own type, which a `WeakMap` type can't state.
/** @type {MergeCache} */
const mergeCache = new WeakMap();
const setPropertyCache = /** @type {PropertyCache} */ (new WeakMap());
const DELETE = Symbol("DELETE");
const DYNAMIC_INFO = Symbol("cleverMerge dynamic info");

/**
 * Merges two given objects and caches the result to avoid computation if same objects passed as arguments again.
 * @template T
 * @template O
 * @example
 * // performs cleverMerge(first, second), stores the result in WeakMap and returns result
 * cachedCleverMerge({a: 1}, {a: 2})
 * {a: 2}
 *  // when same arguments passed, gets the result from WeakMap and returns it.
 * cachedCleverMerge({a: 1}, {a: 2})
 * {a: 2}
 * @param {T | null | undefined} first first object
 * @param {O | null | undefined} second second object
 * @returns {T & O | T | O} merged object of first and second object
 */
const cachedCleverMerge = (first, second) => {
	if (second === undefined) return /** @type {T} */ (first);
	if (first === undefined) return /** @type {O} */ (second);
	if (typeof second !== "object" || second === null) {
		return /** @type {O} */ (second);
	}
	if (typeof first !== "object" || first === null) {
		return /** @type {T} */ (first);
	}

	let innerCache = mergeCache.get(first);
	if (innerCache === undefined) {
		innerCache = /** @type {InnerMergeCache<T>} */ (new WeakMap());
		mergeCache.set(first, innerCache);
	}
	const prevMerge = innerCache.get(second);
	if (prevMerge !== undefined) return prevMerge;
	const newMerge = _cleverMerge(first, second, true);
	innerCache.set(second, newMerge);
	return newMerge;
};

/**
 * Caches d set property.
 * @template T
 * @param {Partial<T>} obj object
 * @param {string} property property
 * @param {string | number | boolean} value assignment value
 * @returns {T} new object
 */
const cachedSetProperty = (obj, property, value) => {
	let mapByProperty = setPropertyCache.get(obj);

	if (mapByProperty === undefined) {
		mapByProperty = new Map();
		setPropertyCache.set(obj, mapByProperty);
	}

	let mapByValue = mapByProperty.get(property);

	if (mapByValue === undefined) {
		mapByValue = new Map();
		mapByProperty.set(property, mapByValue);
	}

	let result = mapByValue.get(value);

	if (result) return result;

	// `obj` with `property` set is the full `T` the caller asks for.
	result = /** @type {T} */ ({
		...obj,
		[property]: value
	});
	mapByValue.set(value, result);

	return result;
};

/**
 * Defines the by values type used by this module.
 * @template V
 * @typedef {Map<string, V>} ByValues
 */

/**
 * Defines the object parsed property entry type used by this module.
 * @template T
 * @template [V=T[keyof T]]
 * @typedef {object} ObjectParsedPropertyEntry
 * @property {V | undefined} base base value
 * @property {`by${string}` | undefined} byProperty the name of the selector property
 * @property {ByValues<V | undefined> | undefined} byValues value depending on selector property, merged with base
 */

/**
 * Result of merging a value of type `A` with a value of type `B`.
 * @template A, B
 * @typedef {A & B | (A | B)[] | A | A[] | B | B[]} MergedValue
 */

/**
 * A `by` function computing part of a configuration of type `T`, and what it
 * was made from where a merge wrapped it: the function and the part merged in.
 * @template T
 * @typedef {((...values: never[]) => Partial<T>) & { [DYNAMIC_INFO]: [DynamicFunction<T>, Partial<T>] }} DynamicFunction
 */

/**
 * Defines the parsed object static type used by this module.
 * @template T
 * @typedef {Map<keyof T, ObjectParsedPropertyEntry<T>>} ParsedObjectStatic
 */

/**
 * Defines the parsed object dynamic type used by this module.
 * @template T
 * @typedef {{ byProperty: `by${string}`, fn: DynamicFunction<T> }} ParsedObjectDynamic
 */

/**
 * Defines the parsed object type used by this module.
 * @template T
 * @typedef {object} ParsedObject
 * @property {ParsedObjectStatic<T>} static static properties (key is property name)
 * @property {ParsedObjectDynamic<T> | undefined} dynamic dynamic part
 */

/**
 * A cache from an object to its parsed form, keyed by the object itself.
 * @typedef {object} ParseCache
 * @property {<T extends WeakKey>(obj: T) => ParsedObject<T> | undefined} get the parsed object cached for an object
 * @property {<T extends WeakKey>(obj: T, parsed: ParsedObject<T>) => void} set caches the parsed object of an object
 */

// Each object is stored with its own parse, which a `WeakMap` type can't state.
const parseCache = /** @type {ParseCache} */ (new WeakMap());

/**
 * Caches d parse object.
 * @template {object} T
 * @param {T} obj the object
 * @returns {ParsedObject<T>} parsed object
 */
const cachedParseObject = (obj) => {
	const entry = parseCache.get(obj);
	if (entry !== undefined) return entry;
	const result = parseObject(obj);
	parseCache.set(obj, result);
	return result;
};

/**
 * Defines the by object type used by this module.
 * @template T
 * @typedef {{ [p: string]: Partial<T> } | DynamicFunction<T>} ByObject
 */

/**
 * Returns parsed object.
 * @template {object} T
 * @param {T} obj the object
 * @returns {ParsedObject<T>} parsed object
 */
const parseObject = (obj) => {
	/** @type {ParsedObjectStatic<T>} */
	const info = new Map();
	/** @type {ParsedObjectDynamic<T> | undefined} */
	let dynamicInfo;
	/**
	 * Returns object parsed property entry.
	 * @param {keyof T} p path
	 * @returns {Partial<ObjectParsedPropertyEntry<T>>} object parsed property entry
	 */
	const getInfo = (p) => {
		const entry = info.get(p);
		if (entry !== undefined) return entry;
		const newEntry = {
			base: undefined,
			byProperty: undefined,
			byValues: undefined
		};
		info.set(p, newEntry);
		return newEntry;
	};
	for (const key_ of Object.keys(obj)) {
		const key = /** @type {keyof T} */ (key_);
		if (typeof key === "string" && key.startsWith("by")) {
			const byProperty = key;
			const byObj = /** @type {ByObject<T>} */ (obj[byProperty]);
			if (typeof byObj === "object") {
				for (const byValue of Object.keys(byObj)) {
					const obj = byObj[/** @type {keyof (keyof T)} */ (byValue)];
					for (const key of Object.keys(obj)) {
						const entry = getInfo(/** @type {keyof T} */ (key));
						if (entry.byProperty === undefined) {
							entry.byProperty = /** @type {`by${string}`} */ (byProperty);
							entry.byValues = new Map();
						} else if (entry.byProperty !== byProperty) {
							throw new Error(
								`${byProperty} and ${entry.byProperty} for a single property is not supported`
							);
						}
						/** @type {ByValues<T[keyof T] | undefined>} */
						(entry.byValues).set(byValue, obj[/** @type {keyof T} */ (key)]);
						if (byValue === "default") {
							for (const otherByValue of Object.keys(byObj)) {
								if (
									!(
										/** @type {ByValues<T[keyof T] | undefined>} */
										(entry.byValues).has(otherByValue)
									)
								) {
									/** @type {ByValues<T[keyof T] | undefined>} */
									(entry.byValues).set(otherByValue, undefined);
								}
							}
						}
					}
				}
			} else if (typeof byObj === "function") {
				if (dynamicInfo === undefined) {
					dynamicInfo = {
						byProperty: /** @type {`by${string}`} */ (key),
						fn: byObj
					};
				} else {
					throw new Error(
						`${key} and ${dynamicInfo.byProperty} when both are functions is not supported`
					);
				}
			} else {
				const entry = getInfo(key);
				entry.base = obj[key];
			}
		} else {
			const entry = getInfo(key);
			entry.base = obj[key];
		}
	}
	return {
		static: info,
		dynamic: dynamicInfo
	};
};

/**
 * Returns the object.
 * @template {object} T
 * @param {ParsedObjectStatic<T>} info static properties (key is property name)
 * @param {ParsedObjectDynamic<T> | undefined} dynamicInfo dynamic part
 * @returns {T} the object
 */
const serializeObject = (info, dynamicInfo) => {
	/** @type {Record<PropertyKey, T[keyof T] | Record<string, Record<PropertyKey, T[keyof T]>> | DynamicFunction<T>>} */
	const obj = {};
	// Setup byProperty structure
	for (const entry of info.values()) {
		if (entry.byProperty === undefined) {
			continue;
		}

		const byProperty = entry.byProperty;
		const byObj =
			/** @type {Record<string, Record<PropertyKey, T[keyof T]>>} */
			(obj[byProperty] = obj[byProperty] || {});
		for (const byValue of /** @type {ByValues<T[keyof T] | undefined>} */ (
			entry.byValues
		).keys()) {
			byObj[byValue] = byObj[byValue] || {};
		}
	}
	for (const [key, entry] of info) {
		if (entry.base !== undefined) {
			obj[key] = entry.base;
		}
		// Fill byProperty structure
		if (entry.byProperty !== undefined) {
			const byProperty = entry.byProperty;
			const byObj =
				/** @type {Record<string, Record<PropertyKey, T[keyof T]>>} */
				(obj[byProperty] = obj[byProperty] || {});
			for (const byValue of Object.keys(byObj)) {
				const value = getFromByValues(
					/** @type {ByValues<T[keyof T] | undefined>} */
					(entry.byValues),
					byValue
				);
				if (value !== undefined) byObj[byValue][key] = value;
			}
		}
	}
	if (dynamicInfo !== undefined) {
		obj[dynamicInfo.byProperty] = dynamicInfo.fn;
	}
	return /** @type {T} */ (obj);
};

const VALUE_TYPE_UNDEFINED = 0;
const VALUE_TYPE_ATOM = 1;
const VALUE_TYPE_ARRAY_EXTEND = 2;
const VALUE_TYPE_OBJECT = 3;
const VALUE_TYPE_DELETE = 4;

/**
 * Element type of an array type, `never` for a type that is not an array.
 * @template T
 * @typedef {T extends readonly (infer E)[] ? E : never} ArrayItem
 */

/**
 * Whether a value is an array, keeping the element type its type declares
 * beside the `"..."` that extends an array.
 * @template T
 * @param {T} value value
 * @returns {value is T & ReadonlyArray<ArrayItem<T> | "...">} true when the value is an array
 */
const isArray = (value) => Array.isArray(value);

/**
 * Returns value type.
 * @template T
 * @param {T} value a single value
 * @returns {typeof VALUE_TYPE_UNDEFINED | typeof VALUE_TYPE_ATOM | typeof VALUE_TYPE_ARRAY_EXTEND | typeof VALUE_TYPE_OBJECT | typeof VALUE_TYPE_DELETE} value type
 */
const getValueType = (value) => {
	if (value === undefined) {
		return VALUE_TYPE_UNDEFINED;
	}
	if (value === DELETE) {
		return VALUE_TYPE_DELETE;
	}
	if (isArray(value)) {
		if (value.includes("...")) return VALUE_TYPE_ARRAY_EXTEND;
		return VALUE_TYPE_ATOM;
	}
	if (
		typeof value === "object" &&
		value !== null &&
		(!value.constructor || value.constructor === Object)
	) {
		return VALUE_TYPE_OBJECT;
	}
	return VALUE_TYPE_ATOM;
};

/**
 * Merges two objects. Objects are deeply clever merged.
 * Arrays might reference the old value with "...".
 * Non-object values take preference over object values.
 * @template T
 * @template O
 * @param {T} first first object
 * @param {O} second second object
 * @returns {T & O | T | O} merged object of first and second object
 */
const cleverMerge = (first, second) => {
	if (second === undefined) return first;
	if (first === undefined) return second;
	if (typeof second !== "object" || second === null) return second;
	if (typeof first !== "object" || first === null) return first;

	return /** @type {T & O} */ (_cleverMerge(first, second, false));
};

/**
 * Returns merged object of first and second object.
 * @template {object} T
 * @template {object} O
 * Merges two objects. Objects are deeply clever merged.
 * @param {T} first first
 * @param {O} second second
 * @param {boolean} internalCaching should parsing of objects and nested merges be cached
 * @returns {T & O} merged object of first and second object
 */
const _cleverMerge = (first, second, internalCaching = false) => {
	const firstObject = internalCaching
		? cachedParseObject(first)
		: parseObject(first);
	const { static: firstInfo, dynamic: firstDynamicInfo } = firstObject;

	// If the first argument has a dynamic part we modify the dynamic part to merge the second argument
	if (firstDynamicInfo !== undefined) {
		let { byProperty, fn } = firstDynamicInfo;
		const fnInfo = fn[DYNAMIC_INFO];
		if (fnInfo) {
			second =
				/** @type {O} */
				(
					internalCaching
						? cachedCleverMerge(fnInfo[1], second)
						: cleverMerge(fnInfo[1], second)
				);
			fn = fnInfo[0];
		}
		// What `fn` computes, merged with `second`, is part of `T & O`.
		const newFn = /** @type {DynamicFunction<T & O>} */ (
			/**
			 * @param {never[]} args what the function is called with
			 * @returns {Partial<T & O>} what it computes merged with `second`
			 */
			(...args) => {
				const fnResult = fn(...args);
				return /** @type {Partial<T & O>} */ (
					internalCaching
						? cachedCleverMerge(fnResult, second)
						: cleverMerge(fnResult, second)
				);
			}
		);
		newFn[DYNAMIC_INFO] = [
			/** @type {DynamicFunction<T & O>} */ (fn),
			/** @type {Partial<T & O>} */ (second)
		];
		return /** @type {T & O} */ (
			serializeObject(firstObject.static, { byProperty, fn: newFn })
		);
	}

	// If the first part is static only, we merge the static parts and keep the dynamic part of the second argument
	const secondObject = internalCaching
		? cachedParseObject(second)
		: parseObject(second);
	const { static: secondInfo, dynamic: secondDynamicInfo } = secondObject;
	/** @type {Map<keyof (T & O), ReturnType<typeof mergeEntries<T, O>>>} */
	const resultInfo = new Map();
	for (const [key, firstEntry] of firstInfo) {
		const secondEntry = secondInfo.get(
			/** @type {keyof (T | O)} */
			(key)
		);
		const entry =
			secondEntry !== undefined
				? mergeEntries(firstEntry, secondEntry, internalCaching)
				: firstEntry;
		resultInfo.set(key, entry);
	}
	for (const [key, secondEntry] of secondInfo) {
		if (!firstInfo.has(/** @type {keyof (T | O)} */ (key))) {
			resultInfo.set(key, secondEntry);
		}
	}
	return /** @type {T & O} */ (
		serializeObject(
			/** @type {ParsedObjectStatic<T & O>} */ (resultInfo),
			// The second object's dynamic part computes part of the merge too.
			/** @type {ParsedObjectDynamic<T & O> | undefined} */ (secondDynamicInfo)
		)
	);
};

/**
 * Merges the provided values into a single result.
 * @template T, O
 * @param {ObjectParsedPropertyEntry<T>} firstEntry a
 * @param {ObjectParsedPropertyEntry<O>} secondEntry b
 * @param {boolean} internalCaching should parsing of objects and nested merges be cached
 * @returns {ObjectParsedPropertyEntry<T> | ObjectParsedPropertyEntry<O> | ObjectParsedPropertyEntry<T & O, MergedValue<T[keyof T] | undefined, O[keyof O] | undefined>>} new entry
 */
const mergeEntries = (firstEntry, secondEntry, internalCaching) => {
	switch (getValueType(secondEntry.base)) {
		case VALUE_TYPE_ATOM:
		case VALUE_TYPE_DELETE:
			// No need to consider firstEntry at all
			// second value override everything
			// = second.base + second.byProperty
			return secondEntry;
		case VALUE_TYPE_UNDEFINED:
			if (!firstEntry.byProperty) {
				// = first.base + second.byProperty
				return {
					base: firstEntry.base,
					byProperty: secondEntry.byProperty,
					byValues: secondEntry.byValues
				};
			}
			if (firstEntry.byProperty !== secondEntry.byProperty) {
				throw new Error(
					`${firstEntry.byProperty} and ${secondEntry.byProperty} for a single property is not supported`
				);
			} else {
				// = first.base + (first.byProperty + second.byProperty)
				// need to merge first and second byValues
				/** @type {ByValues<MergedValue<T[keyof T] | undefined, O[keyof O] | undefined>>} */
				const newByValues = new Map(firstEntry.byValues);
				for (const [
					key,
					value
				] of /** @type {ByValues<O[keyof O] | undefined>} */ (
					secondEntry.byValues
				)) {
					const firstValue = getFromByValues(
						/** @type {ByValues<T[keyof T] | undefined>} */
						(firstEntry.byValues),
						key
					);
					newByValues.set(
						key,
						mergeSingleValue(firstValue, value, internalCaching)
					);
				}
				return {
					base: firstEntry.base,
					byProperty: firstEntry.byProperty,
					byValues: newByValues
				};
			}
		default: {
			if (!firstEntry.byProperty) {
				// The simple case
				// = (first.base + second.base) + second.byProperty
				return {
					base:
						/** @type {T[keyof T] & O[keyof O]} */
						(
							mergeSingleValue(
								firstEntry.base,
								secondEntry.base,
								internalCaching
							)
						),
					byProperty: secondEntry.byProperty,
					byValues: secondEntry.byValues
				};
			}
			/** @type {O[keyof O] | T[keyof T] | (T[keyof T] & O[keyof O]) | (T[keyof T] | undefined)[] | (O[keyof O] | undefined)[] | (O[keyof O] | T[keyof T] | undefined)[] | undefined} */
			let newBase;
			/** @type {ByValues<MergedValue<T[keyof T] | undefined, O[keyof O] | undefined>>} */
			const intermediateByValues = new Map(firstEntry.byValues);
			for (const [key, value] of intermediateByValues) {
				intermediateByValues.set(
					key,
					mergeSingleValue(value, secondEntry.base, internalCaching)
				);
			}
			if (
				[
					.../** @type {ByValues<T[keyof T] | undefined>} */ (
						firstEntry.byValues
					).values()
				].every((value) => {
					const type = getValueType(value);
					return type === VALUE_TYPE_ATOM || type === VALUE_TYPE_DELETE;
				})
			) {
				// = (first.base + second.base) + ((first.byProperty + second.base) + second.byProperty)
				newBase = mergeSingleValue(
					firstEntry.base,
					secondEntry.base,
					internalCaching
				);
			} else {
				// = first.base + ((first.byProperty (+default) + second.base) + second.byProperty)
				newBase = firstEntry.base;
				if (!intermediateByValues.has("default")) {
					intermediateByValues.set("default", secondEntry.base);
				}
			}
			if (!secondEntry.byProperty) {
				// = first.base + (first.byProperty + second.base)
				return {
					base: /** @type {T[keyof T] & O[keyof O]} */ (newBase),
					byProperty: firstEntry.byProperty,
					byValues: intermediateByValues
				};
			}
			if (firstEntry.byProperty !== secondEntry.byProperty) {
				throw new Error(
					`${firstEntry.byProperty} and ${secondEntry.byProperty} for a single property is not supported`
				);
			}
			/** @type {ByValues<MergedValue<T[keyof T] | undefined, O[keyof O] | undefined>>} */
			const newByValues = new Map(intermediateByValues);
			for (const [
				key,
				value
			] of /** @type {ByValues<O[keyof O] | undefined>} */ (
				secondEntry.byValues
			)) {
				const firstValue = getFromByValues(intermediateByValues, key);
				newByValues.set(
					key,
					mergeSingleValue(firstValue, value, internalCaching)
				);
			}
			return {
				base: /** @type {T[keyof T] & O[keyof O]} */ (newBase),
				byProperty: firstEntry.byProperty,
				byValues: newByValues
			};
		}
	}
};

/**
 * Gets from by values.
 * @template V
 * @param {ByValues<V>} byValues all values
 * @param {string} key value of the selector
 * @returns {V | undefined} value
 */
const getFromByValues = (byValues, key) => {
	if (key !== "default" && byValues.has(key)) {
		return byValues.get(key);
	}
	return byValues.get("default");
};

/**
 * Merges single value.
 * @template A
 * @template B
 * @param {A | A[]} a value
 * @param {B | B[]} b value
 * @param {boolean} internalCaching should parsing of objects and nested merges be cached
 * @returns {MergedValue<A, B>} value
 */
const mergeSingleValue = (a, b, internalCaching) => {
	const bType = getValueType(b);
	const aType = getValueType(a);
	switch (bType) {
		case VALUE_TYPE_DELETE:
		case VALUE_TYPE_ATOM:
			return b;
		case VALUE_TYPE_OBJECT: {
			return aType !== VALUE_TYPE_OBJECT
				? b
				: internalCaching
					? cachedCleverMerge(a, b)
					: cleverMerge(a, b);
		}
		case VALUE_TYPE_UNDEFINED:
			return a;
		case VALUE_TYPE_ARRAY_EXTEND:
			switch (
				aType !== VALUE_TYPE_ATOM
					? aType
					: Array.isArray(a)
						? VALUE_TYPE_ARRAY_EXTEND
						: VALUE_TYPE_OBJECT
			) {
				case VALUE_TYPE_UNDEFINED:
					return b;
				case VALUE_TYPE_DELETE:
					return /** @type {B[]} */ (b).filter((item) => item !== "...");
				case VALUE_TYPE_ARRAY_EXTEND: {
					/** @type {(A | B)[]} */
					const newArray = [];
					for (const item of /** @type {B[]} */ (b)) {
						if (item === "...") {
							for (const item of /** @type {A[]} */ (a)) {
								newArray.push(item);
							}
						} else {
							newArray.push(item);
						}
					}
					return newArray;
				}
				case VALUE_TYPE_OBJECT:
					return /** @type {(A | B)[]} */ (b).map((item) =>
						item === "..." ? /** @type {A} */ (a) : item
					);
				default:
					throw new Error("Not implemented");
			}
		default:
			throw new Error("Not implemented");
	}
};

/**
 * Removes operations.
 * @template {object} T
 * @param {T} obj the object
 * @param {(keyof T)[]=} keysToKeepOriginalValue keys to keep original value
 * @returns {T} the object without operations like "..." or DELETE
 */
const removeOperations = (obj, keysToKeepOriginalValue = []) => {
	const newObj = /** @type {T} */ ({});
	for (const _key of Object.keys(obj)) {
		const key = /** @type {keyof T} */ (_key);
		const value = obj[key];
		const type = getValueType(value);
		if (type === VALUE_TYPE_OBJECT && keysToKeepOriginalValue.includes(key)) {
			newObj[key] = value;
			continue;
		}
		switch (type) {
			case VALUE_TYPE_UNDEFINED:
			case VALUE_TYPE_DELETE:
				break;
			case VALUE_TYPE_OBJECT:
				newObj[key] =
					/** @type {T[keyof T]} */
					(
						removeOperations(
							/** @type {T} */
							(value),
							keysToKeepOriginalValue
						)
					);
				break;
			case VALUE_TYPE_ARRAY_EXTEND:
				newObj[key] =
					/** @type {T[keyof T]} */
					(
						/** @type {T[keyof T] extends readonly (infer E)[] ? E[] : never} */
						(value).filter((i) => i !== "...")
					);
				break;
			default:
				newObj[key] = value;
				break;
		}
	}
	return newObj;
};

/**
 * Resolves by property.
 * @template T
 * @template {keyof T} P
 * @template V
 * @param {T} obj the object
 * @param {P} byProperty the by description
 * @param {...V} values values
 * @returns {Omit<T, P>} object with merged byProperty
 */
const resolveByProperty = (obj, byProperty, ...values) => {
	if (typeof obj !== "object" || obj === null || !(byProperty in obj)) {
		return obj;
	}
	const { [byProperty]: _byValue, ..._remaining } = obj;
	const remaining = /** @type {T} */ (_remaining);
	const byValue =
		/** @type {Record<string, T> | ((...args: V[]) => T)} */
		(_byValue);
	if (typeof byValue === "object") {
		const key = /** @type {string} */ (values[0]);
		if (key in byValue) {
			return cachedCleverMerge(remaining, byValue[key]);
		}
		if ("default" in byValue) {
			return cachedCleverMerge(remaining, byValue.default);
		}
		return remaining;
	}
	if (typeof byValue === "function") {
		// eslint-disable-next-line prefer-spread
		const result = byValue.apply(null, values);
		return cachedCleverMerge(
			remaining,
			resolveByProperty(result, byProperty, ...values)
		);
	}
	return obj;
};

module.exports.DELETE = DELETE;
module.exports.cachedCleverMerge = cachedCleverMerge;
module.exports.cachedSetProperty = cachedSetProperty;
module.exports.cleverMerge = cleverMerge;
module.exports.removeOperations = removeOperations;
module.exports.resolveByProperty = resolveByProperty;
