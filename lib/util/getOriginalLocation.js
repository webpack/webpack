/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { decodeMappings } = require("./createMappings");

/** @import { Source } from "webpack-sources" */
/** @import { DecodedSegment } from "./createMappings.js" */
/** @import Module from "../module/Module.js" */
/** @import { DependencyLocation, RealDependencyLocation, SourcePosition } from "../graph/Dependency.js" */

/** @type {WeakMap<Source, DecodedSegment[][] | null>} */
const decodedMappingsCache = new WeakMap();

/**
 * The decoded mappings of a module's source map, when the map describes a
 * single original file; positions in a map with several sources may belong
 * to another file than the module's.
 * @param {Source} source the module's source after its loaders
 * @returns {DecodedSegment[][] | null} the segments of each generated line, null without a usable map
 */
const getDecodedMappings = (source) => {
	let lines = decodedMappingsCache.get(source);
	if (lines !== undefined) return lines;
	const map = source.map({ columns: true });
	lines =
		map && map.sources.length === 1 && typeof map.mappings === "string"
			? decodeMappings(map.mappings)
			: null;
	decodedMappingsCache.set(source, lines);
	return lines;
};

/**
 * Maps a generated position through the segment that starts at or before it
 * on its line, keeping the distance from that segment; a position without a
 * column maps through the line's first mapped segment.
 * @param {DecodedSegment[][]} lines the segments of each generated line
 * @param {SourcePosition} position the 1-based line and 0-based column in the generated code
 * @returns {SourcePosition | undefined} the position in the original file, undefined when its line has no mapping before it
 */
const getOriginalPosition = (lines, position) => {
	const line = lines[position.line - 1];
	if (line === undefined) return undefined;
	const { column } = position;
	/** @type {DecodedSegment | undefined} */
	let found;
	for (const segment of line) {
		if (column === undefined) {
			if (segment.length === 1) continue;
			found = segment;
			break;
		}
		if (segment[0] > column) break;
		found = segment.length === 1 ? undefined : segment;
	}
	if (found === undefined) return undefined;
	const originalLine = /** @type {number} */ (found[2]) + 1;
	if (column === undefined) return { line: originalLine };
	return {
		line: originalLine,
		column: /** @type {number} */ (found[3]) + column - found[0]
	};
};

/**
 * The location in the file a module was read from, mapped back through the
 * source map its loaders returned; `loc` itself when nothing maps it.
 * @param {Module} module the module the location is in
 * @param {DependencyLocation} loc the location in the module's source after its loaders
 * @returns {DependencyLocation} the location in the original file
 */
const getOriginalLocation = (module, loc) => {
	if (!("start" in loc) || !loc.start) return loc;
	const source = module.originalSource();
	if (!source) return loc;
	const lines = getDecodedMappings(source);
	if (lines === null) return loc;
	const start = getOriginalPosition(lines, loc.start);
	if (start === undefined) return loc;
	/** @type {RealDependencyLocation} */
	const result = { start };
	const end = loc.end && getOriginalPosition(lines, loc.end);
	if (
		end &&
		(end.line > start.line ||
			(end.line === start.line &&
				(end.column === undefined ||
					start.column === undefined ||
					end.column >= start.column)))
	) {
		result.end = end;
	}
	if (loc.index !== undefined) result.index = loc.index;
	return result;
};

module.exports = getOriginalLocation;
