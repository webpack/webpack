/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { RawSource, ReplaceSource } = require("webpack-sources");
const isDependencyKind = require("../graph/isDependencyKind");
const Generator = require("../module/Generator");
const { JAVASCRIPT_TYPES } = require("../module/ModuleSourceTypeConstants");

const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const InitFragment = require("../template/InitFragment");
const { deprecate } = require("../util/deprecation");
const memoize = require("../util/memoize");
const { FILLED_NAME_REGEXP } = require("../util/publicPathPlaceholder");

const getBlankTypeScript = memoize(() =>
	require("../typescript/blankTypeScript")
);
const getInsertedNames = memoize(() => require("./insertedNames"));

/** @import { JavascriptModuleBuildInfo, JavascriptNormalModule } from "./JavascriptModule.js" */
/** @import { Source } from "webpack-sources" */
/** @import { DependencyConstructor } from "../Compilation.js" */
/** @import DependenciesBlock from "../graph/DependenciesBlock.js" */
/** @import Dependency from "../graph/Dependency.js" */
/**
 * @import DependencyTemplate, {
 * 	DependencyTemplateContext
 * } from "../template/DependencyTemplate.js"
 */
/** @import { GenerateContext } from "../module/Generator.js" */
/** @import { SyntaxTree } from "./syntax-parser.js" */
/**
 * @import Module, {
 * 	Built,
 * 	ConcatenationBailoutReasonContext,
 * 	RuntimeRequirements,
 * 	SourceType,
 * 	SourceTypes
 * } from "../module/Module.js"
 */
/** @import { ChunkRenderContext } from "./JavascriptModulesPlugin.js" */

const RUNTIME_HELPER_PREFIX = `${RuntimeGlobals.require}.`;

const DEFAULT_SOURCE = {
	source() {
		return new RawSource("throw new Error('No source available');");
	},
	/**
	 * Returns the estimated size for the requested source type.
	 * @returns {number} size of the DEFAULT_SOURCE.source()
	 */
	size() {
		return 39;
	}
};

/**
 * Whether code asking for these requirements calls a `__webpack_require__.` helper.
 * @param {RuntimeRequirements} runtimeRequirements the requirements
 * @returns {boolean} whether one is a helper
 */
const hasRuntimeHelper = (runtimeRequirements) => {
	for (const requirement of runtimeRequirements) {
		if (requirement.startsWith(RUNTIME_HELPER_PREFIX)) return true;
	}
	return false;
};

// TODO: clean up this file
// replace with newer constructs

// A wrapped CommonJS module keeps real `module`/`exports` objects and top-level
// `this`, so only requirements that need a module object webpack does not
// synthesize here (id, loaded state, cache, decorators) block wrapping.
/** @type {ReadonlySet<string>} */
const WRAPPING_INCOMPATIBLE_RUNTIME_REQUIREMENTS = new Set([
	RuntimeGlobals.moduleId,
	RuntimeGlobals.moduleLoaded,
	RuntimeGlobals.moduleCache,
	RuntimeGlobals.esmModuleDecorator,
	RuntimeGlobals.nodeModuleDecorator
]);

const deprecatedGetInitFragments = deprecate(
	/**
	 * Handles the callback logic for this hook.
	 * @param {DependencyTemplate} template template
	 * @param {Dependency} dependency dependency
	 * @param {DependencyTemplateContext} templateContext template context
	 * @returns {InitFragment<GenerateContext>[]} init fragments
	 */
	(template, dependency, templateContext) =>
		/** @type {DependencyTemplate & { getInitFragments: (dependency: Dependency, dependencyTemplateContext: DependencyTemplateContext) => InitFragment<GenerateContext>[] }} */
		(template).getInitFragments(dependency, templateContext),
	"DependencyTemplate.getInitFragment is deprecated (use apply(dep, source, { initFragments }) instead)",
	"DEP_WEBPACK_JAVASCRIPT_GENERATOR_GET_INIT_FRAGMENTS"
);

