/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const Dependency = require("../../graph/Dependency");
const makeSerializable = require("../../util/makeSerializable");
const memoize = require("../../util/memoize");
const { ImportPhaseUtils } = require("../core/ImportPhase");
const ModuleDependency = require("../core/ModuleDependency");
const ESMImportGuard = require("../esm/ESMImportGuard");
const { getReferencedExports } = require("../helpers/referencedExports");
const importOptionsCheck = require("./importOptionsCheck");

const getUnsupportedFeatureWarning = memoize(() =>
	require("../../errors/UnsupportedFeatureWarning")
);

/** @import { ReplaceSource } from "webpack-sources" */
/** @import AsyncDependenciesBlock from "../../graph/AsyncDependenciesBlock.js" */
/**
 * @import {
 * 	GetConditionFn,
 * 	ReferencedSpecifiers,
 * 	ReferencedExports,
 * 	DependencyKinds,
 * 	DependencyLocation
 * } from "../../graph/Dependency.js"
 */
/** @import WebpackError from "../../errors/WebpackError.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import RuntimeTemplate from "../../template/RuntimeTemplate.js" */
/** @import Module from "../../module/Module.js" */
/** @import { JavascriptModuleBuildMeta } from "../../javascript/JavascriptModule.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import { ImportAttributes, Range } from "../../javascript/JavascriptParser.js" */
/**
 * @import {
 * 	ObjectDeserializerContext,
 * 	ObjectSerializerContext
 * } from "../../serialization/ObjectMiddleware.js"
 */
/** @import { RuntimeSpec } from "../../util/runtime.js" */
/** @import { DependencyGuard } from "../esm/ESMImportGuard.js" */
/** @import { ImportPhaseType } from "../core/ImportPhase.js" */
/** @import { ComplexSerializableType } from "../../serialization/types.js" */

class ImportDependency extends ModuleDependency {
	/**
	 * Creates an instance of ImportDependency.
	 * @param {string} request the request
	 * @param {Range} range expression range
	 * @param {ReferencedSpecifiers | null} referencedExports list of referenced exports
	 * @param {ImportPhaseType} phase import phase
	 * @param {ImportAttributes=} attributes import attributes
	 */
	constructor(request, range, referencedExports, phase, attributes) {
		super(request);
		this.range = range;
		/** @type {ReferencedSpecifiers | null} */
		this.referencedExports = referencedExports;
		/** @type {ImportPhaseType} */
		this.phase = phase;
		/** @type {ImportAttributes | undefined} */
		this.attributes = attributes;
		/** @type {DependencyGuard[] | undefined} */
		this.branchGuards = undefined;
		// Range of the `import(specifier, options)` second argument, set only when
		// it is not a statically extractable attributes object and must therefore
		// be evaluated and validated at runtime.
		/** @type {Range | undefined} */
		this.optionsRange = undefined;
		// where options with attributes unknown at build time sit, kept until
		// the branch guards tell whether this import stays in the output
		/** @type {DependencyLocation | undefined} */
		this.unknownAttributesLoc = undefined;
		// where attributes sit that may lack a rule, kept likewise
		/** @type {DependencyLocation | undefined} */
		this.attributesLoc = undefined;
		// keep the evaluated request expression in place before the import when it
		// carries side effects (e.g. a folded conditional inside `+` or `.concat()`)
		/** @type {boolean} */
		this.preserveExpression = false;
	}

	/**
	 * Creates the warning for `import()` options whose attributes can't be
	 * determined at build time.
	 * @param {DependencyLocation} loc the location of the options
	 * @returns {WebpackError} the warning
	 */
	static createUnknownAttributesWarning(loc) {
		return new (getUnsupportedFeatureWarning())(
			'The import attributes of the import() options can\'t be determined at build time, so the module is built without them. Pass the options as an object literal, e.g. import("./file", { with: { type: "text" } }).',
			loc
		);
	}

	get type() {
		return "import()";
	}

	get category() {
		return "esm";
	}

