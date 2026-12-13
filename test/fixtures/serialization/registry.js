"use strict";

const assert = require("assert");
const fs = require("fs");
const path = require("path");

const mode = process.argv[2];
if (mode === "without-aggregate") {
	Reflect.deleteProperty(global, "AggregateError");
}

const webpack = require("webpack");
const { makeSerializable, serialization } = webpack.util;

/** @import { ObjectSerializerContext, ObjectDeserializerContext } from "../../../lib/serialization/ObjectMiddleware.js" */

class RegistryValue {
	/** @param {string} value value */
	constructor(value = "") {
		this.value = value;
	}

	/** @param {ObjectSerializerContext} context context */
	serialize({ write }) {
		write(this.value);
	}

	/** @param {ObjectDeserializerContext} context context */
	deserialize({ read }) {
		this.value = /** @type {string} */ (read());
	}
}

class UnregisteredValue {}
class NonSerializableValue {}

makeSerializable(RegistryValue, ["registry/current", "registry/legacy"]);
serialization.registerLegacyRequest(Object, "registry/object");
serialization.registerNotSerializable(NonSerializableValue);
serialization.registerLoader(/^registry\//, () => true);
assert.throws(() => makeSerializable(Object, "registry/duplicate"), /already registered/);
assert.throws(() => makeSerializable(UnregisteredValue, "", "1"), /already registered/);
assert.throws(() => makeSerializable(RegistryValue, "registry/duplicate"), /already registered/);
assert.throws(() => makeSerializable(UnregisteredValue, "registry/current"), /already registered/);
assert.throws(() => serialization.registerLegacyRequest(UnregisteredValue, "registry/unregistered"), /not registered/);
assert.throws(() => serialization.registerLegacyRequest(NonSerializableValue, "registry/nonserializable"), /not registered/);
assert.throws(() => serialization.registerLegacyRequest(RegistryValue, "registry/legacy"), /already registered/);
assert.throws(() => serialization.registerNotSerializable(Object), /already registered/);
assert.throws(() => serialization.registerNotSerializable(NonSerializableValue), /already registered/);
assert(serialization.NOT_SERIALIZABLE);

for (const filename of Object.keys(require.cache)) {
	if (path.dirname(filename) === path.join(path.dirname(require.resolve("webpack")), "serialization")) {
		assert.strictEqual(path.basename(filename), "registry.js");
	}
}

if (mode === "file") {
	serialization.createFileSerializer(fs, "xxhash64");
}

const serializer = serialization.buffersSerializer;
const value = new RegistryValue("before initialization");
const values = [value, value, {}, [], Object.create(null), new Map([["key", value]]), new Set([value]), new Date(123), /registry/g];
for (const Type of [Error, EvalError, RangeError, ReferenceError, SyntaxError, TypeError]) {
	values.push(Object.assign(new Type("registered error"), { cause: undefined }));
}
// eslint-disable-next-line n/no-unsupported-features/es-builtins, n/no-unsupported-features/es-syntax
if (typeof AggregateError !== "undefined") {
	// eslint-disable-next-line n/no-unsupported-features/es-builtins, n/no-unsupported-features/es-syntax
	values.push(Object.assign(new AggregateError([value], "registered aggregate"), { cause: undefined }));
}

Promise.resolve(serializer.serialize(values, {}))
	.then((data) => serializer.deserialize(data, {}))
	.then((restored) => {
		assert.deepStrictEqual(restored.slice(0, 9), values.slice(0, 9));
		for (let index = 9; index < values.length; index++) {
			const actual = restored[index];
			const expected = values[index];
			assert.strictEqual(actual.constructor, expected.constructor);
			assert.strictEqual(actual.message, expected.message);
			assert.strictEqual(actual.stack, expected.stack);
			assert.strictEqual(actual.cause, expected.cause);
			assert.deepStrictEqual(actual.errors, expected.errors);
		}
		assert.strictEqual(restored[0], restored[1]);
		assert(restored[0] instanceof RegistryValue);
	})
	.catch((error) => {
		console.error(error);
		process.exitCode = 1;
	});
