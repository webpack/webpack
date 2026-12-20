/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

const { isAbsolute, join } = require("../fs/fs");
const { fileURLToPath, path } = require("../util/path");

/** @import { InputFileSystem, JsonValue } from "../fs/fs.js" */
/** @typedef {string | Buffer<ArrayBufferLike>} StringOrBuffer */
/** @typedef {(input: StringOrBuffer, resourcePath: string, fs: InputFileSystem) => Promise<{ source: StringOrBuffer, sourceMap: string | RawSourceMap | undefined, fileDependencies: string[] }>} SourceMapExtractorFunction */
/** @import { RawSourceMap } from "webpack-sources" */
/** @typedef {(resourcePath: string) => Promise<StringOrBuffer>} ReadResource */

/**
 * Defines the source mapping url type used by this module.
 * @typedef {object} SourceMappingURL
 * @property {string} sourceMappingURL
 * @property {string} replacementString
 * @property {number} replacementStart
 */

// Matches only the last occurrence of sourceMappingURL
// No two `\s*` meet, even with an empty URL, so a failing match stays linear.
const innerRegex = /[#@]\s*sourceMappingURL\s*=\s*(?:([^\s'"]+)\s*)?/;

const validProtocolPattern = /^[a-z][a-z0-9+.-]*:/i;
const whitespaceRegex = /\s/;
const lineBreakRegex = /[\r\n\u2028\u2029]/;
const ambiguousCommentRegex = /['"`]|\*\//;
const ambiguousBlockCommentRegex = /['"`\]]|\*\/(?!$)/;

const sourceMappingURLRegex = new RegExp(
	"^(?:" +
		"/\\*\\s*" +
		// A `//` is allowed only right after a line break.
		"(?:(?<=\\n)//\\s*)?" +
		`(?:${innerRegex.source})` +
		"\\*/\\s*" +
		"|" +
		`//\\s*(?:${innerRegex.source})` +
		")$"
);

/**
 * Find the source mapping URL comment, leaving the URL undecoded.
 * @param {string} code source code content
 * @returns {SourceMappingURL} source mapping information with the raw URL
 */
function findSourceMappingURL(code) {
	let end = code.length;
	let lineStart = end;
	// ECMA-426's non-parsing extraction stops at code or ambiguous comments.
	// Block comments also support CSS and existing JavaScript annotations.
	while (end > 0) {
		while (end > 0 && whitespaceRegex.test(code[end - 1])) end--;
		if (end === 0) break;
		// Consecutive block comments can share a long line of generated code.
		if (lineStart >= end) {
			lineStart = end;
			while (lineStart > 0 && !lineBreakRegex.test(code[lineStart - 1])) {
				lineStart--;
			}
			while (lineStart < end && whitespaceRegex.test(code[lineStart])) {
				lineStart++;
			}
		}
		let start = lineStart;
		let comment;
		if (code.startsWith("//", start)) {
			comment = code.slice(start, end);
			if (ambiguousCommentRegex.test(comment)) break;
		} else if (code.endsWith("*/", end)) {
			start = code.lastIndexOf("/*", end - 2);
			if (start < 0) break;
			comment = code.slice(start, end);
			// An escaped opener or a character class can belong to a trailing RegExp.
			if (
				code[start - 1] === "\\" ||
				ambiguousBlockCommentRegex.test(comment)
			) {
				break;
			}
			// Comments cannot nest; an inner opener may only be comment text.
			if (
				start > 0 &&
				code.lastIndexOf("/*", start - 1) > code.lastIndexOf("*/", start - 1)
			) {
				break;
			}
		} else {
			break;
		}
		const match = sourceMappingURLRegex.exec(comment);
		if (match) {
			const sourceMappingURL = match[1] || match[2] || "";
			return {
				sourceMappingURL,
				replacementString: comment,
				replacementStart: start
			};
		}
		end = start;
	}

	return {
		sourceMappingURL: "",
		replacementString: "",
		replacementStart: 0
	};
}

/**
 * Extract source mapping URL from code comments
 * @param {string} code source code content
 * @returns {SourceMappingURL} source mapping information
 */
function getSourceMappingURL(code) {
	const result = findSourceMappingURL(code);
	// `fileURLToPath` decodes a `file:` URL itself; decoding it here too reads `%2541` as `A`
	if (result.sourceMappingURL && !/^file:/i.test(result.sourceMappingURL)) {
		result.sourceMappingURL = decodeURI(result.sourceMappingURL);
	}
	return result;
}

/**
 * Get absolute path for source file
 * @param {string} context context directory
 * @param {string} request file request
 * @param {string} sourceRoot source root directory
 * @returns {string} absolute path
 */
function getAbsolutePath(context, request, sourceRoot) {
	if (sourceRoot) {
		if (isAbsolute(sourceRoot)) {
			return join(undefined, sourceRoot, request);
		}

		return join(undefined, join(undefined, context, sourceRoot), request);
	}

	return join(undefined, context, request);
}

/**
 * Check if value is a URL
 * @param {string} value string to check
 * @returns {boolean} true if value is a URL
 */
function isURL(value) {
	return validProtocolPattern.test(value) && !isAbsolute(value);
}

/**
 * Fetch from multiple possible file paths
 * @param {ReadResource} readResource read resource function
 * @param {string[]} possibleRequests array of possible file paths
 * @param {string} errorsAccumulator accumulated error messages
 * @returns {Promise<{ path: string, data?: string }>} source content promise
 */
async function fetchPathsFromURL(
	readResource,
	possibleRequests,
	errorsAccumulator = ""
) {
	/** @type {StringOrBuffer} */
	let result;

	try {
		result = await readResource(possibleRequests[0]);
	} catch (error) {
		errorsAccumulator += `${/** @type {Error} */ (error).message}\n\n`;

		const [, ...tailPossibleRequests] = possibleRequests;

		if (tailPossibleRequests.length === 0) {
			/** @type {Error} */ (error).message = errorsAccumulator;

			throw error;
		}

		return fetchPathsFromURL(
			readResource,
			tailPossibleRequests,
			errorsAccumulator
		);
	}

	return {
		path: possibleRequests[0],
		data: result.toString("utf8")
	};
}

/**
 * Fetch source content from URL
 * @param {ReadResource} readResource The read resource function
 * @param {string} context context directory
 * @param {string} url source URL
 * @param {string=} sourceRoot source root directory
 * @param {boolean=} skipReading whether to skip reading file content
 * @returns {Promise<{ sourceURL: string, sourceContent?: StringOrBuffer }>} source content promise
 */
async function fetchFromURL(
	readResource,
	context,
	url,
	sourceRoot,
	skipReading = false
) {
	// 1. It's an absolute url and it is not `windows` path like `C:\dir\file`
	if (isURL(url)) {
		const protocol = /** @type {RegExpExecArray} */ (
			validProtocolPattern.exec(url)
		)[0].toLowerCase();
		if (protocol === "data:") {
			const sourceContent = skipReading ? "" : await readResource(url);

			return { sourceURL: "", sourceContent };
		}

		if (protocol === "file:") {
			const pathFromURL = fileURLToPath(url);
			const sourceURL = path.normalize(pathFromURL);
			const sourceContent = skipReading ? "" : await readResource(sourceURL);

			return { sourceURL, sourceContent };
		}

		const sourceContent = skipReading ? "" : await readResource(url);
		return { sourceURL: url, sourceContent };
	}

	// 3. Absolute path
	if (isAbsolute(url)) {
		let sourceURL = path.normalize(url);

		/** @type {undefined | StringOrBuffer} */
		let sourceContent;

		if (!skipReading) {
			/** @type {string[]} */
			const possibleRequests = [sourceURL];

			if (url.startsWith("/")) {
				possibleRequests.push(
					getAbsolutePath(context, sourceURL.slice(1), sourceRoot || "")
				);
			}

			const result = await fetchPathsFromURL(readResource, possibleRequests);

			sourceURL = result.path;
			sourceContent = result.data;
		}

		return { sourceURL, sourceContent };
	}

	// 4. Relative path
	const sourceURL = getAbsolutePath(context, url, sourceRoot || "");
	/** @type {undefined | StringOrBuffer} */
	let sourceContent;

	if (!skipReading) {
		sourceContent = await readResource(sourceURL);
	}

	return { sourceURL, sourceContent };
}

/**
 * Checks an array field of a source map.
 * @param {JsonValue | undefined} value the field's value
 * @param {boolean} allowNull whether entries may be null
 * @returns {boolean} true when it is an array of strings
 */
const isStringArray = (value, allowNull) =>
	Array.isArray(value) &&
	value.every(
		(item) =>
			typeof item === "string" ||
			(allowNull && (item === null || item === undefined))
	);

/**
 * Finds a field of a parsed source map that later steps can't consume.
 * @param {JsonValue} map the parsed source map
 * @returns {string | undefined} why the source map is invalid, if it is
 */
const getInvalidSourceMapReason = (map) => {
	if (typeof map !== "object" || map === null || Array.isArray(map)) {
		return "A source map must be an object.";
	}
	const { mappings, sources, sourcesContent, names, sourceRoot } = map;
	if (typeof mappings !== "string") {
		return 'The "mappings" field must be a string.';
	}
	if (!isStringArray(sources, false)) {
		return 'The "sources" field must be an array of strings.';
	}
	if (
		sourcesContent !== undefined &&
		sourcesContent !== null &&
		!isStringArray(sourcesContent, true)
	) {
		return 'The "sourcesContent" field must be an array of strings or nulls.';
	}
	if (names !== undefined && names !== null && !isStringArray(names, false)) {
		return 'The "names" field must be an array of strings.';
	}
	if (
		sourceRoot !== undefined &&
		sourceRoot !== null &&
		typeof sourceRoot !== "string"
	) {
		return 'The "sourceRoot" field must be a string.';
	}
};

/**
 * Extract source map from code content
 * @param {StringOrBuffer} stringOrBuffer The input code content as string or buffer
 * @param {string} resourcePath The path to the resource file
 * @param {ReadResource} readResource The read resource function
 * @returns {Promise<{ source: StringOrBuffer, sourceMap: string | RawSourceMap | undefined }>} Promise resolving to extracted source map information
 */
async function extractSourceMap(stringOrBuffer, resourcePath, readResource) {
	const input =
		typeof stringOrBuffer === "string"
			? stringOrBuffer
			: stringOrBuffer.toString("utf8");
	const inputSourceMap = undefined;
	const output = {
		source: stringOrBuffer,
		sourceMap: inputSourceMap
	};
	const { sourceMappingURL, replacementString, replacementStart } =
		getSourceMappingURL(input);

	if (!sourceMappingURL) {
		return output;
	}

	const baseContext = path.dirname(resourcePath);

	const { sourceURL, sourceContent } = await fetchFromURL(
		readResource,
		baseContext,
		sourceMappingURL
	);

	if (!sourceContent) {
		return output;
	}

	/** @type {JsonValue} */
	const parsed = JSON.parse(
		sourceContent.toString("utf8").replace(/^\)\]\}'/, "")
	);
	const invalidReason = getInvalidSourceMapReason(parsed);
	if (invalidReason !== undefined) {
		throw new Error(`Failed to parse source map. ${invalidReason}`);
	}
	const map = /** @type {RawSourceMap} */ (parsed);

	const context = sourceURL ? path.dirname(sourceURL) : baseContext;

	const resolvedSources = await Promise.all(
		map.sources.map(
			async (/** @type {string} */ source, /** @type {number} */ i) => {
				const originalSourceContent =
					map.sourcesContent &&
					typeof map.sourcesContent[i] !== "undefined" &&
					map.sourcesContent[i] !== null
						? map.sourcesContent[i]
						: undefined;
				const skipReading = typeof originalSourceContent !== "undefined";
				// We do not skipReading here, because we need absolute paths in sources.
				// This is necessary so that for sourceMaps with the same file structure in sources, name collisions do not occur.
				// https://github.com/webpack-contrib/source-map-loader/issues/51
				let { sourceURL, sourceContent } = await fetchFromURL(
					readResource,
					context,
					source,
					map.sourceRoot,
					skipReading
				);

				if (skipReading) {
					sourceContent = originalSourceContent;
				}

				// Return original value of `source` when error happens
				return { sourceURL, sourceContent };
			}
		)
	);

	/** @type {RawSourceMap} */
	const newMap = { ...map };

	newMap.sources = [];
	newMap.sourcesContent = [];

	delete newMap.sourceRoot;

	for (const source of resolvedSources) {
		const { sourceURL = "", sourceContent } = source;

		newMap.sources.push(sourceURL);
		newMap.sourcesContent.push(
			sourceContent ? sourceContent.toString("utf8") : ""
		);
	}

	const sourcesContentIsEmpty =
		newMap.sourcesContent.filter(Boolean).length === 0;

	if (sourcesContentIsEmpty) {
		delete newMap.sourcesContent;
	}

	return {
		source:
			input.slice(0, replacementStart) +
			input.slice(replacementStart + replacementString.length),
		sourceMap: newMap
	};
}

/**
 * Remove the source mapping URL comment without reading the source map it references.
 * @param {StringOrBuffer} stringOrBuffer The input code content as string or buffer
 * @returns {StringOrBuffer} the code without the comment, or the input itself when it has none
 */
function removeSourceMappingURL(stringOrBuffer) {
	const input =
		typeof stringOrBuffer === "string"
			? stringOrBuffer
			: stringOrBuffer.toString("utf8");
	const { sourceMappingURL, replacementString, replacementStart } =
		findSourceMappingURL(input);

	if (!sourceMappingURL) {
		return stringOrBuffer;
	}

	return (
		input.slice(0, replacementStart) +
		input.slice(replacementStart + replacementString.length)
	);
}

extractSourceMap.getSourceMappingURL = getSourceMappingURL;
extractSourceMap.removeSourceMappingURL = removeSourceMappingURL;

module.exports = extractSourceMap;
