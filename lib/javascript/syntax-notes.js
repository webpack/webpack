/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// What printing a node leaves for the nodes printed after it, and for what
// compression is asked by then, where no text says it.

/** @import { MinifierVariable, TreeDefinition } from "./syntax-printer.js" */

/**
 * What printing noted that is no collection.
 * @typedef {object} Notes
 * @property {number} setterValue the function of the setter being printed, whose one parameter stays
 * @property {boolean} foldsAtPrint whether a constant folds where it is printed: only what is inlined
 */

/** @type {Notes} */
const notes = {
	setterValue: 0,
	foldsAtPrint: false
};

// #region branches

/** @type {Map<number, number>} by `findIfForm`, the expressions between `return t?x:` and the `return` it pairs with, 1 the first, 2 the others and 4 one that printed nothing, and that `return`, 3 */
const sequencedExits = new Map();
// #endregion

// #region call-folds

// The calls printed bare as an operation, `f**2` for `Math.pow(f,2)`.
/** @type {Set<number>} */
const operationCalls = new Set();
// #endregion

// #region constant-names

// The definitions no name of which prints, which take no name.
/** @type {Set<MinifierVariable>} */
const unprinted = new Set();
// #endregion

// #region dropping

// The sequences printed as their one item left, bare where they stood.
/** @type {Set<number>} */
const bareSequences = new Set();
// The sequences of two printed as the assignment their last value reads.
/** @type {Set<number>} */
const assignedSequences = new Set();
// By name, how many of its reads are of aliases that go.
/** @type {Map<TreeDefinition, number>} */
const aliasReadCounts = new Map();
/**
 * Members whose object printed the missing read already.
 * @type {Set<number>}
 */
const literalMissMembers = new Set();
/**
 * Side-effect texts of a literal, saved before its printer consumes them.
 * @type {Map<number, string[]>}
 */
const literalEffectTexts = new Map();
/**
 * Side-effect texts of one property, saved before the property printer consumes them.
 * @type {Map<number, string[]>}
 */
const propertyEffectTexts = new Map();
// #endregion

// #region flow

// Each of those `if`s whose body and `else` are an expression each, which
// prints as `t?x:y`, and the statement after it, which prints as `y`.
/** @type {Set<number>} */
const conditionalElses = new Set();
// By `if` of a program's body, the names the `var`s of
// names only in its branches' blocks declare, which print before it.
/** @type {Map<number, number[]>} */
const liftedVars = new Map();
// #endregion

// #region object-reads

// The reads of an object that print the value one of its keys holds.
/** @type {Set<number>} */
const splitReads = new Set();
// #endregion

// #region purity

/** @type {Map<number, boolean>} whether calling a function runs nothing, as `runsNothingCalled` answered it outside any other's check */
const emptyCallees = new Map();
// #endregion

// #region unread-notes

// By list, the first of its statements making each name a class.
/** @type {Map<number, Map<TreeDefinition, number>>} */
const classesMadeIn = new Map();
// #endregion

// #region print

