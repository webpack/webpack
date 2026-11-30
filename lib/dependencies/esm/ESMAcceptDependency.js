/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const AwaitDependenciesInitFragment = require("../../async-modules/AwaitDependenciesInitFragment");
const isDependencyKind = require("../../graph/isDependencyKind");
const InitFragment = require("../../template/InitFragment");
const Template = require("../../template/Template");
const makeSerializable = require("../../util/makeSerializable");
const { ImportPhaseUtils } = require("../core/ImportPhase");
const NullDependency = require("../core/NullDependency");
const ESMImportDependency = require("./ESMImportDependency");

/** @import { ReplaceSource } from "webpack-sources" */
/** @import Dependency from "../../graph/Dependency.js" */
/** @import Module from "../../module/Module.js" */
/** @import { JavascriptModuleBuildMeta } from "../../javascript/JavascriptModule.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import { Range } from "../../javascript/JavascriptParser.js" */
/** @import ESMAcceptImportDependency from "./ESMAcceptImportDependency.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../../serialization/ObjectMiddleware.js" */
/** @typedef {GenericObjectDeserializerContext<[Range, ESMAcceptImportDependency[], boolean, boolean]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[Range, ESMAcceptImportDependency[], boolean, boolean]>} ObjectSerializerContext */

class ESMAcceptDependency extends NullDependency {
	/**
	 * Creates an instance of ESMAcceptDependency.
	 * @param {Range} range expression range
	 * @param {ESMAcceptImportDependency[]} dependencies import dependencies
	 * @param {boolean} hasCallback true, if the range wraps an existing callback
	 * @param {boolean=} callbackSuspends true, if the callback expression awaits or yields
	 */
	constructor(range, dependencies, hasCallback, callbackSuspends = false) {
		super();
		this.range = range;
		/** @type {ESMAcceptImportDependency[]} */
		this.dependencies = dependencies;
		/** @type {boolean} */
		this.hasCallback = hasCallback;
		/** @type {boolean} */
		this.callbackSuspends = callbackSuspends;
	}

	get type() {
		return "accepted harmony modules";
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context
			.write(this.range)
			.write(this.dependencies)
			.write(this.hasCallback)
			.write(this.callbackSuspends);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.range = context.read();
		const c1 = context.rest;
		this.dependencies = c1.read();
		const c2 = c1.rest;
		this.hasCallback = c2.read();
		const c3 = c2.rest;
		this.callbackSuspends = c3.read();
		super.deserialize(c3.rest);
	}
}

makeSerializable(ESMAcceptDependency, [
	"webpack/lib/dependencies/esm/ESMAcceptDependency",
	// TODO in the next major release: remove, it restores the packs written
	// under the name the file had before the ESM rename
	"webpack/lib/dependencies/HarmonyAcceptDependency"
]);

