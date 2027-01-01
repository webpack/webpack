/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Ivan Kopeykin @vankop
*/

"use strict";

const Dependency = require("../../graph/Dependency");
const { isObjectKey } = require("../../graph/interopIds");
const { isInlinedUsedName } = require("../../optimize/InlineExports");
const {
	getDependencyUsedByExportsCondition
} = require("../../optimize/InnerGraph");
const makeSerializable = require("../../util/makeSerializable");
const { ImportPhase } = require("../core/ImportPhase");
const { ExportPresenceModes } = require("./ESMImportDependency");
const ESMImportSpecifierDependency = require("./ESMImportSpecifierDependency");

/** @import { ReplaceSource } from "webpack-sources" */
/** @import { GetConditionFn, DependencyKinds, ReferencedExports, UpdateHashContext } from "../../graph/Dependency.js" */
/** @import { ExportsType } from "../../module/Module.js" */
/** @import { RuntimeSpec } from "../../util/runtime.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import { JavascriptModuleBuildMeta } from "../../javascript/JavascriptModule.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import ModuleGraphConnection from "../../graph/ModuleGraphConnection.js" */
/** @import { ImportAttributes, Range } from "../../javascript/JavascriptParser.js" */
/** @import Hash from "../../util/Hash.js" */
/** @typedef {GenericObjectDeserializerContext<string[]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<string[]>} ObjectSerializerContext */
/** @import { Ids } from "./ESMImportDependency.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../../serialization/ObjectMiddleware.js" */

/**
 * Whether `"x" in` reads a key of a default import that is the module's own
 * `module.exports`, which inherits `Object.prototype` and changes at runtime.
 * @param {ExportsType} exportsType the imported module's exports type
 * @param {string[]} ids the ids, the key last
 * @returns {boolean} true where the key is read off the exports object itself
 */
const readsExportsObject = (exportsType, ids) =>
	ids.length > 1 &&
	ids[0] === "default" &&
	(exportsType === "default-with-named" || exportsType === "default-only");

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
	 * Returns the referenced exports: all of them where the key is read off
	 * `module.exports`, whose keys are then neither renamed nor dropped.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @param {RuntimeSpec} runtime the runtime for which the module is analysed
	 * @returns {ReferencedExports} referenced exports
	 */
	getReferencedExports(moduleGraph, runtime) {
		const importedModule = moduleGraph.getModule(this);
		const selfModule = moduleGraph.getParentModule(this);
		if (importedModule && selfModule) {
			const exportsType = importedModule.getExportsType(
				moduleGraph,
				/** @type {JavascriptModuleBuildMeta} */ (selfModule.buildMeta)
					.strictHarmonyModule
			);
			if (readsExportsObject(exportsType, this.getIds(moduleGraph))) {
				return Dependency.EXPORTS_OBJECT_REFERENCED;
			}
		}
		return super.getReferencedExports(moduleGraph, runtime);
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash to be updated
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		super.updateHash(hash, context);
		const { moduleGraph } = context.chunkGraph;
		const connection = moduleGraph.getConnection(this);
		if (connection && isObjectKey(moduleGraph, connection, this.ids)) {
			hash.update("object-key");
		}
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

		// Empty ids are an `export * as ns` hop skipped as side-effect free,
		// leaving the target's own namespace, which always exists.
		if (ids.length === 0) {
			source.replace(dep.range[0], dep.range[1] - 1, " true");
			return;
		}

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
					if (ids.length === 1) value = true;
				} else {
					value = exportsInfo.isExportProvided(ids);
				}
				break;
			}
			case "namespace": {
				value =
					ids[0] === "__esModule"
						? ids.length === 1 || undefined
						: exportsInfo.isExportProvided(ids);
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

		const isObject = isObjectKey(
			moduleGraph,
			/** @type {ModuleGraphConnection} */ (connection),
			dep.ids
		);
		if (value === false && isObject) value = undefined;

		if (typeof value === "boolean") {
			source.replace(dep.range[0], dep.range[1] - 1, ` ${value}`);
		} else {
			const usedName = readsExportsObject(exportsType, ids)
				? ids
				: exportsInfo.getUsedName(ids, runtime);
			// `"x" in value` on an inlined export: the inlined value takes the
			// prefix, and its suffix ends with the property name, kept as written.
			const name = isInlinedUsedName(usedName)
				? usedName.suffix[usedName.suffix.length - 1]
				: usedName && usedName[usedName.length - 1];

			const code = this._getCodeForIds(
				dep,
				source,
				templateContext,
				// without `default` it would be the namespace made for the object
				isObject && ids.length === 1 && exportsType === "default-with-named"
					? ["default"]
					: ids.slice(0, -1),
				connection,
				// the right operand of `in` never starts a statement
				true,
				undefined,
				// The key is the used name, so it's looked up on the exports object: a
				// decoupled one lists names only the runtime can tell are there.
				false
			);
			source.replace(
				dep.range[0],
				dep.range[1] - 1,
				`${name ? JSON.stringify(name) : '""'} in ${code}`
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
