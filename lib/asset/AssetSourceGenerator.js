/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Sergey Melyukov @smelukov
*/

"use strict";

const { RawSource } = require("webpack-sources");
const Generator = require("../module/Generator");
const {
	ASSET_URL_TYPE,
	ASSET_URL_TYPES,
	CSS_TYPE,
	HTML_TYPE,
	JAVASCRIPT_AND_ASSET_URL_TYPES,
	JAVASCRIPT_TYPE,
	JAVASCRIPT_TYPES,
	NO_TYPES
} = require("../module/ModuleSourceTypeConstants");
const ConcatenationScope = require("../optimize/ConcatenationScope");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const { SVG_TYPE, languageOfFilename } = require("../util/dataURL");
const { toJsStringLiteral } = require("../util/identifier");
const { escapeReservedNames } = require("../util/publicPathPlaceholder");

/** @import { AssetNormalModule } from "./AssetModule.js" */
/** @import { Source } from "webpack-sources" */
/** @import { GenerateContext, UpdateHashContext } from "../module/Generator.js" */
/** @import Hash from "../util/Hash.js" */
/**
 * @import {
 * 	Built,
 * 	ConcatenationBailoutReasonContext,
 * 	SourceType,
 * 	SourceTypes
 * } from "../module/Module.js"
 */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */

/**
 * The module type the JSDoc inherited from `Generator` names.
 * @typedef {AssetNormalModule} TModule
 */

/**
 * @extends {Generator<TModule>}
 */
class AssetSourceGenerator extends Generator {
	/**
	 * Creates an instance of AssetSourceGenerator.
	 * @param {ModuleGraph} moduleGraph the module graph
	 */
	constructor(moduleGraph) {
		super();

		/** @type {ModuleGraph} */
		this._moduleGraph = moduleGraph;
	}

	/**
	 * Whether the code generated for a source type can map back to the module's source.
	 * @param {TModule} module the module
	 * @param {SourceType} type source type
	 * @returns {boolean} false when a source map from a loader has nothing to apply to
	 */
	canMapSource(module, type) {
		return false;
	}

	/**
	 * Generates generated code for this runtime module.
	 * @param {Built<TModule>} module module for which the code should be generated
	 * @param {GenerateContext} generateContext context for generate
	 * @returns {Source | null} generated code
	 */
	generate(
		module,
		{ type, concatenationScope, getData, runtimeTemplate, runtimeRequirements }
	) {
		const originalSource = module.originalSource();
		const data = getData ? getData() : undefined;

		switch (type) {
			case JAVASCRIPT_TYPE: {
				if (!originalSource) {
					return new RawSource("");
				}

				const content = originalSource.source();
				const encodedSource = escapeReservedNames(
					toJsStringLiteral(
						AssetSourceGenerator._renderEmbedded(
							module,
							typeof content === "string" ? content : content.toString("utf8"),
							runtimeTemplate
						)
					),
					"\\u0040"
				);

				/** @type {string} */
				let sourceContent;
				if (concatenationScope) {
					concatenationScope.registerNamespaceExport(
						ConcatenationScope.NAMESPACE_OBJECT_EXPORT
					);
					sourceContent = `${runtimeTemplate.renderConst()} ${
						ConcatenationScope.NAMESPACE_OBJECT_EXPORT
					} = ${encodedSource};`;
				} else {
					runtimeRequirements.add(RuntimeGlobals.module);
					sourceContent = `${module.moduleArgument}.exports = ${encodedSource};`;
				}
				return new RawSource(sourceContent);
			}
			case ASSET_URL_TYPE: {
				if (!originalSource) {
					return null;
				}

				const content = originalSource.source();
				const encodedSource =
					typeof content === "string" ? content : content.toString("utf8");

				if (data) {
					data.set("url", { [type]: encodedSource });
				}
				return null;
			}
			default:
				return null;
		}
	}

