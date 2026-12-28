/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const Dependency = require("../../graph/Dependency");
const {
	getDependencyUsedByExportsCondition
} = require("../../optimize/InnerGraph");
const RuntimeGlobals = require("../../runtime/RuntimeGlobals");
const makeSerializable = require("../../util/makeSerializable");
const ModuleDependency = require("../core/ModuleDependency");
const ESMImportGuard = require("../esm/ESMImportGuard");
const { shouldReferenceCallReceiver } = require("../helpers/referencedExports");
const {
	ESM_MODULE_EXPORTS_NAME,
	getRequireEsmModuleExportsAccess,
	isRequireEsmModuleExportsModule
} = require("./CommonJsDependencyHelpers");

/** @import { ReplaceSource } from "webpack-sources" */
/** @import ConcatenationScope from "../../optimize/ConcatenationScope.js" */
/**
 * @import {
 * 	GetConditionFn,
 * 	ReferencedSpecifiers,
 * 	ReferencedExports,
 * 	DependencyKinds
 * } from "../../graph/Dependency.js"
 */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import Module from "../../module/Module.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import ModuleGraphConnection from "../../graph/ModuleGraphConnection.js" */
/** @import { Range } from "../../javascript/JavascriptParser.js" */
/** @import { UsedByExports } from "../../optimize/InnerGraph.js" */
/** @import { RuntimeSpec } from "../../util/runtime.js" */
/** @import { DependencyGuard } from "../esm/ESMImportGuard.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../../serialization/ObjectMiddleware.js" */
/** @typedef {GenericObjectDeserializerContext<[ReferencedSpecifiers | null, Range | undefined, DependencyGuard[] | undefined, boolean, boolean, UsedByExports | undefined, boolean | undefined, string[][] | undefined]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[ReferencedSpecifiers | null, Range | undefined, DependencyGuard[] | undefined, boolean, boolean, UsedByExports | undefined, boolean | undefined, string[][] | undefined]>} ObjectSerializerContext */

class CommonJsRequireDependency extends ModuleDependency {
	/**
	 * Creates an instance of CommonJsRequireDependency.
	 * @param {string} request request
	 * @param {Range=} range location in source code of the string-literal argument (gets replaced by the module id)
	 * @param {string=} context request context
	 * @param {ReferencedSpecifiers | null=} referencedExports list of referenced exports
	 * @param {Range=} valueRange location in source code of the whole `require(...)` call (for `require(esm)` interop)
	 */
	constructor(
		request,
		range,
		context,
		referencedExports = null,
		valueRange = undefined
	) {
		super(request);
		this.range = range;
		/** @type {string | undefined} */
		this._context = context;
		/** @type {ReferencedSpecifiers | null} */
		this.referencedExports = referencedExports;
		this.valueRange = valueRange;
		/** @type {DependencyGuard[] | undefined} */
		this.branchGuards = undefined;
		/** @type {UsedByExports | undefined} */
		this.usedByExports = undefined;
		/** @type {boolean} */
		this._canConcatenate = false;
		// `new require(...)`; see the template for the return-value rule
		/** @type {boolean} */
		this.callNew = false;
		// whether the position the call sits at cannot be joined to what precedes
		// it by ASI; only meaningful once the call renders as a module reference
		/** @type {boolean | undefined} */
		this.asiSafe = undefined;
		// the member paths of `referencedExports` that a write targets
		/** @type {string[][] | undefined} */
		this.writtenExports = undefined;
	}

	get type() {
		return "cjs require";
	}

	get category() {
		return "commonjs";
	}

	/**
	 * Whether this require only evaluates the module (no exports read).
	 * @returns {boolean} true when referencedExports is an empty list
	 */
	isEvaluationOnly() {
		return (
			Array.isArray(this.referencedExports) &&
			this.referencedExports.length === 0
		);
	}

