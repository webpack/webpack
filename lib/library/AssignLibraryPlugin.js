/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { ConcatSource } = require("webpack-sources");
const { UsageState } = require("../graph/ExportsInfo");
const {
	getMergedExports,
	mergedEntryModules
} = require("../javascript/MergedEntryExports");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const Template = require("../template/Template");
const { last } = require("../util/IterableHelpers");
const { propertyAccess } = require("../util/property");
const { getEntryRuntime } = require("../util/runtime");
const AbstractLibraryPlugin = require("./AbstractLibraryPlugin");

/** @import { Source } from "webpack-sources" */
/**
 * @import {
 * 	LibraryOptions,
 * 	LibraryType,
 * 	LibraryExport
 * } from "../../declarations/WebpackOptions.js"
 */
/** @import Chunk from "../graph/Chunk.js" */
/** @import Compilation, { ChunkHashContext } from "../Compilation.js" */
/** @import { ExportInfoName } from "../graph/Dependency.js" */
/** @import Module, { RuntimeRequirements } from "../module/Module.js" */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/**
 * @import {
 * 	RenderContext,
 * 	StartupRenderContext
 * } from "../javascript/JavascriptModulesPlugin.js"
 */
/** @import Hash from "../util/Hash.js" */
/** @import { LibraryContext } from "./AbstractLibraryPlugin.js" */

const KEYWORD_REGEX =
	/^(?:await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|false|finally|for|function|if|implements|import|in|instanceof|interface|let|new|null|package|private|protected|public|return|super|switch|static|this|throw|try|true|typeof|var|void|while|with|yield)$/;
const IDENTIFIER_REGEX =
	/^[\p{L}\p{Nl}$_][\p{L}\p{Nl}$\p{Mn}\p{Mc}\p{Nd}\p{Pc}]*$/u;

/**
 * Returns whether the copied exports may hold a key named `__proto__`.
 * @param {Module[]} modules modules whose exports are copied
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {LibraryExport=} libraryExport the `library.export` option
 * @returns {boolean} true, when a `__proto__` key can not be ruled out
 */
const mayCopyProtoKey = (modules, moduleGraph, libraryExport) =>
	modules.some((module) => {
		const exportsInfo = moduleGraph
			.getExportsInfo(module)
			.getNestedExportsInfo(
				!libraryExport
					? undefined
					: Array.isArray(libraryExport)
						? libraryExport
						: [libraryExport]
			);
		return (
			exportsInfo === undefined ||
			exportsInfo.getReadOnlyExportInfo("__proto__").provided !== false
		);
	});

/**
 * Returns code that copies one export, keeping a `__proto__` key as an own property.
 * @param {string} target expression of the object written to
 * @param {string} source expression of the exports object
 * @param {string} key expression of the export name
 * @param {boolean} guardProto true, when the key may be `__proto__`
 * @returns {string} statement copying the export
 */
const copyExport = (target, source, key, guardProto) => {
	const assign = `${target}[${key}] = ${source}[${key}];`;
	if (!guardProto) return assign;
	return `if(${key} === "__proto__") Object.defineProperty(${target}, ${key}, { enumerable: true, writable: true, configurable: true, value: ${source}[${key}] }); else ${assign}`;
};

/**
 * Validates the library name by checking for keywords and valid characters
 * @param {string} name name to be validated
 * @returns {boolean} true, when valid
 */
const isNameValid = (name) =>
	!KEYWORD_REGEX.test(name) && IDENTIFIER_REGEX.test(name);

/**
 * Returns code to access the accessor while initializing.
 * @param {string[]} accessor variable plus properties
 * @param {number} existingLength items of accessor that are existing already
 * @param {boolean=} initLast if the last property should also be initialized to an object
 * @returns {string} code to access the accessor while initializing
 */
const accessWithInit = (accessor, existingLength, initLast = false) => {
	// This generates for [a, b, c, d]:
	// (((a = typeof a === "undefined" ? {} : a).b = a.b || {}).c = a.b.c || {}).d
	const base = accessor[0];
	if (accessor.length === 1 && !initLast) return base;
	let current =
		existingLength > 0
			? base
			: `(${base} = typeof ${base} === "undefined" ? {} : ${base})`;

	// i is the current position in accessor that has been printed
	let i = 1;

	// all properties printed so far (excluding base)
	/** @type {string[] | undefined} */
	let propsSoFar;

	// if there is existingLength, print all properties until this position as property access
	if (existingLength > i) {
		propsSoFar = accessor.slice(1, existingLength);
		i = existingLength;
		current += propertyAccess(propsSoFar);
	} else {
		propsSoFar = [];
	}

	// all remaining properties (except the last one when initLast is not set)
	// should be printed as initializer
	const initUntil = initLast ? accessor.length : accessor.length - 1;
	for (; i < initUntil; i++) {
		const prop = accessor[i];
		propsSoFar.push(prop);
		current = `(${current}${propertyAccess([prop])} = ${base}${propertyAccess(
			propsSoFar
		)} || {})`;
	}

	// print the last property as property access if not yet printed
	if (i < accessor.length) {
		current = `${current}${propertyAccess([accessor[accessor.length - 1]])}`;
	}

	return current;
};

