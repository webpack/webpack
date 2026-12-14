/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { register } = require("../util/serialization");

/** @typedef {GenericObjectDeserializerContext<[JsonData["_buffer"]]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[JsonData["_buffer"]]>} ObjectSerializerContext */
/** @import Hash from "../util/Hash.js" */
/** @import { JsonValue } from "../fs/fs.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../serialization/ObjectMiddleware.js" */

class JsonData {
	/**
	 * Creates an instance of JsonData.
	 * @param {Buffer | JsonValue | undefined} data JSON data, or nothing when a custom `parse` returned nothing
	 */
	constructor(data) {
		/** @type {Buffer | undefined} */
		this._buffer = undefined;
		/** @type {JsonValue | undefined} */
		this._data = undefined;
		if (Buffer.isBuffer(data)) {
			this._buffer = data;
		} else {
			this._data = data;
		}
	}

	/**
	 * Serializes JSON numbers using spellings that round-trip through JSON.parse.
	 * @param {JsonValue} data the data to serialize
	 * @returns {string} serialized data
	 */
	static stringify(data) {
		/** @type {Map<number, string> | undefined} */
		let numbers;
		let emptyStrings = 0;
		const json = JSON.stringify(
			data,
			(_key, /** @type {JsonValue} */ value) => {
				if (value === "") {
					emptyStrings++;
				} else if (
					typeof value === "number" &&
					(Object.is(value, -0) || value === Infinity || value === -Infinity)
				) {
					if (!numbers) numbers = new Map();
					numbers.set(
						emptyStrings++,
						value === 0 ? "-0" : value > 0 ? "1e400" : "-1e400"
					);
					return "";
				}
				return value;
			}
		);
		if (!numbers) return json;

		// Only an empty string in value position can stand for a number. Quotes
		// inside a string are escaped, and an object key is followed by a colon.
		let index = 0;
		const replacements = numbers;
		return json.replace(
			/(^|[[,:])""(?=[,}\]]|$)/g,
			(_match, /** @type {string} */ before) =>
				before + (replacements.get(index++) || '""')
		);
	}

	/**
	 * Returns raw JSON data.
	 * @returns {JsonValue | undefined} Raw JSON data
	 */
	get() {
		if (this._data === undefined && this._buffer !== undefined) {
			this._data = JSON.parse(this._buffer.toString());
		}
		return this._data;
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash to be updated
	 * @returns {void} the updated hash
	 */
	updateHash(hash) {
		if (this._buffer === undefined && this._data !== undefined) {
			this._buffer = Buffer.from(JsonData.stringify(this._data));
		}

		if (this._buffer) hash.update(this._buffer);
	}
}

register(JsonData, "webpack/lib/json/JsonData", null, {
	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {JsonData} obj JSONData object
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(obj, context) {
		if (obj._buffer === undefined && obj._data !== undefined) {
			obj._buffer = Buffer.from(JsonData.stringify(obj._data));
		}
		context.write(obj._buffer);
	},
	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 * @returns {JsonData} deserialized JSON data
	 */
	deserialize(context) {
		return new JsonData(context.read());
	}
});

module.exports = JsonData;
