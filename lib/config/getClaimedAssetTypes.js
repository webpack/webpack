/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { matchObject } = require("../devtool/ModuleFilenameHelpers");

/** @import Compiler from "../Compiler.js" */
/** @import { MatchObject } from "../devtool/ModuleFilenameHelpers.js" */
/** @import { InternalPluginOptions } from "minimizer-webpack-plugin" */
/** @import { MinifyOptions } from "../javascript/syntax-printer.js" */
/** @typedef {MatchObject & { minimizer?: InternalPluginOptions<MinifyOptions>["minimizer"] }} MinimizerOptions */

/**
 * @param {NonNullable<Compiler["options"]["optimization"]["minimizer"]>[number] | Compiler["options"]["plugins"][number]} candidate a configured plugin or minimizer entry
 * @param {string} file probe filename
 * @returns {boolean} whether the candidate minimizes that file
 */
const claims = (candidate, file) => {
	// WHY: every minimizer in the `minimizer-webpack-plugin` family - itself,
	// `css-minimizer-webpack-plugin`, `html-minimizer-webpack-plugin`, ... - keeps
	// its implementation on `options.minimizer` and its asset matcher alongside
	// it, in the shape `matchObject` reads. The matcher alone is not enough to
	// recognize one: `BannerPlugin` and `SourceMapDevToolPlugin` carry the same
	// three keys, and `LoaderOptionsPlugin` defaults `test` to match every file,
	// so reading those as minimizers would disable minification.
	const { options } = /** @type {{ options?: MinimizerOptions }} */ (candidate);
	if (!options || !options.minimizer) return false;
	// `test` and `include` say which types it handles, and the minimizer takes a
	// file only when both match. `exclude` merely narrows the files within them:
	// honoring it would let a subdirectory-scoped minimizer claim nothing.
	const { test, include } = options;
	if (test === undefined && include === undefined) return false;
	return matchObject({ test, include }, file);
};

/**
 * Which asset types the user's own configuration already minimizes, so webpack's
 * default minimizer can leave those alone instead of racing the user's plugin
 * for them (the loser is skipped via `minimized` asset info, so without this
 * whichever tapped first would win). Deliberately coarse: it reads a plugin's
 * matcher rather than resolving it per emitted asset, so a minimizer restricted
 * to some of a type's files still claims the whole type.
 * @param {Compiler} compiler the compiler
 * @returns {{ css: boolean, html: boolean, json: boolean, xml: boolean }} types another minimizer handles
 */
module.exports = (compiler) => {
	const { optimization, plugins } = compiler.options;
	let css = false;
	let html = false;
	let json = false;
	let xml = false;
	// Both lists are normalized arrays with falsy entries already filtered out,
	// and `minimizer` was filled in by the defaults before any plugin applies.
	const minimizer =
		/** @type {NonNullable<typeof optimization.minimizer>} */
		(optimization.minimizer);
	for (const candidate of [...minimizer, ...plugins]) {
		if (!css) css = claims(candidate, "file.css");
		if (!html) html = claims(candidate, "file.html");
		// The JSON minifier takes web app manifests too, so claiming either stops it.
		if (!json) {
			json =
				claims(candidate, "file.json") || claims(candidate, "file.webmanifest");
		}
		if (!xml) {
			xml = claims(candidate, "file.svg") || claims(candidate, "file.xml");
		}
		if (css && html && json && xml) break;
	}
	return { css, html, json, xml };
};
