/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `Proxy`, and what the runtime asks of every object whose own properties a
 * library file answers for: `defineExotic` adds a class of them.
 */

const {
	CONFIGURABLE,
	defineConstructor,
	defineMethods,
	defineValue
} = require("./define");
const { RangeError, TypeError, show, showKey, showPlain } = require("./errors");
const { toDescriptor } = require("./objects");

// The most elements an array may have.
const MOST_LENGTH = 4294967295;
const CLASS_PROXY = 40;

// A property's attributes, then which fields a descriptor has.
const WRITABLE = 1;
const ENUMERABLE = 2;
const IS_CONFIGURABLE = 4;
const PLAIN = 7;
const ACCESSOR = 8;
const HAS_WRITABLE = 16;
const HAS_ENUMERABLE = 32;
const HAS_CONFIGURABLE = 64;
const HAS_VALUE = 128;
const HAS_GETTER = 256;
const HAS_SETTER = 512;

/**
 * What an object with a behavior of its own does. Names are strings and
 * symbols; `getOwn` calls `runtime.setFound` and returns the attributes, or
 * `undefined`, and `define` gets an accessor as `runtime.newAccessor` makes it.
 * @typedef {object} Exotic
 * @property {(object: object, name: string | symbol) => number | undefined} getOwn `[[GetOwnProperty]]`
 * @property {(object: object, name: string | symbol, given: number, held: unknown) => boolean} define `[[DefineOwnProperty]]`
 * @property {(object: object, name: string | symbol) => boolean} has `[[HasProperty]]`
 * @property {(object: object, name: string | symbol, receiver: unknown) => unknown} get `[[Get]]`
 * @property {(object: object, name: string | symbol, value: unknown, receiver: unknown) => boolean} set `[[Set]]`
 * @property {(object: object, name: string | symbol) => boolean} remove `[[Delete]]`
 * @property {(object: object) => (string | symbol)[]} keys `[[OwnPropertyKeys]]`
 * @property {(object: object) => object | null} getPrototype `[[GetPrototypeOf]]`
 * @property {(object: object, parent: object | null) => boolean} setPrototype `[[SetPrototypeOf]]`
 * @property {(object: object) => boolean} isExtensible `[[IsExtensible]]`
 * @property {(object: object) => boolean} preventExtensions `[[PreventExtensions]]`
 */

/**
 * @param {string} name a trap's name
 * @param {string} what what the trap did wrong
 * @returns {TypeError} an error saying so
 */
const failure = (name, what) => new TypeError(`'${name}' on proxy: ${what}`);

/**
 * @param {object} proxy a proxy
 * @param {string} name a trap's name
 * @returns {Function | undefined} the handler's trap
 */
const trapOf = (proxy, name) => {
	const handler = runtime.proxyHandler(proxy);
	// What strict code has is no proxy, but locked as a revoked one is.
	if (typeof handler === "string") throw new TypeError(handler);
	if (handler === null) {
		throw new TypeError(
			`Cannot perform '${name}' on a proxy that has been revoked`
		);
	}
	const trap = handler[name];
	if (trap === undefined || trap === null) return undefined;
	if (typeof trap !== "function") {
		throw new TypeError(
			`'${showPlain(trap)}' returned for property '${name}' of object '${show(handler)}' is not a function`
		);
	}
	return trap;
};

/**
 * `IsCompatiblePropertyDescriptor`, when the object has the property.
 * @param {number} given the new attributes, and which fields the descriptor has
 * @param {unknown} first its value or getter
 * @param {unknown} second its setter
 * @param {number} flags the attributes the property has
 * @param {unknown} held its value or accessors
 * @returns {boolean} whether the one may become the other
 */
