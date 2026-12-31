/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Sergey Melyukov @smelukov
*/

"use strict";

const {
	ConcatSource,
	OriginalSource,
	RawSource,
	ReplaceSource,
	SourceMapSource
} = require("webpack-sources");
const CssIcssExportDependency = require("../dependencies/css/CssIcssExportDependency");
const ModuleFilenameHelpers = require("../devtool/ModuleFilenameHelpers");
const { UsageState } = require("../graph/ExportsInfo");
const isDependencyKind = require("../graph/isDependencyKind");
const Generator = require("../module/Generator");
const {
	CSS_IMPORT_TYPE,
	CSS_TEXT_TYPE,
	CSS_TEXT_TYPES,
	CSS_TYPE,
	CSS_TYPES,
	JAVASCRIPT_AND_CSS_TEXT_TYPES,
	JAVASCRIPT_AND_CSS_TYPES,
	JAVASCRIPT_TYPE,
	JAVASCRIPT_TYPES,
	NO_TYPES
} = require("../module/ModuleSourceTypeConstants");
const { CSS_MODULE_TYPE } = require("../module/ModuleTypeConstants");
const NormalModule = require("../module/NormalModule");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const InitFragment = require("../template/InitFragment");
const Template = require("../template/Template");
const { getPresentKinds } = require("../template/TemplatedPathPlugin");

const { encodeMappings } = require("../util/createMappings");
const {
	contextifySourceUrl,
	makePathsAbsolute,
	toFilenameSafeName,
	toJsStringLiteral
} = require("../util/identifier");
const PropertyName = require("../util/property");
const {
	PUBLIC_PATH_FULL_HASH,
	escapeReservedNames,
	walkFullHashPlaceholders
} = require("../util/publicPathPlaceholder");
const { runtimeToString } = require("../util/runtime");
const CssModulesPlugin = require("./CssModulesPlugin");
const getImportCycles = require("./getImportCycles");

// Avoids `type.split("/")[0]` allocation on the `getTypes` hot path.
const CSS_TYPE_PREFIX = `${CSS_TYPE}/`;

const URL_SCHEME_REGEXP = /^(?:data|https?):/;

const ZERO_BIGINT = BigInt(0);
const ONE_BIGINT = BigInt(1);
// The routes the merged walks enter a module again on before they settle for the first
const MAX_MERGED_ROUTES = 100000;

/** @import CssModule, { CssModuleBuildInfo, CssNormalModule } from "./CssModule.js" */
/** @import { Source, RawSourceMap } from "webpack-sources" */
/**
 * @import {
 * 	CssModuleGeneratorOptions, DevTool
 * } from "../../declarations/WebpackOptions.js"
 */
/** @import Compilation, { DependencyConstructor } from "../Compilation.js" */
/** @import CodeGenerationResults from "../module/CodeGenerationResults.js" */
/** @import Dependency from "../graph/Dependency.js" */
/**
 * @import {
 * 	CssData,
 * 	DependencyTemplateContext,
 * 	CssDependencyTemplateContext
 * } from "../template/DependencyTemplate.js"
 */
/** @import { GenerateContext, UpdateHashContext } from "../module/Generator.js" */
/**
 * @import Module, {
 * 	Built,
 * 	ConcatenationBailoutReasonContext,
 * 	SourceType,
 * 	SourceTypes
 * } from "../module/Module.js"
 */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import { KnownNormalModuleBuildInfo } from "../module/NormalModule.js" */
/** @import Hash from "../util/Hash.js" */
/** @import { ModuleFactoryCacheEntry } from "./CssModulesPlugin.js" */
/** @import { LineMappings } from "../util/createMappings.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */
/** @import { ChunkRenderContext } from "../javascript/JavascriptModulesPlugin.js" */

/** @typedef {{ line: number, column: number }} SourcePosition */
/** @typedef {Map<string, SourcePosition>} ExportLocsMap */

/**
 * Writes CSS text or an export value as a JavaScript string literal. Text
 * spelled like a reserved name of ESM output stays data (`\u0040` reads `@`).
 * @param {string} text the text
 * @returns {string} the string literal
 */
const toStringLiteral = (text) =>
	escapeReservedNames(toJsStringLiteral(text), "\\u0040");

/**
 * Build a v3 source map of a CSS module's export entries, one per line, back to
 * where its CSS writes each export.
 * @param {(SourcePosition | undefined)[]} entryLocs where each entry's export is written, by line
 * @param {string} cssContent original CSS source content
 * @param {string} sourceName source identifier to use in the map
 * @returns {RawSourceMap} a v3 RawSourceMap
 */
const buildExportsSourceMap = (entryLocs, cssContent, sourceName) => {
	/** @type {LineMappings[]} */
	const perLine = entryLocs.map((pos) =>
		pos === undefined
			? null
			: {
					generatedColumn: 0,
					sourceIndex: 0,
					// V3 source maps are 0-based; webpack `loc` lines are 1-based.
					originalLine: pos.line - 1,
					originalColumn: pos.column
				}
	);

	return {
		version: 3,
		file: "",
		sources: [sourceName],
		sourcesContent: [cssContent],
		names: [],
		mappings: encodeMappings(perLine)
	};
};

/**
 * The module type the JSDoc inherited from `Generator` names.
 * @typedef {CssNormalModule} TModule
 */

/**
 * The `@import` graph of one merged text/css-style-sheet render.
 * @typedef {object} MergedImportGraph
 * @property {ModuleGraph} moduleGraph module graph
 * @property {Map<TModule, TModule[]>} imports each module's merged imports, in import order
 * @property {Map<TModule, Set<number>>} composed the indexes of a module's imports that only compose from a module, needed at its first place alone
 * @property {Map<TModule, bigint>} sizes each module's expansion size
 * @property {Set<string>} sizePath the stylesheets on the path being measured, by identifier without conditions (cycle guard)
 * @property {Set<string>} path the stylesheets on the path being walked, by identifier without conditions (cycle guard)
 * @property {Map<TModule, Set<string> | null>=} firstPaths each composed module's path at its first place, `null` until the walk reaches it
 * @property {Map<Module, Set<Module>>=} cycles per importer, the imports that are cycles on every path from the merged module
 * @property {Map<TModule, Set<string>>=} routes with cycles, the routes each module was walked on, by the stylesheets on them
 * @property {number=} routeCount with cycles, how many routes were walked
 * @property {Map<string, number>=} components with cycles, the strongly connected component of each stylesheet on one, by identifier without conditions
 * @property {number=} sizeCount with cycles, how many sizes were measured for the path they were on
 */

/**
 * The nodes on a cycle reachable from a root, each with the strongly connected
 * component it is in, found with Tarjan's algorithm.
 * @template T
 * @param {T} root the root
 * @param {Map<T, Set<T>>} edges the nodes each one leads to
 * @returns {Map<T, number>} each node on a cycle, with its component
 */
const getCycleComponents = (root, edges) => {
	/** @type {Map<T, number>} */
	const index = new Map();
	/** @type {Map<T, number>} */
	const low = new Map();
	/** @type {T[]} */
	const open = [];
	/** @type {Set<T>} */
	const isOpen = new Set();
	/** @type {Map<T, number>} */
	const components = new Map();
	/** @type {Set<T>} */
	const none = new Set();
	/** @type {[T, Iterator<T>][]} */
	const stack = [];
	/**
	 * Starts walking a node.
	 * @param {T} node the node
	 */
	const enter = (node) => {
		low.set(node, index.size);
		index.set(node, index.size);
		open.push(node);
		isOpen.add(node);
		stack.push([node, (edges.get(node) || none).values()]);
	};
	enter(root);
	while (stack.length > 0) {
		const [node, iterator] = stack[stack.length - 1];
		const next = iterator.next();
		if (!next.done) {
			const target = next.value;
			if (!index.has(target)) {
				enter(target);
			} else if (isOpen.has(target)) {
				const targetIndex = /** @type {number} */ (index.get(target));
				if (targetIndex < /** @type {number} */ (low.get(node))) {
					low.set(node, targetIndex);
				}
			}
			continue;
		}
		stack.pop();
		const nodeLow = /** @type {number} */ (low.get(node));
		if (stack.length > 0) {
			const parent = stack[stack.length - 1][0];
			if (nodeLow < /** @type {number} */ (low.get(parent))) {
				low.set(parent, nodeLow);
			}
		}
		if (nodeLow !== index.get(node)) continue;
		const members = open.splice(open.lastIndexOf(node));
		for (const member of members) isOpen.delete(member);
		if (members.length > 1 || (edges.get(node) || none).has(node)) {
			for (const member of members) components.set(member, nodeLow);
		}
	}
	return components;
};