	/**
	 * Returns function to determine if the connection is active.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {null | false | GetConditionFn} function to determine if the connection is active
	 */
	getCondition(moduleGraph) {
		const usedByExportsCondition =
			this.usedByExports !== undefined
				? getDependencyUsedByExportsCondition(this, moduleGraph)
				: null;
		if (usedByExportsCondition === false) return false;
		const guards = this.branchGuards;
		const evaluationOnly = this.isEvaluationOnly();
		if (
			usedByExportsCondition === null &&
			guards === undefined &&
			!evaluationOnly
		) {
			return null;
		}
		return (connection, runtime) => {
			if (
				usedByExportsCondition !== null &&
				usedByExportsCondition(connection, runtime) === false
			) {
				return false;
			}
			if (
				guards !== undefined &&
				ESMImportGuard.isDeadByGuards(guards, moduleGraph, runtime)
			) {
				return false;
			}
			if (evaluationOnly) {
				const refModule = connection.resolvedModule;
				if (!refModule) return true;
				return refModule.getSideEffectsConnectionState(moduleGraph);
			}
			return true;
		};
	}

	/**
	 * Returns list of exports referenced by this dependency
	 * @param {ModuleGraph} moduleGraph module graph
	 * @param {RuntimeSpec} runtime the runtime for which the module is analysed
	 * @returns {ReferencedExports} referenced exports
	 */
	getReferencedExports(moduleGraph, runtime) {
		const importedModule = moduleGraph.getModule(this);
		if (this.isEvaluationOnly()) {
			// Active `require(esm)` with side effects still unwraps `module.exports`.
			if (
				importedModule &&
				isRequireEsmModuleExportsModule(importedModule, moduleGraph)
			) {
				return [{ name: [ESM_MODULE_EXPORTS_NAME], canInline: false }];
			}
			return Dependency.NO_EXPORTS_REFERENCED;
		}
		if (
			importedModule &&
			isRequireEsmModuleExportsModule(importedModule, moduleGraph)
		) {
			// `require(esm)` will unwrap the "module.exports" named export; only
			// that export is observable through this `require()` call.
			return [{ name: [ESM_MODULE_EXPORTS_NAME], canInline: false }];
		}
		if (!this.referencedExports) return Dependency.EXPORTS_OBJECT_REFERENCED;
		/** @type {ReferencedExports} */
		const referencedExports = this.referencedExports.map((specifier) => {
			let name = Array.isArray(specifier) ? specifier : specifier.names;
			let receiver = false;
			if (
				!Array.isArray(specifier) &&
				(specifier.namespaceObjectAsContext ||
					!importedModule ||
					shouldReferenceCallReceiver(
						name,
						importedModule.getExportsType(moduleGraph, false),
						moduleGraph,
						importedModule
					))
			) {
				name = name.slice(0, -1);
				receiver = true;
			}
			// a receiver hands the object to a method of its own module as `this`
			return receiver
				? { name, canMangle: false, canInline: false, written: false }
				: { name, canMangle: false, canInline: false };
		});
		if (this.writtenExports !== undefined) {
			for (const name of this.writtenExports) {
				referencedExports.push({
					name,
					canMangle: false,
					canInline: false,
					written: true
				});
			}
		}
		return referencedExports;
	}

	/**
	 * Returns true if this dependency can be concatenated
	 * @param {boolean} concatenateCommonJsModules whether optimization.concatenateModules.commonjs is enabled
	 * @param {Module | null=} module the module this dependency resolved to
	 * @returns {boolean} true if this dependency can be concatenated
	 */
	canConcatenate(concatenateCommonJsModules, module) {
		return concatenateCommonJsModules && this._canConcatenate;
	}

	/**
	 * @param {ModuleGraphConnection} connection the active connection of this dependency
	 * @param {ConcatenationScope} concatenationScope the concatenation scope
	 * @returns {boolean} true when the call becomes a module reference
	 */
	rendersAsConcatenatedReference(connection, concatenationScope) {
		return (
			this._canConcatenate &&
			this.valueRange !== undefined &&
			concatenationScope.isModuleInScope(connection.module)
		);
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context
			.write(this.referencedExports)
			.write(this.valueRange)
			.write(this.branchGuards)
			.write(this._canConcatenate)
			.write(this.callNew)
			.write(this.usedByExports)
			.write(this.asiSafe)
			.write(this.writtenExports);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.referencedExports = context.read();
		const c1 = context.rest;
		this.valueRange = c1.read();
		const c2 = c1.rest;
		this.branchGuards = c2.read();
		const c3 = c2.rest;
		this._canConcatenate = c3.read();
		const c4 = c3.rest;
		this.callNew = c4.read();
		const c5 = c4.rest;
		this.usedByExports = c5.read();
		const c6 = c5.rest;
		this.asiSafe = c6.read();
		const c7 = c6.rest;
		this.writtenExports = c7.read();
		super.deserialize(c7.rest);
	}
}

