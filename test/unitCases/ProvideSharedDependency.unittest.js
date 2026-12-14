"use strict";

const ProvideSharedDependency = require("../../lib/sharing/ProvideSharedDependency");

/**
 * @import {
 * 	ObjectDeserializerContext,
 * 	ObjectSerializerContext
 * } from "../../lib/serialization/ObjectMiddleware"
 */
/** @import { ComplexSerializableType } from "../../lib/serialization/types" */

/**
 * Serializes and deserializes a `ProvideSharedDependency`.
 * @param {ProvideSharedDependency} dep dependency instance
 * @returns {ProvideSharedDependency} restored dependency
 */
const roundTrip = (dep) => {
	/** @type {ComplexSerializableType[]} */
	const buffer = [];
	/** @type {Pick<ObjectSerializerContext, "write" | "setCircularReference">} */
	const writer = {
		write(v) {
			buffer.push(v);
			return writeCtx;
		},
		setCircularReference() {}
	};
	// serialize only writes, so no snapshot/rollback
	const writeCtx = /** @type {ObjectSerializerContext} */ (writer);
	dep.serialize(writeCtx);

	let i = 0;
	/** @type {ObjectDeserializerContext} */
	const readCtx = {
		read: () => buffer[i++],
		get rest() {
			return readCtx;
		},
		setCircularReference() {}
	};
	return ProvideSharedDependency.deserialize(
		// the buffer holds the values serialize wrote, in order
		/** @type {Parameters<typeof ProvideSharedDependency.deserialize>[0]} */ (
			readCtx
		)
	);
};

describe("ProvideSharedDependency", () => {
	it("round-trips through serialization, keeping version and request distinct", () => {
		const restored = roundTrip(
			new ProvideSharedDependency(
				"scope",
				"my-name",
				"1.2.3",
				"./my-request",
				true
			)
		);

		expect(restored.shareScope).toBe("scope");
		expect(restored.name).toBe("my-name");
		expect(restored.version).toBe("1.2.3");
		expect(restored.request).toBe("./my-request");
		expect(restored.eager).toBe(true);
		expect(restored.layer).toBe(null);
	});

	it("round-trips optional layer through serialization", () => {
		const restored = roundTrip(
			new ProvideSharedDependency(
				"rsc",
				"my-name",
				"1.2.3",
				"./my-request",
				false,
				"server"
			)
		);

		expect(restored.layer).toBe("server");
		expect(restored.getResourceIdentifier()).toContain("(server)");
	});
});
