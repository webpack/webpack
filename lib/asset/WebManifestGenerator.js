/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { RawSource, ReplaceSource } = require("webpack-sources");
const { ASSET_URL_TYPE } = require("../module/ModuleSourceTypeConstants");
const createHash = require("../util/createHash");
const { toFileUrl } = require("../util/identifier");
const nonNumericOnlyHash = require("../util/nonNumericOnlyHash");
const {
	PUBLIC_PATH_AUTO,
	escapeMarkers
} = require("../util/publicPathPlaceholder");
const AssetGenerator = require("./AssetGenerator");

/** @import { Source } from "webpack-sources" */
/** @import CodeGenerationResults from "../module/CodeGenerationResults.js" */
/** @import { DependencyConstructor } from "../Compilation.js" */
/** @import { DependencyTemplateContext } from "../template/DependencyTemplate.js" */
/** @import { GenerateContext } from "../module/Generator.js" */
/** @import Module, { SourceType, SourceTypes } from "../module/Module.js" */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import { AssetNormalModule } from "./AssetModule.js" */
/** @import HtmlSourceDependency from "../dependencies/html/HtmlSourceDependency.js" */
/** @typedef {InstanceType<typeof HtmlSourceDependency.Template>} HtmlSourceDependencyTemplate */

const WEBMANIFEST_TYPE = "webmanifest";
const WEBMANIFEST_TYPES = new Set([WEBMANIFEST_TYPE]);
const WEBMANIFEST_AND_ASSET_URL_TYPES = new Set([
	WEBMANIFEST_TYPE,
	ASSET_URL_TYPE
]);

/**
 * The module type the JSDoc inherited from `Generator` names.
 * @typedef {AssetNormalModule} TModule
 */

/**
 * Whether an offset falls inside the source range an icon `src` dependency
 * rewrites.
 * @param {TModule} module the manifest module
 * @param {number} index offset into the module source
 * @returns {boolean} true when a dependency rewrites that offset
 */
const isInDependencyRange = (module, index) => {
	for (const dependency of module.dependencies) {
		const { range } = /** @type {HtmlSourceDependency} */ (dependency);
		if (index >= range[0] && index < range[1]) return true;
	}
	return false;
};

/**
 * A Web App Manifest is a "typed asset": a variant of `AssetGenerator` (reusing
 * its filename/hash and `ASSET_URL_TYPE` machinery) whose emitted content is the
 * raw JSON with each icon `src` rewritten to its bundled asset URL. The manifest
 * itself is emitted - with its own URL exposed to the referencing
 * `<link rel="manifest">` - by `AssetModulesPlugin`'s `renderManifest`, which
 * resolves the per-file public path (like the CSS/HTML plugins).
 */
class WebManifestGenerator extends AssetGenerator {
	/**
	 * @param {ModuleGraph} moduleGraph the module graph
	 */
	constructor(moduleGraph) {
		super(moduleGraph, undefined, undefined, undefined, undefined, true);
	}

	/**
	 * Returns the source types available for this module.
	 * @param {TModule} module fresh module
	 * @returns {SourceTypes} available types (do not mutate)
	 */
	getTypes(module) {
		// Expose the manifest's own URL only when it is referenced (from HTML).
		const connections = this._moduleGraph.getIncomingConnections(module);
		const referenced = !connections[Symbol.iterator]().next().done;
		return referenced ? WEBMANIFEST_AND_ASSET_URL_TYPES : WEBMANIFEST_TYPES;
	}

	/**
	 * Returns the estimated size for the requested source type.
	 * @param {TModule} module the module
	 * @param {SourceType=} type source type
	 * @returns {number} estimate size of the module
	 */
	getSize(module, type) {
		const originalSource = module.originalSource();
		return originalSource ? originalSource.size() : 0;
	}

