/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { SourceMapSource } = require("webpack-sources");
const MissingSourceMapsWarning = require("../errors/MissingSourceMapsWarning");
const {
	ASSET_TYPE,
	CSS_TEXT_TYPE,
	CSS_TYPE
} = require("../module/ModuleSourceTypeConstants");
const { compareStrings } = require("../util/comparators");

/** @import { PerformanceOptions } from "../../declarations/WebpackOptions.js" */
/** @import Compiler from "../Compiler.js" */
/** @import Generator from "../module/Generator.js" */
/** @import Module, { SourceType } from "../module/Module.js" */
/** @import { DevToolItem } from "./EmbeddedSourceMapsPlugin.js" */
/** @import NormalModule from "../module/NormalModule.js" */
/** @import RequestShortener from "../util/RequestShortener.js" */
/** @import { MissingSourceMapDetails } from "../errors/MissingSourceMapsWarning.js" */

const PLUGIN_NAME = "MissingSourceMapsPlugin";

// Enough to name the offenders without listing every module a loader touched.
const MAX_REPORTED_MODULES = 5;

/**
 * Which outputs the devtool writes a source map for.
 * @typedef {object} MappedOutputs
 * @property {boolean} files whether any file gets one
 * @property {boolean} css whether stylesheets get one
 * @property {boolean} javascript whether JavaScript gets one
 */

/**
 * Finds which outputs get a source map.
 * @param {DevToolItem[]} devtool every configured devtool
 * @param {Compiler} compiler the compiler, whose taps show the plugins added without a devtool
 * @returns {MappedOutputs} the outputs that get a source map
 */
const getMappedOutputs = (devtool, compiler) => {
	const outputs = { files: false, css: false, javascript: false };
	let addedPlugins = 0;

	for (const { name } of compiler.hooks.compilation.taps) {
		// An `eval` map is written inside JavaScript, whatever its `type` says
		if (name === "EvalSourceMapDevToolPlugin") outputs.javascript = true;
		else if (name === "SourceMapDevToolPlugin") addedPlugins++;
	}

	for (const { type, use } of devtool) {
		if (!use || !use.includes("source-map") || use.includes("eval")) continue;

		addedPlugins--;
		outputs.files = true;
		if (type !== "javascript") outputs.css = true;
		if (type !== "css") outputs.javascript = true;
	}

	// What a plugin added by hand, or one that is not webpack's, maps is unknown
	if (addedPlugins > 0 || (!outputs.files && !outputs.javascript)) {
		return { files: true, css: true, javascript: true };
	}

	return outputs;
};

/**
 * Whether a module's code for a source type is written where a source map covers it.
 * @param {NormalModule} module the module
 * @param {SourceType} type source type
 * @param {MappedOutputs} outputs the outputs that get a source map
 * @returns {boolean} true when a source map covers it
 */
const isMappedOutput = (module, type, outputs) => {
	if (type === ASSET_TYPE) return outputs.files;
	if (type === CSS_TYPE) return outputs.css;
	// CSS text held in JavaScript carries its own map
	if (type === CSS_TEXT_TYPE) return true;
	if (module.is("css")) {
		const { exportType } = module;

		if (exportType && exportType !== "link") return true;
	}

	return outputs.javascript;
};

/**
 * Whether a source map can hold positions of a module's content.
 * @param {NormalModule} module the module
 * @param {MappedOutputs} outputs the outputs that get a source map
 * @returns {boolean} true when a loader that returns no map loses something
 */
const isMappable = (module, outputs) => {
	// Bytes have no lines or columns to map
	if (module.binary) return false;

	const generator = /** @type {Generator} */ (module.generator);

	for (const type of module.getSourceTypes()) {
		if (
			isMappedOutput(module, type, outputs) &&
			generator.canMapSource(module, type)
		) {
			return true;
		}
	}

	return false;
};

/**
 * The loaders that ran on a module, shortened for reading.
 * @param {NormalModule} module the module
 * @param {RequestShortener} requestShortener the request shortener
 * @returns {string[]} what to call them
 */
const loaderNames = (module, requestShortener) =>
	module.loaders.map((it) => requestShortener.shorten(it.loader) || it.loader);

class MissingSourceMapsPlugin {
	/**
	 * Creates an instance of MissingSourceMapsPlugin.
	 * @param {PerformanceOptions} options the plugin options
	 * @param {DevToolItem[]} devtool every configured devtool, which `compiler.options` may reduce to one
	 */
	constructor(options, devtool) {
		/** @type {PerformanceOptions["hints"]} */
		this.hints = options.hints;
		/** @type {DevToolItem[]} */
		this.devtool = devtool;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		const hints = this.hints;

		if (!hints) return;

		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			// `afterSeal` is past the hash, which folds every message into it - a
			// hint reported earlier would change the build's identity.
			compilation.hooks.afterSeal.tap(PLUGIN_NAME, () => {
				const { chunkGraph, requestShortener } = compilation;
				const outputs = getMappedOutputs(this.devtool, compiler);
				/** @type {MissingSourceMapDetails[]} */
				const found = [];

				// A module can be reached both on its own and inside a
				// concatenation, so it is only counted the first time.
				/** @type {Set<Module>} */
				const seen = new Set();

				for (const parent of compilation.modules) {
					// One webpack left out of the output reaches no source map.
					if (chunkGraph.getNumberOfModuleChunks(parent) === 0) continue;

					// Scope hoisting makes several modules into one, and each of them
					// kept the source its own loaders produced.
					for (const module of parent.getSourceModules()) {
						if (seen.has(module)) continue;

						seen.add(module);

						if (!module.is("normal")) continue;

						// Only where a real map was asked for: the cheap devtools map to
						// the loader output by design, so nothing is lost there.
						if (!module.useSourceMap) continue;
						if (module.loaders.length === 0) continue;
						if (!isMappable(module, outputs)) continue;

						// A loader that returned a map produces a `SourceMapSource`;
						// falling back to any other source is the map being dropped.
						if (module.originalSource() instanceof SourceMapSource) continue;

						found.push({
							name: module.readableIdentifier(requestShortener),
							loaders: loaderNames(module, requestShortener)
						});
					}
				}

				if (found.length === 0) return;

				// By name: module order is not stable across runs.
				found.sort((a, b) => compareStrings(a.name, b.name));

				const warning = new MissingSourceMapsWarning(
					found.slice(0, MAX_REPORTED_MODULES),
					found.length
				);

				if (hints === "error") {
					compilation.errors.push(warning);
				} else if (hints === "stats") {
					compilation.hints.push(warning);
				} else {
					compilation.warnings.push(warning);
				}
			});
		});
	}
}

module.exports = MissingSourceMapsPlugin;