const isCompatible = (given, first, second, flags, held) => {
	if ((flags & IS_CONFIGURABLE) !== 0) return true;
	if ((given & IS_CONFIGURABLE) !== 0) return false;
	if (
		(given & HAS_ENUMERABLE) !== 0 &&
		(given & ENUMERABLE) !== (flags & ENUMERABLE)
	) {
		return false;
	}
	if ((flags & ACCESSOR) !== 0) {
		return (
			(given & (HAS_VALUE | HAS_WRITABLE)) === 0 &&
			((given & HAS_GETTER) === 0 || first === runtime.getterOf(held)) &&
			((given & HAS_SETTER) === 0 || second === runtime.setterOf(held))
		);
	}
	if ((given & (HAS_GETTER | HAS_SETTER)) !== 0) return false;
	return (
		(flags & WRITABLE) !== 0 ||
		((given & WRITABLE) === 0 &&
			((given & HAS_VALUE) === 0 || runtime.sameValue(first, held)))
	);
};

/**
 * `FromPropertyDescriptor`.
 * @param {number} given the attributes, and which fields the descriptor has
 * @param {unknown} first its value or getter
 * @param {unknown} second its setter
 * @returns {object} the descriptor as the program sees it, with those fields
 */
const describeGiven = (given, first, second) => {
	const descriptor = {};
	const add = (/** @type {string} */ name, /** @type {unknown} */ value) =>
		runtime.defineData(descriptor, runtime.toKey(name), value, PLAIN);
	if ((given & HAS_VALUE) !== 0) add("value", first);
	if ((given & HAS_WRITABLE) !== 0) add("writable", (given & WRITABLE) !== 0);
	if ((given & HAS_GETTER) !== 0) add("get", first);
	if ((given & HAS_SETTER) !== 0) add("set", second);
	if ((given & HAS_ENUMERABLE) !== 0) {
		add("enumerable", (given & ENUMERABLE) !== 0);
	}
	if ((given & HAS_CONFIGURABLE) !== 0) {
		add("configurable", (given & IS_CONFIGURABLE) !== 0);
	}
	return descriptor;
};

/**
 * `CreateListFromArrayLike` of what the trap `ownKeys` gave.
 * @param {unknown} result what it gave
 * @param {object} seen an object that gains a property for each key
 * @returns {(string | symbol)[]} the keys
 */
const keysOf = (result, seen) => {
	if (!runtime.isObject(result)) {
		throw new TypeError("CreateListFromArrayLike called on non-object");
	}
	const names = [];
	const length = runtime.toInteger(result.length);
	if (length > MOST_LENGTH) throw new RangeError("Invalid array length");
	let isTwice = false;
	for (let i = 0; i < length; i++) {
		const name = result[i];
		if (typeof name !== "string" && typeof name !== "symbol") {
			throw new TypeError(`${showPlain(name)} is not a valid property name`);
		}
		const key = runtime.toKey(name);
		if (runtime.getOwn(seen, key)) isTwice = true;
		runtime.defineData(seen, key, true, PLAIN);
		runtime.push(names, name);
	}
	if (isTwice) throw failure("ownKeys", "trap returned duplicate entries");
	return names;
};