/**
 * The module type the JSDoc inherited from `Generator` names.
 * @typedef {JavascriptNormalModule} TModule
 */

/**
 * Escapes the second `@` of each name the ESM fill pass replaces in the module's
 * own text as `\u0040`, which strings, templates and regexps read as `@`. Text a
 * dependency replaces is left to that dependency.
 * @param {ReplaceSource} source the module's source with its replacements
 * @param {boolean | undefined} reservedNames whether the parser found one, undefined where it did not look
 * @returns {void}
 */
const escapeFilledNamesInUserCode = (source, reservedNames) => {
	if (reservedNames === false) return;
	const text = source.original().source();
	if (typeof text !== "string" || !text.includes("@@webpack")) return;
	// a copy: the escapes added below land in the same array
	const replacements = [...source.getReplacements()];
	const regexp = new RegExp(FILLED_NAME_REGEXP.source, "g");
	/** @type {RegExpExecArray | null} */
	let match;
	while ((match = regexp.exec(text)) !== null) {
		const at = match.index + 1;
		// names can share an `@@`, so the next one may start inside this match
		regexp.lastIndex = at;
		let replaced = false;
		for (const replacement of replacements) {
			if (replacement.start <= at && at <= replacement.end) {
				replaced = true;
				break;
			}
		}
		if (!replaced) source.replace(at, at, "\\u0040");
	}
};

/**
 * @extends {Generator<TModule>}
 */
class JavascriptGenerator extends Generator {
	/**
	 * Returns the source types available for this module.
	 * @param {TModule} module fresh module
	 * @returns {SourceTypes} available types (do not mutate)
	 */
	getTypes(module) {
		return JAVASCRIPT_TYPES;
	}

	/**
	 * Returns the estimated size for the requested source type.
	 * @param {TModule} module the module
	 * @param {SourceType=} type source type
	 * @returns {number} estimate size of the module
	 */
	getSize(module, type) {
		const originalSource = module.originalSource();
		if (!originalSource) {
			return DEFAULT_SOURCE.size();
		}
		return originalSource.size();
	}

	/**
	 * Returns the reason this module cannot be concatenated, when one exists.
	 * @param {Built<TModule>} module module for which the bailout reason should be determined
	 * @param {ConcatenationBailoutReasonContext} context context
	 * @returns {string | undefined} reason why this module can't be concatenated, undefined when it can be concatenated
	 */
	getConcatenationBailoutReason(module, context) {
		const buildMeta = module.buildMeta;
		const buildInfo = module.buildInfo;
		const presentationalDependencies = module.presentationalDependencies;
		// An ESM is a "namespace" module carrying the interop flag the harmony
		// parser emits; anything else is treated as CommonJS below
		const isESM =
			buildMeta !== undefined &&
			buildMeta.exportsType === "namespace" &&
			presentationalDependencies !== undefined &&
			presentationalDependencies.some((d) =>
				isDependencyKind(d, "esm-compatibility")
			);

		if (!isESM) {
			// CommonJS concatenation is opt-in via optimization.concatenateModules.commonjs
			if (!context.concatenateCommonJsModules) {
				return "Module is not an ECMAScript module";
			}
			// Concatenated CommonJS always runs wrapped, with real `module`/`exports`,
			// so only a foreign exports shape rules the module out (an undefined
			// exports type is a dynamic `module.exports`, which wrapping supports)
			if (buildMeta === undefined) {
				return "Module is neither an ECMAScript module nor a CommonJS";
			}
			// Sloppy-mode modules bail out in ModuleConcatenationPlugin anyway,
			// so skip the dependency scan for them (most of node_modules)
			if (buildInfo === undefined || !buildInfo.strict) {
				return "Module is not in strict mode";
			}
			if (presentationalDependencies !== undefined) {
				for (const dep of presentationalDependencies) {
					const runtimeRequirements =
						/** @type {{ runtimeRequirements?: ReadonlySet<string> | null }} */
						(dep).runtimeRequirements;
					if (!runtimeRequirements) continue;
					for (const requirement of runtimeRequirements) {
						if (WRAPPING_INCOMPATIBLE_RUNTIME_REQUIREMENTS.has(requirement)) {
							return `Module uses ${requirement}`;
						}
					}
				}
			}
		}

		// Some expressions are not compatible with module concatenation
		// because they may produce unexpected results. The plugin bails out
		// if some were detected upfront.
		if (buildInfo !== undefined && buildInfo.moduleConcatenationBailout) {
			return `Module uses ${buildInfo.moduleConcatenationBailout}`;
		}
	}

