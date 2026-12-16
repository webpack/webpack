"use strict";

const ObjectMiddleware = require("../../../lib/serialization/ObjectMiddleware");

/** Registered only once this file loads, like a class a plugin loads with import(), read in a lazy part of the cache. */
class LateLazyClass {
	/**
	 * @param {number} value value
	 */
	constructor(value) {
		/** @type {number} */
		this.value = value;
	}
}

ObjectMiddleware.register(LateLazyClass, __filename, null, {
	/**
	 * @param {LateLazyClass} item item
	 * @param {import("../../../lib/serialization/ObjectMiddleware").ObjectSerializerContext} context context
	 */
	serialize(item, { write }) {
		write(item.value);
	},
	/**
	 * @param {import("../../../lib/serialization/ObjectMiddleware").ObjectDeserializerContext} context context
	 * @returns {LateLazyClass} item
	 */
	deserialize({ read }) {
		return new LateLazyClass(/** @type {number} */ (read()));
	}
});

module.exports = LateLazyClass;
