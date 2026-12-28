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
 * @property {number=} maxLength maximum id length in digits (used as starting point); set, or with `fixedLength`, ids are numbers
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
// so the space doubles rather than growing tenfold as numeric ids do.
// Ids stay put until the module count crosses a step.
const RANGE_FACTOR = 2;
// A fifth of the space filled, numbers a twentieth: shorter ids for a few
// more that a new module moves.
const SPACE_PER_ID = 5;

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
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			compilation.hooks.moduleIds.tap(PLUGIN_NAME, () => {
				const chunkGraph = compilation.chunkGraph;
				const context = this.options.context
					? this.options.context
					: compiler.context;
				// A length in digits asks for numbers, as ids were before.
				const numeric =
					this.options.maxLength !== undefined ||
					this.options.fixedLength !== undefined;
				const maxLength = this.options.maxLength || 3;
				const failOnConflict = this.options.failOnConflict || false;
				const fixedLength = this.options.fixedLength || false;
				const salt = this.options.salt || 0;
				let conflicts = 0;

				const [usedIds, modules] = getUsedModuleIdsAndModules(
					compilation,
					this.options.test
				);
				assignDeterministicIds(
					modules,
					(module) => getFullModuleName(module, context, compiler.root),
					failOnConflict
						? () => 0
						: compareModulesByPreOrderIndexOrIdentifier(
								compilation.moduleGraph
							),
					(module, number) => {
						const id = numeric ? number : toCompactId(number);
						const size = usedIds.size;
						usedIds.add(`${id}`);
						if (size === usedIds.size) {
							conflicts++;
							return false;
						}
						chunkGraph.setModuleId(module, id);
						return true;
					},
					[numeric ? 10 ** maxLength : NEXT_CHARACTERS.length],
					numeric ? (fixedLength ? 0 : 10) : RANGE_FACTOR,
					usedIds.size,
					salt,
					numeric ? 20 : SPACE_PER_ID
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
