/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { RawSource } = require("webpack-sources");
const isDependencyKind = require("../graph/isDependencyKind");
const Generator = require("../module/Generator");
const { WEBASSEMBLY_TYPES } = require("../module/ModuleSourceTypeConstants");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const InitFragment = require("../template/InitFragment");
const Template = require("../template/Template");
const {
	quotedPropertyName,
	renderObjectWithOwnProto
} = require("../util/property");

/** @import WebAssemblyImportDependency from "../dependencies/wasm/WebAssemblyImportDependency.js" */
/** @import { Source } from "webpack-sources" */
/** @import AsyncWasmModule from "./AsyncWasmModule.js" */
/** @import { GenerateContext, UpdateHashContext } from "../module/Generator.js" */
/** @import Hash from "../util/Hash.js" */
/** @import Module, { Built, SourceType, SourceTypes } from "../module/Module.js" */
/** @import NormalModule from "../module/NormalModule.js" */

/**
 * Represents the async web assembly javascript generator runtime component.
 * @typedef {{ request: string, importVar: string, dependency: WebAssemblyImportDependency }} ImportObjRequestItem
 */

/**
 * The module type the JSDoc inherited from `Generator` names.
 * @typedef {NormalModule} TModule
 */

/**
 * @extends {Generator<TModule>}
 */
class AsyncWebAssemblyJavascriptGenerator extends Generator {
	/**
	 * Returns the source types available for this module.
	 * @param {TModule} module fresh module
	 * @returns {SourceTypes} available types (do not mutate)
	 */
	getTypes(module) {
		return WEBASSEMBLY_TYPES;
	}

	/**
	 * Returns the estimated size for the requested source type.
	 * @param {TModule} module the module
	 * @param {SourceType=} type source type
	 * @returns {number} estimate size of the module
	 */
	getSize(module, type) {
		// it's only estimated so this number is probably fine
		// Example: m.exports=s.v(e,_.id,"6db474f11db19c35388a")
		if (/** @type {AsyncWasmModule} */ (module).phase === "source") {
			return 44;
		}

		return 40 + module.dependencies.length * 10;
	}