	/**
	 * Processes the provided dependency.
	 * @param {Dependency} dependency the dependency to generate
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the template context shared for the whole module
	 * @param {GenerateContext} generateContext the render context
	 * @returns {void}
	 */
	sourceDependency(dependency, source, templateContext, generateContext) {
		const constructor =
			/** @type {DependencyConstructor} */
			(dependency.constructor);
		const template = generateContext.dependencyTemplates.get(constructor);
		if (!template) {
			throw new Error(
				`No template for dependency: ${dependency.constructor.name}`
			);
		}

		template.apply(dependency, source, templateContext);

		// TODO in the next major release: remove
		if ("getInitFragments" in template) {
			const fragments = deprecatedGetInitFragments(
				template,
				dependency,
				templateContext
			);

			for (const fragment of fragments || []) {
				templateContext.initFragments.push(fragment);
			}
		}
	}

	/**
	 * Processes the provided dependencies block.
	 * @param {Module} module the module to generate
	 * @param {DependenciesBlock} block the dependencies block which will be processed
	 * @param {DependencyTemplateContext} templateContext the template context shared for the whole module
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {GenerateContext} generateContext the generateContext
	 * @returns {void}
	 */
	sourceBlock(module, block, templateContext, source, generateContext) {
		for (const dependency of block.dependencies) {
			this.sourceDependency(
				dependency,
				source,
				templateContext,
				generateContext
			);
		}

		for (const childBlock of block.blocks) {
			this.sourceBlock(
				module,
				childBlock,
				templateContext,
				source,
				generateContext
			);
		}
	}

	/**
	 * Processes the provided module.
	 * @param {Module} module the module to generate
	 * @param {InitFragment<GenerateContext>[]} initFragments mutable list of init fragments
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {GenerateContext} generateContext the generateContext
	 * @returns {void}
	 */
	sourceModule(module, initFragments, source, generateContext) {
		/** @type {InitFragment<ChunkRenderContext>[] | undefined} */
		let chunkInitFragments;

		// one template context for all dependencies of the module (hot path)
		/** @type {DependencyTemplateContext} */
		const templateContext = {
			runtimeTemplate: generateContext.runtimeTemplate,
			dependencyTemplates: generateContext.dependencyTemplates,
			moduleGraph: generateContext.moduleGraph,
			chunkGraph: generateContext.chunkGraph,
			module,
			runtime: generateContext.runtime,
			runtimeRequirements: generateContext.runtimeRequirements,
			concatenationScope: generateContext.concatenationScope,
			codeGenerationResults:
				/** @type {NonNullable<GenerateContext["codeGenerationResults"]>} */
				(generateContext.codeGenerationResults),
			initFragments,
			getData: generateContext.getData,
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
			this.sourceDependency(
				dependency,
				source,
				templateContext,
				generateContext
			);
		}

		if (module.presentationalDependencies !== undefined) {
			for (const dependency of module.presentationalDependencies) {
				this.sourceDependency(
					dependency,
					source,
					templateContext,
					generateContext
				);
			}
		}

		for (const childBlock of module.blocks) {
			this.sourceBlock(
				module,
				childBlock,
				templateContext,
				source,
				generateContext
			);
		}
	}

