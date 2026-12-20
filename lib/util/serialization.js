/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const registry = require("../serialization/registry");
const memoize = require("./memoize");

const getObjectMiddleware = memoize(() =>
	require("../serialization/ObjectMiddleware")
);
const getSerializerMiddleware = memoize(() =>
	require("../serialization/SerializerMiddleware")
);

const getSerializer = memoize(() => require("../serialization/Serializer"));

const getSingleItemMiddleware = memoize(() =>
	require("../serialization/SingleItemMiddleware")
);

const getBinaryMiddleware = memoize(() =>
	require("../serialization/BinaryMiddleware")
);

const getBinaryMiddlewareInstance = memoize(
	() => new (getBinaryMiddleware())()
);

const registerSerializers = memoize(() => {
	require("./registerExternalSerializer");

	// Load internal paths with a relative require
	// This allows bundling all internal serializers
	const internalSerializables = require("./internalSerializables");

	registry.registerLoader(/^webpack\/lib\//, (req) => {
		const loader =
			internalSerializables[
				/** @type {keyof typeof internalSerializablesModule} */
				(req.slice("webpack/lib/".length))
			];
		if (loader) {
			loader();
		} else {
			// eslint-disable-next-line no-console
			console.warn(`${req} not found in internalSerializables`);
		}
		return true;
	});
});

/**
 * @import {
 * 	MEASURE_END_OPERATION_TYPE as MEASURE_END_OPERATION,
 * 	MEASURE_START_OPERATION_TYPE as MEASURE_START_OPERATION, Context as BinaryMiddlewareContext
 * } from "../serialization/BinaryMiddleware.js"
 */
/** @import { HashFunction } from "../util/Hash.js" */
/** @import { IntermediateFileSystem } from "../fs/fs.js" */
/**
 * @import {
 * 	LazyFunction,
 * 	LazyOptions,
 * 	LazyTarget
 * } from "../serialization/SerializerMiddleware.js"
 */
/**
 * @import {
 * 	BufferSerializableType,
 * 	ComplexSerializableType,
 * 	PrimitiveSerializableType
 * } from "../serialization/types.js"
 */
/** @import Serializer from "../serialization/Serializer.js" */
/** @import internalSerializablesModule from "./internalSerializables.js" */
/** @import { Context } from "../serialization/ObjectMiddleware.js" */

/**
 * What `buffersSerializer` reads off its context: a logger for the object
 * middleware, and how the binary middleware keeps the buffers it reads.
 * @typedef {Context & BinaryMiddlewareContext} BuffersSerializerContext
 */

/**
 * @type {Serializer<ComplexSerializableType, BufferSerializableType[], BuffersSerializerContext>}
 */
let buffersSerializer;

// Expose serialization API
module.exports = {
	get register() {
		return registry.register;
	},
	get registerLegacyRequest() {
		return registry.registerLegacyRequest;
	},
	get registerLoader() {
		return registry.registerLoader;
	},
	get registerNotSerializable() {
		return registry.registerNotSerializable;
	},
	get NOT_SERIALIZABLE() {
		return registry.NOT_SERIALIZABLE;
	},
	/** @type {MEASURE_START_OPERATION} */
	get MEASURE_START_OPERATION() {
		return getBinaryMiddleware().MEASURE_START_OPERATION;
	},
	/** @type {MEASURE_END_OPERATION} */
	get MEASURE_END_OPERATION() {
		return getBinaryMiddleware().MEASURE_END_OPERATION;
	},
	get buffersSerializer() {
		if (buffersSerializer !== undefined) return buffersSerializer;
		const ObjectMiddleware = getObjectMiddleware();
		const SerializerMiddleware = getSerializerMiddleware();
		registerSerializers();
		const Serializer = getSerializer();
		const binaryMiddleware = getBinaryMiddlewareInstance();
		const SingleItemMiddleware = getSingleItemMiddleware();
		return /** @type {Serializer<ComplexSerializableType, BufferSerializableType[], BuffersSerializerContext>} */ (
			buffersSerializer = new Serializer([
				new SingleItemMiddleware(),
				new ObjectMiddleware((context) => {
					if ("write" in context) {
						context.writeLazy = (value) => {
							context.write(
								SerializerMiddleware.createLazy(value, binaryMiddleware)
							);
						};
					}
					// only tells equal buffers apart in memory, so any hash will do
				}, "xxhash64"),
				binaryMiddleware
			])
		);
	},
	/**
	 * Creates a file serializer.
	 * @template D, S, C
	 * @param {IntermediateFileSystem} fs filesystem
	 * @param {HashFunction} hashFunction hash function to use
	 * @returns {Serializer<D, S, C>} file serializer
	 */
	createFileSerializer: (fs, hashFunction) => {
		const ObjectMiddleware = getObjectMiddleware();
		const SerializerMiddleware = getSerializerMiddleware();
		registerSerializers();
		const Serializer = getSerializer();

		const FileMiddleware = require("../serialization/FileMiddleware");

		const fileMiddleware = new FileMiddleware(fs, hashFunction);
		const binaryMiddleware = getBinaryMiddlewareInstance();
		const SingleItemMiddleware = getSingleItemMiddleware();
		return new Serializer([
			new SingleItemMiddleware(),
			new ObjectMiddleware((context) => {
				if ("write" in context) {
					context.writeLazy = (value) => {
						context.write(
							SerializerMiddleware.createLazy(value, binaryMiddleware)
						);
					};
					/**
					 * Writes a value to a file of its own.
					 * @template T
					 * @param {T | (() => T | Promise<T>)} value value or function to it
					 * @param {LazyOptions | undefined} options lazy options
					 * @returns {LazyFunction<T, PrimitiveSerializableType[], LazyTarget, LazyOptions>} lazy of the file
					 */
					const writeSeparate = (value, options) => {
						/** @type {LazyFunction<T, PrimitiveSerializableType[], LazyTarget, LazyOptions>} */
						const lazy = SerializerMiddleware.createLazy(
							value,
							fileMiddleware,
							options
						);
						context.write(lazy);
						return lazy;
					};
					context.writeSeparate = writeSeparate;
				}
			}, hashFunction),
			binaryMiddleware,
			fileMiddleware
		]);
	}
};
