/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { SourceMapSource } = require("webpack-sources");
const { decodeVLQ } = require("./createMappings");

/** @import { Source } from "webpack-sources" */
/** @import Module from "../module/Module.js" */
/** @import DependenciesBlock from "../graph/DependenciesBlock.js" */
/** @import { DependencyLocation, RealDependencyLocation, SourcePosition } from "../graph/Dependency.js" */

/** @typedef {Map<Source, string | null>} MappingsCache each source's `mappings`, null without a usable map */

// drops the parsed map only where its buffer or string copy is also kept
const CLEAR_PARSED_MAP = { source: false, maps: true, parsedMap: true };

const SEMICOLON = 59;
const COMMA = 44;

/**
 * The `mappings` of the source map a module's loaders returned, when it
 * describes a single original file; positions in a map with several sources
 * may belong to another file than the module's.
 * @param {Source} source the module's source after its loaders
 * @param {MappingsCache} cache the mappings already read
 * @returns {string | null} the `mappings`, null without a usable map
 */
const getMappings = (source, cache) => {
	// any other source's map, if it has one, maps each position to itself
	if (!(source instanceof SourceMapSource)) return null;
	let mappings = cache.get(source);
	if (mappings !== undefined) return mappings;
	const map = source.map({ columns: true });
	// reading the map parses it onto the source, which the module keeps
	source.clearCache(CLEAR_PARSED_MAP);
	mappings =
		map && map.sources.length === 1 && typeof map.mappings === "string"
			? map.mappings
			: null;
	cache.set(source, mappings);
	return mappings;
};

/**
 * Whether `loc` is where one of a module's dependencies sits, the only
 * locations known to be in its source after its loaders; a diagnostic of
 * another origin, such as a type checker's, may already name the original.
 * @param {Module} module the module
 * @param {RealDependencyLocation} loc the location
 * @returns {boolean} whether a dependency of the module sits there
 */
const isDependencyLocation = (module, loc) => {
	const { presentationalDependencies } = module;
	if (presentationalDependencies !== undefined) {
		for (const dependency of presentationalDependencies) {
			if (dependency.isLocatedAt(loc)) return true;
		}
	}
	/** @type {DependenciesBlock[]} */
	const blocks = [module];
	for (let i = 0; i < blocks.length; i++) {
		const block = blocks[i];
		for (const dependency of block.dependencies) {
			if (dependency.isLocatedAt(loc)) return true;
		}
		for (const child of block.blocks) blocks.push(child);
	}
	return false;
};

/**
 * Maps a generated position through the segment that starts at or before it
 * on its line, keeping the distance from that segment. Segments are decoded
 * as the scan passes them, so no segment is kept.
 * @param {string} mappings a VLQ encoded `mappings` string
 * @param {SourcePosition} position the 1-based line and 0-based column in the generated code
 * @returns {Required<SourcePosition> | undefined} the position in the original file, undefined without a mapping before it on its line
 */
const getOriginalPosition = (mappings, position) => {
	// a dependency's location always has its columns
	const column = /** @type {number} */ (position.column);
	const { length } = mappings;
	const targetLine = position.line - 1;
	let line = 0;
	let index = 0;
	let generatedColumn = 0;
	let originalLine = 0;
	let originalColumn = 0;
	// the closest segment at or before `column`: its generated column, or -1
	let foundGenerated = -1;
	let foundMapped = false;
	let foundLine = 0;
	let foundColumn = 0;
	while (index < length) {
		const code = mappings.charCodeAt(index);
		if (code === SEMICOLON) {
			if (line === targetLine) break;
			line++;
			generatedColumn = 0;
			index++;
			continue;
		}
		if (code === COMMA) {
			index++;
			continue;
		}
		// generated column, then source index, original line and column, name
		let field = 0;
		while (index < length) {
			const next = mappings.charCodeAt(index);
			if (next === COMMA || next === SEMICOLON) break;
			const { value, end } = decodeVLQ(mappings, index);
			if (end === index) return undefined;
			index = end;
			if (field === 0) generatedColumn += value;
			else if (field === 2) originalLine += value;
			else if (field === 3) originalColumn += value;
			field++;
		}
		if (
			line !== targetLine ||
			generatedColumn > column ||
			generatedColumn < foundGenerated
		) {
			continue;
		}
		foundGenerated = generatedColumn;
		foundMapped = field >= 4;
		foundLine = originalLine;
		foundColumn = originalColumn;
	}
	if (foundGenerated === -1 || !foundMapped) return undefined;
	return {
		line: foundLine + 1,
		column: foundColumn + column - foundGenerated
	};
};

/**
 * The location in the file a module was read from, mapped back through the
 * source map its loaders returned; `loc` itself when nothing maps it.
 * @param {Module} module the module the location is in
 * @param {DependencyLocation} loc the location in the module's source after its loaders
 * @param {MappingsCache} cache the mappings already read, kept by the caller for as long as its sources may be asked again
 * @returns {DependencyLocation} the location in the original file
 */
const getOriginalLocation = (module, loc, cache) => {
	if (!("start" in loc) || !loc.start) return loc;
	const source = module.originalSource();
	if (!source) return loc;
	const mappings = getMappings(source, cache);
	if (mappings === null || !isDependencyLocation(module, loc)) return loc;
	const start = getOriginalPosition(mappings, loc.start);
	if (start === undefined) return loc;
	/** @type {RealDependencyLocation} */
	const result = { start };
	const end = loc.end && getOriginalPosition(mappings, loc.end);
	if (
		end &&
		(end.line > start.line ||
			(end.line === start.line && end.column >= start.column))
	) {
		result.end = end;
	}
	if (loc.index !== undefined) result.index = loc.index;
	return result;
};

module.exports = getOriginalLocation;