	/**
	 * What a TypeScript module's generated code blanks: the ranges its parse
	 * skipped, or for one `module.noParse` kept from the parser, a parse now.
	 * @param {TModule} module the module
	 * @param {Source} originalSource its source
	 * @returns {number[] | undefined} the ranges, none for a module with no types
	 */
	_typeScriptRangesOf(module, originalSource) {
		const buildInfo = module.buildInfo;
		if (buildInfo === undefined) return undefined;
		const ranges = buildInfo.typeScriptRanges;
		if (ranges !== undefined) return ranges;
		const parser =
			/** @type {{ parser?: { options?: { typescript?: boolean } } }} */ (
				module
			).parser;
		if (
			buildInfo.parsed !== false ||
			parser === undefined ||
			parser.options === undefined ||
			parser.options.typescript !== true ||
			!getBlankTypeScript().isTypeScriptModule(module)
		) {
			return undefined;
		}
		/** @type {number[]} */
		const parsed = [];

		const { parser: syntaxParser } = require("./syntax");

		// an unparsed module is emitted as a function's body
		try {
			syntaxParser.parseProgram(
				/** @type {string} */ (originalSource.source()),
				0,
				{ sourceType: "commonjs", typescript: true, typeRanges: parsed }
			);
		} catch (error) {
			throw getBlankTypeScript().addTsxLoaderHint(
				module,
				/** @type {Error} */ (error)
			);
		}
		/** @type {SyntaxTree} */ (syntaxParser.takeParsedTree()).release();
		return parsed.length > 0 ? parsed : undefined;
	}

	/**
	 * Generates generated code for this runtime module.
	 * @param {Built<TModule>} module module for which the code should be generated
	 * @param {GenerateContext} generateContext context for generate
	 * @returns {Source | null} generated code
	 */
	generate(module, generateContext) {
		const originalSource = module.originalSource();
		if (!originalSource) {
			return DEFAULT_SOURCE.source();
		}

		const typeScriptRanges = this._typeScriptRangesOf(module, originalSource);
		const source = new ReplaceSource(
			typeScriptRanges === undefined
				? originalSource
				: getBlankTypeScript().blankTypeScriptSource(
						originalSource,
						typeScriptRanges
					)
		);
		/** @type {InitFragment<GenerateContext>[]} */
		const initFragments = [];

		const { getData, runtimeRequirements } = generateContext;
		const meta =
			getData !== undefined && !generateContext.concatenationScope
				? generateContext.moduleGraph.getMetaIfExisting(module)
				: undefined;
		/** @type {RuntimeRequirements | undefined} */
		let exportsRequirements;
		if (meta !== undefined && meta.onDemandExports === true) {
			exportsRequirements = new Set();
			/** @type {NonNullable<GenerateContext["getData"]>} */
			(getData)().set("exportsRuntimeRequirements", exportsRequirements);
		}

		this.sourceModule(module, initFragments, source, generateContext);
		if (generateContext.runtimeTemplate.compilation.options.output.module) {
			escapeFilledNamesInUserCode(
				source,
				module.buildInfo && module.buildInfo.reservedNames
			);
		}

		const result = InitFragment.addToSource(
			source,
			initFragments,
			generateContext
		);
		if (
			result !== source &&
			module.buildInfo !== undefined &&
			/** @type {JavascriptModuleBuildInfo} */ (module.buildInfo).scopeLog !==
				undefined
		) {
			getInsertedNames().recordFragments(
				result,
				initFragments,
				generateContext
			);
		}
		if (exportsRequirements !== undefined) {
			const data =
				/** @type {NonNullable<GenerateContext["getData"]>} */
				(getData)();
			data.delete("exportsRuntimeRequirements");
			data.set(
				"bodyRuntimeHelpers",
				Boolean(module.buildInfo && module.buildInfo.usingWebpackRequire) ||
					hasRuntimeHelper(runtimeRequirements)
			);
			for (const requirement of exportsRequirements) {
				runtimeRequirements.add(requirement);
			}
		}
		return result;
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
				undefined,
				generateContext.runtimeTemplate.requestShortener
			)
		);
	}
}

module.exports = JavascriptGenerator;