	/**
	 * Generates generated code for this runtime module.
	 * @param {Built<TModule>} module module for which the code should be generated
	 * @param {GenerateContext} generateContext context for generate
	 * @returns {Source | null} generated code
	 */
	generate(module, generateContext) {
		const {
			runtimeTemplate,
			chunkGraph,
			moduleGraph,
			runtimeRequirements,
			runtime
		} = generateContext;

		// Check if this is a source phase import
		if (/** @type {AsyncWasmModule} */ (module).phase === "source") {
			return this._generateSourcePhase(module, generateContext);
		}

		const analyzableUrl = runtimeTemplate.supportsAnalyzable(
			"wasm",
			chunkGraph,
			module,
			runtime
		)
			? runtimeTemplate.getAnalyzableWasmUrl(
					module,
					chunkGraph,
					runtime,
					runtimeRequirements
				)
			: null;

		runtimeRequirements.add(RuntimeGlobals.module);
		if (analyzableUrl === null) {
			runtimeRequirements.add(RuntimeGlobals.moduleId);
		}
		runtimeRequirements.add(RuntimeGlobals.exports);
		runtimeRequirements.add(RuntimeGlobals.instantiateWasm);
		/** @type {InitFragment<GenerateContext>[]} */
		const initFragments = [];
		/** @type {Map<Module, ImportObjRequestItem>} */
		const depModules = new Map();
		/** @type {Map<string, WebAssemblyImportDependency[]>} */
		const wasmDepsByRequest = new Map();
		for (const dep of module.dependencies) {
			if (isDependencyKind(dep, "webassembly-import")) {
				const module = /** @type {Module} */ (moduleGraph.getModule(dep));
				if (!depModules.has(module)) {
					depModules.set(module, {
						request: dep.userRequest,
						importVar: `WEBPACK_IMPORTED_MODULE_${depModules.size}`,
						dependency: dep
					});
				}
				// The import object is keyed by the import name as the binary writes it.
				let list = wasmDepsByRequest.get(dep.userRequest);
				if (list === undefined) {
					list = [];
					wasmDepsByRequest.set(dep.userRequest, list);
				}
				list.push(dep);
			}
		}

		/** @type {string[]} */
		const promises = [];

		const importStatements = Array.from(
			depModules,
			([importedModule, { request, importVar, dependency }]) => {
				if (moduleGraph.isAsync(importedModule)) {
					promises.push(importVar);
				}
				return runtimeTemplate.importStatement({
					update: false,
					module: importedModule,
					moduleGraph,
					chunkGraph,
					request,
					originModule: module,
					importVar,
					runtimeRequirements,
					dependency
				});
			}
		);
		const importsCode = importStatements.map(([x]) => x).join("");
		const importsCompatCode = importStatements.map(([_, x]) => x).join("");

		const computedKeys = runtimeTemplate.supportsComputedPropertyKey();
		/**
		 * @param {{ name: string, value: string }[]} items properties
		 * @returns {string} object literal
		 */
		const renderItems = (items) =>
			Template.asString([
				"{",
				Template.indent(
					items
						.map((item) => `${quotedPropertyName(item.name)}: ${item.value}`)
						.join(",\n")
				),
				"}"
			]);
		const importObjRequestItems = Array.from(
			wasmDepsByRequest,
			([request, deps]) => {
				const exportItems = deps.map((dep) => {
					const importedModule =
						/** @type {Module} */
						(moduleGraph.getModule(dep));
					const importVar =
						/** @type {ImportObjRequestItem} */
						(depModules.get(importedModule)).importVar;
					return {
						name: dep.name,
						value: runtimeTemplate.exportFromImport({
							moduleGraph,
							module: importedModule,
							chunkGraph,
							request,
							exportName: dep.name,
							originModule: module,
							asiSafe: true,
							isCall: false,
							callContext: false,
							defaultInterop: true,
							importVar,
							initFragments,
							runtime,
							runtimeRequirements,
							dependency: dep
						})
					};
				});
				return {
					name: request,
					value: renderObjectWithOwnProto(
						exportItems,
						renderItems,
						computedKeys
					)
				};
			}
		);

		const importsObj =
			importObjRequestItems.length > 0
				? renderObjectWithOwnProto(
						importObjRequestItems,
						renderItems,
						computedKeys
					)
				: undefined;

		const locator =
			analyzableUrl === null
				? `${module.moduleArgument}.id, ${JSON.stringify(
						chunkGraph.getRenderedModuleHash(module, runtime)
					)}`
				: analyzableUrl;
		const instantiateCall = `${RuntimeGlobals.instantiateWasm}(${
			module.exportsArgument
		}, ${locator}${importsObj ? `, ${importsObj})` : ")"}`;

		if (promises.length > 0) {
			runtimeRequirements.add(RuntimeGlobals.asyncModule);
		}

		const source = new RawSource(
			promises.length > 0
				? Template.asString([
						`var __webpack_instantiate__ = ${runtimeTemplate.basicFunction(
							`[${promises.join(", ")}]`,
							`${importsCompatCode}return ${instantiateCall};`
						)}`,
						`${RuntimeGlobals.asyncModule}(${
							module.moduleArgument
						}, async ${runtimeTemplate.basicFunction(
							"__webpack_handle_async_dependencies__, __webpack_async_result__",
							[
								"try {",
								importsCode,
								`var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([${promises.join(
									", "
								)}]);`,
								`var [${promises.join(
									", "
								)}] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__;`,
								`${importsCompatCode}await ${instantiateCall};`,
								"__webpack_async_result__();",
								"} catch(e) { __webpack_async_result__(e); }"
							]
						)}, 1);`
					])
				: `${importsCode}${importsCompatCode}module.exports = ${instantiateCall};`
		);

