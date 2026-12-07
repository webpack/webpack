/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Ivan Kopeykin @vankop
*/

"use strict";

const { isInlinedUsedName } = require("../../optimize/InlineExports");
const {
	getDependencyUsedByExportsCondition
} = require("../../optimize/InnerGraph");
const makeSerializable = require("../../util/makeSerializable");
const { ImportPhase } = require("../core/ImportPhase");
const { ExportPresenceModes } = require("./ESMImportDependency");
const ESMImportSpecifierDependency = require("./ESMImportSpecifierDependency");

/** @import { ReplaceSource } from "webpack-sources" */
/** @import Dependency, { GetConditionFn, DependencyKinds } from "../../graph/Dependency.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import { JavascriptModuleBuildMeta } from "../../javascript/JavascriptModule.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import ModuleGraphConnection from "../../graph/ModuleGraphConnection.js" */
/** @import { ImportAttributes, Range } from "../../javascript/JavascriptParser.js" */
/** @typedef {GenericObjectDeserializerContext<string[]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<string[]>} ObjectSerializerContext */
/** @import { Ids } from "./ESMImportDependency.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../../serialization/ObjectMiddleware.js" */

/**
 * Dependency for static evaluating import specifier. e.g.
 * @example
 * import a from "a";
 * "x" in a;
 * a.x !== undefined; // if x value statically analyzable
 */
class ESMEvaluatedImportSpecifierDependency extends ESMImportSpecifierDependency {
	/**
	 * Creates an instance of ESMEvaluatedImportSpecifierDependency.
	 * @param {string} request the request string
	 * @param {number} sourceOrder source order
	 * @param {Ids} ids ids
	 * @param {string} name name
	 * @param {Range} range location in source code
	 * @param {ImportAttributes | undefined} attributes import assertions
	 * @param {string} operator operator
	 */
	constructor(request, sourceOrder, ids, name, range, attributes, operator) {
		super(
			request,
			sourceOrder,
			ids,
			name,
			range,
			ExportPresenceModes.NONE,
			ImportPhase.Evaluation,
			attributes,
			[]
		);
		/** @type {string} */
		this.operator = operator;
	}

	get type() {
		return `evaluated X ${this.operator} harmony import specifier`;
	}

	/**
	 * Returns function to determine if the connection is active.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {null | false | GetConditionFn} function to determine if the connection is active
	 */
	getCondition(moduleGraph) {
		// Existence check is independent of inlining; skip the base class's
		// inline-sensitivity, which would wrongly deactivate the connection.
		return getDependencyUsedByExportsCondition(this, moduleGraph);
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		super.serialize(context);
		const { write } = context;
		write(this.operator);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		super.deserialize(context);
		const { read } = context;
		this.operator = read();
	}
}

makeSerializable(ESMEvaluatedImportSpecifierDependency, [
	"webpack/lib/dependencies/esm/ESMEvaluatedImportSpecifierDependency",
	// TODO in the next major release: remove, it restores the packs written
	// under the name the file had before the ESM rename
	"webpack/lib/dependencies/HarmonyEvaluatedImportSpecifierDependency"
]);

ESMEvaluatedImportSpecifierDependency.Template = class ESMEvaluatedImportSpecifierDependencyTemplate extends (
	ESMImportSpecifierDependency.Template
) {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Dependency} dependency the dependency for which the template should be applied
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {void}
	 */
	apply(dependency, source, templateContext) {
		const dep =
			/** @type {ESMEvaluatedImportSpecifierDependency} */
			(dependency);
		const { module, moduleGraph, runtime } = templateContext;
		const connection = moduleGraph.getConnection(dep);
		// Skip rendering depending when dependency is conditional
		if (connection && !connection.isTargetActive(runtime)) return;

		const exportsInfo = moduleGraph.getExportsInfo(
			/** @type {ModuleGraphConnection} */ (connection).module
		);
		const ids = dep.getIds(moduleGraph);

		/** @type {boolean | undefined | null} */
		let value;

		const exportsType =
			/** @type {ModuleGraphConnection} */
			(connection).module.getExportsType(
				moduleGraph,
				/** @type {JavascriptModuleBuildMeta} */
				(module.buildMeta).strictHarmonyModule
			);
		switch (exportsType) {
			case "default-with-named": {
				if (ids[0] === "default") {
					value =
						ids.length === 1 || exportsInfo.isExportProvided(ids.slice(1));
				} else {
					value = exportsInfo.isExportProvided(ids);
				}
				break;
			}
			case "namespace": {
				// Empty ids are an `export * as ns` hop skipped as side-effect free,
				// leaving the target's own namespace, which always exists.
				if (ids.length === 0) {
					value = true;
				} else {
					value =
						ids[0] === "__esModule"
							? ids.length === 1 || undefined
							: exportsInfo.isExportProvided(ids);
				}
				break;
			}
			case "dynamic": {
				if (ids[0] !== "default") {
					value = exportsInfo.isExportProvided(ids);
				}
				break;
			}
			// default-only could lead to runtime error, when default value is primitive
		}

		if (typeof value === "boolean") {
			source.replace(dep.range[0], dep.range[1] - 1, ` ${value}`);
		} else {
			const usedName = exportsInfo.getUsedName(ids, runtime);
			/** @type {string} */
			let property;

			if (isInlinedUsedName(usedName)) {
				if (usedName.suffix.length === 0) {
					// Inlined exports only work with ESM export dependency
					// which only existed in modules with `namespace` exportsType.
					throw new Error(
						"Evaluated import specifier dependency has inlined export name: This should not happen"
					);
				}
				property = usedName.suffix[usedName.suffix.length - 1];
			} else {
				property = usedName ? usedName[usedName.length - 1] : "";
			}

			const code = this._getCodeForIds(
				dep,
				source,
				templateContext,
				ids.slice(0, -1),
				connection
			);
			source.replace(
				dep.range[0],
				dep.range[1] - 1,
				`${JSON.stringify(property)} in ${code}`
			);
		}
	}
};

/** @type {Set<keyof DependencyKinds>} */
ESMEvaluatedImportSpecifierDependency.KINDS = new Set([
	...ESMImportSpecifierDependency.KINDS,
	"esm-evaluated-import-specifier"
]);

module.exports = ESMEvaluatedImportSpecifierDependency;
