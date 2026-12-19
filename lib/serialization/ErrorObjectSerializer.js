/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

/** @import { ComplexSerializableType } from "./types.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "./ObjectMiddleware.js" */
/** @typedef {GenericObjectDeserializerContext<ComplexSerializableType[]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<ComplexSerializableType[]>} ObjectSerializerContext */

/** @typedef {Error & { cause?: ComplexSerializableType, code?: string }} ErrorWithCause */

class ErrorObjectSerializer {
	/**
	 * Creates an instance of ErrorObjectSerializer.
	 * @param {ErrorConstructor | EvalErrorConstructor | RangeErrorConstructor | ReferenceErrorConstructor | SyntaxErrorConstructor | TypeErrorConstructor} Type error type
	 */
	constructor(Type) {
		this.Type = Type;
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {Error | EvalError | RangeError | ReferenceError | SyntaxError | TypeError} obj error
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(obj, context) {
		context.write(obj.message);
		context.write(obj.stack);
		context.write(/** @type {ErrorWithCause} */ (obj).cause);
		// Stats prints only a string `code`, as Node.js sets on its errors
		const { code } = /** @type {ErrorWithCause} */ (obj);
		context.write(typeof code === "string" ? code : undefined);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 * @returns {Error | EvalError | RangeError | ReferenceError | SyntaxError | TypeError} error
	 */
	deserialize(context) {
		const err = new this.Type();

		err.message = /** @type {string} */ (context.read());
		err.stack = /** @type {string | undefined} */ (context.read());
		/** @type {ErrorWithCause} */
		(err).cause = context.read();
		const code = /** @type {string | undefined} */ (context.read());
		if (code !== undefined) /** @type {ErrorWithCause} */ (err).code = code;

		return err;
	}
}

module.exports = ErrorObjectSerializer;