// The conditionals printed as the branch both print alike, their test
// running nothing, each with that branch: `t ? y : y` as `y`.
/** @type {Map<number, number>} */
const alikeBranches = new Map();
// By function a call prints as what it runs before its `return`, then the
// value running nothing it returns, where what runs first ends in its text
// and how long that text is.
/** @type {Map<number, [number, number]>} */
const reducedValueStarts = new Map();
// Number conversions left to the enclosing operation during printing.
/** @type {Set<number>} */
const deferredNumberConversions = new Set();
/** @type {Set<number>} final returns whose conditional prints the guard */
const guardedUndefinedReturns = new Set();
// The `&&` and `||` of a `!!` printed negated, `!!(!a&&b)` as `!(a||!b)`,
// and the inner `!` printing that bare for the outer one to wrap.
/** @type {Set<number>} */
const pushedNegations = new Set();
// By `&&` or `||` a `!` negates, whether the `!` goes into its operands.
/** @type {Map<number, boolean>} */
const negatedOperations = new Map();
// The `if`s printed as `t&&e` or `t||e`, expressions.
/** @type {Set<number>} */
const logicalIfs = new Set();
// The statements an `if(!t)` guarding them prints as its body, or an
// `if` leaving its list as its `else`.
/** @type {Set<number>} */
const guardedRests = new Set();
// The functions a statement calls in place whose statements printed bare
// as expressions only, so the call's statement joins a sequence.
/** @type {Set<number>} */
const bareExpressionBodies = new Set();
// The blocks whose statements printed as one bare expression, so the
// statement printing them in place joins a sequence.
/** @type {Set<number>} */
const expressionBlocks = new Set();
// The loops whose body is a `break` printing as the start and test they
// run, one expression, so they join a sequence too.
/** @type {Set<number>} */
const expressionLoops = new Set();
// The reads printing the object or class opening what a call opening its
// statement prints as, in the parentheses the call would otherwise take.
/** @type {Set<number>} */
const reducedStarts = new Set();
// Each exit an `if` before it giving the same would continue, printing its
// keyword still, that `if` gone.
/** @type {Set<number>} */
const keyedExits = new Set();
// By `&&` or `||`, whether it prints negated as the left of one it swaps.
/** @type {Map<number, boolean>} */
const swappedLefts = new Map();
// Each `switch` printing as one expression: `d===t?a:b`, or what it tests.
/** @type {Set<number>} */
const switchConditionals = new Set();
// By `if` or `switch` an `if` holds, whether it printed `&&` continuing that
// one's test, which the `if`, printing after it, then has to open.
/** @type {Map<number, boolean>} */
const joinedInners = new Map();
// By conditional or `if` whose test merged its branch's, `a||b?x:y`, the
// operator joining them and the branches it then prints.
/** @type {Map<number, [string, number, number]>} */
const mergedBranches = new Map();
// Where each case's label ends in its printed text, past any comment.
/** @type {Map<number, number>} */
const caseLabelEnds = new Map();
// Each labeled statement a printed `break` or `continue` names, and how
// many do; by each of those, the statement it names.
/** @type {Map<number, number>} */
const jumpedLabels = new Map();
// By read of a function printed there, its text, its first and last codes and the function.
/** @type {Map<number, [string, number, number, number]>} */
const movedTexts = new Map();
// By node printed as one of its parts alone, `x??0` as `x` where only its
// truth is read, that part.
/** @type {Map<number, number>} */
const printedParts = new Map();
// #endregion

// What `startNotes` empties.
/** @type {{ clear(): void }[]} */
const STARTED = [
	guardedUndefinedReturns,
	logicalIfs,
	aliasReadCounts,
	classesMadeIn,
	guardedRests,
	sequencedExits,
	deferredNumberConversions,
	pushedNegations,
	reducedStarts,
	negatedOperations,
	movedTexts,
	printedParts,
	operationCalls,
	emptyCallees,
	literalMissMembers,
	literalEffectTexts,
	propertyEffectTexts
];

/**
 * Forgets what the last print noted, before another one starts.
 * @returns {void}
 */
const startNotes = () => {
	for (const collection of STARTED) collection.clear();
	notes.setterValue = 0;
	notes.foldsAtPrint = false;
};

/**
 * Forgets what was found of the tree printed last, whose node numbers another tree reads as its own.
 * @returns {void}
 */
const resetNotes = () => {
	bareExpressionBodies.clear();
	expressionBlocks.clear();
	expressionLoops.clear();
	alikeBranches.clear();
	reducedValueStarts.clear();
	conditionalElses.clear();
	keyedExits.clear();
	liftedVars.clear();
	mergedBranches.clear();
	switchConditionals.clear();
	joinedInners.clear();
	swappedLefts.clear();
	caseLabelEnds.clear();
	jumpedLabels.clear();
	splitReads.clear();
};

module.exports = {
	aliasReadCounts,
	alikeBranches,
	assignedSequences,
	bareExpressionBodies,
	bareSequences,
	caseLabelEnds,
	classesMadeIn,
	conditionalElses,
	deferredNumberConversions,
	emptyCallees,
	expressionBlocks,
	expressionLoops,
	guardedRests,
	guardedUndefinedReturns,
	joinedInners,
	jumpedLabels,
	keyedExits,
	liftedVars,
	literalEffectTexts,
	literalMissMembers,
	logicalIfs,
	mergedBranches,
	movedTexts,
	negatedOperations,
	notes,
	operationCalls,
	printedParts,
	propertyEffectTexts,
	pushedNegations,
	reducedStarts,
	reducedValueStarts,
	resetNotes,
	sequencedExits,
	splitReads,
	startNotes,
	swappedLefts,
	switchConditionals,
	unprinted
};