	/**
	 * Returns function to determine if the connection is active.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {null | false | GetConditionFn} function to determine if the connection is active
	 */
	getCondition(moduleGraph) {
		const guards = this.branchGuards;
		if (guards === undefined) return null;
		return (connection, runtime) =>
			!ESMImportGuard.isDeadByGuards(guards, moduleGraph, runtime);
	}

	/**
	 * Returns an identifier to merge equal requests.
	 * @returns {string | null} an identifier to merge equal requests
	 */
	getResourceIdentifier() {
		let str = super.getResourceIdentifier();
		// We specifically use this check to avoid writing the default (`evaluation` or `0`) value and save memory
		if (this.phase) {
			str += `|phase${ImportPhaseUtils.stringify(this.phase)}`;
		}
		if (this.attributes) {
			str += `|attributes${JSON.stringify(this.attributes)}`;
		}
		return str;
	}

	/**
	 * Returns list of exports referenced by this dependency
	 * @param {ModuleGraph} moduleGraph module graph
	 * @param {RuntimeSpec} runtime the runtime for which the module is analysed
	 * @returns {ReferencedExports} referenced exports
	 */
	getReferencedExports(moduleGraph, runtime) {
		if (!this.referencedExports) return Dependency.EXPORTS_OBJECT_REFERENCED;
		const selfModule = /** @type {Module} */ (
			moduleGraph.getParentModule(this)
		);
		const importedModule = /** @type {Module} */ (moduleGraph.getModule(this));
		const exportsInfo = moduleGraph.getExportsInfo(importedModule);
		if (
			!ImportPhaseUtils.isSource(this.phase) &&
			(!ImportPhaseUtils.isDefer(this.phase) ||
				/** @type {JavascriptModuleBuildMeta} */ (importedModule.buildMeta)
					.async) &&
			exportsInfo.isExportProvided("then") !== false
		) {
			// Promise resolution calls then with the namespace as its receiver.
			return Dependency.EXPORTS_OBJECT_REFERENCED;
		}
		return getReferencedExports(
			this.referencedExports,
			importedModule.getExportsType(
				moduleGraph,
				/** @type {JavascriptModuleBuildMeta} */ (selfModule.buildMeta)
					.strictHarmonyModule
			),
			exportsInfo
		);
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context.write(this.range);
		context.write(this.referencedExports);
		context.write(this.phase);
		context.write(this.attributes);
		context.write(this.branchGuards);
		context.write(this.optionsRange);
		context.write(this.unknownAttributesLoc);
		context.write(this.attributesLoc);
		context.write(this.preserveExpression);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		// This class reads its fields before its base class does.
		const c0 =
			/** @type {ObjectDeserializerContext<[ImportDependency["range"], ImportDependency["referencedExports"], ImportDependency["phase"], ImportDependency["attributes"], ImportDependency["branchGuards"], ImportDependency["optionsRange"], ImportDependency["unknownAttributesLoc"], ImportDependency["attributesLoc"], ImportDependency["preserveExpression"], ...ComplexSerializableType[]]>} */
			(context);
		this.range = c0.read();
		const c1 = c0.rest;
		this.referencedExports = c1.read();
		const c2 = c1.rest;
		this.phase = c2.read();
		const c3 = c2.rest;
		this.attributes = c3.read();
		const c4 = c3.rest;
		this.branchGuards = c4.read();
		const c5 = c4.rest;
		this.optionsRange = c5.read();
		const c6 = c5.rest;
		this.unknownAttributesLoc = c6.read();
		const c7 = c6.rest;
		this.attributesLoc = c7.read();
		const c8 = c7.rest;
		this.preserveExpression = c8.read();
		super.deserialize(c8.rest);
	}
}

makeSerializable(ImportDependency, [
	"webpack/lib/dependencies/import/ImportDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/ImportDependency"
]);

