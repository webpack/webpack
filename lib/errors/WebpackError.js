/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Jarid Margolin @jaridmargolin
*/

"use strict";

// the same symbol as `util.inspect.custom`, without loading `util`
const inspect = Symbol.for("nodejs.util.inspect.custom");

const makeSerializable = require("../util/makeSerializable");
const memoize = require("../util/memoize");

// Only errors wrapping another error need it: most builds never load it
const getDefineLazyDetails = memoize(
	() => require("./deriveStackFromNestedError").defineLazyDetails
);

/** @import Chunk from "../graph/Chunk.js" */
/** @import { DependencyLocation } from "../graph/Dependency.js" */
/** @import Module from "../module/Module.js" */
/** @import { ErrorWithHideStack } from "./ModuleBuildError.js" */
/** @import { ComplexSerializableType } from "../serialization/types.js" */
/**
 * @import {
 * 	ObjectDeserializerContext,
 * 	ObjectSerializerContext
 * } from "../serialization/ObjectMiddleware.js"
 */

class WebpackError extends Error {
	/**
	 * Creates an instance of WebpackError.
	 * @param {string=} message error message
	 * @param {{ cause?: ThrownValue, nestedError?: ErrorWithHideStack }} options error options; with `nestedError` (even `undefined`), `details` is derived from the wrapped error
	 */
	constructor(message, options = {}) {
		// `Error` creates `message` only when given one, and deserialization
		// constructs with no arguments: an empty one keeps restored errors in the
		// hidden class of new ones
		super(message === undefined ? "" : message, options);

		if ("nestedError" in options) {
			// Defines `details` as a lazy accessor before it exists: turning a data
			// property into an accessor would switch the error to dictionary mode
			getDefineLazyDetails()(this, options.nestedError);
		} else {
			// The other branch creates `details` too, as an accessor the rule can't see
			/** @type {string=} */
			// eslint-disable-next-line performance/monomorphic-class-shape
			this.details = undefined;
		}
		/** @type {(Module | null)=} */
		this.module = undefined;
		/** @type {DependencyLocation=} */
		this.loc = undefined;
		/** @type {boolean=} */
		this.hideStack = undefined;
		/** @type {Chunk=} */
		this.chunk = undefined;
		/** @type {string=} */
		this.file = undefined;
		/** @type {string=} */
		this.code = undefined;
	}

	/**
	 * Whether an error is a webpack error rather than any other thrown value.
	 * @template T
	 * @param {T} value an error
	 * @returns {value is T & WebpackError} true when the value is a webpack error
	 */
	static isWebpackError(value) {
		return value instanceof WebpackError;
	}

	/**
	 * Returns inspect message.
	 * @returns {string} inspect message
	 */
	[inspect]() {
		return (
			this.stack +
			(this.details ? `\n${this.details}` : "") +
			(this.cause ? `\n${this.cause}` : "")
		);
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize({ write }) {
		write(this.name);
		write(this.message);
		write(this.stack);
		// `Error#cause` holds whatever was thrown; the serializer reports one it cannot write.
		write(/** @type {ComplexSerializableType} */ (this.cause));
		write(this.details);
		write(this.loc);
		write(this.hideStack);
		write(this.code);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		// A subclass reads its own fields first; this class reads the rest.
		const c0 =
			/** @type {ObjectDeserializerContext<[WebpackError["name"], WebpackError["message"], WebpackError["stack"], WebpackError["cause"], WebpackError["details"], WebpackError["loc"], WebpackError["hideStack"], WebpackError["code"]]>} */
			(context);
		const name = c0.read();
		// A subclass sets its own `name` in its constructor; a plain WebpackError
		// keeps the one of `Error.prototype`, so an own one would change its shape
		// eslint-disable-next-line performance/monomorphic-class-shape
		if (this.name !== name) this.name = name;
		const c1 = c0.rest;
		this.message = c1.read();
		const c2 = c1.rest;
		this.stack = c2.read();
		const c3 = c2.rest;
		const cause = c3.read();
		// Like `Error`, which creates a non-enumerable `cause` only when given one
		if (cause !== undefined) {
			Object.defineProperty(this, "cause", {
				configurable: true,
				enumerable: false,
				writable: true,
				value: cause
			});
		}
		const c4 = c3.rest;
		this.details = c4.read();
		const c5 = c4.rest;
		this.loc = c5.read();
		const c6 = c5.rest;
		this.hideStack = c6.read();
		const c7 = c6.rest;
		this.code = c7.read();
	}
}

makeSerializable(WebpackError, "webpack/lib/errors/WebpackError");

/** @type {typeof WebpackError} */
module.exports = WebpackError;
