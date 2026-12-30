/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Florent Cailhol @ooflorent
*/

"use strict";

const {
	compareModulesByPreOrderIndexOrIdentifier
} = require("../util/comparators");
const {
	assignDeterministicIds,
	getFullModuleName,
	getUsedModuleIdsAndModules
} = require("./IdHelpers");

/** @import Compiler from "../Compiler.js" */
/** @import Module from "../module/Module.js" */

/**
 * Defines the deterministic module ids plugin options type used by this module.
 * @typedef {object} DeterministicModuleIdsPluginOptions
 * @property {string=} context context relative to which module identifiers are computed
 * @property {((module: Module) => boolean)=} test selector function for modules
 * @property {number=} maxLength maximum id length in characters (used as starting point), 3 when only `fixedLength` is set
 * @property {number=} salt hash salt for ids
 * @property {boolean=} fixedLength do not increase the maxLength to find an optimal id space size
 * @property {boolean=} failOnConflict throw an error when id conflicts occur (instead of rehashing)
 */

const PLUGIN_NAME = "DeterministicModuleIdsPlugin";

// An id opens with a letter, `_` or `$` and goes on with those or a digit, so
// it is an identifier: never a number, and a bare key wherever one fits.
const FIRST_CHARACTERS =
	"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_$";
const NEXT_CHARACTERS = `${FIRST_CHARACTERS}0123456789`;

// WHY: a hashed id costs gzip about log2 of its space, whatever its spelling,
// so the space doubles rather than growing by a whole character.
// Ids stay put until the module count crosses a step.
const RANGE_FACTOR = 2;
// A fifth of the space filled: shorter ids for a few more that a new module
// moves.
const SPACE_PER_ID = 5;

/**
 * Counts the ids no longer than a length.
 * @param {number} maxLength the length in characters
 * @returns {number} how many ids there are
 */
const getIdSpace = (maxLength) => {
	let ofLength = FIRST_CHARACTERS.length;
	let space = ofLength;
	for (let i = 1; i < maxLength && space < Number.MAX_SAFE_INTEGER; i++) {
		ofLength *= NEXT_CHARACTERS.length;
		space += ofLength;
	}
	return Math.min(space, Number.MAX_SAFE_INTEGER);
};

/**
 * Writes a number as an id, the smaller numbers in the shorter ids.
 * @param {number} number a non-negative integer
 * @returns {string} its id
 */
const toCompactId = (number) => {
	let rest = number;
	let ofLength = FIRST_CHARACTERS.length;
	let length = 1;
	while (rest >= ofLength) {
		rest -= ofLength;
		ofLength *= NEXT_CHARACTERS.length;
		length++;
	}
	let id = "";
	for (let i = 1; i < length; i++) {
		id = NEXT_CHARACTERS[rest % NEXT_CHARACTERS.length] + id;
		rest = Math.floor(rest / NEXT_CHARACTERS.length);
	}
	return FIRST_CHARACTERS[rest] + id;
};

class DeterministicModuleIdsPlugin {
	/**
	 * Creates an instance of DeterministicModuleIdsPlugin.
	 * @param {DeterministicModuleIdsPluginOptions=} options options
	 */
	constructor(options = {}) {
		/** @type {DeterministicModuleIdsPluginOptions} */
		this.options = options;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		// WHY: records kept only in memory would pin a watch rebuild's ids,
		// so it would print differently from a fresh build of the same files.
		const pinned = Boolean(
			compiler.options.recordsInputPath || compiler.options.recordsOutputPath
		);
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			// String ids keep records of their own, which nothing else revives.
			/** @type {Map<Module, string>} */
			const assigned = new Map();
			// A reused seal keeps the ids, and the records, of the build before.
			let assignedHere = false;
			compilation.hooks.recordModules.tap(PLUGIN_NAME, (modules, records) => {
				if (!assignedHere || !pinned) return;
				// A module gone from this build keeps its record, as recorded numbers do.
				if (!records.hashedModuleIds) records.hashedModuleIds = {};
				const hashedModuleIds = records.hashedModuleIds;
				const context = this.options.context
					? this.options.context
					: compiler.context;
				for (const [module, id] of assigned) {
					if (compilation.chunkGraph.getModuleId(module) !== id) continue;
					hashedModuleIds[getFullModuleName(module, context, compiler.root)] =
						id;
				}
			});
			compilation.hooks.moduleIds.tap(PLUGIN_NAME, () => {
				assignedHere = true;
				const chunkGraph = compilation.chunkGraph;
				const context = this.options.context
					? this.options.context
					: compiler.context;
				const failOnConflict = this.options.failOnConflict || false;
				const fixedLength = this.options.fixedLength || false;
				const maxLength = this.options.maxLength || (fixedLength ? 3 : 0);
				const salt = this.options.salt || 0;
				let conflicts = 0;

				const [usedIds, found] = getUsedModuleIdsAndModules(
					compilation,
					this.options.test
				);
				let modules = found;
				const recorded =
					pinned && compilation.records !== null
						? compilation.records.hashedModuleIds
						: undefined;
				/** @type {(a: Module, b: Module) => -1 | 0 | 1} */
				const comparator = failOnConflict
					? () => 0
					: compareModulesByPreOrderIndexOrIdentifier(compilation.moduleGraph);
				if (recorded !== undefined) {
					// A module keeps its recorded id where nothing took it since;
					// where two record one, the first in pre-order keeps it.
					found.sort(
						compareModulesByPreOrderIndexOrIdentifier(compilation.moduleGraph)
					);
					modules = [];
					for (const module of found) {
						const name = getFullModuleName(module, context, compiler.root);
						const id = Object.prototype.hasOwnProperty.call(recorded, name)
							? recorded[name]
							: undefined;
						if (id !== undefined && !usedIds.has(id)) {
							usedIds.add(id);
							chunkGraph.setModuleId(module, id);
							assigned.set(module, id);
						} else {
							modules.push(module);
						}
					}
					// Ids of modules gone from this build stay taken for it.
					for (const name of Object.keys(recorded)) {
						usedIds.add(recorded[name]);
					}
				}
				assignDeterministicIds(
					modules,
					(module) => getFullModuleName(module, context, compiler.root),
					comparator,
					(module, number) => {
						const id = toCompactId(number);
						const size = usedIds.size;
						usedIds.add(id);
						if (size === usedIds.size) {
							conflicts++;
							return false;
						}
						chunkGraph.setModuleId(module, id);
						assigned.set(module, id);
						return true;
					},
					[maxLength ? getIdSpace(maxLength) : NEXT_CHARACTERS.length],
					fixedLength ? 0 : RANGE_FACTOR,
					usedIds.size,
					salt,
					SPACE_PER_ID
				);
				if (failOnConflict && conflicts) {
					throw new Error(
						`Assigning deterministic module ids has lead to ${conflicts} conflict${
							conflicts > 1 ? "s" : ""
						}.\nIncrease the 'maxLength' to increase the id space and make conflicts less likely (recommended when there are many conflicts or application is expected to grow), or add an 'salt' number to try another hash starting value in the same id space (recommended when there is only a single conflict).`
					);
				}
			});
		});
	}
}

module.exports = DeterministicModuleIdsPlugin;
