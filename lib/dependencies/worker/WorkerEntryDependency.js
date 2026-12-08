/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Sebastian Beltran @bjohansebas
*/

"use strict";

const EntryDependency = require("../../entry/EntryDependency");
const Dependency = require("../../graph/Dependency");
const makeSerializable = require("../../util/makeSerializable");

/** @import { ReferencedExports } from "../../graph/Dependency.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import { RuntimeSpec } from "../../util/runtime.js" */

class WorkerEntryDependency extends EntryDependency {
	/**
	 * Returns no exports: a Web Worker runs an entry the `additionalEntries` hook adds, but never reads what it exports.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @param {RuntimeSpec} runtime the runtime for which the module is analysed
	 * @returns {ReferencedExports} referenced exports
	 */
	getReferencedExports(moduleGraph, runtime) {
		return Dependency.NO_EXPORTS_REFERENCED;
	}
}

makeSerializable(
	WorkerEntryDependency,
	"webpack/lib/dependencies/worker/WorkerEntryDependency"
);

module.exports = WorkerEntryDependency;