	/**
	 * Offer an SVG file's text to `renderEmbeddedSource` before it is embedded in
	 * JavaScript. Any other text is data the program reads, so it is embedded as
	 * written: a minifier would change what it reads, quotes and names included.
	 * An SVG minifier keeps the image the same, and an SVG text import is markup
	 * to render, so it is offered.
	 * @param {TModule} module the module holding the text
	 * @param {string} text the file's text
	 * @param {GenerateContext["runtimeTemplate"]} runtimeTemplate runtime template
	 * @returns {string} the rendered text, or `text` when nothing rendered it
	 */
	static _renderEmbedded(module, text, runtimeTemplate) {
		if (!AssetSourceGenerator._isOffered(module, runtimeTemplate)) return text;
		const rendered = runtimeTemplate.compilation._resolveEmbeddedSource(
			new RawSource(text),
			{ type: SVG_TYPE, hostType: JAVASCRIPT_TYPE, module }
		);
		const renderedText = rendered.source();
		// A tap may hand back a Buffer-backed source; the export is the text.
		return typeof renderedText === "string"
			? renderedText
			: renderedText.toString("utf8");
	}

	/**
	 * Whether the module's text is offered to `renderEmbeddedSource`.
	 * @param {TModule} module the module holding the text
	 * @param {GenerateContext["runtimeTemplate"] | undefined} runtimeTemplate runtime template
	 * @returns {boolean} true when something can render it and it is SVG
	 */
	static _isOffered(module, runtimeTemplate) {
		// Untapped, nothing can change: no mime lookup and no source to wrap.
		return Boolean(
			runtimeTemplate &&
			runtimeTemplate.compilation.hooks.renderEmbeddedSource.taps.length > 0 &&
			languageOfFilename(module.nameForCondition()) === SVG_TYPE
		);
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash that will be modified
	 * @param {UpdateHashContext<TModule>} updateHashContext context for updating hash
	 */
	updateHash(hash, updateHashContext) {
		const { module, runtimeTemplate } = updateHashContext;
		// What a tap varies on has to reach the key, or a changed option replays.
		if (AssetSourceGenerator._isOffered(module, runtimeTemplate)) {
			/** @type {GenerateContext["runtimeTemplate"]} */
			(runtimeTemplate).compilation.hooks.embeddedSourceHash.call(module, hash);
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
			default:
				return null;
		}
	}

	/**
	 * Returns the reason this module cannot be concatenated, when one exists.
	 * @param {Built<TModule>} module module for which the bailout reason should be determined
	 * @param {ConcatenationBailoutReasonContext} context context
	 * @returns {string | undefined} reason why this module can't be concatenated, undefined when it can be concatenated
	 */
	getConcatenationBailoutReason(module, context) {
		return undefined;
	}

	/**
	 * Returns the source types available for this module.
	 * @param {TModule} module fresh module
	 * @returns {SourceTypes} available types (do not mutate)
	 */
	getTypes(module) {
		/** @type {Set<string>} */
		const sourceTypes = new Set();
		const connections = this._moduleGraph.getIncomingConnections(module);

		for (const connection of connections) {
			if (!connection.originModule) {
				continue;
			}

			sourceTypes.add(connection.originModule.type.split("/", 1)[0]);
		}

		if (sourceTypes.size > 0) {
			if (
				sourceTypes.has(JAVASCRIPT_TYPE) &&
				(sourceTypes.has(CSS_TYPE) || sourceTypes.has(HTML_TYPE))
			) {
				return JAVASCRIPT_AND_ASSET_URL_TYPES;
			} else if (sourceTypes.has(CSS_TYPE) || sourceTypes.has(HTML_TYPE)) {
				return ASSET_URL_TYPES;
			}
			return JAVASCRIPT_TYPES;
		}

		return NO_TYPES;
	}

	/**
	 * @returns {boolean} whether getTypes() depends on the module's incoming connections
	 */
	getTypesDependOnIncomingConnections() {
		return true;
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
			return 0;
		}

		// Example: m.exports="abcd"
		return originalSource.size() + 12;
	}
}

module.exports = AssetSourceGenerator;
