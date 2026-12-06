/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

/**
 * @typedef {object} ScopeLogData
 * @property {number} programStart where the program starts
 * @property {number} count events
 * @property {number[]} infos event kinds
 * @property {number[]} starts name starts
 * @property {number[]} ends name ends
 * @property {string[]} names names
 * @property {number} scopeCount scopes
 * @property {string[]} scopeTypes scope types
 * @property {string[]} blockTypes block types
 * @property {number[]} blockStarts block starts
 * @property {number[]} scopeStarts scope starts
 * @property {number[]} scopeEnds scope ends
 * @property {number[]} scopeFlags scope flags
 * @property {number[]} paramBoundaries parameter boundaries
 * @property {number} shorthandCount shorthands
 * @property {number[]} shorthands shorthand starts
 */

/**
 * Parses a concatenated module's generated code for its scopes, and returns
 * the scope log the parse wrote: plain arrays, which the main thread turns
 * into the scope tree without parsing again.
 * @param {string} code the generated code
 * @param {{ sourceType: "module" | "auto", importPhases: boolean }} options parse options
 * @returns {ScopeLogData | null} the log, or null when the parse failed and the main thread must report it
 */
const parseScopes = (code, options) => {
	const JavascriptParser = require("../javascript/JavascriptParser");
	const { A } = require("../javascript/syntax-parser");

	/** @type {number} */
	let program;
	try {
		program = JavascriptParser._parseScopes(code, {
			sourceType: options.sourceType,
			ranges: true,
			importPhases: options.importPhases
		});
	} catch (_err) {
		return null;
	}
	const tree = A._tree;
	const log = tree._scopeLog;
	tree._scopeLog = null;
	if (log === null) return null;
	const { count, scopeCount, shorthandCount } = log;
	return {
		programStart: tree._starts[program],
		count,
		infos: log.infos.slice(0, count),
		starts: log.starts.slice(0, count),
		ends: log.ends.slice(0, count),
		names: log.names.slice(0, count),
		scopeCount,
		scopeTypes: log.scopeTypes.slice(0, scopeCount),
		blockTypes: log.blockTypes.slice(0, scopeCount),
		blockStarts: log.blockStarts.slice(0, scopeCount),
		scopeStarts: log.scopeStarts.slice(0, scopeCount),
		scopeEnds: log.scopeEnds.slice(0, scopeCount),
		scopeFlags: log.scopeFlags.slice(0, scopeCount),
		paramBoundaries: log.paramBoundaries.slice(0, scopeCount),
		shorthandCount,
		shorthands: log.shorthands.slice(0, shorthandCount)
	};
};

module.exports.parseScopes = parseScopes;

/**
 * @param {[string, { sourceType: "module" | "auto", importPhases: boolean }][]} items codes and options
 * @returns {(ScopeLogData | null)[]} each one's log
 */
module.exports.parseScopesBatch = (items) =>
	items.map(([code, options]) => parseScopes(code, options));
