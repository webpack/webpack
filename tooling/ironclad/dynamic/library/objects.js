/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore etter

/**
 * `Object` and its prototype, and property descriptors, which `Reflect` and
 * proxies read too.
 */

const { defineConstructor, defineMethods } = require("./define");
const { RangeError, TypeError, showKey, showPlain } = require("./errors");

const CLASS_ERROR = 3;
const CLASS_BOOLEAN = 4;
const CLASS_NUMBER = 5;
const CLASS_STRING = 6;
const CLASS_ARGUMENTS = 9;
const CLASS_REGEXP = 60;
const CLASS_DATE = 105;

// A property's attributes, then which fields a descriptor has.
const WRITABLE = 1;
const ENUMERABLE = 2;
const CONFIGURABLE = 4;
const PLAIN = 7;
const ACCESSOR = 8;
const HAS_WRITABLE = 16;
const HAS_ENUMERABLE = 32;
const HAS_CONFIGURABLE = 64;
const HAS_VALUE = 128;
const HAS_GETTER = 256;
const HAS_SETTER = 512;
const HAS_ACCESSOR = HAS_GETTER | HAS_SETTER;

const KEY_GET = runtime.toKey("get");
const KEY_SET = runtime.toKey("set");
const KEY_VALUE = runtime.toKey("value");
const KEY_WRITABLE = runtime.toKey("writable");
const KEY_ENUMERABLE = runtime.toKey("enumerable");
const KEY_CONFIGURABLE = runtime.toKey("configurable");

/**
 * A property descriptor's fields: `first` is the value or the getter, `second`
 * the setter, and `flags` its attributes and which fields it has.
 * @typedef {object} Descriptor
 * @property {number} flags its attributes, and which fields it has
 * @property {unknown} first its value, or its getter
 * @property {unknown} second its setter
 */

/**
 * `ToPropertyDescriptor`.
 * @param {unknown} value what the program gave
 * @returns {Descriptor} its fields
 */
const toDescriptor = (value) => {
	if (!runtime.isObject(value)) {
		throw new TypeError(
			`Property description must be an object: ${showPlain(value)}`
		);
	}
	let flags = 0;
	let first;
	let second;
	if (runtime.has(value, KEY_ENUMERABLE)) {
		flags |= HAS_ENUMERABLE | (value.enumerable ? ENUMERABLE : 0);
	}
	if (runtime.has(value, KEY_CONFIGURABLE)) {
		flags |= HAS_CONFIGURABLE | (value.configurable ? CONFIGURABLE : 0);
	}
	if (runtime.has(value, KEY_VALUE)) {
		flags |= HAS_VALUE;
		first = value.value;
	}
	if (runtime.has(value, KEY_WRITABLE)) {
		flags |= HAS_WRITABLE | (value.writable ? WRITABLE : 0);
	}
	if (runtime.has(value, KEY_GET)) {
		first = value.get;
		if (first !== undefined && typeof first !== "function") {
			throw new TypeError(`Getter must be a function: ${showPlain(first)}`);
		}
		flags |= HAS_GETTER;
	}
	if (runtime.has(value, KEY_SET)) {
		second = value.set;
		if (second !== undefined && typeof second !== "function") {
			throw new TypeError(`Setter must be a function: ${showPlain(second)}`);
		}
		flags |= HAS_SETTER;
		if ((flags & HAS_GETTER) === 0) first = undefined;
	}
	if (
		(flags & HAS_ACCESSOR) !== 0 &&
		(flags & (HAS_VALUE | HAS_WRITABLE)) !== 0
	) {
		throw new TypeError(
			`Invalid property descriptor. Cannot both specify accessors and a value or writable attribute, ${showPlain(value)}`
		);
	}
	return { flags, first, second };
};

/**
 * `FromPropertyDescriptor` of the property `runtime.getOwn` just found.
 * @returns {object} its descriptor as the program sees it
 */
const describeFound = () => {
	const flags = runtime.foundFlags();
	const held = runtime.foundValue();
	const enumerable = (flags & ENUMERABLE) !== 0;
	const configurable = (flags & CONFIGURABLE) !== 0;
	return (flags & ACCESSOR) === 0
		? {
				value: held,
				writable: (flags & WRITABLE) !== 0,
				enumerable,
				configurable
			}
		: {
				get: runtime.getterOf(held),
				set: runtime.setterOf(held),
				enumerable,
				configurable
			};
};

