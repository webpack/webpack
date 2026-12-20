/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const RuntimeGlobals = require("../../runtime/RuntimeGlobals");
const makeSerializable = require("../../util/makeSerializable");
const URLDependency = require("./URLDependency");

/** @import { ReplaceSource } from "webpack-sources" */
/** @import Dependency, { DependencyKinds } from "../../graph/Dependency.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */

// `import.meta.resolve(specifier)` is the string form of
// `new URL(specifier, import.meta.url)`, so it reuses the URL asset pipeline
// but renders to the resolved URL string (`.href`) over the whole call.
class ImportMetaResolveDependency extends URLDependency {
	get type() {
		return "import.meta.resolve()";
	}
}

ImportMetaResolveDependency.Template = class ImportMetaResolveDependencyTemplate extends (
	URLDependency.Template
) {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Dependency} dependency the dependency for which the template should be applied
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {void}
	 */
	apply(dependency, source, templateContext) {
		const { moduleGraph, runtimeRequirements, runtime } = templateContext;
		const dep = /** @type {ImportMetaResolveDependency} */ (dependency);
		const connection = moduleGraph.getConnection(dep);
		// Skip rendering the dependency when it is conditional and inactive.
		if (connection && !connection.isTargetActive(runtime)) {
			source.replace(
				dep.outerRange[0],
				dep.outerRange[1] - 1,
				"undefined /* unused asset import */"
			);
			return;
		}

		const moduleRaw = this.getUrlExpression(dep, templateContext);

		if (dep.relative) {
			runtimeRequirements.add(RuntimeGlobals.relativeUrl);
			source.replace(
				dep.outerRange[0],
				dep.outerRange[1] - 1,
				`(new ${RuntimeGlobals.relativeUrl}(/* asset import */ ${moduleRaw})).href`
			);
		} else {
			runtimeRequirements.add(RuntimeGlobals.baseURI);
			source.replace(
				dep.outerRange[0],
				dep.outerRange[1] - 1,
				`(new URL(/* asset import */ ${moduleRaw}, ${RuntimeGlobals.baseURI})).href`
			);
		}
	}
};

/** @type {Set<keyof DependencyKinds>} */
ImportMetaResolveDependency.KINDS = new Set([
	...URLDependency.KINDS,
	"import-meta-resolve"
]);

makeSerializable(ImportMetaResolveDependency, [
	"webpack/lib/dependencies/url/ImportMetaResolveDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/ImportMetaResolveDependency"
]);

module.exports = ImportMetaResolveDependency;