/** @type {Exotic} */
const proxyMethods = {
	getOwn(proxy, name) {
		const trap = trapOf(proxy, "getOwnPropertyDescriptor");
		const target = runtime.proxyTarget(proxy);
		const key = runtime.toKey(name);
		if (trap === undefined) {
			if (!runtime.getOwn(target, key)) return undefined;
			runtime.setFound(runtime.foundValue());
			return runtime.foundFlags();
		}
		const result = runtime.call(
			trap,
			runtime.proxyHandler(proxy),
			target,
			name
		);
		const fail = (/** @type {string} */ before, /** @type {string} */ after) =>
			failure(
				"getOwnPropertyDescriptor",
				`trap ${before} for property '${showKey(name)}'${after}`
			);
		if (result !== undefined && !runtime.isObject(result)) {
			throw fail("returned neither object nor undefined", "");
		}
		const has = runtime.getOwn(target, key);
		const flags = has ? runtime.foundFlags() : 0;
		const held = has ? runtime.foundValue() : undefined;
		if (result === undefined) {
			if (!has) return undefined;
			if ((flags & IS_CONFIGURABLE) === 0) {
				throw fail(
					"returned undefined",
					" which is non-configurable in the proxy target"
				);
			}
			if (!runtime.isExtensible(target)) {
				throw fail(
					"returned undefined",
					" which exists in the non-extensible proxy target"
				);
			}
			return undefined;
		}
		const isExtensible = runtime.isExtensible(target);
		const { flags: read, first, second } = toDescriptor(result);
		const isAccessor = (read & (HAS_GETTER | HAS_SETTER)) !== 0;
		// The fields it leaves out have their defaults.
		const given =
			read |
			HAS_ENUMERABLE |
			HAS_CONFIGURABLE |
			(isAccessor ? HAS_GETTER | HAS_SETTER : HAS_VALUE | HAS_WRITABLE);
		if (
			has ? !isCompatible(given, first, second, flags, held) : !isExtensible
		) {
			throw fail(
				"returned descriptor",
				" that is incompatible with the existing property in the proxy target"
			);
		}
		if ((given & IS_CONFIGURABLE) === 0) {
			if (!has || (flags & IS_CONFIGURABLE) !== 0) {
				throw fail(
					"reported non-configurability",
					" which is either non-existent or configurable in the proxy target"
				);
			}
			if (!isAccessor && (given & WRITABLE) === 0 && (flags & WRITABLE) !== 0) {
				throw fail(
					"reported non-configurable and writable",
					" which is non-configurable, non-writable in the proxy target"
				);
			}
		}
		runtime.setFound(isAccessor ? runtime.newAccessor(first, second) : first);
		return isAccessor
			? (given & (ENUMERABLE | IS_CONFIGURABLE)) | ACCESSOR
			: given & PLAIN;
	},
	define(proxy, name, given, held) {
		const trap = trapOf(proxy, "defineProperty");
		const target = runtime.proxyTarget(proxy);
		const key = runtime.toKey(name);
		const isAccessor = (given & (HAS_GETTER | HAS_SETTER)) !== 0;
		const first = isAccessor ? runtime.getterOf(held) : held;
		const second = isAccessor ? runtime.setterOf(held) : undefined;
		if (trap === undefined) {
			return runtime.define(target, key, given, first, second);
		}
		if (
			!runtime.call(
				trap,
				runtime.proxyHandler(proxy),
				target,
				name,
				describeGiven(given, first, second)
			)
		) {
			return false;
		}
		const shown = showKey(name);
		const has = runtime.getOwn(target, key);
		const flags = has ? runtime.foundFlags() : 0;
		const old = has ? runtime.foundValue() : undefined;
		const isExtensible = runtime.isExtensible(target);
		const isFixed = (given & (HAS_CONFIGURABLE | IS_CONFIGURABLE)) === 64;
		if (has) {
			if (!isCompatible(given, first, second, flags, old)) {
				throw failure(
					"defineProperty",
					`trap returned truish for adding property '${shown}'  that is incompatible with the existing property in the proxy target`
				);
			}
		} else if (!isExtensible) {
			throw failure(
				"defineProperty",
				`trap returned truish for adding property '${shown}'  to the non-extensible proxy target`
			);
		}
		if (isFixed && (!has || (flags & IS_CONFIGURABLE) !== 0)) {
			throw failure(
				"defineProperty",
				`trap returned truish for defining non-configurable property '${shown}' which is either non-existent or configurable in the proxy target`
			);
		}
		if (
			has &&
			(flags & (ACCESSOR | IS_CONFIGURABLE | WRITABLE)) === WRITABLE &&
			(given & (HAS_WRITABLE | WRITABLE)) === HAS_WRITABLE
		) {
			throw failure(
				"defineProperty",
				`trap returned truish for defining non-configurable property '${shown}' which cannot be non-writable, unless there exists a corresponding non-configurable, non-writable own property of the target object.`
			);
		}
		return true;
	},
	has(proxy, name) {
		const trap = trapOf(proxy, "has");
		const target = runtime.proxyTarget(proxy);
		const key = runtime.toKey(name);
		if (trap === undefined) return runtime.has(target, key);
		if (runtime.call(trap, runtime.proxyHandler(proxy), target, name)) {
			return true;
		}
		if (runtime.getOwn(target, key)) {
			if ((runtime.foundFlags() & IS_CONFIGURABLE) === 0) {
				throw failure(
					"has",
					`trap returned falsish for property '${showKey(name)}' which exists in the proxy target as non-configurable`
				);
			}
			if (!runtime.isExtensible(target)) {
				throw failure(
					"has",
					`trap returned falsish for property '${showKey(name)}' but the proxy target is not extensible`
				);
			}
		}
		return false;
	},
	get(proxy, name, receiver) {
		const trap = trapOf(proxy, "get");
		const target = runtime.proxyTarget(proxy);
		const key = runtime.toKey(name);
		if (trap === undefined) return runtime.getFrom(target, key, receiver);
		const result = runtime.call(
			trap,
			runtime.proxyHandler(proxy),
			target,
			name,
			receiver
		);
		if (!runtime.getOwn(target, key)) return result;
		const flags = runtime.foundFlags();
		if ((flags & IS_CONFIGURABLE) !== 0) return result;
		const held = runtime.foundValue();
		if ((flags & ACCESSOR) !== 0) {
			if (runtime.getterOf(held) === undefined && result !== undefined) {
				throw failure(
					"get",
					`property '${showKey(name)}' is a non-configurable accessor property on the proxy target and does not have a getter function, but the trap did not return 'undefined' (got '${showPlain(result)}')`
				);
			}
		} else if ((flags & WRITABLE) === 0 && !runtime.sameValue(result, held)) {
			throw failure(
				"get",
				`property '${showKey(name)}' is a read-only and non-configurable data property on the proxy target but the proxy did not return its actual value (expected '${showPlain(held)}' but got '${showPlain(result)}')`
			);
		}
		return result;
	},
	set(proxy, name, value, receiver) {
		const trap = trapOf(proxy, "set");
		const target = runtime.proxyTarget(proxy);
		const key = runtime.toKey(name);
		if (trap === undefined) {
			return runtime.setFrom(target, key, value, receiver);
		}
		if (
			!runtime.call(
				trap,
				runtime.proxyHandler(proxy),
				target,
				name,
				value,
				receiver
			)
		) {
			return false;
		}
		if (!runtime.getOwn(target, key)) return true;
		const flags = runtime.foundFlags();
		if ((flags & IS_CONFIGURABLE) !== 0) return true;
		const held = runtime.foundValue();
		if ((flags & ACCESSOR) !== 0) {
			if (runtime.setterOf(held) === undefined) {
				throw failure(
					"set",
					`trap returned truish for property '${showKey(name)}' which exists in the proxy target as a non-configurable and non-writable accessor property without a setter`
				);
			}
		} else if ((flags & WRITABLE) === 0 && !runtime.sameValue(value, held)) {
			throw failure(
				"set",
				`trap returned truish for property '${showKey(name)}' which exists in the proxy target as a non-configurable and non-writable data property with a different value`
			);
		}
		return true;
	},
	remove(proxy, name) {
		const trap = trapOf(proxy, "deleteProperty");
		const target = runtime.proxyTarget(proxy);
		const key = runtime.toKey(name);
		if (trap === undefined) return runtime.remove(target, key);
		if (!runtime.call(trap, runtime.proxyHandler(proxy), target, name)) {
			return false;
		}
		if (!runtime.getOwn(target, key)) return true;
		if ((runtime.foundFlags() & IS_CONFIGURABLE) === 0) {
			throw failure(
				"deleteProperty",
				`trap returned truish for property '${showKey(name)}' which is non-configurable in the proxy target`
			);
		}
		if (!runtime.isExtensible(target)) {
			throw failure(
				"deleteProperty",
				`trap returned truish for property '${showKey(name)}' but the proxy target is non-extensible`
			);
		}
		return true;
	},
	keys(proxy) {
		const trap = trapOf(proxy, "ownKeys");
		const target = runtime.proxyTarget(proxy);
		if (trap === undefined) return runtime.ownKeys(target);
		const left = runtime.newObject(null, 0);
		const names = keysOf(
			runtime.call(trap, runtime.proxyHandler(proxy), target),
			left
		);
		const isExtensible = runtime.isExtensible(target);
		const own = runtime.ownKeys(target);
		let count = 0;
		const configurable = [];
		const checkIncluded = (/** @type {string | symbol} */ name) => {
			if (!runtime.getOwn(left, runtime.toKey(name))) {
				throw failure(
					"ownKeys",
					`trap result did not include '${showKey(name)}'`
				);
			}
			count++;
		};
		const fixed = [];
		for (let i = 0; i < own.length; i++) {
			const isFixed =
				runtime.getOwn(target, runtime.toKey(own[i])) &&
				(runtime.foundFlags() & IS_CONFIGURABLE) === 0;
			runtime.push(isFixed ? fixed : configurable, own[i]);
		}
		for (let i = 0; i < fixed.length; i++) checkIncluded(fixed[i]);
		if (isExtensible) return names;
		for (let i = 0; i < configurable.length; i++) {
			checkIncluded(configurable[i]);
		}
		if (count !== names.length) {
			throw failure(
				"ownKeys",
				"trap returned extra keys but proxy target is non-extensible"
			);
		}
		return names;
	},
	getPrototype(proxy) {
		const trap = trapOf(proxy, "getPrototypeOf");
		const target = runtime.proxyTarget(proxy);
		if (trap === undefined) return runtime.getPrototype(target);
		const result = runtime.call(trap, runtime.proxyHandler(proxy), target);
		if (result !== null && !runtime.isObject(result)) {
			throw failure("getPrototypeOf", "trap returned neither object nor null");
		}
		if (
			!runtime.isExtensible(target) &&
			runtime.getPrototype(target) !== result
		) {
			throw failure(
				"getPrototypeOf",
				"proxy target is non-extensible but the trap did not return its actual prototype"
			);
		}
		return result;
	},
	setPrototype(proxy, parent) {
		const trap = trapOf(proxy, "setPrototypeOf");
		const target = runtime.proxyTarget(proxy);
		if (trap === undefined) return runtime.setPrototype(target, parent);
		if (!runtime.call(trap, runtime.proxyHandler(proxy), target, parent)) {
			return false;
		}
		if (
			!runtime.isExtensible(target) &&
			runtime.getPrototype(target) !== parent
		) {
			throw failure(
				"setPrototypeOf",
				"trap returned truish for setting a new prototype on the non-extensible proxy target"
			);
		}
		return true;
	},
	isExtensible(proxy) {
		const trap = trapOf(proxy, "isExtensible");
		const target = runtime.proxyTarget(proxy);
		if (trap === undefined) return runtime.isExtensible(target);
		const result = runtime.toBoolean(
			runtime.call(trap, runtime.proxyHandler(proxy), target)
		);
		const actual = runtime.isExtensible(target);
		if (result !== actual) {
			throw failure(
				"isExtensible",
				`trap result does not reflect extensibility of proxy target (which is '${actual}')`
			);
		}
		return result;
	},
	preventExtensions(proxy) {
		const trap = trapOf(proxy, "preventExtensions");
		const target = runtime.proxyTarget(proxy);
		if (trap === undefined) return runtime.preventExtensions(target);
		if (!runtime.call(trap, runtime.proxyHandler(proxy), target)) return false;
		if (runtime.isExtensible(target)) {
			throw failure(
				"preventExtensions",
				"trap returned truish but the proxy target is extensible"
			);
		}
		return true;
	}
};

