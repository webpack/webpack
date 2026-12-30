/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { RawSource } = require("webpack-sources");
const Module = require("../module/Module");
const {
	JAVASCRIPT_TYPE,
	JAVASCRIPT_TYPES
} = require("../module/ModuleSourceTypeConstants");
const {
	ASSET_MODULE_TYPE_RAW_DATA_URL
} = require("../module/ModuleTypeConstants");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const { toJsStringLiteral } = require("../util/identifier");
const makeSerializable = require("../util/makeSerializable");

/**
 * @import {
 * 	WebpackOptionsNormalizedWithDefaults as WebpackOptions
 * } from "../config/defaults.js"
 */
/** @import Compilation from "../Compilation.js" */
/** @import { UpdateHashContext } from "../graph/Dependency.js" */
/**
 * @import {
 * 	BuildCallback,
 * 	RuntimeRequirements,
 * 	CodeGenerationContext,
 * 	CodeGenerationResult,
 * 	CodeGenerationResultData,
 * 	NeedBuildCallback,
 * 	NeedBuildContext,
 * 	Sources,
 * 	SourceTypes,
 * 	ModuleKinds
 * } from "../module/Module.js"
 */
/** @import RequestShortener from "../util/RequestShortener.js" */
/** @import { ResolverWithOptions } from "../resolve/ResolverFactory.js" */
/** @typedef {GenericObjectDeserializerContext<[Buffer | undefined, string, string]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[Buffer | undefined, string, string]>} ObjectSerializerContext */
/** @import Hash from "../util/Hash.js" */
/** @import { InputFileSystem } from "../fs/fs.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../serialization/ObjectMiddleware.js" */

class RawDataUrlModule extends Module {
	/**
	 * Creates an instance of RawDataUrlModule.
	 * @param {string} url raw url
	 * @param {string} identifier unique identifier
	 * @param {string=} readableIdentifier readable identifier
	 */
	constructor(url, identifier, readableIdentifier) {
		super(ASSET_MODULE_TYPE_RAW_DATA_URL, null);
		/** @type {string} */
		this.url = url;
		/** @type {Buffer | undefined} */
		this.urlBuffer = url ? Buffer.from(url) : undefined;
		/** @type {string} */
		this.identifierStr = identifier;
		/** @type {string} */
		this.readableIdentifierStr = readableIdentifier || this.identifierStr;
	}

	/**
	 * Returns the source types this module can generate.
	 * @returns {SourceTypes} types available (do not mutate)
	 */
	getSourceTypes() {
		return JAVASCRIPT_TYPES;
	}

	/**
	 * Returns the unique identifier used to reference this module.
	 * @returns {string} a unique identifier of the module
	 */
	identifier() {
		return this.identifierStr;
	}

	/**
	 * Returns the estimated size for the requested source type.
	 * @param {string=} type the source type for which the size should be estimated
	 * @returns {number} the estimated size of the module (must be non-zero)
	 */
	size(type) {
		if (this.url === undefined) {
			this.url = /** @type {Buffer} */ (this.urlBuffer).toString();
		}
		return Math.max(1, this.url.length);
	}

	/**
	 * Returns a human-readable identifier for this module.
	 * @param {RequestShortener} requestShortener the request shortener
	 * @returns {string} a user readable identifier of the module
	 */
	readableIdentifier(requestShortener) {
		return /** @type {string} */ (
			requestShortener.shorten(this.readableIdentifierStr)
		);
	}

	/**
	 * Checks whether the module needs to be rebuilt for the current build state.
	 * @param {NeedBuildContext} context context info
	 * @param {NeedBuildCallback} callback callback function, returns true, if the module needs a rebuild
	 * @returns {void}
	 */
	needBuild(context, callback) {
		return callback(null, !this.buildMeta);
	}

	/**
	 * Builds the module using the provided compilation context.
	 * @param {WebpackOptions} options webpack options
	 * @param {Compilation} compilation the compilation
	 * @param {ResolverWithOptions} resolver the resolver
	 * @param {InputFileSystem} fs the file system
	 * @param {BuildCallback} callback callback function
	 * @returns {void}
	 */
	build(options, compilation, resolver, fs, callback) {
		this.buildMeta = {};
		this.buildInfo = {
			cacheable: true
		};
		callback();
	}

	/**
	 * Generates code and runtime requirements for this module.
	 * @param {CodeGenerationContext} context context for code generation
	 * @returns {CodeGenerationResult} result
	 */
	codeGeneration(context) {
		if (this.url === undefined) {
			this.url = /** @type {Buffer} */ (this.urlBuffer).toString();
		}
		/** @type {Sources} */
		const sources = new Map();
		sources.set(
			JAVASCRIPT_TYPE,
			new RawSource(`module.exports = ${JSON.stringify(this.url)};`)
		);
		/** @type {CodeGenerationResultData} */
		const data = new Map();
		data.set("url", {
			javascript: toJsStringLiteral(this.url)
		});
		/** @type {RuntimeRequirements} */
		const runtimeRequirements = new Set();
		runtimeRequirements.add(RuntimeGlobals.module);
		return { sources, runtimeRequirements, data };
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash the hash used to track dependencies
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		hash.update(/** @type {Buffer} */ (this.urlBuffer));
		super.updateHash(hash, context);
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context
			.write(this.urlBuffer)
			.write(this.identifierStr)
			.write(this.readableIdentifierStr);

		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.urlBuffer = context.read();
		const c1 = context.rest;
		this.identifierStr = c1.read();
		const c2 = c1.rest;
		this.readableIdentifierStr = c2.read();

		super.deserialize(c2.rest);
	}
}

makeSerializable(RawDataUrlModule, [
	"webpack/lib/asset/RawDataUrlModule",
	// TODO in the next major release: remove, it restores caches written
	// before this moved into lib/asset/
	"webpack/lib/RawDataUrlModule"
]);

/** @type {Set<keyof ModuleKinds>} */
RawDataUrlModule.KINDS = new Set([...Module.KINDS, "raw-data-url"]);

module.exports = RawDataUrlModule;
