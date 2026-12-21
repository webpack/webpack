/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const InitFragment = require("../../template/InitFragment");
const makeSerializable = require("../../util/makeSerializable");
const memoize = require("../../util/memoize");
const { propertyAccess } = require("../../util/property");
const NullDependency = require("../core/NullDependency");
const {
	handleDependencyBase,
	isThisBase,
	isWorkerEntryThis
} = require("./CommonJsDependencyHelpers");

/** @import { ReplaceSource } from "webpack-sources" */
/** @import Module from "../../module/Module.js" */
/** @import { GenerateContext } from "../../module/Generator.js" */
/** @import { JavascriptModuleBuildInfo } from "../../javascript/JavascriptModule.js" */
/**
 * @import Dependency, {
 * 	ExportsSpec,
 * 	UpdateHashContext,
 * 	ExportInfoName
 * } from "../../graph/Dependency.js"
 */
/** @import Hash from "../../util/Hash.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import { ConnectionState } from "../../graph/ModuleGraphConnection.js" */
/** @import { Range } from "../../javascript/JavascriptParser.js" */
/**
 * @import {
 * 	CommonJSDependencyBaseKeywords
 * } from "./CommonJsDependencyHelpers.js"
 */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../../serialization/ObjectMiddleware.js" */
/** @typedef {GenericObjectDeserializerContext<[Range, Range | null, CommonJSDependencyBaseKeywords, ExportInfoName[], boolean]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[Range, Range | null, CommonJSDependencyBaseKeywords, ExportInfoName[], boolean]>} ObjectSerializerContext */

const getInsertedNames = memoize(() =>
	require("../../javascript/insertedNames")
);

const EMPTY_OBJECT = {};

/**
 * The fragment declaring the name an unused export is written to, logged for
 * a module whose scopes concatenation reads from its build parse.
 * @param {Module} module the module
 * @returns {InitFragment<GenerateContext>} the fragment
 */
const unusedExportFragment = (module) => {
	/** @type {InitFragment<GenerateContext>} */
	const fragment = new InitFragment(
		"var __webpack_unused_export__;\n",
		InitFragment.STAGE_CONSTANTS,
		0,
		"__webpack_unused_export__"
	);
	return /** @type {JavascriptModuleBuildInfo} */ (module.buildInfo)
		.scopeLog === undefined
		? fragment
		: getInsertedNames().logFragment(fragment, [
				["var", "__webpack_unused_export__", false]
			]);
};

class CommonJsExportsDependency extends NullDependency {
	/**
	 * Creates an instance of CommonJsExportsDependency.
	 * @param {Range} range range
	 * @param {Range | null} valueRange value range
	 * @param {CommonJSDependencyBaseKeywords} base base
	 * @param {ExportInfoName[]} names names
	 */
	constructor(range, valueRange, base, names) {
		super();
		this.range = range;
		this.valueRange = valueRange;
		/** @type {CommonJSDependencyBaseKeywords} */
		this.base = base;
		/** @type {string[]} */
		this.names = names;
		// true when the write lands on an object a re-export assigned, which
		// other modules can read, so it is kept with its name as written
		/** @type {boolean} */
		this.reexportedObject = false;
	}

	get type() {
		return "cjs exports";
	}

	/**
	 * Returns the exported names
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {ExportsSpec | undefined} export names
	 */
	getExports(moduleGraph) {
		const name = this.names[0];
		return {
			exports: [
				{
					name,
					// we can't mangle names that are in an empty object
					// because one could access the prototype property
					// when export isn't set yet
					canMangle: !this.reexportedObject && !(name in EMPTY_OBJECT)
				}
			],
			dependencies: undefined
		};
	}

	/**
	 * Gets module evaluation side effects state.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {ConnectionState} how this dependency connects the module to referencing modules
	 */
	getModuleEvaluationSideEffectsState(moduleGraph) {
		// an export assignment is unobservable while the exports are unused, but
		// one on a re-exported object changes the required module's exports
		return this.reexportedObject;
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash to be updated
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		// a classic worker entry generates `this` as the global scope, so it must
		// not share one code generation with a runtime that generates it as exports
		if (!isThisBase(this.base)) return;
		const { chunkGraph, runtime, runtimeTemplate } = context;
		const module = chunkGraph.moduleGraph.getParentModule(this);
		hash.update(
			module !== undefined &&
				isWorkerEntryThis(module, chunkGraph, runtime, runtimeTemplate)
				? "worker global"
				: "exports"
		);
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context
			.write(this.range)
			.write(this.valueRange)
			.write(this.base)
			.write(this.names)
			.write(this.reexportedObject);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.range = context.read();
		const c1 = context.rest;
		this.valueRange = c1.read();
		const c2 = c1.rest;
		this.base = c2.read();
		const c3 = c2.rest;
		this.names = c3.read();
		const c4 = c3.rest;
		this.reexportedObject = c4.read();
		super.deserialize(c4.rest);
	}
}

makeSerializable(CommonJsExportsDependency, [
	"webpack/lib/dependencies/commonjs/CommonJsExportsDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/CommonJsExportsDependency"
]);

CommonJsExportsDependency.Template = class CommonJsExportsDependencyTemplate extends (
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
		{
			module,
			moduleGraph,
			chunkGraph,
			initFragments,
			runtimeRequirements,
			runtime,
			runtimeTemplate
		}
	) {
		const dep = /** @type {CommonJsExportsDependency} */ (dependency);
		// a classic worker entry writes to its global scope and a write through a
		// re-export to another module's exports, so the names stay as written
		const isWorkerEntry =
			isThisBase(dep.base) &&
			isWorkerEntryThis(module, chunkGraph, runtime, runtimeTemplate);
		// CJS exports are never inlined
		const used =
			isWorkerEntry || dep.reexportedObject
				? dep.names
				: /** @type {string | string[] | false} */ (
						moduleGraph.getExportsInfo(module).getUsedName(dep.names, runtime)
					);

		const [type, base] = handleDependencyBase(
			dep.base,
			module,
			runtimeRequirements,
			isWorkerEntry
		);

		switch (type) {
			case "expression":
				if (!used) {
					initFragments.push(unusedExportFragment(module));
					source.replace(
						dep.range[0],
						dep.range[1] - 1,
						"__webpack_unused_export__"
					);
					return;
				}
				source.replace(
					dep.range[0],
					dep.range[1] - 1,
					`${base}${propertyAccess(/** @type {string[]} */ (used))}`
				);
				return;
			case "Object.defineProperty":
				if (!used) {
					initFragments.push(unusedExportFragment(module));
					source.replace(
						dep.range[0],
						/** @type {Range} */ (dep.valueRange)[0] - 1,
						"__webpack_unused_export__ = ("
					);
					source.replace(
						/** @type {Range} */ (dep.valueRange)[1],
						dep.range[1] - 1,
						")"
					);
					return;
				}
				source.replace(
					dep.range[0],
					/** @type {Range} */ (dep.valueRange)[0] - 1,
					`Object.defineProperty(${base}${propertyAccess(
						/** @type {string[]} */ (used).slice(0, -1)
					)}, ${JSON.stringify(used[used.length - 1])}, (`
				);
				source.replace(
					/** @type {Range} */ (dep.valueRange)[1],
					dep.range[1] - 1,
					"))"
				);
		}
	}
};

module.exports = CommonJsExportsDependency;