/**
 * @param {object} object an object
 * @param {unknown} key a key
 * @returns {object | undefined} the descriptor of its own property of that key
 */
const describe = (object, key) =>
	runtime.getOwn(object, key) ? describeFound() : undefined;

/**
 * `DefinePropertyOrThrow`.
 * @param {object} object an object
 * @param {unknown} key a key
 * @param {Descriptor} descriptor the property
 * @returns {void}
 */
const defineOrThrow = (object, key, descriptor) => {
	if (
		runtime.define(
			object,
			key,
			descriptor.flags,
			descriptor.first,
			descriptor.second
		)
	) {
		return;
	}
	const name = showKey(runtime.keyValue(key));
	if ((runtime.objectFlags(object) & 16) !== 0) {
		throw new TypeError(
			`'defineProperty' on proxy: trap returned falsish for property '${name}'`
		);
	}
	throw new TypeError(
		runtime.getOwn(object, key)
			? `Cannot redefine property: ${name}`
			: runtime.isView(object) && runtime.isExtensible(object)
				? "Invalid typed array index"
				: `Cannot define property ${name}, object is not extensible`
	);
};

/**
 * `ObjectDefineProperties`: every descriptor is read before any is defined.
 * @param {object} object an object
 * @param {unknown} properties an object of descriptors
 * @returns {object} the first one
 */
const defineAll = (object, properties) => {
	const from = runtime.toObject(properties);
	const names = runtime.ownKeys(from);
	const keys = [];
	const descriptors = [];
	for (let i = 0; i < names.length; i++) {
		const key = runtime.toKey(names[i]);
		if (
			runtime.getOwn(from, key) &&
			(runtime.foundFlags() & ENUMERABLE) !== 0
		) {
			runtime.push(keys, names[i]);
			runtime.push(descriptors, toDescriptor(runtime.get(from, key)));
		}
	}
	for (let i = 0; i < keys.length; i++) {
		defineOrThrow(object, runtime.toKey(keys[i]), descriptors[i]);
	}
	return object;
};

/**
 * @param {unknown} value any value
 * @param {boolean} areSymbols whether symbols are wanted, rather than strings
 * @returns {(string | symbol)[]} its own keys of that kind
 */
const namesOf = (value, areSymbols) => {
	const names = runtime.ownKeys(runtime.toObject(value));
	const kept = [];
	for (let i = 0; i < names.length; i++) {
		if ((typeof names[i] === "symbol") === areSymbols) {
			runtime.push(kept, names[i]);
		}
	}
	return kept;
};

/**
 * `EnumerableOwnProperties`.
 * @param {unknown} value any value
 * @param {number} kind `0` for its keys, `1` for its values, `2` for both
 * @returns {unknown[]} them
 */
const enumerableOf = (value, kind) => {
	const object = runtime.toObject(value);
	if (kind === 0) {
		const listed = runtime.enumerableNames(object);
		if (listed !== undefined) return listed;
	}
	const names = runtime.ownKeys(object);
	const kept = [];
	for (let i = 0; i < names.length; i++) {
		const name = names[i];
		if (typeof name === "symbol") continue;
		const key = runtime.toKey(name);
		if (
			!runtime.getOwn(object, key) ||
			(runtime.foundFlags() & ENUMERABLE) === 0
		) {
			continue;
		}
		if (kind === 0) {
			runtime.push(kept, name);
		} else {
			const held = runtime.get(object, key);
			runtime.push(kept, kind === 1 ? held : [name, held]);
		}
	}
	return kept;
};

/**
 * `SetIntegrityLevel`.
 * @param {object} object an object
 * @param {boolean} isFrozen whether its properties become read-only too
 * @returns {boolean} whether it could be done
 */
const setIntegrity = (object, isFrozen) => {
	if (!runtime.preventExtensions(object)) return false;
	const names = runtime.ownKeys(object);
	for (let i = 0; i < names.length; i++) {
		const key = runtime.toKey(names[i]);
		let flags = HAS_CONFIGURABLE;
		if (isFrozen) {
			if (!runtime.getOwn(object, key)) continue;
			if ((runtime.foundFlags() & ACCESSOR) === 0) flags |= HAS_WRITABLE;
		}
		defineOrThrow(object, key, { flags, first: undefined, second: undefined });
	}
	return true;
};

