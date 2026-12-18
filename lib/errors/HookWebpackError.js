/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Sean Larkin @thelarkinn
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const { toError } = require("./ErrorHelpers");
const WebpackError = require("./WebpackError");

/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../serialization/ObjectMiddleware.js" */

/** @typedef {GenericObjectDeserializerContext<[Error, string]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[Error, string]>} ObjectSerializerContext */

/**
 * Defines the callback callback.
 * @template T
 * @callback Callback
 * @param {Error | null} err
 * @param {T=} stats
 * @returns {void}
 */

class HookWebpackError extends WebpackError {
	/**
	 * Creates an instance of HookWebpackError.
	 * @param {Error} error inner error
	 * @param {string} hook name of hook
	 */
	constructor(error, hook) {
		super(error ? error.message : undefined, error ? { cause: error } : {});

		/** @type {string} */
		this.hook = hook;
		/** @type {Error} */
		this.error = error;
		/** @type {string} */
		this.name = "HookWebpackError";
		this.code = "ERR_WEBPACK_HOOK_WEBPACK";
		/** @type {boolean} */
		this.hideStack = true;
		this.stack += `\n-- inner error --\n${error ? error.stack : ""}`;
		/** @type {string} */
		this.details = `caused by plugins in ${hook}\n${error ? error.stack : ""}`;
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context.write(this.error).write(this.hook);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.error = context.read();
		const c1 = context.rest;
		this.hook = c1.read();
		super.deserialize(c1.rest);
	}
}

makeSerializable(HookWebpackError, "webpack/lib/errors/HookWebpackError");

/**
 * Creates webpack error.
 * @template T
 * @param {T} error what a plugin failed with
 * @param {string} hook name of the hook
 * @returns {WebpackError} a webpack error
 */
const makeWebpackError = (error, hook) => {
	if (WebpackError.isWebpackError(error)) return error;
	return new HookWebpackError(toError(error), hook);
};

HookWebpackError.makeWebpackError = makeWebpackError;

/**
 * Creates webpack error callback.
 * @template T
 * @param {(err: Error | null, result?: T) => void} callback webpack error callback
 * @param {string} hook name of hook
 * @returns {Callback<T>} generic callback
 */
const makeWebpackErrorCallback = (callback, hook) => (err, result) => {
	if (err) {
		if (WebpackError.isWebpackError(err)) {
			callback(err);
			return;
		}
		callback(new HookWebpackError(err, hook));
		return;
	}
	callback(null, result);
};

HookWebpackError.makeWebpackErrorCallback = makeWebpackErrorCallback;

/**
 * Try run or webpack error.
 * @template T
 * @param {() => T} fn function which will be wrapping in try catch
 * @param {string} hook name of hook
 * @returns {T} the result
 */
const tryRunOrWebpackError = (fn, hook) => {
	/** @type {T} */
	let r;
	try {
		r = fn();
	} catch (err) {
		if (WebpackError.isWebpackError(err)) {
			throw err;
		}
		throw new HookWebpackError(/** @type {Error} */ (err), hook);
	}
	return r;
};

HookWebpackError.tryRunOrWebpackError = tryRunOrWebpackError;

module.exports = HookWebpackError;