/**
 * Whether a stylesheet copy is one under conditions of an `@import` chain.
 * @param {CssModule} module the stylesheet
 * @returns {boolean} true when it has a layer, supports, media or inherited conditions
 */
const hasConditions = (module) =>
	module.cssLayer !== undefined ||
	Boolean(module.supports) ||
	Boolean(module.media) ||
	Boolean(module.inheritance);

/**
 * The other copies of an imported stylesheet that are on some path into its
 * importer: an import of a conditional copy is a cycle on the paths through
 * one of them, so it is only told per path.
 * @param {Module} importer the importing stylesheet
 * @param {CssModule} imported the imported copy
 * @param {ModuleGraph} moduleGraph the module graph
 * @returns {Module[]} the copies, none when the import is no cycle on any path
 */
const getCopiesOnPaths = (importer, imported, moduleGraph) => {
	if (!hasConditions(imported)) return [];
	const base = NormalModule.prototype.identifier.call(imported);
	/** @type {Module[]} */
	const copies = [];
	/** @type {Set<Module>} */
	const visited = new Set([importer]);
	/** @type {Module[]} */
	const queue = [importer];
	for (let i = 0; i < queue.length; i++) {
		for (const connection of moduleGraph.getIncomingConnections(queue[i])) {
			const origin = connection.originModule;
			if (
				!origin ||
				visited.has(origin) ||
				!origin.is("css") ||
				!connection.dependency ||
				!isDependencyKind(connection.dependency, "css-import")
			) {
				continue;
			}
			visited.add(origin);
			if (NormalModule.prototype.identifier.call(origin) === base) {
				if (origin !== imported) copies.push(origin);
			} else {
				queue.push(origin);
			}
		}
	}
	return copies;
};

/**
 * Per module graph, the stylesheets that import no copy under conditions,
 * directly or through others: no cycle check below them reads a copy.
 * @type {WeakMap<ModuleGraph, WeakSet<Module>>}
 */
const withoutConditionalImports = new WeakMap();

/**
 * Whether a `style` import cycle check names a stylesheet copy: as the copy
 * whose import is checked, or as a copy on a path to such an import.
 * @param {CssModule} module the stylesheet
 * @param {ModuleGraph} moduleGraph the module graph
 * @returns {boolean} true when the check requires or reads the module
 */
const isInRuntimeCycleCheck = (module, moduleGraph) => {
	for (const connection of moduleGraph.getIncomingConnections(module)) {
		const origin = connection.originModule;
		if (
			origin &&
			connection.dependency &&
			isDependencyKind(connection.dependency, "css-import") &&
			getCopiesOnPaths(origin, module, moduleGraph).length > 0
		) {
			return true;
		}
	}
	let free = withoutConditionalImports.get(moduleGraph);
	if (free === undefined) {
		withoutConditionalImports.set(moduleGraph, (free = new WeakSet()));
	}
	if (free.has(module)) return false;
	const base = NormalModule.prototype.identifier.call(module);
	// The check reads a copy reached before another copy of the module; the
	// walk goes past those too, so what it saw is known to hold no copy at all.
	/** @type {Set<Module>} */
	const visited = new Set([module]);
	/** @type {Set<Module>} */
	const beyond = new Set();
	/** @type {[Module, boolean][]} */
	const queue = [[module, true]];
	let sawConditions = false;
	for (let i = 0; i < queue.length; i++) {
		const [current, before] = queue[i];
		for (const connection of moduleGraph.getOutgoingConnections(current)) {
			const target = connection.module;
			if (
				!target ||
				free.has(target) ||
				!target.is("css") ||
				!connection.dependency ||
				!isDependencyKind(connection.dependency, "css-import")
			) {
				continue;
			}
			const conditional = hasConditions(target);
			if (conditional) sawConditions = true;
			const same = NormalModule.prototype.identifier.call(target) === base;
			if (before && same && conditional) return true;
			const next = before && !same;
			if (
				next ? visited.has(target) : beyond.has(target) || visited.has(target)
			) {
				continue;
			}
			(next ? visited : beyond).add(target);
			queue.push([target, next]);
		}
	}
	if (!sawConditions) {
		for (const seen of visited) free.add(seen);
		for (const seen of beyond) free.add(seen);
	}
	return false;
};

/**
 * Whether an HTML page reads a CSS module's names: a `<style module>` body or
 * a linked stylesheet the page rewrites its `class` and `id` with.
 * @param {Module} module the CSS module
 * @param {ModuleGraph} moduleGraph the module graph
 * @returns {boolean} true when a page reads the module's names
 */
const isReadByHtmlPage = (module, moduleGraph) => {
	for (const connection of moduleGraph.getIncomingConnections(module)) {
		const { dependency } = connection;
		if (dependency === null) continue;
		if (
			isDependencyKind(dependency, "html-css-module") ||
			(isDependencyKind(dependency, "html-inline-style") &&
				dependency.cssModule)
		) {
			return true;
		}
	}
	return false;
};

/**
 * Fills `output.devtoolNamespace` for a map inlined into generated code. No chunk
 * is rendered yet, so the runtime stands for it and hashes stay as they are.
 * @param {Compilation} compilation the compilation
 * @param {RuntimeSpec} runtime the runtime the code is generated for
 * @returns {string} the namespace
 */
const getInlineMapNamespace = (compilation, runtime) => {
	const namespace = compilation.options.output.devtoolNamespace || "";
	const presentKinds = getPresentKinds(namespace);
	if (
		runtime === undefined ||
		presentKinds.has("chunkhash") ||
		presentKinds.has("contenthash")
	) {
		return compilation.getAssetPath(namespace, {});
	}
	const name = toFilenameSafeName(runtimeToString(runtime));
	return compilation.getAssetPath(namespace, {
		chunk: { id: name, name, hash: "" }
	});
};

/**
 * @extends {Generator<TModule>}
 */
class CssGenerator extends Generator {
	/**
	 * Creates an instance of CssGenerator.
	 * @param {CssModuleGeneratorOptions} options options
	 * @param {ModuleGraph} moduleGraph the module graph
	 */
	constructor(options, moduleGraph) {
		super();
		/** @type {CssModuleGeneratorOptions} */
		this.options = options;
		/** @type {boolean | undefined} */
		this._exportsOnly = options.exportsOnly;
		/** @type {boolean | undefined} */
		this._esModule = options.esModule;
		/** @type {ModuleGraph} */
		this._moduleGraph = moduleGraph;
		/** @type {WeakMap<Source, ModuleFactoryCacheEntry>} */
		this._moduleFactoryCache = new WeakMap();
		const localIdentName = options.localIdentName;
		// Detect hash placeholders via the canonical template parser so this stays
		// in sync with `interpolate`'s grammar.
		const isFn = typeof localIdentName === "function";
		const kinds =
			typeof localIdentName === "string"
				? getPresentKinds(localIdentName)
				: undefined;
		/** @type {boolean} */
		this._localIdentNeedsHash =
			isFn ||
			(kinds !== undefined && (kinds.has("fullhash") || kinds.has("hash")));
		/** @type {boolean} */
		this._localIdentNeedsContentHash =
			isFn || (kinds !== undefined && kinds.has("contenthash"));
	}

	/**
	 * Returns the reason this module cannot be concatenated, when one exists.
	 * @param {Built<TModule>} module module for which the bailout reason should be determined
	 * @param {ConcatenationBailoutReasonContext} context context
	 * @returns {string | undefined} reason why this module can't be concatenated, undefined when it can be concatenated
	 */
	getConcatenationBailoutReason(module, context) {
		if (!this._esModule) {
			return "Module is not an ECMAScript module";
		}
		// The check that an import of a copy is no cycle requires the copy, and
		// reads whether its ancestor copy is loaded: both must be modules of their own.
		const cssModule = /** @type {CssModule} */ (module);
		if (
			cssModule.exportType === "style" &&
			isInRuntimeCycleCheck(cssModule, context.moduleGraph)
		) {
			return "Its @import can be a cycle, which is checked when it runs";
		}

		return undefined;
	}

	/**
	 * Processes the provided module.
	 * @param {Dependency} dependency the dependency to generate
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext & { cssData: CssData, type: string }} templateContext the template context (shared across all dependencies of the module)
	 * @returns {void}
	 */
	sourceDependency(dependency, source, templateContext) {
		const constructor =
			/** @type {DependencyConstructor} */
			(dependency.constructor);
		const template = templateContext.dependencyTemplates.get(constructor);
		if (!template) {
			throw new Error(
				`No template for dependency: ${dependency.constructor.name}`
			);
		}

		template.apply(dependency, source, templateContext);
	}

