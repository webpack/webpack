/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const NullDependency = require("../dependencies/core/NullDependency");
const { UsageState } = require("../graph/ExportsInfo");
const makeSerializable = require("../util/makeSerializable");
const { filterRuntime, runtimeToString } = require("../util/runtime");

/** @import { ReplaceSource } from "webpack-sources" */
/** @import Dependency, { UpdateHashContext } from "../graph/Dependency.js" */
/** @import { DependencyTemplateContext } from "../template/DependencyTemplate.js" */
/** @import Module from "../module/Module.js" */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import { ConnectionState } from "../graph/ModuleGraphConnection.js" */
/** @import { Range } from "../javascript/JavascriptParser.js" */
/** @typedef {GenericObjectDeserializerContext<[Range, string, boolean, Set<string> | false]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[Range, string, boolean, Set<string> | false]>} ObjectSerializerContext */
/** @import Hash from "../util/Hash.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../serialization/ObjectMiddleware.js" */

class PureExpressionDependency extends NullDependency {
	/**
	 * Creates an instance of PureExpressionDependency.
	 * @param {Range} range the source range
	 * @param {string=} suffix text put after the wrapped expression
	 * @param {boolean=} isClassHeritage whether the expression is a class's `extends` clause
	 */
	constructor(range, suffix = "", isClassHeritage = false) {
		super();
		this.range = range;
		this.suffix = suffix;
		this.isClassHeritage = isClassHeritage;
		/** @type {Set<string> | false} */
		this.usedByExports = false;
	}

	/**
	 * Get runtime condition.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @param {RuntimeSpec} runtime current runtimes
	 * @returns {boolean | RuntimeSpec} runtime condition
	 */
	_getRuntimeCondition(moduleGraph, runtime) {
		const usedByExports = this.usedByExports;
		if (usedByExports !== false) {
			const selfModule =
				/** @type {Module} */
				(moduleGraph.getParentModule(this));
			const exportsInfo = moduleGraph.getExportsInfo(selfModule);
			const runtimeCondition = filterRuntime(runtime, (runtime) => {
				for (const exportName of usedByExports) {
					if (exportsInfo.getUsed(exportName, runtime) !== UsageState.Unused) {
						return true;
					}
				}
				return false;
			});
			return runtimeCondition;
		}
		return false;
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash to be updated
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		const runtimeCondition = this._getRuntimeCondition(
			context.chunkGraph.moduleGraph,
			context.runtime
		);
		if (runtimeCondition === true) {
			return;
		} else if (runtimeCondition === false) {
			hash.update("null");
		} else {
			hash.update(
				`${runtimeToString(runtimeCondition)}|${runtimeToString(
					context.runtime
				)}`
			);
		}
		hash.update(String(this.range));
	}

	/**
	 * Gets module evaluation side effects state.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {ConnectionState} how this dependency connects the module to referencing modules
	 */
	getModuleEvaluationSideEffectsState(moduleGraph) {
		return false;
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context
			.write(this.range)
			.write(this.suffix)
			.write(this.isClassHeritage)
			.write(this.usedByExports);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.range = context.read();
		const c1 = context.rest;
		this.suffix = c1.read();
		const c2 = c1.rest;
		this.isClassHeritage = c2.read();
		const c3 = c2.rest;
		this.usedByExports = c3.read();
		super.deserialize(c3.rest);
	}
}

makeSerializable(PureExpressionDependency, [
	"webpack/lib/optimize/PureExpressionDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/PureExpressionDependency"
]);

PureExpressionDependency.Template = class PureExpressionDependencyTemplate extends (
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
		{ chunkGraph, moduleGraph, runtime, runtimeTemplate, runtimeRequirements }
	) {
		const dep = /** @type {PureExpressionDependency} */ (dependency);
		const runtimeCondition = dep._getRuntimeCondition(moduleGraph, runtime);
		if (runtimeCondition === true) {
			// Do nothing
		} else if (runtimeCondition === false) {
			// An unused superclass is replaced with `class {}`, not `null`: tools that
			// lower classes to ES5 (e.g. Closure Compiler) read its `prototype`.
			source.insert(
				dep.range[0],
				"(/* unused pure expression or super */ null && ("
			);
			source.insert(
				dep.range[1],
				`)${dep.isClassHeritage ? " || class {}" : ""})${dep.suffix}`
			);
		} else {
			const condition = runtimeTemplate.runtimeConditionExpression({
				chunkGraph,
				runtime,
				runtimeCondition,
				runtimeRequirements
			});
			source.insert(
				dep.range[0],
				`(/* runtime-dependent pure expression or super */ ${condition} ? (`
			);
			source.insert(
				dep.range[1],
				`) : ${dep.isClassHeritage ? "class {}" : "null"})${dep.suffix}`
			);
		}
	}
};

module.exports = PureExpressionDependency;