/**
 * `TestIntegrityLevel`.
 * @param {object} object an object
 * @param {boolean} isFrozen whether its properties must be read-only too
 * @returns {boolean} whether it is so
 */
const hasIntegrity = (object, isFrozen) => {
	if (runtime.isExtensible(object)) return false;
	const names = runtime.ownKeys(object);
	for (let i = 0; i < names.length; i++) {
		if (!runtime.getOwn(object, runtime.toKey(names[i]))) continue;
		const flags = runtime.foundFlags();
		if ((flags & CONFIGURABLE) !== 0) return false;
		// An accessor property's flags never have `WRITABLE`.
		if (isFrozen && (flags & WRITABLE) !== 0) return false;
	}
	return true;
};

/**
 * @param {unknown} value `undefined` and `null` throw
 * @param {string} name the method that needs an object, for the message
 * @returns {void}
 */
const requireObjectCoercible = (value, name) => {
	if (value === undefined || value === null) {
		throw new TypeError(`${name} called on null or undefined`);
	}
};

/**
 * @param {unknown} value a prototype
 * @returns {void}
 */
const checkPrototype = (value) => {
	if (value !== null && !runtime.isObject(value)) {
		throw new TypeError(
			`Object prototype may only be an Object or null: ${showPlain(value)}`
		);
	}
};

/**
 * @param {object} object an object
 * @param {object | null} parent its new prototype
 * @returns {void}
 */
const setPrototypeOrThrow = (object, parent) => {
	if (runtime.setPrototype(object, parent)) return;
	if ((runtime.objectFlags(object) & 16) !== 0) {
		throw new TypeError(
			"'setPrototypeOf' on proxy: trap returned falsish for property 'undefined'"
		);
	}
	if (object === runtime.OBJECT_PROTOTYPE()) {
		throw new TypeError(
			"Immutable prototype object 'Object.prototype' cannot have their prototype set"
		);
	}
	throw new TypeError(
		runtime.isExtensible(object)
			? "Cyclic __proto__ value"
			: `${showPlain(object)} is not extensible`
	);
};

runtime.HOOK_ARRAY_LENGTH((value) => {
	const length = runtime.toNumber(value) >>> 0;
	if (runtime.toNumber(value) !== length) {
		throw new RangeError("Invalid array length");
	}
	return length;
});

const prototype = runtime.OBJECT_PROTOTYPE();

const ObjectClass = defineConstructor(
	"Object",
	1,
	function (value) {
		if (new.target !== undefined && new.target !== ObjectClass) {
			return runtime.createFrom(new.target, 0, 0);
		}
		return value === undefined || value === null ? {} : runtime.toObject(value);
	},
	prototype
);

/**
 * @param {unknown} self `this` of the method
 * @param {unknown} name a property's name
 * @param {unknown} method its getter or setter
 * @param {boolean} isGetter whether that is a getter
 * @returns {void}
 */
const defineAccessor = (self, name, method, isGetter) => {
	const object = runtime.toObject(self);
	if (typeof method !== "function") {
		throw new TypeError(
			`Object.prototype.__define${isGetter ? "G" : "S"}etter__: Expecting function`
		);
	}
	defineOrThrow(object, runtime.toPropertyKey(name), {
		flags:
			(isGetter ? HAS_GETTER : HAS_SETTER) |
			HAS_ENUMERABLE |
			HAS_CONFIGURABLE |
			ENUMERABLE |
			CONFIGURABLE,
		first: isGetter ? method : undefined,
		second: isGetter ? undefined : method
	});
};

/**
 * @param {unknown} self `this` of the method
 * @param {unknown} name a property's name
 * @param {boolean} isGetter whether its getter is wanted, rather than its setter
 * @returns {unknown} the getter or setter, `undefined` for none
 */
