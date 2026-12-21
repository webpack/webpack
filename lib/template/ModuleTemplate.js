/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const JavascriptModulesPlugin = require("../javascript/JavascriptModulesPlugin");
const { deprecate } = require("../util/deprecation");

/** @import { Tap, IfSet } from "tapable" */
/** @import { Source } from "webpack-sources" */
/** @import Compilation from "../Compilation.js" */
/** @import DependencyTemplates from "./DependencyTemplates.js" */
/** @import Module from "../module/Module.js" */
/** @import RuntimeTemplate from "./RuntimeTemplate.js" */
/**
 * @import {
 * 	ChunkRenderContext,
 * 	ModuleRenderContext
 * } from "../javascript/JavascriptModulesPlugin.js"
 */
/** @import Hash from "../util/Hash.js" */

const getRuntimeTemplate = deprecate(
	/**
	 * Returns the runtime template.
	 * @this {ModuleTemplate}
	 * @returns {RuntimeTemplate} the runtime template
	 */
	function runtimeTemplate() {
		return this._runtimeTemplate;
	},
	"ModuleTemplate.runtimeTemplate is deprecated (use Compilation.runtimeTemplate instead)",
	"DEP_WEBPACK_CHUNK_TEMPLATE_OUTPUT_OPTIONS"
);

// TODO in the next major release: remove this class
class ModuleTemplate {
	/**
	 * Creates an instance of ModuleTemplate.
	 * @param {RuntimeTemplate} runtimeTemplate the runtime template
	 * @param {Compilation} compilation the compilation
	 */
	constructor(runtimeTemplate, compilation) {
		/** @type {RuntimeTemplate} */
		this._runtimeTemplate = runtimeTemplate;
		/** @type {string} */
		this.type = "javascript";
		this.hooks = Object.freeze({
			content: {
				tap: deprecate(
					/**
					 * Handles the callback logic for this hook.
					 * @template AdditionalOptions
					 * @param {string | Tap & IfSet<AdditionalOptions>} options options
					 * @param {(source: Source, module: Module, moduleRenderContext: ModuleRenderContext, dependencyTemplates: DependencyTemplates) => Source} fn fn
					 */
					(options, fn) => {
						JavascriptModulesPlugin.getCompilationHooks(
							compilation
						).renderModuleContent.tap(
							options,
							(source, module, renderContext) =>
								fn(
									source,
									module,
									renderContext,
									renderContext.dependencyTemplates
								)
						);
					},
					"ModuleTemplate.hooks.content is deprecated (use JavascriptModulesPlugin.getCompilationHooks().renderModuleContent instead)",
					"DEP_MODULE_TEMPLATE_CONTENT"
				)
			},
			module: {
				tap: deprecate(
					/**
					 * Handles the callback logic for this hook.
					 * @template AdditionalOptions
					 * @param {string | Tap & IfSet<AdditionalOptions>} options options
					 * @param {(source: Source, module: Module, moduleRenderContext: ModuleRenderContext, dependencyTemplates: DependencyTemplates) => Source} fn fn
					 */
					(options, fn) => {
						JavascriptModulesPlugin.getCompilationHooks(
							compilation
						).renderModuleContent.tap(
							options,
							(source, module, renderContext) =>
								fn(
									source,
									module,
									renderContext,
									renderContext.dependencyTemplates
								)
						);
					},
					"ModuleTemplate.hooks.module is deprecated (use JavascriptModulesPlugin.getCompilationHooks().renderModuleContent instead)",
					"DEP_MODULE_TEMPLATE_MODULE"
				)
			},
			render: {
				tap: deprecate(
					/**
					 * Handles the callback logic for this hook.
					 * @template AdditionalOptions
					 * @param {string | Tap & IfSet<AdditionalOptions>} options options
					 * @param {(source: Source, module: Module, chunkRenderContext: ChunkRenderContext, dependencyTemplates: DependencyTemplates) => Source} fn fn
					 */
					(options, fn) => {
						JavascriptModulesPlugin.getCompilationHooks(
							compilation
						).renderModuleContainer.tap(
							options,
							(source, module, renderContext) =>
								fn(
									source,
									module,
									renderContext,
									renderContext.dependencyTemplates
								)
						);
					},
					"ModuleTemplate.hooks.render is deprecated (use JavascriptModulesPlugin.getCompilationHooks().renderModuleContainer instead)",
					"DEP_MODULE_TEMPLATE_RENDER"
				)
			},
			package: {
				tap: deprecate(
					/**
					 * Handles the callback logic for this hook.
					 * @template AdditionalOptions
					 * @param {string | Tap & IfSet<AdditionalOptions>} options options
					 * @param {(source: Source, module: Module, chunkRenderContext: ChunkRenderContext, dependencyTemplates: DependencyTemplates) => Source} fn fn
					 */
					(options, fn) => {
						JavascriptModulesPlugin.getCompilationHooks(
							compilation
						).renderModulePackage.tap(
							options,
							(source, module, renderContext) =>
								fn(
									source,
									module,
									renderContext,
									renderContext.dependencyTemplates
								)
						);
					},
					"ModuleTemplate.hooks.package is deprecated (use JavascriptModulesPlugin.getCompilationHooks().renderModulePackage instead)",
					"DEP_MODULE_TEMPLATE_PACKAGE"
				)
			},
			hash: {
				tap: deprecate(
					/**
					 * Handles the callback logic for this hook.
					 * @template AdditionalOptions
					 * @param {string | Tap & IfSet<AdditionalOptions>} options options
					 * @param {(hash: Hash) => void} fn fn
					 */
					(options, fn) => {
						compilation.hooks.fullHash.tap(options, fn);
					},
					"ModuleTemplate.hooks.hash is deprecated (use Compilation.hooks.fullHash instead)",
					"DEP_MODULE_TEMPLATE_HASH"
				)
			}
		});
	}

	/**
	 * Returns the runtime template.
	 * @deprecated Use Compilation.runtimeTemplate instead
	 * @returns {RuntimeTemplate} the runtime template
	 */
	get runtimeTemplate() {
		return getRuntimeTemplate.call(this);
	}
}

module.exports = ModuleTemplate;
