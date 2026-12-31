/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { SourceMapSource } = require("webpack-sources");
const MissingSourceMapsWarning = require("../errors/MissingSourceMapsWarning");
const { ASSET_TYPE, CSS_TYPE } = require("../module/ModuleSourceTypeConstants");
const { compareStrings } = require("../util/comparators");

/** @import { PerformanceOptions } from "../../declarations/WebpackOptions.js" */
/** @import Compiler from "../Compiler.js" */
/** @import Generator from "../module/Generator.js" */
/** @import Module from "../module/Module.js" */
/** @import { DevToolItem } from "./EmbeddedSourceMapsPlugin.js" */
/** @import NormalModule from "../module/NormalModule.js" */
/** @import RequestShortener from "../util/RequestShortener.js" */
/** @import { MissingSourceMapDetails } from "../errors/MissingSourceMapsWarning.js" */

const PLUGIN_NAME = "MissingSourceMapsPlugin";

// Enough to name the offenders without listing every module a loader touched.
const MAX_REPORTED_MODULES = 5;

/**
 * Whether every source map the devtool writes is inside an `eval` call, which only JavaScript has.
 * @param {DevToolItem[]} devtool every configured devtool
 * @returns {boolean} true when nothing but JavaScript gets a source map
 */
const mapsOnlyJavascript = (devtool) => {
	const uses = devtool
		.map((it) => it.use)
		.filter((use) => typeof use === "string" && use.includes("source-map"));

	return (
		uses.length > 0 &&
		uses.every((use) => /** @type {string} */ (use).includes("eval"))
	);
};

/**
 * Whether a source map can hold positions of a module's content.
 * @param {NormalModule} module the module
 * @param {boolean} onlyJavascript whether only JavaScript gets a source map
 * @returns {boolean} true when a loader that returns no map loses something
 */
const isMappable = (module, onlyJavascript) => {
	// Bytes have no lines or columns to map
	if (module.binary) return false;

	const generator = /** @type {Generator} */ (module.generator);

	for (const type of module.getSourceTypes()) {
		// Written to their own files, while every other type can end up in JavaScript
		if (onlyJavascript && (type === ASSET_TYPE || type === CSS_TYPE)) continue;
		if (generator.canMapSource(module, type)) return true;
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

		const onlyJavascript = mapsOnlyJavascript(this.devtool);

		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			// `afterSeal` is past the hash, which folds every message into it - a
			// hint reported earlier would change the build's identity.
			compilation.hooks.afterSeal.tap(PLUGIN_NAME, () => {
				const { chunkGraph, requestShortener } = compilation;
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
						if (!isMappable(module, onlyJavascript)) continue;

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
