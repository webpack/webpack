/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { isInteropDefault } = require("../../graph/interopIds");

/** @import Dependency from "../../graph/Dependency.js" */
/** @import Module from "../../module/Module.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import { Range } from "../../javascript/JavascriptParser.js" */

/** @typedef {Range[]} IdRanges */

/**
 * @summary Get the subset of ids and their corresponding range in an id chain that should be re-rendered by webpack.
 * Only those in the chain that are actually referring to namespaces or imports should be re-rendered.
 * Deeper member accessors on the imported object should not be re-rendered.  If deeper member accessors are re-rendered,
 * there is a potential loss of meaning with rendering a quoted accessor as an unquoted accessor, or vice versa,
 * because minifiers treat quoted accessors differently.  e.g. import { a } from "./module"; a["b"] vs a.b
 * @param {string[]} untrimmedIds chained ids
 * @param {Range} untrimmedRange range encompassing allIds
 * @param {IdRanges | undefined} ranges cumulative range of ids for each of allIds
 * @param {ModuleGraph} moduleGraph moduleGraph
 * @param {Dependency} dependency dependency
 * @returns {{ trimmedIds: string[], trimmedRange: Range }} computed trimmed ids and cumulative range of those ids
 */
module.exports.getTrimmedIdsAndRange = (
	untrimmedIds,
	untrimmedRange,
	ranges,
	moduleGraph,
	dependency
) => {
	let trimmedIds = trimIdsToThoseImported(
		untrimmedIds,
		moduleGraph,
		dependency
	);
	const written = /** @type {Dependency & { ids?: string[] }} */ (dependency)
		.ids;
	if (written !== undefined && trimmedIds.length !== untrimmedIds.length) {
		// A skipped re-export may read a member of its own (`require("./a").b`),
		// which the source doesn't spell, so it can't be left to the source.
		let start = untrimmedIds.length;
		for (
			let i = written.length - 1;
			start > trimmedIds.length &&
			i >= 0 &&
			untrimmedIds[start - 1] === written[i];
			i--
		) {
			start--;
		}
		trimmedIds = untrimmedIds.slice(0, start);
	}
	let trimmedRange = untrimmedRange;
	if (trimmedIds.length !== untrimmedIds.length) {
		// `dep.idRanges` is right-aligned with `dep.names`: the two may differ in
		// length, but their last elements correspond, which is what turns the count
		// of trimmed ids into the replacement range.
		const idx =
			ranges === undefined
				? -1 /* trigger failure case below */
				: ranges.length + (trimmedIds.length - untrimmedIds.length);
		if (idx < 0 || idx >= /** @type {Range[]} */ (ranges).length) {
			// cspell:ignore minifiers
			// Should not happen but we can't throw an error here because of backward compatibility with
			// external plugins in wp5.  Instead, we just disable trimming for now.  This may break some minifiers.
			trimmedIds = untrimmedIds;
			// TODO in the next major release: remove the "trimmedIds = ids" above and uncomment the following line instead.
			// throw new Error("Missing range starts data for id replacement trimming.");
		} else {
			trimmedRange = /** @type {Range[]} */ (ranges)[idx];
		}
	}

	return { trimmedIds, trimmedRange };
};

/**
 * @summary Determine which IDs in the id chain are actually referring to namespaces or imports,
 * and which are deeper member accessors on the imported object.
 * @param {string[]} ids untrimmed ids
 * @param {ModuleGraph} moduleGraph moduleGraph
 * @param {Dependency} dependency dependency
 * @returns {string[]} trimmed ids
 */
function trimIdsToThoseImported(ids, moduleGraph, dependency) {
	/** @type {string[] | undefined} */
	let trimmedIds;
	let currentExportsInfo = moduleGraph.getExportsInfo(
		/** @type {Module} */ (moduleGraph.getModule(dependency))
	);
	const connection = moduleGraph.getConnection(dependency);
	for (let i = 0; i < ids.length; i++) {
		if (i === 0 && ids[i] === "default") {
			if (connection && isInteropDefault(moduleGraph, connection, ids)) {
				continue;
			}
			const nestedInfo = currentExportsInfo
				.getExportInfo(ids[i])
				.getNestedExportsInfo();
			if (nestedInfo) currentExportsInfo = nestedInfo;
			continue;
		}
		const exportInfo = currentExportsInfo.getExportInfo(ids[i]);
		if (exportInfo.provided === false) {
			// json imports have nested ExportInfo for elements that things that are not actually exported, so check .provided
			trimmedIds = ids.slice(0, i);
			break;
		}
		const nestedInfo = exportInfo.getNestedExportsInfo();
		if (!nestedInfo) {
			// once all nested exports are traversed, the next item is the actual import so stop there
			trimmedIds = ids.slice(0, i + 1);
			break;
		}
		currentExportsInfo = nestedInfo;
	}
	// Never trim to nothing.  This can happen for invalid imports (e.g. import { notThere } from "./module", or import { anything } from "./missingModule")
	return trimmedIds !== undefined && trimmedIds.length ? trimmedIds : ids;
}
