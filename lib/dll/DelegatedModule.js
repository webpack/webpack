/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { OriginalSource, RawSource } = require("webpack-sources");
const StaticExportsDependency = require("../dependencies/core/StaticExportsDependency");
const isDependencyKind = require("../graph/isDependencyKind");
const Module = require("../module/Module");
const {
	JAVASCRIPT_TYPE,
	JAVASCRIPT_TYPES
} = require("../module/ModuleSourceTypeConstants");
const {
	JAVASCRIPT_MODULE_TYPE_DYNAMIC
} = require("../module/ModuleTypeConstants");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const makeSerializable = require("../util/makeSerializable");
const DelegatedSourceDependency = require("./DelegatedSourceDependency");

/**
 * @import {
 * 	DllReferencePluginOptions
 * } from "./DllReferencePlugin.js"
 */
/** @import { ModuleId } from "../graph/ChunkGraph.js" */
/**
 * @import {
 * 	WebpackOptionsNormalizedWithDefaults as WebpackOptions
 * } from "../config/defaults.js"
 */
/** @import Compilation from "../Compilation.js" */
/** @import { UpdateHashContext } from "../graph/Dependency.js" */
/** @import { ManifestModuleData } from "./LibManifestPlugin.js" */
/**
 * @import {
 * 	BuildCallback,
 * 	BuildMeta,
 * 	CodeGenerationContext,
 * 	CodeGenerationResult,
 * 	LibIdentOptions,
 * 	LibIdent,
 * 	NeedBuildCallback,
 * 	NeedBuildContext,
 * 	Sources,
 * 	RuntimeRequirements,
 * 	SourceTypes,
 * 	ModuleKinds
 * } from "../module/Module.js"
 */
/** @import RequestShortener from "../util/RequestShortener.js" */
/** @import { ResolverWithOptions } from "../resolve/ResolverFactory.js" */
/** @typedef {GenericObjectDeserializerContext<[DelegatedModuleSourceRequest, DelegatedModuleData, DelegatedModuleType, string, string | Module]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[DelegatedModuleSourceRequest, DelegatedModuleData, DelegatedModuleType, string, string | Module]>} ObjectSerializerContext */
/** @import { Exports } from "../dependencies/core/StaticExportsDependency.js" */
/** @import Hash from "../util/Hash.js" */
/** @import { InputFileSystem } from "../fs/fs.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../serialization/ObjectMiddleware.js" */

/** @typedef {string} DelegatedModuleSourceRequest */

/** @typedef {NonNullable<DllReferencePluginOptions["type"]>} DelegatedModuleType */

/**
 * Defines the delegated module data type used by this module.
 * @typedef {object} DelegatedModuleData
 * @property {BuildMeta=} buildMeta build meta
 * @property {Exports=} exports exports
 * @property {ModuleId} id module id
 */

const RUNTIME_REQUIREMENTS = new Set([
	RuntimeGlobals.module,
	RuntimeGlobals.require
]);

class DelegatedModule extends Module {
	/**
	 * Creates an instance of DelegatedModule.
	 * @param {DelegatedModuleSourceRequest} sourceRequest source request
	 * @param {DelegatedModuleData} data data
	 * @param {DelegatedModuleType} type type
	 * @param {string} userRequest user request
	 * @param {string | Module} originalRequest original request
	 */
	constructor(sourceRequest, data, type, userRequest, originalRequest) {
		super(JAVASCRIPT_MODULE_TYPE_DYNAMIC, null);

		// Info from Factory
		/** @type {string} */
		this.sourceRequest = sourceRequest;
		/** @type {ModuleId} */
		this.request = data.id;
		/** @type {DelegatedModuleType} */
		this.delegationType = type;
		/** @type {string} */
		this.userRequest = userRequest;
		/** @type {string | Module} */
		this.originalRequest = originalRequest;
		/** @type {DelegatedModuleData} */
		this.delegateData = data;

		// Build info
		/** @type {undefined | DelegatedSourceDependency} */
		this.delegatedSourceDependency = undefined;
	}

	/**
	 * Returns the source types this module can generate.
	 * @returns {SourceTypes} types available (do not mutate)
	 */
	getSourceTypes() {
		return JAVASCRIPT_TYPES;
	}

	/**
	 * Gets the library identifier.
	 * @param {LibIdentOptions} options options
	 * @returns {LibIdent | null} an identifier for library inclusion
	 */
	libIdent(options) {
		return typeof this.originalRequest === "string"
			? this.originalRequest
			: this.originalRequest.libIdent(options);
	}

	/**
	 * Returns the unique identifier used to reference this module.
	 * @returns {string} a unique identifier of the module
	 */
	identifier() {
		return `delegated ${JSON.stringify(this.request)} from ${
			this.sourceRequest
		}`;
	}

