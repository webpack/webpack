/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const makeSerializable = require("../../util/makeSerializable");
const { ImportPhaseUtils } = require("../core/ImportPhase");
const ImportDependency = require("./ImportDependency");

/** @import { ReplaceSource } from "webpack-sources" */
/** @import Dependency, { ReferencedSpecifiers } from "../../graph/Dependency.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import Module from "../../module/Module.js" */
/** @import { JavascriptModuleBuildMeta } from "../../javascript/JavascriptModule.js" */
/** @import { ImportAttributes, Range } from "../../javascript/JavascriptParser.js" */
/** @import { ImportPhaseType } from "../core/ImportPhase.js" */

class ImportEagerDependency extends ImportDependency {
	/**
	 * Creates an instance of ImportEagerDependency.
	 * @param {string} request the request
	 * @param {Range} range expression range
	 * @param {ReferencedSpecifiers | null} referencedExports list of referenced exports
	 * @param {ImportPhaseType} phase import phase
	 * @param {ImportAttributes=} attributes import attributes
	 */
	constructor(request, range, referencedExports, phase, attributes) {
		super(request, range, referencedExports, phase, attributes);
	}

	get type() {
		return "import() eager";
	}

	get category() {
		return "esm";
	}
}

makeSerializable(ImportEagerDependency, [
	"webpack/lib/dependencies/import/ImportEagerDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/ImportEagerDependency"
]);

ImportEagerDependency.Template = class ImportEagerDependencyTemplate extends (
	ImportDependency.Template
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
		{ runtimeTemplate, module, moduleGraph, chunkGraph, runtimeRequirements }
	) {
		const dep = /** @type {ImportEagerDependency} */ (dependency);
		let content = runtimeTemplate.moduleNamespacePromise({
			chunkGraph,
			module: /** @type {Module} */ (moduleGraph.getModule(dep)),
			request: dep.request,
			strict: /** @type {JavascriptModuleBuildMeta} */ (module.buildMeta)
				.strictHarmonyModule,
			message: "import() eager",
			dependency: dep,
			runtimeRequirements
		});
		if (ImportPhaseUtils.isSource(dep.phase)) {
			content = `${content}.then(${runtimeTemplate.returningFunction(
				'm["default"]',
				"m"
			)})`;
		}

		this.replaceImport(dep, source, content, runtimeTemplate);
	}
};

module.exports = ImportEagerDependency;
