/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

const memoize = require("../util/memoize");

/** @import { Constructor, ObjectSerializer, SerializerConfig } from "./ObjectMiddleware.js" */
/** @typedef {(request: string) => boolean | Promise<boolean>} Loader */

/** @type {Map<Constructor | null, SerializerConfig>} */
const serializers = new Map();
/** @type {Map<string, SerializerConfig>} */
const serializerInversed = new Map();
/** @type {Map<RegExp, Loader>} */
const loaders = new Map();

/**
 * The marker a serializer throws, and the registry stores, for a class that cannot be serialized.
 */
class NotSerializable {}

const NOT_SERIALIZABLE = new NotSerializable();

/**
 * Reserves built-in identifiers before custom registrations can claim them.
 * @returns {() => void} initializes their serializers when the object codec loads
 */
const reserveBuiltins = () => {
	/** @type {Map<Constructor | null, () => ObjectSerializer>} */
	const jsTypes = new Map();

	jsTypes.set(
		Object,
		memoize(() => new (require("./PlainObjectSerializer"))())
	);
	jsTypes.set(
		Array,
		memoize(() => new (require("./ArraySerializer"))())
	);
	jsTypes.set(
		null,
		memoize(() => new (require("./NullPrototypeObjectSerializer"))())
	);
	jsTypes.set(
		Map,
		memoize(() => new (require("./MapObjectSerializer"))())
	);
	jsTypes.set(
		Set,
		memoize(() => new (require("./SetObjectSerializer"))())
	);
	jsTypes.set(
		Date,
		memoize(() => new (require("./DateObjectSerializer"))())
	);
	jsTypes.set(
		RegExp,
		memoize(() => new (require("./RegExpObjectSerializer"))())
	);
	jsTypes.set(
		Error,
		memoize(() => new (require("./ErrorObjectSerializer"))(Error))
	);
	jsTypes.set(
		EvalError,
		memoize(() => new (require("./ErrorObjectSerializer"))(EvalError))
	);
	jsTypes.set(
		RangeError,
		memoize(() => new (require("./ErrorObjectSerializer"))(RangeError))
	);
	jsTypes.set(
		ReferenceError,
		memoize(() => new (require("./ErrorObjectSerializer"))(ReferenceError))
	);
	jsTypes.set(
		SyntaxError,
		memoize(() => new (require("./ErrorObjectSerializer"))(SyntaxError))
	);
	jsTypes.set(
		TypeError,
		memoize(() => new (require("./ErrorObjectSerializer"))(TypeError))
	);

	// eslint-disable-next-line n/no-unsupported-features/es-builtins, n/no-unsupported-features/es-syntax
	if (typeof AggregateError !== "undefined") {
		jsTypes.set(
			// eslint-disable-next-line n/no-unsupported-features/es-builtins, n/no-unsupported-features/es-syntax
			AggregateError,
			memoize(() => new (require("./AggregateErrorSerializer"))())
		);
	}

	// In a sandboxed environment such as jest, this escapes the sandbox to register
	// the real Object and Array too, which reach us through a structured clone.
	if (module.exports.constructor !== Object) {
		const Obj = /** @type {ObjectConstructor} */ (module.exports.constructor);
		const Fn = /** @type {FunctionConstructor} */ (Obj.constructor);
		for (const [type, config] of jsTypes) {
			if (type) {
				/** @type {Constructor} */
				const Type = new Fn(`return ${type.name};`)();
				jsTypes.set(Type, config);
			}
		}
	}

	/** @type {[SerializerConfig, () => ObjectSerializer][]} */
	const reserved = [];
	let index = 1;
	for (const [Constructor, createSerializer] of jsTypes) {
		/** @type {SerializerConfig} */
		const config = { request: "", name: index++, serializer: undefined };
		serializers.set(Constructor, config);
		serializerInversed.set(`${config.request}/${config.name}`, config);
		reserved.push([config, createSerializer]);
	}
	return memoize(() => {
		for (const [config, createSerializer] of reserved) {
			config.serializer = createSerializer();
		}
	});
};

/**
 * Registers a loader for classes that are not registered when deserialized.
 * An unclaimed request is loaded by the deprecated `import()` fallback.
 * @param {RegExp} regExp RegExp for which the request is tested
 * @param {Loader} loader loader to load the request, returns (a promise of) true when successful
 * @returns {void}
 */
const registerLoader = (regExp, loader) => {
	loaders.set(regExp, loader);
};

/**
 * Processes the provided constructor.
 * @template {Constructor} C
 * @param {C} Constructor the constructor
 * @param {string} request the request written for the class, which a `registerLoader` loader can load when the class is not registered at deserialization
 * @param {string | null} name the name to make multiple serializer unique when sharing a request
 * @param {ObjectSerializer<InstanceType<C>>} serializer the serializer
 * @returns {void}
 */
const register = (Constructor, request, name, serializer) => {
	const key = `${request}/${name}`;

	if (serializers.has(Constructor)) {
		throw new Error(
			`ObjectMiddleware.register: serializer for ${Constructor.name} is already registered`
		);
	}

	if (serializerInversed.has(key)) {
		throw new Error(
			`ObjectMiddleware.register: serializer for ${key} is already registered`
		);
	}

	const config = {
		request,
		name,
		serializer
	};
	serializers.set(Constructor, config);
	serializerInversed.set(key, config);
};

/**
 * Accepts a historical request/name as an extra deserialization key for an
 * already registered constructor, so caches written before a move restore.
 * @param {Constructor} Constructor the constructor, already registered
 * @param {string} request the historical request
 * @param {(string | null)=} name the historical name
 * @returns {void}
 */
const registerLegacyRequest = (Constructor, request, name = null) => {
	const config = serializers.get(Constructor);

	if (config === undefined || config === NOT_SERIALIZABLE) {
		throw new Error(
			`ObjectMiddleware.registerLegacyRequest: serializer for ${Constructor.name} is not registered`
		);
	}

	const key = `${request}/${name}`;

	if (serializerInversed.has(key)) {
		throw new Error(
			`ObjectMiddleware.registerLegacyRequest: serializer for ${key} is already registered`
		);
	}

	serializerInversed.set(key, config);
};

/**
 * Register not serializable.
 * @param {Constructor} Constructor the constructor
 * @returns {void}
 */
const registerNotSerializable = (Constructor) => {
	if (serializers.has(Constructor)) {
		throw new Error(
			`ObjectMiddleware.registerNotSerializable: serializer for ${Constructor.name} is already registered`
		);
	}

	serializers.set(Constructor, NOT_SERIALIZABLE);
};

module.exports.NOT_SERIALIZABLE = NOT_SERIALIZABLE;
/** @type {ReadonlyMap<RegExp, Loader>} */
module.exports.loaders = loaders;
module.exports.register = register;
module.exports.registerBuiltinSerializers = reserveBuiltins();
module.exports.registerLegacyRequest = registerLegacyRequest;
module.exports.registerLoader = registerLoader;
module.exports.registerNotSerializable = registerNotSerializable;
/** @type {ReadonlyMap<string, SerializerConfig>} */
module.exports.serializerInversed = serializerInversed;
/** @type {ReadonlyMap<Constructor | null, SerializerConfig>} */
module.exports.serializers = serializers;
