/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// cspell:ignore nostructure

/**
 * Optimizes a dynamic module with Binaryen as `-O3` does, in less time: that
 * one goes over every function, then up to five times more over each one others
 * are put in. Here all of those go in first, and what results is gone over once.
 */

const { threadBranches } = require("./branches");

/** @typedef {import("binaryen").default.Module} BinaryenModule */
/** @import { Binaryen } from "./emit.js" */

// What goes over the module: once before its functions, once after them.
const BEFORE = [
	"duplicate-function-elimination",
	"memory-packing",
	"once-reduction",
	"simplify-globals",
	"remove-unused-module-elements",
	"dae",
	"inlining"
];
const AFTER = [
	"duplicate-function-elimination",
	"duplicate-import-elimination",
	"simplify-globals",
	"remove-unused-module-elements",
	"reorder-globals"
];
// What goes over each function: of the thirty passes of `-O3`, those the size
// or the speed of the CSS and the Markdown minifier shows. One more is last.
const EACH = [
	"remove-unused-names",
	"optimize-instructions",
	"precompute-propagate",
	"code-pushing",
	"simplify-locals-nostructure",
	"vacuum",
	"reorder-locals",
	"local-cse",
	"coalesce-locals",
	"code-folding",
	"remove-unused-brs",
	"vacuum"
];
// What the name of a function ends with that stays out of those it is called in,
// as it is there to take the room of what it does once.
const APART = "~";
// What makes one of calls that stand in two places, whose sites it leaves to
// chance: of whole functions alike, and of the ends of branches alike.
const MERGING = new Set(["duplicate-function-elimination", "code-folding"]);

/**
 * @param {BinaryenModule} module a module
 * @param {Binaryen} binaryen Binaryen
 * @returns {Map<string, string>} the types and the number of locals of each function it has, by name, which change with what is put in one
 */
const shapesOf = (module, binaryen) => {
	/** @type {Map<string, string>} */
	const shapes = new Map();
	for (let i = 0; i < module.getNumFunctions(); i++) {
		const {
			name,
			module: from,
			params,
			results,
			vars
		} = binaryen.getFunctionInfo(module.getFunctionByIndex(i));
		if (!from) shapes.set(name, `${params} ${results} ${vars.length}`);
	}
	return shapes;
};

/**
 * What is known of a module that is optimized.
 * @typedef {object} Optimizing
 * @property {boolean=} isLibrary whether a program is yet to be added to it, whose branches are made then; false by default
 * @property {Map<string, string>=} optimized what `shapesOf` gave of the functions optimized before
 * @property {Set<string>=} thrown when each call that is left has to stand where it did, the functions of the runtime the program calls that may throw
 */

/**
 * @param {BinaryenModule} module the module, Binaryen's settings those to optimize with
 * @param {Binaryen} binaryen Binaryen
 * @param {Optimizing=} options what is known of it
 * @returns {void}
 */
const optimizeModule = (
	module,
	binaryen,
	{ isLibrary = false, optimized = new Map(), thrown } = {}
) => {
	const allowed = (/** @type {string[]} */ passes) =>
		thrown === undefined ? passes : passes.filter((pass) => !MERGING.has(pass));
	// What a function seldom goes to as it starts stays out of it: see
	// `emitAgain` and `otherName` of `emit.js`.
	const apart = ["*+", "*?", `*${APART}`];
	// Put in the function that calls it, a call would stand nowhere.
	if (thrown !== undefined) apart.push(...thrown);
	for (const name of apart) {
		binaryen.setPassArgument("no-inline", name);
		module.runPasses(["no-inline"]);
	}
	binaryen.setPassArgument("no-inline", null);
	module.runPasses(allowed(BEFORE));
	const each = allowed(EACH);
	if (optimized.size === 0) {
		module.runPasses(each);
	} else {
		for (const [name, shape] of shapesOf(module, binaryen)) {
			if (optimized.get(name) !== shape) {
				module.runPassesOnFunction(name, each);
			}
		}
	}
	module.runPasses(allowed(AFTER));
	if (!isLibrary) threadBranches(module, binaryen);
	// Folds what the branches leave to fold, too.
	module.runPasses(["optimize-instructions"]);
};

module.exports = { APART, optimizeModule, shapesOf };
