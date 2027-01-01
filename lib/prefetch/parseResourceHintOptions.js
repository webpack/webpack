/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const memoize = require("../util/memoize");

const getUnsupportedFeatureWarning = memoize(() =>
	require("../errors/UnsupportedFeatureWarning")
);

/** @import { OutputNormalized } from "../../declarations/WebpackOptions.js" */
/** @import { DependencyLocation } from "../graph/Dependency.js" */
/** @import NormalModule from "../module/NormalModule.js" */
/** @import { MagicCommentOptions } from "../util/magicComment.js" */

/**
 * @typedef {object} ResourceHintOptions
 * @property {boolean=} prefetch
 * @property {boolean=} preload
 * @property {("high" | "low" | "auto" | false)=} fetchPriority
 * @property {string=} as
 * @property {string=} type
 * @property {string=} media
 */

/**
 * Reads `webpackPrefetch` / `webpackPreload` / `webpackFetchPriority` /
 * `webpackAs` / `webpackType` / `webpackMedia` from a parsed magic-comment
 * options object. Invalid values emit warnings to the given module.
 * @param {MagicCommentOptions | null | undefined} importOptions parsed comment options
 * @param {NormalModule} module the module to attach warnings to
 * @param {DependencyLocation} loc location for warnings
 * @returns {ResourceHintOptions} parsed hints (empty when no comments matched)
 */
const parseResourceHintOptions = (importOptions, module, loc) => {
	/** @type {ResourceHintOptions} */
	const hints = {};
	if (!importOptions) return hints;

	/**
	 * @param {string} message warning text
	 * @returns {void}
	 */
	const warn = (message) => {
		module.addWarning(new (getUnsupportedFeatureWarning())(message, loc));
	};

	if (importOptions.webpackPrefetch !== undefined) {
		if (typeof importOptions.webpackPrefetch === "boolean") {
			hints.prefetch = importOptions.webpackPrefetch;
		} else {
			warn(
				`\`webpackPrefetch\` expected a boolean, but received: ${String(importOptions.webpackPrefetch)}.`
			);
		}
	}
	if (importOptions.webpackPreload !== undefined) {
		if (typeof importOptions.webpackPreload === "boolean") {
			hints.preload = importOptions.webpackPreload;
		} else {
			warn(
				`\`webpackPreload\` expected a boolean, but received: ${String(importOptions.webpackPreload)}.`
			);
		}
	}
	if (importOptions.webpackFetchPriority !== undefined) {
		const fp = importOptions.webpackFetchPriority;
		if (fp === "high" || fp === "low" || fp === "auto" || fp === false) {
			hints.fetchPriority = fp;
		} else {
			warn(
				`\`webpackFetchPriority\` expected "low", "high", "auto" or false, but received: ${String(fp)}.`
			);
		}
	}
	if (importOptions.webpackAs !== undefined) {
		if (typeof importOptions.webpackAs === "string") {
			hints.as = importOptions.webpackAs;
		} else {
			warn(
				`\`webpackAs\` expected a string, but received: ${String(importOptions.webpackAs)}.`
			);
		}
	}
	if (importOptions.webpackType !== undefined) {
		if (typeof importOptions.webpackType === "string") {
			hints.type = importOptions.webpackType;
		} else {
			warn(
				`\`webpackType\` expected a string, but received: ${String(importOptions.webpackType)}.`
			);
		}
	}
	if (importOptions.webpackMedia !== undefined) {
		if (typeof importOptions.webpackMedia === "string") {
			hints.media = importOptions.webpackMedia;
		} else {
			warn(
				`\`webpackMedia\` expected a string, but received: ${String(importOptions.webpackMedia)}.`
			);
		}
	}

	return hints;
};

/**
 * Maps a request/filename to the value of the `<link>` `as` attribute. Best
 * effort - falls back to `"fetch"` when the type cannot be guessed. Pattern
 * matches against the path part, ignoring any query string suffix.
 * @param {string} request request/filename
 * @returns {string} value for the `as` attribute
 */
const guessAsAttribute = (request) => {
	// Test only the path part so the anchored patterns stay linear in length.
	const queryStart = request.indexOf("?");
	const path = queryStart === -1 ? request : request.slice(0, queryStart);
	if (/\.(?:png|jpe?g|gif|svg|webp|avif|bmp|ico|tiff?)$/i.test(path)) {
		return "image";
	}
	if (/\.(?:woff2?|ttf|otf|eot)$/i.test(path)) return "font";
	if (/\.css$/i.test(path)) return "style";
	if (/\.[cm]?jsx?$/i.test(path)) return "script";
	if (/\.[cm]?tsx?$/i.test(path)) return "script";
	if (/\.(?:mp3|wav|flac|aac|m4a|ogg|oga)$/i.test(path)) return "audio";
	if (/\.(?:mp4|webm|mkv|mov|m4v|ogv|avi)$/i.test(path)) return "video";
	if (/\.vtt$/i.test(path)) return "track";
	return "fetch";
};

/**
 * Whether `output.resourceHints` takes every `<link>` out. Read by each call site that
 * emits one, so a hint a magic comment asks for cannot reach the DOM where the
 * configuration forbids one. `false` only drops the automatic chunk hints.
 * @param {OutputNormalized} output the normalized `output` options
 * @returns {boolean} true when no resource hint may be emitted
 */
const resourceHintsOff = (output) => {
	const hints = output.resourceHints;
	return hints !== undefined && hints.initial === "none";
};

parseResourceHintOptions.guessAsAttribute = guessAsAttribute;
parseResourceHintOptions.resourceHintsOff = resourceHintsOff;

module.exports = parseResourceHintOptions;