	/**
	 * Returns a human-readable identifier for this module.
	 * @param {RequestShortener} requestShortener the request shortener
	 * @returns {string} a user readable identifier of the module
	 */
	readableIdentifier(requestShortener) {
		return `delegated ${this.userRequest} from ${this.sourceRequest}`;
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
		const delegateData = /** @type {ManifestModuleData} */ (this.delegateData);
		this.buildMeta = { ...delegateData.buildMeta };
		this.buildInfo = {};
		this.dependencies.length = 0;
		this.delegatedSourceDependency = new DelegatedSourceDependency(
			this.sourceRequest
		);
		this.addDependency(this.delegatedSourceDependency);
		this.addDependency(
			new StaticExportsDependency(delegateData.exports || true, false)
		);
		callback();
	}

	/**
	 * Generates code and runtime requirements for this module.
	 * @param {CodeGenerationContext} context context for code generation
	 * @returns {CodeGenerationResult} result
	 */
	codeGeneration({ runtimeTemplate, moduleGraph, chunkGraph }) {
		const dep = /** @type {DelegatedSourceDependency} */ (this.dependencies[0]);
		const sourceModule = moduleGraph.getModule(dep);
		/** @type {string} */
		let str;

		if (!sourceModule) {
			str = runtimeTemplate.throwMissingModuleErrorBlock({
				request: this.sourceRequest
			});
		} else {
			str = `module.exports = (${runtimeTemplate.moduleExports({
				module: sourceModule,
				chunkGraph,
				request: dep.request,
				/** @type {RuntimeRequirements} */
				runtimeRequirements: new Set()
			})})`;

			switch (this.delegationType) {
				case "require":
					str += `(${JSON.stringify(this.request)})`;
					break;
				case "object":
					str += `[${JSON.stringify(this.request)}]`;
					break;
			}

			str += ";";
		}

		/** @type {Sources} */
		const sources = new Map();
		if (this.useSourceMap || this.useSimpleSourceMap) {
			sources.set(JAVASCRIPT_TYPE, new OriginalSource(str, this.identifier()));
		} else {
			sources.set(JAVASCRIPT_TYPE, new RawSource(str));
		}

		return {
			sources,
			runtimeRequirements: RUNTIME_REQUIREMENTS
		};
	}

	/**
	 * Returns the estimated size for the requested source type.
	 * @param {string=} type the source type for which the size should be estimated
	 * @returns {number} the estimated size of the module (must be non-zero)
	 */
	size(type) {
		return 42;
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash the hash used to track dependencies
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		hash.update(this.delegationType);
		hash.update(JSON.stringify(this.request));
		hash.update(JSON.stringify(this.delegateData));
		super.updateHash(hash, context);
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		// constructor
		context
			.write(this.sourceRequest)
			.write(this.delegateData)
			.write(this.delegationType)
			.write(this.userRequest)
			.write(this.originalRequest);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context\
	 * @returns {DelegatedModule} DelegatedModule
	 */
	static deserialize(context) {
		const sourceRequest = context.read();
		const c1 = context.rest;
		const delegateData = c1.read();
		const c2 = c1.rest;
		const delegationType = c2.read();
		const c3 = c2.rest;
		const userRequest = c3.read();
		const c4 = c3.rest;
		const originalRequest = c4.read();
		const obj = new DelegatedModule(
			sourceRequest,
			delegateData,
			delegationType,
			userRequest,
			originalRequest
		);
		obj.deserialize(c4.rest);
		return obj;
	}

	/**
	 * Assuming this module is in the cache. Update the (cached) module with
	 * the fresh module from the factory. Usually updates internal references
	 * and properties.
	 * @param {Module} module fresh module
	 * @returns {void}
	 */
	updateCacheModule(module) {
		super.updateCacheModule(module);
		const m = /** @type {DelegatedModule} */ (module);
		this.delegationType = m.delegationType;
		this.userRequest = m.userRequest;
		this.originalRequest = m.originalRequest;
		const next = m.delegateData;
		// cleanupForCache clears delegateData; compare surviving build products instead.
		if (this.buildMeta) {
			const nextMeta = { ...next.buildMeta };
			const exportsDependency = this.dependencies[1];
			const builtExports = isDependencyKind(exportsDependency, "static-exports")
				? exportsDependency.exports
				: undefined;
			if (
				JSON.stringify(this.buildMeta) !== JSON.stringify(nextMeta) ||
				JSON.stringify(builtExports) !== JSON.stringify(next.exports || true)
			) {
				this.buildMeta = undefined;
			}
		}
		this.delegateData = next;
	}

	/**
	 * Assuming this module is in the cache. Remove internal references to allow freeing some memory.
	 */
	cleanupForCache() {
		super.cleanupForCache();
		this.delegateData = /** @type {DelegatedModuleData} */ (
			/** @type {DelegatedModuleData | undefined} */ (undefined)
		);
	}
}

/** @type {Set<keyof ModuleKinds>} */
DelegatedModule.KINDS = new Set([...Module.KINDS, "delegated"]);

makeSerializable(DelegatedModule, "webpack/lib/dll/DelegatedModule");

module.exports = DelegatedModule;