	/**
	 * Processes the provided module.
	 * @param {TModule} module the module to generate
	 * @param {InitFragment<GenerateContext>[]} initFragments mutable list of init fragments
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {GenerateContext & { cssData: CssData }} generateContext the generateContext
	 * @returns {void}
	 */
	sourceModule(module, initFragments, source, generateContext) {
		// Only `dependency` varies across `template.apply` calls, so one context
		// (and one lazy `chunkInitFragments` getter) serves the whole module.
		/** @type {InitFragment<ChunkRenderContext>[] | undefined} */
		let chunkInitFragments;
		/** @type {CssDependencyTemplateContext} */
		const templateContext = {
			runtimeTemplate: generateContext.runtimeTemplate,
			dependencyTemplates: generateContext.dependencyTemplates,
			moduleGraph: generateContext.moduleGraph,
			chunkGraph: generateContext.chunkGraph,
			module,
			runtime: generateContext.runtime,
			runtimeRequirements: generateContext.runtimeRequirements,
			concatenationScope: generateContext.concatenationScope,
			getData: generateContext.getData,
			codeGenerationResults:
				/** @type {CodeGenerationResults} */
				(generateContext.codeGenerationResults),
			initFragments,
			cssData: generateContext.cssData,
			type: generateContext.type,
			get chunkInitFragments() {
				if (!chunkInitFragments) {
					const data =
						/** @type {NonNullable<GenerateContext["getData"]>} */
						(generateContext.getData)();
					chunkInitFragments = data.get("chunkInitFragments");
					if (!chunkInitFragments) {
						chunkInitFragments = [];
						data.set("chunkInitFragments", chunkInitFragments);
					}
				}

				return chunkInitFragments;
			}
		};

		for (const dependency of module.dependencies) {
			this.sourceDependency(dependency, source, templateContext);
		}

		if (module.presentationalDependencies !== undefined) {
			for (const dependency of module.presentationalDependencies) {
				this.sourceDependency(dependency, source, templateContext);
			}
		}
	}