// What each class of such objects does, by its number.
const exotics = runtime.newObject(null, 0);

/**
 * Adds a class of objects with the runtime's flag `HAS_HOOKS`, 16.
 * @param {number} kind the class's number
 * @param {Exotic} methods what they do
 * @returns {void}
 */
const defineExotic = (kind, methods) => {
	runtime.defineData(exotics, kind, methods, PLAIN);
};
defineExotic(CLASS_PROXY, proxyMethods);

/**
 * @param {object} object an object with the runtime's flag `HAS_HOOKS`
 * @returns {Exotic} what it does
 */
const exoticOf = (object) => {
	const kind = runtime.classOf(object);
	return kind === CLASS_PROXY ? proxyMethods : exotics[kind];
};

runtime.HOOK_GET_OWN((object, name) => exoticOf(object).getOwn(object, name));
runtime.HOOK_DEFINE((object, name, given, held) =>
	exoticOf(object).define(object, name, given, held)
);
runtime.HOOK_HAS((object, name) => exoticOf(object).has(object, name));
runtime.HOOK_GET((object, name, receiver) =>
	exoticOf(object).get(object, name, receiver)
);
runtime.HOOK_SET((object, name, value, receiver) =>
	exoticOf(object).set(object, name, value, receiver)
);
runtime.HOOK_DELETE((object, name) => exoticOf(object).remove(object, name));
runtime.HOOK_KEYS((object) => exoticOf(object).keys(object));
runtime.HOOK_GET_PROTOTYPE((object) => exoticOf(object).getPrototype(object));
runtime.HOOK_SET_PROTOTYPE((object, parent) =>
	exoticOf(object).setPrototype(object, parent)
);
runtime.HOOK_IS_EXTENSIBLE((object) => exoticOf(object).isExtensible(object));
runtime.HOOK_PREVENT_EXTENSIONS((object) =>
	exoticOf(object).preventExtensions(object)
);