ESMAcceptDependency.Template = class ESMAcceptDependencyTemplate extends (
	NullDependency.Template
) {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Dependency} dependency the dependency for which the template should be applied
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {void}
	 */
	apply(dependency, source, templateContext) {
		const dep = /** @type {ESMAcceptDependency} */ (dependency);
		const {
			module,
			runtime,
			runtimeRequirements,
			runtimeTemplate,
			moduleGraph,
			chunkGraph
		} = templateContext;

		/**
		 * Checks whether this harmony accept dependency is related harmony import dependency.
		 * @param {Dependency} a the first dependency
		 * @param {Dependency} b the second dependency
		 * @returns {boolean} true if the dependencies are related
		 */
		const isRelatedHarmonyImportDependency = (a, b) => {
			if (a === b || !isDependencyKind(b, "esm-import")) return false;
			// Compare modules by reference: an unresolved import (ignored/failed, or a
			// deferred lazy-barrel re-export) has no module, and a module not in any
			// chunk has a null id - so comparing ids would crash or miss real matches.
			const moduleA = moduleGraph.getModule(a);
			return moduleA !== null && moduleA === moduleGraph.getModule(b);
		};

		/**
		 * ESMAcceptImportDependency lacks a lot of information, such as the defer property.
		 * One ESMAcceptImportDependency may need to generate multiple ImportStatements.
		 * Therefore, we find its original ESMImportDependency for code generation.
		 * @param {ESMAcceptImportDependency} dependency the dependency to get harmony import dependencies for
		 * @returns {ESMImportDependency[]} array of related harmony import dependencies
		 */
		const getHarmonyImportDependencies = (dependency) => {
			/** @type {ESMImportDependency[]} */
			const result = [];
			/** @type {ESMImportDependency | null} */
			let deferDependency = null;
			/** @type {ESMImportDependency | null} */
			let noDeferredDependency = null;

			for (const d of module.dependencies) {
				if (deferDependency && noDeferredDependency) break;
				if (isRelatedHarmonyImportDependency(dependency, d)) {
					if (
						ImportPhaseUtils.isDefer(
							/** @type {ESMImportDependency} */ (d).phase
						)
					) {
						deferDependency = /** @type {ESMImportDependency} */ (d);
					} else {
						noDeferredDependency = /** @type {ESMImportDependency} */ (d);
					}
				}
			}
			if (deferDependency) result.push(deferDependency);
			if (noDeferredDependency) result.push(noDeferredDependency);
			if (result.length === 0) {
				// fallback to the original dependency
				result.push(dependency);
			}
			return result;
		};

		/**
		 * Clears the fake namespace object a whole-namespace read of a default-only
		 * or default-with-named module caches, so it wraps the updated exports.
		 * @param {ESMImportDependency} dependency the re-imported dependency
		 * @param {Module} referencedModule the module it imports
		 * @returns {string} the statement clearing the cache, or an empty string
		 */
		const resetNamespaceCache = (dependency, referencedModule) => {
			if (ImportPhaseUtils.isDefer(dependency.phase)) return "";
			const exportsType = referencedModule.getExportsType(
				moduleGraph,
				/** @type {JavascriptModuleBuildMeta} */ (module.buildMeta)
					.strictHarmonyModule
			);
			if (
				exportsType !== "default-only" &&
				exportsType !== "default-with-named"
			) {
				return "";
			}
			const cache = `${dependency.getImportVar(moduleGraph)}_namespace_cache`;
			templateContext.initFragments.push(
				new InitFragment(
					`${runtimeTemplate.renderLet()} ${cache};\n`,
					InitFragment.STAGE_CONSTANTS,
					-1,
					cache
				)
			);
			// The cache is read by truthiness, so any falsy value rebuilds it.
			return `${cache} = 0;\n`;
		};

		/** @type {ESMImportDependency[]} */
		const syncDeps = [];

		/** @type {ESMAcceptImportDependency[]} */
		const asyncDeps = [];

		for (const dependency of dep.dependencies) {
			const connection = moduleGraph.getConnection(dependency);

			if (connection && moduleGraph.isAsync(connection.module)) {
				asyncDeps.push(dependency);
			} else {
				syncDeps.push(...getHarmonyImportDependencies(dependency));
			}
		}

		let content = syncDeps
			.map((dependency) => {
				const referencedModule = moduleGraph.getModule(dependency);
				return {
					dependency,
					referencedModule,
					runtimeCondition: referencedModule
						? ESMImportDependency.Template.getImportEmittedRuntime(
								module,
								referencedModule
							)
						: false
				};
			})
			.filter(({ runtimeCondition }) => runtimeCondition !== false)
			.map(({ dependency, referencedModule, runtimeCondition }) => {
				const condition = runtimeTemplate.runtimeConditionExpression({
					chunkGraph,
					runtime,
					runtimeCondition,
					runtimeRequirements
				});
				const s = dependency.getImportStatement(true, templateContext);
				const code =
					s[0] +
					s[1] +
					resetNamespaceCache(
						dependency,
						/** @type {Module} */ (referencedModule)
					);
				if (condition !== "true") {
					return `if (${condition}) {\n${Template.indent(code)}\n}\n`;
				}
				return code;
			})
			.join("");

		const promises = new Map(
			asyncDeps.map((dependency) => [
				dependency.getImportVar(moduleGraph),
				dependency.getModuleExports(templateContext)
			])
		);

		let optAsync = "";
		if (promises.size !== 0) {
			optAsync = "async ";
			content += new AwaitDependenciesInitFragment(promises).getContent({
				...templateContext,
				type: "javascript"
			});
		}

		if (dep.callbackSuspends) {
			// an `await` or `yield` is only valid where it is written, so the
			// callback expression is evaluated there and passed into the wrapper.
			if (runtimeTemplate.supportsArrowFunction()) {
				source.insert(
					dep.range[0],
					`(__WEBPACK_ACCEPT_CALLBACK__ => ${optAsync}__WEBPACK_OUTDATED_DEPENDENCIES__ => { ${content} return __WEBPACK_ACCEPT_CALLBACK__(__WEBPACK_OUTDATED_DEPENDENCIES__); })((`
				);
			} else {
				source.insert(
					dep.range[0],
					`(function(__WEBPACK_ACCEPT_CALLBACK__) { return ${optAsync}function(__WEBPACK_OUTDATED_DEPENDENCIES__) { ${content} return __WEBPACK_ACCEPT_CALLBACK__(__WEBPACK_OUTDATED_DEPENDENCIES__); }.bind(this); }).call(this, (`
				);
			}
			source.insert(dep.range[1], "))");
			return;
		}

		if (dep.hasCallback) {
			if (runtimeTemplate.supportsArrowFunction()) {
				source.insert(
					dep.range[0],
					`${optAsync}__WEBPACK_OUTDATED_DEPENDENCIES__ => { ${content} return (`
				);
				source.insert(dep.range[1], ")(__WEBPACK_OUTDATED_DEPENDENCIES__); }");
			} else {
				source.insert(
					dep.range[0],
					`${optAsync}function(__WEBPACK_OUTDATED_DEPENDENCIES__) { ${content} return (`
				);
				source.insert(
					dep.range[1],
					")(__WEBPACK_OUTDATED_DEPENDENCIES__); }.bind(this)"
				);
			}
			return;
		}

		const arrow = runtimeTemplate.supportsArrowFunction();
		source.insert(
			dep.range[1] - 0.5,
			`, ${arrow ? `${optAsync}() =>` : `${optAsync}function()`} { ${content} }`
		);
	}
};

module.exports = ESMAcceptDependency;