	/**
	 * Generates generated code for this runtime module.
	 * @param {Built<TModule>} module module for which the code should be generated
	 * @param {GenerateContext} generateContext context for generate
	 * @returns {Source | null} generated code
	 */
	generate(module, generateContext) {
		const exportType = /** @type {CssModule} */ (module).exportType || "link";
		const { buildInfo, buildMeta } = module;
		const source = new ReplaceSource(
			generateContext.type === JAVASCRIPT_TYPE && exportType === "link"
				? new RawSource("")
				: /** @type {Source} */ (module.originalSource())
		);
		/** @type {InitFragment<GenerateContext>[]} */
		const initFragments = [];
		/** @type {CssData} */
		const cssData = {
			esModule: /** @type {boolean} */ (this._esModule),
			exports: new Map(),
			// Read only to map the exports code back to the CSS, so a build that
			// asks for no source map neither fills nor keeps it.
			exportLocs:
				generateContext.type === JAVASCRIPT_TYPE &&
				(module.useSourceMap || module.useSimpleSourceMap)
					? new Map()
					: undefined,
			// A CSS module's names, for an HTML page whose `class` and `id` name them;
			// kept only for a sheet a page reads, from this module's code generation data.
			locals:
				generateContext.type !== JAVASCRIPT_TYPE &&
				buildMeta.isCssModule &&
				generateContext.getData &&
				isReadByHtmlPage(module, generateContext.moduleGraph)
					? new Map()
					: undefined
		};

		// One data map serves every source type of the module, so a CSS type
		// generated earlier that wrote a placeholder keeps its answer.
		if (generateContext.getData) {
			const data = generateContext.getData();
			if (!data.has("cssPublicPathPlaceholders")) {
				data.set("cssPublicPathPlaceholders", false);
			}
			if (!data.has("cssRelativeUrls")) data.set("cssRelativeUrls", false);
		}

		this.sourceModule(module, initFragments, source, {
			...generateContext,
			cssData
		});

		if (cssData.locals !== undefined) {
			/** @type {NonNullable<GenerateContext["getData"]>} */
			(generateContext.getData)().set("cssLocals", cssData.locals);
		}

		switch (generateContext.type) {
			case JAVASCRIPT_TYPE: {
				const compilation = generateContext.runtimeTemplate.compilation;
				const devtool = compilation.options.devtool;
				const isCssModule = buildMeta.isCssModule;
				const { exportLocs } = cssData;
				const cssOriginal =
					exportLocs !== undefined && exportLocs.size > 0
						? module.originalSource()
						: null;
				/**
				 * Context-relative identifier, like `NormalModule.createSource` - so
				 * `SourceMapDevToolPlugin` can match the module and apply the devtool
				 * filename template instead of leaking this raw name.
				 * @returns {string} the module's name in source maps
				 */
				const getSourceName = () =>
					contextifySourceUrl(
						compilation.options.context,
						module.identifier(),
						compilation.compiler.root
					);
				// The map covers the export entries alone, written where they are
				// known, so every other part is added without its own mappings.
				/**
				 * Drops a part's own mappings where the exports are mapped.
				 * @param {Source} part a part of the code
				 * @returns {Source} the part, without mappings where the exports are mapped
				 */
				const unmapped = (part) =>
					cssOriginal ? new RawSource(part.source()) : part;
				let exportsMapped = false;

				const generateContentCode = () => {
					switch (exportType) {
						case "style": {
							const rendered = this._renderCss(module, generateContext);
							if (!rendered) return "";
							const cssSource = this._renderEmbeddedSource(
								rendered,
								module,
								generateContext
							);

							generateContext.runtimeRequirements.add(
								RuntimeGlobals.cssInjectStyle
							);

							const moduleId = generateContext.chunkGraph.getModuleId(module);

							if (generateContext.concatenationScope) {
								return new ConcatSource(
									`__webpack_css_styles__.push([${toJsStringLiteral(moduleId)}, `,
									this._cssToJsLiteral(cssSource, devtool, generateContext),
									"]);"
								);
							}

							return new ConcatSource(
								`${RuntimeGlobals.cssInjectStyle}(${toJsStringLiteral(
									moduleId
								)}, `,
								this._cssToJsLiteral(cssSource, devtool, generateContext),
								");"
							);
						}

						default:
							return "";
					}
				};
				/**
				 * The content part, without its mappings where the exports are mapped.
				 * @returns {string | Source} the content part
				 */
				const unmappedContentCode = () => {
					const content = generateContentCode();
					return typeof content === "string" ? content : unmapped(content);
				};
				const generateImportCode = () => {
					switch (exportType) {
						case "style": {
							return this._generateImportExpressions(module, generateContext)
								.map((expr) => `${expr};`)
								.join("\n");
						}
						default:
							return "";
					}
				};
				const generateExportCode = () => {
					/**
					 * Generates js default export.
					 * @returns {Source | null} the default export
					 */
					const generateJSDefaultExport = () => {
						switch (exportType) {
							case "text": {
								return this._generateCssText(module, generateContext, true);
							}
							case "css-style-sheet": {
								const rt = generateContext.runtimeTemplate;
								const fnPrefix = rt.supportsArrowFunction()
									? "() => {\n"
									: "function() {\n";
								const constOrVar = rt.renderConst();
								const fallback =
									"{ cssText: css, replaceSync: function(value) { this.cssText = value; } }";
								if (rt.compilation.compiler.platform.node === true) {
									return new ConcatSource(
										`(${fnPrefix}${constOrVar} css = `,
										this._generateCssText(module, generateContext, true),
										`;\nreturn ${fallback};\n})()`
									);
								}
								if (rt.isUniversalTarget()) {
									return new ConcatSource(
										`(${fnPrefix}${constOrVar} css = `,
										this._generateCssText(module, generateContext, true),
										`;\nif (typeof CSSStyleSheet === 'undefined') return ${fallback};\n${constOrVar} sheet = new CSSStyleSheet();\nsheet.replaceSync(css);\nreturn sheet;\n})()`
									);
								}
								return new ConcatSource(
									`(${fnPrefix}${constOrVar} sheet = new CSSStyleSheet();\nsheet.replaceSync(`,
									this._generateCssText(module, generateContext, true),
									");\nreturn sheet;\n})()"
								);
							}
							default:
								return null;
						}
					};

					/** @type {Source | null} */
					const defaultExport = generateJSDefaultExport();

					buildInfo.cssData = cssData;

					// Required for HMR
					if (module.hot) {
						generateContext.runtimeRequirements.add(RuntimeGlobals.module);
					}

					if (!defaultExport && cssData.exports.size === 0 && !isCssModule) {
						return new RawSource("");
					}

					const exportsInfo =
						generateContext.moduleGraph.getExportsInfo(module);

					/**
					 * @param {string} name export name
					 * @returns {string | false} used export name when the export is referenced
					 */
					const getUsedExportName = (name) =>
						/** @type {string | false} */ (
							exportsInfo
								.getExportInfo(name)
								.getUsedName(name, generateContext.runtime)
						);

					if (generateContext.concatenationScope) {
						const source = new ConcatSource();
						/** @type {Set<string>} */
						const usedIdentifiers = new Set();
						const { RESERVED_IDENTIFIER } = PropertyName;

						if (defaultExport) {
							const usedName = getUsedExportName("default");
							if (usedName) {
								let identifier = Template.toIdentifier(usedName);
								if (RESERVED_IDENTIFIER.has(identifier)) {
									identifier = `_${identifier}`;
								}
								usedIdentifiers.add(identifier);
								generateContext.concatenationScope.registerExport(
									"default",
									identifier
								);
								source.add(
									`${generateContext.runtimeTemplate.renderConst()} ${identifier} = `
								);
								source.add(defaultExport);
								source.add(";\n");
							}
						}

						for (const [name, v] of cssData.exports) {
							const usedName = getUsedExportName(name);
							let identifier = Template.toIdentifier(usedName || name);
							if (RESERVED_IDENTIFIER.has(identifier)) {
								identifier = `_${identifier}`;
							}
							let i = 0;
							while (usedIdentifiers.has(identifier)) {
								identifier = Template.toIdentifier(name + i);
								i += 1;
							}
							usedIdentifiers.add(identifier);
							generateContext.concatenationScope.registerExport(
								name,
								identifier
							);
							source.add(
								`${generateContext.runtimeTemplate.renderConst()} ${identifier} = ${toStringLiteral(
									v
								)};\n`
							);
						}
						return source;
					}

					const needNsObj =
						this._esModule &&
						exportsInfo.otherExportsInfo.getUsed(generateContext.runtime) !==
							UsageState.Unused;

					// Should be after `concatenationScope` to allow module inlining
					generateContext.runtimeRequirements.add(RuntimeGlobals.module);

					const defaultUsedName = defaultExport
						? getUsedExportName("default")
						: false;

					/** @type {string[]} */
					const exportEntries = [];
					/** @type {(SourcePosition | undefined)[]} */
					const entryLocs = [];
					// Without computed keys a `__proto__` export is defined after the literal.
					/** @type {string | undefined} */
					let protoValue;
					const computedKeys =
						generateContext.runtimeTemplate.supportsComputedPropertyKey();
					for (const [name, v] of cssData.exports) {
						const exportKey = getUsedExportName(name) || name;
						if (exportKey === "__proto__" && !computedKeys) {
							protoValue = toStringLiteral(v);
							continue;
						}
						exportEntries.push(
							`\t${PropertyName.quotedPropertyName(
								exportKey
							)}: ${toStringLiteral(v)}`
						);
						if (cssOriginal) {
							entryLocs.push(
								/** @type {ExportLocsMap} */ (exportLocs).get(exportKey)
							);
						}
					}

					// Importers read `exports` itself as the default of a module
					// without named exports, and `exports[usedName]` otherwise.
					if (
						defaultExport &&
						buildMeta.exportsType === "default" &&
						exportEntries.length === 0 &&
						protoValue === undefined
					) {
						return new ConcatSource(
							`${module.moduleArgument}.exports = `,
							unmapped(defaultExport)
						);
					}

					if (needNsObj) {
						generateContext.runtimeRequirements.add(
							RuntimeGlobals.makeNamespaceObject
						);
					}

					const result = new ConcatSource();
					result.add(
						`${needNsObj ? `${RuntimeGlobals.makeNamespaceObject}(` : ""}${
							module.moduleArgument
						}.exports = {\n`
					);

					if (defaultUsedName) {
						result.add(`\t${JSON.stringify(defaultUsedName)}: `);
						result.add(unmapped(/** @type {Source} */ (defaultExport)));
						if (exportEntries.length > 0) {
							result.add(",\n");
						}
					}

					if (exportEntries.length > 0) {
						const entries = exportEntries.join(",\n");
						if (cssOriginal) {
							exportsMapped = true;
							const sourceName = getSourceName();
							// The line break joins the mapped part, which then ends no line early.
							result.add(
								new SourceMapSource(
									`${entries}\n`,
									sourceName,
									buildExportsSourceMap(
										entryLocs,
										/** @type {string} */ (cssOriginal.source()),
										sourceName
									)
								)
							);
						} else {
							result.add(entries);
						}
					}

					result.add(`${exportsMapped ? "" : "\n"}}${needNsObj ? ")" : ""};`);
					if (protoValue !== undefined) {
						result.add(
							`\n${PropertyName.defineOwnProtoProperty(
								`${module.moduleArgument}.exports`,
								protoValue
							)};`
						);
					}
					return result;
				};

				const codeParts = this._exportsOnly
					? [generateExportCode()]
					: [generateImportCode(), unmappedContentCode(), generateExportCode()];

				const source = new ConcatSource();
				for (const part of codeParts) {
					if (part) {
						source.add(part);
						source.add("\n");
					}
				}
				if (
					exportType === "link" &&
					!isCssModule &&
					cssData.exports.size === 0
				) {
					return source;
				}

				if (exportsMapped) return source;
				const generatedJs = /** @type {string} */ (source.source());
				const sourceName = getSourceName();
				if (cssOriginal) {
					return new SourceMapSource(
						generatedJs,
						sourceName,
						buildExportsSourceMap(
							[],
							/** @type {string} */ (cssOriginal.source()),
							sourceName
						)
					);
				}
				return new OriginalSource(generatedJs, sourceName);
			}
			case CSS_TYPE: {
				if (!this._exportsOnly && exportType === "link") {
					generateContext.runtimeRequirements.add(RuntimeGlobals.hasCssModules);
				}

				return InitFragment.addToSource(source, initFragments, generateContext);
			}
			case CSS_TEXT_TYPE:
				return this._generateCssText(module, generateContext, false);
			default:
				return null;
		}
	}

	/**
	 * Generates fallback output for the provided error condition.
	 * @param {Error} error the error
	 * @param {Built<TModule>} module module for which the code should be generated
	 * @param {GenerateContext} generateContext context for generate
	 * @returns {Source | null} generated code
	 */
	generateError(error, module, generateContext) {
		switch (generateContext.type) {
			case JAVASCRIPT_TYPE: {
				return new RawSource(
					Generator.throwBuildErrorCode(
						error,
						undefined,
						generateContext.runtimeTemplate.requestShortener
					)
				);
			}
			case CSS_TYPE: {
				const message = Generator.buildErrorMessage(
					error,
					generateContext.runtimeTemplate.requestShortener
				);

				// A `*/` in the message would end the comment early.
				return new RawSource(`/**\n ${message.replace(/\*\//g, "* /")} \n**/`);
			}
			default:
				return null;
		}
	}

	/**
	 * Whether the code generated for a source type can map back to the module's source.
	 * @param {TModule} module the module
	 * @param {SourceType} type source type
	 * @returns {boolean} false when a source map from a loader has nothing to apply to
	 */
	canMapSource(module, type) {
		if (type === JAVASCRIPT_TYPE) {
			const { exportType, buildMeta } = /** @type {CssModule} */ (module);

			// A linked sheet puts only its exports in JavaScript, and only CSS modules have them
			return (
				(exportType !== undefined && exportType !== "link") ||
				Boolean(buildMeta && buildMeta.isCssModule)
			);
		}

		if (type !== CSS_TEXT_TYPE) return true;

		// An HTML page writes the text without a map, JavaScript importing it,
		// even through other sheets, maps it.
		/** @type {Set<Module>} */
		const sheets = new Set([module]);

		for (const sheet of sheets) {
			for (const {
				dependency,
				originModule
			} of this._moduleGraph.getIncomingConnections(sheet)) {
				if (
					!originModule ||
					!dependency ||
					!isDependencyKind(dependency, "css-import")
				) {
					continue;
				}
				if (originModule.getSourceTypes().has(JAVASCRIPT_TYPE)) return true;
				sheets.add(originModule);
			}
		}

		return false;
	}

	/**
	 * Returns the source types available for this module.
	 * @param {TModule} module fresh module
	 * @returns {SourceTypes} available types (do not mutate)
	 */
	getTypes(module) {
		const exportType = /** @type {CssModule} */ (module).exportType || "link";
		if (exportType === "style") {
			return JAVASCRIPT_TYPES;
		}

		let hasJs = false;
		let hasCssText = false;
		// Uncached per call (#20800) - the common link case stops scanning once
		// js is seen; `hasCssText` only matters for exports-only / non-link.
		const needsCssText = this._exportsOnly || exportType !== "link";
		const connections = this._moduleGraph.getIncomingConnections(module);

		for (const connection of connections) {
			if (hasJs && (hasCssText || !needsCssText)) break;
			if (
				exportType === "link" &&
				connection.dependency !== null &&
				isDependencyKind(connection.dependency, "css-import")
			) {
				continue;
			}

			if (
				connection.dependency !== null &&
				isDependencyKind(connection.dependency, "esm-side-effect-import")
			) {
				continue;
			}

			// A page reading a linked stylesheet's names asks for no output.
			if (
				connection.dependency !== null &&
				isDependencyKind(connection.dependency, "html-css-module")
			) {
				continue;
			}

			// HTML inline styles consume CSS_TEXT_TYPE directly.
			if (
				connection.dependency &&
				(connection.dependency.category === "html-style" ||
					connection.dependency.category === "html-module-style" ||
					connection.dependency.category === "html-style-attribute")
			) {
				hasCssText = true;
				continue;
			}

			if (!connection.originModule) {
				continue;
			}

			const originType = connection.originModule.type;
			// `css` is the type of a stylesheet an HTML page holds inline
			if (
				originType !== CSS_MODULE_TYPE &&
				!originType.startsWith(CSS_TYPE_PREFIX)
			) {
				hasJs = true;
			} else {
				const originModule = /** @type {CssModule} */ connection.originModule;
				const originExportType =
					/** @type {CssModule} */ (originModule).exportType || "link";
				const mergesText =
					originExportType === "text" || originExportType === "css-style-sheet";
				// a `text` / `css-style-sheet` module renders what it composes from
				// into its own text, without running it
				if (
					mergesText &&
					connection.dependency !== null &&
					isDependencyKind(connection.dependency, "css-icss-import")
				) {
					continue;
				}
				// and the text of a `text` / `css-style-sheet` sheet it `@import`s
				if (
					mergesText &&
					(exportType === "text" || exportType === "css-style-sheet") &&
					connection.dependency !== null &&
					isDependencyKind(connection.dependency, "css-import")
				) {
					hasCssText = true;
					continue;
				}
				if (originExportType !== "link") {
					hasJs = true;
				}
			}
		}
		if (this._exportsOnly || exportType !== "link") {
			if (hasJs && hasCssText) return JAVASCRIPT_AND_CSS_TEXT_TYPES;
			if (hasJs) return JAVASCRIPT_TYPES;
			if (hasCssText) return CSS_TEXT_TYPES;
			return NO_TYPES;
		}
		if (hasJs) {
			return JAVASCRIPT_AND_CSS_TYPES;
		}
		return CSS_TYPES;
	}

	/**
	 * @returns {boolean} whether getTypes() depends on the module's incoming connections
	 */
	getTypesDependOnIncomingConnections() {
		return true;
	}

	/**
	 * The modules whose names, or for a merged text whose rules, are written into the module's own code, directly or through others.
	 * @param {TModule} module the module
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {Iterable<Module>} the other modules
	 */
	_getInlinedModules(module, moduleGraph) {
		const { exportType } = /** @type {CssModule} */ (module);
		if (exportType !== "text" && exportType !== "css-style-sheet") {
			return CssIcssExportDependency.Template.resolveModules(
				moduleGraph,
				/** @type {CssModule} */ (module)
			);
		}
		/** @type {Set<Module>} */
		const visited = new Set([module]);
		for (const current of visited) {
			for (const dep of current.dependencies) {
				if (!isDependencyKind(dep, "css-import")) continue;
				const imported = moduleGraph.getModule(dep);
				if (imported) visited.add(imported);
			}
		}
		visited.delete(module);
		return visited;
	}

	/**
	 * Keys the ids of the other modules the generated code is written with, when it reaches some only through others.
	 * @param {TModule} module the module
	 * @param {ChunkGraph} chunkGraph chunk graph
	 * @returns {string | undefined} the key, or undefined when only the direct references matter
	 */
	getReferencedModuleIdsKey(module, chunkGraph) {
		const { moduleGraph } = chunkGraph;
		let key = "";
		for (const inlined of this._getInlinedModules(module, moduleGraph)) {
			key += `|${chunkGraph.getModuleId(inlined)}`;
		}
		// The copies a `style` import checks for are on paths into the module
		if (/** @type {CssModule} */ (module).exportType === "style") {
			for (const dep of module.dependencies) {
				if (!isDependencyKind(dep, "css-import")) continue;
				const imported = moduleGraph.getModule(dep);
				if (!imported || !imported.is("css")) continue;
				for (const copy of getCopiesOnPaths(module, imported, moduleGraph)) {
					key += `|copy=${chunkGraph.getModuleId(copy)}`;
				}
			}
		}
		return key === "" ? undefined : key;
	}

	/**
	 * Returns the estimated size for the requested source type.
	 * @param {TModule} module the module
	 * @param {SourceType=} type source type
	 * @returns {number} estimate size of the module
	 */
	getSize(module, type) {
		switch (type) {
			case JAVASCRIPT_TYPE: {
				const { buildInfo, buildMeta } = /** @type {Built<CssNormalModule>} */ (
					module
				);
				const cssData = buildInfo.cssData;
				if (!cssData) {
					return 42;
				}
				if (cssData.exports.size === 0) {
					if (buildMeta.isCssModule) {
						return 42;
					}
					return 0;
				}
				// `JSON.stringify({...exports}).length` computed entry-wise, without
				// materializing the object or the full string.
				let length = 2 + (cssData.exports.size - 1);
				for (const [key, value] of cssData.exports) {
					length +=
						JSON.stringify(key).length + 1 + JSON.stringify(value).length;
				}

				return length + 42;
			}
			case CSS_TEXT_TYPE:
			case CSS_TYPE:
			default: {
				const originalSource = module.originalSource();

				if (!originalSource) {
					return 0;
				}

				return originalSource.size();
			}
		}
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash that will be modified
	 * @param {UpdateHashContext<TModule>} updateHashContext context for updating hash
	 */
	updateHash(hash, { module, chunkGraph, runtime, runtimeTemplate }) {
		hash.update(/** @type {boolean} */ (this._esModule).toString());
		hash.update(/** @type {boolean} */ (this._exportsOnly).toString());
		// Whether the names are kept for a page changes the code generation data.
		if (
			runtimeTemplate &&
			/** @type {Built<CssNormalModule>} */ (module).buildMeta.isCssModule &&
			isReadByHtmlPage(module, runtimeTemplate.compilation.moduleGraph)
		) {
			hash.update("|html-names");
		}
		// Only a module embedded in JS gets an inlined map, which varies on devtool
		// and its filename options without changing the source. `String`: templates
		// may be functions.
		const exportType = /** @type {CssModule} */ (module).exportType || "link";
		if (runtimeTemplate && exportType !== "link") {
			// What a tap varies on has to reach the key, or a changed option replays.
			runtimeTemplate.compilation.hooks.embeddedSourceHash.call(module, hash);
			const { compilation } = runtimeTemplate;
			const devtool = compilation.options.devtool;
			const outputOptions = compilation.options.output;
			hash.update(
				`|${typeof devtool === "string" ? devtool : ""}|${getInlineMapNamespace(
					compilation,
					runtime
				)}|${String(
					outputOptions.devtoolModuleFilenameTemplate || ""
				)}|${String(outputOptions.devtoolFallbackModuleFilenameTemplate || "")}`
			);
		}
		// What is written here from other modules changes with their builds and ids.
		const ids = this.getReferencedModuleIdsKey(module, chunkGraph);
		if (ids !== undefined) hash.update(ids);
		for (const inlined of this._getInlinedModules(
			module,
			chunkGraph.moduleGraph
		)) {
			// An external stylesheet in a merged text has no build hash
			if (exportType === "text" || exportType === "css-style-sheet") {
				hash.update(`|${inlined.identifier()}`);
			}
			const buildInfo =
				/** @type {KnownNormalModuleBuildInfo | undefined} */
				(inlined.buildInfo);
			if (buildInfo && buildInfo.hash) hash.update(`|${buildInfo.hash}`);
		}
	}

	/**
	 * Resolve the effective `@charset` by walking text imports.
	 * @param {TModule} module the module
	 * @param {ModuleGraph} moduleGraph module graph
	 * @param {WeakSet<NormalModule>=} visited cycle guard
	 * @returns {string | undefined} the effective charset
	 */
	_getEffectiveCharset(module, moduleGraph, visited = new WeakSet()) {
		if (!module || visited.has(module)) return undefined;
		const exportType = /** @type {CssModule} */ (module).exportType;
		if (exportType !== "text" && exportType !== "css-style-sheet") {
			return undefined;
		}
		visited.add(module);
		const own = module.buildInfo && module.buildInfo.charset;
		if (own !== undefined) return own;
		if (exportType !== "text") return undefined;
		for (const dep of module.dependencies) {
			if (isDependencyKind(dep, "css-import")) {
				const depModule = /** @type {Built<CssNormalModule>} */ (
					moduleGraph.getModule(dep)
				);
				const inherited = this._getEffectiveCharset(
					depModule,
					moduleGraph,
					visited
				);
				if (inherited !== undefined) return inherited;
			}
		}
		return undefined;
	}

	/**
	 * Generate JS expressions for `@import` side effects (`style` exportType only).
	 * @param {TModule} module the module to generate CSS text for
	 * @param {GenerateContext} generateContext the generate context
	 * @returns {string[]} JS expressions, one per `@import` dependency
	 */
	_generateImportExpressions(module, generateContext) {
		const { moduleGraph, concatenationScope } = generateContext;
		/** @type {string[]} */
		const parts = [];

		for (const dep of module.dependencies) {
			if (!isDependencyKind(dep, "css-import")) continue;
			const depModule = /** @type {Built<CssModule>} */ (
				moduleGraph.getModule(dep)
			);
			// Only a stylesheet injects styles; requiring any other module would
			// evaluate it. A concatenation root stands in for the one resolved.
			const resolvedModule = moduleGraph.getResolvedModule(dep);
			if (!depModule || !resolvedModule || !resolvedModule.is("css")) continue;
			if (concatenationScope && concatenationScope.isModuleInScope(depModule)) {
				continue;
			}
			const expr = generateContext.runtimeTemplate.moduleExports({
				module: depModule,
				chunkGraph: generateContext.chunkGraph,
				request: depModule.userRequest,
				weak: false,
				runtimeRequirements: generateContext.runtimeRequirements
			});
			// Shared by every path, so whether the import is a cycle is told when it
			// runs: it is while a copy of the stylesheet is still being evaluated.
			/** @type {string[]} */
			const checks = [];
			for (const ancestor of getCopiesOnPaths(module, depModule, moduleGraph)) {
				const id = generateContext.chunkGraph.getModuleId(ancestor);
				if (id === null) continue;
				const cached = `${RuntimeGlobals.moduleCache}[${toJsStringLiteral(id)}]`;
				checks.push(`(!${cached} || ${cached}.loaded)`);
			}
			if (checks.length > 0) {
				generateContext.runtimeRequirements.add(RuntimeGlobals.moduleCache);
				generateContext.runtimeRequirements.add(RuntimeGlobals.moduleLoaded);
				parts.push(`${checks.join(" && ")} && ${expr}`);
			} else {
				parts.push(expr);
			}
		}

		return parts;
	}

	/**
	 * Get the `@import`'d modules (text/css-style-sheet only) a module merges, in import order.
	 * @param {TModule} module the module whose imports to list
	 * @param {MergedImportGraph} graph the import graph being merged
	 * @returns {TModule[]} the imported modules, repeats included
	 */
	_getMergedImports(module, graph) {
		let imports = graph.imports.get(module);
		if (imports !== undefined) return imports;
		imports = [];
		/** @type {Set<TModule> | undefined} */
		let composedModules;
		/** @type {Set<number> | undefined} */
		let composed;
		const skipped = graph.cycles && graph.cycles.get(module);
		for (const dep of module.dependencies) {
			if (!isDependencyKind(dep, "css-import")) continue;
			const depModule = /** @type {Built<CssModule>} */ (
				graph.moduleGraph.getModule(dep)
			);
			if (!depModule) continue;
			const depExportType = depModule.exportType;
			if (depExportType !== "text" && depExportType !== "css-style-sheet") {
				continue;
			}
			if (skipped !== undefined && skipped.has(depModule)) continue;
			// each `composes` / `@value` reference is a dependency, but its
			// module's rules are needed once, unlike a repeated `@import`
			if (isDependencyKind(dep, "css-icss-import")) {
				if (composedModules === undefined) {
					composedModules = new Set();
					composed = new Set();
				}
				if (composedModules.has(depModule)) continue;
				composedModules.add(depModule);
				/** @type {Set<number>} */ (composed).add(imports.length);
			}
			imports.push(depModule);
		}
		if (composed !== undefined) graph.composed.set(module, composed);
		graph.imports.set(module, imports);
		return imports;
	}

	/**
	 * The imports a module's merged text skips: those of a stylesheet that every
	 * path from the module to the importer already passes through a copy of.
	 * @param {TModule} module the module whose text is merged
	 * @param {MergedImportGraph} graph the import graph being merged, without cycles found
	 * @returns {Map<Module, Set<Module>> | undefined} per importer, the imports to skip
	 */
	_getImportCycles(module, graph) {
		/** @type {Map<Module, string>} */
		const bases = new Map();
		/** @type {Map<Module, Set<Module>>} */
		const imports = new Map();
		/** @type {Map<string, Set<string>>} */
		const baseImports = new Map();
		/** @type {TModule[]} */
		const queue = [module];
		/** @type {Set<TModule>} */
		const queued = new Set(queue);
		for (let i = 0; i < queue.length; i++) {
			const current = queue[i];
			bases.set(current, NormalModule.prototype.identifier.call(current));
			const targets = new Set(this._getMergedImports(current, graph));
			imports.set(current, targets);
			for (const target of targets) {
				if (queued.has(target)) continue;
				queued.add(target);
				queue.push(target);
			}
		}
		for (const [current, targets] of imports) {
			const base = /** @type {string} */ (bases.get(current));
			let set = baseImports.get(base);
			if (set === undefined) baseImports.set(base, (set = new Set()));
			for (const target of targets) {
				set.add(/** @type {string} */ (bases.get(target)));
			}
		}
		// An import is only a cycle where a path reaches a stylesheet again
		const components = getCycleComponents(
			/** @type {string} */ (bases.get(module)),
			baseImports
		);
		if (components.size === 0) return;
		graph.components = components;
		graph.sizeCount = 0;
		// The positions are only exact without cycles, so every one is skipped
		// With a cycle the walks follow each route, even where no import is
		// skipped on every route
		const { cycles } = getImportCycles([module], imports, bases, true);
		return cycles;
	}

	/**
	 * Count the stylesheet bodies a module's full expansion emits on the path being walked: its own plus its imports' expansions.
	 * Past the limit a size in a cycle is memoized from the path that first measured it, so positions are approximate there.
	 * @param {TModule} module the module to measure
	 * @param {MergedImportGraph} graph the import graph being merged
	 * @returns {bigint} the expansion size, exact however large
	 */
	_getMergedSize(module, graph) {
		// A browser skips an import of a stylesheet the path is already inside,
		// whichever copy of it that is
		const base = NormalModule.prototype.identifier.call(module);
		const onPath = this._isSizeOnPath(base, graph);
		let size = onPath ? undefined : graph.sizes.get(module);
		if (size !== undefined) return size;
		graph.sizePath.add(base);
		size = ONE_BIGINT;
		for (const imported of this._getMergedImports(module, graph)) {
			const importedBase = NormalModule.prototype.identifier.call(imported);
			if (graph.sizePath.has(importedBase) || graph.path.has(importedBase)) {
				continue;
			}
			size += this._getMergedSize(imported, graph);
		}
		graph.sizePath.delete(base);
		if (!onPath) graph.sizes.set(module, size);
		return size;
	}

	/**
	 * Whether a module's size depends on the path it is measured on: only a
	 * stylesheet on a cycle with one the path is inside can reach that one again.
	 * @param {string} base the module's identifier without conditions
	 * @param {MergedImportGraph} graph the import graph being merged
	 * @returns {boolean} true when the size is measured for this path alone
	 */
	_isSizeOnPath(base, graph) {
		const { components } = graph;
		if (components === undefined) return false;
		const component = components.get(base);
		if (component === undefined) return false;
		const count = /** @type {number} */ (graph.sizeCount);
		if (count >= MAX_MERGED_ROUTES) return false;
		for (const paths of [graph.path, graph.sizePath]) {
			for (const onPath of paths) {
				if (components.get(onPath) === component) {
					graph.sizeCount = count + 1;
					return true;
				}
			}
		}
		return false;
	}

	/**
	 * Whether a walk enters a module it entered before: a route that repeats no
	 * stylesheet can reach imports an earlier route skipped, on a cycle alone.
	 * @param {TModule} module the module
	 * @param {MergedImportGraph} graph the import graph being merged
	 * @returns {boolean} true when the module is entered on a new route
	 */
	_isNewRoute(module, graph) {
		const { routes, components } = graph;
		if (routes === undefined || components === undefined) return false;
		const count = /** @type {number} */ (graph.routeCount);
		if (count >= MAX_MERGED_ROUTES) return false;
		const component = components.get(
			NormalModule.prototype.identifier.call(module)
		);
		if (component === undefined) return false;
		// Only the stylesheets on a cycle with the module can be reached again
		/** @type {string[]} */
		const onCycle = [];
		for (const onPath of graph.path) {
			if (components.get(onPath) === component) onCycle.push(onPath);
		}
		const route = onCycle.join("\n");
		let seen = routes.get(module);
		if (seen === undefined) routes.set(module, (seen = new Set()));
		if (seen.has(route)) return false;
		seen.add(route);
		graph.routeCount = count + 1;
		return true;
	}

	/**
	 * Record each module's first position in the full import order, walking every module once.
	 * @param {TModule} module the module whose expansion starts at `offset`
	 * @param {bigint} offset position of the first body in the module's expansion
	 * @param {MergedImportGraph} graph the import graph being merged
	 * @param {Map<TModule, bigint>} positions first positions found so far
	 * @returns {void}
	 */
	_walkFirstPositions(module, offset, graph, positions) {
		const base = NormalModule.prototype.identifier.call(module);
		graph.path.add(base);
		for (const imported of this._getMergedImports(module, graph)) {
			if (graph.path.has(NormalModule.prototype.identifier.call(imported))) {
				continue;
			}
			if (!positions.has(imported) || this._isNewRoute(imported, graph)) {
				this._walkFirstPositions(imported, offset, graph, positions);
			}
			offset += this._getMergedSize(imported, graph);
		}
		graph.path.delete(base);
		if (!positions.has(module)) {
			positions.set(module, offset);
			const { firstPaths } = graph;
			if (firstPaths !== undefined && firstPaths.has(module)) {
				firstPaths.set(module, new Set(graph.path));
			}
		}
	}

	/**
	 * Record each module's last position in the full import order, walking each module once per call from the end.
	 * @param {TModule} module the module whose own body renders at `end`
	 * @param {bigint} end position of the module's own body, the last of its expansion
	 * @param {MergedImportGraph} graph the import graph being merged
	 * @param {Map<TModule, bigint>} positions last positions found so far, only ever raised
	 * @param {Set<TModule>} visited modules this walk has entered
	 * @returns {void}
	 */
	_walkLastPositions(module, end, graph, positions, visited) {
		visited.add(module);
		const position = positions.get(module);
		if (position === undefined || position < end) positions.set(module, end);
		const base = NormalModule.prototype.identifier.call(module);
		graph.path.add(base);
		const imports = this._getMergedImports(module, graph);
		const composed = graph.composed.get(module);
		let offset = end;
		for (let i = imports.length - 1; i >= 0; i--) {
			const imported = imports[i];
			// a browser skips it, so it takes no place either
			if (graph.path.has(NormalModule.prototype.identifier.call(imported))) {
				continue;
			}
			// a composed module is walked at its first place on its own
			if (
				(!visited.has(imported) || this._isNewRoute(imported, graph)) &&
				!(composed && composed.has(i))
			) {
				this._walkLastPositions(
					imported,
					offset - ONE_BIGINT,
					graph,
					positions,
					visited
				);
			}
			offset -= this._getMergedSize(imported, graph);
		}
		graph.path.delete(base);
	}

	/**
	 * Merge `@import`'d CSS into a single Source (text/css-style-sheet only).
	 * @param {TModule} module the module to render
	 * @param {GenerateContext} generateContext the generate context
	 * @returns {Source | null} merged CSS source, or null when the module has no content
	 */
	_renderMergedCss(module, generateContext) {
		// WHY: the full import order can be exponentially long. Its first copies
		// fix cascade layer order and its last copies fix rule priority, so
		// rendering only those two per module gives the same cascade.
		/** @type {MergedImportGraph} */
		const graph = {
			moduleGraph: generateContext.moduleGraph,
			imports: new Map(),
			composed: new Map(),
			sizes: new Map(),
			sizePath: new Set(),
			path: new Set(),
			firstPaths: undefined
		};
		const cycles = this._getImportCycles(module, graph);
		// a composed module's replay skips the imports the route to it has
		for (const [composing, indexes] of graph.composed) {
			const imports = /** @type {TModule[]} */ (graph.imports.get(composing));
			if (graph.firstPaths === undefined) graph.firstPaths = new Map();
			for (const index of indexes) graph.firstPaths.set(imports[index], null);
		}
		if (cycles !== undefined) {
			graph.cycles = cycles;
			graph.routes = new Map();
			graph.routeCount = 0;
			graph.imports.clear();
			graph.composed.clear();
		}
		/** @type {Map<TModule, bigint>} */
		const firstPositions = new Map();
		this._walkFirstPositions(module, ZERO_BIGINT, graph, firstPositions);
		/** @type {Map<TModule, bigint>} */
		const lastPositions = new Map();
		// Each walk enters a module on the routes it takes itself
		const resetRoutes = () => {
			if (graph.routes === undefined) return;
			graph.routes = new Map();
			graph.routeCount = 0;
		};
		resetRoutes();
		this._walkLastPositions(
			module,
			this._getMergedSize(module, graph) - ONE_BIGINT,
			graph,
			lastPositions,
			new Set()
		);
		// composed rules are needed once: each composed module, its imports
		// included, counts at its first place only
		for (const [composing, indexes] of graph.composed) {
			const imports = /** @type {TModule[]} */ (graph.imports.get(composing));
			for (const index of indexes) {
				const composedModule = imports[index];
				const firstPosition = firstPositions.get(composedModule);
				if (firstPosition === undefined) continue;
				resetRoutes();
				graph.path = new Set(
					/** @type {Map<TModule, Set<string> | null>} */
					(graph.firstPaths).get(composedModule)
				);
				this._walkLastPositions(
					composedModule,
					firstPosition,
					graph,
					lastPositions,
					new Set()
				);
				graph.path = new Set();
			}
		}
		/** @type {[bigint, TModule][]} */
		const entries = [];
		for (const [visitedModule, position] of firstPositions) {
			entries.push([position, visitedModule]);
			const lastPosition = lastPositions.get(visitedModule);
			if (lastPosition !== undefined && lastPosition !== position) {
				entries.push([lastPosition, visitedModule]);
			}
		}
		entries.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
		/** @type {Map<TModule, Source | null>} */
		const rendered = new Map();
		/** @type {Source[]} */
		const parts = [];
		// An external `@import` cannot be inlined, so it is kept, ahead of the
		// rules as `@import` has to be
		/** @type {Set<Module>} */
		const externals = new Set();
		// stylesheets of only `@layer` statements written ahead of an external
		/** @type {Set<Module>} */
		const hoisted = new Set();
		// the statements no declared layer precedes, which may move ahead
		/** @type {TModule[]} */
		const statementModules = [];
		for (const [, visitedModule] of entries) {
			const buildInfo = /** @type {CssModuleBuildInfo} */ (
				visitedModule.buildInfo
			);
			if (!buildInfo.layerStatementsOnly) {
				// moving a statement ahead of a declared layer reorders them
				if (buildInfo.declaresLayers) break;
			} else if (!statementModules.includes(visitedModule)) {
				statementModules.push(visitedModule);
			}
		}
		for (const [, visitedModule] of entries) {
			/** @type {TModule[]} */
			const statements = [];
			for (const dep of visitedModule.dependencies) {
				if (!isDependencyKind(dep, "css-import")) continue;
				const depModule = generateContext.moduleGraph.getModule(dep);
				if (!depModule || externals.has(depModule)) continue;
				if (depModule.getSourceTypes().size !== 0) {
					const statement = /** @type {TModule} */ (depModule);
					if (statementModules.includes(statement)) {
						statements.push(statement);
					}
					continue;
				}
				const { codeGenerationResults, runtime } = generateContext;
				const result = codeGenerationResults
					? codeGenerationResults.get(
							depModule,
							codeGenerationResults.getReferencedRuntime(depModule, runtime)
						)
					: undefined;
				const source = result && result.sources.get(CSS_IMPORT_TYPE);
				if (!source) continue;
				for (const statement of statements) {
					// with the statements before it, so their order holds
					const index = statementModules.indexOf(statement);
					for (let i = 0; i <= index; i++) {
						const earlier = statementModules[i];
						if (hoisted.has(earlier)) continue;
						hoisted.add(earlier);
						const own = this._renderCss(earlier, generateContext);
						if (own) parts.push(own);
					}
				}
				statements.length = 0;
				externals.add(depModule);
				parts.push(source, new RawSource("\n"));
			}
		}
		for (const [, visitedModule] of entries) {
			if (hoisted.has(visitedModule)) continue;
			let own = rendered.get(visitedModule);
			if (own === undefined) {
				own = this._renderCss(visitedModule, generateContext);
				rendered.set(visitedModule, own);
			}
			if (own) parts.push(own);
		}
		if (parts.length === 0) return null;
		if (parts.length === 1) return parts[0];
		return new ConcatSource(...parts);
	}

	/**
	 * Generate CSS source for the current module
	 * @param {TModule} module the module to generate CSS source for
	 * @param {GenerateContext} generateContext the generate context
	 * @returns {Source | null} the CSS source
	 */
	_renderCss(module, generateContext) {
		const moduleSourceContent = /** @type {Source} */ (
			this.generate(/** @type {Built<TModule>} */ (module), {
				...generateContext,
				type: CSS_TYPE
			})
		);

		if (!moduleSourceContent) {
			return null;
		}

		const compilation = generateContext.runtimeTemplate.compilation;
		const undoPath = "";

		const hooks = CssModulesPlugin.getCompilationHooks(compilation);
		return CssModulesPlugin.renderModule(
			/** @type {CssModule} */ (module),
			{
				undoPath,
				moduleSourceContent,
				moduleFactoryCache: this._moduleFactoryCache,
				runtimeTemplate: generateContext.runtimeTemplate
			},
			hooks
		);
	}

	/**
	 * Applies the devtool filename template to the sources of a map that is inlined
	 * into the module's own output: `SourceMapDevToolPlugin` only rewrites maps of
	 * emitted assets, so this one would keep raw module identifiers.
	 * @param {RawSourceMap} map the map to rename the sources of
	 * @param {GenerateContext} generateContext the generate context
	 * @returns {RawSourceMap} the map with devtool source names
	 */
	_nameMapSources(map, generateContext) {
		const { chunkGraph, runtime, runtimeTemplate } = generateContext;
		const { compilation } = runtimeTemplate;
		const outputOptions = compilation.options.output;
		const absolutify = makePathsAbsolute.bindContextCache(
			compilation.options.context,
			compilation.compiler.root
		);
		const options = {
			moduleFilenameTemplate:
				outputOptions.devtoolModuleFilenameTemplate ||
				ModuleFilenameHelpers.DEFAULT_MODULE_FILENAME_TEMPLATE,
			namespace: getInlineMapNamespace(compilation, runtime)
		};
		const contextInfo = {
			requestShortener: compilation.requestShortener,
			chunkGraph,
			hashFunction: outputOptions.hashFunction,
			hashDigest: outputOptions.hashDigest,
			hashSalt: outputOptions.hashSalt
		};
		/** @type {Set<string>} */
		const usedNames = new Set();
		const sources = map.sources.map((source) => {
			if (!source.startsWith("webpack://")) return source;
			const absoluteSource = absolutify(source.slice(10));
			// Sources a loader reported for files that are not modules (e.g. a less
			// partial) are templated as a path, like `SourceMapDevToolPlugin` does
			const module = compilation.findModule(absoluteSource) || absoluteSource;
			if (typeof module === "string" && URL_SCHEME_REGEXP.test(module)) {
				return module;
			}
			let name = ModuleFilenameHelpers.createFilename(
				module,
				options,
				contextInfo
			);
			// Same disambiguation as `SourceMapDevToolPlugin`: modules sharing a
			// resource path (e.g. one file imported under two layers) collide
			if (usedNames.has(name)) {
				name = ModuleFilenameHelpers.createFilename(
					module,
					{
						moduleFilenameTemplate:
							outputOptions.devtoolFallbackModuleFilenameTemplate ||
							ModuleFilenameHelpers.DEFAULT_FALLBACK_MODULE_FILENAME_TEMPLATE,
						namespace: options.namespace
					},
					contextInfo
				);
				while (usedNames.has(name)) name += "*";
			}
			usedNames.add(name);
			return name;
		});

		return { ...map, sources };
	}

	/**
	 * Offer CSS bound for a JS string literal to `renderEmbeddedSource`. No `.css`
	 * asset carries this text, so an asset-level minimizer never sees it.
	 * @param {Source} cssSource the CSS source
	 * @param {TModule} module the module
	 * @param {GenerateContext} generateContext the generate context
	 * @returns {Source} the source a tap returned, or the original
	 */
	_renderEmbeddedSource(cssSource, module, generateContext) {
		const { compilation } = generateContext.runtimeTemplate;
		return compilation._resolveEmbeddedSource(cssSource, {
			type: CSS_TYPE,
			hostType: JAVASCRIPT_TYPE,
			module
		});
	}

	/**
	 * Convert a CSS Source into a JS string literal, splicing `__webpack_require__.h()` for `[fullhash]` placeholders.
	 * @param {Source} cssSource the CSS source
	 * @param {DevTool | undefined} devtool the devtool option
	 * @param {GenerateContext} generateContext the generate context
	 * @returns {Source} a Source representing a JS string literal
	 */
	_cssToJsLiteral(cssSource, devtool, generateContext) {
		const { source, map } = cssSource.sourceAndMap();
		let content = /** @type {string} */ (source);
		// A `renderEmbeddedSource` tap may return a mapped source whatever `devtool`
		// says, so wanting no map is checked here too: this data URI would ship the
		// sources inside the bundle. `hidden` answers the same.
		const wanted = typeof devtool === "string" && !devtool.includes("hidden");
		if (map && wanted) {
			const namedMap = this._nameMapSources(map, generateContext);
			const inlineMap =
				typeof devtool === "string" && devtool.includes("nosources")
					? { ...namedMap, sourcesContent: undefined }
					: namedMap;
			const base64Map = Buffer.from(JSON.stringify(inlineMap), "utf8").toString(
				"base64"
			);
			const trailingNewline = content.endsWith("\n") ? "" : "\n";
			content += `${trailingNewline}/*# sourceMappingURL=data:application/json;charset=utf-8;base64,${base64Map}*/`;
		}

		if (
			(generateContext.getData &&
				generateContext.getData().get("cssPublicPathPlaceholders") === false) ||
			!content.includes(PUBLIC_PATH_FULL_HASH)
		) {
			return new RawSource(toStringLiteral(content));
		}

		const result = new ConcatSource();
		let last = 0;
		walkFullHashPlaceholders(content, (start, end, length) => {
			result.add(toStringLiteral(content.slice(last, start)));
			result.add(
				length === 0
					? ` + ${RuntimeGlobals.getFullHash}() + `
					: ` + ${RuntimeGlobals.getFullHash}().slice(0, ${length}) + `
			);
			last = end;
		});

		result.add(toStringLiteral(content.slice(last)));
		generateContext.runtimeRequirements.add(RuntimeGlobals.getFullHash);
		return result;
	}

	/**
	 * Generate the merged CSS text for a module, optionally wrapped as a
	 * JS string literal for embedding in JavaScript output.
	 * @param {TModule} module the module
	 * @param {GenerateContext} generateContext the generate context
	 * @param {boolean} asJsLiteral wrap the result as a JS string literal
	 * @returns {Source} the CSS text source
	 */
	_generateCssText(module, generateContext, asJsLiteral) {
		const cssSource = this._renderMergedCss(module, generateContext);
		const effectiveCharset = this._getEffectiveCharset(
			module,
			generateContext.moduleGraph
		);

		let result;
		if (effectiveCharset !== undefined) {
			const prefix = `@charset "${effectiveCharset.toUpperCase()}";\n`;
			result = cssSource
				? new ConcatSource(prefix, cssSource)
				: new RawSource(prefix);
		} else {
			result = cssSource;
		}

		// Only text bound for a JS literal. Whether a `CSS_TEXT_TYPE` inline
		// `<style>` is CSS at all turns on the element's `type`, a call the HTML
		// layer makes. After the `@charset` prefix, so a tap sees a whole sheet.
		if (result && asJsLiteral) {
			result = this._renderEmbeddedSource(result, module, generateContext);
		}

		if (asJsLiteral) {
			const devtool =
				generateContext.runtimeTemplate.compilation.options.devtool;
			return result
				? this._cssToJsLiteral(result, devtool, generateContext)
				: new RawSource('""');
		}
		return result || new RawSource("");
	}
}

module.exports = CssGenerator;