const lookUpAccessor = (self, name, isGetter) => {
	let object = runtime.toObject(self);
	const key = runtime.toPropertyKey(name);
	for (let steps = 0; object !== null; steps++) {
		if (runtime.getOwn(object, key)) {
			if ((runtime.foundFlags() & ACCESSOR) === 0) return undefined;
			const held = runtime.foundValue();
			return isGetter ? runtime.getterOf(held) : runtime.setterOf(held);
		}
		object = runtime.getPrototypeAt(object, steps);
	}
	return undefined;
};

/**
 * @param {object} object an object
 * @returns {string} what `Object.prototype.toString` calls it when it names itself nothing else
 */
const builtinTag = (object) => {
	if (runtime.isRevoked(object)) {
		throw new TypeError(
			"Cannot perform 'Object.prototype.toString' on a proxy that has been revoked"
		);
	}
	if (runtime.isArray(object)) return "Array";
	if (typeof object === "function") return "Function";
	const kind = runtime.classOf(object);
	if (kind === CLASS_ARGUMENTS) return "Arguments";
	if (kind === CLASS_ERROR) return "Error";
	if (kind === CLASS_BOOLEAN) return "Boolean";
	if (kind === CLASS_NUMBER) return "Number";
	if (kind === CLASS_REGEXP) return "RegExp";
	if (kind === CLASS_DATE) return "Date";
	return kind === CLASS_STRING ? "String" : "Object";
};

defineMethods(prototype, {
	__defineGetter__(name, getter) {
		defineAccessor(this, name, getter, true);
	},
	__defineSetter__(name, setter) {
		defineAccessor(this, name, setter, false);
	},
	hasOwnProperty(name) {
		const key = runtime.toPropertyKey(name);
		return runtime.getOwn(runtime.toObject(this), key);
	},
	__lookupGetter__(name) {
		return lookUpAccessor(this, name, true);
	},
	__lookupSetter__(name) {
		return lookUpAccessor(this, name, false);
	},
	isPrototypeOf(value) {
		if (!runtime.isObject(value)) return false;
		const object = runtime.toObject(this);
		let above = runtime.getPrototype(value);
		for (let steps = 1; above !== null; steps++) {
			if (above === object) return true;
			above = runtime.getPrototypeAt(above, steps);
		}
		return false;
	},
	propertyIsEnumerable(name) {
		const key = runtime.toPropertyKey(name);
		return (
			runtime.getOwn(runtime.toObject(this), key) &&
			(runtime.foundFlags() & ENUMERABLE) !== 0
		);
	},
	toString() {
		if (this === undefined) return "[object Undefined]";
		if (this === null) return "[object Null]";
		const object = runtime.toObject(this);
		const builtin = builtinTag(object);
		const tag = object[runtime.SYMBOL_TO_STRING_TAG()];
		return `[object ${typeof tag === "string" ? tag : builtin}]`;
	},
	valueOf() {
		return runtime.toObject(this);
	},
	get __proto__() {
		return runtime.getPrototype(runtime.toObject(this));
	},
	set __proto__(parent) {
		requireObjectCoercible(this, "set Object.prototype.__proto__");
		if (parent !== null && !runtime.isObject(parent)) return;
		if (runtime.isObject(this)) setPrototypeOrThrow(this, parent);
	},
	toLocaleString() {
		requireObjectCoercible(this, "Object.prototype.toLocaleString");
		return this.toString();
	}
});