	/**
	 * Rewrites each icon `src` in the raw manifest to its emitted asset URL.
	 * @param {TModule} module the manifest module
	 * @param {GenerateContext} generateContext context for generate
	 * @returns {string} the rewritten manifest content
	 */
	_rewrite(module, generateContext) {
		// The parser's ranges are UTF-16 offsets, so replace over the decoded text;
		// an `asset/webmanifest` module is binary, so its source is a Buffer.
		const original = /** @type {Buffer} */ (
			/** @type {Source} */ (module.originalSource()).source()
		).toString("utf8");
		const source = new ReplaceSource(new RawSource(original));
		// `HtmlSourceDependency.Template` only reads `moduleGraph`/`runtimeTemplate`/
		// `codeGenerationResults`; the rest is filled to satisfy the context shape.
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
				/** @type {CodeGenerationResults} */
				(generateContext.codeGenerationResults),
			initFragments: [],
			chunkInitFragments: []
		};
		for (const dependency of module.dependencies) {
			const constructor = /** @type {DependencyConstructor} */ (
				dependency.constructor
			);
			const template = /** @type {HtmlSourceDependencyTemplate | undefined} */ (
				templateContext.dependencyTemplates.get(constructor)
			);
			if (!template) {
				throw new Error(
					`No template for dependency: ${dependency.constructor.name}`
				);
			}
			// The url goes into a JSON string, not an HTML attribute value
			const { range } = /** @type {HtmlSourceDependency} */ (dependency);
			const url = template.assetUrl({
				module: /** @type {Module} */ (
					templateContext.moduleGraph.getModule(dependency)
				),
				runtime: templateContext.runtime,
				codeGenerationResults: templateContext.codeGenerationResults
			});
			source.replace(range[0], range[1] - 1, JSON.stringify(url).slice(1, -1));
		}
		// The emitted manifest swaps every `PUBLIC_PATH_AUTO` for its undo path,
		// so one the JSON spells itself takes a `\u005F` for its first `_`, which
		// JSON reads back as `_`. An icon `src` is a URL webpack escapes already.
		for (
			let index = original.indexOf(PUBLIC_PATH_AUTO);
			index !== -1;
			index = original.indexOf(
				PUBLIC_PATH_AUTO,
				index + PUBLIC_PATH_AUTO.length
			)
		) {
			if (!isInDependencyRange(module, index)) {
				source.replace(index, index, "\\u005F");
			}
		}
		return /** @type {string} */ (source.source());
	}

	/**
	 * Generates generated code for this runtime module.
	 * @param {TModule} module module for which the code should be generated
	 * @param {GenerateContext} generateContext context for generate
	 * @returns {Source | null} generated code
	 */
	generate(module, generateContext) {
		if (!module.originalSource()) return new RawSource("");

		const { type, getData } = generateContext;
		const content = this._rewrite(module, generateContext);

		// Hash the *rewritten* content (so the filename tracks the icons) and reuse
		// the asset filename machinery, so a plain (icon-less) manifest emits like a
		// plain asset (`output.assetModuleFilename`, `[name]`, `[ext]`).
		const outputOptions =
			generateContext.runtimeTemplate.compilation.options.output;
		const hash = createHash(outputOptions.hashFunction);
		if (outputOptions.hashSalt) hash.update(outputOptions.hashSalt);
		hash.update(content);
		/** @type {string} */
		const fullContentHash = hash.digest(outputOptions.hashDigest);
		const contentHash = nonNumericOnlyHash(
			fullContentHash,
			outputOptions.hashDigestLength
		);
		const { filename, assetInfo } = AssetGenerator.getFilenameWithInfo(
			module,
			{ filename: undefined, outputPath: undefined },
			generateContext,
			contentHash,
			fullContentHash
		);

		const data = getData ? getData() : undefined;
		if (data) {
			data.set("filename", filename);
			data.set("assetInfo", assetInfo);
			if (type === ASSET_URL_TYPE) {
				data.set("url", {
					...data.get("url"),
					[ASSET_URL_TYPE]:
						PUBLIC_PATH_AUTO + escapeMarkers(toFileUrl(filename), "%5F")
				});
			}
		}

		return type === ASSET_URL_TYPE ? null : new RawSource(content);
	}
}

module.exports = WebManifestGenerator;
