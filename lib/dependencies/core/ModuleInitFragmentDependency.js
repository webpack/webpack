/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

const InitFragment = require("../../template/InitFragment");
const makeSerializable = require("../../util/makeSerializable");
const NullDependency = require("./NullDependency");

/** @import { ReplaceSource } from "webpack-sources" */
/** @import Dependency, { UpdateHashContext } from "../../graph/Dependency.js" */
/** @import Hash from "../../util/Hash.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import { ObjectSerializerContext as GenericObjectSerializerContext, ObjectDeserializerContext as GenericObjectDeserializerContext } from "../../serialization/ObjectMiddleware.js" */
/** @typedef {GenericObjectSerializerContext<[string, string[], string | undefined, string | undefined]>} ObjectSerializerContext */
/** @typedef {GenericObjectDeserializerContext<[string, string[], string | undefined, string | undefined]>} ObjectDeserializerContext */
/**
 * A dependency that adds an init fragment to the module
 */
class ModuleInitFragmentDependency extends NullDependency {
	/**
	 * Creates an instance of ModuleInitFragmentDependency.
	 * @param {string} initCode the initialization code
	 * @param {string[]} runtimeRequirements runtime requirements
	 * @param {string=} key unique key to avoid emitting the same initialization code twice
	 * @param {string=} buildTimeInitCode initialization code for build-time execution and classic workers, when `initCode` reads the native `import.meta`
	 */
	constructor(initCode, runtimeRequirements, key, buildTimeInitCode) {
		super();
		/** @type {string} */
		this.initCode = initCode;
		/** @type {string[]} */
		this.runtimeRequirements = runtimeRequirements;
		/** @type {string | undefined} */
		this.key = key;
		/** @type {string | undefined} */
		this.buildTimeInitCode = buildTimeInitCode;
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash to be updated
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		const { runtimeTemplate, runtime } = context;
		// A classic worker's runtime gets the other code, so it is generated apart.
		if (
			this.buildTimeInitCode !== undefined &&
			runtimeTemplate !== undefined &&
			runtimeTemplate.isModule() &&
			runtimeTemplate.isClassicWorkerRuntime(runtime)
		) {
			hash.update("classic");
		}
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context
			.write(this.initCode)
			.write(this.runtimeRequirements)
			.write(this.key)
			.write(this.buildTimeInitCode);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.initCode = context.read();
		const c1 = context.rest;
		this.runtimeRequirements = c1.read();
		const c2 = c1.rest;
		this.key = c2.read();
		const c3 = c2.rest;
		this.buildTimeInitCode = c3.read();
		super.deserialize(c3.rest);
	}
}

makeSerializable(ModuleInitFragmentDependency, [
	"webpack/lib/dependencies/core/ModuleInitFragmentDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/ModuleInitFragmentDependency"
]);

ModuleInitFragmentDependency.Template = class ModuleInitFragmentDependencyTemplate extends (
	NullDependency.Template
) {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Dependency} dependency the dependency for which the template should be applied
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {void}
	 */
	apply(
		dependency,
		source,
		{ chunkGraph, initFragments, runtimeRequirements, runtimeTemplate, runtime }
	) {
		const dep = /** @type {ModuleInitFragmentDependency} */ (dependency);
		for (const req of dep.runtimeRequirements) {
			runtimeRequirements.add(req);
		}
		// a classic worker is a script, where the native `import.meta` doesn't parse
		const initCode =
			dep.buildTimeInitCode !== undefined &&
			(chunkGraph.buildTimeExecution ||
				(runtimeTemplate.isModule() &&
					runtimeTemplate.isClassicWorkerRuntime(runtime)))
				? dep.buildTimeInitCode
				: dep.initCode;
		initFragments.push(
			new InitFragment(
				initCode,
				InitFragment.STAGE_CONSTANTS,
				0,
				dep.key,
				undefined
			)
		);
	}
};

module.exports = ModuleInitFragmentDependency;