/** @typedef {string[] | "global"} LibraryPrefix */

/**
 * Defines the assign library plugin options type used by this module.
 * @typedef {object} AssignLibraryPluginOptions
 * @property {LibraryType} type
 * @property {LibraryPrefix} prefix name prefix
 * @property {string | false} declare declare name as variable
 * @property {"error" | "static" | "copy" | "assign"} unnamed behavior for unnamed library name
 * @property {"copy" | "assign"=} named behavior for named library name
 */

/** @typedef {string | string[]} LibraryName */

/**
 * Defines the assign library plugin parsed type used by this module.
 * @typedef {object} AssignLibraryPluginParsed
 * @property {LibraryName} name
 * @property {LibraryExport=} export
 */

/**
 * Represents the assign library plugin runtime component.
 * @typedef {AssignLibraryPluginParsed} T
 * @extends {AbstractLibraryPlugin<AssignLibraryPluginParsed>}
 */
class AssignLibraryPlugin extends AbstractLibraryPlugin {
	/**
	 * Creates an instance of AssignLibraryPlugin.
	 * @param {AssignLibraryPluginOptions} options the plugin options
	 */
	constructor(options) {
		super({
			pluginName: "AssignLibraryPlugin",
			type: options.type
		});
		/** @type {AssignLibraryPluginOptions["prefix"]} */
		this.prefix = options.prefix;
		/** @type {AssignLibraryPluginOptions["declare"]} */
		this.declare = options.declare;
		/** @type {AssignLibraryPluginOptions["unnamed"]} */
		this.unnamed = options.unnamed;
		/** @type {AssignLibraryPluginOptions["named"]} */
		this.named = options.named || "assign";
	}

	/**
	 * Returns preprocess as needed by overriding.
	 * @param {LibraryOptions} library normalized library option
	 * @returns {T} preprocess as needed by overriding
	 */
	parseOptions(library) {
		const { name } = library;
		if (this.unnamed === "error") {
			if (typeof name !== "string" && !Array.isArray(name)) {
				throw new Error(
					`Library name must be a string or string array. ${AbstractLibraryPlugin.COMMON_LIBRARY_NAME_MESSAGE}`
				);
			}
		} else if (name && typeof name !== "string" && !Array.isArray(name)) {
			throw new Error(
				`Library name must be a string, string array or unset. ${AbstractLibraryPlugin.COMMON_LIBRARY_NAME_MESSAGE}`
			);
		}
		const _name = /** @type {LibraryName} */ (name);
		return {
			name: _name,
			export: library.export
		};
	}

	/**
	 * Finish entry module.
	 * @param {Module} module the exporting entry module
	 * @param {string} entryName the name of the entrypoint
	 * @param {LibraryContext<T>} libraryContext context
	 * @returns {void}
	 */
	finishEntryModule(
		module,
		entryName,
		{ options, compilation, compilation: { moduleGraph } }
	) {
		const runtime = getEntryRuntime(compilation, entryName);
		if (options.export) {
			const exportsInfo = moduleGraph.getExportInfo(
				module,
				Array.isArray(options.export) ? options.export[0] : options.export
			);
			exportsInfo.setUsed(UsageState.Used, runtime);
			exportsInfo.canMangleUse = false;
			exportsInfo.canInlineUse = false;
		} else {
			const exportsInfo = moduleGraph.getExportsInfo(module);
			exportsInfo.setUsedInUnknownWay(runtime);
		}
		moduleGraph.addExtraReason(module, "used as library export");
	}

	/**
	 * Returns the prefix.
	 * @param {Compilation} compilation the compilation
	 * @returns {LibraryPrefix} the prefix
	 */
	_getPrefix(compilation) {
		return this.prefix === "global"
			? [compilation.runtimeTemplate.globalObject]
			: this.prefix;
	}

