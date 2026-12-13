"use strict";

const assert = require("assert");
const { execFileSync } = require("child_process");
const path = require("path");
const fs = require("fs");

/** @import { ObjectSerializerContext, ObjectDeserializerContext } from "../../lib/serialization/ObjectMiddleware.js" */

class RegisteredValue {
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

it.each(["buffers", "file", "without-aggregate"])(
	"registers in a cold process before loading the %s serializer",
	(mode) => {
		execFileSync(
			process.execPath,
			[path.resolve(__dirname, "../fixtures/serialization/registry.js"), mode],
			{ encoding: "utf8" }
		);
	}
);

it.each(["buffers", "file"])(
	"keeps registrations, aliases and built-in identities when initializing %s",
	(mode) => {
		jest.isolateModules(() => {
			const registry = require("../../lib/serialization/registry");
			const makeSerializable = require("../../lib/util/makeSerializable");
			const serialization = require("../../lib/util/serialization");
			makeSerializable(RegisteredValue, ["registry/current", "registry/old"]);
			class DuplicateValue extends RegisteredValue {}
			expect(() =>
				makeSerializable(RegisteredValue, "registry/duplicate")
			).toThrow(/already registered/);
			expect(() => makeSerializable(DuplicateValue, "", "1")).toThrow(
				/already registered/
			);
			expect(() => registry.registerNotSerializable(Object)).toThrow(
				/already registered/
			);
			registry.registerLegacyRequest(Object, "registry/object");
			const objectConfig = registry.serializers.get(Object);
			assert(objectConfig);
			expect(objectConfig.serializer).toBeUndefined();
			expect(registry.serializerInversed.get("registry/object/null")).toBe(
				objectConfig
			);

			if (mode === "file") serialization.createFileSerializer(fs, "xxhash64");
			else expect(serialization.buffersSerializer).toBeDefined();
			const ObjectMiddleware = require("../../lib/serialization/ObjectMiddleware");
			expect(registry.serializers.get(Object)).toBe(objectConfig);
			expect(objectConfig.name).toBe(1);
			expect(ObjectMiddleware.getDeserializerFor("registry/object", null)).toBe(
				objectConfig.serializer
			);
			expect(ObjectMiddleware.getDeserializerFor("registry/old", null)).toBe(
				ObjectMiddleware.getDeserializerFor("registry/current", null)
			);
			for (const name of /** @type {const} */ ([
				"register",
				"registerLegacyRequest",
				"registerNotSerializable",
				"registerLoader",
				"NOT_SERIALIZABLE"
			])) {
				expect(serialization[name]).toBe(ObjectMiddleware[name]);
			}
			for (const config of registry.serializers.values()) {
				expect(config.serializer).toBeDefined();
			}
			const OuterObject = module.exports.constructor;
			if (OuterObject !== Object) {
				const outerConfig = registry.serializers.get(
					/** @type {ObjectConstructor} */ (OuterObject)
				);
				assert(outerConfig);
				expect(outerConfig).not.toBe(objectConfig);
				expect(outerConfig.name).not.toBe(objectConfig.name);
				expect(outerConfig.serializer).toBe(objectConfig.serializer);
			}
			registry.registerBuiltinSerializers();
			expect(registry.serializers.get(Object)).toBe(objectConfig);
			const middleware = new ObjectMiddleware(() => {}, "xxhash64");
			const value = new RegisteredValue("registered before initialization");
			const data =
				/** @type {import("../../lib/serialization/ObjectMiddleware").SerializedType} */ (
					middleware.serialize([value], {})
				);
			expect(middleware.deserialize(data, {})).toEqual([value]);
		});
	}
);

it("waits for a loader registered before initialization and shares pending loads", async () => {
	await jest.isolateModulesAsync(async () => {
		const { makeSerializable, serialization } = require("webpack").util;
		let loads = 0;
		serialization.registerLoader(/^registry\/late$/, () => {
			loads++;
			return Promise.resolve().then(() => {
				class LateValue extends RegisteredValue {}
				makeSerializable(LateValue, "registry/late");
				return true;
			});
		});
		makeSerializable(RegisteredValue, "registry/current");
		const ObjectMiddleware = require("../../lib/serialization/ObjectMiddleware");
		const middleware = new ObjectMiddleware(() => {}, "xxhash64");
		const written = await middleware.serialize(
			[new RegisteredValue("late")],
			{}
		);
		assert(written);
		const data = written.map((token) =>
			token === "registry/current" ? "registry/late" : token
		);
		const first = middleware.deserialize(data, {});
		const second = middleware.deserialize(data, {});
		expect(first).toBeInstanceOf(Promise);
		expect(second).toBeInstanceOf(Promise);
		expect(await first).toEqual([new RegisteredValue("late")]);
		expect(await second).toEqual([new RegisteredValue("late")]);
		expect(loads).toBe(1);
	});
});