		return InitFragment.addToSource(source, initFragments, generateContext);
	}

	/**
	 * Generate code for source phase import (returns WebAssembly.Module)
	 * @param {TModule} module module for which the code should be generated
	 * @param {GenerateContext} generateContext context for generate
	 * @returns {Source} generated code
	 */
	_generateSourcePhase(module, generateContext) {
		const { chunkGraph, runtimeTemplate, runtimeRequirements, runtime } =
			generateContext;

		const analyzableUrl = runtimeTemplate.supportsAnalyzable(
			"wasm",
			chunkGraph,
			module,
			runtime
		)
			? runtimeTemplate.getAnalyzableWasmUrl(
					module,
					chunkGraph,
					runtime,
					runtimeRequirements
				)
			: null;

		runtimeRequirements.add(RuntimeGlobals.module);
		if (analyzableUrl === null) {
			runtimeRequirements.add(RuntimeGlobals.moduleId);
		}
		runtimeRequirements.add(RuntimeGlobals.exports);
		runtimeRequirements.add(RuntimeGlobals.compileWasm);
		runtimeRequirements.add(RuntimeGlobals.asyncModule);
		runtimeRequirements.add(RuntimeGlobals.definePropertyGetters);

		// Source phase: export default WebAssembly.Module (via compileWasm)
		const compileCall = `${RuntimeGlobals.compileWasm}(${
			analyzableUrl === null
				? `${module.moduleArgument}.id, ${JSON.stringify(
						chunkGraph.getRenderedModuleHash(module, runtime)
					)}`
				: analyzableUrl
		})`;

		// Use async module wrapper to handle the Promise from compileWasm
		return new RawSource(
			Template.asString([
				`${RuntimeGlobals.asyncModule}(${
					module.moduleArgument
				}, async ${runtimeTemplate.basicFunction(
					"__webpack_handle_async_dependencies__, __webpack_async_result__",
					[
						"try {",
						`var __webpack_wasm_module__ = await ${compileCall};`,
						`${RuntimeGlobals.definePropertyGetters}(${module.exportsArgument}, { "default": ${runtimeTemplate.returningFunction("__webpack_wasm_module__")} });`,
						"__webpack_async_result__();",
						"} catch(e) { __webpack_async_result__(e); }"
					]
				)}, 1);`
			])
		);
	}

	/**
	 * Generates fallback output for the provided error condition.
	 * @param {Error} error the error
	 * @param {Built<TModule>} module module for which the code should be generated
	 * @param {GenerateContext} generateContext context for generate
	 * @returns {Source | null} generated code
	 */
	generateError(error, module, generateContext) {
		return new RawSource(
			Generator.throwBuildErrorCode(
				error,
				"WebAssembly.CompileError",
				generateContext.runtimeTemplate.requestShortener
			)
		);
	}

	/**
	 * Updates the hash with what varies the output by runtime.
	 * @param {Hash} hash hash that will be modified
	 * @param {UpdateHashContext<TModule>} updateHashContext context for updating hash
	 */
	updateHash(hash, { chunkGraph, runtime, runtimeTemplate }) {
		// A classic worker's runtime gets the runtime form, so it is generated apart.
		if (
			runtimeTemplate !== undefined &&
			runtimeTemplate.isModule() &&
			runtimeTemplate.isClassicWorkerRuntime(runtime)
		) {
			hash.update("classic");
		}
		// The binary's url spells the value this runtime settled
		// `__webpack_public_path__` on, so a result is shared only by runtimes that
		// settled on the same one.
		if (runtimeTemplate !== undefined && runtimeTemplate.isModule()) {
			const settled = runtimeTemplate.settledPublicPath(
				"wasm",
				chunkGraph,
				undefined,
				runtime
			);
			if (settled !== undefined) hash.update(`settled${settled}`);
		}
	}
}

module.exports = AsyncWebAssemblyJavascriptGenerator;
