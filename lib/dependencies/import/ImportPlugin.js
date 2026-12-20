/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const {
	JAVASCRIPT_MODULE_TYPE_AUTO,
	JAVASCRIPT_MODULE_TYPE_DYNAMIC,
	JAVASCRIPT_MODULE_TYPE_ESM
} = require("../../module/ModuleTypeConstants");
const memoize = require("../../util/memoize");
const ImportContextDependency = require("./ImportContextDependency");
const ImportDependency = require("./ImportDependency");
const ImportEagerDependency = require("./ImportEagerDependency");
const ImportParserPlugin = require("./ImportParserPlugin");
const ImportWeakDependency = require("./ImportWeakDependency");

const getAttributesHelper = memoize(() =>
	require("../helpers/importAttributes")
);

/**
 * @import {
 * 	JavascriptParserOptions
 * } from "../../../declarations/WebpackOptions.js"
 */
/** @import Compiler from "../../Compiler.js" */
/** @import DependenciesBlock from "../../graph/DependenciesBlock.js" */
/** @import { DependencyLocation } from "../../graph/Dependency.js" */
/** @import Parser, { ImportAttributes } from "../../javascript/JavascriptParser.js" */

const PLUGIN_NAME = "ImportPlugin";

class ImportPlugin {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { contextModuleFactory, normalModuleFactory }) => {
				compilation.dependencyFactories.set(
					ImportDependency,
					normalModuleFactory
				);
				compilation.dependencyTemplates.set(
					ImportDependency,
					new ImportDependency.Template()
				);

				compilation.dependencyFactories.set(
					ImportEagerDependency,
					normalModuleFactory
				);
				compilation.dependencyTemplates.set(
					ImportEagerDependency,
					new ImportEagerDependency.Template()
				);

				compilation.dependencyFactories.set(
					ImportWeakDependency,
					normalModuleFactory
				);
				compilation.dependencyTemplates.set(
					ImportWeakDependency,
					new ImportWeakDependency.Template()
				);

				compilation.dependencyFactories.set(
					ImportContextDependency,
					contextModuleFactory
				);
				compilation.dependencyTemplates.set(
					ImportContextDependency,
					new ImportContextDependency.Template()
				);

				// a guarded import() warns about its options only when it stays live
				compilation.hooks.afterOptimizeDependencies.tap(
					PLUGIN_NAME,
					(modules) => {
						const { moduleGraph } = compilation;
						for (const module of modules) {
							/** @type {DependenciesBlock[]} */
							const queue = [...module.blocks];
							while (queue.length > 0) {
								const block = /** @type {DependenciesBlock} */ (queue.pop());
								queue.push(...block.blocks);
								for (const dep of block.dependencies) {
									const { unknownAttributesLoc, attributesLoc, attributes } =
										/** @type {ImportDependency} */ (dep);
									if (
										unknownAttributesLoc === undefined &&
										attributesLoc === undefined
									) {
										continue;
									}
									const connection = moduleGraph.getConnection(dep);
									if (!connection || !connection.isTargetActive(undefined)) {
										continue;
									}
									const warnings =
										unknownAttributesLoc !== undefined
											? [
													ImportDependency.createUnknownAttributesWarning(
														unknownAttributesLoc
													)
												]
											: getAttributesHelper().getUnhandledAttributesWarnings(
													compilation.options.module,
													/** @type {ImportAttributes} */ (attributes),
													/** @type {DependencyLocation} */ (attributesLoc)
												);
									for (const warning of warnings) {
										warning.module = module;
										compilation.warnings.push(warning);
									}
								}
							}
						}
					}
				);

				/**
				 * Handles the hook callback for this code path.
				 * @param {Parser} parser parser parser
				 * @param {JavascriptParserOptions} parserOptions parserOptions
				 * @returns {void}
				 */
				const handler = (parser, parserOptions) => {
					if (parserOptions.import !== undefined && !parserOptions.import) {
						return;
					}

					new ImportParserPlugin(parserOptions).apply(parser);
				};

				normalModuleFactory.hooks.parser
					.for(JAVASCRIPT_MODULE_TYPE_AUTO)
					.tap(PLUGIN_NAME, handler);
				normalModuleFactory.hooks.parser
					.for(JAVASCRIPT_MODULE_TYPE_DYNAMIC)
					.tap(PLUGIN_NAME, handler);
				normalModuleFactory.hooks.parser
					.for(JAVASCRIPT_MODULE_TYPE_ESM)
					.tap(PLUGIN_NAME, handler);
			}
		);
	}
}

module.exports = ImportPlugin;