CommonJsRequireDependency.Template = class CommonJsRequireDependencyTemplate extends (
	ModuleDependency.Template
) {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Dependency} dependency the dependency for which the template should be applied
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {void}
	 */
	apply(dependency, source, templateContext) {
		const {
			runtimeTemplate,
			moduleGraph,
			chunkGraph,
			runtime,
			concatenationScope
		} = templateContext;
		const dep = /** @type {CommonJsRequireDependency} */ (dependency);
		if (!dep.range) return;
		const connection = moduleGraph.getConnection(dep);
		if (connection && !connection.isTargetActive(runtime)) {
			const guards = dep.branchGuards;
			// A call whose value is read, as in `require(...).x` or `new require(...)`,
			// keeps its shape and the header; only an evaluation-only call goes whole.
			if (
				!dep.isEvaluationOnly() ||
				(guards !== undefined &&
					ESMImportGuard.isDeadByGuards(guards, moduleGraph, runtime))
			) {
				// Dead branch: module is excluded and has no id; code is never executed.
				source.replace(
					dep.range[0],
					dep.range[1] - 1,
					"null /* dead branch */"
				);
				return;
			}
			// Unused side-effect-free require: drop the whole call expression.
			if (!dep.valueRange) return;
			source.replace(dep.valueRange[0], dep.valueRange[1] - 1, "0");
			return;
		}
		if (
			connection &&
			concatenationScope !== undefined &&
			dep.rendersAsConcatenatedReference(connection, concatenationScope)
		) {
			const valueRange = /** @type {Range} */ (dep.valueRange);
			let content = concatenationScope.createModuleReference(
				connection.module,
				{
					// `require(esm)` unwraps the "module.exports" export
					ids: isRequireEsmModuleExportsModule(connection.module, moduleGraph)
						? [ESM_MODULE_EXPORTS_NAME]
						: undefined,
					// `new` wraps the reference in a call, so only a plain
					// replacement inherits the original call's position
					asiSafe: dep.callNew ? true : dep.asiSafe,
					moduleExportsAccess: true,
					requireCall: true
				}
			);
			// replacing the call drops the `new`, so apply the `new` return-value rule
			// here: object or function passes through, anything else gets a fresh instance
			if (dep.callNew) {
				templateContext.runtimeRequirements.add(
					RuntimeGlobals.constructRequire
				);
				content = `${RuntimeGlobals.constructRequire}(${content})`;
			}
			source.replace(valueRange[0], valueRange[1] - 1, content);
			return;
		}
		const importedModule = /** @type {Module} */ (moduleGraph.getModule(dep));
		const content = runtimeTemplate.moduleId({
			module: importedModule,
			chunkGraph,
			request: dep.request,
			weak: dep.weak
		});
		source.replace(dep.range[0], dep.range[1] - 1, content);

		if (dep.valueRange && importedModule) {
			const access = getRequireEsmModuleExportsAccess(
				importedModule,
				moduleGraph,
				runtime
			);
			if (access !== null) {
				source.insert(dep.valueRange[1], access);
			}
		}
	}
};

makeSerializable(CommonJsRequireDependency, [
	"webpack/lib/dependencies/commonjs/CommonJsRequireDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/CommonJsRequireDependency"
]);

/** @type {Set<keyof DependencyKinds>} */
CommonJsRequireDependency.KINDS = new Set([
	...ModuleDependency.KINDS,
	"commonjs-require"
]);

module.exports = CommonJsRequireDependency;
