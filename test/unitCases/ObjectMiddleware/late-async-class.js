"use strict";

const ObjectMiddleware = require("../../../lib/serialization/ObjectMiddleware");

/** Registered only once this file loads, like a class a plugin loads with import(). */
class LateAsyncClass {
	/**
	 * @param {number} value value
	 */
	constructor(value) {
		/** @type {number} */
		this.value = value;
	}
}

ObjectMiddleware.register(LateAsyncClass, __filename, null, {
	/**
	 * @param {LateAsyncClass} item item
	 * @param {import("../../../lib/serialization/ObjectMiddleware").ObjectSerializerContext} context context
	 */
	serialize(item, { write }) {
		write(item.value);
	},
	/**
	 * @param {import("../../../lib/serialization/ObjectMiddleware").ObjectDeserializerContext} context context
	 * @returns {LateAsyncClass} item
	 */
	deserialize({ read }) {
		return new LateAsyncClass(/** @type {number} */ (read()));
	}
});

module.exports = LateAsyncClass;