	/**
	 * Get resolved full name.
	 * @param {AssignLibraryPluginParsed} options the library options
	 * @param {Chunk} chunk the chunk
	 * @param {Compilation} compilation the compilation
	 * @returns {string[]} the resolved full name
	 */
	_getResolvedFullName(options, chunk, compilation) {
		const prefix = this._getPrefix(compilation);
		const fullName = options.name
			? [
					...prefix,
					...(Array.isArray(options.name) ? options.name : [options.name])
				]
			: /** @type {string[]} */ (prefix);
		return fullName.map((n) =>
			compilation.getPath(n, {
				chunk
			})
		);
	}

	/**
	 * Returns source with library export.
	 * @param {Source} source source
	 * @param {RenderContext} renderContext render context
	 * @param {LibraryContext<T>} libraryContext context
	 * @returns {Source} source with library export
	 */
	render(source, { chunk }, { options, compilation }) {
		const fullNameResolved = this._getResolvedFullName(
			options,
			chunk,
			compilation
		);
		if (this.declare) {
			const base = fullNameResolved[0];
			if (!isNameValid(base)) {
				throw new Error(
					`Library name base (${base}) must be a valid identifier when using a var declaring library type. Either use a valid identifier (e. g. ${Template.toIdentifier(
						base
					)}) or use a different library type (e. g. 'type: "global"', which assign a property on the global scope instead of declaring a variable). ${
						AbstractLibraryPlugin.COMMON_LIBRARY_NAME_MESSAGE
					}`
				);
			}
			source = new ConcatSource(`${this.declare} ${base};\n`, source);
		}
		return source;
	}

	/**
	 * Embed in runtime bailout.
	 * @param {Module} module the exporting entry module
	 * @param {RenderContext} renderContext render context
	 * @param {LibraryContext<T>} libraryContext context
	 * @returns {string | undefined} bailout reason
	 */
	embedInRuntimeBailout(
		module,
		{ chunk, codeGenerationResults },
		{ options, compilation }
	) {
		const { data } = codeGenerationResults.get(module, chunk.runtime);
		const topLevelDeclarations =
			(data && data.get("topLevelDeclarations")) ||
			(module.buildInfo && module.buildInfo.topLevelDeclarations);
		if (!topLevelDeclarations) {
			return "it doesn't tell about top level declarations.";
		}
		const fullNameResolved = this._getResolvedFullName(
			options,
			chunk,
			compilation
		);
		const base = fullNameResolved[0];
		if (topLevelDeclarations.has(base)) {
			return `it declares '${base}' on top-level, which conflicts with the current library output.`;
		}
	}

	/**
	 * Strict runtime bailout.
	 * @param {RenderContext} renderContext render context
	 * @param {LibraryContext<T>} libraryContext context
	 * @returns {string | undefined} bailout reason
	 */
	strictRuntimeBailout({ chunk }, { options, compilation }) {
		if (
			this.declare ||
			this.prefix === "global" ||
			this.prefix.length > 0 ||
			!options.name
		) {
			return;
		}
		return "a global variable is assign and maybe created";
	}