/**
 * The internal methods `[[Call]]` and `[[Construct]]` of a proxy.
 */
runtime.CALL_PROXY((proxy, receiver, args, newTarget) => {
	const callee = runtime.proxyTarget(proxy);
	if (newTarget === undefined) {
		const trap = trapOf(proxy, "apply");
		return trap === undefined
			? runtime.callArray(callee, receiver, args)
			: runtime.call(trap, runtime.proxyHandler(proxy), callee, receiver, args);
	}
	const trap = trapOf(proxy, "construct");
	if (trap === undefined) {
		return runtime.constructArray(callee, newTarget, args);
	}
	const result = runtime.call(
		trap,
		runtime.proxyHandler(proxy),
		callee,
		args,
		newTarget
	);
	if (!runtime.isObject(result)) {
		throw new TypeError("proxy [[Construct]] must return an object");
	}
	return result;
});

/**
 * `ProxyCreate`.
 * @param {unknown} target what the proxy stands for
 * @param {unknown} handler the object with its traps
 * @returns {object} the proxy
 */
const createProxy = (target, handler) => {
	if (!runtime.isObject(target) || !runtime.isObject(handler)) {
		throw new TypeError(
			"Cannot create proxy with a non-object as target or handler"
		);
	}
	if (typeof target !== "function") {
		return runtime.newProxy(target, handler, undefined);
	}
	const proxy = runtime.newProxy(target, handler, function (...args) {
		return runtime.call(
			runtime.CALL_PROXY(),
			undefined,
			proxy,
			this,
			args,
			new.target
		);
	});
	return proxy;
};

const ProxyClass = defineConstructor(
	"Proxy",
	2,
	function (target, handler) {
		if (new.target === undefined) {
			throw new TypeError("Constructor Proxy requires 'new'");
		}
		return createProxy(target, handler);
	},
	runtime.newObject(null, 0)
);
runtime.removePrototype(ProxyClass);

defineMethods(ProxyClass, {
	revocable(target, handler) {
		const proxy = createProxy(target, handler);
		const revoke = () => {
			runtime.revokeProxy(proxy);
		};
		defineValue(revoke, "name", "", CONFIGURABLE);
		return { proxy, revoke };
	}
});

module.exports = { defineExotic };