ImportDependency.Template = class ImportDependencyTemplate extends (
	ModuleDependency.Template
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
		{
			runtimeTemplate,
			module,
			moduleGraph,
			chunkGraph,
			runtimeRequirements,
			runtime
		}
	) {
		const dep = /** @type {ImportDependency} */ (dependency);
		const connection = moduleGraph.getConnection(dep);
		// Dead branch: module is excluded and has no id; code is never executed.
		if (connection && !connection.isTargetActive(runtime)) {
			// The parser walked non-static options, so the replacements nested in
			// them need their source kept around them, as on the live path.
			if (dep.optionsRange) {
				if (dep.optionsRange[0] >= dep.range[1]) {
					this._writeImport(
						dep,
						source,
						`(${runtimeTemplate.returningFunction("Promise.resolve(/* dead branch */)")})`
					);
					return;
				}
				source.replace(
					dep.range[0],
					dep.optionsRange[0] - 1,
					"Promise.resolve(/* dead branch */void ("
				);
				source.replace(dep.optionsRange[1], dep.range[1] - 1, "))");
				return;
			}
			this._writeImport(dep, source, "Promise.resolve(/* dead branch */)");
			return;
		}
		const block = /** @type {AsyncDependenciesBlock} */ (
			moduleGraph.getParentBlock(dep)
		);
		let content = runtimeTemplate.moduleNamespacePromise({
			chunkGraph,
			block,
			module: /** @type {Module} */ (moduleGraph.getModule(dep)),
			request: dep.request,
			strict: /** @type {JavascriptModuleBuildMeta} */ (module.buildMeta)
				.strictHarmonyModule,
			dependency: dep,
			message: "import()",
			runtimeRequirements,
			originModule: module
		});

		// For source phase imports, unwrap the default export
		// import.source() should return the source directly, not a namespace
		if (ImportPhaseUtils.isSource(dep.phase)) {
			content = `${content}.then(${runtimeTemplate.returningFunction(
				'm["default"]',
				"m"
			)})`;
		}

		this.replaceImport(dep, source, content, runtimeTemplate);
	}

	/**
	 * Writes the import replacement, wrapping the original expression in place
	 * when its side effects must still execute before the import.
	 * @param {ImportDependency} dep the import dependency
	 * @param {ReplaceSource} source the source to replace
	 * @param {string} content the replacement code
	 * @returns {void}
	 */
	_writeImport(dep, source, content) {
		if (dep.preserveExpression) {
			source.insert(dep.range[0], "(");
			source.insert(dep.range[1], `, ${content})`);
			return;
		}
		source.replace(dep.range[0], dep.range[1] - 1, content);
	}

	/**
	 * Replaces an import, keeping runtime options outside conditional branches.
	 * @param {ImportDependency} dep the import dependency
	 * @param {ReplaceSource} source the source to replace
	 * @param {string} content the import promise
	 * @param {RuntimeTemplate} runtimeTemplate the runtime template
	 * @returns {void}
	 */
	replaceImport(dep, source, content, runtimeTemplate) {
		// A non-static second argument must still be evaluated (for its side
		// effects and evaluation order) and checked per spec, so keep it in place
		// and wrap it.
		if (dep.optionsRange) {
			const check = importOptionsCheck(runtimeTemplate, ["o"], content);
			// A conditional branch is only a request range; its options stay
			// after the whole conditional and call this function once selected.
			if (dep.optionsRange[0] >= dep.range[1]) {
				this._writeImport(dep, source, `(${check})`);
				return;
			}
			// The options range excludes any parentheses the source had, so a
			// comma expression would otherwise split into arguments of its own.
			source.replace(dep.range[0], dep.optionsRange[0] - 1, `(${check})((`);
			source.replace(dep.optionsRange[1], dep.range[1] - 1, "))");
			return;
		}

		this._writeImport(dep, source, content);
	}
};

/** @type {Set<keyof DependencyKinds>} */
ImportDependency.KINDS = new Set([...ModuleDependency.KINDS, "dynamic-import"]);

module.exports = ImportDependency;