	/**
	 * Renders source with library export.
	 * @param {Source} source source
	 * @param {Module} module module
	 * @param {StartupRenderContext} renderContext render context
	 * @param {LibraryContext<T>} libraryContext context
	 * @returns {Source} source with library export
	 */
	renderStartup(
		source,
		module,
		{ moduleGraph, chunkGraph, chunk },
		{ options, compilation }
	) {
		const fullNameResolved = this._getResolvedFullName(
			options,
			chunk,
			compilation
		);
		const staticExports = this.unnamed === "static";
		const exportAccess = options.export
			? propertyAccess(
					Array.isArray(options.export) ? options.export : [options.export]
				)
			: "";
		const cst = compilation.runtimeTemplate.renderConst();
		const result = new ConcatSource(source);
		if (staticExports) {
			const exportsInfo = moduleGraph.getExportsInfo(module);
			const exportTarget = accessWithInit(
				fullNameResolved,
				this._getPrefix(compilation).length,
				true
			);

			// A merged entry exposes what its modules expose together, so the names
			// written out are theirs rather than the last module's alone.
			const mergedModules = mergedEntryModules(chunk, chunkGraph, compilation);
			const names = mergedModules
				? getMergedExports(
						mergedModules,
						moduleGraph,
						chunk.runtime
					).exports.map(({ name }) => name)
				: [...exportsInfo.orderedExports]
						.filter((exportInfo) => exportInfo.provided)
						.map((exportInfo) => exportInfo.name);

			/** @type {ExportInfoName[]} */
			const provided = [];
			for (const name of names) {
				const nameAccess = propertyAccess([name]);
				const value = `${RuntimeGlobals.exports}${exportAccess}${nameAccess}`;
				result.add(
					name === "__proto__"
						? `Object.defineProperty(${exportTarget}, "__proto__", { enumerable: true, writable: true, configurable: true, value: ${value} });\n`
						: `${exportTarget}${nameAccess} = ${value};\n`
				);
				provided.push(name);
			}

			const webpackExportTarget = accessWithInit(
				fullNameResolved,
				this._getPrefix(compilation).length,
				true
			);
			/** @type {string} */
			let exports = RuntimeGlobals.exports;
			if (exportAccess) {
				result.add(
					`${cst} __webpack_exports_export__ = ${RuntimeGlobals.exports}${exportAccess};\n`
				);

				exports = "__webpack_exports_export__";
			}
			result.add(`for(var __webpack_i__ in ${exports}) {\n`);
			const hasProvided = provided.length > 0;
			if (hasProvided) {
				result.add(
					`  if (${JSON.stringify(provided)}.indexOf(__webpack_i__) === -1) {\n`
				);
			}
			result.add(
				`  ${hasProvided ? "  " : ""}${copyExport(
					webpackExportTarget,
					exports,
					"__webpack_i__",
					!provided.includes("__proto__") &&
						mayCopyProtoKey(
							mergedModules || [module],
							moduleGraph,
							options.export
						)
				)}\n`
			);
			if (hasProvided) {
				result.add("  }\n");
			}
			result.add("}\n");
			result.add(
				`Object.defineProperty(${exportTarget}, "__esModule", { value: true });\n`
			);
		} else if ((options.name ? this.named : this.unnamed) === "copy") {
			result.add(
				`${cst} __webpack_export_target__ = ${accessWithInit(
					fullNameResolved,
					this._getPrefix(compilation).length,
					true
				)};\n`
			);
			/** @type {string} */
			let exports = RuntimeGlobals.exports;
			if (exportAccess) {
				result.add(
					`${cst} __webpack_exports_export__ = ${RuntimeGlobals.exports}${exportAccess};\n`
				);

				exports = "__webpack_exports_export__";
			}
			const copiedModules = mergedEntryModules(
				chunk,
				chunkGraph,
				compilation
			) || [module];
			result.add(
				`for(var __webpack_i__ in ${exports}) ${copyExport(
					"__webpack_export_target__",
					exports,
					"__webpack_i__",
					mayCopyProtoKey(copiedModules, moduleGraph, options.export)
				)}\n`
			);
			result.add(
				`if(${exports}.__esModule) Object.defineProperty(__webpack_export_target__, "__esModule", { value: true });\n`
			);
		} else {
			result.add(
				`${accessWithInit(
					fullNameResolved,
					this._getPrefix(compilation).length,
					false
				)} = ${RuntimeGlobals.exports}${exportAccess};\n`
			);
		}
		return result;
	}

	/**
	 * Processes the provided chunk.
	 * @param {Chunk} chunk the chunk
	 * @param {RuntimeRequirements} set runtime requirements
	 * @param {LibraryContext<T>} libraryContext context
	 * @returns {void}
	 */
	runtimeRequirements(chunk, set, libraryContext) {
		set.add(RuntimeGlobals.exports);
	}

	/**
	 * Processes the provided chunk.
	 * @param {Chunk} chunk the chunk
	 * @param {Hash} hash hash
	 * @param {ChunkHashContext} chunkHashContext chunk hash context
	 * @param {LibraryContext<T>} libraryContext context
	 * @returns {void}
	 */
	chunkHash(
		chunk,
		hash,
		{ chunkGraph, moduleGraph },
		{ options, compilation }
	) {
		hash.update("AssignLibraryPlugin");
		const fullNameResolved = this._getResolvedFullName(
			options,
			chunk,
			compilation
		);
		const isCopy = (options.name ? this.named : this.unnamed) === "copy";
		if (isCopy) hash.update("copy");
		if (isCopy || this.unnamed === "static") {
			// The entry can be in another chunk, whose hash is not part of this one.
			const modules =
				mergedEntryModules(chunk, chunkGraph, compilation) ||
				/** @type {Module[]} */
				([last(chunkGraph.getChunkEntryModulesIterable(chunk))]);
			if (mayCopyProtoKey(modules, moduleGraph, options.export)) {
				hash.update("proto");
			}
		}
		if (this.declare) {
			hash.update(this.declare);
		}
		hash.update(fullNameResolved.join("."));
		if (options.export) {
			hash.update(`${options.export}`);
		}
	}
}

module.exports = AssignLibraryPlugin;