defineMethods(ObjectClass, {
	assign(target, _source) {
		const to = runtime.toObject(target);
		const sources = runtime.argumentList(1);
		for (let i = 0; i < sources.length; i++) {
			const source = sources[i];
			if (source === undefined || source === null) continue;
			const from = runtime.toObject(source);
			const names = runtime.ownKeys(from);
			for (let j = 0; j < names.length; j++) {
				const key = runtime.toKey(names[j]);
				if (
					runtime.getOwn(from, key) &&
					(runtime.foundFlags() & ENUMERABLE) !== 0
				) {
					runtime.set(to, key, runtime.get(from, key), 1);
				}
			}
		}
		return to;
	},
	getOwnPropertyDescriptor(value, name) {
		const object = runtime.toObject(value);
		return describe(object, runtime.toPropertyKey(name));
	},
	getOwnPropertyDescriptors(value) {
		const object = runtime.toObject(value);
		const names = runtime.ownKeys(object);
		const result = {};
		for (let i = 0; i < names.length; i++) {
			const key = runtime.toKey(names[i]);
			const descriptor = describe(object, key);
			if (descriptor !== undefined) {
				runtime.defineData(result, key, descriptor, PLAIN);
			}
		}
		return result;
	},
	getOwnPropertyNames(value) {
		return namesOf(value, false);
	},
	getOwnPropertySymbols(value) {
		return namesOf(value, true);
	},
	hasOwn(value, name) {
		const object = runtime.toObject(value);
		return runtime.getOwn(object, runtime.toPropertyKey(name));
	},
	is(first, second) {
		return runtime.sameValue(first, second);
	},
	preventExtensions(value) {
		if (runtime.isObject(value) && !runtime.preventExtensions(value)) {
			throw new TypeError(
				"'preventExtensions' on proxy: trap returned falsish"
			);
		}
		return value;
	},
	seal(value) {
		if (runtime.isObject(value) && !setIntegrity(value, false)) {
			throw new TypeError(
				"'preventExtensions' on proxy: trap returned falsish"
			);
		}
		return value;
	},
	create(parent, properties) {
		checkPrototype(parent);
		const object = runtime.newObject(parent, 0);
		return properties === undefined ? object : defineAll(object, properties);
	},
	defineProperties(object, properties) {
		if (!runtime.isObject(object)) {
			throw new TypeError("Object.defineProperties called on non-object");
		}
		return defineAll(object, properties);
	},
	defineProperty(object, name, descriptor) {
		if (!runtime.isObject(object)) {
			throw new TypeError("Object.defineProperty called on non-object");
		}
		const key = runtime.toPropertyKey(name);
		defineOrThrow(object, key, toDescriptor(descriptor));
		return object;
	},
	freeze(value) {
		if (runtime.isView(value) && runtime.viewLength(value) > 0) {
			throw new TypeError("Cannot freeze array buffer views with elements");
		}
		if (runtime.isObject(value) && !setIntegrity(value, true)) {
			throw new TypeError(
				"'preventExtensions' on proxy: trap returned falsish"
			);
		}
		return value;
	},
	getPrototypeOf(value) {
		return runtime.getPrototype(runtime.toObject(value));
	},
	setPrototypeOf(value, parent) {
		requireObjectCoercible(value, "Object.setPrototypeOf");
		checkPrototype(parent);
		if (runtime.isObject(value)) setPrototypeOrThrow(value, parent);
		return value;
	},
	isExtensible(value) {
		return runtime.isObject(value) && runtime.isExtensible(value);
	},
	isFrozen(value) {
		return !runtime.isObject(value) || hasIntegrity(value, true);
	},
	isSealed(value) {
		return !runtime.isObject(value) || hasIntegrity(value, false);
	},
	keys(value) {
		return enumerableOf(value, 0);
	},
	entries(value) {
		return enumerableOf(value, 2);
	},
	fromEntries(entries) {
		if (entries === undefined || entries === null) {
			throw new TypeError(`${entries} is not iterable`);
		}
		const result = {};
		for (const entry of entries) {
			if (!runtime.isObject(entry)) {
				throw new TypeError(
					`Iterator value ${showPlain(entry)} is not an entry object`
				);
			}
			const name = entry[0];
			const held = entry[1];
			runtime.defineData(result, runtime.toPropertyKey(name), held, PLAIN);
		}
		return result;
	},
	values(value) {
		return enumerableOf(value, 1);
	},
	groupBy(items, callback) {
		if (items === undefined || items === null) {
			throw new TypeError(`${items} is not iterable`);
		}
		if (typeof callback !== "function") {
			throw new TypeError(`${showPlain(callback)} is not a function`);
		}
		const groups = runtime.newObject(null, 0);
		let index = 0;
		for (const item of items) {
			const key = runtime.toPropertyKey(callback(item, index++));
			if (runtime.getOwn(groups, key)) {
				runtime.push(runtime.foundValue(), item);
			} else {
				runtime.defineData(groups, key, [item], PLAIN);
			}
		}
		return groups;
	}
});

module.exports = {
	checkPrototype,
	defineOrThrow,
	describe,
	describeFound,
	enumerableOf,
	setIntegrity,
	toDescriptor
};
